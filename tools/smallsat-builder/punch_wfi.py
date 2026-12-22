"""PUNCH-WFI 1, 2, 3 (NASA / SwRI Polarimeter to Unify the Corona and Heliosphere, SMEX; launched 11 Mar 2025 on Falcon 9 with SPHEREx; NORAD 63179, 63181,
63180): the three Wide Field Imager observatories, on the part library of tools/stage-builder/lib.py. This module also holds the SwRI bus that all four
PUNCH observatories share (`bus`, `wing`, `finish`); tools/smallsat-builder/punch_nfi.py (PUNCH-NFI) imports them and puts its own instrument on top.

WHAT MAKES IT PUNCH (written down before building, read off the NASA turntable renders, the SwRI renders and the flight-unit photographs):
  1. a flat, "suitcase" bus -- a long low silver aluminium tub (machined from one block), with a white panel along each long side between the
     silver end blocks and a dark round port near the far end of each side;
  2. ONE solar wing, three panels in a column, hung from the SUN end of the bus and folded down past the bus toward the Earth: a wide root panel
     across the end face, then two panels each with a square hold-down cup in its middle; near-black cells;
  3. on the top (zenith) deck the instrument; for the WFI a flat black "corral" as long as the bus with a stepped, five-sided light-trap pit in
     its lid (narrowing to the camera end), a stack of black solar-baffle fins on its sun end, its big black DOOR swung open out over one long side,
     a launch-lock rod along the other long edge, and a white radiator plate on a strut over the camera at the far (anti-sun) end;
  4. a star-tracker post with a white plate at the anti-sun corner; on the Earth (-Z deck) face a Motorized Lightband ring and a small water thruster.
References, looked at only (nothing traced, nothing shipped):
  - NASA SVS 14771 'PUNCH Instruments' (credit NASA's Goddard Space Flight Center Conceptual Image Lab; NASA media, no copyright): the WFI and NFI
    turntable renders (WFI_TT_30fps_4k / NFI_TT_30fps_4k, frames at 8 headings) and the LEO animation stills -- the main shape reference;
  - SwRI Technology Today 'PUNCH makes the invisible visible' (swri.org): the render of a WFI and the NFI observatory in orbit, the photograph of a
    flight WFI (black corral, fins, pit), and the four observatories on the ESPA ring in the fairing;
  - NASA image article 'NASA's PUNCH mission tests solar arrays before launch' (credit USSF 30th Space Wing/Antonio Ramos): the wing deployment test
    GIF (three panels, cell grid, hold-down cups); NASA SVS 14770 / 14776 / 14767 Astrotech photographs (credit NASA/USSF 30th SW);
  - PUNCH press kit (NASA, Feb 2025) renders; punch.space.swri.edu 'The Mission' (spacecraft, WFI and NFI CAD diagrams);
  - DeForest et al. 2025, 'Polarimeter to Unify the Corona and Heliosphere (PUNCH)', arXiv:2509.15131 (Sol. Phys. submitted): Fig. 11 (WFI cutaway,
    889 mm), Fig. 10 (NFI cutaway), section 4.2 (bus: one aluminium "bathtub", instrument on the +Z lid, Motorized Lightband and water-propellant
    HYDROS nozzle on -Z, twin star trackers, low-gain antennas on top and bottom decks).
Sizes: WFI corral 889 x 438 x 149 mm (paper Fig. 11 and G. Laurent's 2023 WFI status slides, CPAESS/UCAR); bus length 1.0 m and 64 kg, 'Box+panel'
(GCAT, J. McDowell, read 2026-12-22); "suitcase-sized", "just over a meter long" (SwRI mission page). WHAT IS OURS: the bus width 0.52 m and height
0.18 m (ratios measured off the turntable renders against the 1.0 m length and the 438 mm corral), the wing panels' sizes (0.52 x 0.22 root,
0.47 x 0.27 for the other two, from the renders' and the deployment GIF's proportions), the cell counts, the door's opening angle (we lay it out
over +Y, 12 degrees above the lid), the pit's outline and steps, every small part's size and place.
Metres. Built in a local frame (x toward the Sun, z = the instrument deck toward the zenith) and turned into the app's axes by `finish`: the
Earth-facing Lightband deck on +Z (the craft's -Z deck; the instrument looks away from the Earth), the sun end on +Y so the wing's cells face +Y,
the bus's width along X.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "punch-wfi"

ALU = "#B4B9C0"         # the machined bus and silver fittings
WHITE = "#E4E6E8"       # white side panels, radiators, tracker plate
DARK = "#16181C"        # ports, lenses, apertures
FOIL = "#A7AEBD"        # the silver-blue blanket on the Earth deck (flight photographs)
RING = "#B8953E"        # the Lightband ring (gold-coloured)
CELL = "#1A1F2E"
GAPS = "#5C5A55"        # cell gaps and borders (silver-copper interconnects, dark substrate)
BACK = "#4A4038"        # panel backs (dark brown in the deployment-test photographs)
BLACK = "#26282D"       # the WFI corral (black anodised)
PIT = "#34373D"         # the light-trap pit floor and vanes
DOOR = "#3A3D43"        # the opened WFI door

L, W, H = 1.00, 0.52, 0.18   # bus: length toward the Sun (x), width (y), height (z)
ZD = H / 2                   # the instrument deck
XS = L / 2                   # the sun end face


def bus(m):
    """The aluminium tub: white side panels, dark ports, a rim round the deck, the star-tracker post, the Earth deck's blanket, Lightband and thruster."""
    m.add("bus", "body", ALU, lib.box((0, 0, 0), (L, W, H), faces="xXyYZ"))
    rim = [lib.box((0, sy * (W / 2 - 0.01), ZD + 0.006), (L, 0.02, 0.012)) for sy in (-1, 1)]
    rim += [lib.box((sx * (L / 2 - 0.01), 0, ZD + 0.006), (0.02, W - 0.04, 0.012)) for sx in (-1, 1)]
    m.add("bus-rim", "body", ALU, lib.merge(rim))
    # the white panel along each long side, between the silver end blocks (stands 6 mm proud)
    m.add("side-panels", "body", WHITE, lib.merge([lib.box((0.02, sy * (W / 2 + 0.003), -0.005), (0.64, 0.006, 0.13), faces="xXyYzZ".replace("y" if sy > 0 else "Y", ""))
                                                   for sy in (-1, 1)]))
    ports = []
    for sy in (-1, 1):
        a = V(-0.40, sy * (W / 2 - 0.01), -0.02)
        ports.append(lib.frustum(a, a + V(0, sy * 0.018, 0), 0.026, 0.026, 16))
    # the second star tracker's lens on the anti-sun end face, a GPS / low-gain patch on the deck and one on the Earth deck
    a = V(-XS - 0.005, 0.12, 0.02)
    ports.append(lib.frustum(a, a + V(-0.05, 0, 0.02), 0.03, 0.034, 16, open_top=True))
    m.add("ports", "body", DARK, lib.merge(ports))
    m.add("st-head", "body", ALU, lib.box((-XS - 0.02, 0.12, 0.02), (0.04, 0.07, 0.07), faces="xyYzZ"))
    # the star-tracker post at the anti-sun corner: a silver post, a tilted white plate with the tracker's dark eye
    p = V(-XS + 0.04, -W / 2 + 0.04, ZD)
    m.add("tracker-post", "body", ALU, lib.merge([lib.box(p + V(0, 0, 0.07), (0.03, 0.03, 0.14)),
                                                   lib.box(p + V(0.0, 0.0, 0.035), (0.07, 0.07, 0.03))]))
    n = lib.unit(V(-0.35, -0.35, 1))
    u = lib.unit(np.cross(V(0, 0, 1), n)) if abs(n[2]) < 0.99 else V(1, 0, 0)
    v = np.cross(n, u)
    top = p + V(0, 0, 0.15)
    m.add("tracker-plate", "body", WHITE, lib.box(top, (0.09, 0.09, 0.008), np.column_stack([u, v, n])))
    m.add("tracker-eye", "body", DARK, lib.frustum(top + n * 0.004, top + n * 0.03, 0.018, 0.022, 12, open_top=True))
    # low-gain antennas on the top and bottom decks (white caps)
    caps = [lib.box((-0.43, 0.17, ZD + 0.015), (0.06, 0.06, 0.018), faces="xXyYZ"),
            lib.box((0.36, -0.17, -ZD - 0.016), (0.06, 0.06, 0.02), faces="xXyYz")]
    m.add("lga", "body", WHITE, lib.merge(caps))
    # the Earth (-Z) deck: a silver-blue blanket, the Motorized Lightband ring, the HYDROS water thruster
    m.add("earth-blanket", "foil", FOIL, lib.grid((0, 0, -ZD - 0.001), V(0, 1, 0), V(1, 0, 0), W - 0.004, L - 0.004, 6, 10, crinkle=0.003, seed=5))
    prof = [(0.008, 0.195), (0.045, 0.195), (0.045, 0.165), (0.008, 0.165)]
    m.add("lightband", "body", RING, lib.lathe((0, 0, -ZD), (0, 0, -1), prof, 32))
    m.add("lightband-bolts", "body", ALU, lib.merge([lib.box((0.18 * math.cos(t), 0.18 * math.sin(t), -ZD - 0.051), (0.025, 0.025, 0.012), lib.rot("z", math.degrees(t)))
                                                      for t in np.linspace(0, 2 * math.pi, 8, endpoint=False)]))
    m.add("thruster", "body", RING, lib.merge(list(lib.nozzle(V(-0.37, 0.0, -ZD - 0.004), V(0, 0, -1), 0.03, 0.006, 0.014, 12))))


def wing(m):
    """One wing on the sun end: a root panel across the end face, two more hanging below it toward the Earth; cells face the Sun (+x)."""
    x = XS + 0.03
    u, v = V(0, 1, 0), V(0, 0, 1)   # u x v = +x
    t = 0.018
    panels = [(0.52, 0.22, 0.0, (13, 5)), (0.47, 0.27, -0.11 - 0.015 - 0.135, (11, 6)), (0.47, 0.27, -0.11 - 0.015 - 0.27 - 0.015 - 0.135, (11, 6))]
    hard = []
    for k, (su, sv, zc, cells) in enumerate(panels):
        for role, col, mesh in lib.cell_panel((x, 0, zc), u, v, su, sv, cells, 0.004, GAPS, cell_col=CELL, thick=t, back_col=BACK, border=0.012, flush=True):
            m.add("wing", role, col, mesh)
        if k:
            # the square hold-down cup in the middle of the panel (stands 8 mm proud of the cells)
            f = x + t / 2
            m.add("holddown-pad", "body", DARK, lib.box((f + 0.005, 0, zc), (0.01, 0.06, 0.06), faces="XyYzZ"))
            hard.append(lib.frustum((f + 0.008, 0, zc), (f + 0.02, 0, zc), 0.016, 0.012, 12))
            # hinges at the joint above this panel
            zj = zc + sv / 2 + 0.0075
            for sy in (-1, 1):
                hard.append(lib.box((x, sy * 0.17, zj), (0.03, 0.04, 0.035)))
    # the root panel's stand-offs to the bus's end face
    for sy in (-1, 1):
        hard.append(lib.box(((XS + x - t / 2) / 2, sy * 0.17, -0.03), (x - t / 2 - XS + 0.004, 0.04, 0.04)))
    m.add("wing-hardware", "body", ALU, lib.merge(hard))


def finish(m):
    """Local frame (x Sun, y across, z zenith deck) to the app's axes: +Z the Earth deck, +Y the sun end (the cells' side), X across."""
    R = np.array([[0.0, 1.0, 0.0], [1.0, 0.0, 0.0], [0.0, 0.0, -1.0]])
    m.transform(R)
    return m


# ---- the Wide Field Imager -------------------------------------------------------------------------------------------------------
XA, XB = -0.30, XS - 0.03      # the corral: camera end, sun end
WC = 0.438                     # corral width (paper)
ZT = ZD + 0.13                 # top of the lid
ZP = ZT - 0.05                 # floor of the light-trap pit
HS, HM, HE = 0.33, -0.05, -0.24  # pit: sun edge, end of its parallel part, its point at the camera end
HW = 0.15                      # pit half-width


def wfi(m):
    w2 = WC / 2
    m.add("corral", "body", BLACK, lib.box(((XA + XB) / 2, 0, (ZD + ZP) / 2), (XB - XA, WC, ZP - ZD), faces="xXyYz"))
    lid = [[(HS, -w2), (XB, -w2), (XB, w2), (HS, w2)]]
    for s in (-1, 1):
        lid.append([(HS, s * w2), (HS, s * HW), (HM, s * HW), (HM, s * w2)])
        lid.append([(HM, s * w2), (HM, s * HW), (HE, 0.0), (XA, 0.0), (XA, s * w2)])
    zc = (ZP + ZT) / 2
    m.add("corral-lid", "body", BLACK, lib.merge([lib.plate([(x, y, zc) for x, y in poly], ZT - ZP, n=V(0, 0, 1)) for poly in lid]))
    hole = [(HS, -HW), (HS, HW), (HM, HW), (HE, 0.0), (HM, -HW)]
    m.add("pit", "body", PIT, lib.merge([lib.plate([(x, y, ZP - 0.005) for x, y in hole], 0.01, n=V(0, 0, 1))] +
                                        # the stepped vanes across the pit's parallel part
                                        [lib.box((xv, 0, ZP + h / 2), (0.012, 2 * HW - 0.004, h), faces="xXzZ") for xv, h in ((0.27, 0.035), (0.17, 0.028), (0.07, 0.02))]))
    # the lunar baffle and camera aperture at the pit's point
    m.add("lunar-baffle", "body", DARK, lib.box((HE + 0.035, 0, ZP + 0.02), (0.03, 0.07, 0.04), faces="xXyYZ"))
    # the solar baffle: a stack of fins across the sun end, and the white solar shade lip under them
    fins = [lib.box((XB + 0.015, 0, ZD + 0.02 + k * 0.022), (0.03, WC - 0.01, 0.006)) for k in range(5)]
    m.add("solar-fins", "body", BLACK, lib.merge(fins))
    m.add("solar-shade", "body", WHITE, lib.plate([(XB + 0.0, -w2, ZD + 0.004), (XB + 0.0, w2, ZD + 0.004), (XB + 0.045, w2, ZD + 0.02), (XB + 0.045, -w2, ZD + 0.02)], 0.005))
    # the door, swung open about the corral's +y edge and lying out over that side, 12 degrees above the lid
    a = math.radians(12)
    d = V(0, math.cos(a), math.sin(a))
    nrm = np.cross(V(1, 0, 0), d)
    hinge = V((XA + XB) / 2 - 0.02, w2 + 0.01, ZT + 0.006)
    dl, dw = 0.74, 0.42
    m.add("door", "body", DOOR, lib.box(hinge + d * (dw / 2) + nrm * 0.006, (dl, dw, 0.012), np.column_stack([V(1, 0, 0), d, nrm])))
    m.add("door-rim", "body", BLACK, lib.merge([lib.box(hinge + d * (dw / 2) + nrm * 0.018 + V(sx * (dl / 2 - 0.01), 0, 0), (0.02, dw, 0.012), np.column_stack([V(1, 0, 0), d, nrm]))
                                                for sx in (-1, 1)] +
                                               [lib.box(hinge + d * (dw - 0.01) + nrm * 0.018, (dl, 0.02, 0.012), np.column_stack([V(1, 0, 0), d, nrm]))]))
    # hinges and the launch-lock rod with its clamp blocks along the -y edge
    hw = [lib.box((xh, w2 + 0.006, ZT + 0.006), (0.05, 0.03, 0.03)) for xh in (-0.2, 0.05, 0.3)]
    yr = -w2 + 0.02
    hw.append(lib.rod((-0.26, yr, ZT + 0.02), (0.36, yr, ZT + 0.02), 0.005, 8))
    hw += [lib.box((xb, yr, ZT + 0.012), (0.035, 0.04, 0.03), faces="xXyYZ") for xb in (-0.24, -0.06, 0.12, 0.30)]
    hw.append(lib.box((-0.27, yr + 0.01, ZT + 0.02), (0.05, 0.05, 0.04), faces="xXyYZ"))
    m.add("door-hardware", "body", ALU, lib.merge(hw))
    m.add("lock-tips", "body", DARK, lib.merge([lib.frustum((xb, yr - 0.02, ZT + 0.02), (xb, yr - 0.045, ZT + 0.02), 0.009, 0.009, 8) for xb in (-0.06, 0.30)]))
    # the camera end: the camera box behind the corral, the radiator plate on a strut above it
    m.add("camera", "body", ALU, lib.merge([lib.box((-0.37, 0.0, ZD + 0.055), (0.13, 0.17, 0.11), faces="xXyYZ"),
                                             lib.frustum((-0.30, 0.0, ZD + 0.07), (-0.315, 0.0, ZD + 0.07), 0.05, 0.05, 16)]))
    zr = ZT + 0.07
    struts = [lib.rod((-0.44, sy * 0.09, ZD + 0.11), (-0.40, sy * 0.10, zr - 0.004), 0.008, 6) for sy in (-1, 1)]
    struts += [lib.rod((-0.33, 0.0, ZD + 0.11), (-0.35, 0.0, zr - 0.004), 0.008, 6)]
    m.add("radiator-struts", "body", ALU, lib.merge(struts))
    m.add("radiator", "body", WHITE, lib.box((-0.385, 0.02, zr), (0.22, 0.28, 0.008)))
    m.add("radiator-holes", "body", DARK, lib.merge([lib.box((-0.43 + 0.022 * i, 0.06 + 0.022 * j, zr + 0.006), (0.012, 0.012, 0.004), faces="xXyYZ")
                                                     for i in range(4) for j in range(2)]))


def build_local():
    m = Model("punch-wfi")
    bus(m)
    wing(m)
    wfi(m)
    return m


def build():
    return finish(build_local())
