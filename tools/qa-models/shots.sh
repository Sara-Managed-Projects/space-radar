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
shoot before-alos4 https://models.spaceradar.ai/alos-4/ page
shoot before-hubble https://models.spaceradar.ai/hubble/ page
shoot before-rawfile https://models.spaceradar.ai/media/hubble/angle-1.webp page
shoot after-alos4 http://127.0.0.1:8601/alos-4/ page
shoot after-hubble http://127.0.0.1:8601/hubble/ page
shoot before-viewer https://www.spaceradar.ai/model/?id=hubble viewer
shoot before-viewer-white "https://www.spaceradar.ai/model/?id=mars-2020-cruise&bg=none" viewer
shoot after-viewer "http://127.0.0.1:8602/model/?id=hubble" viewer
shoot after-viewer-white "http://127.0.0.1:8602/model/?id=mars-2020-cruise&bg=none" viewer
kill $S1 $S2
