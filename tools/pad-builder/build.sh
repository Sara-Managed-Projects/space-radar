#!/bin/bash
# Build the launch pads of batch layers-9 (2026-12-22): json (python, here) -> .glb (node, tools/vostok-builder/write-glb-parts.mjs) in site/models/.
#   slc-40 (slc40.py, Space Launch Complex 40 at Cape Canaveral), baikonur-site-1 (site1.py, Baikonur Site 1, Gagarin's Start)
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/pad-builder/build.sh [slc-40 baikonur-site-1]
set -euo pipefail
if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ]; then
  echo "usage: GLTFKIT=<dir with node_modules> tools/pad-builder/build.sh [slc-40 baikonur-site-1]   (writes site/models/<name>.glb)"
  exit 0
fi
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
OUT="$HERE/out"
mkdir -p "$OUT"
NAMES=("$@")
[ ${#NAMES[@]} -eq 0 ] && NAMES=(slc-40 baikonur-site-1)
for n in "${NAMES[@]}"; do
  case "$n" in
    slc-40) python3 "$HERE/slc40.py" "$OUT/$n.json" ;;
    baikonur-site-1) python3 "$HERE/site1.py" "$OUT/$n.json" ;;
    *) echo "unknown model: $n" >&2; exit 2 ;;
  esac
  (cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$OUT/$n.json" "$ROOT/site/models/$n.glb")
done
