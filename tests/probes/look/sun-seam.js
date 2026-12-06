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
const AT = Date.UTC(2026, 11, 6, 4, 0, 0);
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
const w = unit(cross(n, toEarth));
const around = (deg) => { const a = deg * Math.PI / 180; return unit(mix(toEarth, Math.cos(a), w, Math.sin(a))); };
// Three headings: the Earth's side, and 120 and 240 degrees round the Sun's axis, each tipped 20 degrees north.
const headings = [['earth', around(0)], ['h120', around(120)], ['h240', around(240)]].map(([k, v]) => [k, unit(mix(v, Math.cos(0.35), n, Math.sin(0.35)))]);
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

if (!only.length || only.includes('look')) {
  out.look = [];
  try {
    for (const k of [0.02, 0.08]) {
      for (const [name, offset] of headings) {
        const above = await stand(offset, k);
        const label = 'from-' + String(k).replace('.', '_') + '-' + name;
        await shot(label, `the photosphere from ${above} of a Sun radius above it (asked ${k}), heading ${name}; uniforms ${JSON.stringify(uniformsNow())}`, 2000);
        out.look.push({ label, above, uniforms: uniformsNow() });
      }
    }
  } catch (err) { out.problems.push('look: ' + (err && err.stack || err)); }
}

if (only.includes('diag')) {
  out.diag = [];
  const mat = sunMesh.material;
  const base = mat.fragmentShader;
  const END = 'gl_FragColor = vec4( colour, 1.0 );';
  if (!base.includes(END)) out.problems.push('diag: the end of the shader was not found');
  const force = {};
  const prev = sunMesh.onBeforeRender;
  sunMesh.onBeforeRender = function (...a) { if (prev) prev.apply(this, a); const U = this.material && this.material.uniforms; if (U) for (const [k, v] of Object.entries(force)) if (U[k]) U[k].value = v; };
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
  ];
  for (const [heading, offset] of [headings[0], headings[1]]) {
    const above = await stand(offset, 0.02);
    for (const [name, expr, f] of variants) {
      try {
        for (const k of Object.keys(force)) delete force[k];
        Object.assign(force, f);
        mat.fragmentShader = expr ? base.replace(END, `gl_FragColor = vec4( ${expr}, 1.0 );`) : base;
        mat.needsUpdate = true;
        const label = 'diag-' + heading + '-' + name;
        await shot(label, `${expr || 'the shader as it is'}${Object.keys(f).length ? ' with ' + JSON.stringify(f) : ''}, from ${above} R above, heading ${heading}`, 4000);
        out.diag.push({ label, above, uniforms: uniformsNow() });
      } catch (err) { out.problems.push('diag ' + name + ': ' + (err && err.stack || err)); }
    }
  }
  mat.fragmentShader = base; mat.needsUpdate = true;
  sunMesh.onBeforeRender = prev;
}
out.state = sr.sunDetail ? sr.sunDetail.state() : null;
if (out.state) out.state = { level: out.state.level, close: out.state.close, grain: out.state.grain, spots: out.state.spots, flares: out.state.flares && out.state.flares.length };
return finish(out);
