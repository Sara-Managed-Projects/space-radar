"""Guowang (China SatNet's national constellation; the catalogue's HULIANWANG DIGUI): the parts the three makers' ILLUSTRATIVE forms share
(internal #173).

WHY ILLUSTRATIVE. Nobody has published a picture, a drawing or a size of any Guowang satellite. Gunter's Space Page sorts the launches
by maker (read 2026-12-21): Type 1 built by CAST (hwd-01.htm), Type 2 by SECM of the Innovation Academy for Microsatellites of the
Chinese Academy of Sciences (hwd-04.htm), Type 3 by Galaxy Space (Yinhe Hangtian; hwd-07.htm), and says 'Public sources do not provide
details on how their respective designs differ.' So each file here is an honest FORM-FACTOR model of its maker's published kind of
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
    """A phased-array face on the Earth face (+Z): a light plate cut into nu x nv tiles by dark lines."""
    c = V(c)
    m.add(label, "body", PHASED, box(c + V((0, 0, 0.01)), (su, sv, 0.02), faces="ZxXyY"))
    lines = [box(c + V((-su / 2 + su * i / nu, 0, 0.022)), (0.01, sv, 0.004), faces="Z") for i in range(1, nu)]
    lines += [box(c + V((0, -sv / 2 + sv * j / nv, 0.022)), (su, 0.01, 0.004), faces="Z") for j in range(1, nv)]
    m.add(label + "-line", "body", DARK, merge(lines))


def panels(m, x0, sgn, n, pl, ph, cells=(3, 8), gap=0.04, z=0.0, yoke=0.45):
    """n rigid panels standing along sgn*X from x0 (cells to +Y), on a drive and an A-frame yoke. Returns the tip's x."""
    s = sgn
    m.add("drive", "body", GREY, frustum((x0, 0, z), (x0 + s * 0.18, 0, z), 0.08, 0.07, 12))
    xs = x0 + s * (0.18 + yoke)
    m.add("yoke", "body", GREY, merge([rod((x0 + s * 0.18, 0, z), (xs, 0, z + k * ph * 0.4), 0.022, 6) for k in (-1, 1)] +
                                      [rod((xs, 0, z - ph * 0.45), (xs, 0, z + ph * 0.45), 0.02, 6)]))
    frames, cl = [], []
    nu, nv = cells
    for i in range(n):
        xc = xs + s * (pl / 2 + i * (pl + gap))
        frames.append(box((xc, 0, z), (pl, 0.03, ph), faces="xXzZYy"))
        cw, ch = (pl - 0.08) / nu, (ph - 0.08) / nv
        for a in range(nu):
            for b in range(nv):
                cl.append(grid((xc - pl / 2 + 0.04 + cw * (a + 0.5), 0.019, z - ph / 2 + 0.04 + ch * (b + 0.5)), (0, 0, 1), (1, 0, 0), ch - 0.016, cw - 0.016))
    m.add("wing-frame", "body", DARK, merge(frames))
    m.add("solar-panel", "solar-panel", CELL, merge(cl))
    m.add("wing-hinge", "body", BLACK, merge([box((xs + s * ((i + 1) * (pl + gap) - gap / 2), 0, z + k * ph * 0.3), (0.06, 0.05, 0.12)) for i in range(n - 1) for k in (-1, 1)]))
    return xs + s * n * (pl + gap)


FOLDS = {("mirror", "#1A2230"): SILVER, (None, "#9AA1AB"): GREY, (None, "#3A3F48"): DARK, (None, "#B9BEC6"): GREY,
         (None, "#2A2D33"): BLACK, (None, "#E9EBEE"): WHITE, (None, "#2E3238"): BLACK, (None, "#1E2025"): BLACK,
         (None, "#8E959F"): GREY, ("body", "#C9CED6"): WHITE, (None, "#B9BDC2"): WHITE}
# SEVEN COLOURS A FILE ON PURPOSE (as Starlink v1's seven): the phased-array faces and the radiators fold into the plate's white, the
# blanket tape into the fittings' grey. Hundreds of these are on the map and up to sixteen are drawn at once near the camera.
