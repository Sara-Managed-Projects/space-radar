"""Solar Orbiter (ESA/NASA), built from public references: ESA's factsheet (body 2.5 x 3.1 x 2.7 m, 18 m with the arrays deployed, six solar panels each 2.1 x 1.2 m,
instrument boom 4.4 m, three radio and plasma wave antennas each 6.5 m, 1800 kg) and a NASA/ULA photograph of the spacecraft in its clean room (Wikimedia Commons,
public domain, looked at only): a dark MLI-covered box, the large black heat shield overhanging the Sun face on a lattice, a black high-gain dish on a face, the
arrays folded on the sides. The shield's size, the dish's size and the places of the booms are read off the photograph and are ours.
    tools/blender/run.sh tools/blender/solar_orbiter.py out.glb
App axes: the heat shield on +Z (the Sun face), the arrays along +/-Y, the dish on +X."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sr_blender as sb  # noqa: E402

sb.MATERIALS.setdefault('solar-cell', ((0.035, 0.07, 0.24), 0.25, 0.4))
sb.MATERIALS.setdefault('solar-dark', ((0.02, 0.03, 0.09), 0.3, 0.4))
sb.MATERIALS.setdefault('mli-dark', ((0.045, 0.05, 0.075), 0.3, 0.6))
sb.MATERIALS.setdefault('shield-black', ((0.025, 0.025, 0.03), 0.5, 0.65))
sb.MATERIALS.setdefault('carbon', ((0.09, 0.09, 0.1), 0.2, 0.5))
import sr_parts as sp  # noqa: E402

OUT = sb.argv_after_dashes()[0]
sb.reset()

# --- the body: dark MLI box 2.5 (X) x 3.1 (Y) x 2.7 (Z), z from -1.35 to +1.35, with a silver patch or two and thruster pods
sp.box('mli-dark', 0, 0, 0, 2.5, 3.1, 2.7)
for sy in (-1, 1):
    sp.box('foil-silver', 0.3, sy * 1.56, -0.3, 0.9, 0.03, 0.6)
sp.box('foil-silver', -1.26, 0.4, 0.2, 0.03, 1.0, 0.8)
for sx in (-1, 1):
    for sy in (-1, 1):
        sp.cyl('foil-silver', 2, (sx * 1.0, sy * 1.2, -1.35), 0.07, -0.18, 8)   # thruster nozzles on the aft face
sp.box('foil-gold', 0, 0, -1.4, 1.8, 1.8, 0.06)                                  # the launch adapter ring, gold

# --- the heat shield, the craft's signature: a black slab 3.6 (Y) x 3.1 (X), bigger than the 2.5 x 3.1 m Sun face, 0.75 m above it on a lattice of struts, coated black
# (the calcium-phosphate coating), with a raised rim and the feedthrough openings the remote-sensing instruments look through
SZ = 1.35 + 0.75
sp.box('shield-black', 0, 0, SZ, 3.1, 3.6, 0.10)
for sx in (-1, 1):
    sp.box('carbon', sx * 1.55, 0, SZ + 0.07, 0.07, 3.6, 0.12)
for sy in (-1, 1):
    sp.box('carbon', 0, sy * 1.8, SZ + 0.07, 3.1, 0.07, 0.12)
sp.box('carbon', 0, 0, SZ + 0.06, 0.05, 3.6, 0.08)          # a stiffening rib along the shield
# the feedthroughs: seven openings, each a dark hole with a pale rim, on the face toward the Sun
for k, (fx, fy, w, h) in enumerate(((-0.8, 1.1, 0.42, 0.30), (0.2, 1.15, 0.30, 0.30), (0.9, 0.7, 0.36, 0.28), (-0.7, 0.1, 0.30, 0.30), (0.6, -0.2, 0.40, 0.30), (-0.2, -1.0, 0.32, 0.30), (0.8, -1.3, 0.28, 0.26))):
    sp.box('foil-silver', fx, fy, SZ + 0.056, w + 0.07, h + 0.07, 0.012)
    sp.box('foil-black', fx, fy, SZ + 0.066, w, h, 0.012)
# the lattice under it: four stout legs and cross-bracing
for sx in (-1, 1):
    for sy in (-1, 1):
        sp.cyl('carbon', 2, (sx * 1.0, sy * 1.2, 1.35), 0.06, 0.75, 8)
        sp.box('carbon', sx * 1.0, sy * 0.6, 1.72, 0.05, 1.3, 0.05)
for sy in (-1, 1):
    sp.box('carbon', 0, sy * 1.2, 1.72, 2.0, 0.05, 0.05)
sp.box('carbon', 0, 0, 1.72, 0.05, 2.4, 0.05)

# --- the high-gain dish: a black 1.1 m disc on an arm from the +X face, tilted
u, w, ax = sp.dish('carbon', (1.9, 0.0, 0.15), (0.9, 0.0, 0.45), 0.55, 0.14, n_theta=28, n_r=4)
sp.cyl('carbon', 0, (1.25, 0.0, -0.1), 0.04, 0.55, 8)
sp.cyl('carbon', 0, (1.25, 0.0, -0.1), 0.04, 0.0, 6)
sp.box('carbon', 1.6, 0.0, 0.05, 0.08, 0.12, 0.5)

# --- six panels, three a wing: out of the +/-Y faces on a short yoke, 18 m tip to tip (body 3.1 + 2 x (1.1 yoke + 3 x 2.1))
for s in (-1, 1):
    sp.box('foil-silver', 0, s * 1.65, -0.2, 0.12, 0.35, 0.12)
    sp.box('foil-silver', 0, s * 2.4, -0.2, 0.08, 1.3, 0.08)          # the yoke arm
    y = 3.1 / 2 + 1.1
    for k in range(3):
        cy = s * (y + 1.05)
        sp.box('solar-dark', 0, cy, -0.2, 1.2, 2.1, 0.035)
        for i in range(4):
            for j in range(9):
                sp.quad_z('solar-cell', -0.45 + i * 0.3, cy - 0.93 + j * 0.2325, -0.2 + 0.0185 + 0.004, 0.27, 0.21)
        sp.box('foil-silver', 0, cy, -0.222, 0.05, 2.1, 0.01)
        y += 2.1 + 0.02

# --- the instrument boom: a 4.4 m carbon boom from the -X face, three 6.5 m radio and plasma wave antennas from the aft corners
sp.cyl('carbon', 0, (-1.25, -0.6, 0.35), 0.05, -4.4, 8)
sp.box('foil-silver', -5.7, -0.6, 0.35, 0.25, 0.25, 0.25)
for k, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1))):
    a = math.radians(35)
    n = 14
    for t in range(n):
        f = t / n
        sp.box('foil-silver', sx * (1.1 + f * 6.5 * math.sin(a) * 0.9), sy * (1.4 + f * 6.5 * math.sin(a) * 0.5), -1.4 - f * 6.5 * math.cos(a) * 0.25, 0.04, 0.04, 0.5)

ob = sp.finish('solar-orbiter')
print('SOLO triangles', sb.tri_count(ob), 'dims', tuple(round(d, 2) for d in ob.dimensions))
print('size', sb.export_glb(OUT, [ob]))
