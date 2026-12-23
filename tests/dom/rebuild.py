"""Build the in-page test pages (*app.html) from the site's index.html.

Each page is the real index.html with the stylesheet, script and asset links made
absolute (file:// URLs into SITE_DIR) and one or more test scripts appended before
</body>. The output is git-ignored; run this after every change to public/ and after
switching branches.

  python rebuild.py                       # builds from <repo>/public
  SITE_DIR=/path/to/other/public python rebuild.py
  BLOCK=1 python rebuild.py               # also blocks the web fonts (fallback-font run)

Which test variant is used follows the page: if index.html still has #hero-form the
two-form-card scripts are used (iotest.js, t5test.js, t6test.js, jstest2.js); if it does
not (the hero-consolidate-form branch) the *.one-card.js ones are.
"""
import os, pathlib

HERE = pathlib.Path(__file__).resolve().parent            # tests/dom
ROOT = HERE.parent.parent                                  # repo root
SITE = pathlib.Path(os.environ.get('SITE_DIR', ROOT / 'public')).resolve()
R = SITE.as_uri() + '/'
BLK = ("<style>@font-face{font-family:'Urbanist';font-weight:700;src:local('zz-none')}"
       "@font-face{font-family:'Open Sans';font-weight:400;src:local('zz-none')}"
       "@font-face{font-family:'Open Sans';font-weight:500;src:local('zz-none')}</style>") if os.environ.get('BLOCK') else ''

src = (SITE / 'index.html').read_text(encoding='utf-8')
one_card = 'id="hero-form"' not in src
src = (src.replace('href="css/styles.css"', 'href="%scss/styles.css"' % R)
          .replace('src="js/web3forms-config.js"', 'src="%sjs/web3forms-config.js"' % R)
          .replace('src="js/main.js"', 'src="%sjs/main.js"' % R)
          .replace('src="assets/', 'src="%sassets/' % R))

def variant(name):
    alt = name.replace('.js', '.one-card.js')
    return alt if one_card and (HERE / alt).exists() else name

def page(name, tests, head=''):
    t = src
    head += BLK
    if head:
        t = t.replace('</head>', head + '</head>')
    add = ''.join('<script src="%s"></script>' % variant(x) for x in tests)   # relative: pages sit next to the scripts
    if tests:
        t = t.replace('</body>', add + '</body>')
    (HERE / name).write_text(t, encoding='utf-8', newline='\n')

page('jsapp.html', ['jstest2.js'])
page('tabapp.html', ['tabtest.js'])
page('t5app.html', ['t5test.js'])
page('t6app.html', ['t6test.js'])
page('ioapp.html', ['iotest.js'], '<style>*{transition:none !important}</style>')
# ioapp loads iostub.js (a stub IntersectionObserver the test drives by hand) before main.js
t = (HERE / 'ioapp.html').read_text(encoding='utf-8')
needle = '<script defer src="%sjs/main.js">' % R
assert needle in t, 'main.js script tag not found in index.html'
(HERE / 'ioapp.html').write_text(t.replace(needle, '<script src="iostub.js"></script>' + needle), encoding='utf-8', newline='\n')
page('ov5.html', ['ovmeasure.js'])
print('built from %s (%s)' % (SITE, 'one form card, *.one-card.js variants' if one_card else 'two form cards'))
