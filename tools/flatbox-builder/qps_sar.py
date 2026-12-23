"""QPS-SAR (iQPS, Fukuoka), the 100 kg-class X-band radar satellites with a deployable mesh reflector: units 5 and later in the catalogue.

Metres, the app's axes: the reflector's concave side and its feed toward the Earth (+Z), the bus on the reflector's back at its vertex
(toward -Z), cells on the bus's four flanks.

PUBLISHED: McDowell's GCAT (CC BY 4.0) for QPS-SAR 1 onward: maker iQPS, bus QSAT, about 120 kg (flagged uncertain, 100 kg dry),
length 0.6 m, diameter 0.8 m, span 3.6 m, shape 'Hex Cyl + 2 Pan + Dish'.
READ OFF PICTURES, LOOKED AT ONLY (iQPS's line drawing and render of the satellite on its own web site; all rights reserved, nothing of
them is in the file; redrawn 23 Dec 2026 to follow them instead of pictures on a site whose terms forbid reuse): a square box with
cells in a grid on its flanks and a ring on its top, standing on the back of a wide shallow gold mesh reflector at its vertex; many
straight ribs from the hub to a scalloped rim; inside, an oval sub-reflector on two struts, over the round opening of the feed.
OURS (not published): the box's 0.8 m side (GCAT's diameter) and its 0.9 m height (the drawing shows a box a little taller than wide;
GCAT's 0.6 m is not followed), the reflector's 0.6 m depth (its 3.6 m is GCAT's span), 32 ribs, the sub-reflector's size and place.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "qps-sar"
B, H = 0.8, 0.9
R, D, NR = 1.8, 0.6, 32
MESH = "#B89A5A"
RIB = "#E3D7B4"
DARK = "#1D2025"
WHITE = "#E6E7E6"
CELL = "#1E2540"
FRAMEC = "#C9CDD3"
GREY = "#9AA1AB"


def zdish(r):
    """The reflector's surface: z of a point r from the axis (vertex at z = 0, opening toward +Z)."""
    return D * (r / R) ** 2


def build():
    m = Model(FILE_ID)
    # the bus: a box on the reflector's back; each flank pale aluminium cut round a grid of 6 x 7 dark cells
    zc = -H / 2 - 0.06
    def span(ax):
        return H if abs(ax[2]) > 0.5 else B

    for (n, u, v) in (((1, 0, 0), (0, 1, 0), (0, 0, 1)), ((-1, 0, 0), (0, 0, 1), (0, 1, 0)), ((0, 1, 0), (0, 0, 1), (1, 0, 0)), ((0, -1, 0), (1, 0, 0), (0, 0, 1))):
        su, sv = span(u), span(v)
        c = V(0, 0, zc) + V(n) * (B / 2)
        frame, cells = inlay(c, u, v, -su / 2, su / 2, -sv / 2, sv / 2,
                             [cell_rects(-su / 2 + 0.07, su / 2 - 0.07, -sv / 2 + 0.07, sv / 2 - 0.07, 7 if su == H else 6, 7 if sv == H else 6, 0.012)])
        m.add("flank", "body", FRAMEC, frame)
        m.add("solar-panel", "solar-panel", CELL, cells)
    m.add("deck", "body", FRAMEC, box((0, 0, zc), (B, B, H), faces="zZ"))
    m.add("edges", "body", GREY, merge([box((sx * B / 2, sy * B / 2, zc), (0.03, 0.03, H + 0.01)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the top: the separation ring, two whips, a GPS patch
    zt = zc - H / 2
    m.add("ring", "body", GREY, frustum((0, 0, zt), (0, 0, zt - 0.05), 0.28, 0.28, 32, caps=False))
    m.add("ring", "body", GREY, disc((0, 0, zt - 0.05), (0, 0, -1), 0.28, 32, r_in=0.24))
    m.add("ring-plate", "body", DARK, disc((0, 0, zt - 0.025), (0, 0, -1), 0.24, 24))
    m.add("whips", "body", WHITE, merge([rod((sx * 0.36, -0.36, zt), (sx * 0.5, -0.5, zt - 0.25), 0.006, 4) for sx in (-1, 1)]))
    # the reflector: a gold mesh paraboloid seen from both sides, a hub, ribs to the rim, a thin rim
    prof = [(zdish(R * k / 12), R * k / 12) for k in range(1, 13)]
    m.add("mesh", "body", MESH, lathe((0, 0, 0), (0, 0, 1), [(zdish(0.18), 0.18)] + prof, NR))
    back = lathe((0, 0, -0.004), (0, 0, 1), [(zdish(0.18), 0.18)] + prof, NR)
    m.add("mesh", "body", MESH, (back[0], back[1][:, ::-1]))
    ribs = []
    for i in range(NR):
        a = 2 * math.pi * i / NR
        d = V(math.cos(a), math.sin(a), 0)
        for k in range(1, 12):
            r0, r1 = R * k / 12, R * (k + 1) / 12
            ribs.append(rod(d * r0 + V(0, 0, zdish(r0) - 0.022), d * r1 + V(0, 0, zdish(r1) - 0.022), 0.01, 4))
        ribs.append(rod(d * 0.18 + V(0, 0, zdish(0.18) - 0.022), d * (R / 12) + V(0, 0, zdish(R / 12) - 0.022), 0.01, 4))
    m.add("ribs", "body", RIB, merge(ribs))
    m.add("rim", "body", RIB, frustum((0, 0, D - 0.01), (0, 0, D + 0.02), R + 0.01, R + 0.01, NR * 2, caps=False))
    m.add("hub", "body", DARK, frustum((0, 0, -0.06), (0, 0, zdish(0.18) + 0.02), 0.2, 0.19, 24, caps=False))
    m.add("feed", "body", GREY, disc((0, 0, 0.0), (0, 0, 1), 0.19, 24))
    # the oval sub-reflector on two struts, about 0.85 m out from the hub, tilted
    sc = V(0.1, 0, 0.85)
    sn = unit(V(-0.25, 0, -1))
    oval = np.diag([1.0, 0.62, 1.0])
    m.add("sub-reflector", "mirror", "#2A2E35", xf(xf(disc((0, 0, 0), (0, 0, 1), 0.3, 24), oval), up_frame(sn, (1, 0, 0)), sc))
    m.add("sub-rim", "body", GREY, xf(xf(frustum((0, 0, 0), (0, 0, 0.03), 0.305, 0.305, 24, caps=False), np.diag([1.0, 0.62, 1.0])), up_frame(sn, (1, 0, 0)), sc))
    m.add("struts", "body", GREY, merge([rod(V(0.12, y, 0.02), sc + V(0, y * 1.2, 0) + sn * -0.03, 0.012, 5) for y in (-0.1, 0.1)]))
    return palette(m, {})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
