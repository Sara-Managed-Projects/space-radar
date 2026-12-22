// glb-to-json.mjs -- one of this project's own built files back to the json lib.py's Model.export() writes ({groups: [{role,
// colour, positions, normals, indices}]}), so that a builder can start from it (tools/lander-builder/luna24.py starts the Luna 24
// and Luna 23 landers from site/models/luna-16.glb). Every node's transform is applied; the role is the name of the node a mesh
// hangs under (body, foil, solar-panel), the colour the `own #hex` material's name.
//
//   cd <dir with @gltf-transform/core, extensions and meshoptimizer> && node glb-to-json.mjs in.glb out.json
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';

const require = createRequire(join(process.cwd(), 'package.json'));
const load = (name) => import(require.resolve(name));
const { NodeIO } = await load('@gltf-transform/core');
const { ALL_EXTENSIONS } = await load('@gltf-transform/extensions');
const { MeshoptDecoder } = await load('meshoptimizer');
await MeshoptDecoder.ready;

const [IN, OUT] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(IN);
const groups = [];
const roles = new Set(['body', 'foil', 'solar-panel', 'mirror']);
const mul = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
for (const node of doc.getRoot().listNodes()) {
  const mesh = node.getMesh();
  if (!mesh) continue;
  let role = 'body';
  for (let n = node; n; n = n.getParentNode()) if (roles.has(n.getName())) { role = n.getName(); break; }
  const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) {
    const pos = prim.getAttribute('POSITION');
    const P = [];
    for (let i = 0; i < pos.getCount(); i++) P.push(...mul(m, pos.getElement(i, [])));
    const idx = prim.getIndices();
    const I = idx ? Array.from(idx.getArray()) : [...Array(pos.getCount()).keys()];
    const name = (prim.getMaterial() && prim.getMaterial().getName()) || 'own #888888';
    groups.push({ role, colour: name.replace(/^own /, '').toUpperCase(), positions: P.map((v) => +v.toFixed(5)), indices: I });
  }
}
writeFileSync(OUT, JSON.stringify({ groups }));
console.log(`${IN}: ${groups.length} groups, ${groups.reduce((s, g) => s + g.indices.length / 3, 0)} triangles`);
