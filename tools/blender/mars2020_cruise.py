"""Mars 2020 in cruise (the Perseverance spacecraft on its way to Mars), built from public references: NASA/JPL's render of the cruise configuration (Wikimedia Commons,
File:25158 cruise stage, public domain, looked at only: a disc of solar panels in six gold-seamed sectors round a white hub, a white-grey backshell below it and the gold-edged
heat shield behind). Published: the aeroshell is 4.5 m across (NASA). The other sizes (the ring's diameter, the backshell's height and taper, the hub) are read off the render and are ours.
    tools/blender/run.sh tools/blender/mars2020_cruise.py out.glb
App axes: the spacecraft's axis is Z, the cruise stage's solar face on +Z (toward the Sun), the heat shield behind on -Z."""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sr_blender as sb  # noqa: E402

sb.MATERIALS.setdefault('solar-cell', ((0.035, 0.07, 0.24), 0.25, 0.4))
sb.MATERIALS.setdefault('shield-brown', ((0.16, 0.10, 0.07), 0.2, 0.8))
import sr_parts as sp  # noqa: E402

OUT = sb.argv_after_dashes()[0]
sb.reset()

# --- the heat shield: a 4.5 m shallow cone of dark ablator, its rim edged in gold foil
sp.dish('shield-brown', (0, 0, 0.0), (0, 0, 1), 2.25, 0.62, n_theta=48, n_r=5, thickness=0.05)
sp.cyl('foil-gold', 2, (0, 0, -0.02), 2.27, 0.10, 64)   # the gold-foil edge of the shield
# --- the backshell: a white-grey cone from the shield's rim (r 2.25) up to the cruise stage (r 1.7), 1.25 m high, with its round plugs
sp.cyl('white-paint', 2, (0, 0, 0.02), 2.2, 1.25, 48, r2=1.72)
for k in range(9):
    a = 2 * math.pi * k / 9
    sp.cyl('foil-black', 2, (1.98 * math.cos(a), 1.98 * math.sin(a), 0.35), 0.07, 0.03, 8)
sp.box('radiator', 1.9, 0.0, 0.7, 0.06, 0.9, 0.5)       # a hatch panel
sp.cyl('foil-gold', 2, (0, 0, 0.0), 2.28, 0.05, 48)       # the gold rim band
# --- the cruise stage: a disc r 1.85 m, 0.32 m thick, on the backshell's top; the six solar sectors on its Sun face, the white hub in the middle
ZT = 1.27
sp.cyl('white-paint', 2, (0, 0, ZT), 1.82, 0.30, 48)
def poly_z(mat, pts, z):
    b = sp._bm(mat)
    b.faces.new([b.verts.new(sp.P(x, y, z)) for x, y in pts])
R0, R1, ZS = 0.78, 1.8, ZT + 0.30 + 0.004
for sec in range(6):
    a0 = 2 * math.pi * sec / 6 + 0.06
    a1 = 2 * math.pi * (sec + 1) / 6 - 0.06
    nr, na = 7, 9
    for i in range(nr):
        for j in range(na):
            ra, rb = R0 + (R1 - R0) * i / nr, R0 + (R1 - R0) * (i + 1) / nr
            ta, tb = a0 + (a1 - a0) * j / na, a0 + (a1 - a0) * (j + 1) / na
            g = 0.012
            pts = [((ra + g) * math.cos(ta + g / ra), (ra + g) * math.sin(ta + g / ra)), ((rb - g) * math.cos(ta + g / rb), (rb - g) * math.sin(ta + g / rb)),
                   ((rb - g) * math.cos(tb - g / rb), (rb - g) * math.sin(tb - g / rb)), ((ra + g) * math.cos(tb - g / ra), (ra + g) * math.sin(tb - g / ra))]
            poly_z('solar-cell', pts, ZS)
    sp.box('foil-gold', 1.3 * math.cos(a0 - 0.03), 1.3 * math.sin(a0 - 0.03), ZS - 0.002, 1.05, 0.05, 0.012)  # the seams, placed at the sector edges (approximate)
# the hub: a white drum with a ring, the parachute cover of the backshell
sp.cyl('foil-silver', 2, (0, 0, ZT + 0.30), 0.72, 0.06, 36)
sp.cyl('white-paint', 2, (0, 0, ZT + 0.30), 0.60, 0.42, 36)
for k in range(6):
    a = 2 * math.pi * k / 6 + 0.3
    sp.cyl('foil-silver', 2, (0.45 * math.cos(a), 0.45 * math.sin(a), ZT + 0.72), 0.02, 0.1, 6)
# a medium-gain antenna and a thruster pod on the stage's rim
sp.cyl('foil-gold', 2, (1.7, 0.0, ZT + 0.30), 0.03, 0.30, 8)
sp.box('foil-silver', 1.78, 0.5, ZT + 0.15, 0.1, 0.2, 0.18)
sp.box('foil-silver', -1.78, -0.4, ZT + 0.15, 0.1, 0.2, 0.18)

ob = sp.finish('mars-2020-cruise')
print('M2020 triangles', sb.tri_count(ob), 'dims', tuple(round(d, 2) for d in ob.dimensions))
print('size', sb.export_glb(OUT, [ob]))
