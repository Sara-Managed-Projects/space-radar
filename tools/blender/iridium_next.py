"""Iridium NEXT (Thales Alenia Space ELiTeBus-1000), built from public references: the operator's official render (L-band phased-array
face, gold-foil bus, two Ka dishes, a cluster of white antennas on one end, two wings of two panels) plus the published sizes:
bus 3.1 x 2.4 x 1.5 m, 9.4 m across the wings, launch mass 860 kg.
    tools/blender/run.sh tools/blender/iridium_next.py out.glb
Built in the app's axes (X wing axis, Y long axis of the bus 3.1 m, Z the Earth face with the antenna), then turned into Blender's Z-up so the +Y-up export gives the same axes in the .glb."""
import os
import sys
import bmesh
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sr_blender as sb  # noqa: E402

OUT = sb.argv_after_dashes()[0]
sb.reset()
parts = {}  # material -> bmesh


def bm_for(mat):
    if mat not in parts:
        parts[mat] = bmesh.new()
    return parts[mat]


def P(x, y, z):  # app axes -> Blender axes: app (X, Y, Z) is Blender (X, -Z, Y) so glTF (+Y up) gets (X, Y, Z) back
    return (x, -z, y)


def box(mat, cx, cy, cz, sx, sy, sz):
    b = bm_for(mat)
    v = [b.verts.new(P(cx + dx * sx / 2, cy + dy * sy / 2, cz + dz * sz / 2)) for dx in (-1, 1) for dy in (-1, 1) for dz in (-1, 1)]
    for idx in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)):
        try:
            b.faces.new([v[i] for i in idx])
        except ValueError:
            pass
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])


def quad_z(mat, cx, cy, z, sx, sy):
    b = bm_for(mat)
    v = [b.verts.new(P(cx + a * sx / 2, cy + c * sy / 2, z)) for a, c in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    b.faces.new(v)


def cyl(mat, axis, c, r, h, n=12, r2=None):
    """A cylinder or cone frustum along `axis` (0, 1, 2 = X, Y, Z of the app) from c, height h (r2 = radius at the far end)."""
    b = bm_for(mat)
    r2 = r if r2 is None else r2
    rings = []
    for end, rad in ((0, r), (h, r2)):
        ring = []
        for k in range(n):
            import math
            a = 2 * math.pi * k / n
            u, w = rad * math.cos(a), rad * math.sin(a)
            p = [c[0], c[1], c[2]]
            p[axis] += end
            o = [(1, 2), (2, 0), (0, 1)][axis]
            p[o[0]] += u
            p[o[1]] += w
            ring.append(b.verts.new(P(*p)))
        rings.append(ring)
    for k in range(n):
        b.faces.new((rings[0][k], rings[0][(k + 1) % n], rings[1][(k + 1) % n], rings[1][k]))
    for ring in rings:
        b.faces.new(ring)
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])


# --- the bus: gold foil, 2.4 (X) x 3.1 (Y) x 1.5 (Z)
box('foil-gold', 0, 0, 0, 2.4, 3.1, 1.5)
for sx in (-1, 1):  # a silver edge batten on each long edge, and a black thermal strip on each side face
    box('foil-silver', sx * 1.2, 0, 0.0, 0.03, 3.1, 0.12)
    box('foil-black', sx * 1.205, 0, -0.35, 0.02, 2.4, 0.5)
# --- main mission antenna: a silver plate and 9 x 14 copper phased-array tiles on the Earth face (+Z)
box('foil-silver', 0, 0, 0.78, 2.0, 2.9, 0.06)
nx, ny = 9, 14
for i in range(nx):
    for j in range(ny):
        box('copper-pcb', -0.9 + (i + 0.5) * 1.8 / nx, -1.4 + (j + 0.5) * 2.8 / ny, 0.815, 1.8 / nx * 0.88, 2.8 / ny * 0.88, 0.02)
# --- two Ka-band feeder dishes beside it (cones facing the Earth), two cross-link antennas on the +Y end
for y in (-1.2, 1.2):
    cyl('white-paint', 2, (1.05, y, 0.78), 0.05, 0.05, 8)
    cyl('radiator', 2, (1.05, y, 0.83), 0.04, 0.09, 12, r2=0.23)
for x in (-0.5, 0.5):
    cyl('white-paint', 1, (x, 1.55, 0.35), 0.04, 0.18, 8)
    cyl('radiator', 1, (x, 1.73, 0.35), 0.03, 0.12, 12, r2=0.17)
# --- the cluster of white horn antennas on the -Y end (3 x 4)
for i in range(3):
    for j in range(4):
        cyl('white-paint', 1, (-0.6 + i * 0.6, -1.55, -0.45 + j * 0.3), 0.11, -0.14, 12)
# --- two wings (4 panels, 9.4 m across): hinge, boom, two panels each, cells on the +Z side
for s in (-1, 1):
    box('body', s * 1.275, 0, 0, 0.15, 0.3, 0.15)
    cyl('foil-silver', 0, (s * 1.35, 0, 0) if s > 0 else (s * 1.5, 0, 0), 0.035, 0.15, 8)
    for k, (x0, x1) in enumerate(((1.52, 3.09), (3.11, 4.70))):
        cx, sx = s * (x0 + x1) / 2, x1 - x0
        box('foil-silver', cx, 0, 0, sx, 2.9, 0.03)
        cols, rows = 8, 14
        for i in range(cols):
            for j in range(rows):
                quad_z('solar-cell', cx - sx / 2 + (i + 0.5) * sx / cols, -1.4 + (j + 0.5) * 2.8 / rows, 0.0215, sx / cols * 0.9, 2.8 / rows * 0.9)
        box('foil-silver', cx, 0, -0.025, 0.05, 2.9, 0.02)  # the spine behind

objs = []
for mat, b in parts.items():
    me = bpy.data.meshes.new(mat)
    b.to_mesh(me)
    b.free()
    ob = bpy.data.objects.new(mat, me)
    bpy.context.scene.collection.objects.link(ob)
    sb.assign(ob, mat)
    objs.append(ob)
ob = sb.join(objs, 'iridium-next')
sb.weld(ob)
sb.shade(ob, 30)
print('IRIDIUM triangles', sb.tri_count(ob), 'dims', tuple(round(d, 2) for d in ob.dimensions))
print('size', sb.export_glb(OUT, [ob]))
