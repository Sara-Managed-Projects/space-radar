"""Shijian-7 (2005), a SAST experimental satellite of about 1000 kg, drawn from the one published render.

Metres, the app's axes: the Earth face on +Z, the two wings along X, the cells to +Y.

PUBLISHED: Gunter's Space Page (sj-7.htm): an experimental scientific satellite, "2 deployable solar arrays", about 1000 kg,
547 x 570 km at 97.6 degrees. GCAT (McDowell, CC BY 4.0), 2005-024A: SAST, bus "FY-1?", 1000 kg, 1.4 m long, 1.4 m across, 8.6 m
span, "Box + 2 Pan".
READ OFF PICTURES, LOOKED AT ONLY: the render on Gunter's Space Page (sj-7__1.jpg, credited XSCC): a near-cubic box, its sides
pale blue panels framed in grey with a yellow band round the top edge, a short round open drum on the Earth face (a sensor with
its hood), small red-capped thruster nozzles on the corners top and bottom, and on each side ONE long undivided panel of dark cells
in four rows on a short arm.
OURS (not published): the body 1.35 x 1.35 x 1.25 m, the wings' 3.4 x 0.9 m, the drum's size, the sensors, whips and adapter.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, CELL, WHITE, GREY, DARK

FILE_ID = "shijian-7"
BX, BY, BZ = 1.35, 1.35, 1.25
BLUE = "#8FB3D3"
YELLOW = "#D9C24A"
RED = "#B23A30"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", GREY, box((0, 0, 0), (BX, BY, BZ)))
    # pale blue side panels set in grey frames, two per face
    pan = []
    for (n, u) in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, 1, 0)), ((0, 1, 0), (1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(n), V(u)
        R = np.column_stack([u, np.cross(n, u), n])
        for k in (-1, 1):
            c = n * (BX / 2 + 0.006) + u * k * BX * 0.24 + V(0, 0, -0.05)
            pan.append(box(c, (BX * 0.44, BZ * 0.78, 0.012), R, faces="Z"))
    m.add("side-panel", "body", BLUE, merge(pan))
    m.add("top-band", "body", YELLOW, merge([box((0, s * (BY / 2 + 0.008), BZ / 2 - 0.06), (BX + 0.02, 0.012, 0.12)) for s in (-1, 1)] +
                [box((s * (BX / 2 + 0.008), 0, BZ / 2 - 0.06), (0.012, BY + 0.02, 0.12)) for s in (-1, 1)]))
    # the Earth face: a grey deck, the open drum with its dark inside, a box and patch antennas
    top = BZ / 2
    m.add("deck", "body", "#B9BEC6", box((0, 0, top + 0.01), (BX, BY, 0.02)))
    d = V(0.05, 0.05, top + 0.02)
    m.add("drum", "body", "#D7DBDF", frustum(d, d + V(0, 0, 0.3), 0.36, 0.36, 24, caps=False))
    m.add("drum-inside", "body", DARK, frustum(d + V(0, 0, 0.3), d + V(0, 0, 0.02), 0.34, 0.34, 24, caps=False))
    m.add("drum-floor", "mirror", "#2A3240", disc(d + V(0, 0, 0.03), (0, 0, 1), 0.34, 24))
    m.add("drum-rim", "body", GREY, torus(d + V(0, 0, 0.3), (0, 0, 1), 0.36, 0.015, 24, 4))
    m.add("eq-box", "body", WHITE, box((-0.45, -0.45, top + 0.1), (0.3, 0.3, 0.16)))
    whip(m, V(0.58, -0.58, top), (0.2, -0.2, 1), 0.55)
    whip(m, V(-0.58, 0.58, -top), (-0.2, 0.2, -1), 0.55)
    sensor(m, V(0.5, 0.55, top + 0.02), (0, 0.3, 1), r=0.04)
    # red-capped thrusters on the corners, top and bottom
    pts = [V(sx * (BX / 2 + 0.02), sy * (BY / 2 - 0.08), sz * (BZ / 2 - 0.05)) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    m.add("thruster", "body", RED, merge([box(p, (0.05, 0.05, 0.07)) for p in pts]))
    ring(m, -BZ / 2, 0.45, 0.08)
    # THE WINGS: one long undivided panel a side, four rows of cells, on a short arm
    for s in (-1, 1):
        x0 = s * BX / 2
        m.add("sada", "body", DARK, frustum((x0, 0, 0.1), (x0 + s * 0.12, 0, 0.1), 0.07, 0.06, 10))
        m.add("arm", "body", GREY, rod((x0 + s * 0.12, 0, 0.1), (x0 + s * 0.45, 0, 0.1), 0.025, 6))
        panel(m, (x0 + s * (0.45 + 1.6), 0, 0.1), (1, 0, 0), (0, 0, -1), 3.2, 0.9, (22, 4), cell_col=CELL)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2A3240"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
