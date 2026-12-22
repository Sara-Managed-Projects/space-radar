#!/bin/bash
# Build the launch-layer rockets (internal #409, #127): json (python, here) -> .glb (node, the Vostok builder's
# write-glb-parts.mjs: named part nodes, one `own #hex` material per colour, meshopt) in site/models/.
#   GLTFKIT=<dir with node_modules/@gltf-transform/{core,extensions,functions} and meshoptimizer> tools/launch-builder/build.sh [rocket ...] (the cases below; none: all)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
export PATH=$HOME/space-radar-handoff/seed/bin:$PATH
: "${GLTFKIT:?set GLTFKIT to a directory whose node_modules holds @gltf-transform/core, extensions, functions and meshoptimizer}"
OUT="${OUT:-$HERE/out}"
mkdir -p "$OUT"
for m in ${@:-falcon9 falcon-heavy starship new-glenn long-march-5 electron long-march-2c long-march-2d long-march-3b ariane-62 ariane-64 vulcan-vc2s vulcan-vc4s h3-22 h3-30 soyuz-2-fregat vulcan-vc4l ariane-62-block-2 ariane-64-block-2 h3-24 eris-block-1 zero stoke-nova long-march-10a astra-rocket-4 gaganyaan-tv-d1 callisto hyimpulse-sl1 themis hanbit-nano orbex-prime skyrora-xl rfa-one latitude-zephyr maia miura-5 neutron terran-r spectrum long-march-10 gravity-1 gravity-2 kinetica-1 hyperbola-3 nebula-1 vulcan-vc6l delta-iv-heavy proton-m angara-a5 angara-12 minotaur-i minotaur-iv firefly-alpha epsilon-s kuaizhou-1a kuaizhou-11 ceres-1 zhuque-2 zhuque-2e long-march-5b long-march-12a nuri long-march-4b long-march-2f long-march-6a long-march-6c long-march-8a long-march-12 atlas-v-n22 atlas-v-551 pslv-xl pslv-ca lvm3 gslv-mk2 sslv vega-c jielong-3 kairos small-launcher-form}; do
  case $m in
    falcon9) py=falcon.py; id=falcon9-launch ;;
    falcon-heavy) py=falcon.py; id=falcon-heavy-launch ;;
    starship) py=starship.py; id=starship-launch ;;
    long-march-5) py=longmarch5.py; id=long-march-5-launch ;;
    new-glenn) py=newglenn.py; id=new-glenn-launch ;;
    electron) py=electron.py; id=electron-launch ;;
    long-march-2c) py=longmarch2.py; id=long-march-2c-launch ;;
    long-march-2d) py=longmarch2.py; id=long-march-2d-launch ;;
    long-march-3b) py=longmarch3b.py; id=long-march-3b-launch ;;
    ariane-62) py=ariane6.py; id=ariane-62-launch ;;
    ariane-64) py=ariane6.py; id=ariane-64-launch ;;
    vulcan-vc2s) py=vulcan.py; id=vulcan-vc2s-launch ;;
    vulcan-vc4s) py=vulcan.py; id=vulcan-vc4s-launch ;;
    vulcan-vc4l) py=vulcan.py; id=vulcan-vc4l-launch ;;
    ariane-62-block-2) py=ariane6.py; id=ariane-62-block-2-launch ;;
    ariane-64-block-2) py=ariane6.py; id=ariane-64-block-2-launch ;;
    h3-24) py=h3.py; id=h3-24-launch ;;
    h3-22) py=h3.py; id=h3-22-launch ;;
    h3-30) py=h3.py; id=h3-30-launch ;;
    soyuz-2-fregat) py=soyuz2.py; id=soyuz-2-fregat-launch ;;
    long-march-4b) py=longmarch_more.py; id=long-march-4b-launch ;;
    long-march-2f) py=longmarch_more.py; id=long-march-2f-launch ;;
    long-march-6a) py=longmarch_more.py; id=long-march-6a-launch ;;
    long-march-6c) py=longmarch_more.py; id=long-march-6c-launch ;;
    long-march-8a) py=longmarch_more.py; id=long-march-8a-launch ;;
    long-march-12) py=longmarch_more.py; id=long-march-12-launch ;;
    atlas-v-n22) py=atlas.py; id=atlas-v-n22-launch ;;
    atlas-v-551) py=atlas.py; id=atlas-v-551-launch ;;
    pslv-xl) py=isro.py; id=pslv-xl-launch ;;
    pslv-ca) py=isro.py; id=pslv-ca-launch ;;
    lvm3) py=isro.py; id=lvm3-launch ;;
    gslv-mk2) py=isro.py; id=gslv-mk2-launch ;;
    sslv) py=isro.py; id=sslv-launch ;;
    vega-c) py=vega.py; id=vega-c-launch ;;
    epsilon-s) py=asia_more.py; id=epsilon-s-launch ;;
    kuaizhou-1a) py=asia_more.py; id=kuaizhou-1a-launch ;;
    kuaizhou-11) py=asia_more.py; id=kuaizhou-11-launch ;;
    ceres-1) py=asia_more.py; id=ceres-1-launch ;;
    zhuque-2) py=asia_more.py; id=zhuque-2-launch ;;
    zhuque-2e) py=asia_more.py; id=zhuque-2e-launch ;;
    long-march-5b) py=asia_more.py; id=long-march-5b-launch ;;
    long-march-12a) py=asia_more.py; id=long-march-12a-launch ;;
    nuri) py=asia_more.py; id=nuri-launch ;;
    vulcan-vc6l) py=vulcan.py; id=vulcan-vc6l-launch ;;
    delta-iv-heavy) py=heavy_more.py; id=delta-iv-heavy-launch ;;
    proton-m) py=heavy_more.py; id=proton-m-launch ;;
    angara-a5) py=heavy_more.py; id=angara-a5-launch ;;
    angara-12) py=heavy_more.py; id=angara-12-launch ;;
    minotaur-i) py=heavy_more.py; id=minotaur-i-launch ;;
    minotaur-iv) py=heavy_more.py; id=minotaur-iv-launch ;;
    firefly-alpha) py=heavy_more.py; id=firefly-alpha-launch ;;
    neutron) py=new_more.py; id=neutron-launch ;;
    terran-r) py=new_more.py; id=terran-r-launch ;;
    spectrum) py=new_more.py; id=spectrum-launch ;;
    long-march-10) py=new_more.py; id=long-march-10-launch ;;
    gravity-1) py=new_more.py; id=gravity-1-launch ;;
    gravity-2) py=new_more.py; id=gravity-2-launch ;;
    kinetica-1) py=new_more.py; id=kinetica-1-launch ;;
    hyperbola-3) py=new_more.py; id=hyperbola-3-launch ;;
    nebula-1) py=new_more.py; id=nebula-1-launch ;;
    themis) py=small_more.py; id=themis-launch ;;
    hanbit-nano) py=small_more.py; id=hanbit-nano-launch ;;
    orbex-prime) py=small_more.py; id=orbex-prime-launch ;;
    skyrora-xl) py=small_more.py; id=skyrora-xl-launch ;;
    rfa-one) py=small_more.py; id=rfa-one-launch ;;
    latitude-zephyr) py=small_more.py; id=latitude-zephyr-launch ;;
    maia) py=small_more.py; id=maia-launch ;;
    miura-5) py=small_more.py; id=miura-5-launch ;;
    eris-block-1) py=newcomer_more.py; id=eris-block-1-launch ;;
    zero) py=newcomer_more.py; id=zero-launch ;;
    stoke-nova) py=newcomer_more.py; id=stoke-nova-launch ;;
    long-march-10a) py=newcomer_more.py; id=long-march-10a-launch ;;
    astra-rocket-4) py=newcomer_more.py; id=astra-rocket-4-launch ;;
    gaganyaan-tv-d1) py=newcomer_more.py; id=gaganyaan-tv-d1-launch ;;
    callisto) py=newcomer_more.py; id=callisto-launch ;;
    hyimpulse-sl1) py=newcomer_more.py; id=hyimpulse-sl1-launch ;;
    jielong-3) py=l16_more.py; id=jielong-3-launch ;;
    kairos) py=l16_more.py; id=kairos-launch ;;
    small-launcher-form) py=l16_more.py; id=small-launcher-form-launch ;;
    *) echo "unknown rocket $m" >&2; exit 2 ;;
  esac
  python3 "$HERE/$py" "$OUT" "$m"
  (cd "$GLTFKIT" && node "$ROOT/tools/vostok-builder/write-glb-parts.mjs" "$OUT/$id.json" "$ROOT/site/models/$id.glb")
done
