#!/bin/bash
# The before and after pictures (11 Dec 2026): each page at 1440x900 and as a 390x844 phone, one at a time.
set -u
OUT=out/shots; mkdir -p $OUT
python3 tools/serve.py tools/qa-models/after-models 8601 >/dev/null 2>&1 & S1=$!
rm -rf site/model && cp -R tools/qa-models/viewer site/model
python3 tools/serve.py site 8602 >/dev/null 2>&1 & S2=$!
sleep 2
shoot() { # name url probe
  for dev in desktop phone; do
    if [ $dev = desktop ]; then F="--width=1440 --height=900"; else F="--mobile --width=390 --height=844"; fi
    d=$OUT/$1-$dev; mkdir -p $d
    timeout 240 node tools/cdp.mjs "$2" "tools/qa-models/probes/$3.js" $F --shot-dir=$d > $d/result.json 2> $d/err.txt
    echo "$1 $dev exit $? $(head -c 600 $d/result.json)"
  done
}
shoot before-link-galileo-foc "https://models.spaceradar.ai/galileo-foc/?link=Satellite_anatomy" link
shoot after-link-galileo-foc "http://127.0.0.1:8601/galileo-foc/?link=Satellite_anatomy" link
shoot before-link-metop "https://models.spaceradar.ai/metop/?link=bul127b_edwards" link
shoot after-link-metop "http://127.0.0.1:8601/metop/?link=bul127b_edwards" link
shoot before-link-astrosat "https://models.spaceradar.ai/astrosat/?link=Category:Astro" link
shoot after-link-astrosat "http://127.0.0.1:8601/astrosat/?link=Category:Astro" link
kill $S1 $S2
