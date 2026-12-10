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


def prism(mat, x0, x1, poly):
    """A prism along X from x0 to x1 whose section is `poly`, a list of (y, z) in the app's axes."""
    b = bm_for(mat)
    ring0 = [b.verts.new(P(x0, y, z)) for y, z in poly]
    ring1 = [b.verts.new(P(x1, y, z)) for y, z in poly]
    n = len(poly)
    for k in range(n):
        b.faces.new((ring0[k], ring0[(k + 1) % n], ring1[(k + 1) % n], ring1[k]))
    b.faces.new(ring0[::-1])
    b.faces.new(ring1)
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])


import math  # noqa: E402

# --- the bus: a gold-foil trapezoidal prism (the wedge the ten nest in on a Falcon 9). Section in (Y, Z): the wide Earth face
# (+Z, 3.1 m) carries the antenna; the narrow back face (-Z, 1.9 m); 2.4 m long along X; 1.5 m deep.
SEC = [(-1.55, 0.75), (1.55, 0.75), (0.95, -0.75), (-0.95, -0.75)]
prism('foil-gold', -1.2, 1.2, SEC)
for sx in (-1, 1):  # silver battens along the four long edges, a black thermal strip on each end face
    for (y, z) in SEC:
        box('foil-silver', sx * 1.2, y, z, 0.03, 0.03, 0.03)
for (y0, z0), (y1, z1) in zip(SEC, SEC[1:] + SEC[:1]):
    ln = math.hypot(y1 - y0, z1 - z0)
    box('foil-silver', 0, (y0 + y1) / 2, (z0 + z1) / 2, 2.4, 0.03, 0.03)
box('foil-black', 0, 0, -0.76, 1.6, 1.2, 0.012)  # the back face's radiator window
# --- main mission antenna: a silver plate and 12 x 17 copper phased-array tiles on the Earth face (+Z), nearly the whole length
box('foil-silver', 0, 0, 0.78, 2.2, 2.95, 0.05)
nx, ny = 12, 17
for i in range(nx):
    for j in range(ny):
        box('copper-pcb', -1.0 + (i + 0.5) * 2.0 / nx, -1.4 + (j + 0.5) * 2.8 / ny, 0.81, 2.0 / nx * 0.88, 2.8 / ny * 0.88, 0.02)
# --- the gimballed Ka-band feeder dishes: two small dishes on short booms at the +X corners of the Earth face
for y in (-1.15, 1.15):
    cyl('foil-silver', 2, (1.05, y, 0.78), 0.03, 0.22, 8)
    cyl('foil-silver', 2, (1.05, y, 0.99), 0.012, 0.05, 6)
    cyl('radiator', 2, (1.05, y, 1.02), 0.03, 0.1, 14, r2=0.24)
# --- the Ka crosslink antennas: horn pairs at the fore (+Y) and aft (-Y) ends, on the sloped faces
for sy in (-1, 1):
    for x in (-0.55, 0.55):
        cyl('white-paint', 1, (x, sy * 1.2, 0.18), 0.05, sy * 0.13, 10)
        cyl('radiator', 1, (x, sy * 1.33, 0.18), 0.05, sy * 0.16, 14, r2=0.15)
# --- the cluster of white horn antennas on the -X end face (3 x 4)
for i in range(3):
    for j in range(4):
        cyl('white-paint', 0, (-1.2, -0.7 + i * 0.7, -0.45 + j * 0.3), 0.11, -0.14, 12)
# --- two wings: a short yoke near the +Y end of each side, then two large panels out, cells on the +Z side
WY = 0.55  # the wing's centre line along the bus (near the +Y end)
for s in (-1, 1):
    box('body', s * 1.27, WY, -0.1, 0.14, 0.34, 0.16)
    box('foil-silver', s * 1.45, WY, -0.1, 0.3, 0.07, 0.07)
    for k, (x0, x1) in enumerate(((1.52, 3.09), (3.11, 4.70))):
        cx, sx = s * (x0 + x1) / 2, x1 - x0
        box('foil-silver', cx, WY, -0.1, sx, 2.9, 0.03)
        cols, rows = 10, 16
        for i in range(cols):
            for j in range(rows):
                quad_z('solar-cell', cx - sx / 2 + (i + 0.5) * sx / cols, WY - 1.4 + (j + 0.5) * 2.8 / rows, -0.1 + 0.0215, sx / cols * 0.9, 2.8 / rows * 0.9)
        box('foil-silver', cx, WY, -0.125, 0.05, 2.9, 0.02)  # the spine behind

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
