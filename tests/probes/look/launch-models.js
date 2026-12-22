// launch-models: THE ROCKETS OF THE LAUNCH LAYER IN THEIR OWN MODELS (internal #409 item 1, #127). Two parts, `-f subject=` picks:
//   sheets  a contact sheet per launch model, drawn by the app's own loader (scene/realmodels.js loadRealModel, the toon look and
//           the same two lights as tools/shape-sheet.html) into a canvas laid over the page: the whole stack from four sides
//           (azimuth 30, 120, 210, 300, a little above) and two close-ups (the top and the base). One picture a model.
//   map     the launch layer on, the first launch of a Falcon 9 and the first of another vehicle whose row names a model
//           (registry/rockets.yaml `model:`), each selected as a click on its row does, waited for until its file replaces the
//           procedural stack (`sr:model-upgraded`), and photographed as the app frames it; then the clock moved to 40 s after its
//           liftoff and photographed again, on its way up.
//   pad     a launch on its pad met low beside it at its real height (realmodels.js PAD_ARRIVE): a Falcon 9 and a Starship by day,
//           one by night, and the regression, a launch 40 s after liftoff (as before). The clock goes to the hour before liftoff when
//           the Sun is highest (or lowest) over the pad; no Starship in the feed: one is made from the Falcon 9's record at Starbase,
//           and its caption says so. `out.pad` has each one's drawn height in pixels, its share of the view and lowArrivalLast.
//   (empty) sheets and map.
//   gh workflow run look.yml -f probe=launch-models -f ref=<branch> -f subject=sheets -f width=1600 -f height=1000
//   gh workflow run look.yml -f probe=launch-models -f ref=<branch> -f subject=map            (and again with -f mobile=true)
look.probe = 'launch-models';
const out = { sheets: [], launches: [], problems: [] };
const urlOf = (path) => new URL(path, document.baseURI).href;
const want = (new URLSearchParams(location.search).get('lookSubject') || '').trim();
const FIRST = ['falcon9-launch', 'falcon-heavy-launch', 'starship-launch', 'new-glenn-launch', 'long-march-5-launch', 'sls-launch'];
// `-f subject=sheets2`: the second batch (internal #409): Electron, Long March 2C, 2D and 3B/E, Ariane 62 and 64, Vulcan VC2S and VC4S,
// H3-22 and H3-30, Soyuz-2.1b with Fregat.
const SECOND = ['electron-launch', 'long-march-2c-launch', 'long-march-2d-launch', 'long-march-3b-launch', 'ariane-62-launch', 'ariane-64-launch',
  'vulcan-vc2s-launch', 'vulcan-vc4s-launch', 'h3-22-launch', 'h3-30-launch', 'soyuz-2-fregat-launch'];
// `-f subject=sheets3`: the third batch (internal #409): the held variants and the Vulcan's paint.
const THIRD = ['vulcan-vc2s-launch', 'vulcan-vc4s-launch', 'vulcan-vc4l-launch', 'ariane-62-block-2-launch', 'ariane-64-block-2-launch', 'h3-24-launch'];
// `-f subject=sheets4`: the fourth batch (internal #409): six more Long Marches.
// `-f subject=sheets5`: the fifth: Atlas V N22 and 551, PSLV XL and CA, LVM3, GSLV Mk II, SSLV and Vega-C.
const FOURTH = ['long-march-4b-launch', 'long-march-2f-launch', 'long-march-6a-launch', 'long-march-6c-launch', 'long-march-8a-launch', 'long-march-12-launch'];
const FIFTH = ['atlas-v-n22-launch', 'atlas-v-551-launch', 'pslv-xl-launch', 'pslv-ca-launch', 'lvm3-launch', 'gslv-mk2-launch', 'sslv-launch', 'vega-c-launch'];
const MODELS = want === 'sheets5' ? FIFTH : want === 'sheets4' ? FOURTH : want === 'sheets3' ? THIRD : want === 'sheets2' ? SECOND : want === 'sheets' ? FIRST : FIRST.concat(SECOND, THIRD.slice(2), FOURTH, FIFTH);
// `-f subject=sheets6`: the sixth batch (internal #409): Epsilon S, Kuaizhou-1A and -11, Ceres-1, Zhuque-2 and -2E, Long March 5B and 12A, Nuri.
const SIXTH = ['epsilon-s-launch', 'kuaizhou-1a-launch', 'kuaizhou-11-launch', 'ceres-1-launch', 'zhuque-2-launch', 'zhuque-2e-launch', 'long-march-5b-launch', 'long-march-12a-launch', 'nuri-launch'];
const MODELS = want === 'sheets6' ? SIXTH : want === 'sheets3' ? THIRD : want === 'sheets2' ? SECOND : want === 'sheets' ? FIRST : FIRST.concat(SECOND, THIRD.slice(2), SIXTH);
// `-f subject=sheets7`: the seventh batch (internal #409): Vulcan VC6L, Delta IV Heavy, Proton-M, Angara A5 and 1.2, Minotaur I and IV, Firefly Alpha Block 2.
const SEVENTH = ['vulcan-vc6l-launch', 'delta-iv-heavy-launch', 'proton-m-launch', 'angara-a5-launch', 'angara-12-launch', 'minotaur-i-launch', 'minotaur-iv-launch', 'firefly-alpha-launch'];
const MODELS = want === 'sheets7' ? SEVENTH : want === 'sheets3' ? THIRD : want === 'sheets2' ? SECOND : want === 'sheets' ? FIRST : FIRST.concat(SECOND, THIRD.slice(2), SEVENTH);
// `-f subject=sheets8`: the eighth batch (internal #409): Neutron, Terran R, Spectrum, Long March 10, Gravity-1 and -2, Kinetica-1, Hyperbola-3, Nebula-1.
const EIGHTH = ['neutron-launch', 'terran-r-launch', 'spectrum-launch', 'long-march-10-launch', 'gravity-1-launch', 'gravity-2-launch', 'kinetica-1-launch', 'hyperbola-3-launch', 'nebula-1-launch'];
const MODELS = want === 'sheets8' ? EIGHTH : want === 'sheets3' ? THIRD : want === 'sheets2' ? SECOND : want === 'sheets' ? FIRST : FIRST.concat(SECOND, THIRD.slice(2), EIGHTH);
// `-f subject=sheets9`: the ninth batch (internal #409): Themis, HANBIT-Nano, Orbex Prime, Skyrora XL, RFA One, Zéphyr, Maia, Miura 5.
const NINTH = ['themis-launch', 'hanbit-nano-launch', 'orbex-prime-launch', 'skyrora-xl-launch', 'rfa-one-launch', 'latitude-zephyr-launch', 'maia-launch', 'miura-5-launch'];
const MODELS = want === 'sheets9' ? NINTH : want === 'sheets3' ? THIRD : want === 'sheets2' ? SECOND : want === 'sheets' ? FIRST : FIRST.concat(SECOND, THIRD.slice(2), NINTH);
// `-f subject=sheets10`: the tenth batch (internal #409): Eris Block 1, ZERO, Nova, Long March 10A, Astra Rocket 4, the Gaganyaan abort-test booster, Callisto, SL1.
const TENTH = ['eris-block-1-launch', 'zero-launch', 'stoke-nova-launch', 'long-march-10a-launch', 'astra-rocket-4-launch', 'gaganyaan-tv-d1-launch', 'callisto-launch', 'hyimpulse-sl1-launch'];
const MODELS = want === 'sheets10' ? TENTH : want === 'sheets3' ? THIRD : want === 'sheets2' ? SECOND : want === 'sheets' ? FIRST : FIRST.concat(SECOND, THIRD.slice(2), TENTH);

if (want !== 'map' && want !== 'pad' && want !== 'liftoff') {
  try {
    const THREE = await import(urlOf('./vendor/three.module.min.js'));
    const RM = await import(urlOf('./js/scene/realmodels.js'));
    const M = await import(urlOf('./js/scene/models.js'));
    const W = 300, H = 820, CW = 380, CH = 380;            // four tall cells, then two square close-ups
    const canvas = document.createElement('canvas');
    canvas.width = W * 4 + CW; canvas.height = H;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(canvas.width, canvas.height, false);
    renderer.setScissorTest(true);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0b0e14');
    M.setSunDirection(new THREE.Vector3(0.6, 0.5, 0.62));
    const sun = new THREE.DirectionalLight(0xfff4e6, 3.0);
    sun.position.set(0.6, 0.5, 0.62).multiplyScalar(100);
    scene.add(sun, new THREE.AmbientLight(0x2a3550, 0.35));
    const img = document.createElement('img');
    Object.assign(img.style, { position: 'fixed', left: '0', top: '0', zIndex: 99999, background: '#0b0e14', maxWidth: '100vw', maxHeight: '100vh' });
    const label = document.createElement('div');
    Object.assign(label.style, { position: 'fixed', left: '8px', bottom: '8px', zIndex: 100000, color: '#cfd6e0', font: '14px system-ui, sans-serif' });
    document.body.append(img, label);
    for (const id of MODELS) {
      const loaded = await RM.loadRealModel({ file: id + '.glb', colour: 'rocket', klass: ['rocket'] });
      if (!loaded) { out.problems.push(`${id}: did not load`); continue; }
      const obj = loaded.clone(true);
      scene.add(obj);
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
      const cam = new THREE.PerspectiveCamera(12, W / H, 0.001, 1000);
      const view = (az, el, target, span, aspect) => {
        cam.aspect = aspect; cam.fov = 12; cam.updateProjectionMatrix();
        const d = (span / 2) / Math.tan((cam.fov * Math.PI) / 360) * 1.08;
        const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
        cam.position.set(target.x + d * Math.cos(e) * Math.sin(a), target.y + d * Math.sin(e), target.z + d * Math.cos(e) * Math.cos(a));
        cam.lookAt(target);
      };
      const cells = [];
      [30, 120, 210, 300].forEach((az, i) => cells.push({ x: i * W, y: 0, w: W, h: H, az, el: 6, target: mid, span: size.y }));
      const top = new THREE.Vector3(mid.x, box.max.y - size.y * 0.16, mid.z), base = new THREE.Vector3(mid.x, box.min.y + size.y * 0.1, mid.z);
      cells.push({ x: 4 * W, y: H - CH, w: CW, h: CH, az: 40, el: 12, target: top, span: size.y * 0.34 });
      cells.push({ x: 4 * W, y: H - 2 * CH - 30, w: CW, h: CH, az: 220, el: -18, target: base, span: size.y * 0.24 });
      renderer.setViewport(0, 0, canvas.width, canvas.height); renderer.setScissor(0, 0, canvas.width, canvas.height);
      renderer.setClearColor('#0b0e14'); renderer.clear();
      // The app's loop keeps the shared model uniforms on the map's own scene: the shadow of the world behind the camera there
      // (setPlanetShine) would fall across this sheet, whose model stands at the origin. Off for these renders, which run synchronously.
      M.setPlanetShine(null, null, 0); M.setEarthLight(null, 0);
      for (const c of cells) {
        view(c.az, c.el, c.target, c.span, c.w / c.h);
        renderer.setViewport(c.x, c.y, c.w, c.h);
        renderer.setScissor(c.x, c.y, c.w, c.h);
        renderer.render(scene, cam);
      }
      scene.remove(obj);
      img.src = canvas.toDataURL('image/png');
      await new Promise((r) => { img.onload = r; setTimeout(r, 3000); });
      let tris = 0;
      obj.traverse((n) => { if (n.isMesh && n.geometry) { const g = n.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } });
      label.textContent = `${id}.glb  ${Math.round(tris)} triangles  (azimuth 30, 120, 210, 300; the top and the base)`;
      out.sheets.push({ id, tris: Math.round(tris), size: [size.x, size.y, size.z].map((v) => +v.toFixed(3)) });
      await shot(`sheet-${id}`, label.textContent, 800);
    }
    img.remove(); label.remove(); renderer.dispose();
  } catch (e) { out.problems.push('sheets: ' + (e && e.stack || e)); }
}

if (want !== 'sheets' && want !== 'sheets2' && want !== 'sheets3' && want !== 'sheets10' 'sheets9' 'sheets8' 'sheets7' 'sheets6' 'sheets4' && want !== 'sheets5' && want !== 'pad' && want !== 'liftoff') {
  try {
    const RM = await import(urlOf('./js/scene/realmodels.js'));
    sr.setLayerOn('launches', true);
    await until(() => (sr.recordsFor('launches') || []).length > 0, 120000, 1000);
    const list = sr.recordsFor('launches') || [];
    out.layer = list.map((r) => ({ id: r.id, name: r.name, variant: r.meta && r.meta.modelVariant, file: (RM.launchModelFor(r) || {}).file || null }));
    const withModel = list.filter((r) => RM.launchModelFor(r));
    const f9 = withModel.find((r) => r.meta.modelVariant === 'falcon-9');
    const other = withModel.find((r) => r.meta.modelVariant !== 'falcon-9');
    for (const rec of [f9, other].filter(Boolean)) {
      const route = RM.launchModelFor(rec);
      let upgraded = false;
      const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
      window.addEventListener('sr:model-upgraded', onUp);
      // The clock goes to the launch's own day (a number of ms, as sr.clock.goTo takes it): a rocket on a pad in the dark draws black.
      const t0 = Number.isFinite(rec.meta.netMs) ? rec.meta.netMs : Date.parse(rec.meta.netIso || '');
      const pause = (on) => { try { sr.clock.setPaused && sr.clock.setPaused(on); } catch { /* an older clock */ } };
      if (Number.isFinite(t0)) { sr.clock.goTo(t0 - 15 * 60e3); pause(true); await sleep(3000); }
      sr.select(rec, { fly: true, undo: false });
      await sleep(8000);
      await until(() => upgraded, 40000, 500);
      const tag = rec.meta.modelVariant;
      const px = () => { try { return sr.heroes.drawnPx(rec.id); } catch { return null; } };
      await sleep(2500);
      const padPx = px();
      await shot(`map-${tag}-pad`, `${rec.name} (${tag}, ${route.file}) on the pad 15 min before liftoff, as the app frames it; upgraded: ${upgraded}; drawn ${padPx} px`, 1500);
      // And nearer, as a visitor's zoom would: the map draws a rocket on its pad at its true size, so the app's own framing of
      // a pad (a region) shows it as a dot. The rig is flown in to four times the rocket's height (meta or 70 m), in scene units.
      try {
        const rig = sr.cameraRig;
        const hKm = ((route && rec.meta.heightM) || 70) / 1000;
        const want = (4 * hKm) / sr.stage.unitKm;
        const before = rig.state.distance;
        rig.flyTo({ distance: want, ms: 0 });
        await sleep(4000);
        out.near = out.near || [];
        out.near.push({ tag, unitKm: sr.stage.unitKm, want, before, after: rig.state.distance, px: px() });
        await shot(`map-${tag}-pad-near`, `${rec.name} on the pad, the camera flown in to four times its height; drawn ${px()} px`, 1500);
      } catch (e) { out.problems.push('near: ' + (e && e.message || e)); }
      let climbPx = null;
      if (Number.isFinite(t0)) {
        sr.clock.goTo(t0 + 40e3);
        pause(true);
        await sleep(4000);
        sr.select(rec, { fly: true, undo: false });
        await sleep(9000);
        climbPx = px();
        await shot(`map-${tag}-climb`, `${rec.name} 40 s after liftoff; drawn ${climbPx} px`, 1500);
        pause(false);
        try { sr.clock.live && sr.clock.live(); } catch { /* fine */ }
      }
      window.removeEventListener('sr:model-upgraded', onUp);
      out.launches.push({ id: rec.id, name: rec.name, variant: tag, file: route.file, upgraded, padPx, climbPx, t0: Number.isFinite(t0) ? new Date(t0).toISOString() : null });
      sr.deselect();
      await sleep(2000);
    }
    if (!f9) out.problems.push('no Falcon 9 launch on the layer today');
  } catch (e) { out.problems.push('map: ' + (e && e.stack || e)); }
}

if (want === 'pad' || want === 'liftoff') {
  out.pad = [];
  try {
    const RM = await import(urlOf('./js/scene/realmodels.js'));
    const RS = await import(urlOf('./js/sky/riseset.js'));
    sr.setLayerOn('launches', true);
    await until(() => (sr.recordsFor('launches') || []).length > 0, 120000, 1000);
    const list = sr.recordsFor('launches') || [];
    const onPadRoute = (r) => { const m = RM.launchModelFor(r); return m && m.standsOnPad ? m : null; };
    const t0Of = (r) => (r.ascent && Number.isFinite(r.ascent.t0Ms) ? r.ascent.t0Ms : Number(r.meta && r.meta.netMs));
    const later = list.filter((r) => onPadRoute(r) && t0Of(r) > Date.now() + 15 * 60e3);
    const f9 = later.find((r) => r.meta.modelVariant === 'falcon-9') || list.find((r) => onPadRoute(r) && r.meta.modelVariant === 'falcon-9');
    let starship = later.find((r) => r.meta.modelVariant === 'starship');
    let madeUp = false;
    if (!starship && f9) {
      // None in the feed today: the Falcon 9's record, renamed and moved to Starbase's pad (25.9967 N, 97.1543 W), for this picture only.
      const lat = 25.9967, lon = -97.1543, D = Math.PI / 180;
      starship = { ...f9, id: f9.id + '-look-starship', name: 'Starship (made up for this picture)', meta: { ...f9.meta, modelVariant: 'starship', rocket: 'Starship V3' },
        ascent: { ...f9.ascent, pad: { latRad: lat * D, lonRad: lon * D, altKm: 0 }, padLatDeg: lat, padLonDeg: lon } };
      madeUp = !!RM.launchModelFor(starship);
      if (!madeUp) starship = null;
    }
    const sunAt = (r, t) => { const a = r.ascent || {}; const v = RS.riseHighestSet('sun', { latDeg: a.padLatDeg, lonDeg: a.padLonDeg }, t); return v ? v.altDeg : NaN; };
    // The hour before liftoff (up to two days) when the Sun is highest, or lowest, over the pad.
    const hourFor = (r, day) => {
      const t0 = t0Of(r); let best = t0 - 30 * 60e3, bestAlt = sunAt(r, best);
      for (let t = t0 - 30 * 60e3; t > t0 - 48 * 3600e3; t -= 3600e3) { const a = sunAt(r, t); if (day ? a > bestAlt : a < bestAlt) { best = t; bestAlt = a; } }
      return { t: best, alt: bestAlt };
    };
    const pause = (on) => { try { sr.clock.setPaused && sr.clock.setPaused(on); } catch { /* an older clock */ } };
    const viewH = () => { const c = sr.renderer && sr.renderer.domElement; return (c && c.clientHeight) || innerHeight; };
    async function meet(rec, at, tag, note, openSources = false, keep = false) {
      let upgraded = false;
      const onUp = (e) => { if (e.detail && e.detail.id === rec.id) upgraded = true; };
      window.addEventListener('sr:model-upgraded', onUp);
      sr.clock.goTo(at); pause(true); await sleep(3000);
      sr.select(rec, { fly: true, undo: false });
      await sleep(8000);
      await until(() => upgraded || (sr.heroes && sr.heroes.drawnPx(rec.id) > 0), 40000, 500);
      await until(() => { const l = sr.lowArrivalLast; return l && l.id === rec.id && l.what !== 'flying'; }, 20000, 500);
      await sleep(5000);
      // The card's sources, open: the line that says what is drawn on the pad, by day and by night (ui/cards.js sitePlaceLine).
      if (openSources) { try { const h = document.querySelector('[data-section="sources"] .sr-disc__head'); if (h && h.getAttribute('aria-expanded') !== 'true') h.click(); const p = document.querySelector('[data-section="sources"]'); if (p) p.scrollIntoView({ block: 'end' }); } catch { /* fine */ } await sleep(800); }
      const px = (() => { try { return sr.heroes.drawnPx(rec.id); } catch { return null; } })();
      const low = sr.lowArrivalLast;
      const row = { tag, id: rec.id, name: rec.name, at: new Date(at).toISOString(), upgraded, px, share: px ? +(px / viewH()).toFixed(2) : null, low: low && low.id === rec.id ? low.what : null, sunDeg: +sunAt(rec, at).toFixed(1) };
      out.pad.push(row);
      await shot(`pad-${tag}`, `${note}; drawn ${px} px tall (${Math.round((row.share || 0) * 100)} % of the view); arrival: ${row.low}; Sun ${row.sunDeg} degrees`, 1500);
      window.removeEventListener('sr:model-upgraded', onUp);
      if (keep) return row;
      sr.deselect(); await sleep(1500); await until(() => !rig.state.flying, 15000, 250);
      return row;
    }
    if (want === 'liftoff') {
      // LIFTOFF SEEN FROM BESIDE THE PAD (scene/siteplace.js liftoffShare): a Falcon 9 met low on its pad a minute before a liftoff
      // in daylight, then the clock moved on with the card open and the camera following: T+0, T+10 s, T+40 s.
      const dayT0 = list.filter((r) => onPadRoute(r) && r.meta.modelVariant === 'falcon-9').sort((a, b) => sunAt(b, t0Of(b)) - sunAt(a, t0Of(a)))[0];
      if (!dayT0) out.problems.push('no Falcon 9 launch on the layer today');
      else {
        const t0 = t0Of(dayT0);
        const row = await meet(dayT0, t0 - 60e3, 'liftoff-t-60', `${dayT0.name}: met low on its pad a minute before liftoff`, false, true);
        for (const s of [0, 10, 40]) {
          sr.clock.goTo(t0 + s * 1000); pause(true); await sleep(4000);
          const px = (() => { try { return sr.heroes.drawnPx(dayT0.id); } catch { return null; } })();
          out.pad.push({ tag: 'liftoff-t' + s, px, share: px ? +(px / viewH()).toFixed(2) : null, sunDeg: +sunAt(dayT0, t0).toFixed(1), from: row.px, lift: (() => { try { return sr.heroes.padLift(dayT0.id); } catch (e) { return String(e); } })(), low: sr.lowArrivalLast || null });
          await shot(`liftoff-t${s}`, `${dayT0.name} at T+${s} s, the camera following it up from beside the pad: drawn ${px} px tall (${Math.round((px || 0) / viewH() * 100)} % of the view); the Sun ${sunAt(dayT0, t0).toFixed(0)} degrees up at liftoff`, 1500);
        }
        sr.deselect();
      }
    }
    if (f9 && want === 'pad') {
      const d = hourFor(f9, true);
      await meet(f9, d.t, 'falcon9-day', `${f9.name}: Fly to it on its pad by day, ${Math.round((t0Of(f9) - d.t) / 3600e3)} h before liftoff`);
    } else if (want === 'pad') out.problems.push('no Falcon 9 launch on the layer today');
    if (starship && want === 'pad') {
      const d = hourFor(starship, true);
      await meet(starship, d.t, 'starship-day', `${starship.name}${madeUp ? ' (no Starship in the feed today: a Falcon 9 record renamed and put on Starbase\'s pad, for this picture only)' : ''}: on its pad by day`);
    } else if (want === 'pad') out.problems.push('no Starship and none could be made');
    if (f9 && want === 'pad') {
      const n = hourFor(f9, false);
      await meet(f9, n.t, 'falcon9-night', `${f9.name}: Fly to it on its pad at night: the wide view, as for any place in the dark (framing.js nightGroundPose); the card's sources open on what it says`, true);
      // The regression: 40 s after liftoff, the usual arrival and size.
      const t0 = t0Of(f9);
      sr.clock.goTo(t0 + 40e3); pause(true); await sleep(3000);
      sr.select(f9, { fly: true, undo: false });
      await sleep(10000);
      const px = (() => { try { return sr.heroes.drawnPx(f9.id); } catch { return null; } })();
      const low = sr.lowArrivalLast;
      out.pad.push({ tag: 'falcon9-climb', px, low: low && low.id === f9.id ? low.what : null });
      await shot('pad-falcon9-climb', `${f9.name} 40 s after liftoff: in flight, the usual arrival and size; drawn ${px} px`, 1500);
      sr.deselect();
    }
    pause(false);
    try { sr.clock.live && sr.clock.live(); } catch { /* fine */ }
  } catch (e) { out.problems.push('pad: ' + (e && e.stack || e)); }
}
return finish(out);
