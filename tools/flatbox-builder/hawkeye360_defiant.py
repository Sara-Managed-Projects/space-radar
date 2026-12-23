"""HawkEye 360, clusters 2 to 16 (Hawk-2A to Hawk-16C), on Space Flight Laboratory's DEFIANT bus: forge #174 (families), #128.

Metres, the app's axes for a satellite: the Earth face on +Z (the big round antenna, the whip), the two solar panels out of the +/-X
faces, their cells and the body's cells on +Y.

PUBLISHED: every cluster after the Pathfinder is built on SFL's 30 kg DEFIANT microsatellite bus (SFL Missions' cluster pages);
the DEFIANT data sheet gives a stowed size of 0.30 x 0.30 x 0.38 m for its light build up to 0.48 x 0.48 x 0.60 m for its heavy one
and 20 to 50 kg wet (NASA's Rapid IV catalogue, SFL's sheet).
READ OFF A PICTURE, LOOKED AT ONLY (SFL's render of the HawkEye 360 constellation on SFL Missions; all rights reserved, in no file;
re-cited 22 Dec 2026, dropping a copy on a site whose terms forbid reuse):
a box with dark anodised edges and pale face plates, cells on two faces, two deployed solar panels of about one face each hinged at
opposite edges, a big round patch antenna on one face, a long whip, small boxes and button antennas.
OURS (not published): the 0.32 x 0.32 x 0.40 m box (inside the data sheet's envelope), the panels' size and angle, the cell counts,
every antenna's size and place.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "hawkeye360-defiant"
BX, BY, BZ = 0.32, 0.32, 0.40
EDGE = "#1E2126"
PLATE = "#C9CED4"
PLATE2 = "#B1B8C1"
CELL = "#1F2A4A"
GOLDLINE = "#C9A24A"
WHITE = "#E6E8E6"
GREY = "#8F97A3"


def cells(m, label, c, u, v, su, sv, nu, nv, border=0.0, border_col=None):
    """A field of solar cells on a face, ONE PLANE (flib.inlay): gold lines between dark cells, nu x nv, and an optional frame round them."""
    c, u, v = V(c), unit(u), unit(v)
    a0, a1, b0, b1 = -su / 2 - border, su / 2 + border, -sv / 2 - border, sv / 2 + border
    rects = cell_rects(-su / 2 + 0.003, su / 2 - 0.003, -sv / 2 + 0.003, sv / 2 - 0.003, nu, nv, 0.006)
    groups = [rects, [(-su / 2, su / 2, -sv / 2, sv / 2)]]
    base, gc, gl = inlay(c, u, v, a0, a1, b0, b1, groups)
    add_some(m, "solar-panel", "solar-panel", CELL, gc)
    add_some(m, label + "-lines", "body", GOLDLINE, gl)
    if border:
        add_some(m, label + "-frame", "body", border_col, base)


def build():
    m = Model("hawkeye360-defiant")
    m.add("structure", "body", EDGE, box((0, 0, 0), (BX - 0.01, BY - 0.01, BZ - 0.01)))
    # the frame's dark anodised edges, a rail at each of the twelve edges
    e = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            e.append(box((sx * BX / 2, sy * BY / 2, 0), (0.02, 0.02, BZ + 0.02)))
        for sz in (-1, 1):
            e.append(box((sx * BX / 2, 0, sz * BZ / 2), (0.02, BY, 0.02)))
    for sy in (-1, 1):
        for sz in (-1, 1):
            e.append(box((0, sy * BY / 2, sz * BZ / 2), (BX, 0.02, 0.02)))
    m.add("rails", "body", EDGE, merge(e))
    # pale face plates on +/-X and -Y, screwed at their edges
    for sx in (-1, 1):
        m.add("plate", "body", PLATE if sx > 0 else PLATE2, box((sx * (BX / 2 + 0.002), 0, 0), (0.004, BY - 0.03, BZ - 0.03)))
    m.add("plate", "body", PLATE2, box((0, -(BY / 2 + 0.002), 0), (BX - 0.03, 0.004, BZ - 0.03)))
    # cells on +Y (four by five) and on the sky face -Z (four by four)
    cells(m, "body-cells", (0, BY / 2 + 0.003, 0), (1, 0, 0), (0, 0, -1), BX - 0.04, BZ - 0.04, 4, 5)
    cells(m, "sky-cells", (0, 0, -(BZ / 2 + 0.003)), (0, 1, 0), (1, 0, 0), BY - 0.04, BX - 0.04, 4, 4)
    # THE EARTH FACE (+Z): a dark plate, the big round patch antenna on a low drum with its rings, two button antennas, a small horn
    m.add("earth-plate", "body", EDGE, box((0, 0, BZ / 2 + 0.003), (BX - 0.02, BY - 0.02, 0.006)))
    ac = V(-0.02, 0.0, BZ / 2 + 0.006)
    top = ac + V(0, 0, 0.025)                      # the patch's face: the drum's rim, the patch and its rings cut from one plane
    m.add("patch-drum", "body", GREY, merge([frustum(ac, top, 0.125, 0.125, 28, caps=False), disc(top, (0, 0, 1), 0.125, 28, r_in=0.12)]))
    m.add("patch", "body", "#D8D2BE", merge([disc(top, (0, 0, 1), r1, 28, r_in=r0) for r0, r1 in ((0.0, 0.034), (0.04, 0.064), (0.07, 0.094), (0.1, 0.12))]))
    m.add("patch-rings", "body", "#8A6A3A", merge([disc(top, (0, 0, 1), r, 28, r_in=r - 0.006) for r in (0.04, 0.07, 0.1)]))
    m.add("patch-feed", "body", GREY, frustum(top - V(0, 0, 0.004), ac + V(0, 0, 0.04), 0.015, 0.008, 10))
    m.add("button", "body", WHITE, merge([frustum((x, y, BZ / 2 + 0.006), (x, y, BZ / 2 + 0.022), 0.018, 0.014, 10) for x, y in ((0.12, 0.12), (0.12, -0.12))]))
    m.add("horn", "body", GREY, frustum((0.12, 0.0, BZ / 2 + 0.006), (0.12, 0.0, BZ / 2 + 0.05), 0.012, 0.028, 4, caps=False))
    # THE WHIP: a long thin dipole from a corner of the Earth face, leaning out
    m.add("whip-base", "body", EDGE, box((-0.125, -0.125, BZ / 2 + 0.006), (0.03, 0.03, 0.03)))
    m.add("whip", "body", "#D9DBD6", rod((-0.125, -0.125, BZ / 2 + 0.02), (-0.45, -0.55, BZ / 2 + 0.85), 0.004, 4))
    m.add("whip2", "body", "#D9DBD6", rod((0.15, -0.15, -BZ / 2 - 0.01), (0.35, -0.5, -BZ / 2 - 0.55), 0.004, 4))
    # small boxes on -Y: the star tracker with its baffle, a GNSS patch, the thruster's nozzle at the sky end
    tracker(m, (-0.07, -BY / 2 - 0.004, -0.08), (0, -1, -0.4), up=(0, 0, 1), r=0.022)
    m.add("gnss", "body", WHITE, box((0.06, -BY / 2 - 0.003, 0.1), (0.06, 0.03, 0.06)))
    m.add("nozzle", "body", GREY, frustum((0.08, 0.08, -BZ / 2 - 0.004), (0.08, 0.08, -BZ / 2 - 0.03), 0.008, 0.015, 8, caps=False))
    # THE TWO PANELS: one hinged at the +Y edge of each +/-X face, swung out to lie 20 degrees off the face's plane, cells on +Y; hinge blocks
    for s in (-1, 1):
        tilt = math.radians(20)
        ud = unit(V(s * math.cos(tilt), -math.sin(tilt), 0))        # along the panel, out from the hinge
        nrm = unit(np.cross(V(0, 0, 1) if s > 0 else V(0, 0, -1), ud))  # the panel's cell side
        if nrm[1] < 0:
            nrm = -nrm
        hinge = V(s * (BX / 2 + 0.01), BY / 2 - 0.01, 0)
        pl, ph = 0.31, BZ - 0.02
        pc = hinge + ud * (pl / 2 + 0.01)
        R = np.column_stack([ud, V(0, 0, 1), unit(np.cross(ud, V(0, 0, 1)))])
        if R[:, 2][1] < 0:
            R = np.column_stack([ud, V(0, 0, -1), unit(np.cross(ud, V(0, 0, -1)))])
        m.add("panel-frame", "body", "#D8DADC", box(pc, (pl, ph, 0.012), R, faces="xXyY"))
        cells(m, "panel-cells", pc + R[:, 2] * 0.006, ud, R[:, 1], pl - 0.03, ph - 0.03, 4, 6, border=0.015, border_col="#D8DADC")
        m.add("panel-back", "body", "#3A3F48", grid(pc - R[:, 2] * 0.006, R[:, 1], ud, pl, ph))
        m.add("hinge", "body", EDGE, merge([box(hinge + V(0, 0, z), (0.03, 0.02, 0.04)) for z in (-0.12, 0.12)]))
    return palette(m, {(None, "#1E2025"): EDGE, (None, "#2E3238"): EDGE, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL, (None, "#D9DBD6"): WHITE,
                       (None, "#3A3F48"): EDGE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
