"""Gonets-M (Russian low-orbit communications satellites, 23 in the catalogue), built from public references: the photograph of a Gonets-M model at the Paris
Air Show 2013 on Wikimedia Commons (File:Gonets-M-Salon-du-Bourget-2013-DSC 0043.jpg, CC BY-SA 3.0, Pline; looked at only): a cylindrical body wrapped in blue cells
with a tan band, black end rings, three long masts ending in silver cones on the Earth end, two whips with knobs, and two small black two-segment panels on booms.
No dimensions are published that I could find, so every size is read off the photograph and is ours.
    tools/blender/run.sh tools/blender/gonets_m.py out.glb
App axes: the cylinder's long axis is Z, the Earth end (cone masts) on +Z."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sr_blender as sb  # noqa: E402

sb.MATERIALS.setdefault('solar-cell', ((0.035, 0.07, 0.24), 0.25, 0.4))
sb.MATERIALS.setdefault('solar-blue', ((0.04, 0.20, 0.55), 0.35, 0.35))
sb.MATERIALS.setdefault('tan-band', ((0.72, 0.52, 0.25), 0.2, 0.55))
sb.MATERIALS.setdefault('solar-dark', ((0.02, 0.03, 0.09), 0.3, 0.4))
import sr_parts as sp  # noqa: E402

OUT = sb.argv_after_dashes()[0]
sb.reset()
R, N = 0.5, 36

# --- the body: a cylinder along Z from z=-0.8 to +0.5: blue cells z -0.8..-0.1 and 0.15..0.5 (a cell grid of thin silver rings and seams), a tan band between, black rings at both ends
sp.cyl('solar-blue', 2, (0, 0, -0.80), R, 0.70, N)
sp.cyl('tan-band', 2, (0, 0, -0.10), R, 0.25, N)
sp.cyl('solar-blue', 2, (0, 0, 0.15), R, 0.35, N)
sp.cyl('foil-black', 2, (0, 0, -0.88), R + 0.03, 0.10, N)   # the far (aft) ring
sp.cyl('foil-black', 2, (0, 0, 0.50), R + 0.03, 0.14, N)    # the Earth-end ring
sp.cyl('foil-black', 2, (0, 0, 0.64), R - 0.05, 0.03, N)    # the end plate
for k in range(8):                                           # cell seams: thin silver rings
    sp.cyl('foil-silver', 2, (0, 0, -0.78 + k * 0.1 if k < 7 else 0.2), R + 0.004, 0.008, N)
for k in range(5):
    sp.cyl('foil-silver', 2, (0, 0, 0.19 + k * 0.07), R + 0.004, 0.008, N)
# instruments on the end plate: a pair of small silver boxes and a cylinder
sp.box('foil-silver', 0.15, 0.05, 0.69, 0.16, 0.16, 0.08)
sp.cyl('foil-black', 2, (-0.12, -0.12, 0.66), 0.05, 0.1, 12)
sp.box('foil-silver', -0.1, 0.2, 0.68, 0.1, 0.1, 0.06)

# --- three long masts from the Earth-end ring, each ending in a silver cone with gold rings, spread at 120 degrees and swept outward
for k in range(3):
    a = 2 * math.pi * k / 3 + math.pi / 6
    dx, dy = math.cos(a), math.sin(a)
    # the mast: a chain of short boxes from the ring outward and forward
    L = 1.25
    steps = 10
    for s in range(steps):
        t = s / steps
        sp.box('foil-silver', dx * (R * 0.9 + t * 0.9), dy * (R * 0.9 + t * 0.9), 0.6 + t * 0.55, 0.03, 0.03, 0.03 + 0.1)
    tip = (dx * (R * 0.9 + 0.9), dy * (R * 0.9 + 0.9), 0.6 + 0.55)
    sp.cyl('foil-silver', 2, (tip[0], tip[1], tip[2]), 0.04, 0.12, 10, r2=0.04)
    # the cone: its wide end on the mast, its narrow tip pointing away (as in the photograph), with gold rings
    sp.cyl('radiator', 2, (tip[0], tip[1], tip[2] + 0.12), 0.23, 0.62, 14, r2=0.05)
    for j in range(3):
        h = 0.14 + j * 0.15
        sp.cyl('tan-band', 2, (tip[0], tip[1], tip[2] + 0.12 + h), 0.23 - 0.18 * h / 0.62 + 0.004, 0.012, 14)

# --- two whips with a knob at the end, from the aft ring
for sx in (-1, 1):
    sp.cyl('foil-silver', 2, (sx * 0.28, 0.1, -0.85), 0.008, -1.5, 6)
    sp.cyl('foil-silver', 2, (sx * 0.28, 0.1, -2.35), 0.035, -0.08, 10)

# --- two small solar wings: a boom and two black panels each, out of the aft ring
for s in (-1, 1):
    sp.box('foil-silver', s * 0.9, 0.0, -0.78, 0.8, 0.02, 0.02)
    for k in range(2):
        sp.box('solar-dark', s * (0.9 + 0.2 + k * 0.42), 0.0, -0.78, 0.38, 0.42, 0.015)

ob = sp.finish('gonets-m')
print('GONETS triangles', sb.tri_count(ob), 'dims', tuple(round(d, 2) for d in ob.dimensions))
print('size', sb.export_glb(OUT, [ob]))
