// scene/starsphere.js -- a planet host's star on its system's stage (scene/systems.js), drawn with the same surface as the
// close-up star of the stellar rung (scene/starsurface.js): limb darkening at its own temperature, its cells, spots and
// faculae by its kind. The stars-next package.
//
// Contract: createStarSphereMaterial(THREE, { teffK, radiusSuns, massSuns, spect, id }, { tier }) ->
//             { material, update(mesh, camera, renderer), look, dispose() }
//
// WHY A SPHERE AND NOT THE DISC. On a system's stage planets pass in front of their star and behind it, so the star must be a
// depth-tested sphere; scene/stardisc.js is a quad drawn over everything, right only on the stellar rung where nothing is
// between the camera and a star twelve radii away. The light off the limb stays the stage's own glow sprite.
//
// Fetched by scene/systems.js the first time a system is entered (never at boot); until it arrives the star is the plain ball
// it always was, and under the frame latch it stays that ball.

import { starLook, cellsDrawn, STAR_SURFACE_GLSL, SPIN_PERIOD_S } from './starsurface.js';

const SUN_TEFF_K = 5772;
/** The three colours' wavelengths in nm (red, green, blue): the same as scene/stardisc.js LIMB_NM and scene/sun.js. */
const LIMB_NM = [610, 550, 465];
const HC_OVER_K = 1.438777e7;

const VERT = /* glsl */ `
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vN;
varying vec3 vView;
varying vec3 vObj;
void main() {
  vObj = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
  #include <logdepthbuf_vertex>
}
`;

const FRAG = /* glsl */ `
#include <logdepthbuf_pars_fragment>
uniform vec3 uColour;
uniform float uTeff;
uniform vec3 uPole;
varying vec3 vN;
varying vec3 vView;
varying vec3 vObj;
${STAR_SURFACE_GLSL}
const float HC_OVER_K = ${HC_OVER_K.toExponential(6)};
float planck(float nm, float T) { return 1.0 / (exp(HC_OVER_K / (nm * T)) - 1.0); }
vec3 limbT(float mu, float tLoc, float tRef) {
  float T = tLoc * pow(0.75 * (mu + 2.0 / 3.0), 0.25);
  float T1 = tRef * pow(0.75 * (1.0 + 2.0 / 3.0), 0.25);
  return vec3(planck(${LIMB_NM[0].toFixed(1)}, T) / planck(${LIMB_NM[0].toFixed(1)}, T1),
              planck(${LIMB_NM[1].toFixed(1)}, T) / planck(${LIMB_NM[1].toFixed(1)}, T1),
              planck(${LIMB_NM[2].toFixed(1)}, T) / planck(${LIMB_NM[2].toFixed(1)}, T1));
}
void main() {
  #include <logdepthbuf_fragment>
  // mu from the sphere's own normal against the line of sight (not the mesh's facets: the normal is interpolated)
  float mu = clamp(dot(normalize(vN), normalize(-vView)), 0.0, 1.0);
  vec3 q = vec3(dot(vObj, uE1), dot(vObj, uE2), dot(vObj, uPole));
  float tLoc = uTeff * surfaceTemp(q, mu);
  gl_FragColor = vec4(emissive(uColour * limbT(mu, tLoc, uTeff), mu), 1.0);
  #include <colorspace_fragment>
}
`;

export function createStarSphereMaterial(THREE, star = {}, opts = {}) {
  const teffK = star.teffK > 0 ? star.teffK : SUN_TEFF_K;
  const look = starLook({ teffK, radiusSuns: star.radiusSuns, massSuns: star.massSuns, spect: star.spect, id: star.id });
  const colour = new THREE.Color();
  if (opts.rgb) colour.setRGB(opts.rgb[0], opts.rgb[1], opts.rgb[2], THREE.SRGBColorSpace);
  else colour.setRGB(1, 1, 1);
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, toneMapped: false,
    uniforms: {
      uColour: { value: colour }, uTeff: { value: teffK }, uPole: { value: new THREE.Vector3(0, 0, 1) },
      uTime: { value: 0 }, uDetail: { value: 1 }, uCells: { value: 40 }, uCellsK: { value: 0 }, uCellsFade: { value: 1 },
      uGiant: { value: look.giantCells }, uSoft: { value: look.soft }, uConv: { value: look.conv },
      uSpots: { value: look.spots }, uSpotDT: { value: look.spotDT }, uSpotScale: { value: look.spotScale },
      uSpotLat: { value: new THREE.Vector2(Math.sin(look.spotLat[0] * Math.PI / 180), Math.sin(look.spotLat[1] * Math.PI / 180)) },
      uFaculae: { value: look.faculae }, uChromo: { value: 0 }, uCorona: { value: 0 }, uProms: { value: 0 }, uEnvelope: { value: 0 },
      uGlare: { value: 0 }, uGlareW: { value: 1 }, uLift: { value: look.lift }, uWhite: { value: look.white }, uPolar: { value: look.polar }, uSeed: { value: look.seed },
      uE1: { value: new THREE.Vector3(1, 0, 0) }, uE2: { value: new THREE.Vector3(0, 1, 0) },
    },
  });
  const reduced = () => !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  // The axis: the mesh's own y, tilted by the seed (nobody measured it); the body frame turns about it.
  const a = 0.25 + 0.9 * look.seed;
  const pole = [Math.sin(a) * Math.cos(40 * look.seed), Math.cos(a), Math.sin(a) * Math.sin(40 * look.seed)];
  const n = Math.hypot(...pole);
  material.uniforms.uPole.value.set(pole[0] / n, pole[1] / n, pole[2] / n);
  const P = material.uniforms.uPole.value;
  const b1 = new THREE.Vector3(1, 0, 0);
  if (Math.abs(P.x) > 0.9) b1.set(0, 0, 1);
  b1.addScaledVector(P, -b1.dot(P)).normalize();
  const b2 = new THREE.Vector3().crossVectors(P, b1);
  const _w = new THREE.Vector3();
  return {
    material,
    look,
    /** Each frame: the clock, the spin, the drawn scale of the cells at the star's size on the screen, the tier. */
    update(mesh, camera, renderer) {
      const u = material.uniforms;
      const still = reduced();
      const secs = still ? 100 : (performance.now() / 1000) % 20000;
      u.uTime.value = secs;
      const spin = still ? 0 : (secs / SPIN_PERIOD_S) * 2 * Math.PI;
      const cs = Math.cos(spin), sn = Math.sin(spin);
      u.uE1.value.set(b1.x * cs + b2.x * sn, b1.y * cs + b2.y * sn, b1.z * cs + b2.z * sn);
      u.uE2.value.set(b2.x * cs - b1.x * sn, b2.y * cs - b1.y * sn, b2.z * cs - b1.z * sn);
      let tier = 1;
      try { tier = opts.tier ? opts.tier() : 1; } catch { tier = 1; }
      u.uDetail.value = tier <= 0 ? 0 : tier >= 2 ? 2 : 1;
      if (mesh && camera) {
        mesh.getWorldPosition(_w);
        const d = _w.distanceTo(camera.position);
        const r = mesh.scale.x;
        const h = renderer && renderer.domElement ? renderer.domElement.clientHeight || 800 : 800;
        const dpr = renderer && renderer.getPixelRatio ? renderer.getPixelRatio() : 1;
        const px = d > r && camera.projectionMatrix ? (r / Math.sqrt(d * d - r * r)) * camera.projectionMatrix.elements[5] * 0.5 * h * dpr : 0;
        const c = cellsDrawn(look.cellsPhys, Math.max(1, px));
        u.uCells.value = c.cells; u.uCellsK.value = c.k; u.uCellsFade.value = c.fade;
      }
    },
    dispose() { material.dispose(); },
  };
}
