#!/bin/bash
# Build the flat-box second pass (internal #411): json (python, here) -> .glb (node, tools/stage-builder/write-glb.mjs) in site/models/.
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/flatbox-builder/build.sh starlink_v1 gps_iir gps_iif gps_iii galileo_foc glonass_k sentinel_2 sentinel_3 iceye himawari pace eos_06 kompsat_5 irnss hawkeye360_defiant grus_1 grus_3 orbcomm_og2 orbcomm_og1 ion_scv centispace_1 centispace_2 tianqi jilin1_shipin kuiper qianfan guowang_cast guowang_secm guowang_galaxy superview_neo1 superview_neo2 superview_neo3 piesat_1a piesat_1b jilin1_gf03 jilin1_gf02 jilin1_kuanfu01 jilin1_kuanfu02 si_300 dubaisat_1 khalifasat gokturk_2 theos_2 teleos_2 perusat_1 kazeosat_1 nigeriasat_2 kazeosat_2 pleiades_neo enmap prisma gosat_2 kompsat_2 saral scatsat_1 hysis eos_04 oceansat_2 cartosat_1 firesat vindler muon_sat jilin1_gxa jilin1_gf07 dmc3 cas500 co3d theos  (grus.py and centispace.py are shared parts) sda_t1tl_york sda_t1tl_lockheed sda_t1tl_northrop worldview_legion strela_3 rassvet_3 globalstar_3 globalstar_1 ekspress_1000n ekspress_103 ekspress_at ekspress_am8 ekspress_2000 ekspress_am6 eutelsat_quantum
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
mkdir -p "$HERE/out"
for m in "$@"; do
  id=$(python3 -c "import sys; sys.path.insert(0, '$HERE'); import $m; print($m.FILE_ID)")
  NORENDER=1 python3 "$HERE/run.py" "$m" > /dev/null
  (cd "$GLTFKIT" && node "$ROOT/tools/stage-builder/write-glb.mjs" "$HERE/out/$id.json" "$ROOT/site/models/$id.glb")
done
