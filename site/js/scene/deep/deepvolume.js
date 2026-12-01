// scene/deep/deepvolume.js -- two volumes marched in the object's own arcseconds, for scene/deep/photogalaxy.js: M82's disc, which
// stands in for the photograph's points off our line of sight, and El Gordo's X-ray gas. Fetched with it; never at boot.
//   createVolume(THREE, 'disc' | 'gas', id, unitsPerArcsec) -> { mesh, frame({ cam, share, gain, mono, tier }), dispose() }
//   softOf(set, kind)   how far each point takes the least footprint and the turn (softpoints.js iLook.w). Pure.
// THE DISC IS MODELLED (the hero's file says from what): an exponential disc with the published tilt, a bar and two arms; the dust
// lanes, the knots of young stars and the dust lifted off the core are noise of ours, shaped by eye after Hubble's picture.
// THE GAS: Chandra's picture on the sky (data/deep/pn-el-gordo-gas.bin, a grid of 160 x 160), its depth a model: as deep as it is wide,
// narrow at the head and opening behind it. One draw call; drawn over its bounding box only; 18 to 44 steps a pixel.
export const UNDER_MEASURED = { light: 'same' };   // its colours go to grey with the points' (photogalaxy.js)
const D = Math.PI / 180;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
// M82's disc: position angle 65, inclination 80, the north-west side near (scripts/build_deep_photo_c.py M82)
const P = 65 * D, I = 80 * D;
export const DISC_AXES = [[-Math.sin(P), Math.cos(P), 0], [Math.cos(P) * Math.cos(I), Math.sin(P) * Math.cos(I), Math.sin(I)], [Math.cos(P) * Math.sin(I), Math.sin(P) * Math.sin(I), -Math.cos(I)]];
const BOX = { disc: [264, 264, 44], gas: [150, 150, 130] };

/** A point's w: the wind's red points stay (0.45), the galaxy's go (1); El Gordo's galaxies are softened a little. Pure. */
export function softOf(set, kind) {
  const w = new Float32Array(set.count);
  for (let i = 0; i < set.count; i++) w[i] = kind === 'gas' ? 0.25 : clamp(1.7 - 0.42 * set.col[i * 3] / (set.col[i * 3 + 2] + 1e-6), 0.42, 1);
  return w;
}

const VERT = /* glsl */ `
varying vec3 vP;
void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }
`;
const HEAD = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec3 uCam;
uniform vec3 uBox;
uniform float uShare;
uniform float uGain;
uniform float uMono;
uniform float uSteps;
varying vec3 vP;
float hash( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
vec2 span( vec3 o, vec3 d ) {
  vec3 i = 1.0 / ( d + vec3( lessThan( abs( d ), vec3( 1e-6 ) ) ) * 1e-6 );
  vec3 a = ( -uBox - o ) * i, b = ( uBox - o ) * i, lo = min( a, b ), hi = max( a, b );
  return vec2( max( max( lo.x, lo.y ), max( lo.z, 0.0 ) ), min( min( hi.x, hi.y ), hi.z ) );
}
`;
const DISC = HEAD + /* glsl */ `
float n3( vec3 x ) {
  vec3 i = floor( x ), f = x - i;
  f = f * f * ( 3.0 - 2.0 * f );
  vec2 rg = texture2D( uTex, ( i.xy + vec2( 37.0, 17.0 ) * i.z + f.xy + 0.5 ) / 256.0 ).rg;
  return mix( rg.g, rg.r, f.z );
}
float sech2( float x ) { float e = exp( -abs( x ) ); e = 2.0 * e / ( 1.0 + e * e ); return e * e; }
vec4 dens( vec3 p ) {
  float r = length( p.xy ), h = p.z;
  float ph = 2.0 * log( max( r, 10.0 ) / 30.0 ) / 0.24933;
  vec2 c = vec2( p.x * p.x - p.y * p.y, 2.0 * p.x * p.y ) / ( r * r + 1e-4 );
  float arm = ( c.x * cos( ph ) + c.y * sin( ph ) ) * clamp( r / 60.0 - 0.5, 0.0, 1.0 );
  vec2 w = vec2( n3( vec3( p.xy / 44.0 + vec2( 7.0, 3.0 ), h / 40.0 + 1.0 ) ), n3( vec3( p.xy / 44.0 + vec2( 31.0, 13.0 ), h / 40.0 + 5.0 ) ) ) - 0.5;
  vec2 q2 = p.xy + 20.0 * w;
  float n = n3( vec3( q2 / 17.0 + vec2( 3.0, 9.0 ), h / 13.0 + 2.0 ) );
  float m = n3( vec3( q2 / 7.0 + vec2( 13.0, 5.0 ), h / 6.0 + 8.0 ) );
  float q = n3( vec3( q2 / 4.6 + vec2( 1.0, 21.0 ), h / 5.0 + 4.0 ) );
  float edge = 1.0 / ( 1.0 + exp( ( r - 222.0 ) / 13.0 ) ), z0 = 8.0 + 0.028 * r;
  float d = 1.25 * exp( -r / 92.0 ) * ( 1.0 + 0.55 * arm ) * edge;
  float core = 2.4 * exp( -pow( p.x / 46.0, 2.0 ) - pow( p.y / 30.0, 2.0 ) );
  float mq = m * q * 1.6;
  float e = ( d * 1.5 + core ) * ( 0.35 + 2.0 * n * m + 2.4 * mq * mq * mq * mq ) * ( sech2( h / z0 ) + 0.05 * sech2( h / ( 3.0 * z0 ) ) );
  float cn = exp( -r * r / 2600.0 ), qm = 2.0 * q * m;
  vec3 col = e * vec3( 0.60 + 0.36 * cn, 0.78 + 0.12 * cn, 1.04 - 0.20 * cn ) + vec3( 1.0, 0.75, 0.62 ) * core * qm * qm * qm * sech2( h / 6.0 ) * 2.2;
  float a = 1.0 - abs( 2.0 * n - 1.0 ), b = 1.0 - abs( 2.0 * m - 1.0 ), v = h / ( 6.0 + 0.02 * r );
  float a3 = a * a * a;
  float dust = ( 1.7 * a3 * a3 * a * ( 0.35 + 1.1 * b * b ) + 0.05 ) * exp( -r / 105.0 ) * edge * exp( -v * v ) * ( 1.0 + 0.8 * arm );
  float t = 1.0 - abs( 2.0 * n3( vec3( p.xy / 11.0 + vec2( 40.0, 17.0 ), h / 34.0 + 9.0 ) ) - 1.0 );
  t = t * t * t;
  float lw = 1.0 - abs( 2.0 * n3( vec3( q2 / 34.0 + vec2( 2.0, 17.0 ), h / 30.0 + 6.0 ) ) - 1.0 );
  lw *= lw;
  dust = 1.6 * dust * ( 0.35 + 2.6 * lw * lw ) + 0.8 * t * t * exp( -r * r / 3600.0 - h * h / 676.0 );
  float fade = 1.0 - smoothstep( 32.0, 44.0, abs( h ) );
  return vec4( col, dust ) * fade;
}
void main() {
  vec3 dir = normalize( vP - uCam );
  vec2 s = span( uCam, dir );
  if ( uShare <= 0.0 || s.y <= s.x ) discard;
  float ds = ( s.y - s.x ) / uSteps, t = s.x + ds * hash( gl_FragCoord.xy );
  vec3 L = vec3( 0.0 ), T = vec3( 1.0 );
  for ( int i = 0; i < 48; i++ ) {
    if ( float( i ) >= uSteps ) break;
    vec3 p = uCam + dir * t;
    if ( dot( p.xy, p.xy ) < 68600.0 ) {
      vec4 e = dens( p );
      vec3 f = exp( -e.w * 0.085 * ds * vec3( 0.62, 1.0, 1.60 ) );
      L += T * e.rgb * 0.030 * ds * ( 0.5 + 0.5 * f );
      T *= f;
    }
    t += ds;
  }
  vec3 c = 1.0 - exp( -L );
  c = mix( c, vec3( dot( c, vec3( 0.3333 ) ) * 1.1 ), uMono );
  c += ( hash( gl_FragCoord.yx + 3.0 ) - 0.5 ) / 255.0 * step( 0.004, c.b );
  gl_FragColor = vec4( max( c, 0.0 ) * uShare * uGain, ( 1.0 - dot( T, vec3( 0.3333 ) ) ) * uShare );
}
`;
const GAS = HEAD + /* glsl */ `
uniform float uNear;
void main() {
  vec3 dir = normalize( vP - uCam );
  vec2 s = span( uCam, dir );
  if ( uShare <= 0.0 || s.y <= s.x ) discard;
  float ds = ( s.y - s.x ) / uSteps, t = s.x + ds * hash( gl_FragCoord.xy );
  vec3 L = vec3( 0.0 );
  for ( int i = 0; i < 48; i++ ) {
    if ( float( i ) >= uSteps ) break;
    vec3 p = uCam + dir * t;
    vec2 q = p.xy / ( 1.0 - p.z / uNear );
    float v = texture2D( uTex, vec2( q.x / 318.0 + 0.5, 0.5 - ( q.y + 2.5 ) / 318.0 ) ).r;
    if ( v > 0.004 ) {
      vec2 a = q + vec2( 28.6, 49.5 );
      float along = a.x * 0.72 + a.y * 0.69, off = a.y * 0.72 - a.x * 0.69;
      float w = mix( 26.0 + 0.30 * clamp( along, 0.0, 130.0 ), 14.0, exp( -along * along / 900.0 - off * off / 700.0 ) );
      L += vec3( 0.10 + 0.55 * v * v, 0.42 + 0.50 * v, 0.95 + 0.10 * v ) * v * exp( -p.z * p.z / ( w * w ) ) / ( w * 1.772 ) * ds;
    }
    t += ds;
  }
  vec3 c = 1.0 - exp( -L );
  c = mix( c, vec3( dot( c, vec3( 0.3333 ) ) * 1.1 ), uMono );
  c += ( hash( gl_FragCoord.yx + 3.0 ) - 0.5 ) / 255.0 * step( 0.004, c.b );
  gl_FragColor = vec4( max( c, 0.0 ) * uShare * uGain, 0.0 );
}
`;
export const SHADERS = { vertex: VERT, disc: DISC, gas: GAS };

function noiseTexture(THREE) {
  const n = 256, d = new Uint8Array(n * n * 4);
  let s = 82;
  for (let i = 0; i < n * n; i++) {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    d[i * 4] = (t ^ (t >>> 14)) >>> 24;
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d[(y * n + x) * 4 + 1] = d[(((y - 17) & 255) * n + ((x - 37) & 255)) * 4];
  return texture(THREE, d, n, THREE.RepeatWrapping, THREE.RGBAFormat);
}
function texture(THREE, data, n, wrap, format) {
  const t = new THREE.DataTexture(data, n, n, format, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = wrap;
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
}

export function createVolume(THREE, kind, id, k) {
  const box = BOX[kind], disc = kind === 'disc';
  const tex = disc ? noiseTexture(THREE) : texture(THREE, new Uint8Array(160 * 160), 160, THREE.ClampToEdgeWrapping, THREE.RedFormat);
  if (!disc) {
    fetch(new URL(`../../../data/deep/pn-${id}-gas.bin`, import.meta.url)).then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((b) => { if (b && b.byteLength === 25600) { tex.image.data.set(new Uint8Array(b)); tex.needsUpdate = true; } }).catch(() => {});
  }
  const geometry = new THREE.BoxGeometry(box[0] * 2, box[1] * 2, box[2] * 2);
  const uniforms = { uTex: { value: tex }, uCam: { value: new THREE.Vector3(0, 0, 500) }, uBox: { value: new THREE.Vector3(...box) }, uShare: { value: 0 }, uGain: { value: 1 }, uMono: { value: 0 }, uSteps: { value: 32 }, uNear: { value: 385.7 } };
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: disc ? DISC : GAS, uniforms, side: THREE.BackSide, transparent: false, depthTest: false, depthWrite: false, toneMapped: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  });
  material.name = `deep-${id}-${kind}`;
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = `deep-hero-${id}-${kind}-shells`;
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  mesh.matrixAutoUpdate = false;
  if (disc) {
    const [a, b, c] = DISC_AXES.map((v) => new THREE.Vector3(...v));
    mesh.matrix.makeBasis(a, b, c);
  }
  mesh.matrix.scale(new THREE.Vector3(k, k, k));
  mesh.visible = false;
  return {
    mesh,
    frame({ cam, share, gain, mono, tier, rPx }) {
      mesh.visible = share > 0.004;
      uniforms.uCam.value.set(cam.x / k, cam.y / k, cam.z / k);
      if (disc) { const c = uniforms.uCam.value, v = DISC_AXES.map((q) => q[0] * c.x + q[1] * c.y + q[2] * c.z); c.set(...v); }
      uniforms.uShare.value = share;
      uniforms.uGain.value = disc ? Math.min(1, gain) : gain;
      uniforms.uMono.value = mono;
      uniforms.uSteps.value = (disc ? [26, 34, 44] : [18, 22, 26])[clamp(Number.isFinite(tier) ? tier | 0 : 1, 0, 2)] * (rPx > 900 ? 0.7 : 1);   // the whole screen of it: fewer
    },
    dispose() { geometry.dispose(); material.dispose(); tex.dispose(); },
  };
}
