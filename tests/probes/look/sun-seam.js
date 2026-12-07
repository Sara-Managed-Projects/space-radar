// sun-seam: the Sun's surface from the rig's closest (0.02 of a radius above it) and from 0.08 above, from
// three headings round the Sun (internal #760: a hard straight seam crossed the photosphere at 0.02, one side
// about twice as bright). Grown from the spots section of public PR #1530's probe (r1720-owed). The clock is
// held at one instant, so the same probe on two refs draws the same granules and the pictures compare.
//
//   gh workflow run look.yml --ref <this branch> -f probe=sun-seam -f ref=<branch or main>
//   -f subject=diag    the same place drawn with the photosphere's shader cut down term by term (the hunt)
look.probe = 'sun-seam';
const out = { problems: [] };
const only = (new URLSearchParams(location.search).get('lookSubject') || '').split('_').filter(Boolean);
// Held: a few hours before this probe was written, inside the saved lists' freshness.
// subject=dec3: the clock at the moment of the first seam picture instead.
const AT = only.includes('dec3') ? Date.UTC(2026, 11, 3, 0, 58, 0) : Date.UTC(2026, 11, 6, 4, 0, 0);
sr.clock.goTo(AT);
sr.clock.setPaused(true);
await stage('sun', 8000);
await go('sun', null, 6000);
out.detailLoaded = await until(() => sr.sunDetail && sr.sunDetail.state().on, 60000);
await until(() => sr.sunDetail && sr.sunDetail.state().regions > 0, 20000);
const sunMesh = sr.worlds.meshFor('sun');
const R = sr.worlds.drawnRadiusUnits('sun');
const centre = () => { sunMesh.updateMatrixWorld(); const m = sunMesh.matrixWorld.elements; return { x: m[12], y: m[13], z: m[14] }; };
const e = sr.worlds.drawnPositionOf('earth'); const s = sr.worlds.drawnPositionOf('sun');
const toEarth = unit({ x: e.x - s.x, y: e.y - s.y, z: e.z - s.z });
const n = north('sun');
// THE PLACE: the seam was photographed twice on 3 Dec 2026 over one place of the Sun's own sphere, its spots of
// the day near (-0.53, -0.07, -0.85) in the mesh's axes (runs 47006264779 and 47008389575). Three headings over it,
// the camera 0.03 rad off its normal toward 0, 120 and 240 degrees round it; a fourth from the Earth's side.
// Since 8 Dec: over the largest spot of the day when there is one (the seam was the foot of the prominence its region
// stands, drawn as a wall round a camera that low), the place of 3 Dec when there is none.
const PLACE = (() => {
  const U = sunMesh.material && sunMesh.material.uniforms;
  const k = U && U.uSpotCount ? U.uSpotCount.value : 0;
  let best = -1;
  for (let i = 0; i < k; i++) if (best < 0 || U.uSpots.value[i].w > U.uSpots.value[best].w) best = i;
  return best >= 0 ? unit(U.uSpots.value[best]) : unit({ x: -0.53, y: -0.07, z: -0.85 });
})();
const toWorld = (v) => { sunMesh.updateMatrixWorld(); const m = sunMesh.matrixWorld.elements; return unit({ x: m[0] * v.x + m[4] * v.y + m[8] * v.z, y: m[1] * v.x + m[5] * v.y + m[9] * v.z, z: m[2] * v.x + m[6] * v.y + m[10] * v.z }); };
const placeW = toWorld(PLACE);
const t1 = unit(cross(n, placeW)); const t2 = unit(cross(placeW, t1));
const tip = (deg) => { const a = deg * Math.PI / 180; return unit(mix(placeW, 1, mix(t1, Math.cos(a), t2, Math.sin(a)), 0.03)); };
const headings = [['place-0', tip(0)], ['place-120', tip(120)], ['place-240', tip(240)], ['earth', unit(mix(toEarth, Math.cos(0.35), n, Math.sin(0.35)))]];
const stand = async (offset, k) => {
  rig.flyTo({ offset, distance: R * (1 + k), ms: 0 });
  await sleep(4000);
  const cam = sr.camera.position; const c = centre();
  return +(Math.hypot(cam.x - c.x, cam.y - c.y, cam.z - c.z) / R - 1).toFixed(3);
};
const uniformsNow = () => {
  const U = sunMesh.material && sunMesh.material.uniforms;
  if (!U) return null;
  const v = (k) => (U[k] ? +(+U[k].value).toFixed(4) : null);
  return { material: sunMesh.material.name, uGrain: v('uGrain'), uLevel: v('uLevel'), uClose: v('uClose'), uImageOn: v('uImageOn'), uSpotCount: U.uSpotCount ? U.uSpotCount.value : null, uFlareCount: U.uFlareCount ? U.uFlareCount.value : null };
};

if (!only.length || only.includes('look') || only.includes('dec3') || only.includes('noprom')) {
  out.look = [];
  try {
    for (const k of [0.02, 0.08]) {
      for (const [name, offset] of headings) {
        const above = await stand(offset, k);
        const label = 'from-' + String(k).replace('.', '_') + '-' + name;
        const proms = () => (sr.sunDetail ? sr.sunDetail.state().prominences.map((x) => ({ region: x.region, height: +x.height.toFixed(3), fade: +x.fade.toFixed(2), offsetDeg: +x.offsetDeg.toFixed(1) })) : null);
        await shot(label, `the photosphere from ${above} of a Sun radius above it (asked ${k}), heading ${name}; prominences ${JSON.stringify(proms())}`, 2000);
        out.look.push({ label, above, uniforms: uniformsNow(), prominences: proms() });
        if (only.includes('noprom')) {
          const sheets = sunMesh.children.filter((o) => o.name === 'sun-prominence');
          for (const o of sheets) o.material.visible = false;
          await shot(label + '-no-prominences', 'the same, the prominences\' sheets not drawn', 2000);
          for (const o of sheets) o.material.visible = true;
        }
      }
    }
  } catch (err) { out.problems.push('look: ' + (err && err.stack || err)); }
}

// THE WALL (internal #760): the seam was the foot of a prominence's sheet stood at a region right under a camera at
// 0.02 of a radius (from there every place in view is "near the limb"), an additive red wall round the camera.
// So: find a region's place from where its sheet stands on the limb (1.3 radii out, 40 degrees off it, four ways),
// then stand 0.02 over it, half a degree off, three ways round, and 0.08 over it the same three ways.
const sheetDirs = () => sunMesh.children.filter((o) => o.name === 'sun-prominence' && o.visible).map((o) => unit({ x: o.matrix.elements[12], y: o.matrix.elements[13], z: o.matrix.elements[14] }));
const around = (centreW, deg, turnDeg) => {
  const a1 = unit(cross(n, centreW)); const a2 = unit(cross(centreW, a1));
  const t = turnDeg * Math.PI / 180; const k = Math.tan(deg * Math.PI / 180);
  return unit(mix(centreW, 1, mix(a1, Math.cos(t), a2, Math.sin(t)), k));
};
if (only.includes('wall')) {
  out.wall = { found: [] };
  try {
    for (const turn of [0, 90, 180, 270]) {
      rig.flyTo({ offset: around(placeW, 40, turn), distance: R * 1.3, ms: 0 });
      await sleep(3000);
      for (const d of sheetDirs()) out.wall.found.push(d);
    }
    let pick = null; let bestDot = -2;
    for (const d of out.wall.found) { const w = toWorld(d); const dd = w.x * placeW.x + w.y * placeW.y + w.z * placeW.z; if (dd > bestDot) { bestDot = dd; pick = d; } }
    if (!pick) { out.fail = 'no prominence stood anywhere round the place: nothing to stand over'; }
    else {
      out.wall.pick = pick; out.wall.fromPlaceDeg = +(Math.acos(Math.min(1, bestDot)) * 180 / Math.PI).toFixed(2);
      const pw = toWorld(pick);
      out.wall.shots = [];
      for (const k of [0.02, 0.08]) for (const turn of [0, 120, 240]) {
        const above = await stand(around(pw, 0.5, turn), k);
        const proms = sr.sunDetail ? sr.sunDetail.state().prominences.map((x) => ({ region: x.region, height: +x.height.toFixed(3), fade: +x.fade.toFixed(2), offsetDeg: +x.offsetDeg.toFixed(1) })) : null;
        const label = 'wall-' + String(k).replace('.', '_') + '-' + turn;
        await shot(label, `${above} of a radius over a region's prominence, half a degree off it toward ${turn} degrees; prominences ${JSON.stringify(proms)}`, 2000);
        out.wall.shots.push({ label, above, prominences: proms });
      }
    }
  } catch (err) { out.problems.push('wall: ' + (err && err.stack || err)); }
}

// THE HUNT: the shader cut down term by term at one place, each a picture (subject=diag, or orig: the place
// PR #1530's probe photographed, the clock live as it was).
const variants = [
  ['as-drawn', null, {}],
  ['mu', 'vec3( mu )', {}],
  ['limb', 'limb( mu )', {}],
  ['n-vs-mesh-normal', 'vec3( 20.0 * length( n - normalize( vNormalW ) ) )', {}],
  ['p-grid', 'fract( p * 300.0 )', {}],
  ['body', 'body', {}],
  ['lanes', 'vec3( lanes )', {}],
  ['colour-half', '0.5 * colour', {}],
  ['hash-640', 'hash3( floor( p * 640.0 ) )', {}],
  ['no-grain', null, { uGrain: 0 }],
  ['no-spots-flares', null, { uSpotCount: 0, uFlareCount: 0 }],
  ['no-spots', null, { uSpotCount: 0 }],
  ['p-grid-coarse', 'fract( p * 40.0 )', {}],
];
const hunt = async (heading, above) => {
  const mat = sunMesh.material;
  const base = mat.fragmentShader;
  const END = 'gl_FragColor = vec4( colour, 1.0 );';
  if (!base.includes(END)) { out.problems.push('diag: the end of the shader was not found'); return; }
  const force = {};
  const prev = sunMesh.onBeforeRender;
  sunMesh.onBeforeRender = function (...a) { if (prev) prev.apply(this, a); const U = this.material && this.material.uniforms; if (U) for (const [k, v] of Object.entries(force)) if (U[k]) U[k].value = v; };
  for (const [name, expr, f] of variants) {
    try {
      for (const k of Object.keys(force)) delete force[k];
      Object.assign(force, f);
      mat.fragmentShader = expr ? base.replace(END, `gl_FragColor = vec4( ${expr}, 1.0 );`) : base;
      mat.needsUpdate = true;
      const label = 'diag-' + heading + '-' + name;
      await shot(label, `${expr || 'the shader as it is'}${Object.keys(f).length ? ' with ' + JSON.stringify(f) : ''}, from ${above} R above, heading ${heading}`, 4000);
      (out.diag = out.diag || []).push({ label, above, uniforms: uniformsNow() });
    } catch (err) { out.problems.push('diag ' + name + ': ' + (err && err.stack || err)); }
  }
  mat.fragmentShader = base; mat.needsUpdate = true;
  sunMesh.onBeforeRender = prev;
};
if (only.includes('diag')) {
  for (const [heading, offset] of [headings[0], headings[3]]) await hunt(heading, await stand(offset, 0.02));
}
// subject=vertex: over a corner of the mesh's quads (SphereGeometry(1, 64, 48): column 40, row 25) and over the
// middle of a quad's diagonal, where the facets' edges are in the view, if the seam is one of them.
if (only.includes('vertex')) {
  const vert = (i, j) => { const ph = i / 64 * 2 * Math.PI; const th = j / 48 * Math.PI; return { x: -Math.cos(ph) * Math.sin(th), y: Math.cos(th), z: Math.sin(ph) * Math.sin(th) }; };
  const corner = toWorld(vert(40, 25));
  const diag = toWorld(unit(mix(vert(40, 25), 1, vert(41, 26), 1)));
  for (const [heading, offset] of [['corner', corner], ['diagonal', diag]]) await hunt(heading, await stand(offset, 0.02));
}
// subject=replay: the 3 Dec diagnosis's own path, the clock live: from 1.5 radii, then asked 0.35 and 0.06 of a radius
// from the centre (inside the Sun: the rig puts the camera at 1.02), over the largest spot of the day.
if (only.includes('replay')) {
  try {
    sr.clock.live();
    await sleep(3000);
    const U = sunMesh.material && sunMesh.material.uniforms;
    const count = U && U.uSpotCount ? U.uSpotCount.value : 0;
    const S = count ? U.uSpots.value.slice(0, count) : [];
    let best = 0;
    for (let i = 1; i < count; i++) if (S[i].w > S[best].w) best = i;
    const aim = toWorld(S[best] || PLACE);
    out.replay = [];
    for (const k of [1.5, 0.35, 0.06]) {
      rig.flyTo({ offset: aim, distance: R * k, ms: 0 });
      await sleep(5000);
      const cam = sr.camera.position; const c = centre();
      const above = +(Math.hypot(cam.x - c.x, cam.y - c.y, cam.z - c.z) / R - 1).toFixed(3);
      const label = 'replay-' + String(k).replace('.', '_');
      await shot(label, `asked ${k} R from the centre over the largest spot; ${above} R above; image ${JSON.stringify(sr.sunDetail && sr.sunDetail.state().image)}`, 2000);
      out.replay.push({ label, above, rigDistance: rig.state.distance, uniforms: uniformsNow(), image: sr.sunDetail ? sr.sunDetail.state().image : null });
    }
    await hunt('replay', 0.02);
  } catch (err) { out.problems.push('replay: ' + (err && err.stack || err)); }
}
if (only.includes('orig')) {
  // PR #1530's spots section as it was: the live clock, the pair of the day with the most area, aimed at
  // through the Sun mesh's matrix, the rig asked for 0.08 of a radius over it (it stopped at 0.02).
  try {
    sr.clock.live();
    await sleep(3000);
    const U = sunMesh.material && sunMesh.material.uniforms;
    const count = U && U.uSpotCount ? U.uSpotCount.value : 0;
    const S = count ? U.uSpots.value.slice(0, count) : [];
    const ang = (a, b) => Math.acos(Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z)));
    let pair = null;
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) {
      const d = ang(S[i], S[j]);
      if (d < 6 * Math.max(S[i].w, S[j].w) && (!pair || S[i].w + S[j].w > pair.area)) pair = { i, j, d, area: S[i].w + S[j].w };
    }
    let best = 0;
    for (let i = 1; i < count; i++) if (S[i].w > S[best].w) best = i;
    const aim = pair ? unit({ x: S[pair.i].x + S[pair.j].x, y: S[pair.i].y + S[pair.j].y, z: S[pair.i].z + S[pair.j].z }) : (S[best] || toEarth);
    sunMesh.updateMatrixWorld();
    const m = sunMesh.matrixWorld.elements;
    const wp = { x: m[0] * aim.x + m[4] * aim.y + m[8] * aim.z + m[12], y: m[1] * aim.x + m[5] * aim.y + m[9] * aim.z + m[13], z: m[2] * aim.x + m[6] * aim.y + m[10] * aim.z + m[14] };
    const c = centre();
    const outward = unit({ x: wp.x - c.x, y: wp.y - c.y, z: wp.z - c.z });
    out.orig = { count, pair: pair ? { i: pair.i, j: pair.j, d: pair.d } : null, spots: S.map((v) => [+v.x.toFixed(4), +v.y.toFixed(4), +v.z.toFixed(4), +v.w.toFixed(5)]) };
    rig.flyTo({ targetScene: wp, offset: outward, distance: R * 1.08, ms: 0 });
    await sleep(5000);
    const cam = sr.camera.position;
    const above = +(Math.hypot(cam.x - c.x, cam.y - c.y, cam.z - c.z) / R - 1).toFixed(3);
    out.orig.above = above;
    out.orig.camera = { pos: [cam.x, cam.y, cam.z], centre: [c.x, c.y, c.z], R, near: sr.camera.near, far: sr.camera.far, fov: sr.camera.fov };
    await hunt('orig', above);
  } catch (err) { out.problems.push('orig: ' + (err && err.stack || err)); }
}
out.state = sr.sunDetail ? sr.sunDetail.state() : null;
if (out.state) out.state = { level: out.state.level, close: out.state.close, grain: out.state.grain, spots: out.state.spots, flares: out.state.flares && out.state.flares.length };
return finish(out);
