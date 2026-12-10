"""comet_nuclei.py -- six plausible comet nuclei in one GLB (C2 of the comet work). Run through tools/blender/run.sh:

    tools/blender/run.sh tools/blender/comet_nuclei.py out/comet-nuclei.glb [tris_each=10000]

Real nuclei are coal-black (albedo about 4 %), lumpy, often two lobes joined at a neck (67P, 103P/Hartley 2), pitted, with smooth dusty
plains and rough terraces. The six are ILLUSTRATIVE shapes (ours, from the published kinds of shape; named in the registry as such):
  0 bilobate        two lobes and a neck, like 67P
  1 peanut          a small, very elongated bilobate, like 103P/Hartley 2
  2 elongated       a long potato, like 1P/Halley (15 x 8 x 8 km)
  3 oblate          a flattened lump with pits, like 9P/Tempel 1
  4 lumpy-a, 5 lumpy-b   plain irregular rocks
Each is normalised to a longest side of 1.0 (the site scales it per comet), a vertex colour carries a cheap ambient-occlusion
(cavities darker) and a slow albedo variation, one material `regolith-dark`. No textures: nothing to download but the geometry.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
import bmesh
from mathutils import Vector, noise
import sr_blender as sr

# name: (axes x,y,z, neck depth 0..1, neck width, pits, roughness)
SHAPES = [
    ('bilobate', (1.0, 0.55, 0.5), 0.55, 0.22, 9, 0.10),
    ('peanut', (1.0, 0.38, 0.36), 0.62, 0.18, 4, 0.07),
    ('elongated', (1.0, 0.53, 0.50), 0.0, 0.3, 6, 0.09),
    ('oblate', (1.0, 0.92, 0.62), 0.0, 0.3, 14, 0.07),
    ('lumpy-a', (1.0, 0.80, 0.68), 0.12, 0.3, 8, 0.12),
    ('lumpy-b', (1.0, 0.70, 0.58), 0.0, 0.3, 5, 0.14),
]


def build(i, name, axes, neck, neck_w, pits, rough, tris):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=0.5)
    o = bpy.context.active_object
    o.name = 'nucleus-%d-%s' % (i, name)
    bm = bmesh.new()
    bm.from_mesh(o.data)
    ox = Vector((i * 17.3, i * 5.1, i * 9.7))
    rnd = noise.seed_set(100 + i)
    centres = []
    for k in range(pits):  # pit centres on the unit sphere
        v = Vector((noise.random() * 2 - 1, noise.random() * 2 - 1, noise.random() * 2 - 1))
        if v.length > 0.05:
            centres.append((v.normalized(), 0.12 + 0.15 * noise.random(), 0.03 + 0.05 * noise.random()))
    for v in bm.verts:
        n = v.co.normalized()
        r = 0.5
        # large lumps, then small ones: fractal noise, stronger on the rough shapes
        r *= 1.0 + rough * noise.fractal(n * 1.6 + ox, 1.0, 2.0, 4) * 2.2
        r *= 1.0 + 0.35 * rough * noise.fractal(n * 7.0 + ox, 1.0, 2.0, 3)
        # the neck: the radius pinched near the middle along x (a bilobate is two bodies that touched)
        if neck > 0:
            r *= 1.0 - neck * math.exp(-(n.x / neck_w) ** 2 * 0.5) * (1.0 - 0.0 * n.x)
        for c, rad, depth in centres:  # a pit: a smooth dent
            d = (n - c).length
            if d < rad:
                t = 1.0 - d / rad
                r *= 1.0 - depth * t * t * (3 - 2 * t)
        p = n * r
        v.co = Vector((p.x * axes[0] * 2, p.y * axes[1] * 2, p.z * axes[2] * 2))
    bm.to_mesh(o.data)
    bm.free()
    sr.decimate(o, tris)
    sr.normalise(o, 1.0)
    bpy.context.view_layer.objects.active = o
    sr.shade(o, 50.0)
    sr.assign(o, 'regolith-dark')
    # vertex colour: cavity darkening (a vertex below the mean of its neighbours is in a hollow) x slow albedo variation
    me = o.data
    bm = bmesh.new()
    bm.from_mesh(me)
    bm.verts.ensure_lookup_table()
    cols = {}
    for v in bm.verts:
        nb = [e.other_vert(v).co for e in v.link_edges]
        mean = sum(nb, Vector()) / max(1, len(nb))
        hollow = max(0.0, min(1.0, ((mean - v.co).dot(v.normal)) / 0.012 + 0.0))  # >0 where the surface curves in
        ao = 1.0 - 0.55 * hollow
        alb = 0.85 + 0.3 * noise.fractal(v.co * 5.0 + ox, 1.0, 2.0, 3)
        cols[v.index] = max(0.25, min(1.0, ao * alb))
    bm.free()
    layer = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for v in me.vertices:
        c = cols.get(v.index, 1.0)
        layer.data[v.index].color = (c, c * 0.97, c * 0.94, 1.0)
    return o


def main():
    a = sr.argv_after_dashes()
    out = a[0]
    tris = int(a[1]) if len(a) > 1 else 10000
    sr.reset()
    objs = [build(i, *s, tris) for i, s in enumerate(SHAPES)]
    for i, o in enumerate(objs):  # laid out in a row so a sheet can show them all; the site takes them by name
        o.location = (i * 1.4, 0, 0)
    size = sr.export_glb(out, objs)
    print('NUCLEI', [(o.name, sr.tri_count(o)) for o in objs], size, 'bytes')


main()
