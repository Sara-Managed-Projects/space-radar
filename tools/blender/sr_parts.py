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


def dish(mat, c, axis_dir, radius, depth, n_theta=28, n_r=5, thickness=0.012):
    """A shallow paraboloid (vertex `depth` behind the rim plane) opening along `axis_dir` (a vector in app axes), rim centre c; two skins `thickness` apart so it shows from both sides.
    Returns (u, w, ax): the two in-plane unit vectors and the unit axis, for placing ribs."""
    b = _bm(mat)
    ax = [float(v) for v in axis_dir]
    n = math.sqrt(sum(v * v for v in ax))
    ax = [v / n for v in ax]
    ref = (0.0, 1.0, 0.0) if abs(ax[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = [ax[1] * ref[2] - ax[2] * ref[1], ax[2] * ref[0] - ax[0] * ref[2], ax[0] * ref[1] - ax[1] * ref[0]]
    un = math.sqrt(sum(v * v for v in u))
    u = [v / un for v in u]
    w = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]]
    want = P(*ax)
    for off, sign in ((0.0, 1), (-thickness, -1)):
        rings = []
        for i in range(n_r + 1):
            r = radius * i / n_r
            z = -depth + depth * (r / radius) ** 2 + off
            ring = []
            for k in range(n_theta if i else 1):
                a = 2 * math.pi * k / n_theta
                x, y = r * math.cos(a), r * math.sin(a)
                ring.append(b.verts.new(P(*[c[j] + u[j] * x + w[j] * y + ax[j] * z for j in range(3)])))
            rings.append(ring)
        faces = []
        for i in range(n_r):
            for k in range(n_theta):
                k1 = (k + 1) % n_theta
                if i == 0:
                    faces.append(b.faces.new((rings[0][0], rings[1][k1], rings[1][k])))
                else:
                    faces.append(b.faces.new((rings[i][k], rings[i][k1], rings[i + 1][k1], rings[i + 1][k])))
        for f in faces:
            f.normal_update()
            d = sum(f.normal[j] * want[j] for j in range(3))
            if (d < 0) == (sign > 0):  # the front skin faces +axis, the back skin faces -axis
                f.normal_flip()
    return u, w, ax
