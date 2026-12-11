// scene/pulsars.js -- a pulsar's pulse: a light at its measured place that blinks (public #426).
//
// Contract: createPulsars(scene) -> { setRecords(records), rebuild(), update(camera, renderer,
//   visible, nowMs), state(), dispose(), group }
//
// A pulsar was a mark with a fact sheet. registry/exotics.yaml has carried each one's period since
// the sheet was written, and nothing drew it. This draws a small soft light on every row that has
// a period (eight pulsars and the magnetar), blinking at the period scene/pulse.js gives it: the
// true one multiplied by a power of ten so an eye can follow it, the factor on the card
// (data/layers.js `departure`). The clock is the WALL's, not the map's: at a million times real
// time the Crab still blinks every 3.3 s, because the blink is a picture of a rhythm and not an
// event on the map's timeline.
//
// WHAT IT IS NOT. Not the beam, not its direction, not its brightness: a pulsar this far is a point
// of radio or X-ray light nobody sees by eye. The light's size and colour are chosen.
//
// STILL FOR SOME. With `prefers-reduced-motion: reduce` the light is steady: a blink is motion.
//
// THE BEAMS (the stars-next package). A pulsar blinks because two narrow beams from its magnetic poles sweep round with each turn,
// like a lighthouse's, and we see a pulse when one crosses us. Each pulsar now draws them: two thin beams on a magnetic axis tilted
// from the spin axis, turning at the same shown period as the blink and timed so that a beam points at the camera when the blink
// peaks. The SPIN AXIS of the Crab and the Vela pulsars is measured: the direction of the ring of X-ray light round each (Ng and
// Romani 2008, ApJ 673, 411, Table 2; which way along the axis is toward us is not known). The others' axes are chosen, seeded
// by the pulsar. The beams' width, length, the magnetic axis's tilt (MAG_TILT_DEG) and their brightness are illustrative, and the
// card's "drawn as" line says so. A beam is drawn a fixed number of pixels long (BEAM_PX), like the light it comes from. One quad
// per pulsar (nine), additive; still under reduced motion, turned so that neither beam points at the camera.
//
// NOTHING AT BOOT. main.js imports this file the first time the exotics are drawn on a rung of the
// ladder. One draw call of nine points.

import * as THREE from '../../vendor/three.module.min.js';
import { stage, isLadderStage } from './stage.js';
import { shownPeriod, PULSE_WIDTH, PULSE_FLOOR } from './pulse.js';

const SUN_INERTIAL = 'sun-inertial';
const DEG = Math.PI / 180;
const OBLIQUITY = 23.4392911 * DEG;
/** The magnetic axis's tilt from the spin axis, degrees: chosen (the Crab's is not agreed; 45 shows both beams sweeping). */
export const MAG_TILT_DEG = 45;
/** A beam's length on screen, CSS pixels from the pulsar: a picture of a beam, not its reach. The selected pulsar's is longer. */
export const BEAM_PX = 42;
export const BEAM_PX_SELECTED = 200;

/**
 * A spin axis from the papers' angles: `paDeg` east of north on the sky and `inclDeg` from the line of sight, at the direction
 * `u` (sun-inertial, from the Sun to the pulsar). Returns a unit vector in sun-inertial axes (the pole on the far side when
 * incl < 90, a sign the papers leave open). Pure.
 */
export function spinAxis(u, paDeg, inclDeg) {
  const n = Math.hypot(u.x, u.y, u.z);
  const ux = u.x / n, uy = u.y / n, uz = u.z / n;
  const cp = [0, Math.sin(OBLIQUITY), Math.cos(OBLIQUITY)];
  const dot = cp[0] * ux + cp[1] * uy + cp[2] * uz;
  let north = [cp[0] - dot * ux, cp[1] - dot * uy, cp[2] - dot * uz];
  const nl = Math.hypot(...north); north = north.map((v) => v / nl);
  let east = [cp[1] * uz - cp[2] * uy, cp[2] * ux - cp[0] * uz, cp[0] * uy - cp[1] * ux];
  const el = Math.hypot(...east); east = east.map((v) => v / el);
  const pa = paDeg * DEG, inc = inclDeg * DEG;
  const sky = [0, 1, 2].map((i) => Math.cos(pa) * north[i] + Math.sin(pa) * east[i]);
  const away = [ux, uy, uz];
  const v = [0, 1, 2].map((i) => Math.cos(inc) * away[i] + Math.sin(inc) * sky[i]);
  return { x: v[0], y: v[1], z: v[2] };
}

const BEAM_VERT = /* glsl */ `
uniform float uPx;
uniform float uViewH;
varying vec2 vP;
void main() {
  vP = position.xy;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  float k = uPx * (-mv.z) * 2.0 / (projectionMatrix[1][1] * uViewH);
  mv.xy += position.xy * k;
  gl_Position = projectionMatrix * mv;
}
`;
const BEAM_FRAG = /* glsl */ `
uniform vec3 uM;        // the magnetic axis in view space
uniform float uOpacity;
varying vec2 vP;
#include <common>
void main() {
  float L = length(uM.xy);
  vec2 b = L > 1e-4 ? uM.xy / L : vec2(1.0, 0.0);
  float along = dot(vP, b);
  float perp = abs(vP.x * b.y - vP.y * b.x);
  float a = abs(along);
  // a beam foreshortens as it turns toward us; both poles' beams, a thin cone each
  float reach = clamp(L, 0.12, 1.0);
  float w = 0.022 + 0.07 * a;
  float beam = exp(-(perp * perp) / (w * w)) * (1.0 - smoothstep(reach * 0.35, reach, a)) * smoothstep(0.0, 0.06, a);
  // the flash: a beam pointing at the camera is a burst at the centre
  float flash = pow(abs(uM.z), 10.0) * exp(-dot(vP, vP) * 14.0);
  float k = (0.95 * beam + 0.9 * flash) * uOpacity;
  if (k < 0.003) discard;
  gl_FragColor = vec4(vec3(0.72, 0.84, 1.0) * k, k);
  #include <colorspace_fragment>
}
`;

const VERT = /* glsl */ `
attribute float aPeriod;
uniform float uTime;
uniform float uPixelRatio;
uniform float uSteady;
varying float vPulse;
void main() {
  vec4 mv = modelViewMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * mv;
  // scene/pulse.js pulseAt(), on the GPU.
  float phase = fract( uTime / aPeriod );
  float d = min( phase, 1.0 - phase ) / ${PULSE_WIDTH.toFixed(3)};
  vPulse = mix( ${PULSE_FLOOR.toFixed(2)} + ${(1 - PULSE_FLOOR).toFixed(2)} * exp( -d * d ), 0.45, uSteady );
  gl_PointSize = ( 9.0 + 25.0 * vPulse ) * uPixelRatio;
}
`;
const FRAG = /* glsl */ `
varying float vPulse;
#include <common>
void main() {
  float r = length( gl_PointCoord - vec2( 0.5 ) ) * 2.0;
  if ( r >= 1.0 ) discard;
  float e = 1.0 - r;
  float a = ( exp( -18.0 * r * r ) + 0.35 * e * e * e ) * vPulse;
  gl_FragColor = vec4( mix( vec3( 0.72, 0.84, 1.0 ), vec3( 1.0 ), exp( -18.0 * r * r ) ), a );
  #include <colorspace_fragment>
}
`;

export function createPulsars(scene) {
  const group = new THREE.Group();
  group.name = 'pulsars';
  if (scene) scene.add(group);
  const steady = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const uniforms = { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uSteady: { value: steady ? 1 : 0 } };
  let rows = [];
  let points = null;
  let builtFor = null;
  let selectedId = null;
  const _v = new THREE.Vector3();
  const _cam = new THREE.Vector3();
  const _m = new THREE.Vector3();
  const beams = [];   // { mesh, row, axis (scene), seed }

  function setRecords(records) {
    rows = [];
    for (const r of records || []) {
      const shown = r && r.klass === 'exotic' && r.pos && r.meta ? shownPeriod(r.meta.periodS) : null;
      if (shown) rows.push({ record: r, ...shown });
    }
    if (points) { group.remove(points); points.geometry.dispose(); points.material.dispose(); points = null; }
    if (rows.length) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rows.length * 3), 3));
      geometry.setAttribute('aPeriod', new THREE.BufferAttribute(new Float32Array(rows.map((p) => p.shownS)), 1));
      points = new THREE.Points(geometry, new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: FRAG, uniforms,
        transparent: false, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      }));
      points.name = 'pulsars';
      points.frustumCulled = false;
      points.renderOrder = -1;
      group.add(points);
    }
    // the beams: one quad each (BEAM_VERT draws it a fixed number of pixels across, round the pulsar)
    for (const b of beams) { group.remove(b.mesh); b.mesh.material.dispose(); }
    beams.length = 0;
    const quad = beams.geo || (beams.geo = new THREE.PlaneGeometry(2, 2));
    rows.forEach((p) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: BEAM_VERT, fragmentShader: BEAM_FRAG,
        uniforms: { uPx: { value: BEAM_PX }, uViewH: { value: 800 }, uM: { value: new THREE.Vector3(1, 0, 0) }, uOpacity: { value: 1 } },
        transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(quad, mat);
      mesh.name = `pulsar-beams:${p.record.id}`;
      mesh.frustumCulled = false;
      mesh.renderOrder = -1;
      mesh.visible = false;
      group.add(mesh);
      let seed = 0;
      for (const ch of String(p.record.id)) seed = (seed * 31 + ch.charCodeAt(0)) % 100003;
      beams.push({ mesh, row: p, axis: null, seed: seed / 100003 });
    });
    builtFor = null;
    rebuild();
  }

  /** The spin axis in the sun-inertial frame: the record's measured one (meta.spinAxis) or one seeded by the pulsar. */
  function axisOf(b) {
    const r = b.row.record;
    const sa = r.meta && r.meta.spinAxis;
    if (sa && Number.isFinite(sa.paDeg) && Number.isFinite(sa.inclDeg)) return spinAxis(r.pos, sa.paDeg, sa.inclDeg);
    const t = b.seed * 2 * Math.PI, z = 2 * ((b.seed * 7.31) % 1) - 1;
    const q = Math.sqrt(1 - z * z);
    return { x: q * Math.cos(t), y: q * Math.sin(t), z };
  }

  function rebuild() {
    if (!points) return;
    if (!isLadderStage(stage.worldId)) { points.visible = false; return; }
    if (builtFor === stage.worldId) return;
    builtFor = stage.worldId;
    const pos = points.geometry.getAttribute('position').array;
    rows.forEach((p, i) => {
      const ok = stage.toSceneInto(p.record.pos, SUN_INERTIAL, _v, stage.tMs);
      pos[i * 3] = ok ? _v.x : 0; pos[i * 3 + 1] = ok ? _v.y : 0; pos[i * 3 + 2] = ok ? _v.z : 0;
    });
    points.geometry.getAttribute('position').needsUpdate = true;
    beams.forEach((b, i) => {
      b.mesh.position.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
      const a = axisOf(b);
      b.axis = new THREE.Vector3(a.x, a.z, -a.y).normalize(); // the axis remap of scene/stage.js
    });
  }

  /** Per frame. `visible` is the exotics layer's own answer; `nowMs` the wall clock (performance.now()). */
  function update(camera, renderer, visible, nowMs) {
    if (!points) return;
    points.visible = !!visible && isLadderStage(stage.worldId);
    if (!points.visible) { beams.forEach((b) => { b.mesh.visible = false; }); return; }
    rebuild();
    // Seconds, wrapped every hour so a float32 keeps its milliseconds.
    uniforms.uTime.value = ((Number(nowMs) || 0) / 1000) % 3600;
    if (renderer && typeof renderer.getPixelRatio === 'function') uniforms.uPixelRatio.value = Math.min(2, Math.max(0.5, renderer.getPixelRatio()));
    // THE BEAMS: the magnetic axis turns round the spin axis at the shown period, its phase the blink's (pulse.js peaks at phase 0),
    // so at phase 0 it is as near the camera's direction as its tilt allows and the beam's flash meets the blink.
    const viewH = renderer && renderer.domElement ? renderer.domElement.clientHeight || 800 : 800;
    const tilt = MAG_TILT_DEG * DEG;
    camera.updateMatrixWorld();
    beams.forEach((b) => {
      b.mesh.visible = !!b.axis;
      if (!b.axis) return;
      const s = b.axis;
      _cam.copy(camera.position).sub(b.mesh.position);
      // e1: the camera's direction square to the spin axis; e2 completes the frame
      _cam.addScaledVector(s, -_cam.dot(s));
      if (_cam.lengthSq() < 1e-30) _cam.set(s.y, -s.x, 0);
      _cam.normalize();
      const e2 = _m.crossVectors(s, _cam);
      const phase = steady ? 0.3 : 2 * Math.PI * ((uniforms.uTime.value / b.row.shownS) % 1);
      const c = Math.cos(phase), sn = Math.sin(phase);
      const mx = Math.cos(tilt) * s.x + Math.sin(tilt) * (c * _cam.x + sn * e2.x);
      const my = Math.cos(tilt) * s.y + Math.sin(tilt) * (c * _cam.y + sn * e2.y);
      const mz = Math.cos(tilt) * s.z + Math.sin(tilt) * (c * _cam.z + sn * e2.z);
      const u = b.mesh.material.uniforms;
      u.uM.value.set(mx, my, mz).transformDirection(camera.matrixWorldInverse);
      u.uViewH.value = viewH;
      const sel = b.row.record.id === selectedId;
      u.uPx.value = sel ? BEAM_PX_SELECTED : BEAM_PX;
      u.uOpacity.value = sel ? 1 : 0.5; // the others' beams are a hint, not nine sticks across the galaxy
    });
  }

  function dispose() {
    if (points) { points.geometry.dispose(); points.material.dispose(); }
    for (const b of beams) b.mesh.material.dispose();
    if (beams.geo) beams.geo.dispose();
    beams.length = 0;
    if (scene) scene.remove(group);
    points = null; rows = [];
  }

  return {
    setRecords, rebuild, update, dispose, group,
    /** The selected record's id: its beams are drawn longer. */
    setSelected(id) { selectedId = id || null; },
    state: () => ({ count: rows.length, visible: !!(points && points.visible), steady, rows: rows.map((p) => ({ id: p.record.id, shownS: p.shownS, slower: p.slower })) }),
  };
}
