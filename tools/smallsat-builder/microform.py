"""Small-satellite FORMS (smallsat batch, 2026-12-22): the kind of thing, not any one craft, for the satellites J. McDowell's GCAT (satcat.tsv of
2026-12-20, CC BY 4.0) describes only by a shape word and three sizes, and that no picture or family model reaches: "Box", "Box + 2 pan",
"Box + 4 pan", "Cyl". One file a shape word and size class, on the part library of tools/stage-builder/lib.py.

SIZE CLASSES, from GCAT's own Length and Diameter (the larger of the two): s under 0.45 m, m 0.45 to 1.2 m, l 1.2 m and over. Each class is
drawn at a typical size inside its range (s 0.35 m, m 0.8 m, l 1.6 m); the card says "drawn as <name> - the kind of thing, not this exact one".
WHAT IS OURS: everything below the shape word and the class: the proportions, the foil, radiators, cells, antennas, apertures and panel sizes are
the common furniture of a small satellite, placed so the form reads as a satellite of that kind. No logo, flag or lettering.
Cells, foil, radiators and patches are faces of their surface or stand at least 4 mm proud (tools/stage-builder/coplanar.py is clean on every form).
Metres, the app's axes: the Earth face on +Z, wings out of the +/-X faces, cells facing +Y.
"""
import numpy as np
import lib
from lib import V

FOIL = "#C9A24A"
FOIL_D = "#A8822F"
WHITE = "#E4E6E8"
ALU = "#B9BEC6"
DARK = "#23262D"
CELL = "#22346A"
SUB = "#454B55"
BACK = "#D8D2C4"
GLASS = "#1E2A40"

SIZES = {"s": 0.35, "m": 0.8, "l": 1.6}
NAMES = {
    "box": "a small satellite of the box kind",
    "box2pan": "a small satellite of the box kind with two solar wings",
    "box4pan": "a small satellite of the box kind with four solar panels",
    "cyl": "a small satellite of the drum kind",
}
SIZE_WORD = {"s": "about 0.35 m across", "m": "about 0.8 m across", "l": "about 1.6 m across"}


def cell_face(m, c, u, v, su, sv, pitch, border):
    """One body face as one plane: cells and the board between them (lib.tiled_face)."""
    nu, nv = max(1, int((su - 2 * border) // pitch)), max(1, int((sv - 2 * border) // pitch))
    cm, gm = lib.tiled_face(c, u, v, su, sv, (nu, nv), pitch * 0.08, border)
    m.add("body-cells", "solar-panel", CELL, cm)
    m.add("body-board", "body", SUB, gm)


def box_body(m, a, cells_on_sides):
    """A box a x 0.85a x 0.9a. Small boxes carry body-mounted cells on four sides; larger ones gold foil with a white radiator on -Y."""
    x, y, z = a, 0.85 * a, 0.9 * a
    t = max(0.004, a * 0.012)  # the rails' and frames' size
    if cells_on_sides:
        m.add("frame", "body", ALU, lib.box((0, 0, 0), (x, y, z), faces="zZ"))
        for sgn in (-1, 1):
            cell_face(m, V(sgn * x / 2, 0, 0), V(0, sgn, 0), V(0, 0, 1), y, z, a * 0.11, a * 0.05)
            cell_face(m, V(0, sgn * y / 2, 0), V(0, 0, 1), V(sgn, 0, 0), z, x, a * 0.11, a * 0.05)
        for sx in (-1, 1):
            for sy in (-1, 1):
                m.add("rails", "body", ALU, lib.box((sx * (x / 2 - t / 2 + 0.004), sy * (y / 2 - t / 2 + 0.004), 0), (t, t, z + 0.008)))
    else:
        m.add("foil", "foil", FOIL, lib.box((0, 0, 0), (x, y, z), crinkle=a * 0.006, seed=3, div=a * 0.12, faces="xXYzZ"))
        # the -Y face: a white radiator in a gold border, one plane
        rad_w, rad_h = x * 0.7, z * 0.7
        m.add("radiator", "body", WHITE, lib.grid((0, -y / 2, 0), (1, 0, 0), (0, 0, 1), rad_w, rad_h))  # u x v = -Y, outward
        for (cx, cz, w, h) in (((x + rad_w) / 4, 0, (x - rad_w) / 2, z), (-(x + rad_w) / 4, 0, (x - rad_w) / 2, z),
                               (0, (z + rad_h) / 4, rad_w, (z - rad_h) / 2), (0, -(z + rad_h) / 4, rad_w, (z - rad_h) / 2)):
            m.add("radiator-edge", "foil", FOIL_D, lib.grid((cx, -y / 2, cz), (1, 0, 0), (0, 0, 1), w, h))
        # no rails: a blanketed box shows none, and the blanket's wrinkles would fight them
    return x, y, z


def earth_face(m, a, x, y, z, big):
    zt = z / 2
    # the instrument: a barrel with a glass puck standing out of its cap
    r = a * (0.16 if big else 0.2)
    m.add("barrel", "body", DARK if big else ALU, lib.frustum((x * 0.15, 0, zt), (x * 0.15, 0, zt + a * 0.12), r, r * 0.95, 20))
    m.add("glass", "body", GLASS, lib.frustum((x * 0.15, 0, zt + a * 0.12 - 0.004), (x * 0.15, 0, zt + a * 0.12 + 0.006), r * 0.8, r * 0.8, 20))
    # a patch antenna and a star-tracker baffle
    m.add("patch", "body", WHITE, lib.box((-x * 0.28, y * 0.22, zt + 0.006), (a * 0.14, a * 0.14, 0.012)))
    m.add("tracker", "body", DARK, lib.frustum((-x * 0.3, -y * 0.25, zt), (-x * 0.33, -y * 0.3, zt + a * 0.1), a * 0.035, a * 0.05, 12))
    if big:
        # a small dish on a short mast
        m.add("mast", "body", ALU, lib.rod((-x * 0.05, -y * 0.3, zt), (-x * 0.05, -y * 0.3, zt + a * 0.18), a * 0.012, 8))
        m.add("dish", "body", WHITE, lib.dome((-x * 0.05, -y * 0.3, zt + a * 0.18), a * 0.11, axis=(0, 0, -1), nlat=4, nlon=16, height=a * 0.04))


def aft_face(m, a, x, y, z):
    zb = -z / 2
    m.add("sep-ring", "body", ALU, lib.frustum((0, 0, zb), (0, 0, zb - a * 0.05), a * 0.22, a * 0.22, 24))
    # whip antennas from the aft corners
    for sx, sy in ((1, 1), (-1, -1)):
        p = V(sx * x * 0.4, sy * y * 0.4, zb)
        m.add("whips", "foil", ALU, lib.rod(p, p + V(sx * a * 0.25, sy * a * 0.1, -a * 0.45), max(0.0015, a * 0.004), 4))


def wings(m, a, x, y, z, panels, pw, pl):
    """Two wings of `panels` panels pw (out) x pl (along Z) on short yokes from the +/-X faces, cells +Y."""
    for sgn in (-1, 1):
        x0 = sgn * (x / 2 + a * 0.08)
        m.add("yoke", "body", ALU, lib.rod((sgn * (x / 2 + 0.004), 0, 0), (x0, 0, 0), max(0.004, a * 0.015), 8))
        for k in range(panels):
            xc = x0 + sgn * (pw * (k + 0.5) + 0.01 * k)
            for role, col, mesh in lib.cell_panel((xc, 0, 0), (0, 0, 1), (1, 0, 0), pl, pw, (max(2, int(pl / (a * 0.12))), max(2, int(pw / (a * 0.12)))),
                                                  a * 0.01, SUB, cell_col=CELL, thick=max(0.006, a * 0.02), back_col=BACK, border=a * 0.015, flush=True):
                m.add("wing", role, col, mesh)


def four_panels(m, a, x, y, z):
    """Four panels hinged at the +Z edges and opened out and back at 30 degrees, cells facing away from the Earth face (toward -Z)."""
    pl = z * 0.95
    for ang, (ex, ey, w) in ((0, (1, 0, y)), (90, (0, 1, x)), (180, (-1, 0, y)), (270, (0, -1, x))):
        e = V(ex, ey, 0)
        side = np.cross(V(0, 0, 1), e)
        hinge = e * ((x if ex else y) / 2 + 0.006) + V(0, 0, z / 2)
        d = unit_dir = lib.unit(e * np.cos(np.radians(30)) - V(0, 0, np.sin(np.radians(30))))
        c = hinge + d * (pl / 2)
        n = lib.unit(np.cross(side, d))
        if n[2] > 0:  # the cells on the side away from the Earth face
            side = -side
        for role, col, mesh in lib.cell_panel(c, d, side, pl, w * 0.95, (max(2, int(pl / (a * 0.12))), max(2, int(w / (a * 0.12)))), a * 0.01, SUB,
                                              cell_col=CELL, thick=max(0.006, a * 0.02), back_col=BACK, border=a * 0.015, flush=True):
            m.add("panel", role, col, mesh)


def cyl_body(m, a):
    """A drum a across and 0.9a tall, twelve sides of body cells, aluminium decks."""
    r, h, n = a / 2, 0.9 * a, 12
    across = 2 * r * np.cos(np.pi / n)
    side = 2 * r * np.sin(np.pi / n)
    for k in range(n):
        th = 2 * np.pi * (k + 0.5) / n
        nrm = V(np.cos(th), np.sin(th), 0)
        c = nrm * (across / 2)
        u = V(0, 0, 1)
        v = np.cross(nrm, u) * -1
        if np.dot(np.cross(u, v), nrm) < 0:
            v = -v
        cell_face(m, c, u, v, h, side * 0.999, a * 0.1, a * 0.03)
    m.add("decks", "body", ALU, lib.prism((0, 0, -h / 2 - 0.006), (0, 0, 1), n, across + 0.02, 0.006, start=(np.cos(np.pi / n), np.sin(np.pi / n), 0)))
    m.add("decks", "body", ALU, lib.prism((0, 0, h / 2), (0, 0, 1), n, across + 0.02, 0.006, start=(np.cos(np.pi / n), np.sin(np.pi / n), 0)))
    return across, across, h + 0.012


def build_form(form, size):
    a = SIZES[size]
    m = lib.Model(f"{form}-{size}")
    if form == "cyl":
        x, y, z = cyl_body(m, a)
        earth_face(m, a, x * 0.7, y * 0.7, z, False)
        aft_face(m, a, x * 0.7, y * 0.7, z)
        return m
    small = size == "s"
    x, y, z = box_body(m, a, cells_on_sides=small and form != "box4pan")
    earth_face(m, a, x, y, z, size == "l")
    aft_face(m, a, x, y, z)
    if form == "box2pan":
        panels = {"s": 2, "m": 2, "l": 3}[size]
        wings(m, a, x, y, z, panels, x * 0.95, z * 0.95)
    if form == "box4pan":
        four_panels(m, a, x, y, z)
    return m
