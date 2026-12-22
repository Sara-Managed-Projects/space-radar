"""Thales Alenia Space Spacebus NEO, the all-electric geostationary bus (ESA's Neosat programme): EUTELSAT KONNECT (NEO-100, launched
2020-01-16) as this module's file, and the shared parts the two NEO-200 files build on (spacebus_neo_200_vhts.py, spacebus_neo_200_ku.py).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face); the origin is the
box's centre. The reflectors stand off the east and west (+/-Y) walls, as on every Spacebus.

PUBLISHED (EUTELSAT KONNECT): Thales Alenia Space press releases (thalesaleniaspace.com, 2019-03 'First Spacebus Neo all-electric
platform ... passes key milestone', 2019-11 'Eutelsat's KONNECT satellite ready to ship', 2020-01 launch): the first Spacebus NEO,
all-electric, Ka-band payload of 65 spot beams for Africa, 75 Gbps. Gunter's Space Page (space.skyrocket.de/doc_sdat/eutelsat-konnect.htm):
Spacebus-Neo-100, 3619 kg, two deployable arrays, four PPS-5000 plasma thrusters. McDowell's GCAT (CC BY 4.0), 45027: 5.0 m long,
2.5 m across, 30 m span. Drawn: a box 2.3 (N-S) x 2.5 (E-W) x 4.4 m, 5.0 m with the deck's feed horns and the launch ring; 30.0 m over
the wings.
READ OFF PICTURES, LOOKED AT ONLY (no free licence): Thales Alenia Space's clean-room photographs of KONNECT in Cannes (2019-02, the
payload module lowered onto the platform, '190228Thales0050CS_1100.jpg'; 2019-11, a reflector deployment test, 'Konnect_deploiement
reflecteurs_1100.jpg'); ESA's photograph of KONNECT in the acoustic chamber (resilience.esa.int, 2019-09); the maker's renders
('EUTELSAT KONNECT_1100.jpg' 2020, 'KONNECT_..._Master_Image_Programmes.jpg', and the render on Gunter's Space Page). They agree on: north
and south faces of mirror-silver OSR radiator, edged in blue tape and patched with darker tiles; east and west walls in silver blanket,
gold toward the aft end; two dark carbon reflectors off each of those walls, each backed by a gold-blanketed square frame round a ring;
dense clusters of silver feed horns on the deck's east and west edges; a dark launch ring on the aft face with gold-wrapped
thruster pods round it; straight wings of near-black cells on a dark tapering yoke.
OURS (ESTIMATED): the reflectors' 2.2 m and their arms, places and tilts; four panels of 2.4 x 2.77 m a wing and the 2.2 m yoke; the
horn counts; the thruster pods' arms; every small part's size.
"""
import math

import flib
from flib import *  # noqa: F401,F403

FILE_ID = "spacebus-neo-100"

GRAPHITE = "#3A342F"        # dark carbon, as the clean-room photographs show the reflectors (kept for the parts that are not the dishes)
GRAPHITE_BACK = "#2E2A27"
DISH_FRONT = "#9A968E"      # a reflector's front: shaped graphite as the renders show it lit, a light warm grey (a darker one read as a hole on the sheet)
DISH_BACK = "#827E76"       # its back shell, a step darker, light enough to read as a solid disc against space
OSR = "#C8CFD8"             # mirror-silver OSR tiles
OSR_D = "#8C96A3"           # their darker tiles and seams
TAPE_BLUE = "#3C5DA6"       # the blue tape round the radiators (Cannes photographs)
CELLS = "#352F35"           # near-black cells with a brown cast, as the stowed wings in the photographs and the renders show them
PANEL_BACK = "#4A4E57"
YOKE = "#3E424A"
METAL = "#8F97A3"
WHITE_F = "#DEDFDA"         # white-silver blanket on the NEO-200s' reflector frames (Kourou and Cannes photographs)


def body(m, SX, SY, SZ, wall=FOIL_SILVER, aft_band=FOIL_GOLD, band=0.3, seed=1):
    """The box: structure, the east and west walls in blanket (the aft `band` fraction in a second film), the aft face in black blanket,
    the deck in silver; north and south faces of OSR tiles edged in blue tape."""
    m.add("structure", "body", BLACK, box((0, 0, 0), (SX - 0.12, SY - 0.12, SZ - 0.12), faces="xXzZ"))  # 6 cm inside; no wall faces (the blankets cover them)
    zb = -SZ / 2 + SZ * band
    def wall_sheet(label, sy, z0, z1, tones, sd):
        h = z1 - z0
        c = (0, sy * (SY / 2 + 0.01), (z0 + z1) / 2)
        np_ = max(1, int(round(h / 1.0)))
        if sy > 0:
            blanket(m, label, c, (0, 0, 1), (1, 0, 0), h, SX, tones, seed=sd, cut=0.25, crinkle=0.016, panels=(np_, 2))
        else:
            blanket(m, label, c, (1, 0, 0), (0, 0, 1), SX, h, tones, seed=sd, cut=0.25, crinkle=0.016, panels=(2, np_))

    for sy in (-1, 1):
        if aft_band:
            wall_sheet("blanket", sy, zb, SZ / 2, wall, seed + 3 * (sy + 2))
            wall_sheet("blanket-aft", sy, -SZ / 2, zb, aft_band, seed + 11 * (sy + 2))
        else:
            wall_sheet("blanket", sy, -SZ / 2, SZ / 2, wall, seed + 3 * (sy + 2))
    blanket_box(m, "blanket-deck", (0, 0, 0), (SX, SY, SZ), FOIL_SILVER, faces="Z", seed=seed + 40, cut=0.3, crinkle=0.014)
    blanket_box(m, "blanket-aft-face", (0, 0, 0), (SX, SY, SZ), FOIL_BLACK, faces="z", seed=seed + 50, cut=0.3, crinkle=0.012)
    # north and south: OSR radiator panels, tiled (a few darker tiles), with the blue tape round each panel
    for sx in (-1, 1):
        x = sx * (SX / 2 + 0.03)
        n_rows = max(4, int(SZ / 0.5))
        n_cols = max(4, int(SY / 0.42))
        tiles, dark = [], []
        tw, th = (SY - 0.2) / n_cols, (SZ - 0.3) / n_rows
        for i in range(n_cols):
            for j in range(n_rows):
                c = (x, -SY / 2 + 0.1 + tw * (i + 0.5), -SZ / 2 + 0.15 + th * (j + 0.5))
                (dark if (i * 7 + j * 3 + (sx > 0)) % 9 == 0 else tiles).append(box(c, (0.02, tw - 0.025, th - 0.025), faces="xX"))
        m.add("radiator", "body", OSR, merge(tiles))
        m.add("radiator-dark", "body", OSR_D, merge(dark + [box((x - sx * 0.02, 0, 0), (0.01, SY - 0.15, SZ - 0.25), faces="xX")]))
        # blue tape: the outline, and a band across the middle (two radiator panels on a face)
        ed = [box((x + sx * 0.012, 0, s * (SZ / 2 - 0.13)), (0.006, SY - 0.16, 0.05), faces="xX") for s in (-1, 1)]
        ed += [box((x + sx * 0.012, s * (SY / 2 - 0.08), 0), (0.006, 0.05, SZ - 0.26), faces="xX") for s in (-1, 1)]
        ed.append(box((x + sx * 0.012, 0, 0.12 * SZ), (0.006, SY - 0.16, 0.04), faces="xX"))
        m.add("radiator-tape", "body", TAPE_BLUE, merge(ed))
        # the wing's drive comes through the radiator: a dark collar round it
        m.add("sada-collar", "body", BLACK, disc((sx * (SX / 2 + 0.045), 0, 0), (sx, 0, 0), 0.32, 18))


def deck(m, SX, SY, SZ, clusters, omnis=((-0.6, 0.0), (0.6, 0.0)), sensor=(0.0, 0.35)):
    """The Earth deck: feed-horn clusters (x, y, rows, cols, tilt toward their wall), TT&C omnis, the Earth sensor, a star tracker."""
    zf = SZ / 2 + 0.01
    for x, y, r, c, tilt in clusters:
        sg = 1 if y > 0 else -1
        n = (0, sg * math.sin(math.radians(tilt)), math.cos(math.radians(tilt)))
        m.add("feed-bench", "body", OSR_D, box((x, y, zf + 0.08), ((c + 0.6) * 0.13, (r + 0.6) * 0.13, 0.16)))
        horn_array(m, "feed", (x, y, zf + 0.16), n, (1, 0, 0), r, c, 0.13, 0.055, 0.26, plate_col=METAL, horn_col=FOIL_SILVER[0])
    for x, y in omnis:
        omni(m, (x, y, zf), (0, 0, 1), 0.55)
    m.add("earth-sensor", "body", BLACK, box((sensor[0], sensor[1], zf + 0.08), (0.22, 0.2, 0.16)))
    m.add("earth-sensor-eye", "body", METAL, frustum((sensor[0], sensor[1], zf + 0.16), (sensor[0], sensor[1], zf + 0.24), 0.05, 0.07, 10))
    tracker(m, (-SX / 2 + 0.25, 0.25, zf), (-0.5, 0.2, 1), up=(0, 1, 0))
    tracker(m, (-SX / 2 + 0.25, -0.25, zf), (-0.5, -0.2, 1), up=(0, 1, 0))


def aft(m, SX, SY, SZ, ring_r=0.83, pod_col=FOIL_GOLD):
    """The aft face: the launch interface (a dark cone and ring, a black disc inside), four plasma-thruster pods round it, gold-wrapped
    boxes on short arms, each with its PPS-5000 (a grey body, a dark exit) looking aft."""
    za = -SZ / 2 - 0.02
    m.add("adapter-cone", "body", METAL, frustum((0, 0, za), (0, 0, za - 0.25), ring_r * 0.92, ring_r, 32, caps=False))
    m.add("adapter-ring", "body", BLACK, torus((0, 0, za - 0.26), (0, 0, 1), ring_r, 0.035, 36, 6))
    m.add("adapter-floor", "body", BLACK, disc((0, 0, za - 0.02), (0, 0, -1), ring_r * 0.9, 32))
    m.add("adapter-bolts", "body", WHITE, merge([box((ring_r * 0.7 * math.cos(a), ring_r * 0.7 * math.sin(a), za - 0.03), (0.05, 0.05, 0.02))
                                                 for a in (k * math.pi / 4 + 0.3 for k in range(8))]))
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        p = V(math.cos(a) * (SX / 2 - 0.35), math.sin(a) * (SY / 2 - 0.35), za)
        out = unit(V(math.cos(a), math.sin(a), 0))
        m.add("thruster-arm", "body", METAL, rod(p, p + out * 0.18 + V(0, 0, -0.12), 0.04, 6))
        q = p + out * 0.22 + V(0, 0, -0.25)
        blanket_box(m, "thruster-pod", q, (0.32, 0.32, 0.22), pod_col, faces="xXyYz", seed=60 + k, cut=0.12, crinkle=0.01, panels=(1, 1), pad=0.0)
        m.add("pps", "body", METAL, frustum(q + V(0, 0, -0.11), q + V(0, 0, -0.2), 0.1, 0.11, 14))
        m.add("pps-exit", "body", BLACK, disc(q + V(0, 0, -0.205), (0, 0, -1), 0.085, 14, r_in=0.03))
    # star trackers low on the east wall, looking out and aft
    tracker(m, (0.5, SY / 2 + 0.02, -SZ / 2 + 0.5), (0, 1, -0.5), up=(1, 0, 0))


def frame_ring(c, R, r, depth, rho, n_pts=20, rad=0.05):
    """A ring of rods on the back of a dish at radius rho (fraction of r)."""
    pts = [back_point(c, R, r, depth, rho, 2 * math.pi * k / n_pts) for k in range(n_pts)]
    return merge([rod(pts[k], pts[(k + 1) % n_pts], rad, 6) for k in range(n_pts)])


def back_point(c, R, r, depth, rho, a, off=0.07):
    """A point `off` behind the dish surface at fraction rho of its radius, angle a."""
    s = rho
    p = R @ np.array([s * r * math.cos(a), s * r * math.sin(a), depth * s * s])
    return V(c) + p - R[:, 2] * off


def dish_shell(c, n, r, depth, up=(1, 0, 0), seg=36, rings=10, th=0.06):
    """A solid paraboloid dish of radius r opening along n: the front (concave) shell, the back shell `th` behind it with its faces kept
    per ring and sector so a pattern can be coloured on the shell itself, and the edge band closing the two. Returns
    (front, back_tris, edge, R): back_tris a list of (rho_mid, angle_mid, P, F) per quad so the caller can sort faces into colours."""
    R = up_frame(n, up)
    c = V(c)
    t = np.linspace(0, 2 * math.pi, seg, endpoint=False)
    rho = np.linspace(0.0, 1.0, rings + 1)
    def pt(s, a, off):
        return c + R @ np.array([s * r * math.cos(a), s * r * math.sin(a), depth * s * s + off])
    P, F = [], []
    for s in rho:
        for a in t:
            P.append(pt(s, a, 0.0))
    for k in range(rings):
        for i in range(seg):
            j = (i + 1) % seg
            p0, p1, p2, p3 = k * seg + i, k * seg + j, (k + 1) * seg + j, (k + 1) * seg + i
            F += [[p0, p2, p1], [p0, p3, p2]]  # facing n, the concave side (glTF faces are one-sided)
    front = (np.array(P), np.array(F, dtype=np.int64))
    back = []
    for k in range(rings):
        for i in range(seg):
            a0, a1 = t[i], t[i] + 2 * math.pi / seg
            q = np.array([pt(rho[k], a0, -th), pt(rho[k], a1, -th), pt(rho[k + 1], a1, -th), pt(rho[k + 1], a0, -th)])
            back.append(((rho[k] + rho[k + 1]) / 2, (a0 + a1) / 2, q, np.array([[0, 1, 2], [0, 2, 3]], dtype=np.int64)))  # facing -n, away from the feed
    EP, EF = [], []
    for i in range(seg):
        EP += [pt(1.0, t[i], 0.0), pt(1.0, t[i], -th)]
    for i in range(seg):
        j = (i + 1) % seg
        a0, b0, a1, b1 = 2 * i, 2 * i + 1, 2 * j, 2 * j + 1
        EF += [[a0, b0, b1], [a0, b1, a1]]
    edge = (np.array(EP), np.array(EF, dtype=np.int64))
    return front, back, edge, R


def _near(a, centre, half):
    d = (a - centre + math.pi) % (2 * math.pi) - math.pi
    return abs(d) < half


def side_reflector(m, label, sgn, wall_y, hinge, c, feed, d, style, frame_col, front=None, back=None, up=(1, 0, 0), aim=0.45):
    """One deployed reflector off the east (+1) or west (-1) wall, a SOLID shell (review of #1762: a reflector is a shaped graphite shell, not
    a wire frame): the front in the reflector's colour, looking between its feed (the horn cluster on the deck edge, drawn by deck()) and the
    Earth; the back a darker shell whose blanketed stiffeners are faces OF THE SHELL in `frame_col` (no rods): `style` 'square' = an outer
    band and four ribs to it (KONNECT's square-framed backs, read as their ring), 'wheel' = rim band, inner ring and six spokes (KONNECT VHTS),
    'cross' = rim band, inner ring and an X (EUTELSAT 10B's photographs), 'ribs' = ten plain radial ribs (a ribbed grey dish); a hub and a
    deployment arm from the hinge on the wall."""
    front = front or DISH_FRONT
    back = back or DISH_BACK
    c, feed = V(c), V(feed)
    n = unit(unit(feed - c) * (1 - aim) + V(0, 0, 1) * aim)
    r, depth = d / 2, d * 0.1
    fr, bk, edge, R = dish_shell(c, n, r, depth, up)
    m.add(label + "-front", "body", front, fr)
    rib_w = 0.07 * 2.2 / d          # a rib about 7 cm of arc at the rim, whatever the dish's size
    plain, pattern = [], []
    for rm, am, q, f in bk:
        if style == "ribs":
            on = rm > 0.15 and any(_near(am, 2 * math.pi * k / 10, max(rib_w, math.pi / 36)) for k in range(10))
        else:
            on = rm > 0.92
            if style == "square":
                on = on or (rm > 0.2 and any(_near(am, math.pi / 4 + k * math.pi / 2, max(rib_w, math.pi / 36)) for k in range(4)))
            elif style == "wheel":
                on = on or (0.42 < rm < 0.52) or (rm > 0.45 and any(_near(am, k * math.pi / 3, max(rib_w, math.pi / 36)) for k in range(6)))
            elif style == "cross":
                on = on or (0.5 < rm < 0.6) or (any(_near(am, math.pi / 4 + k * math.pi / 2, max(rib_w, math.pi / 36)) for k in range(4)))
        (pattern if on else plain).append((q, f))
    def cat(lst):
        Ps, Fs, o = [], [], 0
        for q, f in lst:
            Ps.append(q); Fs.append(f + o); o += len(q)
        return (np.concatenate(Ps), np.concatenate(Fs))
    m.add(label + "-back", "body", back, cat(plain))
    m.add(label + "-stiffener", "body", METAL, cat(pattern))  # the ribs in the shell's own metal grey: a white or gold pattern on the back read as a wire wheel
    m.add(label + "-edge", "body", back, edge)
    hub = c - n * 0.2
    # the hub: a cone from inside the shell's thickness, open (no end discs, which would share planes with the shell; coplanar.py)
    m.add(label + "-hub", "body", METAL, frustum(c - n * 0.04, hub, 0.13, 0.04, 10, caps=False))
    hinge = V(hinge)
    mid = hinge + V(0, sgn * 0.3, 0)
    m.add(label + "-hinge", "body", METAL, box(hinge, (0.2, 0.14, 0.2)))
    m.add(label + "-arm", "foil", frame_col, merge([rod(hinge, mid, 0.05, 6), rod(mid, hub, 0.05, 6)]))


def neo_wing(m, sgn, x0, n, plen, pw, cells, yoke, sada=0.4, gap=0.06, z=0.0, cross_at=None, thick=0.035):
    """One wing out of the +/-X face at x0: the drive, a dark tapering yoke (a plate from the drive's width to the panel's, as the
    maker's renders draw it), then n panels of near-black cells on +Y, with hinges; `cross_at` = the panel that also carries a panel
    each side across the wing (KONNECT VHTS)."""
    s = sgn
    m.add("sada", "body", METAL, frustum((x0, 0, z), (x0 + s * sada, 0, z), 0.16, 0.14, 14))
    m.add("sada-foil", "foil", FOIL_BLACK[0], frustum((x0 + s * 0.05, 0, z), (x0 + s * (sada - 0.08), 0, z), 0.175, 0.175, 14, caps=False))
    xa, xb = x0 + s * sada, x0 + s * (sada + yoke)
    m.add("yoke", "body", YOKE, plate([V(xa, 0, z - 0.2), V(xb, 0, z - pw * 0.48), V(xb, 0, z + pw * 0.48), V(xa, 0, z + 0.2)], 0.03, (0, 1, 0)))
    m.add("yoke-tube", "body", METAL, merge([rod((xa, 0.02, z + k * 0.18), (xb, 0.02, z + k * pw * 0.46), 0.03, 6) for k in (-1, 1)]))
    xs = xb + s * gap

    def panel(xc, zc, su, sv):
        for role, col, mesh in lib.cell_panel((xc, 0, zc), (0, 0, 1), (1, 0, 0), su, sv, cells, 0.012, PANEL_BACK, cell_col=CELLS, thick=thick, back_col=PANEL_BACK, border=0.04):
            m.add("panel", role, col, mesh)

    for i in range(n):
        xc = xs + s * plen / 2
        panel(xc, z, pw, plen)
        if cross_at is not None and i == cross_at:
            for k in (-1, 1):
                panel(xc, z + k * (pw + gap), pw, plen)
                m.add("hinge", "body", METAL, merge([box((xc + j * plen * 0.3, 0, z + k * (pw / 2 + gap / 2)), (0.1, thick * 1.5, gap + 0.02)) for j in (-1, 1)]))
        if i < n - 1:
            m.add("hinge", "body", METAL, merge([box((xs + s * (plen + gap / 2), 0, z + k * pw * 0.3), (gap + 0.02, thick * 1.5, 0.1)) for k in (-1, 1)]))
        xs += s * (plen + gap)
    return xs


FOLDS = {(None, "#2A2D33"): BLACK, (None, "#1E2025"): BLACK, (None, "#2E3238"): BLACK, (None, "#1A2230"): BLACK, (None, "#9AA1AB"): METAL,
         (None, "#3A3F48"): YOKE, (None, "#6C737E"): METAL, (None, "#8F97A3"): METAL, (None, OSR_D): METAL,
         (None, GRAPHITE_BACK): GRAPHITE, (None, "#8E959F"): METAL, (None, PANEL_BACK): YOKE, (None, "#24272E"): BLACK,
         ("foil", "#B8913E"): "#C9A24A", ("foil", "#D6B25C"): "#C9A24A", ("foil", "#D1D6DC"): "#C3C9D0", ("foil", "#33373F"): "#2A2D34",
         ("foil", "#24272D"): "#2A2D34", ("body", "#C3C9D0"): OSR, ("body", WHITE_F): OSR, ("body", "#E6E9EE"): OSR}


def build():
    m = Model(FILE_ID)
    SX, SY, SZ = 2.3, 2.5, 4.4
    zf = SZ / 2
    body(m, SX, SY, SZ, wall=FOIL_SILVER, aft_band=FOIL_GOLD, band=0.32, seed=3)
    # four feed clusters, two on each of the deck's east and west edges, leaning out to their reflectors
    cl = []
    for sg in (-1, 1):
        cl += [(0.5, sg * (SY / 2 - 0.3), 3, 3, 28), (-0.5, sg * (SY / 2 - 0.3), 3, 4, 22)]
    deck(m, SX, SY, SZ, cl, omnis=((-0.75, 0.0), (0.85, 0.0)), sensor=(0.0, 0.0))
    aft(m, SX, SY, SZ, ring_r=0.83)
    # four reflectors of 2.2 m: an upper one far out at the deck's height and a lower one closer in, on each side
    for sg in (-1, 1):
        y0 = sg * SY / 2
        side_reflector(m, "reflector-high", sg, y0, (0.5, y0 + sg * 0.08, zf - 0.35), (0.6, y0 + sg * 2.3, zf + 0.25), (0.5, sg * (SY / 2 - 0.3), zf + 0.4),
                       2.2, "square", FOIL_GOLD[0])
        side_reflector(m, "reflector-low", sg, y0, (-0.5, y0 + sg * 0.08, zf - 1.6), (-0.6, y0 + sg * 1.45, zf - 1.55), (-0.5, sg * (SY / 2 - 0.3), zf + 0.4),
                       2.2, "square", FOIL_GOLD[0])
    for sg in (-1, 1):
        neo_wing(m, sg, sg * (SX / 2 + 0.04), 4, 2.77, 2.4, (8, 9), 2.2, sada=0.4, z=0.3)
    return palette(m, FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
