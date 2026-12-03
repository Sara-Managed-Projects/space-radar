// The renderer, the scene and the camera. One canvas, one WebGL2 context, nothing else.
//
// Contract: createRenderer(canvas) -> { renderer, scene, camera, resize(), render(), renderTo(w, h) }
//
// Three.js r185 API notes, because several of these were renamed and the old names fail silently:
//   - `outputEncoding` is GONE. It is `renderer.outputColorSpace = THREE.SRGBColorSpace`.
//   - `useLegacyLights` / `physicallyCorrectLights` are GONE. Lights are always physical.
//   - The log-depth define is `USE_LOGARITHMIC_DEPTH_BUFFER` (it was `USE_LOGDEPTHBUF`), which
//     matters to every custom ShaderMaterial in this app: they must include the logdepthbuf
//     chunks or they will z-fight against the built-in materials.
//   - WebGL1 no longer exists in three. A WebGL2 context is the only thing it will make, so the
//     "WebGL2" requirement is satisfied by construction; we only check so the failure is a
//     sentence rather than a stack trace.

import * as THREE from '../../vendor/three.module.min.js';

/** Background. docs/design-language.md: near-black with blue in it, never #000. */
export const SPACE = 0x0b0e14;
// A deeper black, for comparison only (internal #669): the palette's own --sr-space-edge, asked for with ?space=deep in
// the address. Not the default: the first impression is the owner's call, made on the pictures in the pull request.
export const SPACE_DEEP = 0x05070a;
export const spaceColour = (search = '') => (/[?&]space=deep(?:&|$)/.test(String(search)) ? SPACE_DEEP : SPACE);

/** Device pixel ratio ceiling. Above 2 the phone burns fill rate for nothing anyone can see. */
export const MAX_DPR = 2;

/**
 * Near and far in scene units. The Earth stage draws at unit_km 1000, so 1e-5 units is one
 * centimetre and 1e9 units is far past the Sun (which sits at ~149 600 units, true distance).
 * The logarithmic depth buffer is what makes that range usable; without it the Sun and a
 * satellite panel cannot share a depth buffer.
 */
export const CAMERA_NEAR = 1e-5;
export const CAMERA_FAR = 1e9;
export const CAMERA_FOV_DEG = 45;

/**
 * The context attributes, in ONE place, because the probe below and three's own getContext call
 * must agree. A canvas hands back the SAME context object on every getContext('webgl2', ...) and
 * IGNORES the attributes on every call after the first, so probing with different attributes than
 * three asks for silently throws three's away -- powerPreference: 'high-performance' included,
 * which is the difference between the discrete and the integrated GPU on a laptop. These are
 * exactly the attributes three r185 builds from the constructor options below (it always requests
 * alpha:true and derives its own alpha handling from the `alpha` option).
 */
const GL_ATTRIBUTES = {
  alpha: true,
  depth: true,
  stencil: false,
  antialias: true,
  premultipliedAlpha: true,
  preserveDrawingBuffer: false,
  powerPreference: 'high-performance',
  failIfMajorPerformanceCaveat: false,
};

// 0076 W4-c (internal #919). A browser that cannot give WebGL 2 reads what a browser without
// JavaScript reads: index.html's <noscript id="sr-readable-src">, whose text IS the markup while
// scripting is on. It is shown over the boot panel, the "needs WebGL 2" line instead of the "needs
// JavaScript" one. Returns whether it was shown; never throws (a missing page leaves the old message).
export function showReadable(doc = typeof document !== 'undefined' ? document : null) {
  try {
    const src = doc && doc.getElementById('sr-readable-src');
    if (!src || !src.textContent.trim()) return false;
    const tpl = doc.createElement('template');
    tpl.innerHTML = src.textContent;
    const page = tpl.content.getElementById('sr-readable');
    if (!page) return false;
    const js = page.querySelector('[data-why="js"]');
    if (js) js.remove();
    const gl = page.querySelector('[data-why="gl"]');
    if (gl) gl.hidden = false;
    const boot = doc.getElementById('boot');
    if (boot) { boot.hidden = true; boot.classList.add('gone'); }
    doc.body.appendChild(page);
    return true;
  } catch {
    return false;
  }
}

export function createRenderer(canvas) {
  if (!canvas) throw new Error('createRenderer: no canvas');

  if (typeof canvas.getContext === 'function') {
    // Probe first so a machine without WebGL2 gets a sentence instead of a stack trace.
    let probe = null;
    try {
      probe = canvas.getContext('webgl2', GL_ATTRIBUTES);
    } catch (err) {
      probe = null;
    }
    if (!probe) {
      const err = new Error('This browser cannot draw WebGL2, which the map needs.');
      err.code = 'no-webgl2';
      err.shown = showReadable(); // 0076 W4-c
      throw err;
    }
  }

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: GL_ATTRIBUTES.antialias,
    alpha: false,
    stencil: GL_ATTRIBUTES.stencil,
    depth: GL_ATTRIBUTES.depth,
    premultipliedAlpha: GL_ATTRIBUTES.premultipliedAlpha,
    powerPreference: GL_ATTRIBUTES.powerPreference,
    failIfMajorPerformanceCaveat: GL_ATTRIBUTES.failIfMajorPerformanceCaveat,
    logarithmicDepthBuffer: true,
    preserveDrawingBuffer: GL_ATTRIBUTES.preserveDrawingBuffer,
  });

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.autoClear = true;
  const space = spaceColour(globalThis.location ? globalThis.location.search : '');
  renderer.setClearColor(space, 1);
  renderer.shadowMap.enabled = false; // spec 0006: shadowing is analytic, not shadow maps.

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(space);

  const camera = new THREE.PerspectiveCamera(
    CAMERA_FOV_DEG,
    1,
    CAMERA_NEAR,
    CAMERA_FAR,
  );
  camera.position.set(0, 6, 22); // a first frame that is not inside Earth; camera.js takes over.
  camera.lookAt(0, 0, 0);
  scene.add(camera); // so anything parented to the camera (labels, sky dome) comes along.

  // --- sizing -----------------------------------------------------------------
  // resize() is called every frame by main.js, so it has to be cheap: three integer compares
  // and nothing else in the common case.

  let lastW = -1;
  let lastH = -1;
  let lastDpr = -1;

  // The frame-rate latch (scene/quality.js) may cap this at 1: one device pixel per CSS pixel.
  let dprCap = MAX_DPR;
  // The resolution scale (scene/quality.js createScaleGovernor): a ratio between the device's and 1.
  let scaleCap = MAX_DPR;

  function currentDpr() {
    const dpr = typeof devicePixelRatio === 'number' && devicePixelRatio > 0 ? devicePixelRatio : 1;
    return Math.min(dpr, MAX_DPR, dprCap, scaleCap);
  }

  /** A pixel ratio at most `ratio` (the scale governor's step); the loop's resize() sees the change at once. */
  function setScale(ratio) {
    scaleCap = Number.isFinite(ratio) && ratio > 0 ? ratio : MAX_DPR;
    resize(true);
  }

  /** 'low' caps the pixel ratio at 1 and re-sizes at once; 'full' lifts the cap. */
  function setQuality(level) {
    dprCap = level === 'low' ? 1 : MAX_DPR;
    resize(true);
  }

  function resize(force) {
    // clientWidth is CSS pixels of the element itself -- the canvas's own box, not the window,
    // so a canvas in a split pane or a phone with a keyboard open still gets it right.
    let w = canvas.clientWidth | 0;
    let h = canvas.clientHeight | 0;
    if (!w || !h) {
      // Detached, display:none, or a headless test. Keep the last good size rather than
      // collapsing the projection matrix to NaN.
      w = lastW > 0 ? lastW : 1;
      h = lastH > 0 ? lastH : 1;
    }
    const dpr = currentDpr();
    if (!force && w === lastW && h === lastH && dpr === lastDpr) return false;
    lastW = w;
    lastH = h;
    lastDpr = dpr;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false); // false: never write style on the canvas, CSS owns the box.
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    return true;
  }

  resize(true);

  // --- context loss -----------------------------------------------------------
  // Degrade, never go dark (spec 0121's rule, and the reason for the flag rather than a throw):
  // a lost context stops draw calls but leaves the app's state, clock and data intact, and the
  // browser usually hands the context back within a second.

  let contextLost = false;
  if (typeof canvas.addEventListener === 'function') {
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      contextLost = true;
      emit('lost');
    });
    canvas.addEventListener('webglcontextrestored', () => {
      contextLost = false;
      resize(true);
      emit('restored');
    });
  }

  function emit(what) {
    if (typeof window === 'undefined' || !window.dispatchEvent) return;
    window.dispatchEvent(new CustomEvent('sr:webgl', { detail: { state: what } }));
  }

  function render() {
    if (contextLost) return;
    renderer.render(scene, camera);
  }

  /**
   * The frame drawn ONCE at `width` x `height` pixels and handed back as a 2D canvas: the picture
   * a postcard or a trip's preview is made of (spec 0033). Returns null with no context.
   *
   * SAME TASK, SAME FRAME. The drawing buffer is not preserved (GL_ATTRIBUTES above), so a
   * canvas read on any later task gets a cleared buffer. render() and the drawImage() copy
   * therefore run back to back here, synchronously; that is legal with preserveDrawingBuffer
   * false, and turning it on would cost every frame on every phone for one tap in a thousand.
   *
   * The live size, ratio and aspect are put back in a `finally` and the live frame is drawn again
   * before returning, still in the same task, so the page never composites the odd-sized frame.
   * `lastW/lastH/lastDpr` are never touched, so the loop's resize() sees nothing to redo.
   * Measured 2026-09-23 in headless Chrome: the centre pixel of the live canvas read before and
   * after a 1080 x 1080 renderTo() in one task is identical (tests nothing in node: no GL there).
   */
  function renderTo(width, height) {
    if (contextLost || typeof document === 'undefined') return null;
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    const aspect = camera.aspect;
    const liveW = lastW > 0 ? lastW : 1;
    const liveH = lastH > 0 ? lastH : 1;
    const liveDpr = lastDpr > 0 ? lastDpr : 1;
    const out = document.createElement('canvas');
    out.width = w;
    out.height = h;
    try {
      renderer.setPixelRatio(1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      out.getContext('2d').drawImage(renderer.domElement, 0, 0, w, h);
    } finally {
      renderer.setPixelRatio(liveDpr);
      renderer.setSize(liveW, liveH, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
    return out;
  }

  function dispose() {
    renderer.dispose();
  }

  return {
    renderer,
    scene,
    camera,
    resize,
    render,
    renderTo,
    dispose,
    setQuality,
    setScale,
    get contextLost() { return contextLost; },
    get pixelRatio() { return lastDpr; },
    get size() { return { width: lastW, height: lastH }; },
  };
}
