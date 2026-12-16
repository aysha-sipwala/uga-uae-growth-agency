#!/usr/bin/env bash
# The "17b" pass: everything in run17a.sh plus the suites that only exist for the
# hero-consolidate-form branch (blueprint_test, bg_test, hero_contrast, cls5). On any other
# branch those four fail or do not apply. Results go to tests/.out/17b/.
cd "$(dirname "$0")" || exit 1
O=.out/17b; mkdir -p "$O"; rm -f "$O/DONE"
cd tools
for t in stacktest icontest t10; do node $t.mjs > ../$O/$t.txt 2>&1; done
node kb2.one-card.mjs > ../$O/kb2.txt 2>&1
FONTS=block node stacktest.mjs > ../$O/stacktest_blocked.txt 2>&1
node t16.mjs > ../$O/t16.txt 2>&1; node t14c_ovf.mjs > ../$O/ovf.txt 2>&1
node t16_rm.mjs > ../$O/rm.txt 2>&1
node hovertest.mjs > ../$O/hover.txt 2>&1
FONTS=block node hovertest.mjs > ../$O/hover_blocked.txt 2>&1
node pain_test.mjs > ../$O/pain.txt 2>&1
node blueprint_test.mjs > ../$O/blueprint.txt 2>&1
node bg_test.mjs > ../$O/bg.txt 2>&1
node hero_contrast.mjs ${PORT:-5703} 40 > ../$O/contrast.txt 2>&1
node cls5.mjs > ../$O/cls.txt 2>&1
cd ../dom
python -I rebuild.py > ../$O/rebuild.txt 2>&1 || python3 -I rebuild.py > ../$O/rebuild.txt 2>&1
bash t15_dump.sh > ../$O/dump.txt 2>&1
cd ..
echo done > $O/DONE
