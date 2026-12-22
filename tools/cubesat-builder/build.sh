#!/bin/bash
# Build the CubeSat models of release 2.0.0 (batch m2-buses), the PocketQube forms (smallsat-6) and the -4pan, -3pan, -1pan, -boom and -sail forms (smallsat-7): json (python, here) -> .glb (node, tools/stage-builder/write-glb.mjs) in site/models/.
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/cubesat-builder/build.sh [0.5u 1u 1.5u 2u 3u 3u-wings 4u 6u 6u-wings 8u 8u-wings 12u 12u-wings 16u 16u-wings 1p 1p-ant 1.5p 2p 3p 3p-wings 3u-4pan 6u-4pan 8u-4pan 12u-4pan 16u-4pan 6u-3pan 3u-1pan 6u-1pan 8u-1pan 12u-1pan 2u-boom 3u-boom 4u-boom 1u-sail 12u-sail]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
mkdir -p "$HERE/out"
for m in ${@:-0.5u 1u 1.5u 2u 3u 3u-wings 4u 6u 6u-wings 8u 8u-wings 12u 12u-wings 16u 16u-wings 1p 1p-ant 1.5p 2p 3p 3p-wings 3u-4pan 6u-4pan 8u-4pan 12u-4pan 16u-4pan 6u-3pan 3u-1pan 6u-1pan 8u-1pan 12u-1pan 2u-boom 3u-boom 4u-boom 1u-sail 12u-sail}; do
  python3 "$HERE/run.py" "$m" --export > /dev/null
  (cd "$GLTFKIT" && node "$ROOT/tools/stage-builder/write-glb.mjs" "$HERE/out/cubesat-$m.json" "$ROOT/site/models/cubesat-$m.glb")
done
