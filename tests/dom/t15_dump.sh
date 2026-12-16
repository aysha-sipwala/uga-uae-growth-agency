# The in-page ("dump-dom") suites, one after another. Run rebuild.py first.
#   bash tests/dom/t15_dump.sh
cd "$(dirname "${BASH_SOURCE[0]}")"
source ./run.sh
for spec in "jsharness.html 1440" "tabapp.html 1440" "t5app.html 1440" "t6app.html 1440" "t6h783.html 783" "t6h375.html 375" "ioh375.html 375" "ioapp.html 1440" "ov5h.html 1440"; do
  set -- $spec
  echo "== $1 @$2"
  run $1 $2 2>&1 | grep -E "^FAIL|^PASS|offenders|NO RESULT" | cut -c1-200
done
