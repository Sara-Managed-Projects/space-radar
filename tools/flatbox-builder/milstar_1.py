"""Milstar Block I (Milstar-1, DFS-1 and DFS-2; Lockheed Martin, launched 1994 and 1995): the US military's protected EHF relay in
geostationary orbit. Block II (milstar_2.py) is the same craft with the medium-data-rate payload's antennas added; both come from
make() below.

Metres, the app's axes: +Z the Earth (nadir) face, +X the wing axis (north-south), +Y along the body (east-west, the crosslinks' axis).

PUBLISHED: about 4,540 kg (10,000 lb, US Air Force / Space Force Milstar fact sheet); 15.5 m long, a span of 35 m, "Truss + 2 Dish +
2 Pan" for Block I and "Truss + Ant" for Block II (GCAT, J. McDowell); "a unique bus, consisting of three boxes, which are folded
during launch and deploy in orbit", two deployable solar arrays, 2 x R-4D-12 (Gunter's Space Page); the antennas: LDR earth
coverage, agile beams (5 uplink, 1 downlink), spot beams (2 narrow, 1 wide), V-band (60 GHz) crosslinks to the neighbours in the
ring; for Block II the MDR payload's 2 nulling and 6 distributed user coverage antennas (Space Force fact sheet; Gunter's).
READ OFF PICTURES, LOOKED AT ONLY (the US Air Force's painting of the flight craft, public domain, 060310-F-JZ507-913 on media.defense.gov,
and its Block I and Block II versions on Gunter's Space Page credited USAF): a long body of three boxes in a row inside an open
gold-grey truss, the middle box taller and the wings' root; the boxes' faces partly dark mirror radiators ruled in a light grid,
partly gold blanket; an open truss cube at each end with thruster clusters; under each end a lattice boom hanging a crosslink
antenna, at one end a gold-blanketed many-sided drum, at the other a white dish with a feed on a tripod beside a dark box; under the
middle white drums and dishes and a long helix hanging toward the Earth, over it a helix mast with a disc on top; two long wings.
For Block II two gold dishes hang on gimbal legs under one box.
OURS (not published): every size along the body (end trusses 1.5 m, boxes 4.2 / 3.0 / 5.2 m), the cross-sections (1.6 x 1.4 m,
the middle 2.2 x 2.0 m), where the radiators and blanket go, the booms and both crosslink antennas' sizes (2.4 m dish, 1.8 m drum),
the helices, the spot-beam dishes' sizes and places, the wings' width (3.0 m) and four panels each, the cells' colour.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "milstar-1"
L = 15.5
SPAN = 35.0
WHITE = "#E6E7E3"
DARK = "#23262C"
GREY = "#8F97A3"
SILVER = "#C3C9D0"
TRUSS = "#B6A77E"       # the truss in the painting: anodised, pale gold-grey
OSR = "#1F2733"         # mirror radiator: dark, with a light grid
CELL = "#27396A"
GOLD = FOIL_GOLD


def truss_box(m, y0, y1, w, h, label="truss", r=0.03, diag=True, z0=0.0):
    """An open truss cube between y0 and y1: four longerons, end frames, diagonals on the four sides."""
    rods = []
    cs = [(sx * w / 2, sz * h / 2 + z0) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    for x, z in cs:
        rods.append(rod((x, y0, z), (x, y1, z), r, 5))
    for y in (y0, y1):
        for i in range(4):
            a, b = cs[i], cs[(i + 1) % 4]
            rods.append(rod((a[0], y, a[1]), (b[0], y, b[1]), r, 5))
    if diag:
        for i in range(4):
            a, b = cs[i], cs[(i + 1) % 4]
            rods.append(rod((a[0], y0, a[1]), (b[0], y1, b[1]), r * 0.8, 4))
            rods.append(rod((b[0], y0, b[1]), (a[0], y1, a[1]), r * 0.8, 4))
    m.add(label, "body", TRUSS, merge(rods))


def osr(m, label, c, u, v, su, sv, nu, nv):
    """A mirror radiator panel: a dark face ruled by a light grid of tile joints."""
    c, u, v = V(c), unit(u), unit(v)
    n = np.cross(u, v)
    m.add(label, "mirror", OSR, grid(c, u, v, su, sv))
    R = np.column_stack([u, v, n])
    lines = [box(c + u * (-su / 2 + su * i / nu) + n * 0.004, (0.015, sv, 0.006), R, faces="Z") for i in range(nu + 1)]
    lines += [box(c + v * (-sv / 2 + sv * j / nv) + n * 0.004, (su, 0.015, 0.006), R, faces="Z") for j in range(nv + 1)]
    m.add(label + "-grid", "body", SILVER, merge(lines))


def module_box(m, name, y0, y1, w, h, seed, osr_faces, z0=0.0):
    """One of the three boxes: a dark core, gold blanket on the faces that are not radiators, radiators ruled in tiles."""
    cy, ly = (y0 + y1) / 2, y1 - y0
    foil = "".join(f for f in "xXzZ" if f not in osr_faces)
    # NO LAYERS: the core has no face under the blanket (a crinkled blanket's tilted panels would fight a flat face behind it)
    m.add(name + "-core", "body", DARK, box((0, cy, z0), (w - 0.06, ly - 0.06, h - 0.06), faces="".join(f for f in "xXyYzZ" if f not in foil)))
    blanket_box(m, "blanket", (0, cy, z0), (w, ly, h), GOLD, faces=foil, seed=seed, cut=0.32, crinkle=0.014,
                panels=None)
    for f in osr_faces:
        if f in "xX":
            s = 1 if f == "X" else -1
            osr(m, "radiator", (s * (w / 2 + 0.012), cy, z0), (0, 1, 0) if s > 0 else (0, 0, 1), (0, 0, 1) if s > 0 else (0, 1, 0),
                ly - 0.12 if s > 0 else h - 0.12, h - 0.12 if s > 0 else ly - 0.12, *((max(2, round(ly / 0.45)), 3) if s > 0 else (3, max(2, round(ly / 0.45)))))
        else:
            s = 1 if f == "Z" else -1
            osr(m, "radiator", (0, cy, z0 + s * (h / 2 + 0.012)), (1, 0, 0) if s > 0 else (0, 1, 0), (0, 1, 0) if s > 0 else (1, 0, 0),
                w - 0.12 if s > 0 else ly - 0.12, ly - 0.12 if s > 0 else w - 0.12, *((3, max(2, round(ly / 0.45))) if s > 0 else (max(2, round(ly / 0.45)), 3)))
    # the outer truss frame the boxes sit in: rings at the box ends
    rings = []
    for y in (y0, y1):
        for sx in (-1, 1):
            rings.append(box((sx * (w / 2 + 0.03), y, z0), (0.05, 0.06, h + 0.1)))
        for sz in (-1, 1):
            rings.append(box((0, y, z0 + sz * (h / 2 + 0.03)), (w + 0.1, 0.06, 0.05)))
    m.add("truss", "body", TRUSS, merge(rings))


def thruster_cluster(m, p, d, side):
    """Four small thrusters on a block at a truss corner."""
    p, d = V(p), unit(V(d))
    m.add("rcs-block", "body", GREY, box(p, (0.16, 0.16, 0.16)))
    for k, dd in enumerate((d, V(0, 0, side), V(1, 0, 0), V(-1, 0, 0))):
        q = p + dd * 0.08
        m.add("rcs", "body", DARK, frustum(q, q + dd * 0.09, 0.022, 0.04, 8, caps=False))


def make(block=1):
    fid = "milstar-%d" % block
    m = Model(fid)
    W, H = 1.6, 1.4             # the end boxes' cross-section
    WC, HC = 2.2, 2.0           # the middle box, the wings' root
    ye = L / 2                  # 7.75
    yt = ye - 1.5               # the end trusses' inner face
    ya0, ya1 = -yt, -2.0        # box A
    yc0, yc1 = -2.0, 1.0        # the middle box
    yb0, yb1 = 1.0, yt          # box B
    # THE THREE BOXES, in a row along Y
    module_box(m, "box-a", ya0, ya1, W, H, 3, "XZ")
    module_box(m, "box-c", yc0, yc1, WC, HC, 5, "xXz", z0=-0.2)
    module_box(m, "box-b", yb0, yb1, W, H, 7, "x")
    # longerons running the whole length, the "truss" of the GCAT shape
    lon = [rod((sx * (W / 2 + 0.05), -ye, sz * (H / 2 + 0.05)), (sx * (W / 2 + 0.05), ye, sz * (H / 2 + 0.05)), 0.035, 5) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("truss", "body", TRUSS, merge(lon))
    # THE END TRUSSES: open cubes with thruster clusters and sensors
    for s in (-1, 1):
        y0, y1 = sorted((s * yt, s * ye))
        truss_box(m, y0, y1, W + 0.1, H + 0.1)
        for sx in (-1, 1):
            for sz in (-1, 1):
                thruster_cluster(m, (sx * (W / 2 + 0.05), s * (ye - 0.1), sz * (H / 2 + 0.05)), (0, s, 0), sz)
        m.add("end-equipment", "body", GREY, merge([box((0, s * (yt + 0.6), 0.1), (0.6, 0.5, 0.5)), box((0.35, s * (yt + 1.0), -0.3), (0.3, 0.35, 0.3))]))
        tracker_clear(m, (-0.4, s * (ye - 0.3), -H / 2 - 0.05), (0, 0, -1), up=(0, 1, 0))
    # the apogee and station-keeping engines (2 x R-4D-12) on the anti-Earth face of the middle box
    for x in (-0.45, 0.45):
        p = V(x, 0.6, -0.2 - HC / 2 - 0.02)
        m.add("engine", "body", GREY, frustum(p, p + V(0, 0, -0.25), 0.07, 0.17, 14, caps=False))
        m.add("engine-in", "body", DARK, disc(p + V(0, 0, -0.24), (0, 0, -1), 0.15, 14))
    # CROSSLINK AT -Y: a lattice boom from the end truss down to a gold-blanketed many-sided drum looking out along -Y
    ya = -ye - 0.5
    hub = V(0, ya, 2.6)
    feet = [V(sx * (W / 2 + 0.05), -yt - k * 1.4, H / 2 + 0.05) for sx in (-1, 1) for k in (0, 1)]
    m.add("xlink-boom", "body", TRUSS, merge([rod(f, hub + V(0, 0.5, -0.6), 0.03, 5) for f in feet] + [rod(hub + V(0, 0.5, -0.6), hub + V(0, 0.4, -0.15), 0.05, 6)]))
    m.add("xlink-gimbal", "body", DARK, box(hub + V(0, 0.45, -0.1), (0.35, 0.3, 0.3)))
    drum = prism(hub, (0, -1, 0), 8, 1.8, 0.9, start=(1, 0, 0))
    m.add("xlink-drum", "foil", GOLD[1], drum)
    blanket(m, "xlink-face", hub + V(0, -0.46, 0), (1, 0, 0), (0, 0, 1), 1.25, 1.25, GOLD, seed=21, cut=0.3, panels=(2, 2))
    m.add("xlink-rim", "body", TRUSS, torus(hub + V(0, -0.46, 0), (0, 1, 0), 0.86, 0.03, 16, 4))
    # CROSSLINK AT +Y: a white dish looking out along +Y, its feed on a tripod, a dark box beside it, on a lattice boom
    hub = V(0.35, ye + 0.2, 2.5)
    feet = [V(sx * (W / 2 + 0.05), yt + k * 1.4, H / 2 + 0.05) for sx in (-1, 1) for k in (0, 1)]
    m.add("xlink-boom", "body", TRUSS, merge([rod(f, hub + V(0, -0.5, -0.7), 0.03, 5) for f in feet] + [rod(hub + V(0, -0.5, -0.7), hub + V(0, -0.35, -0.1), 0.05, 6)]))
    m.add("xlink-box", "body", DARK, box(V(-0.75, ye - 0.2, 2.5), (0.5, 0.6, 0.9)))
    blanket(m, "xlink-box-foil", V(-0.75, ye - 0.2 + 0.31, 2.5), (1, 0, 0), (0, 0, 1), 0.5, 0.9, GOLD, seed=33, cut=0.3, panels=(1, 1))
    dish(m, "xlink-dish", hub + V(0, -0.2, 0), (0, 1, 0), 1.2, 0.38)
    # UNDER THE MIDDLE (THE EARTH SIDE): the earth-coverage horns in white drums, the spot-beam dishes, the long UHF helix
    zc = -0.2 + HC / 2
    m.add("payload-deck", "body", WHITE, box((0, -0.6, zc + 0.05), (WC - 0.1, 2.6, 0.06)))
    for x, y in ((-0.5, -1.4), (0.5, -1.4)):
        p = V(x, y, zc + 0.08)
        m.add("ec-drum", "body", WHITE, frustum(p, p + V(0, 0, 0.55), 0.42, 0.42, 18))
        m.add("ec-drum-band", "body", GREY, frustum(p + V(0, 0, 0.2), p + V(0, 0, 0.25), 0.43, 0.43, 18, caps=False))
        m.add("ec-horn", "body", SILVER, frustum(p + V(0, 0, 0.55), p + V(0, 0, 0.75), 0.12, 0.3, 14, caps=False))
        m.add("ec-horn-in", "body", DARK, disc(p + V(0, 0, 0.7), (0, 0, 1), 0.26, 14))
    for x, y, r in ((-0.6, 0.35, 0.45), (0.6, 0.35, 0.45), (0.0, 0.65, 0.3)):
        gimbal_dish(m, "spot", (x, y, zc + 0.08), (0, 0, 1), r, r * 0.35, arm=0.3, dish_col=WHITE, back_col=WHITE, arm_col=DARK, seg=16)
    # agile beam horns: a small row of gold-rimmed horns
    for k in range(5):
        p = V(-0.8 + 0.4 * k, -0.15, zc + 0.08)
        m.add("agile-horn", "body", SILVER, frustum(p, p + V(0, 0, 0.3), 0.06, 0.13, 10, caps=False))
        m.add("agile-horn-in", "body", DARK, disc(p + V(0, 0, 0.28), (0, 0, 1), 0.12, 10))
    helix(m, (0.0, -0.6, zc + 0.08), (0, 0, 1), 2.6, 0.08, radome=SILVER, band=DARK, cup_col=GREY, bands=10, seg=8, label="uhf-helix", band_r=1.15)
    # OVER THE MIDDLE (ANTI-EARTH): the helix mast with a disc on top
    zt = -0.2 - HC / 2
    helix(m, (-0.5, -1.2, zt), (0, 0, -1), 1.6, 0.07, radome=SILVER, band=DARK, cup_col=GREY, bands=7, seg=8, tip=False, label="top-helix", band_r=1.15)
    m.add("top-disc", "body", WHITE, merge([disc(V(-0.5, -1.2, zt - 1.62), (0, 0, -1), 0.55, 18), disc(V(-0.5, -1.2, zt - 1.6), (0, 0, 1), 0.55, 18)]))
    m.add("top-strut", "body", TRUSS, merge([rod((-0.5 + 0.5 * math.cos(t), -1.2 + 0.5 * math.sin(t), zt), (-0.5 + 0.45 * math.cos(t), -1.2 + 0.45 * math.sin(t), zt - 1.6), 0.015, 4) for t in (0.5, 2.6, 4.7)]))
    if block == 2:
        # THE MDR ANTENNAS: two gold nulling dishes hanging on gimbal legs under box A, six small user-coverage dishes along it
        for y in (-5.0, -3.4):
            top = V(0, y, H / 2 + 0.05)
            hang = top + V(0, 0, 0.9)
            m.add("nuller-leg", "body", TRUSS, merge([rod(top + V(sx * 0.5, sy * 0.35, 0), hang, 0.025, 5) for sx in (-1, 1) for sy in (-1, 1)]))
            m.add("nuller-gimbal", "body", DARK, box(hang, (0.3, 0.3, 0.25)))
            dish(m, "nuller", hang + V(0, 0, 0.12), (0, 0, 1), 0.55, 0.18, col=GOLD[0], back=GOLD[2], role="foil")
        for k in range(6):
            sx = -1 if k % 2 else 1
            y = (-5.7, -5.7, -4.2, -4.2, -2.6, -2.6)[k]
            gimbal_dish(m, "duca", (sx * 0.5, y, H / 2 + 0.06), (0, 0, 1), 0.22, 0.08, arm=0.22, dish_col=WHITE, back_col=WHITE, arm_col=DARK, seg=12)
    # THE WINGS: two long wings of four panels, 35 m tip to tip, from the middle box's +-X faces
    yoke = 1.0
    n = 4
    plen = (SPAN / 2 - WC / 2 - 0.22 - yoke - 0.05 * n) / n
    for sgn in (-1, 1):
        array_wing_flush(m, sgn, sgn * (WC / 2 + 0.02), n, plen, 3.0, (5, 6), yoke=yoke, cell_col=CELL, frame_col=SILVER, back_col="#3A3F48",
                   line_col="#9FAABB", z=-0.2)
    return palette(m, {(None, "#9FAABB"): SILVER, (None, "#3A3F48"): DARK, (None, "#E9EBEE"): WHITE, (None, "#C9CED6"): SILVER,
                       (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#3A3F48"): DARK, (None, "#B9BEC6"): SILVER, (None, "#8E959F"): GREY, (None, "#1A2230"): OSR,
                       ("mirror", "#1A2230"): OSR})


def dish(m, label, c, w, r, depth, col=WHITE, back=WHITE, role="body", seg=18):
    """A paraboloid looking along w from its vertex c, with its back, a feed on a tripod at the focus."""
    c, w = V(c), unit(V(w))
    u, v = lib.frame(w)
    prof = [(depth * (k / 5) ** 2, r * k / 5) for k in range(6)]
    m.add(label, role, col, lathe(c, w, prof, seg))
    bk = lathe(c - w * 0.01, w, prof, seg)
    m.add(label + "-back", role, back, (bk[0], bk[1][:, ::-1]))
    f = c + w * (r * r / (4 * depth))
    m.add(label + "-feed", "body", DARK, frustum(f - w * 0.06, f + w * 0.03, 0.04, 0.07, 10))
    m.add(label + "-strut", "body", DARK, merge([rod(c + (math.cos(t) * u + math.sin(t) * v) * r * 0.95 + w * depth * 0.95, f, 0.012, 4) for t in (0.3, 2.4, 4.5)]))


def build():
    return make(1)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
