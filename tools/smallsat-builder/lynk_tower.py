"""Lynk Tower (smallsat batch, 22 Dec 2026): Lynk Global's satellite-direct-to-phone "cell towers in space", LYNK TOWER 3 (NORAD 55046) and 4 (55034),
Transporter-6, 3 Jan 2023, and LYNK TOWER 5 (59121) and 6 (59123), Transporter-10, 4 Mar 2024; on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT A LYNK TOWER (written down before building, from the operator's FCC filing and its flight-unit photographs):
  1. a thin square slab, 1 m x 1 m and only 0.15 m thick (a "flat panel", no wings, no booms, no deployables of any kind);
  2. its four narrow edge faces are gold-anodised aluminium, each carrying two body-mounted cell strings (a 4-cell and a 3-cell group in a
     white frame) near the ends, with round umbilical / test connectors in between;
  3. on the Earth face the UHF phased array that talks to ordinary phones: a 4 x 4 field of flat square patch elements held about 6 cm off the
     deck on thin posts, like small tables (the "picket fence" seen between the stacked flight units);
  4. on the face away from the Earth body-mounted solar cells, the satellite half of the separation ring, and the small Globalstar patch
     antennas of the relay link;
  5. a small Ka-band phased-array tile and an S-band patch on the Earth deck, under the UHF array.
References, looked at only (nothing traced or shipped):
  - Lynk Global, 'LynkMission8_Final.jpg' (lynk.world, uploaded Feb 2023, read via the Internet Archive): Lynk's photograph of the two
    Transporter-6 flight units (Lynk Tower 3 and 4) stacked in their dispenser in Lynk's clean room -- edge faces, cell strings, connectors,
    the patch-on-post array between the two units. All rights reserved (Lynk Global). Source of features 2 and 3 and of the ratios below.
  - Lynk Global, 'Transporter_4_FullStack_Lynk3.png' / 'transporter_4.jpg' (lynk.world, 2023): Lynk Tower 1 (2022) stowed on Transporter-4,
    the slab on edge with its separation ring and gold Lightband on one big face. All rights reserved. Used for the ring.
Sizes: Lynk Global, Technical Attachment to FCC application SAT-LOA-20210511-00064 (filed 11 May 2021; fcc.report file 7345368, read via the
Internet Archive copy of 26 Dec 2021, read 2026-12-22), section III.A: "the smaller form factor will be 0.15 m by 1 m by 1 m"; section II: UHF and
Ka-band phased arrays and the S-band patch "mounted on the nadir deck", Globalstar patches "mounted to the zenith deck". Its ODAR (file 7345382,
same reading): "Flat Panel", about 80 kg dry / 85 kg wet, solar panels "body mounted" on +x, -x, +y, -y and +z faces, aluminium and PCB
structure, reaction wheels, torque coils, optional water resistojet. GCAT (J. McDowell, satcat.tsv, read 2026-12-22): Towers 3-4 80 kg,
5-6 85 kg, all bus "Lynk Shannon", length 0.15 m, diameter 1.0 m, span 1.0 m, shape "Box".
Ratios off the 2023 photograph (the slab's 1 m width as the scale): gold edge 0.10 m tall, patch posts about 0.06 m, each cell about 45 x 70 mm.
WHAT IS OURS: the zenith face (no picture shows it: we lay a 10 x 10 cell field there, as the ODAR's body-mounted +z panel says, round the ring);
the split of the filing's 0.15 m into a 0.095 m slab plus the patch layer; the patches' count (4 x 4, from the about four rows seen between the
units and a half-wave at 617-960 MHz), size and post count; the Ka tile, S-band patch, Globalstar patches and connectors' sizes and places;
the ring's 0.38 m diameter (a 15-inch Lightband). The red parts in the photograph are ground fixtures and are left out. Towers 5 and 6: no
picture has been published; the filing (one 1 m form factor for all its satellites) and GCAT (same bus, size, 85 kg) are why they share this
model, and Lynk's release of 12 Mar 2024 speaks only of "improvements across many systems", nothing about the outside.
Metres, the app's axes: the Earth face (UHF array) on +Z, slab in the X-Y plane; there are no wings, so no cells face +Y.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "lynk-tower"

GOLD = "#C8A450"        # gold-anodised (chromate) aluminium edge panels and decks
GOLD_D = "#9C7C34"      # corner rails, ring
CELL = "#1A1F2E"        # solar cells
WHITE = "#E4E4DE"       # the cell strings' white frames, Globalstar patches
PATCH = "#D8CDA8"       # UHF patch plates (pale PCB)
POST = "#B7BBC0"        # posts, connectors
DARK = "#2A2D33"        # Ka-band tile, S-band patch
RING = "#A88838"        # Lightband, satellite half

W = 1.0                 # slab, square (filing: 1 m x 1 m)
T = 0.095               # slab thickness without the patch layer (gold edge in the photograph about 0.10 m)
H = 0.055               # patch height above the Earth deck (the filing's 0.15 m overall)
ZT, ZB = T / 2, -T / 2  # Earth deck, zenith deck


def slab(m):
    """The slab: Earth deck (+Z) gold, zenith deck (-Z) a body-mounted cell field, the four edges each cut into gold strips and two cell strings."""
    m.add("earth-deck", "body", GOLD, lib.grid((0, 0, ZT), (1, 0, 0), (0, 1, 0), W, W))
    # zenith face (u x v = -Z): cut flush into cells and gold gaps
    zc, zg = lib.tiled_face((0, 0, ZB), (0, 1, 0), (1, 0, 0), W, W, (10, 10), 0.012, border=0.04)
    m.add("zenith-cells", "solar-panel", CELL, zc)
    m.add("zenith-gaps", "body", GOLD, zg)
    # the four edges: [gold][string 4+3][gold, connectors][string 4+3][gold]
    strips, cells, frames = [], [], []
    for k in range(4):
        a = k * np.pi / 2
        n = V(np.cos(a), np.sin(a), 0)
        t = V(-np.sin(a), np.cos(a), 0)
        c = n * (W / 2)
        L = W
        mod = 0.33          # one cell string module along the edge (7 cells of about 45 mm)
        s0 = 0.05           # gold from the corner to the first module
        mid = L - 2 * s0 - 2 * mod
        segs = [(-L / 2, s0, None), (-L / 2 + s0, mod, "m"), (-L / 2 + s0 + mod, mid, None), (L / 2 - s0 - mod, mod, "m"), (L / 2 - s0, s0, None)]
        for x0, ln, kind in segs:
            cc = c + t * (x0 + ln / 2)
            if kind is None:
                strips.append(lib.grid(cc, t, V(0, 0, 1), ln, T))
            else:
                # 4-cell group, white divider, 3-cell group: one tiled face of 7 cells, the white frame round them
                cm, gm = lib.tiled_face(cc, t, V(0, 0, 1), ln, T, (7, 1), 0.006, border=0.012)
                cells.append(cm)
                frames.append(gm)
    m.add("edge-gold", "body", GOLD, lib.merge(strips))
    m.add("edge-cells", "solar-panel", CELL, lib.merge(cells))
    m.add("edge-frames", "body", WHITE, lib.merge(frames))
    # corner rails: square posts at the four vertical edges, a little proud of both faces and of the decks
    rails = [lib.box((sx * (W / 2 - 0.006), sy * (W / 2 - 0.006), 0), (0.03, 0.03, T + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", GOLD_D, lib.merge(rails))
    # connectors and sensors in the middle of each edge (round umbilical, test ports, a sun sensor)
    con = []
    for k in range(4):
        a = k * np.pi / 2
        n = V(np.cos(a), np.sin(a), 0)
        t = V(-np.sin(a), np.cos(a), 0)
        base = n * (W / 2)
        spots = [(-0.06, 0.0, 0.016), (0.0, -0.012, 0.012), (0.05, 0.01, 0.018)] if k % 2 == 0 else [(-0.03, 0.0, 0.014), (0.04, 0.0, 0.014)]
        for dx, dz, r in spots:
            p = base + t * dx + V(0, 0, dz)
            con.append(lib.frustum(p - n * 0.006, p + n * 0.012, r, r, 12))
    m.add("connectors", "body", POST, lib.merge(con))


def uhf_array(m):
    """The UHF phased array on the Earth deck: 4 x 4 square patches on posts (four legs and a centre feed each)."""
    pitch, ps = 0.235, 0.175
    plates, posts = [], []
    for i in range(4):
        for j in range(4):
            x, y = (i - 1.5) * pitch, (j - 1.5) * pitch
            plates.append(lib.box((x, y, ZT + H), (ps, ps, 0.008)))
            for dx, dy in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
                px, py = x + dx * (ps / 2 - 0.02), y + dy * (ps / 2 - 0.02)
                posts.append(lib.rod((px, py, ZT - 0.01), (px, py, ZT + H), 0.004, 5))
            posts.append(lib.rod((x + 0.03, y, ZT - 0.01), (x + 0.03, y, ZT + H), 0.006, 6))
    m.add("uhf-patches", "body", PATCH, lib.merge(plates))
    m.add("uhf-posts", "body", POST, lib.merge(posts))
    # Ka-band phased-array tile at the centre crossing and the S-band patch near an edge, on the deck under the patches
    m.add("ka-tile", "body", DARK, lib.merge([lib.box((0, 0, ZT + 0.008), (0.10, 0.10, 0.016), faces="xXyYZ"),
                                              lib.box((0.44, 0.12, ZT + 0.005), (0.04, 0.07, 0.010), faces="xXyYZ")]))


def zenith(m):
    """Away from the Earth: the satellite half of the separation ring, Globalstar simplex/duplex and GPS patches."""
    r = 0.19
    m.add("ring", "body", RING, lib.merge([lib.frustum((0, 0, ZB + 0.001), (0, 0, ZB - 0.045), r, r, 32, caps=False),
                                           lib.frustum((0, 0, ZB - 0.045), (0, 0, ZB + 0.001), r - 0.012, r - 0.012, 32, caps=False),
                                           lib.disc((0, 0, ZB - 0.045), (0, 0, -1), r, 32, r_in=r - 0.012)]))
    # the ring's motor/switch packs (as on the Tower 1 photograph), two little boxes outside the ring
    m.add("ring-packs", "body", POST, lib.merge([lib.box((x, 0, ZB - 0.02), (0.04, 0.07, 0.04), faces="xXyYz") for x in (-r - 0.02, r + 0.02)]))
    pat = [lib.box((x, y, ZB - 0.006), (0.07, 0.07, 0.012), faces="xXyYz") for x, y in ((0.34, 0.34), (-0.34, -0.34))]
    pat.append(lib.frustum((0.34, -0.34, ZB + 0.006), (0.34, -0.34, ZB - 0.014), 0.03, 0.03, 16))
    m.add("globalstar-patches", "body", WHITE, lib.merge(pat))


def build():
    m = Model("lynk-tower")
    slab(m)
    uhf_array(m)
    zenith(m)
    return m
