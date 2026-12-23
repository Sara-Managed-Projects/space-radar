#!/bin/bash
# Build the launch pads of batches layers-9 and layers-12 (2026-12-22): json (python, here) -> .glb (node, tools/vostok-builder/write-glb-parts.mjs) in site/models/.
#   slc-40 (slc40.py, Space Launch Complex 40 at Cape Canaveral), baikonur-site-1 (site1.py, Baikonur Site 1, Gagarin's Start)
#   layers-12: lc-39a (lc39a.py, Kennedy's Launch Complex 39A), slc-41 (slc41.py), slc-4e (slc4e.py, Vandenberg), ela-4 (ela4.py, Kourou)
#   layers-21 (2026-12-23, on padkit.py): lc-39a-starship, slc-2w, lc-36, ela-1, mahia-lc-1b, xichang-lc-3, jiuquan-la-94, jiuquan-lm-12,
#     haiyang-ship, wenchang-clc-2, tanegashima-lp-2, uchinoura-mu, kii, sdsc-flp, sdsc-slp, bowen-eris (one file each), and the two forms cape-pad-form and wallops-pad-form (padform.py)
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/pad-builder/build.sh [name ...]
set -euo pipefail
if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ]; then
  echo "usage: GLTFKIT=<dir with node_modules> tools/pad-builder/build.sh [name ...]   (writes site/models/<name>.glb)"
  exit 0
fi
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
OUT="$HERE/out"
mkdir -p "$OUT"
NAMES=("$@")
L21=(lc-39a-starship slc-2w lc-36 ela-1 mahia-lc-1b xichang-lc-3 jiuquan-la-94 jiuquan-lm-12 haiyang-ship wenchang-clc-2 tanegashima-lp-2
     uchinoura-mu kii sdsc-flp sdsc-slp bowen-eris)
[ ${#NAMES[@]} -eq 0 ] && NAMES=(slc-40 baikonur-site-1 lc-39a slc-41 slc-4e ela-4 "${L21[@]}" cape-pad-form wallops-pad-form)
for n in "${NAMES[@]}"; do
  case "$n" in
    slc-40) python3 "$HERE/slc40.py" "$OUT/$n.json" ;;
    baikonur-site-1) python3 "$HERE/site1.py" "$OUT/$n.json" ;;
    lc-39a) python3 "$HERE/lc39a.py" "$OUT/$n.json" ;;
    slc-41) python3 "$HERE/slc41.py" "$OUT/$n.json" ;;
    slc-4e) python3 "$HERE/slc4e.py" "$OUT/$n.json" ;;
    ela-4) python3 "$HERE/ela4.py" "$OUT/$n.json" ;;
    cape-pad-form|wallops-pad-form) python3 "$HERE/padform.py" "$n" "$OUT/$n.json" ;;
    lc-39a-starship) python3 "$HERE/lc39a_starship.py" "$OUT/$n.json" ;;
    slc-2w) python3 "$HERE/slc2w.py" "$OUT/$n.json" ;;
    lc-36) python3 "$HERE/lc36.py" "$OUT/$n.json" ;;
    ela-1) python3 "$HERE/ela1.py" "$OUT/$n.json" ;;
    mahia-lc-1b) python3 "$HERE/mahia_lc1b.py" "$OUT/$n.json" ;;
    xichang-lc-3) python3 "$HERE/xichang_lc3.py" "$OUT/$n.json" ;;
    jiuquan-la-94) python3 "$HERE/jiuquan_la94.py" "$OUT/$n.json" ;;
    jiuquan-lm-12) python3 "$HERE/jiuquan_lm12.py" "$OUT/$n.json" ;;
    haiyang-ship) python3 "$HERE/haiyang_ship.py" "$OUT/$n.json" ;;
    wenchang-clc-2) python3 "$HERE/wenchang_clc2.py" "$OUT/$n.json" ;;
    tanegashima-lp-2) python3 "$HERE/tanegashima_lp2.py" "$OUT/$n.json" ;;
    uchinoura-mu) python3 "$HERE/uchinoura_mu.py" "$OUT/$n.json" ;;
    kii) python3 "$HERE/kii.py" "$OUT/$n.json" ;;
    sdsc-flp) python3 "$HERE/sdsc_flp.py" "$OUT/$n.json" ;;
    sdsc-slp) python3 "$HERE/sdsc_slp.py" "$OUT/$n.json" ;;
    bowen-eris) python3 "$HERE/bowen_eris.py" "$OUT/$n.json" ;;
    *) echo "unknown model: $n" >&2; exit 2 ;;
  esac
  (cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$OUT/$n.json" "$ROOT/site/models/$n.glb")
done
