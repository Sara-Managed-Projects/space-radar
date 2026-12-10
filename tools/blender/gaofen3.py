"""Gaofen-3 (GF-3, CAST/CNSA), built from public references: CAST's illustration of the deployed craft as shown on eoPortal (a box bus with a round data-transmission
antenna on top, two wings of four long panels, a four-panel truss-held SAR antenna along the bus) and the numbers there: C-SAR antenna 15 m x 1.5 m in four panels,
launch mass 2279 kg, a three-junction GaAs cell array. The bus size, panel sizes and truss layout are read off the figure and are ours.
    tools/blender/run.sh tools/blender/gaofen3.py out.glb
App axes as for ALOS-4: the SAR face to the Earth (+Z) under the bus, its length along X (15 m), the wings along X, the round antenna on the -Z (zenith) face.
The radiating face is grey tiles; gold foil is on the back."""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sr_blender as sb  # noqa: E402

sb.MATERIALS.setdefault('solar-cell', ((0.035, 0.07, 0.24), 0.25, 0.4))
sb.MATERIALS.setdefault('solar-dark', ((0.02, 0.03, 0.09), 0.3, 0.4))
sb.MATERIALS.setdefault('sar-tile', ((0.62, 0.63, 0.66), 0.35, 0.5))
import sr_parts as sp  # noqa: E402

OUT = sb.argv_after_dashes()[0]
sb.reset()

# --- the bus: a gold-foil box 2.4 (X) x 2.2 (Y) x 3.0 (Z), white radiator panels on the +/-Y sides
sp.box('foil-gold', 0, 0, 0, 2.4, 2.2, 3.0)
for sy in (-1, 1):
    sp.box('radiator', 0, sy * 1.11, -0.2, 1.8, 0.03, 2.0)
for sx in (-1, 1):
    sp.box('foil-black', sx * 1.21, 0, 0.3, 0.03, 1.6, 1.4)
sp.box('foil-silver', 0, 0, 1.52, 2.4, 2.2, 0.04)
# the round data-transmission antenna on the zenith (-Z) face: a mast and a flat disc, with small horns round it
sp.cyl('foil-silver', 2, (0.3, 0.0, -1.5), 0.04, -0.35, 8)
sp.cyl('white-paint', 2, (0.3, 0.0, -1.85), 0.45, -0.05, 24)
for sx, sy in ((-0.8, -0.7), (-0.8, 0.7), (0.9, 0.7)):
    sp.cyl('white-paint', 2, (sx, sy, -1.5), 0.07, -0.2, 8)
# thrusters on the +Z corners
for sx in (-1, 1):
    for sy in (-1, 1):
        sp.cyl('foil-silver', 2, (sx * 0.9, sy * 0.8, 1.54), 0.05, 0.12, 8, r2=0.09)

# --- the SAR antenna: four panels, 15 m x 1.5 m in all, on four masts and a truss under the bus, face (grey tiles) to the Earth (+Z), gold back
PL, PWID, ZC = 3.75, 1.5, 3.2
for k in range(4):
    cx = -5.625 + k * PL
    sp.box('foil-gold', cx, 0, ZC - 0.05, PL - 0.04, PWID, 0.06)     # the back, toward the bus
    sp.box('foil-silver', cx, 0, ZC + 0.0, PL - 0.04, PWID + 0.04, 0.02)
    cols, rows = 15, 6
    for i in range(cols):
        for j in range(rows):
            sp.quad_z('sar-tile', cx - (PL - 0.1) / 2 + (i + 0.5) * (PL - 0.1) / cols, -PWID / 2 + (j + 0.5) * PWID / rows, ZC + 0.014, (PL - 0.1) / cols * 0.88, PWID / rows * 0.82)
    for sy in (-1, 1):
        sp.box('foil-silver', cx, sy * PWID / 2, ZC - 0.02, PL - 0.04, 0.04, 0.06)  # the edge beams
for x in (-5.0, -1.9, 1.9, 5.0):
    sp.box('foil-silver', x, 0, 2.35, 0.06, 0.06, 1.6)  # masts up to the bus
sp.box('foil-silver', 0, 0, 1.6, 12.0, 0.08, 0.08)       # the truss rail along the bus underside
for k in range(8):
    sp.box('foil-silver', -5.25 + k * 1.5, 0, 1.9, 0.04, 0.04, 0.7)

# --- two wings of four long panels each, plane X-Y, cells up (+Z), on a yoke at the bus's +Z end
for s in (-1, 1):
    sp.box('body', s * 1.35, 0, 0.9, 0.3, 0.5, 0.3)
    sp.box('foil-silver', s * 1.65, 0, 0.9, 0.5, 0.08, 0.08)
    x = 1.95
    for k in range(4):
        cx = s * (x + 0.8)
        sp.box('solar-dark', cx, 0, 0.9, 1.56, 2.6, 0.04)
        for i in range(4):
            for j in range(9):
                sp.quad_z('solar-cell', cx - 0.585 + i * 0.39, -1.2 + j * 0.3, 0.9 + 0.0225, 0.35, 0.27)
        x += 1.56 + 0.04

ob = sp.finish('gaofen-3')
print('GF3 triangles', sb.tri_count(ob), 'dims', tuple(round(d, 2) for d in ob.dimensions))
print('size', sb.export_glb(OUT, [ob]))
