#!/bin/bash
# Build the launch-layer rockets (internal #409, #127): json (python, here) -> .glb (node, the Vostok builder's
# write-glb-parts.mjs: named part nodes, one `own #hex` material per colour, meshopt) in site/models/.
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/launch-builder/build.sh [rocket ...] (the cases below; none: all)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
OUT="${OUT:-$HERE/out}"
mkdir -p "$OUT"
for m in ${@:-falcon9 falcon-heavy starship new-glenn long-march-5 electron long-march-2c long-march-2d long-march-3b ariane-62 ariane-64 vulcan-vc2s vulcan-vc4s h3-22 h3-30 soyuz-2-fregat vulcan-vc4l ariane-62-block-2 ariane-64-block-2 h3-24 epsilon-s kuaizhou-1a kuaizhou-11 ceres-1 zhuque-2 zhuque-2e long-march-5b long-march-12a nuri}; do
  case $m in
    falcon9) py=falcon.py; id=falcon9-launch ;;
    falcon-heavy) py=falcon.py; id=falcon-heavy-launch ;;
    starship) py=starship.py; id=starship-launch ;;
    long-march-5) py=longmarch5.py; id=long-march-5-launch ;;
    new-glenn) py=newglenn.py; id=new-glenn-launch ;;
    electron) py=electron.py; id=electron-launch ;;
    long-march-2c) py=longmarch2.py; id=long-march-2c-launch ;;
    long-march-2d) py=longmarch2.py; id=long-march-2d-launch ;;
    long-march-3b) py=longmarch3b.py; id=long-march-3b-launch ;;
    ariane-62) py=ariane6.py; id=ariane-62-launch ;;
    ariane-64) py=ariane6.py; id=ariane-64-launch ;;
    vulcan-vc2s) py=vulcan.py; id=vulcan-vc2s-launch ;;
    vulcan-vc4s) py=vulcan.py; id=vulcan-vc4s-launch ;;
    vulcan-vc4l) py=vulcan.py; id=vulcan-vc4l-launch ;;
    ariane-62-block-2) py=ariane6.py; id=ariane-62-block-2-launch ;;
    ariane-64-block-2) py=ariane6.py; id=ariane-64-block-2-launch ;;
    h3-24) py=h3.py; id=h3-24-launch ;;
    h3-22) py=h3.py; id=h3-22-launch ;;
    h3-30) py=h3.py; id=h3-30-launch ;;
    soyuz-2-fregat) py=soyuz2.py; id=soyuz-2-fregat-launch ;;
    epsilon-s) py=asia_more.py; id=epsilon-s-launch ;;
    kuaizhou-1a) py=asia_more.py; id=kuaizhou-1a-launch ;;
    kuaizhou-11) py=asia_more.py; id=kuaizhou-11-launch ;;
    ceres-1) py=asia_more.py; id=ceres-1-launch ;;
    zhuque-2) py=asia_more.py; id=zhuque-2-launch ;;
    zhuque-2e) py=asia_more.py; id=zhuque-2e-launch ;;
    long-march-5b) py=asia_more.py; id=long-march-5b-launch ;;
    long-march-12a) py=asia_more.py; id=long-march-12a-launch ;;
    nuri) py=asia_more.py; id=nuri-launch ;;
    *) echo "unknown rocket $m" >&2; exit 2 ;;
  esac
  python3 "$HERE/$py" "$OUT" "$m"
  (cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$OUT/$id.json" "$ROOT/site/models/$id.glb")
done
