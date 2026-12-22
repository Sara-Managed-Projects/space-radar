#!/bin/bash
# Build the landers of batch layers-4 (2026-12-21): json (python, here) -> .glb (node, tools/vostok-builder/write-glb-parts.mjs) in site/models/.
#   luna-9, luna-13 (luna9.py), huygens (huygens.py), beagle-2 (beagle2.py), venera-7 (venera7.py), luna-24, luna-23 (luna24.py, from site/models/luna-16.glb)
#   luna-16 (batch layers-7: luna16.py moves the shipped file's coplanar faces 5 mm out; run by name only, it rewrites its own source)
#   luna-17 (batch layers-9: luna17.py, the Ye-8 landing stage of Luna 17 and 21 with its ramps down, from site/models/luna-16.glb)
#   pioneer-venus-small (batch layers-9: pvday.py, the Pioneer Venus Day Probe)
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/lander-builder/build.sh [name ...]
set -euo pipefail
if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ]; then
  echo "usage: GLTFKIT=<dir with node_modules> tools/lander-builder/build.sh [luna-9 luna-13 huygens beagle-2 venera-7 luna-24 luna-23 luna-17 pioneer-venus-small luna-16]   (writes site/models/<name>.glb)"
  exit 0
fi
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
OUT="$HERE/out"
mkdir -p "$OUT"
NAMES=("$@")
[ ${#NAMES[@]} -eq 0 ] && NAMES=(luna-9 luna-13 huygens beagle-2 venera-7 luna-24 luna-23 luna-17 pioneer-venus-small)
for n in "${NAMES[@]}"; do
  case "$n" in
    luna-9|luna-13) python3 "$HERE/luna9.py" "$n" "$OUT/$n.json" ;;
    huygens) python3 "$HERE/huygens.py" "$OUT/$n.json" ;;
    beagle-2) python3 "$HERE/beagle2.py" "$OUT/$n.json" ;;
    venera-7) python3 "$HERE/venera7.py" "$OUT/$n.json" ;;
    luna-24|luna-23)
      [ -f "$OUT/luna16.json" ] || (cd "$GLTFKIT" && node "$HERE/glb-to-json.mjs" "$ROOT/site/models/luna-16.glb" "$OUT/luna16.json")
      python3 "$HERE/luna24.py" "$n" "$OUT/luna16.json" "$OUT/$n.json" ;;
    luna-17)
      [ -f "$OUT/luna16.json" ] || (cd "$GLTFKIT" && node "$HERE/glb-to-json.mjs" "$ROOT/site/models/luna-16.glb" "$OUT/luna16.json")
      python3 "$HERE/luna17.py" "$OUT/luna16.json" "$OUT/$n.json" ;;
    pioneer-venus-small) python3 "$HERE/pvday.py" "$OUT/$n.json" ;;
    luna-16)
      (cd "$GLTFKIT" && node "$HERE/glb-to-json.mjs" "$ROOT/site/models/luna-16.glb" "$OUT/luna16-shipped.json")
      python3 "$HERE/luna16.py" "$OUT/luna16-shipped.json" "$OUT/$n.json" ;;
    *) echo "unknown model: $n" >&2; exit 2 ;;
  esac
  (cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$OUT/$n.json" "$ROOT/site/models/$n.glb")
done
