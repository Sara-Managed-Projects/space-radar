"""Small part builders shared by the satellite scripts (iridium_next.py and starling.py carry their own older copies).
Everything is placed in the APP's axes (X, Y, Z in metres); P() turns them into Blender's Z-up so the +Y-up glTF export gives the same axes back.
    import sr_parts as sp;  sp.box('foil-gold', cx, cy, cz, sx, sy, sz);  ...;  ob = sp.finish('name')
"""
import math

import bmesh
import bpy

import sr_blender as sb

parts = {}


def P(x, y, z):
    return (x, -z, y)


def _bm(mat):
    return parts.setdefault(mat, bmesh.new())


def box(mat, cx, cy, cz, sx, sy, sz):
    b = _bm(mat)
    v = [b.verts.new(P(cx + dx * sx / 2, cy + dy * sy / 2, cz + dz * sz / 2)) for dx in (-1, 1) for dy in (-1, 1) for dz in (-1, 1)]
    for idx in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)):
        b.faces.new([v[i] for i in idx])
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])


def quad_z(mat, cx, cy, z, sx, sy):
    """One flat quad facing +Z of the app (cells, tiles)."""
    b = _bm(mat)
    b.faces.new([b.verts.new(P(cx + a * sx / 2, cy + c * sy / 2, z)) for a, c in ((-1, -1), (1, -1), (1, 1), (-1, 1))])


def cyl(mat, axis, c, r, h, n=12, r2=None):
    """A cylinder or cone frustum along `axis` (0, 1, 2 = X, Y, Z) from c, height h (negative goes the other way); r2 is the far radius."""
    b = _bm(mat)
    r2 = r if r2 is None else r2
    o = [(1, 2), (2, 0), (0, 1)][axis]
    rings = []
    for end, rad in ((0, r), (h, r2)):
        ring = []
        for k in range(n):
            a = 2 * math.pi * k / n
            p = [c[0], c[1], c[2]]
            p[axis] += end
            p[o[0]] += rad * math.cos(a)
            p[o[1]] += rad * math.sin(a)
            ring.append(b.verts.new(P(*p)))
        rings.append(ring)
    for k in range(n):
        b.faces.new((rings[0][k], rings[0][(k + 1) % n], rings[1][(k + 1) % n], rings[1][k]))
    for ring in rings:
        b.faces.new(ring)
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])


def prism(mat, x0, x1, poly):
    """A prism along X from x0 to x1 whose section is `poly`, a list of (y, z)."""
    b = _bm(mat)
    r0 = [b.verts.new(P(x0, y, z)) for y, z in poly]
    r1 = [b.verts.new(P(x1, y, z)) for y, z in poly]
    n = len(poly)
    for k in range(n):
        b.faces.new((r0[k], r0[(k + 1) % n], r1[(k + 1) % n], r1[k]))
    b.faces.new(r0[::-1])
    b.faces.new(r1)
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])


def finish(name, shade_deg=30):
    """Turn every material's bmesh into an object, join, weld, shade; returns the object."""
    objs = []
    for mat, b in parts.items():
        me = bpy.data.meshes.new(mat)
        b.to_mesh(me)
        b.free()
        ob = bpy.data.objects.new(mat, me)
        bpy.context.scene.collection.objects.link(ob)
        sb.assign(ob, mat)
        objs.append(ob)
    parts.clear()
    ob = sb.join(objs, name)
    sb.weld(ob)
    sb.shade(ob, shade_deg)
    return ob
