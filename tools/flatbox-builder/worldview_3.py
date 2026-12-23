"""WorldView-3 (Ball Aerospace for DigitalGlobe, now Maxar; launched August 2014): NORAD 40115.

Metres, the app's axes: the telescope barrel's aperture end toward the Earth (+Z), the bus above it toward -Z, the two wings along X
from the bus's sky end with their cells toward +Y.

PUBLISHED: ESA's Earth Online page for WorldView-3 (facts): the BCP 5000 bus, 2 812 kg, 5.7 m x 2.5 m. McDowell's GCAT (CC BY 4.0):
maker Ball, bus BCP-5000, 2 615 kg (2 200 kg dry), length 4.3 m, diameter 2.5 m, span 7.1 m, shape 'Hex cyl+2 panels'.
READ OFF A PICTURE, LOOKED AT ONLY (the WorldView-3 picture on ESA's Earth Online mission page, and the constellation infographic
there; all rights reserved, nothing of them is in the file; redrawn 23 Dec 2026 to follow them instead of pictures on a site whose
terms forbid reuse): a tall eight-sided barrel of pale grey panels with rows of small fittings and a ring of bolted joints, a broad
plate on top of it, above that a narrower bus crowded with black and grey boxes, two wings of three long violet panels laid side by
side from the bus's top; on the barrel's flank a camera pair in a black housing on gold struts, a dish on a long strut at its foot,
a triangular bracket on the other side.
OURS (not published): the split of the 5.7 m into a 3.2 m barrel, a 0.12 m plate and a 2.2 m bus (GCAT's 4.3 m is not followed:
ESA's 5.7 m is), the barrel's 2.3 m across its corners, the bus's 1.8 m, the panels' 2.2 x 0.68 m (two wings of three and the bus
make about GCAT's 7.1 m), every box, camera, strut and dish.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "worldview-3"
RB = 1.15                  # the barrel's corner radius (2.3 m across)
Z0, Z1 = 2.85, -0.35       # the barrel from its Earth end Z0 up to Z1
ZP = Z1 - 0.12             # the plate's top
BB, ZB = 1.8, ZP - 2.2     # the bus's side and its sky end
PALE = "#C9C6BC"
PALE2 = "#B5B2A8"
BLACK = "#17191D"
DGREY = "#3C4048"
GREY = "#8E959F"
GOLD = "#C9A24A"
CELL = "#5A5AA8"
LINE = "#9C9CD6"
BACKP = "#4A4F58"
WHITE = "#E6E7E6"


def barrel(m):
    """Eight flat faces of pale panels, each cut in two tones by a joint line, fittings in rows, a ring of joints at mid-height."""
    for k in range(8):
        a0, a1 = 2 * math.pi * (k + 0.5) / 8, 2 * math.pi * (k + 1.5) / 8
        p0, p1 = V(RB * math.cos(a0), RB * math.sin(a0), 0), V(RB * math.cos(a1), RB * math.sin(a1), 0)
        mid = (p0 + p1) / 2
        u = unit(p1 - p0)
        w = np.linalg.norm(p1 - p0)
        n = unit(mid)
        c = mid + V(0, 0, (Z0 + Z1) / 2)
        v = V(0, 0, 1)
        if np.dot(np.cross(u, v), n) < 0:
            u = -u
        h = Z0 - Z1
        base, lower = inlay(c, u, v, -w / 2, w / 2, -h / 2, h / 2, [[(-w / 2, w / 2, 0.15, h / 2)]])
        m.add("barrel", "body", PALE, base)
        m.add("barrel", "body", PALE2, lower)
        m.add("fittings", "body", DGREY, merge([box(c + n * 0.02 + u * x + v * z, (0.06, 0.06, 0.04), np.column_stack([u, v, n]))
                                                for x in (-w * 0.3, w * 0.3) for z in (-1.2, 0.15, 1.3)]))
    m.add("barrel-end", "body", DGREY, frustum((0, 0, Z0), (0, 0, Z0 + 0.05), RB * 0.93, RB * 0.9, 8, caps=False))
    m.add("barrel-end", "body", DGREY, disc((0, 0, Z0 + 0.05), (0, 0, 1), RB * 0.9, 8, r_in=0.6))
    m.add("aperture-door", "body", BLACK, disc((0, 0, Z0 + 0.03), (0, 0, 1), 0.6, 32))
    m.add("feet", "body", GREY, merge([box((RB * 0.9 * math.cos(a), RB * 0.9 * math.sin(a), Z0 + 0.08), (0.1, 0.1, 0.12)) for a in np.linspace(0.4, 0.4 + 2 * math.pi, 4, endpoint=False)]))


def wing(m, s):
    """A drive out of the bus's +/-X face near its sky end, then three long panels laid side by side (each 0.68 m along X, 2.2 m along Z)."""
    zc = ZB + 0.6
    x0 = s * BB / 2
    m.add("sada", "body", DGREY, frustum((x0 - s * 0.05, 0, zc), (x0 + s * 0.3, 0, zc), 0.1, 0.08, 12))
    pl, pw, g = 0.68, 2.2, 0.03
    x = x0 + s * 0.32
    for i in range(3):
        xc = x + s * pl / 2
        m.add("panel-edge", "body", DGREY, box((xc, 0, zc), (pl, 0.03, pw), faces="xXzZ"))
        m.add("panel-back", "body", BACKP, grid((xc, -0.015, zc), (1, 0, 0), (0, 0, 1), pl, pw))
        border, cm = inlay((xc, 0.015, zc), (0, 0, 1), (1, 0, 0), -pw / 2, pw / 2, -pl / 2, pl / 2, [cell_rects(-pw / 2 + 0.03, pw / 2 - 0.03, -pl / 2 + 0.03, pl / 2 - 0.03, 16, 5, 0.01)])
        m.add("panel-line", "body", LINE, border)
        m.add("solar-panel", "solar-panel", CELL, cm)
        x += s * (pl + g)


def build():
    m = Model(FILE_ID)
    barrel(m)
    # the broad plate between barrel and bus
    m.add("plate", "body", DGREY, prism((0, 0, Z1), (0, 0, -1), 8, 2.3, 0.12, start=(1, 0, 0)))
    # the bus: a box with black and grey units on its faces, a dark sky deck
    m.add("bus", "body", GREY, box((0, 0, (ZP + ZB) / 2), (BB, BB, ZP - ZB), faces="xXyYz"))
    units = []
    for (n, u) in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, 1, 0)), ((0, 1, 0), (1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(n), V(u)
        for (a, z, w, h, d) in ((-0.45, ZP - 0.5, 0.55, 0.7, 0.18), (0.4, ZP - 0.65, 0.6, 0.9, 0.25), (0.0, ZB + 0.45, 0.9, 0.5, 0.15)):
            units.append(box(n * (BB / 2 + d / 2) + u * a + V(0, 0, z), (w if abs(u[0]) > 0.5 else d, w if abs(u[1]) > 0.5 else d, h)))
    m.add("units", "body", BLACK, merge(units))
    m.add("units-lite", "body", DGREY, merge([box(V(sx * 0.5, sy * (BB / 2 + 0.06), ZB + 0.9), (0.3, 0.12, 0.3)) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("tower", "body", GREY, box((0.3, 0.3, ZB - 0.25), (0.35, 0.35, 0.5), faces="xXyYz"))
    m.add("tower-top", "body", WHITE, frustum((0.3, 0.3, ZB - 0.5), (0.3, 0.3, ZB - 0.6), 0.1, 0.06, 12))
    tracker(m, (-0.5, -0.5, ZB), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.045)
    tracker(m, (-0.5, 0.5, ZB), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.045)
    # the camera pair (CAVIS) on the barrel's -X flank: a black housing with two tubes on gold struts
    hc = V(-RB - 0.35, -0.2, Z1 + 0.6)
    m.add("cavis", "body", BLACK, box(hc, (0.3, 0.45, 0.35)))
    for y in (-0.12, 0.12):
        m.add("cavis-tube", "body", GREY, frustum(hc + V(-0.15, y, 0.05), hc + V(-0.45, y, 0.35), 0.09, 0.1, 14, caps=False))
        m.add("cavis-lens", "mirror", "#1A2230", disc(hc + V(-0.43, y, 0.33), unit(V(-0.3, 0, 0.3)), 0.085, 14))
    m.add("cavis-struts", "body", GOLD, merge([rod(hc + V(0.12, y, z), V(-RB * 0.92, y * 1.5, Z1 + 0.6 + z * 2), 0.015, 5) for y in (-0.18, 0.18) for z in (-0.15, 0.15)]))
    # the dish on its long strut at the barrel's foot, and the triangular bracket on +X
    gimbal_dish(m, "x-band", (RB * 0.6, -RB * 0.75, Z0 - 0.5), (0.5, -0.6, 1), 0.2, 0.06, arm=0.9, dish_col=WHITE, arm_col=GREY)
    m.add("bracket", "body", PALE2, plate([V(RB * 0.93, 0.0, Z0 - 1.6), V(RB * 0.93, 0.0, Z0 - 0.6), V(RB * 0.93 + 0.45, 0.0, Z0 - 1.0)], 0.04))
    for s in (-1, 1):
        wing(m, s)
    return palette(m, {(None, "#1E2025"): BLACK, (None, "#2E3238"): DGREY, (None, "#9AA1AB"): GREY, (None, "#1A2230"): BLACK,
                       (None, "#2A2D33"): DGREY, (None, "#8F97A3"): GREY, (None, "#B9BEC6"): GREY, (None, "#3A3F48"): DGREY, (None, "#E9EBEE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
