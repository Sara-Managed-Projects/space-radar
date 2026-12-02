// scene/deep/heroes.js -- THE HERO LIST (internal spec 0075, design section 2 and the 2026-10-14
// amendment of section 11). Read by scene/deep/deepsky.js; nothing here is fetched until a hero is near.
//
// ONE LINE PER HERO, AND STAGE A WROTE EVERY LINE. The stages that build the heroes run in parallel, so
// none of them edits this file: each fills its own registry file (registry/deepsky-heroes/<id>.yaml,
// mirrored to site/js/data/hero-<id>.js) and its own module (the `build` below), and sets `shipped:
// true` there when its review is signed. A stage that needs a line here that is not one of these has
// strayed outside its files; a new hero after these four is a new line at the end, in its own PR.
//
//   id       the registry file's name
//   record   the deep-sky record it draws
//   stage    the spec 0075 stage that owns the profile and the module
//   profile  its authored profile (generated; tiny: read when the coordinator starts)
//   build    its module: createHero(THREE, env) (scene/deep/helix.js says what a hero answers)
export const HEROES = [
  { id: 'helix', record: 'dso-helix-nebula', stage: 'b', profile: () => import('../../data/hero-helix.js'), build: () => import('./helix.js') },
  { id: 'lmc', record: 'dso-lmc', stage: 'c', profile: () => import('../../data/hero-lmc.js'), build: () => import('./lmc.js') },
  { id: 'm31', record: 'dso-m31', stage: 'd', profile: () => import('../../data/hero-m31.js'), build: () => import('./spiral.js') },
  { id: 'm33', record: 'dso-m33', stage: 'd', profile: () => import('../../data/hero-m33.js'), build: () => import('./spiral.js') },
  { id: 'orion', record: 'dso-m42', stage: 'W1-a', profile: () => import('../../data/hero-orion.js'), build: () => import('./orion.js') },
  { id: 'm57', record: 'dso-m57', stage: 'W3-b', profile: () => import('../../data/hero-m57.js'), build: () => import('./ring.js') },
  // 0076 W3-c (its profiles)
  // READ LAZILY (the lead, 2026-10-17: the first minute's bytes). These six lines carry a STUB profile, what the
  // coordinator reads at once (shipped, drawn, children); the full profile (data/hero-<id>.js) is imported with the
  // module, by `build`, when the record is near enough to fetch. `stub.shipped` must equal the registry's `shipped:`
  // (tests/test_remnant.mjs and tests/test_dustsheet.mjs hold it); a hero may set it false for good on a device below
  // its profile's `min_tier` (scene/deep/dustsheet.js), and the coordinator then draws the object as main does.
  { id: 'crab', record: 'dso-m1', stage: 'W3-c', stub: { shipped: true, drawn: ['model'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { const stub = this.stub; return Promise.all([import('./crab.js'), import('../../data/hero-crab.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO, stub }) })); } },
  { id: 'veil', record: 'dso-veil-nebula', stage: 'W3-c', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { const stub = this.stub; return Promise.all([import('./remnant.js'), import('../../data/hero-veil.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO, stub }) })); } },
  { id: 'horsehead', record: 'dso-horsehead-nebula', stage: 'W3-c', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { const stub = this.stub; return Promise.all([import('./dustsheet.js'), import('../../data/hero-horsehead.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO, stub }) })); } },
  { id: 'coalsack', record: 'dso-coalsack', stage: 'W3-c', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { const stub = this.stub; return Promise.all([import('./dustsheet.js'), import('../../data/hero-coalsack.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO, stub }) })); } },
  { id: 'm78', record: 'dso-m78', stage: 'W3-c', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { const stub = this.stub; return Promise.all([import('./dustsheet.js'), import('../../data/hero-m78.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO, stub }) })); } },
  { id: 'iris', record: 'dso-iris-nebula', stage: 'W3-c', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { const stub = this.stub; return Promise.all([import('./dustsheet.js'), import('../../data/hero-iris.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO, stub }) })); } },
  // 0077 W2-e: begin
  // The Carina Nebula (scene/deep/carina.js, Orion's technique with its own profile) and the Small Magellanic Cloud
  // (scene/deep/smc.js), read lazily as W3-c's lines are: the stub is what the coordinator reads at once.
  { id: 'carina', record: 'dso-carina-nebula', stage: 'W2-e', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./carina.js'), import('../../data/hero-carina.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // The SMC ships with its light as patches (0077 W3-f, internal #783: within main's frame cost, no haze, no veil).
  { id: 'smc', record: 'dso-smc', stage: 'W2-e', stub: { shipped: true, drawn: ['model'], children: [] }, /* 0077 W3-f: shipped */ profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./smc.js'), import('../../data/hero-smc.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // 0077 W2-e: end
  // 0077 W3-f: begin
  // Spirals from their own numbers (internal #873) and interacting galaxies (internal #875), all drawn by scene/deep/spiral.js's
  // generator from their profiles (registry/deepsky-heroes/<id>.yaml), read lazily as W3-c's lines are.
  { id: 'm51', record: 'dso-m51', stage: 'W3-f', stub: { shipped: true, drawn: ['model'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./spiral.js'), import('../../data/hero-m51.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'm81', record: 'dso-m81', stage: 'W3-f', stub: { shipped: true, drawn: ['model'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./spiral.js'), import('../../data/hero-m81.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'm101', record: 'dso-m101', stage: 'W3-f', stub: { shipped: true, drawn: ['model'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./spiral.js'), import('../../data/hero-m101.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'm104', record: 'dso-m104', stage: 'W3-f', stub: { shipped: true, drawn: ['model'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./spiral.js'), import('../../data/hero-m104.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'antennae', record: 'dso-antennae-galaxies', stage: 'W3-f', stub: { shipped: true, drawn: ['model'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./spiral.js'), import('../../data/hero-antennae.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // 0077 W3-f: end
  // 0078 r14-neb-a: begin
  // Emission nebulae as walls of glowing gas, dust in front and stars among them (release 1.4.0: no photographs, realistic 3D):
  // one builder, scene/deep/emission.js, for every profile (registry/deepsky-heroes/<id>.yaml), read lazily as W3-c's lines are.
  { id: 'm8', record: 'dso-m8', stage: 'r14-neb-a', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./emission.js'), import('../../data/hero-m8.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'm20', record: 'dso-m20', stage: 'r14-neb-a', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./emission.js'), import('../../data/hero-m20.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'm16', record: 'dso-m16', stage: 'r14-neb-a', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./emission.js'), import('../../data/hero-m16.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'm17', record: 'dso-m17', stage: 'r14-neb-a', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./emission.js'), import('../../data/hero-m17.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'rosette', record: 'dso-rosette-nebula', stage: 'r14-neb-a', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./emission.js'), import('../../data/hero-rosette.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'california', record: 'dso-california-nebula', stage: 'r14-neb-a', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./emission.js'), import('../../data/hero-california.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'north-america', record: 'dso-north-america-nebula', stage: 'r14-neb-a', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./emission.js'), import('../../data/hero-north-america.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'cats-paw', record: 'dso-cats-paw-nebula', stage: 'r14-neb-a', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./emission.js'), import('../../data/hero-cats-paw.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // 0078 r14-neb-a: end
  // 0078 r14-neb-b: begin
  // `stub.arrive` (lead review of #1298): the arrival's distance as a share of the catalogue's framing (main.js arrivalDistance),
  // where the drawn body is not the catalogue's size: M27 with its outer arcs is twice its 6.7', Centaurus A's bright glow
  // half its 25.7'; both then sit at about 45 % of the view's height.
  // `stub.extent`: how much wider the hero draws its object than the catalogue's size (M27 with its arcs, 14.7' of 6.7'), so its
  // level of detail follows what is drawn (scene/deep/deepsky.js).
  // No photographs in the scene (the maintainer, 2026-10-26): the objects that were only a photograph get a 3D hero, read lazily as
  // W3-c's lines are. M27 and the Southern Ring on ring.js (M57's technique, each with its own profile), the Pleiades'
  // nebulosity on reflection.js (dust in front of the cluster lit by its stars; the stars themselves are stars3d.js's).
  { id: 'm27', record: 'dso-m27', stage: 'r14-neb-b', stub: { shipped: true, drawn: ['reconstruction'], children: [], arrive: 2.5, extent: 2.2 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./ring.js'), import('../../data/hero-m27.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'southern-ring', record: 'dso-southern-ring-nebula', stage: 'r14-neb-b', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./ring.js'), import('../../data/hero-southern-ring.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'm45', record: 'dso-m45', stage: 'r14-neb-b', stub: { shipped: true, drawn: ['reconstruction'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./reflection.js'), import('../../data/hero-m45.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // The galaxies that were only a photograph, from their own numbers on spiral.js's generator: M83 and NGC 1300 (barred
  // spirals), Centaurus A (an elliptical crossed by its warped dust disc; its jets drawn in false colour, an illustration).
  { id: 'm83', record: 'dso-m83', stage: 'r14-neb-b', stub: { shipped: true, drawn: ['model'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./spiral.js'), import('../../data/hero-m83.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'ngc1300', record: 'dso-ngc-1300', stage: 'r14-neb-b', stub: { shipped: true, drawn: ['model'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./spiral.js'), import('../../data/hero-ngc1300.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'cena', record: 'dso-centaurus-a', stage: 'r14-neb-b', stub: { shipped: true, drawn: ['model', 'illustration'], children: [], arrive: 0.6 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./spiral.js'), import('../../data/hero-cena.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // 0078 r14-neb-b: end
  // Objects built from published 3D data (the deep-space review of 2026-11-16), read lazily as W3-c's lines are.
  // The Homunculus round Eta Carinae: ESO's mesh of Steffen et al. 2014's model, turned and sized by Smith 2006's numbers
  // (scene/deep/homunculus.js). `extent`: its level follows the mesh's long axis, which its record's size is.
  { id: 'homunculus', record: 'dso-homunculus-nebula', stage: 'ds2', stub: { shipped: true, drawn: ['reconstruction', 'illustration'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./homunculus.js'), import('../../data/hero-homunculus.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // Cassiopeia A: the Chandra X-ray Center's files of DeLaney et al. 2010's Doppler reconstruction as point sets, each part
  // growing on the clock at its measured rate (scene/deep/casa.js). `extent`: the jets reach half as far again as the
  // blast wave, whose width is the record's size.
  { id: 'casa', record: 'dso-cassiopeia-a', stage: 'ds2', stub: { shipped: true, drawn: ['reconstruction', 'model'], children: [], extent: 1.5 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./casa.js'), import('../../data/hero-casa.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // SN 1987A: the three rings at their measured size and tilt, computed from the papers' numbers (scene/deep/sn1987a.js).
  { id: 'sn1987a', record: 'dso-sn-1987a', stage: 'ds2', stub: { shipped: true, drawn: ['reconstruction', 'illustration'], children: [] }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./sn1987a.js'), import('../../data/hero-sn1987a.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // The pulsar wind nebula of the Vela pulsar (Ng & Romani's fitted tori, scene/deep/vela.js) and the Cat's Eye (Clairmont, Steffen &
  // Koning's morpho-kinematic model, scene/deep/catseye.js), both soft points in one instanced draw (scene/deep/softpoints.js).
  // `extent`: how much wider than its catalogue size each draws its object (the jets, the ansae).
  { id: 'vela', record: 'dso-vela-pulsar-wind-nebula', stage: 'ds-2026-11-17', stub: { shipped: true, drawn: ['reconstruction', 'model'], children: [], extent: 2.4 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./vela.js'), import('../../data/hero-vela.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'catseye', record: 'dso-cats-eye-nebula', stage: 'ds-2026-11-17', stub: { shipped: true, drawn: ['reconstruction', 'model'], children: [], extent: 2.2 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./catseye.js'), import('../../data/hero-catseye.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // V838 Monocerotis' light echo (internal #428): the paraboloid of the light-echo papers cutting a modelled dust, at the app clock's date
  // (scene/deep/v838.js, soft points, scene/deep/softpoints.js). `extent`: the draw reaches the 2 pc the record's size is.
  { id: 'v838', record: 'dso-v838-monocerotis', stage: 'ds-2026-11-18', stub: { shipped: true, drawn: ['reconstruction', 'model'], children: [], extent: 1.1 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./v838.js'), import('../../data/hero-v838.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // Four morpho-kinematic planetary nebulae and Wolf-Rayet bubbles from published 3D reconstructions
  // (Butterfly NGC 6302, Saturn NGC 7009, Eskimo NGC 2392, Thor's Helmet NGC 2359; scene/deep/kinematicpn.js).
  { id: 'butterfly', record: 'dso-butterfly-nebula', stage: 'ds-batch-1', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.5 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-butterfly.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'saturn-nebula', record: 'dso-saturn-nebula', stage: 'ds-batch-1', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.4 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-saturn-nebula.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'eskimo', record: 'dso-eskimo-nebula', stage: 'ds-batch-1', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.2 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-eskimo.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'thors-helmet', record: 'dso-thors-helmet', stage: 'ds-batch-1', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.2 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-thors-helmet.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // Batch A of objects read off photographs (2026-11-30): IC 443, Tycho's remnant, SN 1006, the Boomerang and the Bubble.
  { id: 'ic443', record: 'dso-ic-443', stage: 'ds-batch-a', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.2, arrive: 1.2 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-ic443.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'tycho', record: 'dso-tycho-remnant', stage: 'ds-batch-a', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.2, arrive: 1.2 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-tycho.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'sn1006', record: 'dso-sn-1006', stage: 'ds-batch-a', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.2, arrive: 1.2 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-sn1006.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'boomerang', record: 'dso-boomerang-nebula', stage: 'ds-batch-a', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.2 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-boomerang.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'bubble', record: 'dso-bubble-nebula', stage: 'ds-batch-a', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 0.4, arrive: 0.28 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./kinematicpn.js'), import('../../data/hero-bubble.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // batch b: begin (galaxies and the Bullet Cluster read off their photographs: scene/deep/photogalaxy.js; `sizeLy`: a record that is not
  // a deep-sky row, how wide it is drawn)
  { id: 'cartwheel', record: 'dso-cartwheel-galaxy', stage: 'ds-batch-b', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.1, arrive: 1.35 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./photogalaxy.js'), import('../../data/hero-cartwheel.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'hoag', record: 'dso-hoags-object', stage: 'ds-batch-b', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.1, arrive: 1.35 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./photogalaxy.js'), import('../../data/hero-hoag.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'ngc4565', record: 'dso-needle-galaxy', stage: 'ds-batch-b', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], arrive: 0.8 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./photogalaxy.js'), import('../../data/hero-ngc4565.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'bullet-cluster', record: 'exotic-cl-bullet-cluster', stage: 'ds-batch-b', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], sizeLy: 5200000 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./photogalaxy.js'), import('../../data/hero-bullet-cluster.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // batch b: end
  // batch c: begin (M82 and El Gordo read off photographs, the Radcliffe Wave from measured places)
  { id: 'm82', record: 'dso-m82', stage: 'ds-batch-c', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], extent: 1.1, arrive: 0.75 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./photogalaxy.js'), import('../../data/hero-m82.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'el-gordo', record: 'exotic-cl-el-gordo', stage: 'ds-batch-c', stub: { shipped: true, drawn: ['photograph', 'reconstruction'], children: [], sizeLy: 6500000 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./photogalaxy.js'), import('../../data/hero-el-gordo.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  { id: 'radcliffe-wave', record: 'dso-radcliffe-wave', stage: 'ds-batch-c', stub: { shipped: true, drawn: ['catalogue', 'illustration'], children: [], span: [0, 60000], arrive: 1.15 }, profile() { return Promise.resolve({ HERO: this.stub }); }, build() { return Promise.all([import('./radcliffe.js'), import('../../data/hero-radcliffe-wave.js')]).then(([m, p]) => ({ createHero: (T, env) => m.createHero(T, { ...env, profile: p.HERO }) })); } },
  // batch c: end
];

// Deep layers that are not one object: the local volume's galaxies (stage e). Built on the stages named.
export const DEEP_LAYERS = [
  { id: 'localvolume', stage: 'e', stages: ['local-group'], build: () => import('./localvolume.js') },
  // 0076 W4-b: Virgo, Coma, Fornax and Perseus as instanced impostors, and two quasars with their host cue. `ask` is what the coordinator
  // hands the layer (scene/deep/deepsky.js); `debug` is the key of `sr.deep.debug({ far: false })`, which takes it off for a probe's BEFORE shot.
  // 0079 a2: begin (every NGC and IC object, Harris, Green and the open clusters: scene/deep/catalogue.js; two files fetched on the first rung entered)
  { id: 'catalogue', stage: 'A2', stages: ['stellar', 'galaxy', 'local-group'], build: () => import('./catalogue.js') },
  // 0079 a2: end
  // internal #423: the Sun's neighbourhood as real 3D dust (the Local Bubble), seen from outside it; the stellar rung only
  { id: 'localdust', stage: 'r2-dust', stages: ['stellar'], build: () => import('./localdust.js') },
  { id: 'galclusters', stage: 'W4-b', stages: ['local-group'], build: () => import('./galclusters.js'), ask: (env, on) => ({ recordById: env.recordById, on }) },
  // 0077 W2-e: begin
  // The Magellanic Bridge and Stream (scene/deep/magellanic.js: HI4PI's hydrogen at a modelled distance, false colour) ship
  // with the SMC's hero, not before (internal #783, wave 3): MAGELLANIC below is its line, kept out of this list until then.
  // 0077 W2-e: end
  // 0077 W3-f: begin (the SMC ships, and its Bridge and Stream with it: MAGELLANIC's line, defined below, is read lazily)
  { id: 'magellanic', stage: 'W2-e', stages: ['stellar', 'galaxy', 'local-group'], build: () => import('./magellanic.js') },
  // 0077 W3-f: end
  // Stellar streams round the Milky Way (internal #420, 2026-11-17): four tracks of the galstreams library, scene/deep/streams.js.
  { id: 'streams', stage: 'ds4', stages: ['stellar', 'galaxy', 'local-group'], build: () => import('./streams.js') },
  // DESI DR1's galaxies, their footprint and their credit (forge internal #21, DS-D05; scene/deep/desi.js): built on the Local Group's
  // stage, but its tiles are fetched only from 150 million light-years out, the cosmic-web rung; it asks for the tier (how many tiles).
  { id: 'desi', stage: 'ds-d05', stages: ['local-group'], build: () => import('./desi.js'), ask: (env) => ({ quality: env.quality }) },
];

// 0077 W2-e: begin
// The Magellanic Bridge and Stream's deep-layer line, NOT in DEEP_LAYERS until the SMC's hero ships (internal #783): its
// tests build it from here.
export const MAGELLANIC = { id: 'magellanic', stage: 'W2-e', stages: ['stellar', 'galaxy', 'local-group'], build: () => import('./magellanic.js') };
// 0077 W2-e: end
// 0077 W2-d: begin (the photograph slider is offered only where a reconstruction is shipped; ui/photocompare.js, internal i#776)
/** The hero list's line for a record, or null. */
export const heroForRecord = (recordId) => HEROES.find((h) => h.record === recordId) || null;

/**
 * Is the record's reconstruction shipped? Reads its profile, which is small data and is read when the hero is
 * near anyway; false for a record with no hero, a hero that is not signed off, and a profile that will not load.
 */
export function heroShipped(recordId) {
  const h = heroForRecord(recordId);
  if (!h) return Promise.resolve(false);
  return Promise.resolve().then(() => h.profile()).then((m) => !!(m && m.HERO && m.HERO.shipped)).catch(() => false);
}
// 0077 W2-d: end
