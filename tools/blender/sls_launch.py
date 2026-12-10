"""sls_launch.py -- the SLS launch-layer model: sls-block1 + the Orion upper stack (composed by tools/blender/compose-sls.mjs), cleaned, scaled
to the row's measured height and decimated for the launch layer.

    tools/blender/run.sh tools/blender/sls_launch.py stack.glb out.glb target_tris [height_m=98] [srb_m=53.9]

  * drops the stray geometry on the left booster (a piece 14 m off the vehicle's axis, from the source scene: an umbilical or tower arm);
  * scales to the vehicle's measured height (registry/rockets.yaml height_m), uniform;
  * stretches the two solid boosters, along the vehicle's axis and about their base, to the published length (53.9 m; NASA's file is 3.5 % short
    of it once the whole is at 98 m, while its core stage is within 0.2 % of the published 64.6 m);
  * decimates every part by the same ratio but keeps small parts whole (a part under 1 500 triangles is not touched).
Output: an uncompressed .glb, +Y up, base at y = 0; tools/blender/pack-glb.mjs compresses it.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector
import sr_blender as sr

a = sr.argv_after_dashes()
src, out, target = a[0], a[1], int(a[2])
height = float(a[3]) if len(a) > 3 else 98.0
srb_m = float(a[4]) if len(a) > 4 else 53.9
sr.reset()
objs = sr.import_model(src)

# 1. the stray: a part whose depth (Blender y = glTF -z) reaches past 6 m off the axis while no vehicle part is wider than 6 m
for o in objs:
    bm = bmesh.new(); bm.from_mesh(o.data)
    far = [v for v in bm.verts if abs((o.matrix_world @ v.co).y) > 6.0]
    if far:
        n0 = len(bm.faces)
        # take the whole connected piece with it, not just the far vertices
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if any(abs((o.matrix_world @ v.co).y) > 3.4 for v in f.verts)], context='FACES')
        loose = [v for v in bm.verts if not v.link_faces]
        bmesh.ops.delete(bm, geom=loose, context='VERTS')
        print('STRAY', o.name, 'faces', n0, '->', len(bm.faces))
        bm.to_mesh(o.data)
    bm.free()

# 2. scale to the measured height, base on y = 0 (Blender z = up)
allc = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
zmin = min(c.z for c in allc); zmax = max(c.z for c in allc)
k = height / (zmax - zmin)
for o in objs:
    o.scale = o.scale * k
    o.location = o.location * k
bpy.context.view_layer.update()
allc = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
dz = -min(c.z for c in allc)
for o in objs:
    o.location.z += dz
bpy.context.view_layer.update()

# 2b. the boosters: the two parts standing off the axis (|x| centre beyond 5 m), stretched along Z (up) about their lowest point
for o in objs:
    cs = [o.matrix_world @ v.co for v in o.data.vertices]   # the vertices, not bound_box: that is stale after the stray was cut out
    cx = sum(c.x for c in cs) / len(cs)   # the mean, not the box centre: a left-over spur on the left booster crosses the axis
    if abs(cx) > 3.0 and (max(c.z for c in cs) - min(c.z for c in cs)) < 0.7 * height:
        z0 = min(c.z for c in cs); length = max(c.z for c in cs) - z0
        f = srb_m / length
        for v in o.data.vertices:
            w = o.matrix_world @ v.co
            w.z = z0 + (w.z - z0) * f
            v.co = o.matrix_world.inverted() @ w
        o.data.update()
        print('SRB', o.name, 'mean x %.1f' % cx, 'length %.2f -> %.2f m' % (length, srb_m))
bpy.context.view_layer.update()

# 3. decimate, small parts whole
tris = {o.name: sr.tri_count(o) for o in objs}
total = sum(tris.values())
big = sum(t for t in tris.values() if t >= 1500)
small = total - big
ratio = max(0.02, (target - small) / big)
for o in objs:
    bpy.context.view_layer.objects.active = o
    if tris[o.name] >= 1500:
        sr.decimate(o, int(tris[o.name] * ratio))
    sr.shade(o, 40.0)
final = sum(sr.tri_count(o) for o in objs)
size = sr.export_glb(out, objs)
print('SLS', total, '->', final, 'triangles, ratio %.3f' % ratio, size, 'bytes')
