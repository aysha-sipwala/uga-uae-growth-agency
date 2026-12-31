"""Build or serve the pinned local review. Never imported by production."""
import argparse
import base64
import hashlib
import html
import http.server
import io
import json
import mimetypes
from pathlib import Path
import re
import subprocess
import unicodedata
from urllib.parse import unquote, urlsplit
import zipfile

from PIL import Image

PRIVATE = Path("client-content/portfolio-private")
SOURCES = Path("client-content/portfolio")
OUTPUT = Path("tests/.out/portfolio-pf06r4-review")


def require(condition, reason):
    if not condition:
        raise SystemExit("Portfolio review stopped: " + reason)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def safe(path):
    for part in [path, *path.parents]:
        require(not part.is_symlink() and not part.is_junction(), "linked path")
    require(not path.is_absolute() and ".." not in path.parts, "invalid path")
    return path


def files(root):
    return {p.relative_to(root).as_posix(): safe(p) for p in safe(root).rglob("*") if p.is_file()}


def read_inputs():
    m = json.loads(safe(PRIVATE / "manifest-r4.json").read_bytes())
    require(m["version"] == 1 and m["state"] == "private-review" and m["publication"] is False,
            "incorrect approval state")
    require(m["counts"] == [20, 8, 30, 70, 71, 20] and len(m["approved"]) == 188, "inventory mismatch")
    require(len(m["documents"]) == 5, "document count")
    for name, expected in m["documents"].items():
        require(Path(name).name == name and digest(safe(SOURCES / name).read_bytes()) == expected,
                "source fingerprint mismatch")
    def load(key):
        name = key + ".json"
        data = safe(PRIVATE / name).read_bytes()
        require(digest(data) == m["inputs"][name], key + " fingerprint mismatch")
        return json.loads(data)
    projects, recipes, mapping, deny = map(load, ["projects-r", "recipes", "mapping", "deny"])
    links = mapping["allHeldLinks"]
    require(len(links) == 20 and len(deny) == 71 and all(deny), "privacy inventory")
    require(all(urlsplit(link).hostname in deny for link in links), "incomplete destination exclusions")
    require(len(projects) == len(mapping["projects"]) == len({x["title"] for x in projects}) == 25,
            "project count or duplicate name")
    require(len({p["group"] for p in projects}) == len({p["id"] for p in projects}) == 25, "duplicate identity")
    require(len(set(m["mosaic"])) == 4 and all(0 <= i < 25 for i in m["mosaic"]), "tile order")
    used = set()
    for i, (item, record) in enumerate(zip(projects, mapping["projects"])):
        require(item["title"] == record["whiteLabel"] and not re.search(r"[-\u2013\u2014]", item["title"])
                and item["group"] == record["group"] and item["id"] == record["identifier"]
                and item["market"] == record["market"] and item["art"] == record["derivatives"]
                and item["industry"] == record["industry"] and record["original"] in deny, "identity mismatch")
        require(item["tags"] and len(set(item["tags"])) == len(item["tags"])
                and all(t in range(6) for t in item["tags"]), "invalid categories")
        require(bool(item.get("question")) == (i < 8), "incorrect route class")
        if i < 8:
            require(item["id"] == f"study-{i+1:02}" and len(item["panels"]) == 3, "study structure")
        for image, source in zip(item["art"], record["sourceImages"], strict=True):
            name = image["src"]
            require(name not in used and re.fullmatch(r"review/\d+\.webp", name)
                    and recipes[name]["sha256"] == source["sha256"], "incorrect source association")
            used.add(name)
    require(len(used) == 35 and used == recipes.keys(), "image inventory")
    for i, project in enumerate(projects):
        for j, art in enumerate(project["art"]):
            art["small"] = art["src"].replace(".webp", "-sm.webp")
            if (i < 8 or i in m["mosaic"]) and j == 0:
                art["hero"] = art["src"].replace(".webp", "-hero.webp")
    # Validate the entire private collection before applying the review selection.
    held = set(m["withheld"])
    hidden = [p for p in projects if p["id"] in held]
    require(len(held) == len(hidden) == 5 and all(not p.get("question") for p in hidden),
            "invalid archive holds")
    hero = [projects[i]["id"] for i in m["mosaic"]]
    require(not held.intersection(hero), "withheld hero")
    visible = [p for p in projects if p["id"] not in held]
    require(sum(len(p["art"]) for p in visible) == 30, "visible image inventory")
    order = [p["id"] for p in visible]
    m["mosaic"] = [order.index(key) for key in hero]
    return m, visible, recipes, deny + [p["title"] for p in hidden]


def variants(art):
    return {art["src"]: "full", art["small"]: "small", **({art["hero"]: "hero"} if "hero" in art else {})}


def recover(recipe, variant):
    # Only for recovery. Apply both private crop stages and permanent masks before encoding.
    with zipfile.ZipFile(safe(SOURCES / recipe["archive"])) as archive:
        raw = archive.read(recipe["entry"])
    require(digest(raw) == recipe["sha256"], "archive entry changed")
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    for box in recipe["crops"]:
        im = im.crop(tuple(round(v * im.size[j % 2]) for j, v in enumerate(box)))
    for x, y, radius in recipe["masks"]:
        cx, cy, r = round(x * im.width), round(y * im.height), round(radius * im.width)
        im.paste((19, 19, 19), (cx-r, cy-r, cx+r, cy+r))
    im.info.clear()
    if variant == "small" and min(im.size) > 600:
        im.thumbnail((960, 960), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "WEBP", lossless=variant == "full", quality=86 if variant == "hero" else 95, method=5)
    return buf.getvalue()


def flat(text):
    text = unicodedata.normalize("NFKD", html.unescape(unquote(text)))
    return re.sub("[^a-z0-9]", "", text.lower().replace("&", "and"))


def audit(tree, m, projects, deny):
    require(tree.keys() == m["approved"].keys(), "unexpected or missing output")
    for key, data in tree.items():
        require(digest(data) == m["approved"][key], "approved bytes differ in " + key)
    images = set()
    for p in projects:
        for a in p["art"]:
            for path in variants(a):
                images.add(path)
                im = Image.open(io.BytesIO(tree[path]))
                im.load()
                require(im.format == "WEBP" and not im.getexif() and
                        not {"exif", "xmp", "icc_profile"}.intersection(im.info), "image metadata")
                if path == a["src"]:
                    require(im.size == (a["w"], a["h"]), "intrinsic size")
    require(len(images) == 70 and images == {k for k in tree if k.startswith("review/")}, "unexpected asset")
    require(tree["js/web3forms-config.js"] == b"" and not any(k.endswith(".json") for k in tree),
            "unexpected configuration")
    texts = [json.dumps(projects, ensure_ascii=False)]
    for name, body in tree.items():
        texts.append(name)
        if name.endswith((".html", ".js", ".css", ".svg", ".txt")):
            text = body.decode("utf8")
            texts.append(text)
            if name.startswith("portfolio/") or name == "js/portfolio.js":
                require(not re.search(r"[\u2013\u2014]", html.unescape(text)), "editorial punctuation")
                if name.endswith(".html"):
                    require("noindex, nofollow" in text, "indexable preview")
                    for link in re.findall(r'(?:href|src)="(https?://[^"]+)', text):
                        require(urlsplit(link).hostname in ("wa.me", "calendly.com"), "external project link")
    require(not re.search(r"[\u2013\u2014]", texts[0]), "record punctuation")
    joined = " ".join(map(flat, texts))
    require(not any(flat(word) in joined for word in deny), "identity marker detected")
    print("Verified", len(tree), "approved files and", len(images), "image derivatives")



def match_checkout_endings(tree, m):
    # Git can convert line endings on checkout. Restore only the recorded LF/CRLF
    # pattern, then still require every byte to match the approved digest.
    for name, runs in m["endings"].items():
        require(Path(name).suffix in (".html", ".css", ".js", ".svg", ".txt"), "unexpected text file")
        data = tree[name]
        if digest(data) == m["approved"][name]:
            continue
        lines = data.replace(b"\r\n", b"\n").split(b"\n")
        require(sum(abs(n) for n in runs) == len(lines) - 1, "line count mismatch")
        endings = (b"\r\n" if n > 0 else b"\n" for n in runs for _ in range(abs(n)))
        tree[name] = b"".join(line + ending for line, ending in zip(lines[:-1], endings, strict=True)) + lines[-1]


def build(m, projects, recipes, deny, recover_images):
    payload = json.dumps({"projects": projects, "mosaic": m["mosaic"]}).encode()
    result = subprocess.run(["node", "build-portfolio.mjs", "--render-review"],
                            cwd=Path(__file__).resolve().parents[2], input=payload, capture_output=True)
    require(result.returncode == 0, "render failed, verify connected and About Us preview inputs")
    tree = {k: base64.b64decode(v) for k, v in json.loads(result.stdout)}
    for p in projects:
        for a in p["art"]:
            for key, variant in variants(a).items():
                tree[key] = (recover(recipes[a["src"]], variant)
                             if recover_images else safe(PRIVATE / "r3-final" / key).read_bytes())
    match_checkout_endings(tree, m)
    audit(tree, m, projects, deny)
    existing = files(OUTPUT)
    require(existing.keys() <= tree.keys(), "unexpected existing file")
    for name, path in existing.items():
        require(path.stat().st_nlink == 1 and path.read_bytes() == tree[name], "existing output differs")
    for name, data in tree.items():
        if name not in existing:
            target = safe(OUTPUT / name)
            target.parent.mkdir(exist_ok=True, parents=True)
            with target.open("xb") as stream:
                stream.write(data)


def serve(tree):
    # Serve an immutable audited snapshot. No request path is opened on disk.
    class Local(http.server.BaseHTTPRequestHandler):
        def end_headers(self):
            self.send_header("Cache-Control", "private, no-store")
            self.send_header("X-Robots-Tag", "noindex, nofollow")
            self.send_header("Cross-Origin-Resource-Policy", "same-origin")
            super().end_headers()

        def do_GET(self):
            if self.headers.get("Host") not in ("localhost:8024", "127.0.0.1:8024"):
                return self.send_error(403)
            path = self.path.partition("?")[0]
            key = path[1:] + ("index.html" if path.endswith("/") else "")
            if not path.startswith("/") or key not in tree:
                return self.send_error(404)
            body = tree[key]
            mime = {".webp": "image/webp", ".woff2": "font/woff2", ".js": "text/javascript"}
            self.send_response(200)
            self.send_header("Content-Type", mime.get(Path(key).suffix) or mimetypes.guess_type(key)[0]
                             or "application/octet-stream")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)

        do_HEAD = do_GET

        def log_message(self, *args):
            pass

    http.server.ThreadingHTTPServer.request_queue_size = 128
    with http.server.ThreadingHTTPServer(("127.0.0.1", 8024), Local) as server:
        server.serve_forever()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["build", "recover", "audit", "serve"])
    action = parser.parse_args().action
    m, projects, recipes, deny = read_inputs()
    if action in ("build", "recover"):
        build(m, projects, recipes, deny, action == "recover")
    else:
        tree = {name: p.read_bytes() for name, p in files(OUTPUT).items()}
        audit(tree, m, projects, deny)
        if action == "serve":
            serve(tree)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, TypeError, IndexError, zipfile.BadZipFile) as error:
        raise SystemExit("Portfolio review stopped: missing or invalid private inputs or output ("
                         + type(error).__name__ + ")") from None
