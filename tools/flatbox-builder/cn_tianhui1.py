"""Tianhui-1 (TH-1), China's stereo-mapping satellites on CAST's CAST2000 bus: drawn as A Tianhui-1 mapping satellite, the kind of
thing and not any one craft, for no picture of the flown craft was found that this project may follow.

Metres, the app's axes: the Earth face and its cameras on +Z, the wings along X, the cells to +Y, the flight along +Y (so the
stereo camera's fore and aft looks tilt in the Y-Z plane).

This module also holds `cast2000_bus()`, the CAST2000 platform shared with `cn_cast2000_form.py` (the illustrative form used for
CAST2000 craft no picture shows).

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker DFH Satellite Co., bus "CAST-2000?", about 1,000 kg. The Journal of Remote Sensing
(2012, the TH-1 system paper; its abstract read for facts): built by DFH Satellite Co. on the heritage of the CAST2000 small
satellite; a three-line-array stereo camera, a high-resolution camera and a multispectral camera; mapping at 1:50,000 without
ground control. Wikipedia (CC BY-SA): the series and its launches.
THE BUS'S LOOK, LOOKED AT ONLY (all rights reserved; nothing of it is in any file): CNSA's render of Gaofen-1, the CAST2000 platform
(cited in the cast2000-form row): a near-cubic gold-wrapped box, two wings of three panels on A-frame yokes.
OURS (not published): the body's 1.5 x 1.4 x 1.3 m (the CAST2000 size), the cameras' layout on the deck, their sizes and the 25
degree fore and aft looks, the wings' three 0.95 x 1.0 m panels each, every antenna, tracker, thruster and radiator place.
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
    # the grey edge rails of the frame (ours), thick enough to stand clear of the folds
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
    # small white sensor knobs on the sides (ours): sun sensors and omni antennas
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
    top = cast2000_bus(m, BX, BY, BZ, plen=0.95, pw=1.0, foil=FOIL_GOLD, seed=3)
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_GOLD, seed=5, cut=0.2, crinkle=0.01, panels=(2, 2))
    # THE THREE-LINE STEREO CAMERA: one long low bench along the flight (Y) over the deck's middle, its three lenses looking fore, down, aft
    sc = V(0.0, 0.0, top + 0.18)
    blanket_box(m, "stereo", sc, (0.55, 1.2, 0.36), FOIL_BLACK, faces="xXyYZ", seed=9, cut=0.2, crinkle=0.012, panels=(1, 2))
    m.add("stereo-core", "body", DARK, box(sc, (0.53, 1.18, 0.34)))
    for k, t in ((-1, -25), (0, 0), (1, 25)):
        ax = V(0, math.sin(math.radians(t)), math.cos(math.radians(t)))
        base = sc + V(0, 0.42 * k, 0.18)
        m.add("stereo-baffle", "body", WHITE, frustum(base - ax * 0.02, base + ax * 0.2, 0.1, 0.11, 14, caps=False))
        m.add("stereo-ring", "body", GREY, torus(base + ax * 0.2, ax, 0.11, 0.01, 14, 4))
        m.add("stereo-lens", "mirror", "#1A2230", disc(base + ax * 0.04, ax, 0.09, 14))
    # the high-resolution camera: a white barrel on the -X side of the bench; the multispectral camera: a small box with four ports, +X side
    m.add("hr-barrel", "body", WHITE, frustum((-0.5, -0.2, top), (-0.5, -0.2, top + 0.48), 0.15, 0.15, 18))
    m.add("hr-ring", "body", GREY, merge([torus((-0.5, -0.2, top + z), (0, 0, 1), 0.155, 0.01, 18, 4) for z in (0.16, 0.36)]))
    m.add("hr-lens", "mirror", "#1A2230", disc((-0.5, -0.2, top + 0.487), (0, 0, 1), 0.11, 18))
    mc = V(0.5, 0.3, top + 0.14)
    m.add("ms-cam", "body", WHITE, box(mc, (0.32, 0.3, 0.28)))
    m.add("ms-port", "body", BLACKLENS, merge([box(mc + V(dx, dy, 0.145), (0.07, 0.07, 0.01)) for dx in (-0.06, 0.06) for dy in (-0.06, 0.06)]))
    # two star trackers on the -Y side of the deck, looking up and aft
    for (p, n) in (((0.45, -0.55, top), (0.3, -0.5, 1)), ((-0.15, -0.62, top - 0.2), (-0.2, -0.8, 0.5))):
        tracker(m, p, n, up=(1, 0, 0), r=0.045, body_col=DARK, baffle_col=WHITE)
    # the X-band data horn on a gimbal at the +X, -Y corner, and a GNSS patch at the -X, +Y corner
    xc = V(BX / 2 - 0.15, -BY / 2 + 0.15, top)
    m.add("xband-gimbal", "body", DARK, box(xc + V(0, 0, 0.06), (0.1, 0.1, 0.12)))
    m.add("xband-horn", "body", WHITE, frustum(xc + V(0, 0, 0.12), xc + V(0, 0, 0.26), 0.03, 0.07, 12, caps=False))
    m.add("gnss-patch", "body", WHITE, frustum((-BX / 2 + 0.18, BY / 2 - 0.18, top), (-BX / 2 + 0.18, BY / 2 - 0.18, top + 0.05), 0.07, 0.06, 12))
    harness(m, [(BX / 2 - 0.15, -BY / 2 + 0.15, top + 0.02), (BX / 2 - 0.15, -0.3, top + 0.02), (0.3, -0.3, top + 0.02)], 0.012, "#C9C6BC", clips=GREY)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#B9BEC6"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#3A3F48"): DARK, (None, "#1A2230"): "#1A2230", (None, "#33373F"): DARK, (None, "#24272D"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
