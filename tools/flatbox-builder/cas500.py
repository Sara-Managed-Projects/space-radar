"""CAS500, KARI's Compact Advanced Satellite 500 standard bus (forge #174, families): the shared parts of cas500_1.py, cas500_3.py and
cas500_4.py. The payloads differ, so each has a file of its own.

REDRAWN 22 Dec 2026 (the owner's licence rule): the layout is read off KARI's own photographs of the CAS500-1 flight model, published
under the Korea Open Government Licence Type 1 (attribution; commercial use and changes allowed) on Wikimedia Commons, Category:CAS500:
'CAS500-1 (1647)', 'CAS500-1 inspection (1649)', 'transport preparation (1645)', 'thermal vacuum chamber (1306)' and the separation
shock test (1648). Credit: Korea Aerospace Research Institute. The deployed layout (four panels in a cross, white backs to the Earth,
the payload on the Earth end) is read off KARI's own picture of the deployed craft on the banner behind the flight model in
'CAS500-1 (1647)'.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), the four panels spread round the sky end, their cells on -Z.

READ OFF THE PHOTOGRAPHS: a square bus wrapped in copper-coloured blanket with white radiator tiles on its sides; under it (the sky end)
a crinkled skirt with white sun-sensor heads and thruster fittings, and the machined separation ring with its row of pockets; on the
Earth end the payload module, an eight-sided box (a square with its upright corners cut off) in the same copper blanket with the round
dark aperture on its end, star trackers in white hoods at its rim; four square panels, each a near-black board of about 12 x 11 cells
with gold tracks, a gold-taped edge, and a white back with a grid of grey dots; stowed against the bus sides they hinge on springs at
the sky end, so deployed they stand out round the sky end with their backs to the Earth.
PUBLISHED: about 500 kg (KARI; Wikipedia 'CAS500'); four deployable fixed solar arrays.
OURS (no dimensions are published; read off the photographs with the people in them for scale): the bus 1.15 x 1.15 x 0.95 m, the
payload module 1.05 m across its flats and 0.95 m tall, the panels 1.05 x 0.95 m, their 15 degree lean to the sky, the ring 0.78 m.
No coplanar layers: the cells, tracks and border of a panel are cut from its one face (flib.flush_cells); every fitting stands clear.
"""
import math
import flib
from flib import *  # noqa: F401,F403

B, H = 1.15, 0.95           # the bus: square, tall
PA, PH = 1.05, 0.95         # the payload module: across the flats, tall
CH = 0.17                   # the payload module's cut corners
WHITE = "#E6E7E2"
SILVER = "#C3C8CE"
DARK = "#22252B"
CELL = "#1C2436"
TRACK = "#B8964A"
LINE = "#3A3F4A"
BACK = "#E9EAE6"
DOT = "#9EA3AA"
RIM = "#C9A24A"
COPPER = ("#C27A34", "#B56E2E", "#CE8640")


def octagon(a, ch):
    """The payload module's outline: a square `a` across with its corners cut `ch` back, counter-clockwise from +X."""
    h = a / 2
    return [(h, -h + ch), (h, h - ch), (h - ch, h), (-h + ch, h), (-h, h - ch), (-h, -h + ch), (-h + ch, -h), (h - ch, -h)]


def payload_module(m, seed, z0=0.0, height=PH):
    """The eight-sided payload module in copper blanket from z0 up to z0 + height and its top deck. Returns the deck's top z."""
    pts = octagon(PA, CH)
    for i in range(8):
        p, q = V(*pts[i], 0), V(*pts[(i + 1) % 8], 0)
        u = unit(q - p)
        L = float(np.linalg.norm(q - p))
        out = unit(np.cross(u, V(0, 0, 1)))
        flib.blanket(m, "payload-foil", (p + q) / 2 + V(0, 0, z0 + height / 2) + out * 0.008, u, (0, 0, 1), L, height,
                     COPPER, seed=seed + i, panels=(max(1, int(round(L / 0.45))), 2))
    m.add("payload-deck", "body", "#A9662C", plate([V(x, y, z0 + height) for x, y in pts], 0.02))
    return z0 + height + 0.01


def panel(m, k, lean=15.0):
    """Panel k (0..3) out of the bus's side at the sky end: hinged on the bus's lower edge, turned out past square by `lean` degrees,
    cells to the sky (-Z), the white dotted back to the Earth."""
    a = math.radians(90 * k)
    out = V(math.cos(a), math.sin(a), 0)
    side = V(-math.sin(a), math.cos(a), 0)
    L, W, T = 0.95, 1.05, 0.026
    hinge = out * (B / 2 + 0.05) + V(0, 0, -H - 0.02)
    th = math.radians(lean)
    along = unit(out * math.cos(th) - V(0, 0, math.sin(th)))     # from the hinge outward, a little to the sky
    n = unit(np.cross(side, along))                                  # the cell side
    if n[2] > 0:
        n = -n
    c = hinge + along * (L / 2 + 0.03)
    Rm = np.column_stack([along, side, n])
    m.add("panel-edge", "body", RIM, box(c, (L, W, T), Rm, faces="xXyY"))
    # the cell face, cut flush: 11 rows along, 12 across, the border and the gold tracks between
    cm, lm, bm = flib.flush_cells(c + n * (T / 2), along, side, L, W, (11, 12), 0.012, 0.045)
    m.add("cells", "solar-panel", CELL, cm)
    m.add("panel-lines", "body", LINE, lm)
    m.add("panel-border", "body", DARK, bm)
    # the back: white, a field of grey dots cut flush (the dots and the white between them on one plane)
    dots, white = flib.flush_field(c - n * (T / 2), side, along, W, L, 14, 12, margin=0.05, gap=0.05)
    m.add("panel-back", "body", BACK, white)
    m.add("panel-dots", "body", DOT, dots)
    # two spring hinges at the bus's edge and the hold-down cups along the panel's sides
    for w in (-0.36, 0.36):
        p = hinge + side * w
        m.add("hinges", "body", SILVER, box(p + along * 0.02, (0.1, 0.07, 0.05), Rm))
        m.add("hinges", "body", SILVER, rod(p - out * 0.06, p + along * 0.04, 0.012, 6))
    m.add("holddowns", "body", SILVER, merge([box(c + side * (s * (W / 2 + 0.02)) + along * d, (0.06, 0.04, 0.03), Rm)
                                                for s in (-1, 1) for d in (-0.2, 0.25)]))


def bus(m, seed):
    """The bus from z = -H (the sky end) to z = 0 (where the payload module stands), its skirt, ring and four panels."""
    flib.blanket_box(m, "bus-foil", (0, 0, -H / 2), (B, B, H), COPPER, faces="xXyYZ", seed=seed, panels=(2, 2))
    # white radiator tiles on each side (as on the photographs taken before the panels were stowed), with a grey frame
    for k in range(4):
        a = math.radians(90 * k)
        out = V(math.cos(a), math.sin(a), 0)
        side = V(-math.sin(a), math.cos(a), 0)
        c = out * (B / 2 + 0.045) + V(0, 0, -H / 2 + 0.05)          # clear of the blanket's crinkles
        Rm = np.column_stack([side, V(0, 0, 1), out])
        tiles = ((-0.2, 0.18, 0.32, 0.3), (0.2, 0.18, 0.32, 0.3), (-0.2, -0.2, 0.32, 0.36), (0.2, -0.2, 0.32, 0.36))
        for (du, dv, su, sv) in tiles[: 4 if k % 2 == 0 else 3]:
            t_, f_ = flib.flush_field(c + side * du + V(0, 0, dv), side, (0, 0, 1), su, sv, 3, 3, margin=0.02, gap=0.012)
            m.add("radiator", "body", WHITE, t_)
            m.add("radiator-frame", "body", "#B9BCB8", f_)
            m.add("radiator-edge", "body", "#8F9399", box(c + side * du + V(0, 0, dv) - out * 0.02, (su, sv, 0.04), Rm, faces="xXyY"))
        # the bus's corner posts, bare aluminium
        m.add("corner-posts", "body", SILVER, box((out + side) * (B / 2) + V(0, 0, -H / 2), (0.045, 0.045, H)))
    # the sky end: a crinkled skirt, sun-sensor heads and thruster fittings, the separation ring
    flib.blanket(m, "skirt", (0, 0, -H - 0.012), (0, 1, 0), (1, 0, 0), B, B, COPPER, seed=seed + 40, panels=(2, 2), crinkle=0.02)
    for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1)):
        p = V(sx * (B / 2 - 0.16), sy * (B / 2 - 0.16), -H - 0.02)
        m.add("sun-sensors", "body", WHITE, frustum(p, p + V(0, 0, -0.05), 0.06, 0.05, 14))
        m.add("sun-sensor-eye", "body", "#5A5F66", disc(p + V(0, 0, -0.056), (0, 0, -1), 0.03, 10))
        q = V(sx * (B / 2 - 0.05), sy * (B / 2 - 0.3), -H - 0.02)
        m.add("thrusters", "body", SILVER, box(q + V(0, 0, -0.03), (0.06, 0.06, 0.06)))
        m.add("thruster-nozzles", "body", DARK, frustum(q + V(0, 0, -0.06), q + V(0, 0, -0.11), 0.015, 0.03, 8, caps=False))
    z1 = -H - 0.03
    m.add("ring", "body", SILVER, frustum((0, 0, z1), (0, 0, z1 - 0.04), 0.4, 0.4, 32))
    m.add("ring-band", "body", "#B49A5E", frustum((0, 0, z1 - 0.04), (0, 0, z1 - 0.15), 0.39, 0.39, 32, caps=False))
    pockets = []
    for i in range(16):
        t = 2 * math.pi * (i + 0.5) / 16
        d = V(math.cos(t), math.sin(t), 0)
        pockets.append(box(d * 0.396 + V(0, 0, z1 - 0.095), (0.012, 0.1, 0.06), np.column_stack([d, V(-d[1], d[0], 0), V(0, 0, 1)])))
    m.add("ring-pockets", "body", "#3A3A36", merge(pockets))
    m.add("ring-flange", "body", SILVER, torus((0, 0, z1 - 0.15), (0, 0, 1), 0.39, 0.012, 32, 4))
    for k in range(4):
        panel(m, k)
    flib.tracker_clear(m, (0.3, -0.36, -H - 0.03), (0.35, -0.3, -1), up=(1, 0, 0), r=0.032)


def payload_trackers(m, ztop):
    """Two star trackers in white hoods at the payload module's rim (the white cylinders on the photographs)."""
    for sx in (-1, 1):
        p = V(sx * (PA / 2 - 0.06), PA / 2 - 0.2, ztop - 0.08)
        d = unit(V(sx * 0.5, 0.4, 0.8))
        m.add("tracker-hoods", "body", WHITE, frustum(p, p + d * 0.16, 0.05, 0.065, 14, caps=False))
        m.add("tracker-base", "body", RIM, box(p - d * 0.03, (0.12, 0.12, 0.08)))
        m.add("tracker-lens", "mirror", "#12161D", disc(p + d * 0.02, d, 0.045, 12))


MIRROR = "#10141A"


def finish_palette(m):
    """Fold the helpers' and fittings' tones on purpose (13 colours, under the cap of 14): every near-black to DARK, the lenses to one
    MIRROR, the bright golds to TRACK, the tape to the dots' grey, the tracker head to SILVER."""
    fold = {"#1E2025": DARK, "#2E3238": DARK, "#2A2D33": DARK, "#5A5F66": DARK, "#3A3A36": DARK, "#15181D": DARK, "#1E2126": DARK,
            "#1A2230": MIRROR, "#12161D": MIRROR, "#0B0E13": MIRROR, "#9AA1AB": SILVER, "#8F9399": SILVER, "#C9A24A": TRACK,
            "#B49A5E": TRACK, "#8E959F": DOT, "#D9D6CC": WHITE, "#1E2126": DARK}
    return palette(m, {(None, k): v for k, v in fold.items()})
