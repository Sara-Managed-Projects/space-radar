"""NASA Starling (four 6U CubeSats, Ames/Blue Canyon-style bus), built from NASA's public-domain illustrations of the spacecraft
(Commons ACD23-0077-003 and -004) and the 6U standard (100 x 226.3 x 366 mm): a bare aluminium body with side plates, a gold-and-black
instrument window and a small camera on the top end, and two deployed wings of two panels each out of that end.
    tools/blender/run.sh tools/blender/starling.py out.glb
Built in the app's axes for a cubesat (long axis Z; wings out of the +/-X sides at the +Z end), then turned Z-up for the +Y-up export."""
import math
import os
import sys
import bmesh
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sr_blender as sb  # noqa: E402

sb.MATERIALS.setdefault('solar-cell', ((0.035, 0.07, 0.24), 0.25, 0.4))
sb.MATERIALS.setdefault('aluminium', ((0.80, 0.81, 0.83), 0.3, 0.5))
OUT = sb.argv_after_dashes()[0]
sb.reset()
parts = {}


def bm_for(mat):
    return parts.setdefault(mat, bmesh.new())


def P(x, y, z):  # app (X, Y, Z) -> Blender (X, -Z, Y); the +Y-up export gives (X, Y, Z) back
    return (x, -z, y)


def box(mat, cx, cy, cz, sx, sy, sz):
    b = bm_for(mat)
    v = [b.verts.new(P(cx + dx * sx / 2, cy + dy * sy / 2, cz + dz * sz / 2)) for dx in (-1, 1) for dy in (-1, 1) for dz in (-1, 1)]
    for idx in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)):
        b.faces.new([v[i] for i in idx])
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])


def quad_z(mat, cx, cy, z, sx, sy):
    b = bm_for(mat)
    b.faces.new([b.verts.new(P(cx + a * sx / 2, cy + c * sy / 2, z)) for a, c in ((-1, -1), (1, -1), (1, 1), (-1, 1))])


def cyl(mat, c, r, h, n=14):
    """A cylinder along +Z of the app."""
    b = bm_for(mat)
    rings = [[b.verts.new(P(c[0] + r * math.cos(2 * math.pi * k / n), c[1] + r * math.sin(2 * math.pi * k / n), c[2] + e)) for k in range(n)] for e in (0, h)]
    for k in range(n):
        b.faces.new((rings[0][k], rings[0][(k + 1) % n], rings[1][(k + 1) % n], rings[1][k]))
    for ring in rings:
        b.faces.new(ring)
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])


W, D, L = 0.100, 0.2263, 0.366  # 6U: X, Y, Z
top = L / 2
# --- body: aluminium frame with a darker side plate on +Y and -Y, a gold window and black camera on the top end face
box('aluminium', 0, 0, 0, W, D, L)
for s in (-1, 1):
    box('body', 0, s * (D / 2 + 0.001), -0.06, 0.092, 0.003, 0.2)
    box('body', s * (W / 2 + 0.001), 0, 0.02, 0.003, 0.2, 0.26)
box('foil-gold', 0.0, 0.0, top + 0.002, 0.06, 0.07, 0.004)
box('foil-black', 0.0, 0.07, top + 0.006, 0.05, 0.06, 0.012)
cyl('foil-black', (0.0, -0.07, top + 0.0), 0.022, 0.018, 16)
for s in (-1, 1):  # rail ends
    for t in (-1, 1):
        box('foil-silver', s * W / 2, t * D / 2, 0, 0.008, 0.008, L)
# --- two wings of two panels out of the top end, plane X-Y, cells up (+Z), the back dark with white squares
PL, PW, T = 0.34, D, 0.008
for s in (-1, 1):
    x = W / 2
    for k in range(2):
        cx = s * (x + 0.012 + PL / 2)
        box('foil-black', cx, 0, top + 0.01, PL, PW, T)
        box('foil-silver', cx, 0, top + 0.01, PL + 0.002, 0.006, T + 0.002)  # the frame's mid rib
        cols, rows = 8, 5
        for i in range(cols):
            for j in range(rows):
                quad_z('solar-cell', cx - PL / 2 + (i + 0.5) * PL / cols, -PW / 2 + (j + 0.5) * PW / rows, top + 0.01 + T / 2 + 0.003, PL / cols * 0.9, PW / rows * 0.88)
        for i in range(6):
            box('white-paint', cx - PL / 2 + (i + 0.5) * PL / 6, 0, top + 0.01 - T / 2 - 0.0015, 0.02, 0.03, 0.003)
        x += PL + 0.02
    box('foil-silver', s * (W / 2 + 0.006), 0, top + 0.004, 0.012, PW * 0.6, 0.016)  # the hinge block

objs = []
for mat, b in parts.items():
    me = bpy.data.meshes.new(mat)
    b.to_mesh(me)
    b.free()
    ob = bpy.data.objects.new(mat, me)
    bpy.context.scene.collection.objects.link(ob)
    sb.assign(ob, mat)
    objs.append(ob)
ob = sb.join(objs, 'starling')
sb.weld(ob)
sb.shade(ob, 30)
print('STARLING triangles', sb.tri_count(ob), 'dims', tuple(round(d, 3) for d in ob.dimensions))
print('size', sb.export_glb(OUT, [ob]))
