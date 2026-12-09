// compose-sls.mjs -- sls-block1.glb + orion-esm.glb (both NASA 3D Resources, rows of registry/models.yaml) -> one UNCOMPRESSED .glb in metres, +Y up,
// base at y = 0: Orion in LAUNCH configuration (service module, crew module, launch-abort tower and three fairing panels; the four solar arrays are
// stowed inside the fairings at launch and are left out) with the ESM's base on the ICPS top. Blender then cleans and decimates it
// (tools/blender/sls_launch.py) and pack-glb.mjs compresses it.
//   cd <dir with @gltf-transform/{core,extensions,functions} and meshoptimizer> && node <repo>/tools/blender/compose-sls.mjs sls-block1.glb orion-esm.glb stack.glb
import { createRequire } from 'node:module'; import { join } from 'node:path';
const require = createRequire(join(process.cwd(), 'package.json')); const load = (n) => import(require.resolve(n));
const { NodeIO } = await load('@gltf-transform/core'); const { ALL_EXTENSIONS } = await load('@gltf-transform/extensions');
const { getBounds, dequantize, flatten, mergeDocuments, unpartition, prune } = await load('@gltf-transform/functions'); const { MeshoptDecoder } = await load('meshoptimizer'); await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [SLS, ORION, OUT] = process.argv.slice(2);
const a = await io.read(SLS), b = await io.read(ORION);
await a.transform(dequantize()); await b.transform(dequantize());
const sceneA = a.getRoot().listScenes()[0], sceneB = b.getRoot().listScenes()[0];
// Orion: arrays are stowed inside the fairings at launch (drop them); the ESM's base goes on the ICPS top
const keep = new Set(['las', 'fairing-1', 'fairing-2', 'fairing-3', 'esm', 'cm']);
const icpsTop = getBounds(sceneA.listChildren().find((n) => n.getName() === 'icps')).max[1];
const esmBottom = getBounds(sceneB.listChildren().find((n) => n.getName() === 'esm')).min[1];
const dy = icpsTop - esmBottom;
mergeDocuments(a, b);
const scenes = a.getRoot().listScenes(); const sa = scenes[0], sb = scenes[1];
const orion = a.createNode('orion').setTranslation([0, dy, 0]);
for (const n of sb.listChildren()) { sb.removeChild(n); if (keep.has(n.getName())) orion.addChild(n); }
sa.addChild(orion); sb.dispose();
await a.transform(prune(), unpartition());
for (const e of a.getRoot().listExtensionsUsed()) e.dispose();   // the uncompressed file Blender reads
await io.write(OUT, a);
console.log('written', OUT, 'height', getBounds(sa).max[1].toFixed(2));
