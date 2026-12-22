"""EUTELSAT HOTBIRD 13F and 13G (Airbus Eurostar Neo, twins, launched 2022 and 2023 to 13 degrees East): one model for both.

Metres, the app's axes for a satellite: +Z the Earth deck (the bus's long axis, the launch axis), +X the wing axis (the north and south
radiator faces the wings leave from), +Y the side the cells face; the two gold faces square to Y are the east and west faces that carry
the reflectors. The origin is the body's centre.

PUBLISHED: the Eurostar Neo bus, launch mass about 4.5 t, about 22 kW, all-electric (electric orbit raising in under five months),
Ku band (Airbus press of 2022-09 and 2023-03, airbus.com); the plasma
thrusters ride on robotic deployment and pointing arms, one with a camera at its tip (Airbus, "Geo eye spy", 2023-03); 7.0 m long,
3.0 m across, 40 m span (J. McDowell's GCAT).
READ OFF PICTURES, LOOKED AT ONLY (Airbus/ESA photographs of 13F and 13G in the Toulouse mechanical test hall and finished, 2022-07 and
2022-09, esa.int multimedia; ESA/Airbus photograph of the deployment and pointing arm, 2020; Eutelsat/Airbus in-orbit selfies of 13F and
13G, 2023, as reproduced by asdnews.com; all rights reserved, looked at only): a tall box, gold blanket on the east and
west faces, broad silver radiators on the north and south faces carrying small grey squares, their Earth-end corners cut off; on each
gold face a stowed dark-grey carbon reflector held in a gold-wrapped square frame; in orbit three large round reflectors to each side,
white sunshields on their fronts, fanned round the body; the feeds as white-capped horns on the deck edges; two gold-wrapped arms at the
aft end, each ending in a plate with two plasma thrusters (white drums); white star trackers at the top of a gold face; the wings
near-black cells cut by grey lines on a white A-frame yoke.
REDRAWN 22 Dec 2026 (the licence rule): an artist's view on a source this repository no longer uses is no longer drawn from. The wings'
deployed form (an inner panel and then pairs of panels side by side) is OURS now, the stowed stack the photographs show opened out; the
rest stands on the photographs; the shape is unchanged.
OURS (not published): the body 2.8 x 3.0 x 6.0 m inside the cited envelope, every reflector's size (2.6 m), place and tilt, the arms'
lengths and pose, the radiators' outline and the squares on them, the deck's dish, horns and sensors, the panels 3.9 x 2.3 m (an inner
one and three pairs, so the span is the cited 40 m), the harness.
"""
import flib
from flib import *  # noqa: F401,F403
from glib import dish_parts

FILE_ID = "eurostar-neo-hotbird"
BX, BY = 2.8, 3.0
Z0, Z1 = -3.0, 3.0
GOLD2 = FOIL_GOLD[:2]
WHITE = "#E6E8EA"
OSR = "#C4CBD3"
TILE = "#7F8792"
FRAME = "#8F97A3"
DARK = "#25282F"
CARBON = "#3C4048"
CELL = "#1F2A45"
LINE = "#8F97A3"


def body(m, radiator_tiles=22, seed=0):
    """The box: gold east and west faces, silver north and south radiators with their Earth-end corners cut, gold deck and aft end."""
    zc = (Z0 + Z1) / 2
    m.add("structure", "body", DARK, box((0, 0, zc), (BX - 0.12, BY - 0.12, Z1 - Z0 - 0.12), faces="xX"))  # 6 cm inside; only the faces under the radiators (the blankets cover the rest)
    for sy in (-1, 1):
        u, v = ((1, 0, 0), (0, 0, 1)) if sy < 0 else ((0, 0, 1), (1, 0, 0))
        su, sv = (BX, Z1 - Z0) if sy < 0 else (Z1 - Z0, BX)
        blanket(m, "blanket", (0, sy * (BY / 2 + 0.01), zc), u, v, su, sv, GOLD2, seed=11 + sy + seed, cut=0.26, crinkle=0.016, panels=(2, 4) if sy < 0 else (4, 2))
    blanket(m, "blanket", (0, 0, Z1 + 0.01), (1, 0, 0), (0, 1, 0), BX, BY, GOLD2, seed=31 + seed, cut=0.26, crinkle=0.012, panels=(2, 2))
    blanket(m, "blanket", (0, 0, Z0 - 0.01), (0, 1, 0), (1, 0, 0), BY, BX, GOLD2, seed=37 + seed, cut=0.26, crinkle=0.012, panels=(2, 2))
    rng = np.random.default_rng(5 + seed)
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.02)
        h = BY / 2 + 0.02
        out = [V(x, -h, Z0 + 0.05), V(x, h, Z0 + 0.05), V(x, h, Z1 - 0.55), V(x, h - 0.55, Z1 + 0.05), V(x, -h + 0.55, Z1 + 0.05), V(x, -h, Z1 - 0.55)]
        m.add("radiator", "body", OSR, plate(out, 0.03, (sx, 0, 0)))
        # each edge rod runs 5 cm past its corners, so its end cap stands clear of the mirror plate's side faces (coplanar.py, #1762 review)
        ends = [(out[i], out[(i + 1) % len(out)]) for i in range(len(out))]
        m.add("radiator-edge", "body", FRAME, merge([rod(a - unit(b - a) * 0.05, b + unit(b - a) * 0.05, 0.05, 4) for a, b in ends]))
        # the small grey squares scattered on the mirrors, and seams of the mirror tiles
        sq = []
        for k in range(radiator_tiles):
            y, z = rng.uniform(-h + 0.25, h - 0.25), rng.uniform(Z0 + 0.3, Z1 - 0.7)
            s = rng.choice([0.08, 0.12, 0.16])
            sq.append(box((x + sx * 0.03, y, z), (0.008, s, s * rng.choice([1.0, 1.5]))))  # 1 cm proud of the mirror
        m.add("radiator-tile", "body", TILE, merge(sq))
        m.add("radiator-seam", "body", FRAME, merge([box((x + sx * 0.022, 0, z), (0.006, 2 * h - 0.1, 0.012)) for z in np.linspace(Z0 + 0.6, Z1 - 0.9, 7)]))  # 4 mm proud
        lugs(m, "lug", [V(x, y, z) for y in (-1.0, 1.0) for z in (-2.2, -0.4, 1.4)], (sx, 0, 0), size=(0.1, 0.08, 0.06), colour=DARK)
        harness(m, [(x + sx * 0.03, -1.3, Z0 + 0.2), (x + sx * 0.03, -1.3, 0.2), (x + sx * 0.03, -0.7, 1.0), (x + sx * 0.03, -0.7, Z1 - 0.8)], r=0.014, colour=FRAME)
    # the launch adapter (a 1666 ring) at the aft end
    m.add("adapter", "body", FRAME, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.3), 0.8, 0.84, 28, caps=False))
    m.add("adapter-flange", "body", DARK, disc((0, 0, Z0 - 0.3), (0, 0, -1), 0.88, 28, r_in=0.76))


def reflector(m, sy, c, n, r, foot, label="reflector", up=(1, 0, 0), frame=True):
    """A deployed reflector beside a gold face: white sunshield front, dark carbon back, a gold-wrapped square frame on the back, and a
    gold arm to its hinge on the face (`foot`)."""
    c, n = V(c), unit(V(n))
    front, back, rim, R = dish_parts(c, n, r, r, r * 0.22, up=up, seg=24, rings=4)
    # dish_parts' first shell is drawn toward the convex side and its second toward the concave side (seen from n): the sunshield
    # is the concave face, the carbon the convex one
    m.add(label, "body", WHITE, back)
    m.add(label + "-back", "body", CARBON, front)
    m.add(label + "-rim", "body", FRAME, rim)
    u, v = R[:, 0], R[:, 1]
    b = c - n * 0.1
    if frame:
        s = r * 0.72
        pts = [b + (u * i + v * j) * s for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        m.add(label + "-frame", "foil", FOIL_GOLD[0], merge([rod(pts[k], pts[(k + 1) % 4], 0.045, 5) for k in range(4)]))
        m.add(label + "-frame", "foil", FOIL_GOLD[0], rod(pts[0], pts[2], 0.035, 5))
    f = V(foot)
    # the arm meets the reflector at the rim nearest its hinge (never through the dish), the frame's corner behind it
    d = f - c
    d = unit(d - np.dot(d, n) * n)
    e = np.cross(n, d)
    rim_pt = c + d * r * 0.95 + n * r * 0.2
    m.add(label + "-arm", "foil", FOIL_GOLD[1], merge([rod(f, rim_pt + e * r * 0.25, 0.05, 6), rod(f + V(0, 0, -0.5), rim_pt - e * r * 0.25, 0.04, 6),
                                                    rod(rim_pt, b + d * r * 0.5, 0.035, 5)]))
    m.add(label + "-hinge", "body", DARK, box(f + V(0, sy * 0.06, -0.25), (0.26, 0.12, 0.62)))


def feed(m, p, aim, r=0.16, L=0.45):
    """A feed horn on the deck edge looking toward its reflector: a grey throat, a white-capped mouth."""
    p, w = V(p), unit(V(aim))
    m.add("feed-throat", "body", FRAME, frustum(p - w * 0.25, p, 0.07, 0.08, 10))
    m.add("feed", "body", WHITE, frustum(p, p + w * L, 0.08, r, 14, caps=False))
    m.add("feed-cap", "body", WHITE, disc(p + w * L, w, r, 14))


def dps_arm(m, sy, sx=-1):
    """The deployment and pointing arm at the aft end of a gold face: a shoulder, two gold-wrapped limbs, a plate with two plasma
    thrusters (white drums, dark exits)."""
    sh = V(sx * 0.95, sy * (BY / 2 + 0.12), Z0 + 0.35)
    el = sh + V(sx * 0.55, sy * 0.85, -0.55)
    wr = el + V(-sx * 0.25, sy * 0.95, -0.15)
    m.add("dps-shoulder", "foil", FOIL_GOLD[0], box(sh, (0.36, 0.3, 0.36)))
    m.add("dps-arm", "foil", FOIL_GOLD[1], merge([rod(sh, el, 0.12, 8), rod(el, wr, 0.1, 8)]))
    m.add("dps-joint", "foil", FOIL_GOLD[0], merge([sphere(el, 0.15, 5, 8), sphere(wr, 0.13, 5, 8)]))
    d = unit(V(sx * 0.15, sy * 0.45, -1.0))
    R = up_frame(d, (1, 0, 0))
    m.add("dps-plate", "body", WHITE, box(wr + d * 0.1, (0.62, 0.32, 0.08), R))
    for k in (-1, 1):
        q = wr + d * 0.14 + R[:, 0] * k * 0.16
        m.add("thruster", "body", WHITE, frustum(q, q + d * 0.2, 0.13, 0.13, 14))
        m.add("thruster-exit", "body", DARK, disc(q + d * 0.206, d, 0.1, 14))
    # the selfie camera at the tip of one arm
    if sy > 0:
        m.add("camera", "body", DARK, box(wr + V(0, sy * 0.18, 0.05), (0.1, 0.12, 0.1)))


def deck(m, dish=True):
    """The Earth deck: star trackers, an Earth sensor, omni antennas, a steerable dish in the middle."""
    fz = Z1 + 0.02
    if dish:
        gimbal_dish(m, "spot", (0.0, 0.0, fz), (0, 0, 1), 0.5, 0.12, arm=0.4, dish_col=WHITE, back_col=WHITE, arm_col=DARK, seg=20)
    m.add("earth-sensor", "body", WHITE, merge([box((x, 0.75, fz + 0.07), (0.18, 0.18, 0.14)) for x in (-0.5, 0.5)]))
    m.add("earth-sensor-eye", "body", DARK, merge([disc((x, 0.75, fz + 0.146), (0, 0, 1), 0.05, 8) for x in (-0.5, 0.5)]))
    for x in (-1.1, 1.1):
        m.add("omni", "body", FRAME, rod((x, -0.9, fz), (x, -0.9, fz + 0.35), 0.02, 5))
        m.add("omni-tip", "body", WHITE, frustum((x, -0.9, fz + 0.35), (x, -0.9, fz + 0.5), 0.05, 0.0, 8, caps=False))
    # white star trackers high on the -Y gold face, leaning out (the finished photographs)
    for x in (-0.9, -0.35):
        p = V(x, -BY / 2 - 0.02, Z1 - 0.35)
        d = unit(V(0.2, -1, 0.7))
        m.add("star-tracker", "body", WHITE, frustum(p, p + d * 0.3, 0.09, 0.11, 12))
        m.add("star-tracker-lens", "body", DARK, disc(p + d * 0.306, d, 0.08, 12))


def wing(m, sgn, zw=-0.5, PL=3.9, PW=2.3, GAP=0.06, YOKE=1.9, ranks=3):
    """A wing: a drive, a white A-frame yoke, an inner panel, then `ranks` pairs of panels side by side (one each side of the axis)."""
    x0 = sgn * (BX / 2 + 0.04)
    m.add("sada", "body", DARK, frustum((x0, 0, zw), (x0 + sgn * 0.35, 0, zw), 0.17, 0.14, 12))
    xe = x0 + sgn * (0.35 + YOKE)
    for k in (-1, 1):
        m.add("yoke", "body", WHITE, rod((x0 + sgn * 0.35, 0, zw), (xe, 0, zw + k * PW * 0.42), 0.04, 6))
    m.add("yoke", "body", WHITE, rod((xe, 0, zw - PW * 0.46), (xe, 0, zw + PW * 0.46), 0.035, 6))
    cs = [(xe + sgn * PL / 2, zw)]
    xs = xe + sgn * (PL + GAP)
    for i in range(ranks):
        cs += [(xs + sgn * PL / 2, zw + k * (PW + GAP) / 2) for k in (-1, 1)]
        xs += sgn * (PL + GAP)
    for xc, z in cs:
        # FLUSH (coplanar review of #1762): the +Y face is one plane cut into the dark frame border, the grey lines between the cells and
        # the cells themselves; the substrate box has no +Y face, so nothing lies on anything
        m.add("panel-frame", "body", DARK, box((xc, 0, z), (PL, 0.03, PW), faces="xXzZ"))
        m.add("panel-back", "body", CARBON, box((xc, 0, z), (PL, 0.03, PW), faces="y"))
        fy = 0.015
        bw = 0.04 - 0.0125
        ring = [grid((xc, fy, z + k * (PW / 2 - bw / 2)), (0, 0, 1), (1, 0, 0), bw, PL) for k in (-1, 1)]
        ring += [grid((xc + k * (PL / 2 - bw / 2), fy, z), (0, 0, 1), (1, 0, 0), PW - 2 * bw, bw) for k in (-1, 1)]
        m.add("panel-frame", "body", DARK, merge(ring))
        cm, gm = tiled_face((xc, fy, z), (0, 0, 1), (1, 0, 0), PW - 2 * bw, PL - 2 * bw, (3, 4), 0.025, 0.0125)
        m.add("solar-panel", "solar-panel", CELL, cm)
        m.add("panel-line", "body", LINE, gm)
    hs = [box((xe + sgn * (PL + GAP / 2), 0, zw + k * 0.6), (GAP + 0.05, 0.05, 0.12)) for k in (-1, 1)]
    xs = xe + sgn * (PL + GAP)
    for i in range(ranks - 1):
        hs += [box((xs + sgn * (PL + GAP / 2), 0, zw + k * (PW + GAP) / 2), (GAP + 0.05, 0.05, 0.12)) for k in (-1, 1)]
        xs += sgn * (PL + GAP)
    m.add("hinge", "body", DARK, merge(hs))
    return xs


FOLDS = {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#1C1E22"): DARK, (None, "#9AA1AB"): FRAME,
         (None, "#3A3F48"): DARK, (None, "#1A2230"): DARK, (None, "#B9BEC6"): FRAME, (None, "#3A3F48"): CARBON, (None, "#E9EBEE"): WHITE,
         (None, "#3A3F48"): CARBON, ("body", "#8E959F"): FRAME, (None, "#E8E6DE"): WHITE, ("foil", "#D6B25C"): FOIL_GOLD[0]}


def build():
    m = Model(FILE_ID)
    body(m)
    deck(m)
    fz = Z1 + 0.02
    # three reflectors to each side, fanned: two high and wide apart, one lower and further out; each fed by a horn on the deck edge
    R0 = 1.3
    for sy in (-1, 1):
        spots = ((-1.45, 1.75, 2.15, (0.35, -0.75 * sy, 0.55)), (1.45, 1.75, 2.15, (-0.35, -0.75 * sy, 0.55)), (0.0, -0.35, 2.75, (0.0, -0.9 * sy, 0.45)))
        for k, (x, z, dy, n) in enumerate(spots):
            c = V(x, sy * (BY / 2 + dy), z)
            foot = V(x * 0.45, sy * (BY / 2 + 0.03), -0.6 + 0.4 * k)
            reflector(m, sy, c, n, R0, foot)
            p = V(x * 0.45, sy * (BY / 2 - 0.25), fz)
            feed(m, p, unit(c - p + V(0, 0, -0.6)))
        dps_arm(m, sy, sx=-sy)
    for sgn in (-1, 1):
        wing(m, sgn)
    return palette(m, FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)


def tiled_face(c, u, v, su, sv, cells, gap, border=None):
    """A FLUSH cell face (as the smallsat-1 review's lib.tiled_face, kept here so this module does not wait for it): the rectangle centred on
    c (face u x v) cut along every cell edge, so the cells and the gaps between them are separate, non-overlapping faces of one plane.
    Returns (cells mesh, gaps mesh)."""
    c, u, v = V(c), unit(u), unit(v)
    nu, nv = cells
    bd = gap if border is None else border
    cu = (su - 2 * bd - (nu - 1) * gap) / nu
    cv = (sv - 2 * bd - (nv - 1) * gap) / nv

    def cuts(s, n, cl):
        xs, kinds = [-s / 2], []
        x = -s / 2 + bd
        xs.append(x); kinds.append(False)
        for i in range(n):
            x += cl; xs.append(x); kinds.append(True)
            if i < n - 1:
                x += gap; xs.append(x); kinds.append(False)
        xs.append(s / 2); kinds.append(False)
        return xs, kinds
    us, uk = cuts(su, nu, cu)
    vs, vk = cuts(sv, nv, cv)
    cell, rest = [], []
    for i in range(len(uk)):
        for j in range(len(vk)):
            w, h = us[i + 1] - us[i], vs[j + 1] - vs[j]
            if w <= 1e-9 or h <= 1e-9:
                continue
            q = grid(c + u * (us[i] + w / 2) + v * (vs[j] + h / 2), u, v, w, h)
            (cell if uk[i] and vk[j] else rest).append(q)
    return merge(cell), merge(rest)
