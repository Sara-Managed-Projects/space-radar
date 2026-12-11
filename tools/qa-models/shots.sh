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
python3 tools/serve.py tools/qa-models/after-wiki 8604 >/dev/null 2>&1 & S4=$!
python3 tools/serve.py tools/qa-models/after-games 8605 >/dev/null 2>&1 & S5=$!; sleep 1
shoot before-wiki "https://wiki.spaceradar.ai/deep/scale-and-inside/?noclick=1" album
shoot before-wiki-rawfile "https://wiki.spaceradar.ai/shots/orrery.desktop.5cb07fc1c7e0.webp" link
shoot after-wiki "http://127.0.0.1:8604/deep/scale-and-inside/" album
shoot after-wiki-es "http://127.0.0.1:8604/es/deep/scale-and-inside/" album
shoot before-games "https://games.spaceradar.ai/marsvale/" album
shoot after-games "http://127.0.0.1:8605/marsvale/" album
kill $S4 $S5
kill $S1 $S2
