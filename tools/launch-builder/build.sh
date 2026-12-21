#!/bin/bash
# Build the launch-layer rockets (internal #409, #127): json (python, here) -> .glb (node, the Vostok builder's
# write-glb-parts.mjs: named part nodes, one `own #hex` material per colour, meshopt) in site/models/.
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/launch-builder/build.sh [falcon9 falcon-heavy starship new-glenn long-march-5]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
OUT="${OUT:-$HERE/out}"
mkdir -p "$OUT"
for m in ${@:-falcon9 falcon-heavy starship new-glenn long-march-5}; do
  case $m in
    falcon9) py=falcon.py; id=falcon9-launch ;;
    falcon-heavy) py=falcon.py; id=falcon-heavy-launch ;;
    starship) py=starship.py; id=starship-launch ;;
    long-march-5) py=longmarch5.py; id=long-march-5-launch ;;
    new-glenn) py=newglenn.py; id=new-glenn-launch ;;
    *) echo "unknown rocket $m" >&2; exit 2 ;;
  esac
  python3 "$HERE/$py" "$OUT" "$m"
  (cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$OUT/$id.json" "$ROOT/site/models/$id.glb")
done
