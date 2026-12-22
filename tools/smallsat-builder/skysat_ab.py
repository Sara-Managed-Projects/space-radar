"""SkySat-A and SkySat-B (smallsat batch, 22 Dec 2026): Skybox Imaging's first two SkySats, SkySat-1 (GCAT 2013-066C, NORAD 39418, Dnepr,
21 Nov 2013) and SkySat-2 (GCAT 2014-037D, NORAD 40072, Dnepr, 8 Jul 2014), the prototypes built in-house by Skybox before the
SSL-built C series (site/models/skysat.glb), on the part library of tools/stage-builder/lib.py. Also `flush_cells` (a cheap flush cell
face, cells and gaps as separate non-overlapping faces of one plane) used by etrss_1.py, prsc_eo1.py and afr_1.py.

WHAT MAKES IT SKYSAT-1/-2 (written down before building, read off Skybox's clean-room photograph and its size-comparison render):
  1. a squat aluminium box, square in section (0.6 m) and only 0.8 m long: no propulsion band (the C series is 15 cm taller with a bare
     aluminium band carrying thrusters; the prototypes have none);
  2. every side face is cells: THREE framed cell panels stacked along the length on each face, each panel a dark-blue grid of about
     8 x 4 cells with pale gaps, a pale frame round each panel and bars between them;
  3. at the aperture end the telescope's round baffle ring (35 cm Ritchey-Chretien) with its dark throat and a secondary on a spider;
  4. the aperture cover, hinged at one edge and opened out flat beside the aperture face: cells on its outer face (the photograph shows
     the open cover standing over the top with a cell grid on it), on its inner face the high-rate dish with its feed on a two-leg bipod
     (the render shows the plate and the dish beside the box).
References, looked at only (nothing traced, nothing shipped; Skybox Imaging, all rights reserved, none public domain or CC):
  - 'solar_test.jpg', Skybox Imaging's photograph of SkySat-1 in its clean room during a solar-array test (cells on the side faces in three
    framed panels, the open cover over the top with its own cells), in the Skybox blog post 'Building the World's Most Capable
    Microsatellites, Part 2' (Terra Bella blog, March 2014), https://terrabellatech.blogspot.com/2014/03/ (read 22 Dec 2026);
  - 'sat_compare.png', Skybox's render of SkySat-1 beside Hubble and GeoEye-2 (blue three-panel faces, the cover plate out beside the
    aperture end with the dish and the bipod), in 'Building the World's Most Capable Microsatellites, Part 1' (28 Feb 2014),
    https://terrabellatech.blogspot.com/2014/02/ (read 22 Dec 2026);
  - 'vibe_test_circlecrop.jpg' in the March 2014 post (the bare aluminium structure on the shaker), for the box's proportions.
Sizes: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): SkySat A 90 kg, SkySat B 82 kg, length 0.8 m, diameter 0.6 m, 'Box'.
The 0.6 x 0.6 x 0.8 m box is GCAT's; it is also the C series' 0.95 m less the '15 cm' the project's skysat.glb notes record for the
prototypes. The telescope's 35 cm aperture is Skybox's published figure (as recorded with skysat.glb).
WHAT IS OURS: the cell counts (8 x 4 a panel, read off the photograph), the frame widths, the cover's size (0.56 m square), the dish's size
(0.36 m) and depth, the bipod, the aperture ring's 0.46 m, the launcher ring under the craft, which edge the cover hinges on (+X, as on
skysat.glb), and the cover drawn opened out flat (the render) rather than standing up (the clean-room test).
Metres, the app's axes: the aperture (Earth face) +Z, the long axis Z, the cover opened out beyond +X, cells on all four side faces.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "skysat-ab"

ALU = "#B8BDC4"         # the aluminium structure, deck and rails
FRAME = "#C9CED6"       # the pale panel frames and the gaps between cells
CELL = "#22336B"        # the dark-blue cells
DARK = "#16181D"        # baffle throat, ports
WHITE = "#E4E6E8"       # the secondary mirror's face, the feed
GOLD = "#C7A452"        # the dish and the bipod
RING = "#8C7B43"        # the launcher ring under the craft
GREY = "#6E747D"        # brackets, the cover's hinges, the spider


def flush_cells(c, u, v, su, sv, bands_u, bands_v):
    """A FLUSH face centred on c (normal u x v), cut into bands along u and along v: each band (length, is_cell). Cells are where a u-band
    and a v-band are both cell bands; everything else is the frame, drawn as full-width strips for each non-cell v-band and short pieces
    inside each cell row, so the frame costs few triangles. Cells and frame are separate faces of one plane: nothing lies on anything.
    The bands are scaled to fill su and sv. Returns (cells mesh, frame mesh)."""
    c, u, v = V(c), lib.unit(u), lib.unit(v)

    def edges(bands, s):
        tot = sum(b[0] for b in bands)
        xs, x = [], -s / 2
        for ln, k in bands:
            xs.append((x, x + ln * s / tot, k))
            x += ln * s / tot
        return xs
    eu, ev = edges(bands_u, su), edges(bands_v, sv)
    cells, frame = [], []
    for v0, v1, kv in ev:
        hv = v1 - v0
        if not kv:
            frame.append(lib.grid(c + v * (v0 + hv / 2), u, v, su, hv))
            continue
        run = None
        for u0, u1, ku in eu:
            if ku:
                cells.append(lib.grid(c + u * ((u0 + u1) / 2) + v * (v0 + hv / 2), u, v, u1 - u0, hv))
                if run:
                    frame.append(lib.grid(c + u * ((run[0] + run[1]) / 2) + v * (v0 + hv / 2), u, v, run[1] - run[0], hv))
                    run = None
            else:
                run = (run[0] if run else u0, u1)
        if run:
            frame.append(lib.grid(c + u * ((run[0] + run[1]) / 2) + v * (v0 + hv / 2), u, v, run[1] - run[0], hv))
    return lib.merge(cells), lib.merge(frame)


def bands(n, cell, gap, border):
    """n cells of length `cell` with `gap` between them and `border` at both ends: a band list for flush_cells."""
    out = [(border, False)]
    for i in range(n):
        out.append((cell, True))
        if i < n - 1:
            out.append((gap, False))
    out.append((border, False))
    return out


class P:
    W, L = 0.60, 0.80          # box: square section, length (GCAT)
    PANELS, COLS, ROWS = 3, 8, 4
    AP_R = 0.23                # aperture ring outer radius
    COVER = 0.56               # the cover plate, square
    DISH_R, DISH_D = 0.18, 0.045


def body(m, p):
    w, L = p.W, p.L
    # the box with its two ends; the side faces are the cell faces below (no other face under them)
    m.add("deck", "body", ALU, lib.box((0, 0, 0), (w, w, L), faces="zZ"))
    # each side face: three framed panels stacked along Z, each 8 x 4 cells
    vb = [(0.022, False)]
    for k in range(p.PANELS):
        vb.append((0.012, False))
        for r in range(p.ROWS):
            vb.append((0.052, True))
            if r < p.ROWS - 1:
                vb.append((0.006, False))
        vb.append((0.012, False))
        if k < p.PANELS - 1:
            vb.append((0.018, False))
    vb.append((0.022, False))
    ub = [(0.022, False)] + bands(p.COLS, 0.062, 0.006, 0.012) + [(0.022, False)]
    cells, frames = [], []
    for k in range(4):
        a = k * math.pi / 2
        n = V(math.cos(a), math.sin(a), 0)
        t = V(-math.sin(a), math.cos(a), 0)
        cm, fm = flush_cells(n * (w / 2), t, V(0, 0, 1), w, L, ub, vb)
        cells.append(cm)
        frames.append(fm)
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("frames", "body", FRAME, lib.merge(frames))
    # corner rails, standing 8 mm off both faces and 6 mm past both ends
    rails = [lib.box((sx * w / 2, sy * w / 2, 0), (0.016, 0.016, L + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", ALU, lib.merge(rails))


def aperture(m, p):
    """The telescope's baffle ring on the +Z deck: a raised ring, a dark throat, the secondary on a four-leg spider."""
    z = p.L / 2
    R = p.AP_R
    # the raised ring: outer wall, top, inner wall down to 3 cm over the deck (one lathe, every face outward), then the dark throat
    # tapering in below it to a dark floor 4 mm over the deck (no face of one colour lies over a face of the other)
    m.add("ap-ring", "body", FRAME, lib.lathe((0, 0, z), (0, 0, 1), [(0.0, R), (0.045, R), (0.045, R - 0.03), (0.03, R - 0.03)], 32))
    wall = lib.lathe((0, 0, z), (0, 0, 1), [(0.03, R - 0.03), (0.004, R - 0.05)], 32)
    m.add("ap-inner", "body", DARK, lib.merge([wall, lib.disc((0, 0, z + 0.004), (0, 0, 1), R - 0.05, 32)]))
    legs = [lib.box((0, 0, z + 0.03), (2 * (R - 0.03), 0.008, 0.006), lib.rot((0, 0, 1), 45 + 90 * k)) for k in range(2)]
    m.add("spider", "body", GREY, lib.merge(legs))
    m.add("secondary", "body", GREY, lib.frustum((0, 0, z + 0.012), (0, 0, z + 0.042), 0.055, 0.055, 18, caps=False))
    m.add("secondary-face", "body", WHITE, lib.disc((0, 0, z + 0.042), (0, 0, 1), 0.055, 18))
    # small parts on the deck: a GPS patch, a sun sensor, two harness boxes
    s = p.W / 2 - 0.06
    m.add("deck-parts", "body", GREY, lib.merge([lib.box((-s, -s, z + 0.012), (0.07, 0.07, 0.024)),
                                                  lib.box((-s, s, z + 0.01), (0.05, 0.09, 0.02)),
                                                  lib.box((s - 0.02, -s, z + 0.01), (0.04, 0.04, 0.02))]))
    m.add("gps", "body", WHITE, lib.box((-s, -s, z + 0.027), (0.05, 0.05, 0.006)))


def cover(m, p):
    """The aperture cover, opened out flat beyond the +X edge of the deck: cells on its -Z (outer) face, the dish and bipod on +Z."""
    z = p.L / 2
    C, th = p.COVER, 0.024
    xc = p.W / 2 + 0.03 + C / 2
    zc = z + 0.01
    # the plate's sides and +Z face in pale aluminium, its -Z face cells (flush)
    m.add("cover", "body", ALU, lib.box((xc, 0, zc), (C, C, th), faces="xXyYZ"))
    ub = bands(7, 0.066, 0.006, 0.02)
    cm, fm = flush_cells((xc, 0, zc - th / 2), (0, 1, 0), (1, 0, 0), C, C, ub, ub)   # normal (0,1,0) x (1,0,0) = -Z
    m.add("cover-cells", "solar-panel", CELL, cm)
    m.add("cover-frame", "body", FRAME, fm)
    # two hinges spanning the gap to the deck's edge
    m.add("hinges", "body", GREY, lib.merge([lib.box((p.W / 2 + 0.015, sy * 0.18, z + 0.004), (0.05, 0.05, 0.03)) for sy in (-1, 1)]))
    # the dish: a shallow bowl (outside and inside) on a seat, the feed on a two-leg bipod over its middle
    zt = zc + th / 2
    prof = [(0.0, 0.0)] + [(p.DISH_D * (k / 6) ** 2 + 0.012, p.DISH_R * k / 6) for k in range(1, 7)]
    prof[0] = (0.012, 0.0001)
    outer = lib.lathe((xc, 0, zt), (0, 0, 1), prof, 24)
    inner = (outer[0] + V(0, 0, 0.008), outer[1][:, ::-1])   # the bowl 8 mm thick (3 mm let the two faces speckle)
    m.add("dish", "body", GOLD, lib.merge([outer, inner]))
    m.add("dish-seat", "body", GREY, lib.frustum((xc, 0, zt), (xc, 0, zt + 0.012), 0.05, 0.04, 14))
    top = V(xc, 0, zt + 0.2)
    legs = [lib.rod(V(xc + sx * (p.DISH_R - 0.01), 0, zt + p.DISH_D + 0.012), top, 0.006, 6) for sx in (-1, 1)]
    m.add("bipod", "body", GOLD, lib.merge(legs))
    m.add("feed", "body", WHITE, lib.frustum(top + V(0, 0, 0.01), top - V(0, 0, 0.045), 0.03, 0.018, 14))


def base(m, p):
    """The -Z end: the launcher interface ring and its flange."""
    z = -p.L / 2
    m.add("ring", "body", RING, lib.merge([lib.frustum((0, 0, z), (0, 0, z - 0.05), 0.2, 0.2, 32, caps=False),
                                            lib.disc((0, 0, z - 0.05), (0, 0, -1), 0.215, 32, r_in=0.17),
                                            lib.frustum((0, 0, z - 0.05), (0, 0, z - 0.06), 0.215, 0.215, 32, caps=False)]))
    m.add("ring-in", "body", DARK, lib.disc((0, 0, z - 0.004), (0, 0, -1), 0.17, 24))


def build():
    m = Model("skysat-ab")
    body(m, P)
    aperture(m, P)
    cover(m, P)
    base(m, P)
    return m
