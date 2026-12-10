"""Capella Acadia SAR satellite (Capella-11 to -22), built from public references: Capella's render as shown on eoPortal (a small bus, a cluster of flat
solar panels on one side, a long boom carrying a large gold mesh reflector, a thin sensor boom) and the numbers there: mass under 197 kg, the reflector
spans about 8 m2 once unfurled. Sizes of the bus, the panels and the boom are read off the render and are ours.
    tools/blender/run.sh tools/blender/capella_acadia.py out.glb
App axes: the reflector on +X at the end of a boom, its face turned to the Earth side (+Z), the solar panels on -X, cells up (+Z)."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sr_blender as sb  # noqa: E402

sb.MATERIALS.setdefault('solar-cell', ((0.035, 0.07, 0.24), 0.25, 0.4))
sb.MATERIALS.setdefault('solar-dark', ((0.02, 0.03, 0.09), 0.3, 0.4))
sb.MATERIALS.setdefault('mesh-gold', ((0.66, 0.46, 0.10), 0.9, 0.5))
import sr_parts as sp  # noqa: E402

OUT = sb.argv_after_dashes()[0]
sb.reset()

# --- the bus: a small silver-and-gold box with white radiator faces, 0.85 x 0.55 x 0.6 m
sp.box('foil-gold', 0, 0, 0, 0.85, 0.55, 0.6)
sp.box('radiator', 0, 0.28, 0, 0.7, 0.02, 0.5)
sp.box('radiator', 0, -0.28, 0, 0.7, 0.02, 0.5)
sp.box('foil-black', 0, 0, 0.31, 0.5, 0.4, 0.02)
sp.cyl('foil-silver', 2, (0.2, 0.1, 0.3), 0.06, 0.12, 12)   # a star-tracker barrel
sp.cyl('foil-black', 2, (-0.2, -0.1, 0.3), 0.04, 0.1, 10)

# --- the reflector boom: a thin silver tube from the bus to the reflector, three struts to the rim
sp.cyl('foil-silver', 0, (0.43, 0, 0.1), 0.035, 1.9, 10)
RC = (2.75, 0.0, 0.55)  # the reflector's rim centre
RAD, DEP = 1.6, 0.55    # 3.2 m across: an aperture of about 8 m2 (eoPortal), a shallow dish
AX = (-0.55, 0.0, 0.84)  # the face turned back and up, toward the Earth side and the bus
u, w, ax = sp.dish('mesh-gold', RC, AX, RAD, DEP, n_theta=36, n_r=6)
# the rim ring and the radial ribs on the back, as thin silver bars
# a rim of 36 short bars
for k in range(36):
    a = 2 * math.pi * (k + 0.5) / 36
    x, y = RAD * math.cos(a), RAD * math.sin(a)
    pos = [RC[j] + u[j] * x + w[j] * y for j in range(3)]
    sp.box('foil-silver', pos[0], pos[1], pos[2], 0.06, 0.06, 0.06)
# radial ribs: seven boxes along each of 12 spokes
for k in range(12):
    a = 2 * math.pi * k / 12
    for i in range(1, 8):
        r = RAD * i / 8
        z = -DEP + DEP * (r / RAD) ** 2 - 0.03
        pos = [RC[j] + u[j] * r * math.cos(a) + w[j] * r * math.sin(a) + ax[j] * z for j in range(3)]
        sp.box('foil-silver', pos[0], pos[1], pos[2], 0.05, 0.05, 0.05)
# the feed on a short mast at the focus, and the hub at the vertex
focus = [RC[j] + ax[j] * 0.45 for j in range(3)]
sp.cyl('foil-black', 2, (focus[0] - 0.05, focus[1] - 0.05, focus[2] - 0.05), 0.07, 0.12, 10)
hub = [RC[j] - ax[j] * DEP for j in range(3)]
sp.box('foil-silver', hub[0], hub[1], hub[2], 0.25, 0.25, 0.25)
# three struts from the boom end to the rim
for k in range(3):
    sp.cyl('foil-silver', 0, (2.2, (k - 1) * 0.12, 0.1 + (k - 1) * 0.05), 0.012, 0.55, 6)

# --- a second thin boom hanging off the bus toward -Y with a small sensor at its end (the lower boom in the render)
sp.cyl('foil-silver', 1, (-0.3, -0.28, -0.1), 0.02, -1.5, 8)
sp.box('foil-black', -0.3, -1.85, -0.1, 0.12, 0.12, 0.12)

# --- the solar cluster: six flat panels (2 x 3) on a short boom on the -X side, cells up
sp.cyl('foil-silver', 0, (-0.43, 0, 0.0), 0.03, -0.45, 8)
for i in range(3):
    for j in range(2):
        cx = -0.95 - i * 0.62
        cy = (j - 0.5) * 0.56
        sp.box('solar-dark', cx, cy, 0.0, 0.58, 0.54, 0.025)
        for a in range(4):
            for c in range(3):
                sp.quad_z('solar-cell', cx - 0.21 + a * 0.14, cy - 0.18 + c * 0.18, 0.0145, 0.12, 0.16)

ob = sp.finish('capella-acadia')
print('CAPELLA triangles', sb.tri_count(ob), 'dims', tuple(round(d, 2) for d in ob.dimensions))
print('size', sb.export_glb(OUT, [ob]))
