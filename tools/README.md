# tools/

Things run by hand on a laptop. CI does not run them; each file's head comment says why it exists.

| file | what it is for |
|---|---|
| `serve.py` | a threaded static server for `site/` (the app asks for ~90 files at boot) |
| `cdp.mjs` | run a script inside the page in a real headless Chrome, with a screenshot |
| `render-trip.mjs`, `render-trip.lib.mjs` | a trip as a video for YouTube (below) |
| `hero-clips.mjs` | a 5 to 10 second clip of each deep-space hero's arrival on `render-trip.mjs`'s film clock, a row a frame, and the motion defects found (below) |
| `sheet-png.mjs`, `*.html`, `trip-pictures.probe.js`, `moment-pictures.probe.js` | contact sheets and probes |
| `systems.probe.js` | the star systems walk: six systems framed, a planet's card, the `#go=` link on a phone (its header says how) |
| `walk.mjs`, `walk.probe.js` | the regression walk: every flow of the product at two sizes, with contact sheets (below) |
| `chromelock.mjs` | the one-Chrome-on-the-machine lock `walk.mjs` takes; `node tools/chromelock.mjs --wait=20` says who holds it and starts no Chrome |
| `pr-pictures.sh` | put pictures into a pull request's description from the command line: `tools/pr-pictures.sh <number> shot.png="caption" ...` (shrunk, kept on the branch `screens`, shown under "Pictures"). A pull request that changes what is drawn owes one: `scripts/pr_pictures.py` |
<!-- 0078 r14-m1: begin -->
| `stage-builder/` | the parametric rocket-stage builder of release 1.4.0 (stage r14-m1): `stagelib.py` (tank barrels with weld rings, domes, cones, truss bands, bells with nozzle extensions, bottles, thruster pods, foil), `stages.py` (the thirteen stages, each a few dozen calls with the published dimensions as arguments; `python3 stages.py delta2 falcon9`), `lib.py` (the part library of 1.3.0), `write-glb.mjs` (json to the shipped .glb) and `fastrender.py` (a quick six-view picture of a json) |
<!-- 0078 r14-m1: end -->
<!-- 0079 c2: begin -->
| `msl-builder/` | the Mars Science Laboratory's aeroshell (`msl-entry`: heat shield, back shell) and descent stage (`msl-descent-stage`) of the Curiosity Moment (release 1.7.9), in code on `vostok-builder/vlib.py`: `msl.py`, `GLTFKIT=<dir> tools/msl-builder/build.sh [entry descent]` |
| `vostok-builder/` | the parts-aware builder of release 1.5.0 (stage r15-c2): `vlib.py` (a tree of NAMED PART nodes, each with its own origin, on the stage builder's part library), `r7.py`, `vostok3ka.py`, `seat.py`, `chutes.py` (one module a model, the published dimensions as arguments), `write-glb-parts.mjs` (json to the shipped .glb, one node a part) and `render.py` (a numpy z-buffer picture of a json, without a browser); `GLTFKIT=<dir with node_modules> tools/vostok-builder/build.sh [r7 3ka seat chutes]` |
<!-- 0079 c2: end -->
<!-- b190-probes: begin -->
| `venera-builder/` | the Venera 9 and 10 landers of release 1.9.0 (batch E), in code on `vostok-builder/vlib.py`: `venera.py`, `GLTFKIT=<dir> tools/venera-builder/build.sh` |
<!-- b190-probes: end -->
<!-- 0080 b190-comms: begin -->
| `comms-builder/` | the Starlink V2 Mini file (`starlink-v2mini.glb`; the release 1.9.0 OneWeb draft and the held Iridium draft were removed on 2026-12-23: `oneweb.glb` is built by `flatbox-builder/oneweb_arrow.py`), in code on the part library of `stage-builder/lib.py`: `clib.py` (foil edges, dishes, hexagon-tiled antenna fields), `starlink_v2mini.py` (the published dimensions and what is ours, in its head comment), `run.py` (a six-view z-buffer picture of a module, no browser), `build.sh` (`GLTFKIT=<dir with node_modules> tools/comms-builder/build.sh [starlink_v2mini]`, json to the shipped .glb through `stage-builder/write-glb.mjs`) |
<!-- 0080 b190-comms: end -->
<!-- b200-m2-buses: begin -->
| `bus-builder/` | eight geostationary-bus drafts of release 2.0.0 (forge #117), HELD: nothing ships from it, and its README says why. `glib.py` on `stage-builder/lib.py`, one module a bus; `python3 tools/bus-builder/run.py <module>` for a quick picture |
| `weak-builder/` | the four rebuilds of release 2.1.0 (internal #400, #16, #73): `globalstar2.py`, `o3bmpower.py`, `galileoiov.py`, `fengyun3.py`, each with its head note (what is published, what was read off pictures and looked at only, what is ours), on `wlib.py` (the parts of `stage-builder/lib.py`, `comms-builder/clib.py` and `bus-builder/glib.py` plus pleated cones, hexagons and outline walls); `python3 run.py <module> [--body] [az,el ...]` writes a six-view z-buffer picture without a browser, `GLTFKIT=<dir> tools/weak-builder/build.sh globalstar2 o3bmpower galileoiov fengyun3` writes the four files in `site/models/` |
| `flatbox-builder/` | the flat-box second to fourth passes (internal #411, #79) and the families' first pass (forge #174): `starlink_v1.py`, `gps_iir.py`, `gps_iif.py`, `gps_iii.py`, `galileo_foc.py`, `glonass_k.py`, `sentinel_2.py`, `sentinel_3.py`, `iceye.py`, `himawari.py`, `pace.py`, `eos_06.py`, `kompsat_5.py`, `irnss.py`, and the families' first pass (forge #174) `hawkeye360_defiant.py`, `grus_1.py` and `grus_3.py` (on their shared `grus.py`), `orbcomm_og2.py`, and its second pass `orbcomm_og1.py`, `ion_scv.py`, `centispace_1.py` and `centispace_2.py` (on their shared `centispace.py`), `tianqi.py`, `jilin1_shipin.py`, the third pass `superview_neo1.py`, `superview_neo2.py`, `superview_neo3.py`, `piesat_1a.py` and `piesat_1b.py` (on their shared `piesat.py`), `jilin1_gf03.py`, `jilin1_gf02.py`, `jilin1_kuanfu01.py`, `jilin1_kuanfu02.py` (on their shared `jilin.py`), the fourth pass `gaofen_1b.py`, `gaofen_5.py`, `gaofen_7.py`, `gaofen_9.py`, `gaofen_11.py`, `gaofen_13.py` and `gaofen_14.py` (the last two on their shared `gaofen_col.py`),the seventh pass `geesat.py`, and the mega-constellations (internal #75, #886) `kuiper.py`, `qianfan.py` and Guowang's three illustrative makers' forms (`guowang_cast.py`, `guowang_secm.py`, `guowang_galaxy.py` on `guowang.py`), the military catalogue's unpictured craft (models-milcom-8) `persona.py`, `naprazheniye.py`, `lotos_subsat.py`, `mozhaets_6.py`, `ru_unk_a.py`, `ru_unk_b.py`, `usa_p11.py`, `usa_sldcom.py` on `milcom_forms.py`, each with its head note (what is published, what was read off pictures and looked at only, what is ours), on `flib.py` (the parts of `weak-builder/wlib.py` plus taped blanket faces in the shared `foil` role, isogrid pockets, cable runs, lugs, gimballed dishes, star trackers, helices and framed array wings); `python3 run.py <module> [--body] [az,el ...]` writes a z-buffer picture without a browser, `GLTFKIT=<dir> tools/flatbox-builder/build.sh starlink_v1 gps_iir gps_iif gps_iii galileo_foc glonass_k sentinel_2 sentinel_3 iceye himawari pace eos_06 kompsat_5 irnss` writes the fourteen files in `site/models/`; `sda_t1tl_york.py`, `sda_t1tl_lockheed.py`, `sda_t1tl_northrop.py`, `worldview_legion.py`, `strela_3.py`, `rassvet_3.py`, `globalstar_3.py`, `globalstar_1.py` (models-milcom-1); `ekspress_1000.py` (shared), `flatface.py` (flush panels, blanket tape and trackers: no depth fights), `ekspress_1000n.py`, `ekspress_103.py`, `ekspress_at.py`, `ekspress_am8.py`, `ekspress_2000.py`, `ekspress_am6.py`, `eutelsat_quantum.py` (models-milcom-4); `emka.py`, `plazma_a.py`, `oko_us_k.py`, `nivelir.py`, `skrl_756.py`, `karat_200.py`, `ru_14f166.py`, `ru_14f166_ss.py`, `garpun.py` (models-milcom-3); Ekspress-MD2, KazSat-2 and Ekspress-AM44 (models-milcom-9) `ekspress_md2.py`, `ekspress_am44.py` on `geo_forms.py`; `cbas.py` and `espasat.py` (models-milcom-7: illustrative forms, `kind: illustrative, origin: built`, with `inlay()` and `array_wing_flush()` in `flib.py`: no coplanar layers); `tselina_d.py`, `parus.py`, `bars_m.py`, `eks_tundra.py`, `lotos_s.py`, `pion_nks.py` (with `liana.py`), `blagovest.py`, `geo_ik_2.py`, and `milcom_flush.py`, their flush cells, blankets, trackers and dish (models-milcom-2); the fifth pass `gaofen_2.py`, `gaofen_4.py`, `gaofen_6.py`, `gaofen_8.py`, `gaofen_dm.py`; the sixth pass `superview_1.py`, `jilin1_shipin03.py`, `jilin1_guangpu.py`, `tianqi_8.py`, `tianqi_6.py` (the last four on the shared `jilin.py`); `milstar_1.py`, `milstar_2.py`, `dscs_3.py`, `gssap.py`, `telesat_leo_vantage_1.py`, `telesat_leo_3.py`, `impulse_mira.py`, `impulse_mira_2.py` (models-milcom-6, with `inlay()`, `inlay_poly()` and `array_wing_flush()` in `flib.py`: no coplanar layers); the eighth pass `co3d.py`, `dmc3.py`, `cas500_1.py`, `cas500_3.py` and `cas500_4.py` (on their shared `cas500.py`), `blacksky_gen3.py`; `spacebus_4000c_straight.py`, `spacebus_4000c_cross.py`, `spacebus_4000c_cross7.py` (with `sb4000c_parts.py`), `spacebus_neo.py` (Spacebus NEO-100), `spacebus_neo_200_vhts.py`, `spacebus_neo_200_ku.py`, `eurostar_neo_hotbird.py`, `eurostar_neo_36d.py` (models-milcom-5); the ninth pass `si_300.py`, `dubaisat_1.py`, `khalifasat.py`, `gokturk_2.py` and `kazeosat_1.py` (on their shared `satreci.py`) `theos_2.py`, `teleos_2.py`, `perusat_1.py`, `nigeriasat_2.py`, `kazeosat_2.py`, `pleiades_neo.py`, `enmap.py`, `prisma.py`, `gosat_2.py`, `kompsat_2.py`, `saral.py`, `scatsat_1.py`, `hysis.py`, `eos_04.py`, `oceansat_2.py`, `cartosat_1.py`, `firesat.py`, `vindler.py`, `muon_sat.py` and the illustrative `theos.py`; `jilin1_gxa.py`, `jilin1_gf07.py`; `xposat.py`, `eos08.py`; `aws.py`, `formosat5.py`; `eucropis.py`, `tanager1.py`, `tds1.py`; `etihadsat.py`, `paktes1a.py`, `kazstsat.py`, `eseo.py` (with `smallform.py`); `smallform.py`), `formosat8a.py`, `vrss1.py`; `mbzsat.py`; `geoeye1.py`, `sapphire.py`, `stsat3.py`, `lapana3.py`, `flp.py`, `formosat7r.py`; `flex.py`, `spaceeyet.py` |
| `flatbox-builder/cn_*.py` | the Chinese government, science and experimental satellites (models/cn-gov, 21 Dec 2026), on `flib.py`, with their shared parts in `cn_civil_kit.py`, `cn_geokit.py` and `cn_syparts.py`; routed by catalogue number from `site/js/data/familyroutes.js`; `GLTFKIT=<dir> tools/flatbox-builder/build.sh cn_fy4 ...` |
| `xrism-builder/` | XRISM and Hitomi rebuilt in code (internal #402), replacing two image-to-3D meshes: `xlib.py` (the shared octagonal bus, gold flare and drum, barrels, two three-panel paddles), `xrism.py`, `hitomi.py` (shorter drum, six barrels, the 6.4 m lattice bench and the HXI plate, two gamma-ray detectors), each with its head note; `GLTFKIT=<dir> tools/xrism-builder/build.sh xrism hitomi` writes `site/models/*.glb`; `run.py` draws a z-buffer picture without a browser |
| `cubesat-builder/` | the CubeSat files of release 2.0.0 (forge #118): `cube.py` (1U, 2U, 3U, 6U, 12U at the CubeSat Design Specification's sizes, stowed or with two deployed wings), `GLTFKIT=<dir> tools/cubesat-builder/build.sh [3u 3u-wings ...]` |
| `vostok-builder/blok_e_stage.py` | the spent Vostok third stage (Blok E, SL-3 R/B) as its own file: `r7.build_blok_e()` on its own (forge #60) |
<!-- b200-m2-buses: end -->
| `look-playwright.mjs`, `look-summary.mjs` | the look workflow's Firefox and WebKit runner, and its summary and verdict (below) |

Two of these in one command each. `cdp.mjs` runs a script inside a page: its `return` value is
printed as JSON, and `--shot` writes a PNG of the page after the script has run (a header lists
the other flags). It needs a real Chrome on the machine.

```sh
python3 tools/serve.py site 8177 &
node tools/cdp.mjs http://127.0.0.1:8177/ tests/probes/boot-timeline.js --shot=out.png
```

`sheet-png.mjs` writes a PNG of a contact sheet's WebGL buffer (no screenshot is involved). The
server must serve the repository root, not `site/`, because the sheet lives in `tools/`. It needs a
real Chrome too.

```sh
python3 tools/serve.py . 8190 &
node tools/sheet-png.mjs 'http://127.0.0.1:8190/tools/shape-sheet.html?m=telescope:gaia' out.png
```

## The regression walk

`node tools/walk.mjs --dir=<tree>` walks the product the way a visitor does, in a real headless
Chrome at 1440 × 900 and at 390 × 844: the home view (a Today card, the time scrubber dragged and
put back, a timeline mark, the Undo toast, the controls hint), search, the four tabs and the
Tonight sky, eight object cards, What to show, the debris view, the share sheet and photo mode,
four trips from intro to "Keep flying", present mode, six deep links, the lazy stand-ins (a first
click made the moment the control exists) and a second visit with the server gone. At every step
it takes a picture and measures: console errors, failed requests, elements wider than the window,
overlapping chrome, and on the phone targets under 44 px. Unit tests read the code; this is the
one tool that sees features where they meet. It was written on 2026-10-06, after fourteen pull
requests merged in a day, and found a toolbar wider than a phone, a toast across the planet it
announced and a hint over a card's buttons, none of which a test could have seen.

```sh
python3 scripts/minify_site.py --out /tmp/served --tree          # the tree a deploy serves
# the saved catalogues (see "Once per checkout" below; --tree links data/ to site/data), and the
# map from a record to its page, which a deploy builds and the "Its own page" link needs:
curl -sSf -o /tmp/served/object-pages.json https://www.spaceradar.ai/object-pages.json
node tools/walk.mjs --dir=/tmp/served                            # both sizes: about 35 min on a Mac
node tools/walk.mjs --dir=/tmp/served --phone --only=home,trips-old   # one size, two loads: 3 min
```

It prints one line per finding and writes, under `out/walk/` (or `--out=`): `walk-desktop.json`
and `walk-phone.json` (every step's measurements), `desktop/` and `phone/` (every picture) and
`sheet-<size>-NN.png`, twelve pictures to a contact sheet. **Read the sheets**: a black view, a
label over a card and a blurred close-up pass every measurement. The loads are named at the top
of `walk.mjs` (`--only=` takes those names or a flow's); the steps are in `walk.probe.js`.
Two flows are for a quiet machine and a real tab, and have not been run (internal #460): `--only=skip`
(the skip links and where focus lands, with real keys) and `--only=history` (Back and Forward between an ISS link
and a dated Moon link, reading the selection, the stage and the clock each time).

On a Mac it uses the GPU (`--gl=gpu`, two minutes a flow); anywhere else software rendering, which
is ten times slower: the full walk does not fit a CI job, so it is a local tool, run before a
release and after a day of merges. It blocks CelesTrak and Launch Library, as every probe here does.

**Only one headless Chrome may run on a machine at a time.** Two starve each other (software GL
most of all) into timeouts that read as dead controls, and a day of that is how a walk gets a bad
name. `walk.mjs` starts every Chrome holding a lock and waits for whoever has it: a directory
made with `mkdir`, holding its owner's pid, at `$SR_CHROME_LOCK` (default
`space-radar-chrome.lock` in the system's temp folder). Anything else that starts a headless
Chrome for this project on the same machine takes the same lock the same way: wait while the
directory exists, take it over when its pid is gone or it has not been touched for six minutes,
remove it when done. `cdp.mjs` run by hand does not take it: run one at a time, or wrap it.

A `cdp.mjs` step that fails answers the page instead of leaving it waiting: `await cdpShot()`,
`cdpCast()` and `cdpInput()` reject with the reason (an unwritable `--shot-dir`, a capture the
protocol refused), so a probe can catch it, and an uncaught one ends the run with `PAGE THREW`.
If Chrome dies mid-run every call still waiting is rejected and the run ends with a reason rather
than hanging until whatever cap wraps it: `DRIVER FAILED: chrome closed the debugging connection
(code 1006)` when the socket closes first, as it did in every measured run, or `DRIVER FAILED:
chrome exited ...` when the process exit is seen first.

| flag | what |
|---|---|
| `--port=8760` | the port the walk serves `--dir` on; its Chromes use the ports from `--port` + 80 up |
| `--timeout=840` | seconds one load may take before its Chrome is killed |
| `--lock-wait=1800` | seconds to wait for the lock before giving up |
| `--quiet-wait=300` | seconds to wait for another project's headless Chrome (one that takes no lock of ours) to finish before measuring beside it; the walk says so, twice, if it did (internal #460) |
| `--only=`, `--desktop`, `--phone`, `--out=`, `--gl=`, `--no-offline` | which loads, which sizes, where to write, which GL, skip the second visit |

It exits **0** when nothing measured as broken, **1** with findings, and **2** when a load ran out
of time or the lock could not be had: a walk that timed out has not passed, whatever else it found.

**The trips walk has two halves.** `tests/test_trips_walk.mjs` is the half CI runs: every stop of
every trip has a target that resolves, its narration on disc and a picture. The half that needs a
GPU is `node tools/walk.mjs --only=trips`: at each stop it reads the renderer's own counters and
reports a stop over `draw_calls_per_stop` or `triangles_per_stop` (`registry/budgets.yaml`), with
the numbers in `walk-<size>.json` beside the stop's name.

`?render=1` takes its time: `__srRender.ready` is the catalogues landed, the trip at its intro and
twelve film seconds of warm-up, measured at 44 real seconds on the served tree with the saved
catalogues on a throttled line. The `link-render` load waits 150 and, if that is not enough, says
which stage it stopped in (`__srRender.describe().stage`): `layers`, `warming`, `faces`, `settling`.

## A look from a machine that has time

A laptop that is busy cannot boot the page in a headless Chrome (on 2026-10-12 this one could not
in nine minutes, and five features were merged that no GPU had drawn). A GitHub runner can, in
about three. The workflow `look` (`.github/workflows/look.yml`) serves `site/` of any branch with
the live site's small saved data files, runs a probe from `tests/probes/look/`, and keeps the
pictures, what the probe returned, the page's errors and a one-page summary:

```sh
gh workflow run look.yml -f probe=worlds -f ref=<branch>
gh run list --workflow=look.yml --limit 3            # the run's id, once it has started
gh run watch <run id>
gh run download <run id> -n look-worlds-chromium -D /tmp/look     # the PNGs, out.json, err.txt, summary.md
sips -Z 800 /tmp/look/pluto-1-stage.png --out /tmp/look/small.png # shrink before reading a picture
```

| input | default | what it does |
|---|---|---|
| `probe` | `smoke` | a file under `tests/probes/look/` (table below) |
| `ref` | the dispatching ref | the branch or sha that is served; the tool and the probes are the dispatching ref's |
| `width`, `height` | 1440, 900 | the window |
| `mobile` | false | a phone: 390 x 844 with the tool's `--mobile` (touch, a phone's pixel ratio and user agent); with `width` and `height` given too, a phone of that size (`-f mobile=true -f width=360 -f height=780`) |
| `hold_latch` | true | load the page with `?look=1` (below); false looks at what a slow device really gets |
| `browser` | `chromium` | `chromium` (through `tools/cdp.mjs`), `firefox`, `webkit` (through `tools/look-playwright.mjs`), or `all` |
| `harvest` | empty | source ids with commas, fetched fresh by `python3 -m harvest --only <id>` and merged into the served `data/v1`: for a feed the live site has no copy of yet, e.g. `swpc-edited-events,donki-cme-analysis` for the Sun's flares and CMEs, `ocean-currents,ocean-temperature` for the currents |
| `subject` | empty | for a probe that takes one (`model`): a record id, e.g. `sat-25544`, or a name on the stations layer with dashes for spaces (`crew-dragon`); several ids joined by an underscore (`sat-57800_sat-38358`) are photographed one after another in one run, each picture named after its subject; `sat-100712.as.dragon-crs` photographs the NAMED route `dragon crs` on that record, for the picture only, when no craft of that name is in orbit that day (the summary says so in `standIn`); it reaches the page as `?lookSubject=` |

| probe | what it walks |
|---|---|
| `smoke` | home; a wide view; the Moon, Jupiter, the Sun, Saturn; the Earth with ocean currents when their data is there; four stops of the drift. Runs on every pull request that touches `site/js/scene/`, `site/js/main.js` or `site/textures/` |
| `worlds` | the eight planets and Pluto, each on its own stage in five pictures: as framed, a third and two thirds of a turn later from the sunward side (the clock turns the world, so every longitude is seen in daylight), and over each pole. A torn, mirrored or flat-filled map is in a picture |
| `sun` | the Sun's detail on. First its face of the day (internal spec 0076 W1-d), each place before (`sr.sunDetail.debug({ image: false, loops: false })`) and after, with frame intervals: arrival from the Earth's side under Film and under Measured, closer (the loops), from 80 degrees west (the picture's edge), the north pole; needs `-f harvest=sdo-aia-171` until the live site has SDO's picture. Then arrival, closer, the limb, the corona, inside a real flare and two hours into a real coronal mass ejection when the two feeds are there |
| `jupiter` | the Great Red Spot and Jupiter's faint ring (internal spec 0076 W2-b), the clock held at one instant: the spot under the Sun on the world's own map and on Hubble's face, then the ring from the night side under Camera and Deep and from the day side under Camera, Deep and Eye, then the stage as Go there frames it; each place a before (`sr.weather.setBeforeGiants`, `?look=1` only) and an after, with `sr.perf`'s numbers |
| `saturn` | the stage, the rings wide, edge-on and from the unlit side at today's Sun; then at the solstice of May 2017, when the north was lit: the rings large, over the A ring's outer edge at three heights (the Encke and Keeler gaps, the grains), the C ring, the Cassini Division, the north pole and its vortex. Fails when the fine structure never came in |
| `sea` | open ocean from close, where the Earth's map tiles are on: the mid-Atlantic's and the north-east Pacific's fracture zones straight down from 2 000 km and 600 km by day, as drawn and with the clouds taken off; then the Bahama banks and the coast of Senegal. Each note names the tile layer. Run it with `-f ref=main` for the same places on main |
| `lights` | each bright planet as a point of light beside a small Earth |
| `sharedtour` | the shared "Deimos" tour of 2 Dec 2026 (Moon, Mars, Pluto) stop by stop through `srMap.camera.fly` with each stop's stage, as the account's player flies it; returns each stop's stage, distance and drawn radii. `-f ref=main` is the before (the stage dropped, the camera inside Mars and Pluto) |
| `mars` | the stage and the whole disc at noon; then the clock set so that Olympus Mons is near its evening terminator (three distances) and its morning one, Valles Marineris at a low Sun, the terminator square-on, both poles, noon again over Tharsis. Fails when Mars never wore its relief and its height map |
| `clouds` | the Earth's clouds standing up (scene/earth.js `CLOUD_PARALLAX`), every view twice from the same place at the same clock: with the parallax, and with its steps at 0, which is main's flat layer. The whole Earth and straight down (each pair must be one picture); 420 km up with the day's tallest storm on the horizon and 1 000 km to its side, also as tier 2 steps it; the tallest cloud in the last light on the horizon, along the terminator and from above; the Measured look; following the station; the night side. Fails when the parallax is not on as the app booted, or is still on under Measured |
| `settings` | the Quality and Look rows of What to show (spec 0073): opened with the key L, photographed and measured (one line each, no label cut), each quality chosen through its own button with what `ctx.quality` then reports, then Measured and Film on Jupiter close with what the weather module says is drawn. Run it at 1440 x 900 and again with `-f mobile=true` |
| `drift` | the drift's "only space" option: the drift paused at a craft and at a world, each photographed with the names on and with only space on at the same moment, and the bar with its options open; fails when only space leaves a dot, a line or a label on, or when leaving it does not put back exactly what was drawn. It also returns how long each flight was planned to take. Run it at 1440 x 900 and again with `-f mobile=true` |
| `uipolish` | The maintainer's four of 2026-10-14: an object's card with its quiet row at rest and pressed; Tonight with Change place open; Follow, Ride along and Fly to it pressed from the ground (is the ground left, does the rig fly); then steadiness in numbers, frame by frame: the selection's dot as the GPU places it against the place its brackets work from, and the camera's aim against what it follows, for a low craft and a geostationary one followed in space, a geostationary one from the ground (the Earth's stage, and entered by See it from the Sun's) and the Moon followed at an hour a second. Run it at 1440 x 900 and again with `-f width=360 -f height=780`; `-f ref=main` is the same walk on main |
| `figureside` | a constellation seen from the side (ui/figureside.js): opened by a link (`#figure=orion`), Orion from the Sun's place and 35, 70 and 90 degrees round by the panel's slider; then the Big Dipper, Cassiopeia, the Southern Cross, Scorpius and Leo by the panel's list, each from the Sun and from 70 degrees; closed (the stage, the lens and the up are back); a western figure's story card with its button, pressed; the search row for "big dipper". Fails when a figure never opened or drew, the camera did not leave the Sun, or closing did not put things back. Run at 1440 x 900 and with `-f mobile=true`. |
| `r14-mwbh` | the Milky Way from inside and the black holes in 3D (release 1.4.0): Earth's night sky with the band from orbit and from the ground at Paranal (wide and at 20 degrees), leaving the Solar System towards the centre (from the Sun, 1 500, 4 000, 9 000 ly out, and 3 000 ly above the plane), then Sagittarius A*, M87* and Cygnus X-1 as their cards frame them and turned round, and Sagittarius A* from 30 M at its true size; the band's and the hole's stats beside each <!-- 0078 r14-mw-bh --> |
| `r15-a45` | stars and beyond the Milky Way (release 1.5.0 stages A4 and A5): the catalogues fetched only after `sr.loadMoreCatalogues()` (bytes per file); the stars HYG has no distance for on Trappist-1's sky sphere, held off and on, and the Garnet Star's card (no distance, the camera stays); Sirius's IAU-name row and a star the IAU named that HYG had not; Luhman 16 A, WD J2147-4035 and Gaia BH2; the Milky Way's stage with the pulsars off and on, PSR J0437-4715 and a magnetar; the Local Group's stage with the new layer off and on, a dwarf of the Local Group, the Virgo and Bullet Clusters, El Gordo, MoM-z14 and the first quasar beyond z = 7 with the quasars layer on. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` <!-- 0079 r15-a45 --> |
| `moment-stories` | the three stories of the Moments (release 1.6.0, internal spec 0079 C5 to C7): Vostok 1, Apollo 11 and Artemis II, three to five frames each at named seconds (the pad, the staging, the burn for the Moon, the landing, the entry, the ejection and the parachutes, the flyby), each beside the player's state (shot, clock, compression, chapter, caption, foot line), then the Moments shelf on the Earth pane and the card of Launch Complex 39A with its Replay row. Run it at `-f width=1600 -f height=900` |
| `moments-more` | the Apollo 13 Moment (release 1.7.0, internal #1058): the Saturn V on the pad, the S-II with its centre engine out, the panel of bay 4 blown off and the foil standing out of it, the Moon's far side, the service module as the crew photographed it and the capsule in entry, each with the player's own state beside it; the shelf and the card of Launch Complex 39A with a Replay row for each of its two stories. Run it at 1600 x 900. |
| `moments-curiosity` | Curiosity's entry, descent and landing (release 1.7.9, internal #1058): seventeen frames at named seconds (the aeroshell over the Martian limb, the shock layer, the parachute, the heat shield falling, the back shell letting go, the stage under power, the sky crane on its cords, the touchdown, the flyaway, the rover alone), each with the player's own state, then the shelf and the card of Gale crater. `-f width=1600 -f height=900` |
| `moments-newhorizons` | New Horizons at Pluto (release 1.7.9): eight frames from six hours out to 25 minutes after, then the card of Pluto. `-f width=1600 -f height=900` |
| `moments-voskhod-sts1` | the Moments of release 1.7.2 (internal #1058): Voskhod 2 (the Volga airlock out, Leonov at the end of his umbilical, coming back in head first, the sphere under its canopy over the taiga) and STS-1 (Columbia on the white tank at ignition, the boosters let go, in orbit with the bay doors open, the main gear on the lakebed at Edwards), each with the player's own state beside it; the two Sputnik 1 frames the 1.7.0 review found wrong (the night pad, the satellite over the Earth); the shelf with its seven stories and the card of Launch Complex 39A with three Replay rows. Run it at 1600 x 900. |
| `moments-hubble` | the Moment of release 1.7.7 (internal #1058), Hubble's deployment from Discovery (STS-31, 25 April 1990): twelve frames at named seconds (the telescope in its berth with the arm over the grapple fixture, snared, halfway out of the bay, the array masts out, the first array unrolling, the second stopped part-way, freed, the antenna booms, the swing to the release position, the second before release, the telescope free, Discovery trailing it), each with the player's own state beside it (the shot, the clock, the compression, the chapter, the caption, the foot line); then the shelf and the card of Launch Complex 39B with its Replay row. Run it at `-f width=1600 -f height=900` |
| `moments-falcon9` | the Moment of release 1.7.7 (internal #1058, #867), the first Falcon 9 landing (flight 20, ORBCOMM OG2 Mission 2): fifteen frames at named seconds (the stack at ignition on Space Launch Complex 40, the climb, main engine cut-off, the first stage turning at separation, the fairing let go, the boostback burn, the grid fins out, the top of the arc, the entry burn, the landing burn, the legs swinging down, touchdown on Landing Zone 1, the stage standing), each with the player's own state beside it; then the shelf and the cards of the pad and of the landing zone with their Replay rows. Run it at `-f width=1600 -f height=900` |
| `r151-fx` | the layers of release 1.5.0 that looked wrong, after the fix (release 1.5.1, stage fx-layers), the clock held at 2026-10-29 12:00 UTC: the comets on the Sun's stage (the Sun from the side from 2.5 au, the Solar System from 40 and 120 au, Halley selected), the Nearby stars rung from 40, 400 and 3 000 light-years and the galaxy rung from 30 kpc (planets as plain dots, the Milky Way's clusters only where the view reaches them), the Local Group rung from 6 000 and 2 500 million light-years (no ray out of the Sun) and along the Hubble Ultra Deep Field's own line. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |  <!-- 0079 r151 -->
| `films` | Uranus's rings at their own darkness and Neptune's beside them (internal spec 0076 W2-b), the clock held at one instant: Uranus's stage, low over the lit face of its rings, from high above, then the low view under Deep and Eye; Neptune's stage and its lit rings; each place a before (`sr.weather.setBeforeGiants`, `?look=1` only; on tier 0 the weather module is not loaded, so the before is the after) and an after, with `sr.perf`'s numbers |
| `tour` | the onboarding tour (`ui/onboarding.js`): the first visit's arrow at the rail's button, each step as it comes up, the four that wait with what their press opened (the timeline, What to show, the share sheet, Play on its own's list), and the page afterwards. Run it at 1440 x 900, with `-f mobile=true`, and on a 360 px phone (`-f mobile=true -f width=360 -f height=780`). Fails when a step never came up, when a caption is off the screen or over its own target, when a waiting caption lies over What to show or the Drift row, when a phone's sheet is at full over a step about the scene, or when something of the tour is left on the page |
| `onlyspace` | the drift's Only space over the Earth with what is laid on it: a data map, the aurora and the lightning on, the night side and the day side, then the eclipse of 12 August 2026 with its path on the ground; each off, on and off again at one paused moment, with every object's `visible` and layer masks written down. Fails when only space leaves one drawn or a mask is not put back, there or when the drift ends. Run it at 1440 x 900 and with `-f mobile=true` |
| `narrow` | the card's four actions and quiet row, and Tonight's city box with Use my location, on the narrowest phone (`-f width=320 -f height=700`): no sideways scroll, every control inside the screen, 44 px high and its words whole, each row on one line, and the keyboard's order (the document's, and real Tab presses through `cdpInput`) against the order the screen reads in. Fails on any of it |
| `deepspace` | the deep-space baseline of internal spec 0075: the maintainer's frame of 2026-10-14 (the Helix in front of the Large Magellanic Cloud and the Tarantula, selected and not), the Helix at arrival, close and turned 45 degrees, the LMC at arrival, wide, close and turned, the Tarantula selected and pulled back into the LMC, Andromeda at arrival, turned and close, the Milky Way from 46 kpc above its plane and edge on, then the Local Group, the Virgo region, a billion light-years, the 46.5 Gly shell and the climb's edge. Beside each picture: the stage, the distance in light-years, how much of each photograph is drawn, the names on screen and how many overlap, the card's and the HUD's first words, the renderer's counts and the median and 95th percentile of 20 frame intervals. Run it at `-f width=1600 -f height=900` and again with `-f mobile=true`; `-f ref=main` for today's app |
| `pick-grid` | what a click does, on four views (home, the Sun's stage, Saturn close, the stellar rung): a fixed grid of 40 mouse taps each, writing down what was selected, whether the stage or the camera moved, and which discs the spot was on; then ten named stars tapped where they are drawn. Run it on `-f ref=main` and on the branch and compare `total` |
| `pick-flight` | what a pointer gets and how a flight draws its subject (internal #340, #341, #342), with a REAL pointer (`cdpInput`: a mouse at desktop sizes, a finger on a phone). The ISS and Hubble, selected and put down: points on the drawn model, from the middle to the tips of the panels, tapped one by one (a hit is the model's own record). The home view of the Earth, then with every active satellite on: for every dot in front of the Earth the app's own decision (`sr.decisionAt`) at three points on its icon, a grid over the disc (the Earth where no icon is under the pointer), and real taps on lone and crowded icons and on empty Earth. Then five flights from the home view as the drift flies them (a rover on the Moon, a rover on Mars, a lander, the ISS, Voyager 1): every frame's flight share, camera distance and the model's size on screen, with pictures on the way and on arrival. Then where the camera stops at a site on another world, chosen from the home view and from beside Voyager 1 (`afar`): kilometres from the site, the world's disc and the model in pixels. `-f subject=sat-25544.flights` (or `.icons`, `.models`, `.crowd`, `.afar`, joined by underscores) runs those sections alone. Run it on `-f ref=main` and on the branch, each with `-f subject=sat-25544` (the run then saves the catalogue of every active satellite) and again with `-f mobile=true` |
| `frametime` | three scenes (home; Jupiter filling the view with its weather; the Sun's detail), the median and 95th percentile of 120 frame intervals each |
| `boot-tasks` | the boot's long tasks (forge #14): every main-thread task over 50 ms in the first 15 s and up to 25 s after the layers were ready (count, sum, longest, each one), the first frame (`sr:first-frame`, marked after main.js's first `render()`) and the first contentful paint. No pictures; compare a run with a run |
| `boot-profile` | the same stretch under the CPU profiler: `look-out/boot.cpuprofile` in the run's files and the top self time in `err.txt` (where the time went; the profiler slows the page, so the numbers are `boot-tasks`') |
| `strip-check` | is a 4k map uploaded in bands (scene/stripupload.js, forge #14) the same texture as the map uploaded whole? Each tier-1 Earth map loaded both ways in the page's own context, mip levels 0, 2, 5 and 9 read back by `texelFetch` and compared byte for byte; fails on any difference |
| `upload-log` | every big texture upload from the layers' landing to 25 s after (forge #14): `texImage2D`, `texSubImage2D`, `texStorage2D` of a million texels or more and every `generateMipmap`, each with its size, milliseconds, time and the app's frames on the stack; the slowest ten first |
| `model` | one craft's model in the app: the record is selected, the probe waits for its file to replace the procedural shape, moves the clock into sunlight if the craft is in the Earth's shadow, then the app's own framing and five places on its SUNWARD side at the same distance: right and left of the panel axis, square onto the lit face, along the panels, and from above (the Sun behind the camera, the camera never below the craft, so no view is black, into the glare or through the Earth; each view's line says how far the Sun is from the line of sight); then a seventh from below, from the Earth's side looking up at the craft's Earth face, where a navigation or radar satellite carries its antennas (still on the Sun's side, so the sunward flank is lit; the line says whether the Earth face itself is in sunlight); then an eighth from the side AWAY from the Sun, under the craft's horizon, with the card's lamp on for that one picture (the Sun never lights that side, and a dawn-dusk radar such as TerraSAR-X looks that way: its antenna; the line says the picture is lit by the lamp). The close-up sheet takes the same place as its fifth picture, `close-5-far-side`. Default: the Cygnus cargo ship on the stations layer (if none is up that day, the model on the ISS's record for the picture only, and the summary says so); `-f subject=<record id>` for any other. A route with a file is photographed again wearing the procedural shape the file replaces: its build, or the shape of its class when the route names none. For this probe the run also saves the column twin of the active catalogue (2.7 MB), so a satellite on "Satellites worth knowing" is on the page. A subject that is on no default layer (LAGEOS) is looked for again after the probe turns the layer of all active satellites on, as a visitor would. A landing site on another world (`-f subject=gale`) is photographed under the card's own lamp ("Light it", `setFloodLight`: the Sun's light left the rover black on black ground), in its own world's frame, and not from below; every line says so. A route that is still procedural, on a tree that has `models/<build>-candidate.glb`, is photographed again wearing that candidate. Where the served tree has `<file>-textured.glb`, the same again with that file's own texture, unlit. THEN THE CLOSE-UP SHEET (release 1.3.0): four views with the model filling nine tenths of the picture's short side through a lens for looking only (the camera at 1/k of the framing distance, the model k times its selected size, so it is as big in the world as the app draws it): right and left from the sunward side, square onto the lit face, from the Earth's side; the shape a file replaces is photographed as framed and from the same four. Pictures `...-close-N-...`; each view's `at` gives the model's centre and circle for cropping a sheet |  <!-- 0077 W1-a -->
| `r14-m6` | the `model` probe for stage m6's national Earth-observation files (eleven records, ten files) in one run (the subject list is capped at 80 characters, eight records, so the eleven are the default; `-f subject=m6` makes the workflow save the active catalogue's column twin): each craft as framed and from the four close places wearing its file, then the shape it replaces as framed and from the four close places. Run it at 1600 x 900 and again with `-f mobile=true` |  <!-- 0078 r14-m6 -->
| `moments-entry` | the glow of an entry where it meets the capsule's rim (release 1.6.2): Apollo 11's command module at three seconds of its entry and Orion at two, paused in the director's shot. Run it at `-f width=1200 -f height=800` |
| `moments-finish` | release 1.6.2 (internal #1054 to #1057): the cards of Baikonur Site 1, the Vostok 1 landing site and the Saturn V's pad, each with its Replay this moment row (it must exist and be on screen); then the player of the three stories at a few seconds each and with the chapters open, measuring every control (inside the window, not covered at its centre, not overlapping another, at least 36 px high, the page not wider than the window) and failing on any. Run it with `-f mobile=true` for the 390 px pass and again at 1440 x 900 |
| `moments` | the Moment player (internal spec 0079 C1, internal #1050) with its demonstration `demo-saturn`, opened as a link opens it (`#moment=demo-saturn&t=-9.5`) and paused at nine key seconds: the pad, ignition with the steam out of the trench, the base before lift-off, the long-lens tracking camera, the chase, the centre engine out, staging with the retro-rockets, the S-II's flames with the S-IC behind, the escape tower leaving; beside each the shot, the mission clock and the compression as printed, the chapter, the camera's height and the renderer's counts. Then the chapters opened in place, the visitor's camera dragged round the stack, the frame interval while it plays, a share link pasted over the page (it must land on its second, paused) and Escape (the map again, the address without the moment). Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |  <!-- 0079 C1 -->
<!-- 0079 c2: begin -->
| `r15-c2` | the four Vostok models of the Moments (release 1.5.0 stage r15-c2: `r7-8k72k`, `vostok-3ka`, `vostok-seat`, `vostok-chutes`; `-f subject=c2`) through the app's own loader, light and finish, each worn on a stand-in record by its named route (ISS, Tianhe, XRISM, NuSTAR) FOR THE PICTURE ONLY: as the app frames it; then the `model` probe's lens with the model HELD UPRIGHT (the hero layer tumbles a rocket) and fitted by metres a picture spans: the whole craft from four places on the Sun's side, each detail the registry row lists (the R-7's nose and block E, truss, shoulder and nozzle cluster; the capsule's sphere and hatch and its bottle ring; the seat's back and rockets; the canopies), and every named part moved away from the others, which proves in the app that each part is its own node. Fails when a part node the row lists is missing from the loaded file. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
<!-- 0079 c2: end -->
| `r13-w1d` | the small fixes of release 1.3.0 stage W1-d (internal spec 0077 task 4), one walk: Tonight with Change place open and a place set (each control's height, corner and fill beside the picture); the station stop of "Where people are living in space right now" on arrival and again after 25 held minutes of the clock (whether the Earth lies between the camera and the station, the HUD tag's words); Cassini's card with the clock in 1990, "Go to nearest available date" pressed and the card at the path's first moment; the time tape stepped back twice, every mark's box against the Now button's (a 0.5 px overlap fails). Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `hero-cycles` | a deep-space hero gives its memory back (internal #834): ten visits to one hero (`-f subject=helix`, `lmc`, `orion`, `m57`, `carina` or `smc`) and ten departures of twelve seconds, writing down after each what the renderer holds (`renderer.info.memory`), `sr.perf`'s estimate of the scene in MiB and the GPU's own time for a frame. Fails when the tenth departure holds more than two geometries or textures, or 2 MiB, more than the first, or when a visit never found the hero drawn. The same loop in node, over every shipped hero, is `tests/test_hero_cycles.mjs`. Run it at `-f width=1600 -f height=900` |
| `r12-orion` | the Orion Nebula as a hero (release 1.2.0 stage W1-a, internal spec 0076): every pose twice in one run, BEFORE (the hero's `shipped` switched off for the shot: the photograph, the glow, the holder) and AFTER: M42 at arrival, turned 30 and 60 degrees round theta1 Ori C, from the side, from behind (the dark cloud), 3 ly from the Trapezium, M43 at its framing and turned 50; then the Measured look and Low (T0) at 60 degrees. Beside each picture the angle off our line, the photograph's share, the hero's `sr.deep.stats()` row, the renderer's counts and p50/p95 of 20 frames. Fails when the hero never drew with its light and its front. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r12-edge` | stage W1-b (internal spec 0076, internal #781): the way out to the edge on the Local Group's stage: the local volume, 1, 20 and 40 billion light-years (the microwave map from inside, with its scale), the horizon from just outside with the map seen through it (only its inside is painted), the same turned 60 degrees, the 50 billion light-year endpoint by the climb. Each scene twice where the map is drawn: with it held off (`sr.shells.debug({ cmb: false })`, `?look=1` only: the before) and on. Beside each picture the shells' state and the words the screen reader is given. Run it at `-f width=1600 -f height=900` and again with `-f mobile=true` |
| `r12-truth` | the truth on every card (internal spec 0076 W1-c): the cards of a photograph (M42), a hero (the Helix, on our line and turned, with the HUD's tag), an illustration (the Milky Way from outside), a measured world (Mars) under the infrared sky, each with the row "How we know" open, plus the HUD tag's words. Beside each picture: the card's row hint, the legend's rows and the tag. On a ref without the row it photographs the same cards closed (the before). Run it at 1440 x 900 and on a 320 px phone (`-f mobile=true -f width=320 -f height=700`); `-f ref=main` for today's app |
| `heroes` | the baseline gallery of release 1.2.0 (internal spec 0076, stage W1-e): thirteen heroes (the Earth, the ISS, the Moon, the Sun, Jupiter, Saturn, the Helix, M42, the LMC, the Tarantula, Andromeda, the Milky Way from outside, the horizon), each at far, middle (the app's arrival), near and near turned 25 degrees, with the clock paused at 2026-10-15 12:00 UTC; then one WebGL context loss on the Earth, which fails the job when the context is not given back or the frame after it is dark. Beside each picture (out.json `scenes`, the summary's table and `heroes.csv`): the stage, distance, tier, look, exposure, seed and clock, p50/p95 of up to 60 drawn-frame intervals and of the loop's work, draw calls, triangles, textures, programs, an estimate of the GPU bytes the scene holds and the network bytes while it was measured, from `sr.perf` (`scene/perf.js`, tools only: fetched under `?look=1` or by `sr.wantPerf()`; no panel). `-f subject=jupiter_saturn` runs those alone, `-f subject=live` leaves the clock live. It is every later stage's before: run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r12-nearby` | the Moon at sunrise, its landing sites, the station's sunrise (release 1.2.0 stage W2-a, internal spec 0076): every Moon view twice from the same place at the same clock, with the shadows cast from LOLA's heights (scene/tiles.js) and with them switched off for the shot (`setCastShadows(false)`, the before): the gallery's "Moon near" pose, Copernicus at a morning Sun 8 degrees up from 350 and 110 km, Tycho at 6 degrees, Shackleton and the south pole, Apollo 15 at Hadley Rille and Apollo 17 in Taurus-Littrow from 45 km with their traced traverses; then the ISS at orbital sunrise when the line to the Sun grazes the air 12, 30 and 80 km up, each with the reddening off too (`setAirReddening(false)`). Beside each picture the Sun's height, the window of heights, the traverses shown and sr.perf's numbers. Fails when the shadows never came on at a desktop tier. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` (a phone is tier 0: no tiles, so its Moon pairs are the same) |
| `r13-w3d` | the Moon's named places, the traverses on Mars, Huygens, the small bodies (release 1.3.0 stage W3-d, internal spec 0077): "Tycho" typed into the search field; Copernicus, Tycho, Shackleton and the south pole each selected and flown to by the app (its arrival pose), the craters at a morning Sun; Spirit in Gusev and Opportunity on Meridiani by day from two heights, each with the traverse (after) and with its group hidden for the shot (before); Huygens selected, then from 900 km over Adiri; Ryugu, Itokawa and Didymos with Dimorphos each from four sides and a quarter of its measured turn later. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |  <!-- 0077 W3-d -->
| `r1720-mars` | Spirit's and Opportunity's traverses as a visitor first meets them (release 1.8.0, internal #992): each site selected and flown to by the app (its arrival pose, the height and the traverses the tiles say are shown), then from 3, 1.2 and 0.5 times the line's own length straight above its middle, the Sun 35 degrees up; every place with the traverse group hidden for the shot (the before) and drawn. On a phone (tier 0) the state must say no traverse is drawn. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r1720-tris` | where the triangles of the to-the-edge stops go (release 1.8.0, internal #994): out-to-the-edge and roof-to-the-edge walked as `tools/trips-cost.probe.js` walks them; at each stop the renderer's count of a frame and a census of the scene by group (visible meshes, instances, draw ranges, frustum), the worst stop in the summary's warnings. The stops of PICTURES are photographed, so `-f ref=main` gives the before. `-f subject=out-to-the-edge_roof-to-the-edge` (the default) names the trips |
| `r1720-owed` | the looks the bulk 2 and bulk 3 passes left owed (release 1.8.0, internal #565, #566, #569), one section each: a sunspot pair close up, the 'Following Saturn' line with the Tonight tab open, Earth events from the copy, `a-dark-sky`'s second stop held, at 3, 15 and 45 s, the names in the Earth frame (plain and after searching "orion"), the undo toast over the sheet's tabs. `-f subject=spots_toast` runs those sections alone (spots, saturn, events, darksky, names, toast). Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r15-b1` | the small bodies in their measured shapes (release 1.5.0 stage B1, internal spec 0079): Lutetia, Steins, Donaldjohanson, Arrokoth, Toutatis, Geographos, Kleopatra, Mithra, Golevka, 1996 HW1 and comet 67P, each selected, photographed as the app frames it and from four sides leaning to the Sun, the three with a baked relief once more from 0.4 of the distance, and each card with "About it" opened (`-f subject=asteroid-486958_comet-67P` walks only those) <!-- 0079 B1 --> |
| `r190-moons` | Saturn's small moons in their Cassini shapes (release 1.9.0 stage B2, internal #1066), the clock held at 2026-10-15 12:00 UTC: Pan, Daphnis, Atlas, Prometheus, Pandora, Epimetheus, Janus, Telesto, Calypso, Helene and Hyperion, each selected as a click on its row does, as the app frames it once the file has replaced the procedural shape, and from four sides leaning to the Sun (45 degrees to the left and right of its side, 135 and 225 round). The summary carries the card's text and how long the file took. `-f subject=janus_pan` walks only those. Run it at `-f width=1600 -f height=900` |
| `r12-moons` | plumes where they were seen (internal spec 0076 W2-c): with the clock paused at 2026-10-15 12:00 UTC, Io at arrival with its card's plume line, Pele on the limb from the Sun's side under Film and Measured, Tvashtar on the limb with the Sun beyond Io (New Horizons' view), the night side's hot spots; Enceladus at arrival, its south pole on the limb from the Sun's side and from behind (Cassini's high phase) under Film and Measured; Triton at arrival, Hili from 320 km above under Film and Measured, both geysers from 900 km. Every view looks at the moon's centre (aimed off it, the globe's near side was not drawn), the plume on the limb at the top or bottom of the picture. Every place under Film twice, plumes off (`sr.plumes.debug({ on: false })`) and on; on a ref without the plumes (`-f ref=main`) every place once, the before. Beside each picture the phase angle, frame intervals, draw calls, points and GPU bytes (`sr.perf`). Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r12-journeys` | the two journeys of release 1.2.0 (internal spec 0076, stage W2-d): "Across the Local Group" and "Out to the edge of the universe we can see", walked through `sr.trip` as a visitor's would run: the intro (no voice before a press), every stop paused on arrival, a stop that turns 15 degrees or more again at the end of its turn, the flight home and the end card; then one stop under reduced motion. Beside each picture: the stage, the camera's distance from the target against the stop's own, the card's words, Leave, names and overlaps, draw calls, `sr.perf`'s p50/p95 and bytes. On the desktop run `out.tripFrames` keeps share and card frames for `scripts/build_trip_og.py` and `build_trip_thumbs.py`. `-f subject=lg`, `edge` or `reduced` runs one group. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r12-clusters` | star clusters as stars (release 1.2.0 stage W3-a, internal spec 0076, internal #819, #871): every pose twice in one run, BEFORE (the cluster layer off for the shot, `sr.deep.debug({ stars: false })`: the glow and the holder, as main draws them) and AFTER (the stars): Omega Centauri, M13 and 47 Tucanae far (three times the arrival distance), at arrival and inside the outskirts (half the tidal radius from the centre); the Pleiades, the Hyades and the Beehive at arrival and turned 60 degrees; then Measured and Low (T0) inside M13. Beside each picture the distance in light-years and tidal radii, the layer's row of `sr.deep.stats()` (stars drawn, share, light taken), the holders, the renderer's counts, `sr.perf` and p50/p95 of 20 frames. Fails when a cluster at arrival draws no stars. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r12-ring` | the Ring Nebula (M57) as a hero and the Helix's exact front (release 1.2.0 stage W3-b, internal spec 0076): every pose twice in one run, BEFORE and AFTER. M57 (BEFORE: the hero's `shipped` switched off for the shot): at arrival, turned 45 and 90 degrees round the star, from inside, then the Measured look and Low (T0) at 45. The Helix (BEFORE: `helix.js` `FRONT.exact` off for the shot): from our line, turned 45, and Low at 45. Beside each picture the angle off our line, the photograph's share, the hero's `sr.deep.stats()` row, the renderer's counts, `sr.perf.stats()` and p50/p95 of 20 frames. Fails when the Ring never drew with its light. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r12-dust` | remnants as shells and dust as sheets (release 1.2.0 stage W3-c, internal spec 0076): every pose twice in one run, BEFORE (the hero's `shipped` switched off for the shot: the photograph, the glow, the holder) and AFTER: the shipped set (the Crab and the Coalsack are held): the Veil at arrival and turned 70 degrees, the Horsehead against IC 434 and M78 and the Iris lit by their stars, each turned 50; then the Horsehead on Low (T0), where it steps aside for main's look. Beside each picture the angle off our line, the photograph's share, the hero's `sr.deep.stats()` row (samples, path, kept stars), the renderer's counts, `sr.perf` and p50/p95 of 20 frames. Fails when a hero never drew. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `ds1-crab-coalsack` | the Crab Nebula's own model and the Coalsack as darkness (the 2026-11-16 deep-space review): BEFORE (the hero switched off) and AFTER; the Crab at arrival, turned 80 degrees, close, from behind, inside the cage and beside the pulsar's wind, and under the Measured look; the Coalsack at arrival, from beside the Sun with the Southern Cross next to it, turned 60 degrees and from the side; with frame intervals before and after (the Coalsack was held for its cost on a phone). Run at 1440 x 900 and with `-f mobile=true` |
| `r12-navigate` | where you are and the way back (internal spec 0076 W3-d): the Helix's card ("Milky Way › Helix Nebula"), Europa's (Back to Jupiter), a planet of TRAPPIST-1, three flights then Back three times, and the ladder at each rung with its note at the join. Beside each picture: the chain, the parent button, the rail's words, the trail's size, sideways scroll. On a ref without the stage the same places are photographed as they were (the before). Run it at 1440 x 900 and on a 320 px phone (`-f mobile=true -f width=320 -f height=700`) |
| `r12-far` | galaxy clusters and quasars (release 1.2.0 stage W4-b, internal spec 0076, internal #784): Virgo from 30 Mly on our side of it and from inside, Coma from the Sun, from 60 Mly turned 45 degrees and from 40 Mly turned 80 degrees (a swarm in depth), the same under the Measured look, Fornax and Perseus from 40 Mly, 3C 273 from the Sun and from 0.7 Mly (its host galaxy), its card and 3C 279; each pose twice, BEFORE (the layer off for the shot, `sr.deep.debug({ far: false })`: main's glows and marker) and AFTER; beside each: the layer's stats, the counts, `sr.perf`, the median and 95th percentile of 20 frame intervals. Run it at `-f width=1600 -f height=900` and again with `-f mobile=true`. |
| `r13-outer` | Titan, the rings near and far, the far dwarf planets (release 1.3.0 stage W1-f, internal spec 0077): every place twice where there is a before, BEFORE with the stage's work held off for the shot (`sr.worlds.setOuterBefore(true)`) and AFTER: Titan's stage and its lit limb close (the detached haze 500 km up); at the 2017 solstice the camera where the Sun is mirrored in Kraken Mare, far and close, off the mirror, under Measured, and the radar face whole and over the seas; Saturn's rings wide, then 20 km, 4 km and 1.5 km over the A ring and 3 km over the B ring (the particles); the seven far dwarf planets at the app's framing, Haumea and Sedna also as main drew them. Beside each picture what is on, draw calls, p50/p95 of 20 frames. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |  <!-- 0077 W1-f -->
| `r13-w3e` | entrances, bookmarks, confidence filters and photo presets (release 1.3.0 stage W3-e, internal spec 0077 task 19), one walk: a first visit's welcome with its three ways in, each button's box, Tonight pressed (the Tonight tab opens, nothing hidden); What to show at "How we know": the four classes with counts and the legend's sentences, "Measured only" (status line, the dot on the rail's button, the map with only measured dots), "All"; Jupiter's share sheet with Photo presets and Arrival views open, Go on "From above the plane" and "In the plane" (the camera's pose read back against the link), Save and Remove; each photo preset in photo mode (science, cinematic, telescope, object card) with its frame, lens, shutter and look, and the visitor's own put back on leaving. On a ref from before the stage (`-f ref=main`) each state is photographed as it is: the before. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |  <!-- 0077 W3-e -->
| `r12-access` | readable without WebGL, without motion, and a full link (internal spec 0076 W4-c): `index.html` written into a frame with WebGL 2 refused, and into a frame that may not run scripts (the `<noscript>` page), each at the top and at the trips; What to show's Motion row On and Off, then a flight and a trip with Motion off (`data-sr-motion`, the trip's pacing); a view's Share link (`v=1`, the build); the scene summary's words; axe-core over the map, What to show and the readable page (the sibling file `r12-access.axe` asks `look.yml` to put `tests/vendor/axe.min.js` behind the prelude). Beside each picture: the page's measurements. Run it at 1600 x 900 and `-f mobile=true`. |
| `r13-galaxies` | galaxy classes in deep space (release 1.3.0 stage W3-f, internal spec 0077 task 20): M51 with NGC 5195, M81, M101, M104 and the Antennae each BEFORE once (60 degrees off its photograph's line, the hero's stub switched off) and AFTER on our line with the photograph slid away (`sr.nebulae.setCompare(id, 0)`) and with it alone, 35, 60 and 85 degrees off and close; the SMC before and after at arrival, 70 degrees, 90 degrees at half and 70 degrees at a fifth of the arrival distance; the Magellanic Bridge and Stream before and after from beside the SMC, from beyond the LMC and close beside the SMC; the Hubble Ultra Deep Field from 12 billion light-years beside it (before: the layer off) and from inside it at redshift 2 looking out and back. Beside each picture the hero's or layer's stats, the counts and sr.perf's p50/p95. `-f subject=spirals`, `antennae`, `smc`, `stream` or `field`. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |  <!-- 0077 W3-f -->
| `r14-neb-b` | no photographs in the scene (release 1.4.0 stage r14-neb-b): the Pleiades' nebulosity, M27, the Southern Ring, Centaurus A, M83, NGC 1300, the Sombrero and the Antennae each BEFORE on our line (the card slider's photograph, as main drew it) and AFTER (the 3D model) on our line and turned; the Lagoon Nebula's glow where its hero is still to come. `-f subject=` a hero id or `glow` |  <!-- 0078 r14-neb-b -->
| `r15-a3` | every moon (release 1.5.0 stage A3, internal spec 0079): Jupiter's stage with the moons layer off and then on; Himalia, Phoebe, Hyperion, S/2011 J 4, Nereid and Nix each selected with their card open; Dysnomia, Vanth, Linus and the candidates Salacia and 2017 OF201; the card text read back into `out.json` `cards`, and the bytes the two data files cost | <!-- 0079 a3 -->
| `r210-pha` | the potentially hazardous asteroids (release 2.1.0, internal #37): the Sun's stage from above, 4.5 AU out, with the layer off and then on (2 552 dots on their orbits) and at a slant; Icarus, Midas and 1999 XS35 each selected with their card open; the card text read back into `out.json` `cards`, the bytes of `pha.json` and the frame intervals with the layer on |
| `r339-names` | can every word on the Planets tab's picture be read (internal #339): the Sun's stage at Size x1, x50, x500 and x2000 and Distance true, half and logarithmic, then Jupiter, Saturn, the Sun and the Earth from close at x2000; for every name the share of its box on a drawn disc and whether it has a backing plate. The same census in the normal views (the Sun's stage from 0.9 and 0.02 AU, Jupiter and its moons, the Moon, the Earth with the Moon in frame). The scale badge at three slider positions and with Jupiter selected (a line cut off, ending in an ellipsis or leaving the badge), Jupiter's Compare row (a number broken across lines, text under 4.5:1), and the badge and the Compare row again in German and Hebrew. Findings are written to `findings`, not failed: on a ref from before the fix the run is the before. `-f subject=planets_badge` (planets, badge, compare, views, lang) runs those sections alone. Run it at 1440 x 900 and with `-f mobile=true` |
| `language` | the page in Spanish (stage W1-e of release 1.3.0, public #524 and #525): the workflow adds `&lang=es` for this probe only. Home, the Planets, Stars and Tonight tabs, the Moon's card and Jupiter's, What to show with its foot; after each picture the text on screen and a census of what Spanish does to the layout (an element whose own text is cut, ends in an ellipsis or is drawn outside the window). Fails when `<html lang>` or the tab names show the page did not take the language, or when a raw `{slot}`, "undefined" or "[object" is on screen. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` |
| `r13-languages` | the page in French, German and Brazilian Portuguese (stage W2-f of release 1.3.0, public #526, #527, #528), ONE run per width: for each language a same-origin frame as big as the window loads `/?lang=<code>`; home, the Planets, Stars and Tonight tabs, the Moon's card and Jupiter's, What to show with its foot, each photographed and followed by the text on screen and a census of what the language does to the layout (cut, ellipsis, outside the window). Fails when a frame did not take its language or a raw `{slot}`, "undefined" or "[object" is on screen. Run it at `-f width=1600 -f height=900` and with `-f mobile=true` <!-- 0077 W2-f --> |
| `r163-languages` | the page in German, Russian, Chinese and Arabic (release 1.6.3, public #529 to #534), ONE run per width: the home panel, the Tonight tab and the Moon's and Jupiter's cards in each, a census of what the language does to the layout (cut, ellipsis, outside the window), and for Arabic where the sidebar, the rail and the clock sit (right, left, left to right). Run it at the default width and with `-f mobile=true` |

**The job fails** when the page logged an error (`console.error`, an uncaught error, an unhandled
rejection), when the probe returned a `fail`, or when it returned nothing. `summary.md` (also the
run's summary page) lists the errors, the warnings, the renderer's draw calls, triangles, textures
and programs, and one line per picture. A browser that cannot make a WebGL2 context in its
container is **neutral**: the job is green and the summary says exactly what the browser reported.

**The three engines, measured 2026-10-12** on a GitHub runner with the smoke probe: Chromium 154
(SwiftShader), WebKit 18.2 and Firefox 132 (llvmpipe; both in the Playwright image `screens.yml`
pins) all make a WebGL2 context, boot in two to five seconds and log no error. Firefox makes no
context at all when the container has no display, headless or not, which is why its runner is
started under `xvfb-run`.

**`?look=1`, the frame latch held.** A software renderer draws a frame in a third of a second, so
after three seconds the frame latch (spec 0026) takes off exactly what a look is for: the Sun's
detail, the weather, the relief. `?look=1` in the query (`scene/quality.js` `lookHeld`, read once
by `main.js`) keeps the latch and the pixel-ratio governor from being fed, and does nothing else:
every loader, the tier and the clock run as they do for a visitor. It is for tools: no deep link
carries it (it is not in `ui/urlstate.js` `KEYS`) and it is ignored beside `embed=1`.
`window.spaceRadar.latch.held` says whether it is on. (The first probes pretended the page was
hidden instead, which also stopped the loader that turns the Sun's detail on.)

**The quality and the look in a probe.** Neither has a query key of its own: the quality is one
`localStorage` key (`sr.quality`: `low`, `medium`, `high`, `ultra`; absent is Auto) read before the
tier is acted on, and a probe changes it as a visitor does, through the row's buttons, or with
`sr.quality.setChoice('high')`; `?tier=0|1|2` still pins what the DEVICE is taken to be (and so what
is offered). The look is `sr.drawn.set('measured')`, or `#drawn=measured` in the address.

**Frame times are relative.** On a runner the GL is SwiftShader or llvmpipe: `frametime`'s numbers
compare one run with another on the same kind of runner and mean nothing in absolute terms. For
absolute numbers run the same probe on a machine with a GPU:

```sh
cat tests/probes/look/_prelude.js tests/probes/look/frametime.js > /tmp/frametime.js
node tools/cdp.mjs 'http://127.0.0.1:8190/?sw=0&look=1' /tmp/frametime.js --width=1440 --height=900 \
  --gl=gpu --block=celestrak.org,ll.thespacedevs.com --shot-dir=/tmp/look > /tmp/look/out.json
node tools/look-summary.mjs --dir=/tmp/look --probe=frametime --browser=chromium --hold=true
```

**A new probe** is a file `tests/probes/look/<name>.js`: a body that runs behind `_prelude.js`
(which waits for `window.__srLayersReady`, collects errors and warnings and gives it `sr`, `rig`,
`shot(name, note)`, `go(id, name)`, `stage(id)`, `until(fn, capMs)`), sets `look.probe = '<name>'`
and ends with `return finish({...})`. `tests/test_look_tool.mjs` holds the shape.

### GPU time, the asset-idle signal and the clips (internal #832, #779)

`sr.perf.stats().gpuTime` is the GPU's own time for the frame's `render()`, `{ supported, why, samples, p50Ms, p95Ms, maxMs, disjoint, dropped }`, from a timer
query (`EXT_disjoint_timer_query_webgl2`; one query in flight, read a frame or more later, so the loop does not stall). It is `supported: false` with a
reason where the browser offers none, which headless Chrome on SwiftShader usually does not. It draws nothing and holds no render target. A deep-space effect's
cost is the difference of `gpuTime.p50Ms` between its BEFORE and AFTER pictures, in any probe that writes `sr.perf.stats()`; for absolute numbers run the probe
with `tools/cdp.mjs --gl=gpu` on a machine with a GPU (above).

`await sr.perf.whenIdle(ms, calm)` resolves `{ idle, waiting, waitedMs }` once nothing the scene asked for is still on its way (the slider's photographs,
the deep sky's heroes and layers, the sharper maps being swapped in, map tiles in flight or wanted and not yet asked for) for `calm` polls a tenth of a second
apart; `sr.perf.idle()` is one look. A probe awaits it before it photographs. It uses real timers: on the film clock the page's `film.advance()` settles by itself.

`?look=1` also seeds the drift's walk and dwell and the meteors (`scene/lookrandom.js`, with the wind, the currents and the weather's flashes), so two runs draw the
same.

```sh
node tools/hero-clips.mjs helix --seconds=6          # out/hero-clips/helix/: pictures, clip.json, helix.mp4 if ffmpeg is on the PATH
node tools/hero-clips.mjs all --gl=gpu --res=1280x720 # every shipped hero
```

A clip is the hero's arrival, as a visitor gets it, on the film clock (`?render=1&clock=1`): the camera at three times the arrival distance, then one flight to a
third of it, turning 40 degrees, for the seconds asked. `clip.json` has a row a frame and the defects found: a pop (the camera's distance or angle moves more
than five times what the four frames either side of it move, in one frame), a flicker (the hero's level goes up and down more than twice), a jump of the hero's share of the picture over 0.35
in a frame, or a hero that never reached level 2. A defect is a place to look at the frames, not a verdict. The exit code is 1 when any hero has one. Nothing is
installed: without `ffmpeg` on the PATH the pictures are the clip.

## Running the harvester by hand (internal spec 0078)

The site's saved copy of every public API (`/data/v1/`) is filled every hour by a Lambda. Everything it publishes is made
by `harvest/`, so the same files come out on a laptop:

```sh
python3 -m harvest --dest /tmp/v1                  # what is due, written to a folder (no AWS)
python3 -m harvest --dest /tmp/v1 --only wind      # one source
python3 -m harvest --dest /tmp/v1 --force wind     # fetch it now whatever its due time, stamped with the real clock
python3 -m harvest --dest /tmp/v1 --finish-only    # fetch nothing; make the cuts, twins and kept-copy rows for what is there
scripts/refresh-snapshots.sh --profile life-hub    # the same, seeded from the bucket, uploaded, manifest last, edge invalidated
scripts/refresh-snapshots.sh --dry-run             # says what is due and where it would publish; fetches and publishes nothing
scripts/package-harvester.sh --out /tmp/h.zip      # the Lambda's zip (the internal repo's infra/harvester/deploy.sh uploads it)
```

Use `refresh-snapshots.sh` when a publisher refuses the Lambda (CelesTrak answers some clouds with 403), to try a parser
change against the live files, or if the Lambda is down. A source that fails keeps its previous file whichever way it is
run. The page reads the saved copy first and the publisher only behind it (`site/js/data/readorder.js`).

To refresh one row on the live Lambda before its cadence comes round, invoke it with `{"force": ["<row id>"]}` (several
ids allowed; add `"only": "<row id>"` to run that row alone). A forced row is fetched whatever its due time and its copy
is stamped with the real time of the fetch; an id that is not a row of `registry/sources.yaml` fails the invocation
before anything is fetched (`harvest/run.py` check_force).

## Rendering trip videos (spec 0070)

`node tools/render-trip.mjs <trip>` plays one trip in a headless Chrome a frame at a time, on a
clock that moves only when the tool asks for the next frame (`site/js/ui/rendermode.js`,
`?render=1`), photographs each frame, encodes them with ffmpeg and lays the narration and the music
bed under the picture. Nothing is uploaded anywhere: the files are for a person to upload.

### Once per checkout

```sh
# node 22+ and ffmpeg (libx264, aac, loudnorm) on PATH, Google Chrome installed.
# The satellites come from the site's saved copy, which a checkout does not have (it is gitignored):
mkdir -p site/data/v1 && cd site/data/v1
curl -sSfO https://www.spaceradar.ai/data/v1/index.json
python3 - <<'EOF'
import json, subprocess
for k in json.load(open('index.json'))['snapshots']:
    subprocess.run(['curl', '-sSf', '-O', f'https://www.spaceradar.ai/data/v1/{k}.json'])
EOF
cd -
```

Remove `site/data/v1/` again before measuring the first visit's bytes or deploying from this tree.

### One trip, or all of them

```sh
node tools/render-trip.mjs people-in-space                 # 1920x1080, 30 fps, into out/
node tools/render-trip.mjs people-in-space --fps=60        # the spec's 1080p60: twice the frames
node tools/render-trip.mjs to-the-edge --captions          # captions burned into the picture too
node tools/render-trip.mjs moon-landings --stops=2         # a short look: two stops, then the end card
node tools/render-trip.mjs to-the-edge --captions=big --skip=edge   # for a film joined from trips: captions a phone can read, one stop left out
for t in people-in-space journey-to-the-station strangest-things moon-landings outer-solar-system \
         a-year-in-a-minute chasing-the-solar-eclipse to-the-edge travel-to-exoplanets; do
  node tools/render-trip.mjs "$t" || break
done
```

Other flags: `--res=1280x720`, `--out=DIR`, `--at=2026-10-03T18:00:00Z` (the instant frame 0 is
computed for; default now), `--thumb-stop=<stop id>` (which stop the thumbnail is taken at;
default the first), `--gl=swiftshader` (no GPU: the same picture, many times slower), `--format=png`
(lossless frames, about ten times the disc), `--crf=18`, `--live` (let the page reach other hosts:
today's clouds and live catalogues, at the price of a film that is not the same twice), `--fresh`
(throw the cached frames away), `--frames-only`. `CHROME=` and `FFMPEG=` name the binaries.

What lands in `out/` (gitignored):

| file | what it is |
|---|---|
| `<trip>.mp4` | H.264 High, yuv420p, BT.709, CRF 18, 30 fps; AAC 320 kb/s at 48 kHz, levelled to -14 LUFS / -1.5 dBTP |
| `<trip>.srt`, `<trip>.vtt` | the narration's captions on the film's clock |
| `<trip>.chapters.txt` | `00:00 Title` lines, one per stop (also inside the description) |
| `<trip>.description.txt` | title, link, the line of truth, chapters, sources and credits |
| `<trip>.thumb.jpg` | 1280 x 720: a clean frame of the scene with the trip's name |
| `<trip>.json` | the cue sheet: every stop's seconds, the measured loudness, the render time |
| `.cache/<trip>-<res>-<fps>/` | the frames. Delete it when the video is accepted |

### What the film is

- A title card for 3 s over the trip's first view: the trip's name, its blurb and one line of truth
  ("Positions computed for 3 October 2026, 18:17 UTC from CelesTrak orbital elements and ...",
  internal #307). A trip that moves the clock itself names its sources and no minute.
- Each stop exactly as the live trip flies it, held for its narration plus one second (the live
  trip's own `holdDwell`), with the stop's name in the serif as a lower third and a small
  "spaceradar.ai". The app's own labels and HUD tag stay: they are the map.
- An end card for 3 s: "Fly it yourself", `spaceradar.ai/#trip=<id>`, the credits.
- Sound: each clip starts on the frame its camera arrives; the stage's music bed runs under the
  whole film, 10 dB down under the voice (0.3 s in, 1.2 s back: `audio/narration.js`'s numbers).

### Why it is the same film twice

Time in the page is a counter (`createVirtualTime`): `Date`, `performance.now`,
`requestAnimationFrame`, timers and idle callbacks all read it, and CSS and Web Animations are
stepped with it. A frame resolves only when no fetch, body read, image, decode or worker round trip
is in flight. Every request to another host is refused, so the film depends on the files in this
tree and nothing else. Measured 2026-10-03 on this Mac (Intel Iris Plus 640 through ANGLE Metal):
two renders of the same trip at the same `--at`, and a third killed half way and resumed, agree
byte for byte on seven sampled PNG frames out of 604.

What is not counted: a dynamic `import()` the app makes in the middle of a trip (it lands a frame
or two later on a slow disc), and a different GPU or driver, which rounds differently.

### Resuming

Stop it however you like. Run the same command again: the frames on disc are replayed in the page
without being photographed (the page has to live through them to reach the same state), then the
render carries on. The instant frame 0 was computed for is kept in the cache, so both halves show
the same sky. A killed run can leave a headless Chrome and `serve.py` behind: `pkill -f
'user-data-dir=.*render-'` and `pkill -f 'tools/serve.py'`.

### How long it takes

The time is the number of frames times the seconds each takes. The cue sheet (`<trip>.json`) holds
both: `frames` and `secondsPerFrame`, and `renderSeconds`, the total, which the renderer also logs
when it ends. `--fps=60` doubles the frames, so it doubles the time. Software rendering
(`--gl=swiftshader`, and any machine without a GPU) takes many times longer per frame than a GPU,
as the walk's section above says of itself, so render on a machine with one, and try `--stops=2`
first to measure `secondsPerFrame` before committing to the whole trip. This guide has no measured
example yet: run one trip with the GPU and add its three numbers and the machine.

### Uploading to YouTube (by hand)

1. **Watch it once**, with sound, start to end. Check the first frame after the title card is a
   loaded scene and the end card's link is the trip's.
2. YouTube Studio, Create, Upload video: `<trip>.mp4`.
3. **Title**: the first line of `<trip>.description.txt` (the trip's name; add "| Space Radar" if
   you like, 100 characters at most).
4. **Description**: paste the rest of `<trip>.description.txt`. The chapters are in it; YouTube
   shows them only when the first is `00:00`, there are three or more and each is ten seconds or
   longer (the tool says so when a trip falls short).
5. **Thumbnail**: `<trip>.thumb.jpg` (needs a verified account).
6. **Audience**: not made for kids.
7. **Altered or synthetic content**: answer **Yes**. The narration is a synthetic voice
   (Kokoro-82M); the description says so in words as well. The picture is a computed map, not
   footage of a real event, and is described as such.
8. **Subtitles**: Add, Upload file, "With timing": `<trip>.srt`, language English.
9. Category Science & Technology; language English; licence Standard.
10. **Music**: the beds are CC0 (John Bartmann, credited in the description). If Content ID claims
    one, dispute with the source page in `registry/audio.yaml`.
11. Publish as Unlisted first, open it on a phone, then make it Public.
