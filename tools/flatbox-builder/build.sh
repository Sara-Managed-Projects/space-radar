#!/bin/bash
# Build the flat-box second pass (internal #411): json (python, here) -> .glb (node, tools/stage-builder/write-glb.mjs) in site/models/.
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/flatbox-builder/build.sh starlink_v1 gps_iir gps_iif gps_iii galileo_foc glonass_k sentinel_2 sentinel_3 iceye himawari pace eos_06 kompsat_5 irnss hawkeye360_defiant grus_1 grus_3 orbcomm_og2 orbcomm_og1 ion_scv centispace_1 centispace_2 tianqi jilin1_shipin kuiper qianfan guowang_cast guowang_secm guowang_galaxy superview_neo1 superview_neo2 superview_neo3 piesat_1a piesat_1b jilin1_gf03 jilin1_gf02 jilin1_kuanfu01 jilin1_kuanfu02 si_300 dubaisat_1 khalifasat gokturk_2 theos_2 teleos_2 perusat_1 kazeosat_1 nigeriasat_2 kazeosat_2 pleiades_neo enmap prisma gosat_2 kompsat_2 saral scatsat_1 hysis eos_04 oceansat_2 cartosat_1 firesat vindler muon_sat theos  (grus.py and centispace.py are shared parts) sda_t1tl_york sda_t1tl_lockheed sda_t1tl_northrop worldview_legion strela_3 rassvet_3 globalstar_3 globalstar_1 ekspress_1000n ekspress_103 ekspress_at ekspress_am8 ekspress_2000 ekspress_am6 eutelsat_quantum spacebus_4000c_straight spacebus_4000c_cross spacebus_4000c_cross7 spacebus_neo spacebus_neo_200_vhts spacebus_neo_200_ku eurostar_neo_hotbird eurostar_neo_36d co3d dmc3 cas500_1 cas500_3 cas500_4 blacksky_gen3 milstar_1 milstar_2 dscs_3 gssap telesat_leo_vantage_1 telesat_leo_3 impulse_mira impulse_mira_2 gaofen_1b gaofen_5 gaofen_7 gaofen_9 gaofen_11 gaofen_13 gaofen_14 gaofen_2 gaofen_4 gaofen_6 gaofen_8 gaofen_dm superview_1 jilin1_shipin03 jilin1_guangpu tianqi_8 tianqi_6 geesat persona naprazheniye lotos_subsat mozhaets_6 ru_unk_a ru_unk_b usa_p11 usa_sldcom emka plazma_a oko_us_k nivelir skrl_756 karat_200 ru_14f166 ru_14f166_ss garpun tselina_d parus bars_m eks_tundra lotos_s pion_nks blagovest geo_ik_2 cbas espasat ekspress_md2 ekspress_am44 oneweb_arrow scisat alos4 gcom_c cses capella_acadia ghgsat_c planet_pelican dampe xposat eos08 aws formosat5 eucropis tanager1 tds1 etihadsat paktes1a kazstsat eseo formosat8a vrss1 mbzsat geoeye1 sapphire stsat3 lapana3 flp formosat7r flex spaceeyet jilin1_gxa jilin1_gf07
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
