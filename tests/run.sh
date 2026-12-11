#!/bin/sh
# Rulează toate testele; iese cu eroare dacă vreunul raportează erori de pagină.
cd "$(dirname "$0")" || exit 1
fail=0
for f in t*.js; do
  out=$(timeout 240 node "$f" 2>&1)
  if echo "$out" | grep -q 'errors: \[\]'; then echo "ok   $f"; else echo "FAIL $f"; echo "$out" | tail -5; fail=1; fi
done
exit $fail
