"""GPS Block IIF (Boeing), the twelve craft launched 2010 to 2016: second pass of internal #411.

Metres, the app's axes, kept from the first build: +Z the antenna face (the Earth), +X the wing axis, +Y the side the cells face.

PUBLISHED (cited in the registry row, unchanged): the body 2.5 x 2.1 x 1.8 m and the span 13.11 m (eoPortal's table, Air & Space Forces
Magazine); the navigation antenna of twelve helices in two circles, the four inner ones at 22.5, 112.5, 202.5 and 292.5 degrees from +Y
(ESA, Dilssner and others, IGS Workshop 2012). No apogee motor (eoPortal: the launchers put IIF straight into its orbit).
READ OFF PICTURES, LOOKED AT ONLY (both US Air Force paintings of Block IIF, public domain, on Wikimedia Commons: 'GPS Satellite NASA art-iif'
and 'Navstar-2F'): a box in gold-to-amber blanket, crinkled and taped in panels, with white trim along its far edges and small white units
on its upper corners; the helices stand in a dark frame under the box, each a pale radome with a pointed tip; a long antenna at the
middle; a white box at the deck's corner; a boom from the box's lower edge with a copper, ribbed canister on a white cap at its end;
three panels a wing in dark frames, cut by light lines, on a black A-frame yoke and drive.
OURS (not published): which body number lies along which axis (1.8 m along the Earth axis, as before), the frame's depth, every helix's
size, the canister and boom, the trim and units, the panels' 1.85 x 1.6 m each and their cell grid, the radiator on the far face.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gps-iif"
BX, BY, BZ = 2.1, 2.5, 1.8
SPAN = 13.11
WHITE = "#E3E5E2"
DARK = "#2A2D33"
GREY = "#8F97A3"
COPPER = "#A8643A"
RADOME = "#D9DBD6"


def build():
    m = Model("gps-iif")
    zf = BZ / 2
    # --- the box: a dark core in gold-to-amber blanket, each face taped panels in three tones
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.07, BY - 0.07, BZ - 0.07)))  # 35 mm inside the blanket
    tones = (FOIL_GOLD[0], FOIL_GOLD[1], FOIL_AMBER[2])
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), tones, faces="xXyY", seed=3, cut=0.2, crinkle=0.016, panels=None)
    # the far face: a white radiator with seams; white trim along the far edges; white units on the upper corners
    m.add("radiator", "body", WHITE, box((0, 0, -zf - 0.01), (BX, BY, 0.02)))
    m.add("radiator-seam", "body", GREY, lib.seams_on_face((0, 0, -zf - 0.022), (0, 0, -1), (1, 0, 0), BX - 0.01, BY - 0.01, 3, 4, width=0.02, lift=0.0))
    trim = [box((0, sy * (BY / 2 + 0.03), -zf + 0.08), (BX + 0.06, 0.04, 0.16)) for sy in (-1, 1)]  # standing proud of the blanket's folds
    trim += [box((sx * (BX / 2 + 0.03), 0, -zf + 0.08), (0.04, BY + 0.06, 0.16)) for sx in (-1, 1)]
    m.add("trim", "body", WHITE, merge(trim))
    m.add("corner-unit", "body", WHITE, merge([box((sx * (BX / 2 - 0.25), sy * (BY / 2 + 0.08), -zf + 0.35), (0.22, 0.14, 0.2)) for sx, sy in ((-1, 1), (1, 1), (-1, -1))]))
    m.add("corner-unit-face", "body", DARK, merge([box((sx * (BX / 2 - 0.25), sy * (BY / 2 + 0.152), -zf + 0.35), (0.12, 0.01, 0.1)) for sx, sy in ((-1, 1), (1, 1), (-1, -1))]))
    thr = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -zf - 0.02)
            thr.append(frustum(p, p + V(0, 0, -0.1), 0.025, 0.05, 8, caps=False))
    m.add("thruster", "body", GREY, merge(thr))

    # --- the Earth face: a dark deck, a dark frame standing under it, the helices inside it
    m.add("deck", "body", DARK, box((0, 0, zf + 0.01), (BX, BY, 0.02)))
    fz = zf + 0.02
    h = 0.32
    frame = []
    oct_r = 0.97
    pts = [V(oct_r * math.cos(math.radians(22.5 + 45 * k)), oct_r * math.sin(math.radians(22.5 + 45 * k)), 0) for k in range(8)]
    for k in range(8):
        a, b = pts[k], pts[(k + 1) % 8]
        for zz in (fz + 0.02, fz + h):
            frame.append(rod(a + V(0, 0, zz), b + V(0, 0, zz), 0.03, 4))
        frame.append(rod(a + V(0, 0, fz + 0.015), a + V(0, 0, fz + h), 0.035, 4))
        frame.append(rod(a + V(0, 0, fz + 0.015), b + V(0, 0, fz + h), 0.018, 4))
    m.add("antenna-frame", "body", "#3A3F48", merge(frame))
    m.add("antenna-plate", "body", "#6C737E", prism((0, 0, fz), (0, 0, 1), 8, 1.8, 0.03, start=(1, 0, 0)))
    # twelve helices: four inner at 22.5 + 90k from +Y, eight outer between them (ESA's numbers for the inner ones; the radii ours)
    for k in range(4):
        a = math.radians(22.5 + 90 * k)
        helix(m, (0.33 * math.sin(a), 0.33 * math.cos(a), fz + 0.03), (0, 0, 1), 0.42, 0.045)
    for k in range(8):
        a = math.radians(45 * k)
        helix(m, (0.72 * math.sin(a), 0.72 * math.cos(a), fz + 0.03), (0, 0, 1), 0.36, 0.045)
    # the long antenna at the middle, a white box at the deck's corner, two Earth sensors
    m.add("mast", "body", GREY, frustum((0, 0, fz + 0.015), (0, 0, fz + 1.05), 0.03, 0.012, 8))
    m.add("mast-tip", "body", RADOME, frustum((0, 0, fz + 0.75), (0, 0, fz + 1.1), 0.05, 0.0, 8, caps=False))
    m.add("lband-box", "body", WHITE, box((BX / 2 - 0.2, -BY / 2 + 0.22, fz + 0.12), (0.3, 0.3, 0.24)))
    m.add("lband-face", "body", "#6C737E", box((BX / 2 - 0.2, -BY / 2 + 0.22, fz + 0.245), (0.22, 0.22, 0.01)))
    for sx in (-1, 1):
        p = V(sx * 0.8, BY / 2 - 0.2, fz)
        m.add("earth-sensor", "body", "#1C1E22", box(p + V(0, 0, 0.06), (0.12, 0.12, 0.12)))
        m.add("earth-sensor-eye", "body", GREY, frustum(p + V(0, 0, 0.12), p + V(0, 0, 0.17), 0.035, 0.045, 10, caps=False))
    # --- the boom and its canister (from the lower +Y edge, out and down)
    b0 = V(BX / 2 - 0.3, BY / 2 + 0.02, zf - 0.1)
    b1 = b0 + V(0.6, 0.9, 0.55)
    m.add("boom", "body", "#B9BEC6", rod(b0, b1, 0.025, 6))
    m.add("boom-hinge", "body", DARK, box(b0, (0.1, 0.08, 0.1)))
    m.add("canister-cap", "body", WHITE, frustum(b1, b1 + V(0, 0, 0.12), 0.11, 0.13, 14))
    m.add("canister", "body", COPPER, frustum(b1 + V(0, 0, 0.12), b1 + V(0, 0, 0.55), 0.085, 0.085, 14))
    m.add("canister-rib", "body", "#7E4A2C", merge([frustum(b1 + V(0, 0, 0.16 + 0.08 * k), b1 + V(0, 0, 0.18 + 0.08 * k), 0.092, 0.092, 14, caps=False) for k in range(5)]))

    # --- two wings of three panels on black A-frames; 13.11 m tip to tip
    n, yoke = 3, 0.7
    plen = (SPAN / 2 - BX / 2 - 0.22 - yoke - (n - 1) * 0.05) / n
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, n, plen, 1.75, (4, 7), yoke=yoke, cell_col="#2B4580", frame_col="#26292E", back_col="#3A3F48", line_col="#A9B2C2", z=-0.15)
    G = GREY
    return palette(m, {(None, "#26292E"): DARK, (None, "#3A3F48"): "#3A3F48", (None, "#7E4A2C"): "#7E4A2C", (None, "#B9BEC6"): G, (None, "#1C1E22"): DARK,
                       (None, "#D9DBD6"): WHITE, (None, "#8E8A80"): G, (None, "#6C737E"): "#6C737E"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
