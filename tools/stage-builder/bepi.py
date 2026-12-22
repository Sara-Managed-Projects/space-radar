#!/usr/bin/env python3
"""BepiColombo's two orbiters at Mercury, built in code from cited metres (3D collections, 12 Dec 2026).

The cruise stack (site/models/bepicolombo.glb) came apart at Mercury: the transfer module was dropped before
orbit insertion on 21 November 2026, and ESA's Mercury Planetary Orbiter (MPO) and JAXA's Mio separated on 9
December at 23:47 CET (ESA). This draws each orbiter as it flies on its own, the MPO without its sunshield and Mio with
its booms and wire antennas out.

    python3 bepi.py              # out/bepicolombo-mpo/bepicolombo-mpo.json and out/bepicolombo-mio/...
    cd <dir with gltf-transform> && node write-glb.mjs in.json out.glb

Every number below is CITED (the registry rows quote the sources word for word), DERIVED from cited ones,
or OURS (read off the pictures named in the registry, or chosen where no source says). Metres; the app's
axes (`axes: 'app'`): +Z toward the world the stage is centred on (Mercury, from Mercury's stage).
No ESA or JAXA picture or model is in either file.
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import (V, unit, frame, box, frustum, rod, lathe, disc, prism, merge, xf, rot, cell_panel,  # noqa: E402
                 patches_on_face, seams_on_face, grid, Model, CELL)

# ---- colours (ours, read off the pictures named in the registry) ------------------------------------
MLI_SILVER = "#BCC2CA"      # the MPO's high-temperature blankets (SkywalkerPL's photograph at ESTEC)
MLI_SILVER_L = "#CDD2D9"
MLI_SILVER_D = "#A4ABB4"
TAPE = "#8E959F"
OSR = "#D7DCE3"             # optical solar reflectors: the radiator's tiles and the wings' mirror strips
LOUVRE = "#9EA5AE"          # the polished titanium louvres in front of the radiator
STRUCT = "#7C838E"
DARK = "#30343C"
BLACK = "#1F2228"
WING_BACK = "#4B515B"       # the MPO wing's back (OURS)
DISH = "#E2E6EB"
GOLD = "#BE9C4C"
WIRE_DRAWN_M = 6.0         # Mio's wire antennas as drawn (15 m in flight): see build_mio


def dish(c, axis, diameter, depth, seg=28, n=6):
    """A parabolic reflector opening along `axis`, drawn on both faces, its rim at c + depth * axis."""
    r = diameter / 2
    prof = [(depth * (k / n) ** 2, r * k / n) for k in range(n + 1)]
    prof[0] = (0.0, 0.002)
    P, F = lathe(V(c), axis, prof, seg)
    return merge([(P, F), (P.copy(), F[:, ::-1].copy())])


# =====================================================================================================
# THE MPO
# =====================================================================================================
def build_mpo():
    m = Model("bepicolombo-mpo")
    # THE BODY: 'MPO: 2.4 x 2.2 x 1.7 m' (ESA factsheet). 2.4 along X, 1.7 along Y (the radiator's side is -Y),
    # 2.2 along Z (nadir, the instrument face, +Z). Every face but the radiator's in silver high-temperature MLI
    # ('High-temperature MLI insulates the interior everywhere, except for the radiator and the instrument
    # apertures', ESA), quilted into panels with taped seams and patches a shade lighter and darker.
    BX, BY, BZ = 2.4, 1.7, 2.2
    m.add("mpo-mli", "foil", MLI_SILVER, box((0, 0, 0), (BX, BY, BZ), crinkle=0.012, seed=3, div=0.22, faces="xXYzZ"))
    for k, (n, u, su, sv) in enumerate([((1, 0, 0), (0, 1, 0), BY, BZ), ((-1, 0, 0), (0, -1, 0), BY, BZ),
                                        ((0, 1, 0), (-1, 0, 0), BX, BZ), ((0, 0, -1), (1, 0, 0), BX, BY)]):
        n = V(n)
        c = n * np.array([BX, BY, BZ]) / 2
        for col, mesh in patches_on_face(c, n, u, su, sv, 5, 0.5, [MLI_SILVER_L, MLI_SILVER_D], seed=11 + k, lift=0.012):
            m.add("mpo-patch", "foil", col, mesh)
        m.add("mpo-seam", "body", TAPE, seams_on_face(c, n, u, su, sv, 3, 3, lift=0.016))

    # THE RADIATOR on the -Y face: 'The MPO carries a 2 x 3.6 m radiator' (ESA). A plate 2.0 m along X and
    # 3.6 m along Z, standing 1.4 m past the zenith face (-Z; how far is OURS, from the stack figure that draws it rising beyond
    # the body, Magnafico et al. 2024, CC BY 4.0). Its face a grid of mirror tiles (OSRs, OURS), and in front of it
    # 'Polished titanium louvres positioned in front of the radiator surface reflect away infrared radiation
    # coming from the surface of Mercury' (ESA): 24 slats across it, tilted 50 degrees (count and tilt OURS).
    RY = -BY / 2 - 0.05
    rz0, rz1 = BZ / 2, BZ / 2 - 3.6
    rc = V(0, RY, (rz0 + rz1) / 2)
    m.add("radiator-plate", "body", STRUCT, box(rc, (2.0, 0.06, 3.6)))
    tiles = []
    for i in range(10):
        for j in range(18):
            x = -1.0 + 0.1 + i * 0.2
            z = rz0 - 0.1 - j * 0.2
            tiles.append(grid(V(x, RY - 0.034, z), (1, 0, 0), (0, 0, 1), 0.185, 0.185))   # facing -Y, outward
    m.add("radiator-osr", "body", OSR, merge(tiles))
    sl = []
    Rt = rot("x", 50)
    for j in range(24):
        z = rz0 - 0.075 - j * 3.6 / 24
        sl.append(box(V(0, RY - 0.12, z), (2.0, 0.16, 0.012), R=Rt))
    m.add("radiator-louvres", "body", LOUVRE, merge(sl))
    m.add("radiator-frame", "body", DARK, merge([box(V(x, RY - 0.12, (rz0 + rz1) / 2), (0.04, 0.2, 3.6)) for x in (-1.0, 0.0, 1.0)]))

    # THE NADIR FACE (+Z): the instruments' apertures under the blanket ('except for ... the instrument
    # apertures'). Drawn as dark ports and short baffles: the laser altimeter's telescope, the thermal
    # spectrometer's port, the stereo and high-resolution cameras, the X-ray spectrometer's square optic,
    # the ultraviolet spectrometer's slot. Their sizes and places are OURS.
    zf = BZ / 2
    for x, y, r, h in [(-0.65, 0.35, 0.13, 0.22), (0.15, 0.4, 0.09, 0.12), (0.55, -0.25, 0.07, 0.16), (0.8, 0.3, 0.05, 0.1)]:
        m.add("port-baffle", "body", STRUCT, frustum(V(x, y, zf), V(x, y, zf + h), r * 1.25, r * 1.4, seg=18, caps=False))
        m.add("port", "body", BLACK, disc(V(x, y, zf + 0.01), (0, 0, 1), r, seg=18))
    m.add("mixs-optic", "body", DARK, box(V(-0.2, -0.35, zf + 0.06), (0.28, 0.28, 0.12)))
    m.add("phebus-slot", "body", BLACK, box(V(0.55, 0.45, zf + 0.04), (0.42, 0.08, 0.08)))
    m.add("star-tracker", "body", DARK, merge([frustum(V(x, -0.6, zf), V(x + 0.05, -0.68, zf + 0.18), 0.06, 0.09, seg=12)
                                                 for x in (-0.9, -0.55)]))

    # THE ANTENNAS on the zenith side (-Z): 'a steerable one-metre-diameter High-Gain Antenna (HGA)' and 'a
    # steerable Medium-Gain Antenna (MGA)' (ESA). The HGA on a short boom and a two-axis gimbal off the +X end
    # of the zenith face, white, its pointing OURS; the MGA a small dish on its own arm at the -X end (its size
    # OURS). Two low-gain antennas as short cones.
    zz = -BZ / 2
    hub = V(0.75, 0.25, zz - 0.55)
    m.add("hga-boom", "body", STRUCT, rod(V(0.75, 0.25, zz), hub, 0.05, seg=10))
    m.add("hga-gimbal", "body", DARK, box(hub, (0.18, 0.18, 0.14)))
    hax = unit(V(0.35, 0.45, -1.0))
    m.add("hga-dish", "body", DISH, dish(hub + hax * 0.1, hax, 1.0, 0.15))
    m.add("hga-feed", "body", STRUCT, merge([rod(hub + hax * 0.1 + d * 0.42, hub + hax * 0.5, 0.012, seg=5)
                                            for d in (unit(np.cross(hax, V(1, 0, 0))), unit(np.cross(hax, V(0, 1, 0))), -unit(np.cross(hax, V(1, 1, 0))))]))
    m.add("hga-feed-horn", "body", DARK, frustum(hub + hax * 0.5, hub + hax * 0.42, 0.03, 0.06, seg=10))
    mga = V(-0.8, 0.45, zz - 0.45)
    m.add("mga-arm", "body", STRUCT, rod(V(-0.8, 0.45, zz), mga, 0.035, seg=8))
    max_ = unit(V(-0.5, 0.3, -1.0))
    m.add("mga-dish", "body", DISH, dish(mga, max_, 0.36, 0.06, seg=18, n=4))
    m.add("lga", "body", DISH, merge([frustum(V(x, y, zz), V(x, y, zz - 0.16), 0.05, 0.1, seg=10) for x, y in ((0.0, -0.4), (-0.3, 0.55))]))

    # THE MAGNETOMETER BOOM: 'The 2.5 m long boom carrying the magnetometer sensors' (ESA's news of it; ESA's
    # spacecraft page gives 3.2 m, and this follows the report of its deployment), off the -X face, with the
    # two sensors on it.
    b0, b1 = V(-BX / 2, 0.3, -0.5), V(-BX / 2 - 2.5, 0.3, -0.5)
    m.add("mag-boom", "body", STRUCT, rod(b0, b1, 0.025, seg=8))
    m.add("mag-sensor", "body", DARK, merge([box(b1, (0.12, 0.1, 0.1)), box(b0 + (b1 - b0) * 0.6, (0.09, 0.08, 0.08))]))

    # THE THRUSTERS on the zenith face's corners ('two redundant sets of four 22-Newton hydrazine / MON-3' thrusters, ESA's
    # MPO spacecraft page; one set of four drawn, their places and sizes OURS).
    m.add("thruster", "body", DARK, merge([frustum(V(sx * 1.05, sy * 0.7, zz), V(sx * 1.1, sy * 0.75, zz - 0.14), 0.035, 0.06, seg=10)
                                         for sx in (-1, 1) for sy in (-1, 1)]))

    # THE SOLAR WING: 'The solar array is a single 3-panel wing with one side covered with solar cells',
    # 'a 70-30% mixture of cells and Optical Surface Reflectors' (Benkhoff et al. 2021, CC BY 4.0), 'solar wing
    # (deployed): 7.5 m' (ESA). Read as the reach from the body's face: a 0.9 m arm and yoke (0.95 m) and three
    # panels of 2.15 by 1.3 m with 5 cm gaps (6.55 m), 7.5 m in all (the panels' size OURS, the arm DERIVED from the 7.5 m), each cut in strips: cells and mirror strips about 70 : 30 (DERIVED). The cells face
    # +Z here, square to the nadir face, so the app shows their side; the real wing is turned well off the Sun
    # to keep it cool, and its angle is not drawn.
    arm0, arm1 = V(BX / 2, 0, 0), V(BX / 2 + 0.9, 0, 0)
    m.add("wing-arm", "body", STRUCT, rod(arm0, arm1, 0.04, seg=8))
    m.add("wing-yoke", "body", STRUCT, merge([rod(arm1, V(BX / 2 + 0.95, s * 0.55, 0), 0.025, seg=6) for s in (-1, 1)]))
    m.add("wing-drive", "body", DARK, box(arm0 + V(0.06, 0, 0), (0.12, 0.26, 0.26)))
    x = BX / 2 + 0.95
    for p in range(3):
        c = V(x + 1.075, 0, 0)
        # seven strips across the panel: five of cells, two of mirrors (5 x 0.155 : 2 x 0.17 m, about 70 : 30)
        # the panel's back: a dark carbon substrate with white harness lines (OURS: no picture of the flight wing's back
        # was found; a white back read as a pale slab from the side the app frames the craft from, review of #1673)
        m.add("wing-back", "body", WING_BACK, box(c - V(0, 0, 0.02), (2.15, 1.3, 0.03)))
        m.add("wing-harness", "body", OSR, merge([box(c + V(0, y, -0.037), (2.05, 0.025, 0.004)) for y in (-0.3, 0.3)]))
        ys = [-0.55, -0.37, -0.19, 0.0, 0.19, 0.37, 0.55]
        cells = [grid(c + V(0, y, 0.0), (1, 0, 0), (0, 1, 0), 2.07, 0.155, 6, 1) for i, y in enumerate(ys) if i not in (2, 4)]
        mirrors = [grid(c + V(0, ys[i], -0.002), (1, 0, 0), (0, 1, 0), 2.07, 0.17) for i in (2, 4)]
        m.add("wing-cells", "solar-panel", CELL, merge(cells))
        m.add("wing-osr", "body", OSR, merge(mirrors))
        m.add("wing-frame", "body", STRUCT, merge([box(c + V(0, s * 0.64, -0.005), (2.15, 0.03, 0.035)) for s in (-1, 1)]))
        x += 2.15 + 0.05
    return m


# =====================================================================================================
# MIO
# =====================================================================================================
def build_mio():
    m = Model("bepicolombo-mio")
    # THE BODY: 'The external appearance has an octagonal shape, which can be surrounded by a 1.8 m diameter
    # circle. The height of the side panel is 1.1 m, whose upper portion is covered to 70% by solar cells'
    # (Benkhoff et al. 2021). The spin axis along Y here ('spin stabilised, with a rotation rate of 15 RPM',
    # ESA). Corners on a 1.8 m circle: 1.663 m flat to flat (DERIVED). The upper 0.62 m of each side panel in
    # cells with mirror strips between them, the lower part in mirrors: the split is OURS (no source gives the
    # upper portion's height; ESA's Cosmos page has a 0.9 m side panel with its upper portion '50% solar cells and
    # 50% optical solar reflectors', and this follows Benkhoff et al.).
    ACROSS = 1.8 * math.cos(math.pi / 8)
    H = 1.1
    y0 = -H / 2
    m.add("mio-core", "body", STRUCT, prism(V(0, y0, 0), (0, 1, 0), 8, ACROSS - 0.02, H))
    split = y0 + 0.48
    rf = ACROSS / 2
    side = 2 * rf * math.tan(math.pi / 8)
    for k in range(8):
        a = 2 * math.pi * k / 8
        n = V(math.cos(a), 0, math.sin(a))
        u = unit(np.cross(V(0, 1, 0), n))
        # lower: optical solar reflectors (mirror tiles)
        m.add("mio-osr", "body", OSR, grid(n * rf + V(0, (y0 + split) / 2, 0), u, (0, 1, 0), side - 0.02, split - y0 - 0.02, 3, 2))
        # upper: cells in three bands, with thin mirror strips between
        hb = (y0 + H - split) / 3
        for b in range(3):
            yc = split + hb * (b + 0.5)
            m.add("mio-cells", "solar-panel", CELL, grid(n * (rf + 0.004) + V(0, yc, 0), u, (0, 1, 0), side - 0.05, hb * 0.78, 2, 1))
        m.add("mio-edge", "body", DARK, box(n * rf + u * (side / 2) + V(0, 0, 0), (0.02, H, 0.02),
                                             R=np.column_stack([u, V(0, 1, 0), n])))
    # THE DECKS: silver blankets top and bottom (ours, off the pictures), a ring at the bottom where Mio sat on
    # the MPO's sunshield interface.
    # (thin octagons laid exactly on the body's own, so their corners meet its corners)
    m.add("mio-top", "foil", MLI_SILVER, prism(V(0, y0 + H, 0), (0, 1, 0), 8, ACROSS - 0.01, 0.01))
    m.add("mio-bottom", "foil", MLI_SILVER_D, prism(V(0, y0 - 0.01, 0), (0, 1, 0), 8, ACROSS - 0.01, 0.01))
    m.add("mio-interface", "body", STRUCT, frustum(V(0, y0, 0), V(0, y0 - 0.12, 0), 0.5, 0.45, seg=24, caps=True))

    # THE HIGH-GAIN ANTENNA: 'a 0.8-metre high-gain antenna' on 'a pylon for the high-gain antenna at the end of
    # a central core' (ESA); it is despun to hold the Earth while the body turns. The pylon 0.6 m (OURS), the
    # antenna drawn as a dish 0.8 m across on a fork (its form and pointing OURS), and the medium-gain antenna
    # beside it.
    top = V(0, y0 + H, 0)
    m.add("hga-pylon", "body", STRUCT, frustum(top, top + V(0, 0.6, 0), 0.12, 0.08, seg=16))
    m.add("hga-despin", "body", DARK, frustum(top + V(0, 0.6, 0), top + V(0, 0.7, 0), 0.11, 0.11, seg=16))
    fork = top + V(0, 0.95, 0)
    m.add("hga-fork", "body", STRUCT, merge([rod(top + V(s * 0.1, 0.7, 0), fork + V(s * 0.12, 0, 0), 0.02, seg=6) for s in (-1, 1)]))
    hax = unit(V(0, 0.35, 1.0))
    m.add("hga-dish", "body", DISH, dish(fork - hax * 0.05, hax, 0.8, 0.12, seg=24))
    m.add("hga-feed", "body", DARK, frustum(fork + hax * 0.3, fork + hax * 0.24, 0.025, 0.05, seg=10))
    m.add("hga-feed-struts", "body", STRUCT, merge([rod(fork + hax * 0.07 + d * 0.33, fork + hax * 0.3, 0.008, seg=4)
                                                   for d in (V(1, 0, 0), V(-1, 0, 0), unit(np.cross(hax, V(1, 0, 0))))]))
    m.add("mga", "body", DISH, frustum(top + V(0.45, 0, 0.2), top + V(0.45, 0.32, 0.2), 0.05, 0.05, seg=10))
    m.add("mga-head", "body", DARK, frustum(top + V(0.45, 0.32, 0.2), top + V(0.45, 0.42, 0.2), 0.09, 0.06, seg=12))

    # THE BOOMS in the spin plane: 'two 5-metre-long masts stick out its sides' (ESA), one with the
    # magnetometer at its tip and a second sensor 1.6 m in ('MGF-O at the tip and MGF-I 1.6 m from the tip'),
    # the other with the search coil. The wire antennas of the plasma wave instrument, 'measure 32 m
    # tip-to-tip, or 15 m each from the s/c' (ESA's Cosmos page; 'four 15-metre-long wire antennas', ESA's Mio
    # spacecraft page): four wires at 45 degrees between the masts (that layout, and the masts on opposite
    # faces, OURS), drawn thicker than
    # they are (a wire a few millimetres across would not show) and with their probes at the tips.
    # THE WIRES ARE DRAWN SHORTER: 6 m from the body, not 15 (the app draws a hero at a fixed size by its
    # extent, and 32 m tip to tip would leave the 1.8 m body a speck, as THEMIS's booms would; registry row
    # `themis`). Still the longest things on the craft, as they are.
    ym = y0 + 0.3
    for k, (ang, tag) in enumerate([(0, "mgf"), (180, "scm")]):
        d = V(math.cos(math.radians(ang)), 0, math.sin(math.radians(ang)))
        b0 = d * (rf + 0.02) + V(0, ym, 0)
        b1 = d * (rf + 5.0) + V(0, ym, 0)
        m.add("mast", "body", GOLD if k == 0 else STRUCT, rod(b0, b1, 0.03, seg=8))
        m.add("mast-canister", "body", DARK, box(b0 + d * 0.05, (0.16, 0.16, 0.16)))
        m.add("mast-sensor", "body", DARK, box(b1, (0.12, 0.12, 0.12)))
        if tag == "mgf":
            m.add("mast-sensor", "body", DARK, box(b1 - d * 1.6, (0.09, 0.09, 0.09)))
    for ang in (45, 135, 225, 315):
        d = V(math.cos(math.radians(ang)), 0, math.sin(math.radians(ang)))
        w0 = d * (rf / math.cos(math.pi / 8) - 0.05) + V(0, ym, 0)
        w1 = d * (rf + WIRE_DRAWN_M) + V(0, ym, 0)
        m.add("wire", "body", OSR, rod(w0, w1, 0.012, seg=4))
        m.add("wire-probe", "body", DARK, frustum(w1 - d * 0.6, w1, 0.022, 0.022, seg=6))
        m.add("wire-deployer", "body", DARK, box(w0, (0.12, 0.1, 0.12)))
    return m


def main():
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
    for build in (build_mpo, build_mio):
        mdl = build()
        d = os.path.join(out, mdl.name)
        os.makedirs(d, exist_ok=True)
        js = os.path.join(d, mdl.name + ".json")
        tris, ncol = mdl.export(js, crease=40, foil_crease=12)
        lo, hi = mdl.bounds()
        print("%s %d tris %d colours, extent %s m" % (mdl.name, tris, ncol, np.round(hi - lo, 2)), flush=True)
        if getattr(mdl, "folds", None):
            print("  folded: " + "; ".join(mdl.folds))


if __name__ == "__main__":
    main()
