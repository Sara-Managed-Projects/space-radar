#!/bin/bash
# Build the Venera 9 and 10 lander model (release 1.9.0, batch E), and Venera 13/14 and VEGA (batch layers-4): json (python, here) -> .glb (node, tools/vostok-builder/write-glb-parts.mjs) in site/models/.
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/venera-builder/build.sh
set -euo pipefail
if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ]; then
  echo "usage: GLTFKIT=<dir with node_modules> tools/venera-builder/build.sh   (writes site/models/venera-9.glb)"
  exit 0
fi
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
mkdir -p "$HERE/out"
python3 "$HERE/venera.py" "$HERE/out/venera-9.json"
(cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$HERE/out/venera-9.json" "$ROOT/site/models/venera-9.glb")
# batch layers-4 (2026-12-21): Venera 13 and 14, and the VEGA landers, from the same parts (tools/venera-builder/venera13.py)
for n in venera-13 vega; do
  python3 "$HERE/venera13.py" "$n" "$HERE/out/$n.json"
  (cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$HERE/out/$n.json" "$ROOT/site/models/$n.glb")
done
