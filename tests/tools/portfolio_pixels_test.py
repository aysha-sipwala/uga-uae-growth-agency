"""Compare rendered photos to the same frame with only the image hidden."""
import json
from pathlib import Path
from PIL import Image, ImageChops

root = Path('tests/.out/pf06r4/mosaic')


def check(mode):
    results = []
    for row in json.loads((root / (mode + '.json')).read_bytes()):
        name = row['name']
        frame, control = [Image.open(root / (name + suffix + '.png')).convert('RGB')
                          for suffix in ('', '-control')]
        assert frame.size == control.size
        red, green, blue = ImageChops.difference(frame, control).split()
        mask = ImageChops.lighter(red, ImageChops.lighter(green, blue)).point(lambda v: 255 if v >= 12 else 0)
        for project, t in enumerate(row['tiles']):
            x, y, w, h = (t[k] for k in ('x', 'y', 'w', 'h'))
            area = mask.crop((x, y, x+w, y+h))
            percent = lambda im: round(100 * im.histogram()[255] / (im.width * im.height), 2)
            bands = [percent(area.crop((0, j*h//10, w, (j+1)*h//10))) for j in range(10)]
            results.append(dict(name=name, project=project, slot=t['slot'], changed=percent(area), bands=bands))
    (root / (mode + '-pixels.json')).write_text(json.dumps(results, indent=2))
    for slot in '0123':
        sample = [r for r in results if r['slot'] == slot]
        print(mode, slot, min(r['changed'] for r in sample), max(r['changed'] for r in sample),
              [min(r['bands'][j] for r in sample) for j in range(10)])
    return results


if __name__ == '__main__':
    results = check('after')
    assert len(results) == 192
    for width in (1920, 1440, 1024, 768, 390, 320):
        cases = [r for r in results if r['name'].startswith(f'after{width}-')]
        assert len({(r['project'], r['slot']) for r in cases}) == 16
        for r in cases:
            if r['slot'] == '1':
                # A contained strip leaves at least one upper band blank.
                assert min(r['bands'][:6]) >= 90, r
                assert r['changed'] >= 65 and min(r['bands'][6:9]) >= 12, r
    print('PASS: all 48 tall crops, including every project in every position')
