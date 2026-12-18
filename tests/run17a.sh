#!/usr/bin/env bash
# The full regression pass used for the "17a" reports (everything that applies to a branch
# that still has the hero form, i.e. pain-section-balance and later; the Trusted-by strip
# checks went with the strip on remove-trust-strip).
# Needs: npm ci done in tests/, and the site served on PORT (default 5703):
#   python -m http.server 5703 --bind 127.0.0.1 --directory public
# Results go to tests/.out/17a/ (git-ignored); a DONE file marks the end. About 20 minutes.
cd "$(dirname "$0")" || exit 1
O=.out/17a; mkdir -p "$O"; rm -f "$O/DONE"
cd tools
for t in stacktest icontest t10; do node $t.mjs > ../$O/$t.txt 2>&1; done
# kb2 has a one-card variant for the hero-consolidate-form branch
KB=kb2.mjs; grep -q 'id="hero-form"' "${SITE_DIR:-../../public}/index.html" || KB=kb2.one-card.mjs
node $KB > ../$O/kb2.txt 2>&1
FONTS=block node stacktest.mjs > ../$O/stacktest_blocked.txt 2>&1
node t16.mjs > ../$O/t16.txt 2>&1; node t14c_ovf.mjs > ../$O/ovf.txt 2>&1
node t16_rm.mjs > ../$O/rm.txt 2>&1
node hovertest.mjs > ../$O/hover.txt 2>&1
FONTS=block node hovertest.mjs > ../$O/hover_blocked.txt 2>&1
node pain_test.mjs > ../$O/pain.txt 2>&1
node gap_test.mjs > ../$O/gap.txt 2>&1; node journey_test.mjs > ../$O/journey.txt 2>&1
cd ../dom
python -I rebuild.py > ../$O/rebuild.txt 2>&1 || python3 -I rebuild.py > ../$O/rebuild.txt 2>&1
bash t15_dump.sh > ../$O/dump.txt 2>&1
cd ..
echo done > $O/DONE
