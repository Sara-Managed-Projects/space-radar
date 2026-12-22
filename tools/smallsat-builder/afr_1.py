"""AFR-1, 'ABA First Runner' (smallsat batch, 22 Dec 2026): the first satellite of Azista BST Aerospace (ABA, Ahmedabad; the Indo-German joint
venture of Azista Industries and Berlin Space Technologies), an 80 kg optical Earth-observation microsatellite launched 12 Jun 2023 on SpaceX's
Transporter-8 (Falcon 9, Vandenberg) and deployed by Exolaunch from a CarboNIX separation system (GCAT 2023-084AJ, NORAD 56964, GCAT name
'ABA First Runner', owner AZBST), on the part library of tools/stage-builder/lib.py. (The launch is Transporter-8, not -9: GCAT's 2023-084 is
12 Jun 2023, and Exolaunch's and ABA's releases both name Transporter-8.)

WHAT MAKES IT AFR (written down before building, read off ABA's photograph of the flight unit and Exolaunch's integration photograph):
  1. a black box (black-anodised isogrid panels, triangular pockets, a seam round its middle) with silver screw heads along the edges;
  2. one broad face covered all over in body-mounted cells; on a long side face the lower half a row of long vertical cell strings with copper
     edge strips, the upper half bare isogrid with a round dark port;
  3. on one end face, upper half: two star trackers side by side, black cylinders on standoff rods, their sun-shades wrapped in silver foil
     edged in gold, looking out over the end;
  4. on the same end face, lower half: a square of four round white/grey patch antennas and a square of four white stub antennas
     (short cylinders on flanges);
  5. the CarboNIX separation ring under the box, on the face opposite the full cell face.
References, looked at only (nothing traced, nothing shipped; all rights reserved by their owners; none is public domain or CC):
  - 'Azista_BST_First_Runner.jpg', ABA's photograph of the flight unit composited on a star field, in ABA's press release 'Azista BST
    Aerospace rolls out maiden satellite from its mass manufacturing factory' (PR Newswire, 12 Jun 2023),
    https://mma.prnewswire.com/media/2098693/Azista_BST_First_Runner.jpg (release:
    https://www.prnewswire.com/in/news-releases/azista-bst-aerospace-rolls-out-maiden-satellite-from-its-mass-manufacturing-factory-301848054.html);
  - 'afr.jpg', the same release: AFR in the Falcon 9 fairing stack, https://mma.prnewswire.com/media/2098694/afr.jpg (too small to use);
  - Exolaunch, 'Exolaunch Deploys the First Indo-German Satellite for Azista BST Aerospace on SpaceX's Transporter-8 Mission' (July 2023),
    https://exolaunch.com/news_91.html, photograph 'news91_2.jpg' (AFR-1 on its CarboNIX at Vandenberg with the teams; credit
    'SpaceX, Exolaunch and Azista BST Aerospace'): the full cell face on top, the ring under the box, the end face's fit.
All read 22 Dec 2026.
Sizes: 80 kg (ABA's release; Exolaunch; GCAT). GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026) gives 0.6 x 1.0 x 1.0 m, every figure flagged
'?', 'Box + Pan'; the photographs show no deployed panel. No published dimension of the box was found.
WHAT IS OURS: the box's size, 0.75 x 0.55 x 0.50 m, read as ratios off the two photographs (the long face about 1.35 x the end face's width,
the end face about as tall as it is wide less a tenth) and scaled so an 80 kg microsatellite of the CarboNIX class fits the people beside it
in Exolaunch's photograph; which face looks at the Earth (no picture shows a lens: we put the camera's aperture on the separation face, beside
the ring, and the full cell face away from the Earth); the faces no picture shows (the other end and the other long face: drawn as bare
isogrid); cell counts, the isogrid drawn as a square pocket grid, and every small part's size.
Metres, the app's axes: the separation face (camera aperture, ring) on +Z toward the Earth, the full cell face on -Z, the long axis X, the
long face with the cell strings on +Y, the end face with the star trackers and antennas on +X.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
from skysat_ab import flush_cells, bands  # noqa: E402

FILE = "afr-1"

POCKET = "#141518"      # isogrid pockets, black anodised
RIB = "#2F3238"         # isogrid ribs, the seam band, rails
CELL = "#27324A"        # cells: dark blue-grey (they read grey-blue in the photographs)
CGAP = "#6A707B"        # gaps between cells
COPPER = "#B0643A"      # copper edge strips of the cell strings
FOIL = "#C9CCD0"        # star-tracker shades: silver foil
FGOLD = "#C9A245"       # gold foil edge tape, the separation ring
WHITE = "#E3E4E2"       # patch antennas, stub antennas
GREY = "#9EA3AA"        # grey patches, flanges, screws
DARK = "#08090B"        # the lens

LX, WY, HZ = 0.75, 0.55, 0.50


def isogrid(c, u, v, su, sv, nu, nv, rib=0.012, border=0.02, seam=False):
    """A flush isogrid face: square pockets (POCKET) between ribs (RIB). seam adds a wider rib across the middle (along u)."""
    bu = bands(nu, 1.0, rib / ((su - 2 * border - (nu - 1) * rib) / nu), border / ((su - 2 * border - (nu - 1) * rib) / nu))
    bv = bands(nv, 1.0, rib / ((sv - 2 * border - (nv - 1) * rib) / nv), border / ((sv - 2 * border - (nv - 1) * rib) / nv))
    if seam and nv % 2 == 0:
        k = 1 + 2 * (nv // 2) - 1     # the gap band in the middle
        bv[k] = (bv[k][0] * 2.5, False)
    return flush_cells(c, u, v, su, sv, bu, bv)


def body(m):
    pk, rb = [], []
    hx, hy, hz = LX / 2, WY / 2, HZ / 2
    # -Y long face and -X end face: bare isogrid (no picture shows them)
    for c, u, v, su, sv, nu, nv in (((0, -hy, 0), (1, 0, 0), (0, 0, 1), LX, HZ, 9, 6),
                                    ((-hx, 0, 0), (0, -1, 0), (0, 0, 1), WY, HZ, 7, 6)):
        a, b = isogrid(c, u, v, su, sv, nu, nv, seam=True)
        pk.append(a); rb.append(b)
    # +Y long face: the upper half (toward -Z) isogrid, the lower half (toward +Z) a cell field
    a, b = isogrid((0, hy, -hz / 2), (-1, 0, 0), (0, 0, 1), LX, hz, 9, 3)
    pk.append(a); rb.append(b)
    # cell field: 14 long strings side by side (each one cell wide and two tall), copper strips at both ends
    vb = [(0.014, False)] + bands(2, 0.09, 0.006, 0.0)[1:-1] + [(0.014, False)]
    cu0 = 0.042                       # at each end of the field: a copper strip (12 mm) and a rib
    cells_w = LX - 2 * cu0
    cm, gm = flush_cells((0, hy, hz / 2), (-1, 0, 0), (0, 0, 1), cells_w, hz,
                         bands(14, 0.044, 0.004, 0.006), vb)
    m.add("cells-y", "solar-panel", CELL, cm)
    m.add("cell-gaps", "body", CGAP, gm)
    cop, rib_end = [], []
    for s in (-1, 1):
        x = s * (cells_w / 2 + 0.006)
        cop.append(lib.grid((x, hy, hz / 2), (0, 0, 1), (1, 0, 0), hz, 0.012))
        rib_end.append(lib.grid((s * (LX / 2 - (cu0 - 0.012) / 2), hy, hz / 2), (0, 0, 1), (1, 0, 0), hz, cu0 - 0.012))
    m.add("copper", "body", COPPER, lib.merge(cop))
    rb += rib_end
    # +X end face: isogrid all over (the antennas and trackers stand on it)
    a, b = isogrid((hx, 0, 0), (0, 1, 0), (0, 0, 1), WY, HZ, 7, 6, seam=True)
    pk.append(a); rb.append(b)
    # +Z (Earth, separation face): isogrid; -Z: the full cell face
    a, b = isogrid((0, 0, hz), (1, 0, 0), (0, 1, 0), LX, WY, 9, 7)
    pk.append(a); rb.append(b)
    cm, gm = flush_cells((0, 0, -hz), (0, 1, 0), (1, 0, 0), WY, LX, bands(6, 0.08, 0.006, 0.018), bands(10, 0.065, 0.006, 0.018))
    m.add("cells-top", "solar-panel", CELL, cm)
    m.add("cell-gaps", "body", CGAP, gm)
    m.add("pockets", "body", POCKET, lib.merge(pk))
    m.add("ribs", "body", RIB, lib.merge(rb))
    # edge rails (8 mm proud of both faces) and screw heads along the top edges
    e = 0.016
    rails = [lib.box((0, sy * hy, sz * hz), (LX + e, e, e)) for sy in (-1, 1) for sz in (-1, 1)]
    rails += [lib.box((sx * hx, 0, sz * hz), (e, WY + e, e)) for sx in (-1, 1) for sz in (-1, 1)]
    rails += [lib.box((sx * hx, sy * hy, 0), (e, e, HZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RIB, lib.merge(rails))
    screws = [lib.frustum((x, sy * (hy + 0.008), -hz), (x, sy * (hy + 0.008), -hz - 0.012), 0.005, 0.005, 6) for x in np.linspace(-hx + 0.05, hx - 0.05, 8) for sy in (-1, 1)]
    m.add("screws", "body", GREY, lib.merge(screws))
    # the round dark port on the +Y face's isogrid half, near the +X end
    p0 = V(hx - 0.16, hy, -hz / 2)
    m.add("port-rim", "body", RIB, lib.frustum(p0, p0 + V(0, 0.02, 0), 0.05, 0.05, 18, caps=False))
    m.add("port", "body", DARK, lib.disc(p0 + V(0, 0.012, 0), (0, 1, 0), 0.05, 18))


def end_fit(m):
    """+X end face: two foil-shaded star trackers on standoffs (upper half, toward -Z), four patches and four stubs (lower half)."""
    hx, hz = LX / 2, HZ / 2
    bodies, rods, shades, tape = [], [], [], []
    for y in (-0.19, -0.045):
        base = V(hx + 0.01, y, -hz * 0.55)
        d = lib.unit(V(1, 0, -0.18))
        bodies.append(lib.frustum(base, base + d * 0.13, 0.065, 0.065, 18, caps=True))
        for a in (45, 135, 225, 315):
            off = V(0, math.cos(math.radians(a)), math.sin(math.radians(a))) * 0.072
            rods.append(lib.rod(base + off, base + off + d * 0.15, 0.005, 5))
        f = base + d * 0.13
        shades.append(lib.frustum(f, f + d * 0.035, 0.07, 0.074, 18, caps=False))
        shades.append(lib.disc(f + d * 0.035, d, 0.074, 18))
        tape.append(lib.torus(f + d * 0.036, d, 0.074, 0.005, 18, 4))
    m.add("trackers", "body", POCKET, lib.merge(bodies))
    m.add("standoffs", "body", GREY, lib.merge(rods))
    m.add("tracker-shades", "foil", FOIL, lib.merge(shades))
    m.add("tracker-tape", "body", FGOLD, lib.merge(tape))
    # a black electronics box beside the trackers
    m.add("box", "body", RIB, lib.box((hx + 0.02, 0.17, -hz * 0.55), (0.04, 0.12, 0.14)))
    # four round patches (two grey, two white) and four white stubs
    pw, pg, st, fl = [], [], [], []
    for k, (y, z) in enumerate(((0.205, 0.08), (0.205, 0.19), (0.1, 0.08), (0.1, 0.19))):
        r = 0.042 if k < 2 else 0.048
        q = V(hx + 0.008, y, z)
        (pg if k < 2 else pw).append(lib.frustum(q - V(0.008, 0, 0), q + V(0.008, 0, 0), r, r, 18))
    for y in (-0.07, -0.17):
        for z in (0.09, 0.19):
            q = V(hx, y, z)
            fl.append(lib.frustum(q, q + V(0.012, 0, 0), 0.034, 0.034, 14))
            st.append(lib.frustum(q + V(0.012, 0, 0), q + V(0.07, 0, 0), 0.024, 0.024, 14))
    m.add("patches-white", "body", WHITE, lib.merge(pw + st))
    m.add("patches-grey", "body", GREY, lib.merge(pg + fl))


def earth_face(m):
    """+Z: the CarboNIX separation ring and the camera's aperture beside it."""
    hz = HZ / 2
    m.add("sep-ring", "body", FGOLD, lib.merge([lib.frustum((-0.06, 0, hz + 0.004), (-0.06, 0, hz + 0.05), 0.19, 0.19, 32, caps=False),
                                                 lib.disc((-0.06, 0, hz + 0.05), (0, 0, 1), 0.205, 32, r_in=0.165),
                                                 lib.frustum((-0.06, 0, hz + 0.05), (-0.06, 0, hz + 0.065), 0.205, 0.205, 32, caps=False)]))
    m.add("sep-in", "body", RIB, lib.frustum((-0.06, 0, hz + 0.004), (-0.06, 0, hz + 0.05), 0.165, 0.165, 32, caps=False))
    c = V(0.27, 0.0, hz)
    m.add("lens-barrel", "body", RIB, lib.frustum(c, c + V(0, 0, 0.04), 0.075, 0.07, 22, caps=False))
    m.add("lens-rim", "body", GREY, lib.disc(c + V(0, 0, 0.04), (0, 0, 1), 0.07, 22, r_in=0.055))
    m.add("lens", "body", DARK, lib.disc(c + V(0, 0, 0.03), (0, 0, 1), 0.056, 22))


def build():
    m = Model("afr-1")
    body(m)
    end_fit(m)
    earth_face(m)
    return m
