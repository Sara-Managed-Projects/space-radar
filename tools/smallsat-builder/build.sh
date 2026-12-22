#!/bin/bash
# Build the small-satellite family models (smallsat batches, 2026-12): json (python, here) -> .glb (node, tools/stage-builder/write-glb.mjs) in site/models/.
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/smallsat-builder/build.sh <module> [<module> ...]
# A module <m>.py here writes site/models/<FILE>.glb, where FILE is the module's own `FILE` (default: <m> with underscores as dashes).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$HOME/.local/node/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
mkdir -p "$HERE/out"
for m in "$@"; do
  FILE=$(cd "$HERE" && python3 -c "import sys; sys.path.insert(0, '../stage-builder'); import $m as x; print(getattr(x, 'FILE', '$m'.replace('_', '-')))")
  python3 "$HERE/run.py" "$m" --export > /dev/null
  (cd "$GLTFKIT" && node "$ROOT/tools/stage-builder/write-glb.mjs" "$HERE/out/$m.json" "$ROOT/site/models/$FILE.glb")
done
