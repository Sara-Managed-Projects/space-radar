"""RADARSAT-2 (MDA for the Canadian Space Agency, launched December 2007): NORAD 32382.

Metres, the app's axes: the radar antenna's face toward the Earth (+Z), its 15 m length along X (along the track), the bus standing up
from the antenna's back toward -Z, the two wings along X near the bus's sky end with their cells toward +Y.

PUBLISHED: the Canadian Space Agency's comparison of the RADARSAT missions (facts): a bus of 3.7 m by 1.36 m; a SAR antenna of 15 m by
1.5 m (an aperture of 15 m by 1.37 m) on an extendable support structure; two solar arrays of 3.73 m by 1.8 m each; 2 200 kg at launch.
McDowell's GCAT (CC BY 4.0): bus PRIMA, 2 300 kg, length 3.2 m, diameter 1.3 m, span 15.0 m, shape 'Box + 2 Pan'.
READ OFF A PICTURE, LOOKED AT ONLY (the Canadian Space Agency's render of RADARSAT-2 on its RADARSAT-2 page; all rights reserved,
nothing of it is in the file; redrawn 23 Dec 2026 to follow it instead of pictures on a site whose terms forbid reuse): a tall box in
crinkled gold foil with silver patches, dark knobs on its edges and a ring on its sky end; the antenna a long black slab under it with
rows of white blocks on its back and small feet along its edges; thin black struts from the bus's middle out to the antenna; white
triangular yokes from the bus's upper half to two wings of three lilac panels each.
OURS (not published): the 1.36 m read as the box's side, the antenna's 0.12 m depth and its pattern, the struts' nodes, the yokes'
1.0 m, every patch, knob, dish and tracker.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "radarsat-2"
B, H = 1.36, 3.7               # the bus's side and height (CSA)
AL, AW, AT = 15.0, 1.5, 0.12   # the antenna (CSA's 15 x 1.5 m; the depth ours)
PL, PW = 3.73, 1.8             # a wing (CSA)
ZB = H / 2                     # the bus's Earth end; its sky end at -H/2
ZA = ZB + 0.18                 # the antenna's back
BLACK = "#15171B"
WHITE = "#E9EAEA"
TILE = "#3A3F47"
CELL = "#7C7FC9"
LINE = "#B9BCE6"
FRAME = "#3B3F4A"
BACKP = "#5A606B"
SILVER = "#C7CCD3"
DARK = "#24272D"


def antenna(m):
    """The 15 x 1.5 m slab: its back (-Z) black with two staggered rows of white blocks a 1.5 m section, its face (+Z) dark tiles."""
    c = V(0, 0, ZA + AT / 2)
    m.add("antenna-edge", "body", BLACK, box(c, (AL, AW, AT), faces="xXyY"))
    blocks = []
    for k in range(10):
        x0 = -AL / 2 + 1.5 * k
        blocks += [(x0 + 0.12, x0 + 0.62, -0.42, -0.3), (x0 + 0.8, x0 + 1.38, -0.42, -0.3), (x0 + 0.35, x0 + 1.15, 0.3, 0.42),
                   (x0 + 0.12, x0 + 0.3, -0.1, 0.1), (x0 + 1.2, x0 + 1.38, -0.1, 0.1)]
    base, white = inlay(V(0, 0, ZA), (0, 1, 0), (1, 0, 0), -AW / 2, AW / 2, -AL / 2, AL / 2, [[(b[2], b[3], b[0], b[1]) for b in blocks]])
    m.add("antenna-back", "body", BLACK, base)
    m.add("antenna-blocks", "body", WHITE, white)
    tiles, strips = flush_field(V(0, 0, ZA + AT), (1, 0, 0), (0, 1, 0), AL, AW, 30, 4, margin=0.05, gap=0.02)
    m.add("antenna-face", "body", TILE, tiles)
    m.add("antenna-lines", "body", BLACK, strips)
    # the feet along both long edges, the panels' hold-down points
    m.add("feet", "body", SILVER, merge([frustum((x, s * (AW / 2 + 0.04), ZA + 0.02), (x, s * (AW / 2 + 0.04), ZA + AT + 0.08), 0.035, 0.03, 8)
                                          for x in [-AL / 2 + 0.75 + 1.5 * k for k in range(10)] for s in (-1, 1)]))
    m.add("foot-brackets", "body", BLACK, merge([box((x, s * (AW / 2 + 0.02), ZA + AT / 2), (0.08, 0.04, 0.06))
                                                 for x in [-AL / 2 + 0.75 + 1.5 * k for k in range(10)] for s in (-1, 1)]))


def struts(m):
    """The extendable support structure: on each side a node out from the bus, rods from the bus to it and from it to the antenna."""
    rods = []
    for s in (-1, 1):
        node = V(s * 3.4, 0, ZB - 0.9)
        for y in (-1, 1):
            rods.append(rod(V(s * B / 2, y * 0.5, ZB - 1.6), node, 0.022, 6))
            rods.append(rod(V(s * B / 2, y * 0.5, ZB - 0.2), node, 0.022, 6))
            for x in (1.6, 4.8, 7.2):
                rods.append(rod(node, V(s * x, y * 0.62, ZA - 0.01), 0.018, 6))
        rods.append(rod(V(s * 1.0, -0.62, ZA - 0.01), V(s * 7.2, 0.62, ZA - 0.01), 0.016, 5))
        rods.append(rod(V(s * 1.0, 0.62, ZA - 0.01), V(s * 7.2, -0.62, ZA - 0.01), 0.016, 5))
    m.add("ess", "body", BLACK, merge(rods))
    m.add("ess-node", "body", DARK, merge([box((s * 3.4, 0, ZB - 0.9), (0.14, 0.14, 0.14)) for s in (-1, 1)]))
    m.add("ess-root", "body", DARK, merge([box((s * 0.7, 0, ZA - 0.09), (0.4, 1.0, 0.18), faces="xXyYz") for s in (-1, 1)]))


def wing(m, s):
    """A white triangular yoke out of the bus's +/-X face, then three panels of 1.243 x 1.8 m in the XZ plane, cells toward +Y."""
    zc = -H / 2 + 1.25
    x0 = s * B / 2
    m.add("sada", "body", DARK, frustum((x0, 0, zc), (x0 + s * 0.2, 0, zc), 0.12, 0.1, 12))
    xe = x0 + s * 1.2
    bar = 0.06
    tri = [rod((x0 + s * 0.2, 0, zc), (xe, 0, zc + k * (PW / 2 - 0.05)), bar, 4) for k in (-1, 1)]
    tri.append(box((xe - s * bar / 2, 0, zc), (bar, bar, PW - 0.04)))
    m.add("yoke", "body", WHITE, merge(tri))
    n, pl, g = 3, (PL - 0.04) / 3, 0.02
    x = xe
    for i in range(n):
        xc = x + s * pl / 2
        m.add("panel-edge", "body", FRAME, box((xc, 0, zc), (pl, 0.03, PW), faces="xXzZ"))
        m.add("panel-back", "body", BACKP, grid((xc, -0.015, zc), (1, 0, 0), (0, 0, 1), pl, PW))      # faces -Y
        bd = 0.03
        cells = cell_rects(-PW / 2 + bd, PW / 2 - bd, -pl / 2 + bd, pl / 2 - bd, 12, 8, 0.012)
        border, cm = inlay((xc, 0.015, zc), (0, 0, 1), (1, 0, 0), -PW / 2, PW / 2, -pl / 2, pl / 2, [cells])  # faces +Y
        m.add("panel-line", "body", LINE, border)
        m.add("solar-panel", "solar-panel", CELL, cm)
        if i < n - 1:
            m.add("hinge", "body", FRAME, merge([box((x + s * (pl + g / 2), 0, zc + k * 0.55), (g + 0.03, 0.045, 0.08)) for k in (-1, 1)]))
        x += s * (pl + g)


def build():
    m = Model(FILE_ID)
    # the bus: four faces of gold blanket, a dark sky deck, a dark plate on the Earth end over the antenna's root
    blanket_box(m, "bus", (0, 0, 0), (B, B, H), FOIL_GOLD, faces="xXyY", seed=3, crinkle=0.016, panels=(2, 4))
    m.add("deck", "body", DARK, box((0, 0, 0), (B, B, H), faces="zZ"))
    # silver patches (radiators) standing 25 mm proud on the +Y and -Y faces, as the render's pale squares
    pats = []
    for sy in (-1, 1):
        for (x, z, w, h) in ((-0.3, -1.2, 0.5, 0.7), (0.25, -0.2, 0.6, 0.5), (-0.25, 0.9, 0.55, 0.6)):
            pats.append(box((x * sy, sy * (B / 2 + 0.035), z), (w, 0.02, h)))
    m.add("radiator", "body", SILVER, merge(pats))
    # dark knobs on the upright edges (thruster pods and hold-downs) and four thrusters on the Earth end's corners
    m.add("knobs", "body", BLACK, merge([frustum((sx * (B / 2 + 0.01), sy * (B / 2 + 0.01), z), (sx * (B / 2 + 0.1), sy * (B / 2 + 0.1), z), 0.05, 0.04, 8)
                                         for sx in (-1, 1) for sy in (-1, 1) for z in (-1.4, -0.2, 1.1)]))
    m.add("thrusters", "body", SILVER, merge([frustum((sx * 0.5, sy * 0.5, ZB), (sx * 0.5, sy * 0.5, ZB + 0.12), 0.03, 0.055, 10, caps=False) for sx in (-1, 1) for sy in (-1, 1)]))
    # the sky end: the launch adapter ring, a whip, a GPS patch, two star trackers
    zt = -H / 2
    m.add("adapter", "body", SILVER, frustum((0, 0, zt), (0, 0, zt - 0.12), 0.5, 0.47, 32, caps=False))
    m.add("adapter", "body", SILVER, disc((0, 0, zt - 0.12), (0, 0, -1), 0.47, 32, r_in=0.42))
    m.add("whip", "body", WHITE, rod((0.55, -0.55, zt), (0.62, -0.62, zt - 0.55), 0.008, 4))
    m.add("gps", "body", WHITE, frustum((-0.5, 0.5, zt), (-0.5, 0.5, zt - 0.05), 0.09, 0.08, 12))
    tracker(m, (-0.45, -0.45, zt), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.04)
    tracker(m, (0.45, 0.45, zt), (0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    # the downlink antenna on its gimbal at the -Y face's Earth end
    gimbal_dish(m, "x-band", (0.35, -B / 2 - 0.02, ZB - 0.35), (0, -1, 0.4), 0.16, 0.05, arm=0.14)
    antenna(m)
    struts(m)
    for s in (-1, 1):
        wing(m, s)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#3A3F48"): FRAME, (None, "#2A2D33"): DARK,
                       (None, "#8F97A3"): SILVER, (None, "#B9BEC6"): SILVER, (None, "#9AA1AB"): SILVER, (None, "#C9CED6"): WHITE,
                       (None, "#E9EBEE"): WHITE, (None, TAPE): SILVER, (None, "#1A2230"): BLACK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
