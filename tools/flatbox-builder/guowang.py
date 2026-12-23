"""Guowang (China SatNet's national constellation; the catalogue's HULIANWANG DIGUI): the parts the three makers' ILLUSTRATIVE forms share
(internal #173).

WHY ILLUSTRATIVE. Nobody has published a picture, a drawing or a size of any Guowang satellite. McDowell's GCAT (CC BY 4.0, read
2026-12-22) names each listed launch's maker and bus: Type 1 built by CAST (Xingwang C or CL), Type 2 by SECM of the Innovation Academy
for Microsatellites of the Chinese Academy of Sciences (Xingwang S), Type 3 by Galaxy Space (Yinhe Hangtian; Xingwang Y), with one
placeholder size for all (3.0 x 1.0 m, 10 m span); Wikipedia's Guowang lists the launches and rockets. So each file here is an honest FORM-FACTOR model of its maker's published kind of
broadband satellite, the registry row is `kind: illustrative`, the route is `generic` (the card: 'the kind of thing, not this exact
one') and nothing in it is offered as the craft's look:
  guowang_cast.py    Type 1: a box bus with two wings (tracking sites' unsourced 'about 3 m by 1 m, 10 m across the arrays');
  guowang_secm.py    Type 2: SECM's flat-panel kind, as its Qianfan satellites show it (tools/flatbox-builder/qianfan.py), larger;
  guowang_galaxy.py  Type 3: Galaxy Space's flat stackable plate with its flexible wing (its Lingxi-03 of 2023: a wing about 9 m long
                     and over 2.5 m wide, less than 5 cm thick folded; Xinhua via People's Daily, 2023-07-24).
Metres, the app's axes: +Z the Earth face, wings along X, cells to +Y.
"""
from flib import *  # noqa: F401,F403

WHITE = "#E3E4E1"
GOLD = "#C9A24A"
BLACK = "#1C1E22"
GREY = "#8F97A3"
CELL = "#1F2A44"
DARK = "#3B4047"
SILVER = "#C9CED6"
PHASED = "#B9BDC2"   # the Ka-band phased-array faces, a light grey


def tiles(m, c, su, sv, nu, nv, label="phased-array"):
    """A phased-array face on the Earth face (+Z), 2 cm proud: nu x nv light tiles and the dark lines between them cut from ONE plane
    (flib.flush_field: no line lies over the face, so nothing fights in the app's depth buffer), on a block with sides."""
    c = V(c)
    m.add(label, "body", PHASED, box(c + V((0, 0, 0.01)), (su, sv, 0.02), faces="xXyY"))
    el, lines = flush_field(c + V((0, 0, 0.02)), (1, 0, 0), (0, 1, 0), su, sv, nu, nv, margin=0.01, gap=0.01)
    m.add(label, "body", PHASED, el)
    m.add(label + "-line", "body", DARK, lines)


def panels(m, x0, sgn, n, pl, ph, cells=(3, 8), gap=0.04, z=0.0, yoke=0.45):
    """n rigid panels standing along sgn*X from x0 (cells to +Y), on a drive and an A-frame yoke. Returns the tip's x."""
    s = sgn
    m.add("drive", "body", GREY, frustum((x0, 0, z), (x0 + s * 0.18, 0, z), 0.08, 0.07, 12))
    xs = x0 + s * (0.18 + yoke)
    xb = xs - s * 0.03   # the yoke's bar stands 3 cm short of the first panel: no rod face lies along a panel face
    m.add("yoke", "body", GREY, merge([rod((x0 + s * 0.18, 0, z), (xb, 0, z + k * ph * 0.4), 0.022, 6) for k in (-1, 1)] +
                                      [rod((xb, 0, z - ph * 0.45), (xb, 0, z + ph * 0.45), 0.02, 6)]))
    frames, cl = [], []
    nu, nv = cells
    for i in range(n):
        xc = xs + s * (pl / 2 + i * (pl + gap))
        frames.append(box((xc, 0, z), (pl, 0.03, ph), faces="xXzZy"))
        el, fr = flush_field((xc, 0.015, z), (0, 0, 1), (1, 0, 0), ph, pl, nv, nu, margin=0.04, gap=0.016)   # cells and frame, one plane
        cl.append(el); frames.append(fr)
    m.add("wing-frame", "body", DARK, merge(frames))
    m.add("solar-panel", "solar-panel", CELL, merge(cl))
    m.add("wing-hinge", "body", BLACK, merge([box((xs + s * ((i + 1) * (pl + gap) - gap / 2), 0, z + k * ph * 0.3), (0.06, 0.05, 0.12)) for i in range(n - 1) for k in (-1, 1)]))
    return xs + s * n * (pl + gap)


FOLDS = {("mirror", "#1A2230"): SILVER, (None, "#9AA1AB"): GREY, (None, "#3A3F48"): DARK, (None, "#B9BEC6"): GREY,
         (None, "#2A2D33"): BLACK, (None, "#E9EBEE"): WHITE, (None, "#2E3238"): BLACK, (None, "#1E2025"): BLACK,
         (None, "#8E959F"): GREY, ("body", "#C9CED6"): WHITE, (None, "#B9BDC2"): WHITE}
# SEVEN COLOURS A FILE ON PURPOSE (as Starlink v1's seven): the phased-array faces and the radiators fold into the plate's white, the
# blanket tape into the fittings' grey. Hundreds of these are on the map and up to sixteen are drawn at once near the camera.
