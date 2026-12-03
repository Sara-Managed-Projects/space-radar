// strip-check: is a map uploaded in bands (scene/stripupload.js, forge #14) the same texture as the map uploaded
// whole (main.js loadWhole, the way before)? In the page's own WebGL context: each tier-1 map of the Earth is
// loaded both ways, and texels of mip levels 0, 2, 5 and 9 of each are read back through texelFetch into an
// RGBA8 target and compared byte for byte. Fails on any difference. No pictures.
look.probe = 'strip-check';
const THREE = await import('./vendor/three.module.min.js');
const { loadInStrips } = await import('./js/scene/stripupload.js');
const { TEXTURES } = await import('./js/data/textures.js');
const renderer = sr.renderer;
const aniso = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 8;
const whole = async (url, mono) => {
  const tex = await new THREE.TextureLoader().loadAsync(url);
  try { await tex.image.decode(); } catch { /* as main.js: decoded or not, it goes up */ }
  if (mono) { tex.format = THREE.RedFormat; tex.colorSpace = THREE.NoColorSpace; } else tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
};
const mat = new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL3,
  uniforms: { map: { value: null }, lod: { value: 0 } },
  vertexShader: 'void main() { gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }',
  fragmentShader: 'precision highp float; uniform sampler2D map; uniform int lod; out vec4 o; void main() { o = texelFetch(map, ivec2(gl_FragCoord.xy), lod); }',
  depthTest: false, depthWrite: false,
});
const quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
const scene = new THREE.Scene(); scene.add(quad);
const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const readLevel = (tex, lod, w, h) => {
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.UnsignedByteType, depthBuffer: false });
  mat.uniforms.map.value = tex; mat.uniforms.lod.value = lod;
  const was = renderer.getRenderTarget();
  renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(was);
  const px = new Uint8Array(w * h * 4);
  renderer.readRenderTargetPixels(rt, 0, 0, w, h, px);
  rt.dispose();
  return px;
};
const rows = [];
let fail = '';
for (const row of TEXTURES.filter((r) => r.world === 'earth' && r.when === 'idle')) {
  const file = row.files.find((f) => f.tier === 1);
  if (!file) continue;
  const url = file.monthly || /\{mm\}/.test(file.file) ? file.file.replace('{mm}', '12') : file.file;
  const mono = file.format === 'mono';
  const t0 = performance.now();
  const a = await whole(url, mono);
  const b = await loadInStrips(THREE, renderer, url, { mono, anisotropy: aniso });
  const w0 = b.image.width, h0 = b.image.height;
  const levels = [];
  for (const lod of [0, 2, 5, 9]) {
    const w = Math.max(1, w0 >> lod), h = Math.max(1, h0 >> lod);
    const pa = readLevel(a, lod, w, h), pb = readLevel(b, lod, w, h);
    let diff = 0, first = -1;
    for (let i = 0; i < pa.length; i++) if (pa[i] !== pb[i]) { diff++; if (first < 0) first = i; }
    let lit = 0; for (let i = 0; i < pb.length; i += 4) if (pb[i] || pb[i + 1] || pb[i + 2]) lit++;
    levels.push({ lod, w, h, bytesDiffer: diff, firstAt: first, nonBlackTexels: lit });
    if (diff && !fail) fail = `${row.id} level ${lod}: ${diff} bytes differ (first at byte ${first})`;
    if (!lit && !fail) fail = `${row.id} level ${lod}: the banded texture read back black`;
  }
  rows.push({ id: row.id, url, mono, size: [w0, h0], ms: Math.round(performance.now() - t0), levels });
  a.dispose(); b.dispose();
}
if (!rows.length && !fail) fail = 'no tier-1 Earth map to compare';
const out = { compared: rows };
if (fail) out.fail = fail;
return finish(out);
