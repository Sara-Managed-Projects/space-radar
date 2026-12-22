"""Tianhui-1 (TH-1), China's stereo-mapping satellites on CAST's CAST2000 bus; this file is drawn for Tianhui 1-04 (2021).

Metres, the app's axes: the Earth face and its cameras on +Z, the wings along X, the cells to +Y, the flight along +Y (so the
stereo camera's fore and aft looks tilt in the Y-Z plane).

This module also holds `cast2000_bus()`, the CAST2000 platform shared with `cn_cast2000_form.py` (the illustrative form used for
CAST2000 craft no picture shows).

PUBLISHED: built by DFH Satellite Co. and CAST, operated by the PLA (Gunter's Space Page, tianhui-1.htm); about 1,000 kg (GCAT,
McDowell, CC BY 4.0; Gunter "1000 kg ?"); GCAT bus "CAST-2000?"; two deployable solar wings; a three-line stereo camera, a 5 m
CCD camera (0.51-0.69 um) and a 10 m four-band multispectral camera, 60 km swath, 500 km sun-synchronous orbit (Gunter).
The CAST2000 platform's size and wing layout as this project measured them for Gaofen-1 (registry row gaofen-1: a body 1.70 x 1.50
x 1.25 m, three panels of 0.85 x 1.11 m a wing, from eoPortal and a vendor's parameter page).
READ OFF PICTURES, LOOKED AT ONLY: CAST's photograph of a Tianhui-1 display model shown on Gunter's Space Page (img_sat/th-1a__1.jpg,
copyright CAST): a near-cubic body in copper-gold blanket; the black launch adapter cylinder on the far face; two wings of three dark
blue panels on black A-frame yokes from the middle of the side faces; on the Earth face a tall gold camera block stepped higher than
the rest, white cylinders (star-tracker baffles and the CCD camera's barrel), a cluster of small gold antennas on a post at one
corner, small white sensor knobs on the sides.
OURS (not published): the body's 1.5 x 1.4 x 1.3 m (the CAST2000 size, a little short of Gaofen-1's extended body), the cameras'
sizes and the 25 degree stereo tilt's drawing, every antenna, tracker, thruster and radiator place.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "tianhui-1"
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
BLACKLENS = "#0B0D10"
CELL = "#22356E"


def cast2000_bus(m, BX=1.5, BY=1.4, BZ=1.3, panels=3, plen=0.85, pw=1.11, foil=None, seed=1, cells=(5, 4), wings=True):
    """The CAST2000 platform: Z from 0 (far face, the adapter) to BZ (the Earth deck). A gold-wrapped box with grey edge rails,
    white radiator panels on +-Y, the black adapter cylinder and four thrusters below, two wings of `panels` panels on A-frame
    yokes from the middle of the +-X faces. Returns the deck's height."""
    foil = foil or FOIL_GOLD
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), foil, faces="xXyYz", seed=seed, cut=0.2, crinkle=0.012)
    # the grey edge rails of the frame (the frame shows at every corner of the display model), thick enough to stand clear of the folds
    e = 0.07
    rails = [cn_clear.rail((sx * BX / 2, sy * BY / 2, BZ / 2), (e, e, BZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
    rails += [cn_clear.rail((0, sy * BY / 2, z), (BX + e, e, e)) for sy in (-1, 1) for z in (0, BZ)]
    rails += [cn_clear.rail((sx * BX / 2, 0, z), (e, BY + e, e)) for sx in (-1, 1) for z in (0, BZ)]
    m.add("frame", "body", GREY, merge(rails))
    # white radiator panels on +-Y, framed
    for s in (-1, 1):
        y = s * (BY / 2 + 0.03)
        m.add("radiator", "body", WHITE, box((0.15 * s, y, BZ * 0.45), (BX * 0.5, 0.015, BZ * 0.5)))
        m.add("radiator-lines", "body", GREY, merge([box((0.15 * s - BX * 0.25 + BX * 0.5 * k / 4, y + s * 0.01, BZ * 0.45), (0.012, 0.01, BZ * 0.5 - 0.02)) for k in range(1, 4)]))
    # THE FAR FACE (-Z): the black adapter cylinder with its flange and a separation-ring band, four thrusters, a sun sensor
    m.add("adapter", "body", DARK, frustum((0, 0, -0.005), (0, 0, -0.28), 0.42, 0.44, 28, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.28), (0, 0, -1), 0.46, 28, r_in=0.36))
    m.add("adapter-band", "body", GREY, torus((0, 0, -0.08), (0, 0, 1), 0.425, 0.012, 28, 4))
    m.add("tank", "body", "#B9BEC6", frustum((0, 0, -0.005), (0, 0, -0.2), 0.28, 0.2, 16))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.09), 0.02, 0.04, 8, caps=False))
    # small white sensor knobs on the sides (the display model's white studs): sun sensors and omni antennas
    for (x, y, z, n) in ((-BX / 2, -0.4, BZ * 0.3, (-1, 0, 0)), (BX / 2, 0.4, BZ * 0.3, (1, 0, 0)), (0.5, -BY / 2, 0.15, (0, -1, 0)), (-0.5, BY / 2, 0.15, (0, 1, 0))):
        c, n = V(x, y, z), V(*n)
        m.add("sensor", "body", WHITE, frustum(c, c + n * 0.07, 0.04, 0.035, 10))
    m.add("omni", "body", WHITE, merge([rod((x, y, -0.01), (x, y, -0.35), 0.01, 4) for (x, y) in ((BX / 2 - 0.1, -BY / 2 + 0.3), (-BX / 2 + 0.1, BY / 2 - 0.3))]))
    m.add("omni-tip", "body", GREY, merge([frustum((x, y, -0.35), (x, y, -0.42), 0.03, 0.0, 8) for (x, y) in ((BX / 2 - 0.1, -BY / 2 + 0.3), (-BX / 2 + 0.1, BY / 2 - 0.3))]))
    # THE WINGS: A-frame yokes from mid-height of the +-X faces, three panels each, cells to +Y
    if wings:
        for sgn in (-1, 1):
            array_wing(m, sgn, sgn * BX / 2, panels, plen, pw, cells, yoke=0.45, cell_col=CELL, frame_col="#2A2D33", back_col=DARK,
                       line_col="#8F97A3", z=BZ / 2, gap=0.03)
    return BZ


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.5, 1.4, 1.3
    top = cast2000_bus(m, BX, BY, BZ, foil=FOIL_AMBER, seed=3)
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_AMBER, seed=5, cut=0.2, crinkle=0.01, panels=(2, 2))
    # THE STEREO CAMERA: the tall gold block over the -X half of the deck, three black-mouthed lenses: fore (+Y), nadir, aft (-Y)
    sc = V(-0.3, 0.0, top + 0.42)
    blanket_box(m, "stereo", sc, (0.7, 1.0, 0.8), FOIL_GOLD, faces="xXyYZ", seed=9, cut=0.14, crinkle=0.016, panels=(1, 1))
    m.add("stereo-core", "body", DARK, box(sc, (0.68, 0.98, 0.78)))
    for k, t in ((-1, -25), (0, 0), (1, 25)):
        ax = V(0, math.sin(math.radians(t)), math.cos(math.radians(t)))
        base = sc + V(0, 0.32 * k, 0.4 - 0.08 * abs(k))
        m.add("stereo-baffle", "body", BLACKLENS, frustum(base - ax * 0.02, base + ax * 0.16, 0.11, 0.12, 14, caps=False))
        m.add("stereo-ring", "body", GREY, torus(base + ax * 0.16, ax, 0.12, 0.01, 14, 4))
        m.add("stereo-lens", "mirror", "#1A2230", disc(base, ax, 0.1, 14))
    # the step: a lower gold block (the multispectral camera) beside it with its square port
    mc = V(0.35, -0.35, top + 0.2)
    blanket_box(m, "ms-cam", mc, (0.5, 0.45, 0.4), FOIL_GOLD, faces="xXyYZ", seed=13, cut=0.14, crinkle=0.014, panels=(1, 1))
    m.add("ms-core", "body", DARK, box(mc, (0.48, 0.43, 0.38)))
    m.add("ms-port", "body", BLACKLENS, merge([box(mc + V(dx, dy, 0.215), (0.1, 0.1, 0.01)) for dx in (-0.07, 0.07) for dy in (-0.07, 0.07)]))
    # the CCD camera's white barrel and two white star-tracker baffles (the display model's white cylinders)
    m.add("ccd-barrel", "body", WHITE, frustum((0.4, 0.25, top), (0.4, 0.25, top + 0.55), 0.16, 0.16, 18))
    m.add("ccd-ring", "body", GREY, merge([torus((0.4, 0.25, top + z), (0, 0, 1), 0.165, 0.01, 18, 4) for z in (0.15, 0.4)]))
    m.add("ccd-lens", "mirror", "#1A2230", disc((0.4, 0.25, top + 0.557), (0, 0, 1), 0.12, 18))
    for (p, n) in (((0.1, 0.55, top), (0.2, 0.5, 1)), ((0.65, -0.62, top - 0.15), (0.5, -0.6, 0.6))):
        tracker(m, p, n, up=(1, 0, 0), r=0.045, body_col=DARK, baffle_col=WHITE)
    # the gold antenna cluster on a post at the +X, +Y corner: small gold cones on short arms (TT&C and navigation receivers)
    ac = V(BX / 2 - 0.12, BY / 2 - 0.12, top)
    m.add("ant-post", "body", GREY, frustum(ac, ac + V(0, 0, 0.28), 0.035, 0.03, 8))
    arms, cones = [], []
    for k in range(5):
        t = k * 2 * math.pi / 5
        d = V(math.cos(t), math.sin(t), 0.6)
        a = ac + V(0, 0, 0.2 + 0.03 * (k % 2))
        arms.append(rod(a, a + d * 0.12, 0.01, 4))
        cones.append(frustum(a + d * 0.12, a + d * 0.12 + V(0, 0, 0.08), 0.03, 0.015, 8))
    m.add("ant-arms", "body", GREY, merge(arms))
    m.add("ant-cones", "foil", FOIL_GOLD[2], merge(cones))
    m.add("ant-top", "foil", FOIL_GOLD[2], frustum(ac + V(0, 0, 0.28), ac + V(0, 0, 0.36), 0.05, 0.02, 8))
    # the X-band data antenna: a small horn on a gimbal at the -X, +Y corner, looking down
    xc = V(-BX / 2 + 0.15, BY / 2 - 0.12, top)
    m.add("xband-gimbal", "body", DARK, box(xc + V(0, 0, 0.06), (0.1, 0.1, 0.12)))
    m.add("xband-horn", "body", WHITE, frustum(xc + V(0, 0, 0.12), xc + V(0, 0, 0.26), 0.03, 0.07, 12, caps=False))
    harness(m, [(BX / 2 - 0.12, BY / 2 - 0.12, top + 0.02), (0.05, BY / 2 - 0.12, top + 0.02), (0.05, 0.5, top + 0.02)], 0.012, "#C9C6BC", clips=GREY)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#B9BEC6"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#3A3F48"): DARK, (None, "#1A2230"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
