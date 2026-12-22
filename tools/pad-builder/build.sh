#!/bin/bash
# Build the launch pads of batches layers-9 and layers-12 (2026-12-22): json (python, here) -> .glb (node, tools/vostok-builder/write-glb-parts.mjs) in site/models/.
#   slc-40 (slc40.py, Space Launch Complex 40 at Cape Canaveral), baikonur-site-1 (site1.py, Baikonur Site 1, Gagarin's Start)
#   layers-12: lc-39a (lc39a.py, Kennedy's Launch Complex 39A), slc-41 (slc41.py), slc-4e (slc4e.py, Vandenberg), ela-4 (ela4.py, Kourou)
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/pad-builder/build.sh [slc-40 baikonur-site-1 lc-39a slc-41 slc-4e ela-4]
set -euo pipefail
if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ]; then
  echo "usage: GLTFKIT=<dir with node_modules> tools/pad-builder/build.sh [slc-40 baikonur-site-1 lc-39a slc-41 slc-4e ela-4]   (writes site/models/<name>.glb)"
  exit 0
fi
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
OUT="$HERE/out"
mkdir -p "$OUT"
NAMES=("$@")
[ ${#NAMES[@]} -eq 0 ] && NAMES=(slc-40 baikonur-site-1 lc-39a slc-41 slc-4e ela-4)
for n in "${NAMES[@]}"; do
  case "$n" in
    slc-40) python3 "$HERE/slc40.py" "$OUT/$n.json" ;;
    baikonur-site-1) python3 "$HERE/site1.py" "$OUT/$n.json" ;;
    lc-39a) python3 "$HERE/lc39a.py" "$OUT/$n.json" ;;
    slc-41) python3 "$HERE/slc41.py" "$OUT/$n.json" ;;
    slc-4e) python3 "$HERE/slc4e.py" "$OUT/$n.json" ;;
    ela-4) python3 "$HERE/ela4.py" "$OUT/$n.json" ;;
    *) echo "unknown model: $n" >&2; exit 2 ;;
  esac
  (cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$OUT/$n.json" "$ROOT/site/models/$n.glb")
done
