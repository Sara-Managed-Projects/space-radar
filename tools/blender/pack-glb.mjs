// pack-glb.mjs -- the second half of the Blender pipeline: an uncompressed .glb from Blender -> the .glb that ships.
// Welds, drops what the site never reads (UV sets, tangents), quantises and meshopt-compresses (level high, 8-bit normals),
// the same step as tools/stage-builder/write-glb.mjs gives every other model.
//   cd <dir with @gltf-transform/{core,extensions,functions} and meshoptimizer in node_modules> && node <repo>/tools/blender/pack-glb.mjs in.glb out.glb
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { statSync } from 'node:fs';

const require = createRequire(join(process.cwd(), 'package.json'));
const load = (name) => import(require.resolve(name));
const { NodeIO } = await load('@gltf-transform/core');
const { ALL_EXTENSIONS } = await load('@gltf-transform/extensions');
const { meshopt, weld, prune, dedup } = await load('@gltf-transform/functions');
const { MeshoptEncoder, MeshoptDecoder } = await load('meshoptimizer');
await MeshoptEncoder.ready; await MeshoptDecoder.ready;

const ARGS = process.argv.slice(2);
const KEEP_UV = ARGS.includes('--keep-uv'); // A1: a file with baked maps (scripts/gen_smallbody_shapes.py --plain) keeps TEXCOORD_0
const [IN, OUT] = ARGS.filter((a) => !a.startsWith('--'));
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(IN);
for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) {
  for (const sem of prim.listSemantics()) if ((KEEP_UV ? /^TEXCOORD_[1-9]|^TANGENT$/ : /^TEXCOORD_|^TANGENT$/).test(sem)) prim.setAttribute(sem, null);
}
await doc.transform(weld(), dedup(), prune(), meshopt({ encoder: MeshoptEncoder, level: 'high', quantizeNormal: 8 }));
await io.write(OUT, doc);
console.log(`pack-glb: ${statSync(IN).size} -> ${statSync(OUT).size} bytes`);
