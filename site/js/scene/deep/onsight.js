// The heroes laid out along our line of sight (scene/deep/kinematicpn.js, photogalaxy.js): record id -> the share of the
// catalogue's framing the camera arrives at (heroes.js `stub.arrive`; tests/test_photogalaxy.mjs holds the two equal).
// Here, and not asked of scene/deep/deepsky.js, because a link flies to its object before that module has loaded.
export const ON_SIGHT = {
  'dso-butterfly-nebula': 1,
  'dso-saturn-nebula': 1,
  'dso-eskimo-nebula': 1,
  'dso-thors-helmet': 1,
  'dso-ic-443': 1.2,
  'dso-tycho-remnant': 1.2,
  'dso-sn-1006': 1.2,
  'dso-boomerang-nebula': 1,
  'dso-bubble-nebula': 0.28,
  'dso-cartwheel-galaxy': 1.35,
  'dso-hoags-object': 1.35,
  'dso-needle-galaxy': 0.8,
  'exotic-cl-bullet-cluster': 1,
  'dso-m82': 0.75,
  'exotic-cl-el-gordo': 1,
  'dso-radcliffe-wave': 0.95,
};
/** Radians off that line on arrival: next to none for these, the few degrees of everything else; the Radcliffe Wave, which is no
 * photograph, is met from beyond it and above, broadside, with the Sun behind. Pure. */
export const arriveOff = (id) => (id === 'dso-radcliffe-wave' ? 2.5 : Object.hasOwn(ON_SIGHT, id) ? 0.002 : 0.1);
