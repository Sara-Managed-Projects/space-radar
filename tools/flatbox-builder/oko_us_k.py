"""Oko (US-K, 73D6; COSMOS 2084, 1990; NPO Lavochkin with TsNII Kometa): the first-generation Soviet missile-warning satellite on a
Molniya orbit, with its infrared telescope under a long black sunshade.

Metres, the app's axes: the drum's axis along Z, the telescope and its sunshade toward +Z (the Earth), the two wings along X with
their cells toward +Y. The origin is the middle of the drum.

PUBLISHED: 1250 kg, 4.0 m long, 2.0 m across, 5.0 m span, "Cyl + 2 Pan" (J. McDowell, GCAT satcat, COSMOS 2084, 1990-055A); a drum
2 m long and 1.7 m across, a 350 kg infrared telescope pointing at the Earth under a conical sunshield (Wikipedia "US-K", after
P. Podvig); two fixed deployable solar arrays (RussianSpaceWeb, oko.html).
READ OFF PICTURES, LOOKED AT ONLY: the full-size exhibition craft photographed by A. Zak (RussianSpaceWeb, oko.html: oko_sil_1.jpg and
oko_front_2.jpg): a white drum with horizontal ribs and vertical seams inside a cage of silver rails, two white bottles lying under
it, a beige deck carrying the black ribbed sunshade on a white slatted base, two white sensor drums beside it, a white stack with a
red band and a three-pronged antenna, sensor heads on outriggers, and an umbrella dish (beige cloth on ribs alternately gold and dark
red) on an arm with its feed on a mast; each wing six columns of near-black cells in silver frames, in two blocks of three columns
and two rows, the outer block one row nearer the telescope than the inner; the deployed drawing (RussianSpaceWeb oko_deployed_2.jpg; REDRAWN 22 Dec 2026 under the
licence rule: the same drawing on a source this repository no longer uses is no longer cited, the shape is unchanged): the sunshade out to about one and a half drum lengths, flaring a little.
SPAN FROM GCAT; PROPORTIONS FROM THE PICTURES: the cells' column width and row height were read off the pictures as 0.5 x 1.05 m (a
span of 8.86 m); a published figure beats a size read off a picture, so WING scales the wings, and only the wings (the drum's 1.7 m is
published too), to GCAT's 5.0 m tip to tip, keeping the wings' proportions. OURS (not published): the sunshade's
1.8 m (the stack 4.5 m, a little over GCAT's 4.0) and its flare; the dish's 2.4 m and its place; every small part's size and place; every colour.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "oko-us-k"
RD = 0.85                 # the drum's radius (1.7 m across, cited)
Z0, Z1 = -0.68, 0.68      # the drum (white, ribbed)
ZD = Z1 + 0.18            # the deck's top
WING = 0.3567             # scale of the wings: set so the deployed span is GCAT's published 5.0 m (1.0 = read off the pictures, 8.86 m)
WHITE = "#E4E4DE"
BEIGE = ("#D3C9AE", "#C6BB9E")
SILVER = "#B9BEC6"
GREY = "#8F97A3"
BLACK = "#1B1C20"
DARK = "#3A3F48"
CELL = "#1C2638"
CLOTH = "#CFC3A0"
RIB_RED = "#8E3026"
BRASS = "#C59A3C"


def drum(m):
    Zax = V(0, 0, 1)
    m.add("drum", "body", WHITE, frustum((0, 0, Z0), (0, 0, Z1), RD, RD, 32))
    m.add("drum-rib", "body", WHITE, merge([frustum((0, 0, z - 0.02), (0, 0, z + 0.02), RD + 0.015, RD + 0.015, 32, caps=False) for z in (-0.35, 0.0, 0.35)]))
    seams = []
    for k in range(8):
        t = 2 * math.pi * (k + 0.5) / 8
        d = V(math.cos(t), math.sin(t), 0)
        seams.append(box(d * (RD + 0.004) + V(0, 0, 0), (0.025, Z1 - Z0 - 0.04, 0.012), up_frame(d, (0, 0, 1))))
    m.add("drum-seam", "body", GREY, merge(seams))
    # the cage of silver rails round the drum: two rings and eight posts, harness down two of them
    m.add("cage-ring", "body", SILVER, merge([torus((0, 0, z), Zax, RD + 0.1, 0.025, 24, 4) for z in (Z0 - 0.05, Z1 + 0.04)]))
    posts = []
    for k in range(8):
        t = 2 * math.pi * k / 8
        d = V(math.cos(t), math.sin(t), 0)
        posts.append(rod(d * (RD + 0.1) + V(0, 0, Z0 - 0.15), d * (RD + 0.1) + V(0, 0, Z1 + 0.06), 0.02, 5))
    m.add("cage-post", "body", SILVER, merge(posts))
    for t in (2.2, 4.1):
        d = V(math.cos(t), math.sin(t), 0)
        harness(m, [d * (RD + 0.13) + V(0, 0, z) for z in (Z1, 0.2, -0.2, Z0)], r=0.018, colour="#4C7A52")
    # under the drum: the lower ring frame, struts and two white bottles lying along X
    m.add("lower-frame", "body", SILVER, merge([rod(V(math.cos(t), math.sin(t), 0) * (RD + 0.1) + V(0, 0, Z0 - 0.15), V(math.cos(t), math.sin(t), 0) * 0.45 + V(0, 0, Z0 - 0.45), 0.02, 4) for t in [2 * math.pi * k / 8 for k in range(8)]]))
    m.add("lower-plate", "body", DARK, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.12), RD - 0.05, RD - 0.2, 24))
    for s in (-1, 1):
        a, b = V(-0.55, s * 0.38, Z0 - 0.45), V(0.55, s * 0.38, Z0 - 0.45)
        m.add("bottle", "body", WHITE, frustum(a, b, 0.17, 0.17, 16, caps=False))
        m.add("bottle", "body", WHITE, merge([sphere(a, 0.17, 4, 16, top=90, axis=(-1, 0, 0)), sphere(b, 0.17, 4, 16, top=90, axis=(1, 0, 0))]))
        m.add("bottle-strap", "body", GREY, merge([frustum((x - 0.02, s * 0.38, Z0 - 0.45), (x + 0.02, s * 0.38, Z0 - 0.45), 0.178, 0.178, 16, caps=False) for x in (-0.3, 0.3)]))
        m.add("valve", "body", BRASS, box((0.0, s * 0.38, Z0 - 0.26), (0.08, 0.08, 0.08)))


def deck(m):
    # the beige-wrapped deck (blanket, the shared foil) on its silver ring
    m.add("deck", "body", DARK, prism((0, 0, Z1), (0, 0, 1), 8, 1.86, ZD - Z1, start=(1, 0, 0)))
    blanket(m, "deck-blanket", (0, 0, ZD + 0.005), (1, 0, 0), (0, 1, 0), 1.55, 1.55, BEIGE, seed=21, cut=0.18, crinkle=0.01, panels=(2, 2))
    for k, (c, size) in enumerate((((-0.45, 0.45, ZD + 0.15), (0.5, 0.45, 0.3)), ((0.35, -0.5, ZD + 0.12), (0.55, 0.4, 0.24)))):
        blanket_box(m, "box-blanket", c, size, BEIGE, faces="xXyYZ", seed=30 + k, cut=0.14, crinkle=0.008, panels=(1, 1))
        m.add("box", "body", DARK, box(c, size))


def telescope(m):
    """The infrared telescope: a white base with vertical slats, the black ribbed sunshade flaring a little toward the Earth."""
    c = V(-0.12, 0.05, ZD)
    Zax = V(0, 0, 1)
    m.add("tel-base", "body", WHITE, frustum(c, c + V(0, 0, 0.32), 0.38, 0.38, 24))
    slats = []
    for k in range(20):
        t = 2 * math.pi * k / 20
        d = V(math.cos(t), math.sin(t), 0)
        slats.append(box(c + d * 0.39 + V(0, 0, 0.42), (0.035, 0.17, 0.04), up_frame(d, (0, 0, 1))))
    m.add("tel-slat", "body", GREY, merge(slats))
    m.add("tel-collar", "body", WHITE, frustum(c + V(0, 0, 0.32), c + V(0, 0, 0.55), 0.36, 0.34, 24))
    m.add("tel-grill", "body", BLACK, frustum(c + V(0, 0, 0.34), c + V(0, 0, 0.5), 0.37, 0.37, 24, caps=False))
    z0, z1 = 0.55, 2.35
    m.add("sunshade", "body", BLACK, frustum(c + V(0, 0, z0), c + V(0, 0, z1), 0.31, 0.38, 24, caps=False))
    m.add("sunshade-in", "body", BLACK, frustum(c + V(0, 0, z1), c + V(0, 0, z0 + 0.2), 0.37, 0.3, 24, caps=False))
    m.add("sunshade-floor", "mirror", "#1A2230", disc(c + V(0, 0, z0 + 0.2), Zax, 0.3, 16))
    ribs = []
    n = 11
    for k in range(n + 1):
        z = z0 + 0.1 + (z1 - z0 - 0.12) * k / n
        r = 0.31 + 0.07 * (z - z0) / (z1 - z0)
        ribs.append(frustum(c + V(0, 0, z - 0.016), c + V(0, 0, z + 0.016), r + 0.02, r + 0.02, 24, caps=False))
    m.add("sunshade-rib", "body", DARK, merge(ribs))
    m.add("sunshade-lip", "body", GREY, torus(c + V(0, 0, z1), Zax, 0.38, 0.015, 24, 4))
    # two white sensor drums beside it and a white stack with a red band and a three-pronged antenna
    for p, h in ((V(0.42, 0.35, ZD), 0.62), (V(-0.55, -0.3, ZD), 0.5)):
        m.add("sensor-drum", "body", WHITE, frustum(p, p + V(0, 0, h), 0.15, 0.15, 16))
        m.add("sensor-cap", "body", GREY, frustum(p + V(0, 0, h), p + V(0, 0, h + 0.05), 0.15, 0.1, 16))
    s = V(-0.62, 0.42, ZD + 0.3)
    m.add("stack", "body", WHITE, frustum(s, s + V(0, 0, 0.5), 0.17, 0.17, 16))
    m.add("stack-band", "body", "#B53A2E", frustum(s + V(0, 0, 0.22), s + V(0, 0, 0.32), 0.175, 0.175, 16, caps=False))
    m.add("stack-top", "body", WHITE, frustum(s + V(0, 0, 0.5), s + V(0, 0, 0.6), 0.12, 0.07, 12))
    tip = s + V(0, 0, 0.6)
    prongs = [rod(tip, tip + V(0, 0, 0.42), 0.012, 4)]
    for dx in (-0.12, 0.12):
        prongs += [rod(tip + V(0, 0, 0.1), tip + V(dx, 0, 0.2), 0.01, 4), rod(tip + V(dx, 0, 0.2), tip + V(dx, 0, 0.42), 0.01, 4)]
    prongs += [frustum(tip + V(dx, 0, 0.42), tip + V(dx, 0, 0.5), 0.025, 0.0, 6) for dx in (-0.12, 0, 0.12)]
    m.add("trident", "body", BRASS, merge(prongs))
    # sensor heads on outriggers toward +-Y (white drums with grey caps)
    for sy in (-1, 1):
        a = V(0.1, sy * 0.8, ZD + 0.1)
        b = V(0.1, sy * 1.18, ZD + 0.1)
        m.add("outrigger", "body", WHITE, box((a + b) / 2, (0.1, 0.38, 0.08)))
        m.add("head", "body", WHITE, frustum(b, b + V(0, 0, 0.22), 0.11, 0.11, 14))
        m.add("head-cap", "body", GREY, sphere(b + V(0, 0, 0.22), 0.11, 3, 12, top=90, axis=(0, 0, 1)))
        m.add("head-eye", "mirror", "#1A2230", disc(b + V(0, sy * 0.112, 0.12), (0, sy, 0), 0.04, 8))
    # attitude thruster blocks at the drum's top corners
    for t in (0.6, 2.5, 3.8, 5.7):
        d = V(math.cos(t), math.sin(t), 0)
        p = d * (RD + 0.18) + V(0, 0, Z1 - 0.05)
        m.add("rcs", "body", WHITE, box(p, (0.12, 0.12, 0.1), up_frame(d, (0, 0, 1))))
        m.add("rcs-nozzle", "body", DARK, frustum(p + d * 0.06, p + d * 0.12, 0.02, 0.035, 8, caps=False))


def dish(m):
    """The umbrella dish on its arm: beige cloth on twelve ribs, alternately gold and dark red, a mast with the feed at the focus."""
    root = V(0.55, -0.1, ZD + 0.05)
    hub = V(1.15, -0.2, ZD + 1.25)
    m.add("dish-arm", "body", WHITE, merge([rod(root, root + V(0.15, -0.03, 0.55), 0.05, 8), rod(root + V(0.15, -0.03, 0.55), hub, 0.045, 8)]))
    m.add("dish-joint", "body", GREY, sphere(root + V(0.15, -0.03, 0.55), 0.08, 4, 10, axis=(0, 0, 1)))
    w = unit(V(0.25, -0.1, 1.0))
    rr, depth = 1.2, 0.42
    m.add("dish", "body", CLOTH, flib.wlib.fluted(hub, w, rr, 0.12, depth, 12, seg=48, rings=4, amp=0.04, inside=True))
    m.add("dish-back", "body", CLOTH, flib.wlib.fluted(hub - w * 0.01, w, rr, 0.12, depth, 12, seg=48, rings=4, amp=0.04, inside=False))
    u, v = lib.frame(w)
    for k in range(12):
        t = 2 * math.pi * k / 12
        d = math.cos(t) * u + math.sin(t) * v
        pts = [hub + w * (depth * s ** 1.4) + d * (0.12 + (rr - 0.12) * s) * 1.045 for s in (0, 0.25, 0.5, 0.75, 1.0)]
        m.add("dish-rib", "body", BRASS if k % 2 else RIB_RED, merge([rod(pts[i], pts[i + 1], 0.02, 3) for i in range(4)]))
    m.add("dish-hub", "body", GREY, frustum(hub - w * 0.1, hub + w * 0.06, 0.13, 0.13, 14))
    mast_top = hub + w * 0.72
    m.add("feed-mast", "body", WHITE, rod(hub, mast_top, 0.035, 8))
    m.add("feed", "body", BRASS, frustum(mast_top, mast_top + w * 0.22, 0.09, 0.09, 12))
    m.add("feed-cap", "body", WHITE, frustum(mast_top + w * 0.22, mast_top + w * 0.3, 0.09, 0.05, 12))


def wings(m):
    """Two wings along X: each two blocks of three columns and two rows, the outer block one row nearer the telescope (+Z)."""
    col, row, gap = 0.5 * WING, 1.05 * WING, 0.03
    zc = 0.0
    for s in (-1, 1):
        x0 = s * (RD + 0.1)
        m.add("sada", "body", DARK, frustum((x0, 0, zc), (x0 + s * 0.22, 0, zc), 0.07, 0.06, 10))
        xin = x0 + s * 0.3
        m.add("yoke", "body", SILVER, merge([rod((x0 + s * 0.22, 0, zc), (xin, 0, zc + k * 0.6), 0.02, 5) for k in (-1, 1)]))
        blocks = ((xin, zc - row / 2), (xin + s * (3 * col + 3 * gap), zc + row / 2))
        frames, backs, tiles, lines = [], [], [], []
        for bx, bz in blocks:
            for i in range(3):
                xc = bx + s * (col / 2 + i * (col + gap))
                for j in (-1, 1):
                    zz = bz + j * row / 2
                    frames.append(box((xc, 0, zz), (col, 0.025, row), faces="xXzZY"))
                    backs.append(box((xc, 0, zz), (col, 0.025, row), faces="y"))
                    tiles.append(grid((xc, 0.0165, zz), (0, 0, 1), (1, 0, 0), row - 0.05, col - 0.05, 2, 1))
                    lines.append(box((xc, 0.017, zz), (col - 0.05, 0.003, 0.012), faces="Y"))
            # the block's spar to the next
        m.add("panel-frame", "body", SILVER, merge(frames))
        m.add("panel-back", "body", DARK, merge(backs))
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
        m.add("panel-line", "body", GREY, merge(lines))
        m.add("spar", "body", SILVER, merge([rod((xin, -0.02, zc), (xin + s * 6 * (col + gap), -0.02, zc), 0.02, 4)]))


def build():
    m = Model("oko-us-k")
    drum(m)
    deck(m)
    telescope(m)
    dish(m)
    wings(m)
    return palette(m, {(None, TAPE): GREY, (None, "#4C7A52"): GREY, (None, "#B53A2E"): RIB_RED, (None, DARK): BLACK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
