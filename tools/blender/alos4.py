"""ALOS-4 (DAICHI-4, JAXA), built from public references: JAXA's render as shown on eoPortal (a gold bus, the large flat gold PALSAR-3 array under it,
two dark solar paddles) and the numbers eoPortal gives: mass 2990 kg, 10 m x 20 m x 6.4 m, two deployable solar wings.
    tools/blender/run.sh tools/blender/alos4.py out.glb
App axes as for ALOS-2 (realmodels.js): the antenna's face to the Earth (+Z), its length along Y (10 m), the paddles along X (20 m tip to tip), 6.4 m tall."""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sr_blender as sb  # noqa: E402

sb.MATERIALS.setdefault('solar-dark', ((0.02, 0.03, 0.09), 0.3, 0.4))
sb.MATERIALS.setdefault('solar-cell', ((0.035, 0.07, 0.24), 0.25, 0.4))
import sr_parts as sp  # noqa: E402

OUT = sb.argv_after_dashes()[0]
sb.reset()

# --- the bus: a gold-foil box 3.0 x 3.0 x 3.6 m (z from -3.2 to +0.4), a lighter equipment box on its +Z face, white radiators on the sides
sp.box('foil-gold', 0, 0, -1.4, 3.0, 3.0, 3.6)
sp.box('foil-gold', 0, 0, 0.55, 2.2, 2.2, 0.3)
for sy in (-1, 1):
    sp.box('radiator', 0, sy * 1.51, -2.2, 1.8, 0.03, 1.3)
    sp.box('foil-silver', 0, sy * 1.5, -0.6, 3.0, 0.04, 0.05)
for sx in (-1, 1):
    sp.box('foil-black', sx * 1.51, 0, -1.4, 0.03, 2.2, 1.8)
sp.box('foil-silver', 0, 0, -3.22, 3.0, 3.0, 0.04)
# the direct-transmission dish and a horn on the +Y side
sp.cyl('foil-silver', 1, (0.6, 1.5, -0.2), 0.04, 0.35, 8)
sp.cyl('white-paint', 1, (0.6, 1.85, -0.2), 0.05, 0.06, 14, r2=0.3)
sp.cyl('white-paint', 0, (1.5, 0.6, -0.1), 0.12, 0.3, 12, r2=0.22)
# the AIS antenna: a thin black boom along +Y under the bus with a row of small elements
sp.box('foil-black', 0, 3.1, -3.0, 0.05, 3.2, 0.05)
for k in range(8):
    sp.box('foil-silver', 0, 1.9 + k * 0.35, -3.0, 0.6, 0.04, 0.04)

# --- PALSAR-3: five gold panels, 10 m (Y) x 3.0 m (X), the face to the Earth at z = +3.0, on five short masts from the bus top
PW = 3.0
for k in range(5):
    cy = -4.0 + k * 2.0
    sp.box('foil-gold', 0, cy, 3.0, PW, 1.96, 0.08)
    sp.box('foil-silver', 0, cy, 3.05, PW, 0.04, 0.03)  # the rib between panels
    for sx in (-1, 1):
        sp.box('foil-silver', sx * (PW / 2), cy, 3.0, 0.04, 1.96, 0.1)  # the frame edge
    # the radiating slots, as dark rows on the Earth face
    for j in range(6):
        sp.box('foil-black', 0, cy - 0.8 + j * 0.32, 3.045, PW * 0.86, 0.1, 0.012)
for k in (0, 2, 4):
    sp.box('foil-silver', 0, -4.0 + k * 2.0, 1.7, 0.1, 0.1, 2.6)  # masts to the bus
sp.box('foil-silver', 0, 0, 0.9, 0.12, 8.0, 0.1)  # the spine that carries them

# --- two solar paddles, three panels each, plane X-Y, 20 m tip to tip, cells up, a yoke at the +Z side of the bus
for s in (-1, 1):
    sp.box('body', s * 1.6, 0, 0.1, 0.25, 0.4, 0.3)
    sp.box('foil-silver', s * 1.9, 0, 0.1, 0.7, 0.08, 0.08)
    x = 2.25
    for k in range(3):
        cx = s * (x + 1.275)
        sp.box('solar-dark', cx, 0, 0.1, 2.55, 2.6, 0.04)
        cols, rows = 9, 8
        for i in range(cols):
            for j in range(rows):
                sp.quad_z('solar-cell', cx - 1.275 + (i + 0.5) * 2.55 / cols, -1.3 + (j + 0.5) * 2.6 / rows, 0.1 + 0.0225, 2.55 / cols * 0.92, 2.6 / rows * 0.9)
        sp.box('foil-silver', cx, 0, 0.07, 2.55, 0.05, 0.02)
        x += 2.55 + 0.04

ob = sp.finish('alos-4')
print('ALOS4 triangles', sb.tri_count(ob), 'dims', tuple(round(d, 2) for d in ob.dimensions))
print('size', sb.export_glb(OUT, [ob]))
