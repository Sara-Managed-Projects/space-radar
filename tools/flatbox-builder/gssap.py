"""GSSAP (Geosynchronous Space Situational Awareness Program; Orbital ATK, now Northrop Grumman, on the GEOStar-1 bus), launched in
pairs from 2014: on the map USA 271 (2016-052B, 41745, GSSAP 4 "Hornet 4"), USA 324 (2022-006A, 51280, GSSAP 5) and USA 325
(2022-006B, 51281, GSSAP 6).

Metres, the app's axes: +Z the Earth face, +X the wing axis, +Y the side the cells face. The origin is the body's centre.

PUBLISHED: about 500 kg each, the GEOStar-1 configuration, electro-optical sensors, two deployable solar arrays and batteries
(Gunter's Space Page, space.skyrocket.de/doc_sdat/gssap-1.htm); the launches and USA numbers (the same page, and
designation-systems.net/dusrm/app3/gssap.html); a span of about 5 m and a body of about 2.0 x 2.0 m (GCAT, J. McDowell).
READ OFF PICTURES, LOOKED AT ONLY (both US government works, public domain): the US Air Force artist's rendering of two GSSAP craft
(commons.wikimedia.org/wiki/File:Geosynchronous_Space_Situational_Awareness_Program.jpg, from the AFSPC fact sheet, 2014) and the
US Space Force line drawing of 2023 (commons.wikimedia.org/wiki/File:GSSAP_satellite_for_National_Coloring_Book_Day_(7946913).jpg):
a near-cube in gold blanket with taped panel outlines stepping across the wing faces; on one face (the face the cells turn toward
in both pictures) a large ring on four spokes carrying a small white box and a red-capped nozzle, framed by a raised hood whose
top and left sides stand proud and whose corners are cut; a small tilted silver plate (a sun sensor) under the ring, a stalk below;
on the face above it a raised band along the wing axis, white blocks with twin stalks at its corners, a ribbed whip and a small
white dome; each wing a narrow inner panel on a white substrate with its root corners cut and its cells stepped back from the
body, a long hinge rod, then a broad outer panel of deep blue cells with a few white squares.
OURS (not published): the body's 1.6 m cube (from the 5 m span and the pictures' proportions; GCAT's 2.0 m is taken as the
stowed envelope), every part's size, the ring read as the sensor's aperture or stack interface (the pictures do not say which;
it is put on +Y as the pictures show it facing the same way as the cells), the far (-Y) and bottom (-Z) faces, which no picture
shows: blanket with a radiator and a few blocks.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gssap"
S = 1.6                      # the body's cube
H = S / 2
WHITE = "#E4E6E3"
SILVER = "#B9BEC6"
DARK = "#24272D"
RED = "#B3261E"
CELL = "#1F3483"
SUBSTRATE = "#D9DCDF"


def corner_block(m, p, up, stalks=2):
    """A white block on a corner of a face, with thin stalks (thrusters / antennas) standing off it."""
    p, n = V(p), unit(V(up))
    R = up_frame(n, (1, 0, 0) if abs(n[0]) < 0.9 else (0, 0, 1))
    m.add("block", "body", WHITE, box(p + n * 0.05, (0.17, 0.13, 0.1), R))
    u = R[:, 0]
    for k in range(stalks):
        o = p + n * 0.1 + u * (0.04 * (2 * k - (stalks - 1)))
        m.add("stalk", "body", SILVER, rod(o, o + n * 0.1, 0.012, 5))
        m.add("stalk-cap", "body", WHITE, rod(o + n * 0.1, o + n * 0.125, 0.02, 6))


def wing(m, sgn):
    """One wing out of the +/-X face: a drive, the narrow inner panel on a white substrate with cut root corners and stepped cells,
    a long hinge rod, the broad outer panel of cells with a few white squares. The cells face +Y."""
    s = sgn
    x0 = s * (H + 0.012)
    m.add("sada", "body", DARK, frustum((x0, 0, 0), (x0 + s * 0.12, 0, 0), 0.1, 0.085, 12))
    m.add("sada-ring", "body", SILVER, frustum((x0 + s * 0.06, 0, 0), (x0 + s * 0.08, 0, 0), 0.105, 0.105, 12, caps=False))
    PH = 1.9                 # the panels' height (along Z)
    th = 0.03
    # the inner panel: a white substrate, its root corners cut
    xi0, wi = x0 + s * 0.12, 0.5
    xi1 = xi0 + s * wi
    ch = 0.32
    sub = [V(xi0, 0, -PH / 2 + ch), V(xi0 + s * ch, 0, -PH / 2), V(xi1, 0, -PH / 2), V(xi1, 0, PH / 2), V(xi0 + s * ch, 0, PH / 2), V(xi0, 0, PH / 2 - ch)]
    Pv, Pf = plate(sub, th, (0, 1, 0))
    k6 = len(sub)
    m.add("panel-substrate", "body", SUBSTRATE, (Pv, np.array([f for f in Pf if not all(i < k6 or i == 2 * k6 for i in f)])))
    m.add("panel-yoke", "body", DARK, rod((x0 + s * 0.12, 0, -0.5), (x0 + s * 0.12, 0, 0.5), 0.022, 6))
    # its cells, stepped back from the body: columns from the outboard edge, shorter as they near the root
    nc, nr = 4, 14
    cw, chh = (wi - 0.04) / nc, (PH - 0.06) / nr
    tiles = []
    for a in range(nc):              # a = 0 the outboard column
        cut = (0, 1, 2, 4)[a]          # rows left bare at each end
        xc = xi1 - s * (0.02 + cw * (a + 0.5))
        for b in range(cut, nr - cut):
            zc = -PH / 2 + 0.03 + chh * (b + 0.5)
            tiles.append((zc - (chh - 0.012) / 2, zc + (chh - 0.012) / 2, xc - (cw - 0.012) / 2, xc + (cw - 0.012) / 2))
    # NO LAYERS: the substrate's +Y face is the white and the cells cut from one plane, inside the cut-cornered outline (inlay_poly)
    face, cm = inlay_poly((0, th / 2, 0), (0, 0, 1), (1, 0, 0), [(q[2], q[0]) for q in sub], [tiles])
    m.add("panel-substrate", "body", SUBSTRATE, face)
    m.add("solar-panel", "solar-panel", CELL, cm)
    # the hinge rod along the join, longer than the panels, with clamps
    xh = xi1 + s * 0.03
    m.add("hinge-rod", "body", SILVER, rod((xh, 0.0, -PH / 2 - 0.06), (xh, 0.0, PH / 2 + 0.06), 0.018, 6))
    m.add("hinge", "body", DARK, merge([box((xh, 0, z), (0.07, 0.05, 0.08)) for z in (-0.6, 0.0, 0.6)]))
    # the outer panel
    wo = 1.05
    xo = xh + s * (0.03 + wo / 2)
    m.add("panel-frame", "body", "#5C626C", box((xo, 0, 0), (wo, th, PH), faces="xXzZ"))
    m.add("panel-back", "body", "#3A3F48", box((xo, 0, 0), (wo, th, PH), faces="y"))
    nu, nv = 8, 14
    bd = 0.025
    cw, chh = (wo - 2 * bd) / nu, (PH - 2 * bd) / nv
    tiles, white = [], []
    spots = {(1, 3), (5, 9), (6, 2)} if s > 0 else {(2, 10), (6, 4), (1, 6)}
    for a in range(nu):
        for b in range(nv):
            x, z = xo - s * (wo / 2 - bd - cw * (a + 0.5)), -PH / 2 + bd + chh * (b + 0.5)
            (white if (a, b) in spots else tiles).append((z - (chh - 0.012) / 2, z + (chh - 0.012) / 2, x - xo - (cw - 0.012) / 2, x - xo + (cw - 0.012) / 2))
    frame, cm, wm = inlay((xo, th / 2, 0), (0, 0, 1), (1, 0, 0), -PH / 2, PH / 2, -wo / 2, wo / 2, [tiles, white])
    m.add("panel-frame", "body", "#5C626C", frame)
    m.add("solar-panel", "solar-panel", CELL, cm)
    m.add("panel-spot", "body", WHITE, wm)


def build():
    m = Model("gssap")
    # --- the body: a dark core in gold blanket on every face, edge rails along the corners
    m.add("structure", "body", DARK, box((0, 0, 0), (S - 0.06, S - 0.06, S - 0.06)))
    blanket_box(m, "blanket", (0, 0, 0), (S, S, S), FOIL_GOLD, seed=11, cut=0.2, crinkle=0.014, panels=(2, 2))
    rails = []
    for a in (-1, 1):
        for b in (-1, 1):
            rails.append(box((0, a * (H + 0.03), b * (H + 0.03)), (S + 0.06, 0.035, 0.035)))
            rails.append(box((a * (H + 0.03), 0, b * (H + 0.03)), (0.035, S + 0.06, 0.035)))
            rails.append(box((a * (H + 0.03), b * (H + 0.03), 0), (0.035, 0.035, S + 0.06)))
    m.add("edge-rail", "foil", FOIL_GOLD[1], merge(rails))
    # taped outlines stepping across the wing faces (the pictures' panel seams)
    for sx in (-1, 1):
        x = sx * (H + 0.032)
        steps = [((0.45, 0.5), (0.45, 0.1)), ((0.45, 0.1), (0.2, 0.1)), ((0.2, 0.1), (0.2, -0.25)), ((0.2, -0.25), (-0.1, -0.25)),
                 ((-0.1, -0.25), (-0.1, -0.6)), ((-0.35, 0.6), (-0.35, 0.3)), ((-0.35, 0.3), (-0.6, 0.3)), ((0.6, -0.4), (0.3, -0.4)), ((0.3, -0.4), (0.3, -0.7))]
        tape = []
        for (y0, z0), (y1, z1) in steps:
            y0, y1 = sorted((y0 * sx, y1 * sx))
            z0, z1 = sorted((z0, z1))
            tape.append(box((x, (y0 + y1) / 2, (z0 + z1) / 2), (0.006, y1 - y0 + 0.03, z1 - z0 + 0.03)))
        m.add("blanket-tape", "body", TAPE, merge(tape))

    # --- the ring face (+Y): a raised hood with cut corners, proud on its top and left; the ring on four spokes, a white box, a red cap
    y0 = H + 0.02
    def bar(x0, x1, z0, z1, d):
        return box(((x0 + x1) / 2, y0 + d / 2, (z0 + z1) / 2), (x1 - x0, d, z1 - z0))
    hood = [bar(-0.72, 0.72, -0.72, -0.6, 0.08), bar(0.6, 0.72, -0.6, 0.6, 0.08), bar(-0.72, 0.6, 0.6, 0.72, 0.2), bar(-0.72, -0.6, -0.6, 0.6, 0.2)]
    m.add("hood", "foil", FOIL_GOLD[2], merge(hood))
    m.add("hood", "foil", FOIL_GOLD[0], merge([plate([V(cx, y0 + 0.01, cz), V(cx + sx * 0.22, y0 + 0.01, cz), V(cx, y0 + 0.01, cz + sz * 0.22)], 0.12, (0, 1, 0))
                                             for cx, cz, sx, sz in ((-0.6, 0.6, 1, -1), (0.6, 0.6, -1, -1), (-0.6, -0.6, 1, 1), (0.6, -0.6, -1, 1))]))
    rc = V(-0.02, y0, -0.02)
    m.add("ring", "foil", FOIL_GOLD[1], frustum(rc, rc + V(0, 0.12, 0), 0.5, 0.5, 32, caps=False))
    m.add("ring", "foil", FOIL_GOLD[1], frustum(rc + V(0, 0.12, 0), rc, 0.44, 0.44, 32, caps=False))
    m.add("ring-lip", "foil", FOIL_GOLD[2], disc(rc + V(0, 0.121, 0), (0, 1, 0), 0.5, 32, r_in=0.44))
    m.add("ring-floor", "foil", FOIL_GOLD[0], disc(rc + V(0, 0.005, 0), (0, 1, 0), 0.44, 24))
    hub = rc + V(-0.12, 0.1, -0.1)
    spokes = [rod(rc + V(0.47 * math.cos(t), 0.06, 0.47 * math.sin(t)), hub, 0.014, 5) for t in (0.5, 2.1, 3.6, 5.2)]
    m.add("spoke", "body", SILVER, merge(spokes))
    m.add("ring-box", "body", WHITE, box(hub + V(0, 0.08, 0), (0.2, 0.16, 0.15)))
    m.add("ring-box-lens", "mirror", "#1A2230", frustum(hub + V(0.1, 0.08, 0), hub + V(0.115, 0.08, 0), 0.04, 0.04, 10))
    nz = hub + V(-0.16, 0.1, -0.05)
    m.add("red-cap", "body", RED, frustum(nz, nz + V(-0.1, 0.02, -0.04), 0.035, 0.065, 10))
    m.add("red-cap-stem", "body", SILVER, rod(nz, hub + V(-0.1, 0.08, 0), 0.012, 5))
    # a tilted silver sun sensor below the ring, a stalk off the bottom edge
    m.add("sun-sensor", "body", SILVER, plate([V(0.3, y0 + 0.03, -0.66), V(0.48, y0 + 0.06, -0.62), V(0.46, y0 + 0.06, -0.5), V(0.28, y0 + 0.03, -0.54)], 0.02))
    m.add("sun-sensor-eye", "body", DARK, disc(V(0.38, y0 + 0.06, -0.58), (0, 0.97, 0.24), 0.025, 8))
    m.add("stalk", "body", SILVER, rod((-0.55, H + 0.065, -H - 0.01), (-0.55, H + 0.065, -H - 0.28), 0.014, 5))
    m.add("stalk-cap", "body", WHITE, box((-0.55, H + 0.065, -H - 0.3), (0.05, 0.05, 0.05)))

    # --- the Earth face (+Z): a raised band along the wing axis, white blocks with twin stalks on its corners, a ribbed whip, a dome
    zt = H + 0.02
    blanket(m, "band", (0, -0.35, zt + 0.05), (1, 0, 0), (0, 1, 0), S - 0.25, 0.26, FOIL_GOLD[1:] + FOIL_GOLD[:1], seed=21, cut=0.2, crinkle=0.008, panels=(3, 1))
    m.add("band-side", "foil", FOIL_GOLD[1], box((0, -0.35, zt + 0.025), (S - 0.25, 0.26, 0.05), faces="xXyY"))
    for px, py in ((-0.66, 0.66), (0.66, 0.66), (0.66, -0.66)):
        corner_block(m, (px, py, zt), (0, 0, 1))
    m.add("whip-base", "body", WHITE, box((0.15, -0.68, zt + 0.04), (0.12, 0.1, 0.08)))
    m.add("whip", "body", SILVER, rod((0.15, -0.68, zt + 0.08), (0.15, -0.68, zt + 0.42), 0.014, 5))
    m.add("whip-rib", "body", DARK, merge([frustum((0.15, -0.68, zt + z), (0.15, -0.68, zt + z + 0.015), 0.022, 0.022, 6, caps=False) for z in (0.16, 0.22, 0.28, 0.34)]))
    m.add("dome", "body", WHITE, sphere((-0.66, -0.66, zt), 0.08, nlat=5, nlon=12, top=90, axis=(0, 0, 1)))
    m.add("block", "body", WHITE, box((0.0, 0.7, zt + 0.04), (0.14, 0.1, 0.08)))

    # --- the bottom (-Z), which no picture shows: corner blocks with stalks and the launch-stack fittings (ours)
    for px, py in ((-0.66, -0.66), (0.66, 0.66)):
        corner_block(m, (px, py, -zt), (0, 0, -1))
    lugs(m, "lug", [(x, -0.4, -zt) for x in (-0.5, 0.5)], (0, 0, -1), colour=SILVER)

    # --- the far face (-Y), which no picture shows: a white radiator panel and two blocks (ours)
    yf = -H - 0.025
    m.add("radiator", "body", WHITE, box((0, yf, 0.05), (1.1, 0.02, 1.05)))
    m.add("radiator-line", "body", SILVER, merge([box((x, yf - 0.012, 0.05), (0.015, 0.004, 1.0)) for x in (-0.36, 0.0, 0.36)]))
    m.add("block", "body", WHITE, box((-0.55, yf - 0.05, -0.6), (0.18, 0.1, 0.14)))
    tracker_clear(m, (0.45, yf - 0.01, -0.62), (0.3, -1, -0.3), up=(0, 0, 1), r=0.04, body_col=DARK)

    wing(m, 1)
    wing(m, -1)
    return palette(m, {(None, "#5C626C"): DARK, (None, "#3A3F48"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK,
                       (None, "#9AA1AB"): SILVER, (None, TAPE): SILVER, (None, SUBSTRATE): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
