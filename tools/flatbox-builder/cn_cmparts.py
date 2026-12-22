"""Shared parts for the Chinese commercial and university small satellites of models/cn-gov 10 and 11 (Zhuhai-1, Xingyun-2, Hongyan,
Guangchuan, MinoSpace's Taijing and Tianyan, HEAD, the CAMSAT Xiwang craft...): one detailed small-satellite body and the payloads
these craft are published to carry. Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

`smallsat` draws a real small bus, not a box with wings: the crinkled blanket in taped panels with its edge rails, harness, equipment
boxes and lugs (cn_eoparts.body), a radiator with its joint lines, thrusters, an adapter ring, star trackers and a sun sensor, whips,
and the wings of cn_syparts (framed panels, a drive and a V yoke). Each payload is a function of its own below."""
import math

import numpy as np

import flib
from flib import V, box, frustum, disc, rod, merge, blanket_box, tracker, FOIL_GOLD, FOIL_SILVER, FOIL_BLACK
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e

PORT = e.PORT


def smallsat(m, sx, sy, sz, foil=FOIL_GOLD, top=FOIL_SILVER, seed=301, wings=(2, 0.6, 0.5), cells=(5, 4), yoke=0.2, wing_z=0.0,
             radiator_face=True, trackers=1, whips=2, ring_r=None):
    e.body(m, sx, sy, sz, foil=foil, faces="xXyYz", seed=seed, top=top)
    zt, zb = sz / 2, -sz / 2
    if radiator_face:
        radiator(m, V(0, -sy / 2 - 0.045, -0.05 * sz), (0, -1, 0), (1, 0, 0), sx * 0.7, sz * 0.55, nl=4)
    rr = ring_r if ring_r is not None else min(sx, sy) * 0.32
    ring(m, zb - 0.02, rr, 0.05 + 0.05 * min(1.0, sx))
    thrusters(m, [V(a * (sx / 2 - 0.06), b * (sy / 2 - 0.06), zb - 0.02) for a in (-1, 1) for b in (-1, 1)], (0, 0, -1), r=0.008 + 0.006 * sx)
    for k in range(trackers):
        tracker(m, V(-sx * 0.32 + k * 0.12 * min(1.0, sx), -sy * 0.32, zt), (-0.3, -0.3, 1), r=0.012 + 0.028 * min(1.0, sx, sy))
    sensor(m, V(sx / 2 + 0.01, sy * 0.25, sz * 0.25), (1, 0, 0.2), r=0.02 + 0.015 * min(1.0, sx))
    for k in range(whips):
        a = 1 if k == 0 else -1
        whip(m, V(a * (sx / 2 - 0.05), a * (sy / 2 - 0.05), zb if k else zt), (0.3 * a, 0.3 * a, -1 if k else 1), 0.25 + 0.25 * min(1.0, sx))
    n, plen, pw = wings
    if n:
        for s in (-1, 1):
            wing(m, s, s * sx / 2, n, plen, pw, cells, z=wing_z, yoke=yoke, sada_r=0.03 + 0.03 * min(1.0, sx))


def camera(m, c, r, length, axis=(0, 0, 1), tube="#C5CCD6"):
    """An Earth-looking camera on its mount: a short pedestal, the barrel with its sunshade and the dark aperture."""
    c = V(c)
    m.add("cam-mount", "body", GREY, box(c + V(0, 0, 0.02), (r * 2.4, r * 2.4, 0.04)))
    e.barrel(m, "camera", c + V(0, 0, 0.04), axis, r, length, tube=tube, lip=r * 0.9)


def telescope(m, c, r, length):
    """A large optical telescope standing on the Earth face: the tube in black film with its baffle rings and the dark aperture."""
    c = V(c)
    m.add("tel-tube", "body", "#2A2D33", frustum(c, c + V(0, 0, length), r, r, 24))
    m.add("tel-ring", "body", GREY, merge([frustum(c + V(0, 0, length * f), c + V(0, 0, length * f + 0.03), r * 1.06, r * 1.06, 24) for f in (0.15, 0.5, 0.85)]))
    m.add("tel-hood", "body", "#1E2126", frustum(c + V(0, 0, length), c + V(0, 0, length + r * 0.6), r * 1.04, r * 1.12, 24, caps=False))
    m.add("tel-port", "mirror", PORT, disc(c + V(0, 0, length + 0.03), (0, 0, 1), r * 0.92, 24))


def phased_array(m, c, su, sv, rows, cols, n=(0, 0, 1), u=(1, 0, 0)):
    """A flat phased-array antenna face: the frame, the grey radome tiles and the gaps between them, flush (flib.flush_cells)."""
    c, n, u = V(c), flib.unit(V(n)), flib.unit(V(u))
    v = np.cross(n, u)
    m.add("array-back", "body", DARK, box(c - n * 0.03, (su, sv, 0.05), np.column_stack([u, v, n])))
    cells, lines, border = flib.flush_cells(c, u, v, su, sv, (cols, rows), 0.012, 0.03)
    m.add("array-tile", "body", "#B9BEC6", cells)
    m.add("array-gap", "body", "#6C737E", merge([p for p in (lines, border) if p is not None]))


def laser_terminal(m, c, r=0.07):
    """A laser communication terminal: the base, the two-axis gimbal and the telescope head with its dark window."""
    c = V(c)
    m.add("lct-base", "body", GREY, frustum(c, c + V(0, 0, 0.05), r * 1.2, r * 1.1, 14))
    m.add("lct-yoke", "body", "#D7DBDF", box(c + V(0, 0, 0.05 + r * 0.6), (r * 1.0, r * 0.5, r * 1.2)))
    m.add("lct-head", "body", WHITE, frustum(c + V(-r * 0.6, 0, 0.05 + r * 1.2), c + V(r * 0.9, 0, 0.05 + r * 1.2), r * 0.75, r * 0.75, 14))
    m.add("lct-window", "mirror", PORT, disc(c + V(r * 0.9 + 0.006, 0, 0.05 + r * 1.2), (1, 0, 0), r * 0.6, 14))


def patch_panel(m, c, su, sv, rows, cols, colour="#E6E8E6"):
    """A plate of patch antennas on the Earth face: the plate and its square patches standing just off it."""
    c = V(c)
    m.add("patch-plate", "body", "#8E959F", box(c, (su, sv, 0.03)))
    p = []
    for i in range(cols):
        for j in range(rows):
            p.append(box(c + V((i + 0.5) / cols * su - su / 2, (j + 0.5) / rows * sv - sv / 2, 0.022), (su / cols * 0.6, sv / rows * 0.6, 0.012)))
    m.add("patch", "body", colour, merge(p))


def body_cells(m, c, n, u, su, sv, cells, label="body-cells"):
    """Solar cells fixed on a wall: the cell field cut flush in its frame (a small craft's body-mounted array)."""
    c, n, u = V(c), flib.unit(V(n)), flib.unit(V(u))
    v = np.cross(n, u)
    cl, lines, border = flib.flush_cells(c, u, v, su, sv, cells, 0.008, 0.02)
    m.add(label, "body", "#24386E", cl)
    m.add(label + "-frame", "body", "#2A2D33", merge([p for p in (lines, border) if p is not None]))


PALETTE = {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
           (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#B9BEC6", (None, "#D2D5D8"): "#E2E5E8", (None, "#E9EBEE"): "#E2E5E8",
           (None, "#6C737E"): "#8E959F"}


def hexbody(m, r, length, foil=FOIL_GOLD, seed=451, ends=FOIL_SILVER):
    """A hexagonal-prism bus along Z (`r` the corner radius, `length` along Z): the core, a crinkled blanket on each of the six walls,
    the ends in their own film, and rails at the six corner edges standing off the walls."""
    a = r * math.cos(math.pi / 6)  # the walls' distance from the axis
    s = r  # a wall's width
    m.add("structure", "body", DARK, frustum(V(0, 0, -length / 2 + 0.01), V(0, 0, length / 2 - 0.01), r - 0.012, r - 0.012, 6))
    for k in range(6):
        t = (k + 0.5) * math.pi / 3
        n = V(math.cos(t), math.sin(t), 0)
        u = V(-math.sin(t), math.cos(t), 0)
        flib.blanket(m, "blanket", n * a, u, (0, 0, 1), s, length, foil, seed=seed + k, cut=0.24, crinkle=0.018, panels=(1, 3))
    for zz, sg in ((length / 2 + 0.012, 1), (-length / 2 - 0.012, -1)):
        m.add("end-core", "body", "#2E3238", frustum(V(0, 0, zz - sg * 0.01), V(0, 0, zz), r * 0.995, r * 0.995, 6, caps=True))
    rails = []
    for k in range(6):
        t = k * math.pi / 3
        rails.append(rod(V((r + 0.03) * math.cos(t), (r + 0.03) * math.sin(t), -length / 2), V((r + 0.03) * math.cos(t), (r + 0.03) * math.sin(t), length / 2), 0.018, 6))
    m.add("edge-rail", "body", "#D7DBDF", merge(rails))
    # the dress: a radiator with its joint lines on the -Y wall, two equipment boxes in film on the +Y wall, a harness run with clips
    radiator(m, V(0, -a - 0.045, -length * 0.08), (0, -1, 0), (1, 0, 0), s * 0.75, length * 0.55, nl=5)
    from flib import harness, FOIL_SILVER as SIL
    for k, z in enumerate((-length * 0.2, length * 0.18)):
        c = V(0.0 + (k - 0.5) * s * 0.3, a + 0.015 + 0.06, z)
        m.add("equip-core", "body", DARK, box(c, (0.2, 0.1, 0.16)))
        blanket_box(m, "equip-film", c, (0.22, 0.12, 0.18), SIL, faces="xXYzZ", seed=seed + 20 + k, cut=0.2, crinkle=0.006, panels=(1, 1))
    t = 1.5 * math.pi / 3
    n = V(math.cos(t + math.pi / 3), math.sin(t + math.pi / 3), 0)
    harness(m, [n * (a + 0.025) + V(0, 0, -length / 2 + 0.1), n * (a + 0.025) + V(0, 0, length / 2 - 0.1)], 0.012, "#C9C6BC")
    return a
