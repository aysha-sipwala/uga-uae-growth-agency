# Browser tests for the UAE Growth Agency site

## SEO-02 owner-approved freeze verification

The final targeted rerun passed 115 review HTML documents, 17 static head projections, seven dynamic fixtures and nine private release denials. The integration suite passed 16 routes, 83 assets and 682 links. Two isolated 94-file builds matched. The historical browser and Lighthouse matrices remain outstanding.

The frozen implementation fingerprint is d736ee609fa47e02cf7324e2b88c5afc741075bdba7653d71fca9c395dec7479. Calculate SHA-256 over compact, sorted JSON mapping each of the 12 non-documentation checkpoint paths to its lowercase SHA-256 after CRLF to LF normalisation. The paths are build-pages.mjs, build-portfolio.mjs, public/index.html, seo.mjs and the eight SEO-02 regression files in tests/tools/ (brand strategy, CRO, CRM, lead generation and performance marketing Hero fixtures, SEO page, website integration routes and SEO metadata).

From the repository root run node build-pages.mjs for the two review pages, then node build-pages.mjs --preview-integrated, --preview-about-us and each --preview-{slug} from service-routes.mjs with individual set. Run node build-portfolio.mjs --preview-portfolio. Where verified private inputs are available, also run python -B tests/tools/portfolio_review.py build. Keep these roots separate. Run node tests/tools/seo_metadata_test.mjs. The test inspects 89 generated review documents plus 26 when the private build is present. It checks publication denials, hostile metadata escaping, entity references and synthetic release output without saving or serving those projections. The existing website_integration_routes_test.mjs requires the integrated preview on loopback port 8015.

Include seo.mjs alongside build-pages.mjs and service-routes.mjs in isolated fixtures and alongside build-portfolio.mjs for both Portfolio workflows. Render is temporary review hosting. No public launch or blog runtime is configured.

These are the harnesses used to verify every ticket from Ticket 16 onward (some are older).
They are **not part of the deployed site** (Render serves only `public/`). They live here so
they are versioned with the site and survive a fresh clone.

Nothing in this folder depends on where the repo is checked out: paths are worked out from
the files' own locations, and the browsers are looked up or taken from the environment.

## Install

```
cd tests
npm ci          # installs the pinned puppeteer-core 26.1.0 and lighthouse 13.8.0 from package-lock.json
```

You also need Python 3 (static server and `dom/rebuild.py`), Git Bash or another bash (the
`.sh` runners), and Chrome or Chromium. Edge is optional: `kb2`, `icontest` and the `dom/`
suites use it when present (the recorded baselines were taken that way) and fall back to Chrome.
Developed on Node 26.13.1; older Node versions are untested.

Environment variables (all optional):

| Variable | Meaning | Default |
|---|---|---|
| `SITE_DIR` | folder to test as the site root | `<repo>/public` |
| `PORT` | port of the static server | `5703` |
| `BASE_URL` | full URL, overrides `PORT` | `http://127.0.0.1:5703/` |
| `CHROME_PATH` | Chrome/Chromium executable | first one found |
| `EDGE_PATH` | Edge executable | Edge if found, else Chrome |

## Run

The Services disclosure replaces the former direct header anchor. The overview is inside the disclosure. The service card and Blueprint CTA are the two expected links in #services. The responsive type checks use the existing compact exception. The 1440 by 900 Services section padding check also fails on f1ac0de. The icon inventory includes three repeated directory icons, the disabled Portfolio arrow and the booking arrow.

Build from the repository root before serving. `node --env-file=.env build-config.mjs` also generates the service page. For markup-only refreshes use `node build-pages.mjs`. No client originals are required. Run `node tests/tools/service_test.mjs` with the local server for disclosure, nested navigation, responsive layout, FAQ, asset and mocked service enquiry checks. Captures are in tests/.out/. Test the homepage with navigation_test, hardening_test, brand_test, contact_test, t10, kb2 and blueprint_forms_test.

From the repository root, run `node --env-file=.env build-config.mjs` before serving or rebuilding fixtures. See PROJECT_CONTEXT.md for setup. Both forms must send the generated key. The mock records only the comparison result and strips the key and recipient.

1. Serve the site (a separate terminal), from the repo root:
   `python -m http.server 5703 --bind 127.0.0.1 --directory public`
   To test a different checkout, serve its `public/` and pass the same folder as `SITE_DIR`.
2. Run one suite: `node tests/tools/t16.mjs` (or any `.mjs` below). Each prints `PASS`/`FAIL`
   lines and ends with a count. Results and screenshots go to `tests/.out/` (git-ignored).
3. Or everything: `bash tests/run17a.sh` (about 20 minutes; output in `tests/.out/17a/`).
   `run17b.sh` adds the suites that only exist for the hero-consolidate-form branch.

Two environment switches change what a suite does: `FONTS=block node tools/stacktest.mjs` and
`FONTS=block node tools/hovertest.mjs` re-run with the web fonts blocked (fallback fonts).

### The in-page ("dump-dom") suites, `tests/dom/`

These run inside copies of the real page. **The `*app.html` pages are generated from
`public/index.html` by `dom/rebuild.py` and are git-ignored**: run it after every change to
`public/` and every branch switch, or the suites test a stale page.

```
python tests/dom/rebuild.py        # builds jsapp, tabapp, t5app, t6app, ioapp, ov5 .html
bash tests/dom/t15_dump.sh         # real Chrome for tabapp, t5app and t6app, dump-dom for the others
```

The hand-written frames (`jsharness.html`, `ioh375.html`, `t6h375.html`, `t6h783.html`,
`ov5h.html`) just wrap a generated page in an iframe of a fixed width; they are committed.

## What each one covers

| Suite | Covers | Applies to |
|---|---|---|
| `tools/navigation_test.mjs` | Shared menu order, focus, offsets, reduced motion, history, Portfolio, section transition and responsive screenshots | current |
| `tools/hardening_test.mjs` | Menu exit and Escape, service CTA clearance, axe contrast and names, accessibility tree, WhatsApp and dev flags. Screenshots in .out/hardening. Run normally for assertions. --baseline records prior failures only on a served old revision. | production-hardening |
| `tools/contact_test.mjs` | Twelve widths from 320 to 1920. Persistent WhatsApp during scroll, menu and form focus clearance, destinations, phone concealment, footer email, tab focus, overflow, layout shifts and browser failures. Ignored screenshots under .out/contact. | client contacts |
| `tools/blueprint_forms_test.mjs`, `tools/blueprint_layout_test.mjs` | Two forms with mocked transport, layout, focus and motion | current |
| `tools/diagnostic_test.mjs`, `tools/ecosystem_test.mjs`, `tools/industries_test.mjs`, `tools/staircase_test.mjs` | Component interaction, geometry, motion and responsive checks | current |
| `tools/brand_test.mjs`, `tools/diff_test.mjs`, `tools/heading_test.mjs` | Logo and navigation, UAE factors, heading layout | current |
| `tools/cls5.mjs` | Full-scroll CLS over five widths, three runs each | current |
| `tools/t16.mjs` | Count-up numbers in the stats row (the Trusted-by marquee and chip checks went with the strip) | Ticket 16 and later |
| `tools/t16_rm.mjs` | Horizontal-overflow sweep (every 4px, 320 to 1440, reduced motion and `?dev`; it also checked the static trusted-by row until the strip was removed) | Ticket 16 and later |
| `tools/t14c_ovf.mjs` | The 2px overflow sweep (every 2px, 320 to 1440), loaded and with fonts blocked | all |
| `tools/stacktest.mjs` | Section 05 stacking cards (geometry, stacking, reduced motion) | all |
| `tools/hovertest.mjs` | Section 07 hover-to-switch services menu (about 5 minutes) | all |
| `tools/t10.mjs` | Section 07 services menu surface and padding | all |
| `tools/icontest.mjs` | Icon sprite, sizes, alignment, licence, no overflow | all |
| `tools/kb2.mjs` | Keyboard walkthrough: tab order, focus rings, menu, tabs, picker, every form outcome (network mocked, no email is sent) | master and the pain branches (two forms) |
| `tools/kb2.one-card.mjs` | Same, for the page with one form | hero-consolidate-form |
| `tools/pain_test.mjs` | Section 03 pain card | pain-section-balance and later |
| `tools/gap_test.mjs` | Section 04 (the growth gap) and 04b (navy band): copy, links, layouts, contrast, hover | growth-gap and later |
| `tools/journey_test.mjs` | Section 06 (six-stage expanding accordion): copy, 45/11 geometry, hover intent, keep-last-open, keyboard, focus ring, one animating card, reduced motion, vertical below 72rem, CLS | journey-accordion and later |
| `tools/blueprint_test.mjs` | Blueprint CTAs: target, focus, smooth or instant scroll | hero-consolidate-form |
| `tools/bg_test.mjs`, `hero_contrast.mjs` | Hero background rules, text contrast across the animation | hero-consolidate-form |
| `tools/t15_lh.sh <port> <label>` | Lighthouse: 1 desktop and 3 mobile runs, summary with CLS, LCP, TBT | all |
| `tools/lcpel.mjs <label>` | Which element was the LCP, from those Lighthouse runs | all |
| `tools/rt_dump.mjs <page.html> <width>` | Runs a built `dom/*app.html` page in real Chrome (real time) | all |
| `dom/t5test.js` (`t5app`) | Picker, retired case section, disabled Portfolio, industries | current |
| `dom/t6test.js` (`t6app`, `t6h783`, `t6h375`) | Process, CTA form styling, finale, footer, WhatsApp button, mobile sticky bar | all |
| `dom/tabtest.js` (`tabapp`) | Services tab ARIA and keyboard behaviour | all |
| `dom/jstest2.js` (`jsharness`) | Menu, services tabs, picker, honest form outcomes | all |
| `dom/iotest.js` (`ioapp`, `ioh375`) | Only the mobile sticky bar hides near forms. WhatsApp stays visible | all |
| `dom/ovmeasure.js` (`ov5h`) | Page overflow at 320, 360, 390, 768, 1024, 1440 | all |

`dom/jstest.js` is an older copy of the form-handler checks; no runner uses it.

## One form card or two (read this before editing a test)

The mobile sticky-bar observer watches every `.formcard`. On master, pain-section-balance and
Ticket 16 the page has **two** (hero form and final form); on hero-consolidate-form it has
**one**. Several expectations track that: the observer target count and the "both in view"
case (`iotest.js`), the hero-form runs (`kb2.mjs`), the hero comparison and "hero form hides
the bar" checks (`t6test.js`), the picker CTA target `#blueprint` or `#blueprint-form`
(`t5test.js`), and the hero-form drive in `jstest2.js`. Each has a `*.one-card.*` variant.
`rebuild.py` picks the variant by looking for `id="hero-form"` in `index.html`, and
`run17a.sh` does the same for kb2. **If the page's form count changes again, update the matching
variant in the same commit.** Stale expectations here already hid a real problem once.

`dom/iostub.js` replaces `IntersectionObserver` so the test can fire entries by hand. Because
the count-up (Ticket 16) also creates an observer, the stub records only the one that watches a
`.formcard`. Before that fix, `ioapp` and `ioh375` reported 0 tests while looking green. A healthy
run reports a real count (see the notes in each commit message), never `PASS 0 FAIL 0`.

## Known quirks

- A few timing-sensitive checks can fail in the Edge dump-dom runs (picker colours in `t5app`,
  "active panel is tabbable" in `tabapp`, the crossfade frame test in `hovertest`). Re-run, and
  confirm in real Chrome with `node tests/tools/rt_dump.mjs t5app.html 1440` before calling it a defect.
- `t6h375` reports a few IntersectionObserver-only failures (the real observer does not fire in the
  virtual-time run); `ioh375` covers the same logic with the stub.
- kb2 checks the complete focus cycle. Only an unfocused, non-tabbable BODY between the last WhatsApp link and the returning skip link is a browser boundary.
- The diagnostic suite starts a new document per width and waits for the picker anchor. Keep its focus and hit-testing assertions.
- The hardening test resolves the existing axe-core installed via the test dependency tree. No site script or network request loads it. Only use a local site.
- The real-time runner rejects zero assertions, page errors and failed checks. For direct checks use generated t6app.html at 375, 783 or 1440 and ioapp.html at 375 or 1440. The old iframe wrappers report through #o, not #jsresult.

## Typography and wrapping

Serve public and run `node tests/tools/typography_test.mjs before` on the baseline with the same runner, then `node tests/tools/typography_test.mjs after` on the proposal. The first argument names the capture directory. Only after asserts the new scale. Local Chrome records computed text metrics at 12 widths, checks font, weight, spacing, line height, text bounds, document overflow, CLS and the single-line Industries lead from 1024px. It captures reduced-motion full pages and each section at 1440, 1024 and 390 in ignored tests/.out/type. Each section capture shows a single interaction state. Run journey_test, stacktest, diagnostic_test and industries_test for alternate states. Run hardening_test for all M7 viewport heights.

Updated heading_test from fixed 16px, journey_test from 20px intro and 15-16px copy, pain_test from 17px/1.65 and stacktest from 19-21.5px descriptions to the shared 16/18px scale. Services keeps compact type where required by M7. Journey measure still equals 33em. Existing heading, clearance and geometry checks remain.

Known baseline results reconfirmed against 5c639f4. Use tabapp at 768px or wider on a hover device. Its hover prerequisite fails at 375. At 375 t5app reports a 10.7px diagram label and the Sections 10-12 shadow check. Keep these separate from the editorial copy pass. blueprint_test is the historical single-form branch suite. Use blueprint_forms_test and blueprint_layout_test for the current two forms.

## Section 14 final enquiry

Run `node tests/tools/enquiry_test.mjs` against the local preview. Checks 12 widths, 27rem card threshold, labels, textarea bounds, keyboard order, hit targets, WhatsApp, CLS, errors and external requests. Tall captures under ignored tests/.out/enquiry show complete forms. Use contact_test for shorter windows, focused field clearance and Calendly. Run blueprint_layout_test for 16 widths with normal and blocked fonts, delayed mock responses and motion. Run blueprint_forms_test for both forms with mocked fetch, including all catalogue options, an injected option, blank values, email validation, botcheck omitted versus checked, privacy, lossless failure, timeouts, duplicates and no JS. The final flow now requires company_name, email, service and project_details in place of the old business, combined contact and optional priority. kb2 and DOM fixtures exercise the updated controls. Run jsapp in a mobile viewport (360 or 390), t6app at 375 and 1440. Mocks cannot establish provider spam handling or delivery.

## PF-07 Portfolio freeze and local checkpoint

The owner gave final visual approval to PF-06R4 and the complete revised Portfolio. The implementation is frozen locally. Approval covers all 11 design units, the PF-06R2 Hero, PF-06R3 gallery and viewer improvements, PF-06R4 quality curation, the five temporary image holds and the Study 08 panel correction. The private collection shows 20 projects, including all eight detailed studies, across the existing 11 design units. Five archive projects await better authorised source imagery. Their titles are in the ignored holds-r4.md alongside manifest-r4.json. Preserve all 25 private records and prior assets. Restore only after image quality, permission and anonymisation review. WI-03 and publication remain on hold.

PF-06R was declined. PF-06R2 uses full-resolution anonymised Hero imagery and a shorter tall caption fade. PF-06R3 adds separate thumbnails, lossless native-size evidence and 16:10 archive frames. Small and shallow approved crops still need better authorised originals for larger presentation. The approved private review is available at http://localhost:8024/portfolio/. The private Hero uses full-bleed crops with gradient captions and amber selection emphasis. Study 08 now uses its existing limitations text in panel three. Preserve the revised private input pair alongside PF-06. See tests/portfolio-verification.md for recovery and results.

Historical PF-06 freeze following PF-05B owner approval. All 24 preservation and verification gates passed, including 216 private responsive cases, 36 accessibility samples and 52 existing suites. PF-07 supersedes this earlier checkpoint. WI-03 requires separate owner authorisation. Publication remains unauthorised.

Private and illustrative regression workflows are separate.

Use the [current verification and recovery guide](portfolio-verification.md). The two builds are intentionally distinct. Run `node tests/tools/portfolio_private_test.mjs` then `node tests/tools/portfolio_contacts_test.mjs` against the audited local server. Keep current evidence in ignored tests/.out/pf06r4/. Use port 8024 for the private review and 8017 for the separate illustrative harness.

## PF-05 isolated portfolio

Follow the [portfolio verification register](portfolio-verification.md) to build and serve only the preview on loopback port 8017. Run `node tests/tools/portfolio_test.mjs` from the repository root. Browser evidence goes to tests/.out/portfolio/review/. Keep private inventory, mock test copies and audit reports outside the served directory.
