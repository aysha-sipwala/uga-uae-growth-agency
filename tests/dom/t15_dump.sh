# The in-page ("dump-dom") suites, one after another. Run rebuild.py first.
#   bash tests/dom/t15_dump.sh
cd "$(dirname "${BASH_SOURCE[0]}")"
source ./run.sh
failed=0
for spec in "jsharness.html 1440" "tabapp.html 1440" "t5app.html 1440" "t6app.html 1440" "t6app.html 783" "t6app.html 375" "ioh375.html 375" "ioapp.html 1440" "ov5h.html 1440"; do
  set -- $spec
  echo "== $1 @$2"
  # Run transition and observer assertions on actual rendering frames.
  if [[ "$1" = t6app.html || "$1" = t5app.html || "$1" = tabapp.html ]]; then
    node ../tools/rt_dump.mjs "$1" "$2" || failed=1
    continue
  fi
  result=$(run "$1" "$2" 2>&1) || failed=1
  printf '%s\n' "$result" | grep -E "^FAIL|^PASS|offenders|NO RESULT" | cut -c1-200
  if [ "$1" = ov5h.html ]; then
    [ "$(grep -c 'offenders=0' <<< "$result")" -eq 6 ] || failed=1
  else
    grep -Eq '^PASS [1-9][0-9]* FAIL 0$' <<< "$result" || failed=1
  fi
done
exit "$failed"
