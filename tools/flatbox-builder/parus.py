"""Parus (11F627, also Tsikada-M; NPO PM, later ISS Reshetnev, on its KAUR-1 bus): the Soviet and Russian military navigation and
store-and-forward communications satellite of low orbit, launched on Kosmos-3M from Plesetsk from 1974 (Kosmos 700) to 2010 (Kosmos
2463). Three on the map (COSMOS 2407, 2414, 2463).

Metres, the app's axes: the drum's axis is Z, +Z the Earth end (the equipment skirt and the antenna mast), the lattice tower, the
gravity-gradient boom and its end mass toward the zenith (-Z). The origin is the centre of the drum. A drum has no wing: the cells wrap
round it, so there is no +X/+Y wing to lay.

PUBLISHED: J. McDowell's GCAT (planet4589.org): 820 kg, 5.0 m long, 2.0 m across, span 17 m, shape "Cyl + Ant"; Gunter's Space Page
(space.skyrocket.de/doc_sdat/parus.htm): KAUR-1 bus, 820 kg, solar cells and batteries, NPO PM; RussianSpaceWeb (russianspaceweb.com/
parus.html): a "standard drum-shape satellite bus, known as KAUR-1"; Wikipedia's KAUR article: KAUR-1 a pressurised cylinder 2 m across
and about 3 m long, no propulsion, passive magnetic and gravity-gradient attitude control.
READ OFF PICTURES, LOOKED AT ONLY: RussianSpaceWeb's photograph of a Parus during assembly at ISS Reshetnev (parus_processing_2.jpg) and
of the declassified Tsyklon/Parus shown at VDNKh (vdnkha_1.jpg, ISS Reshetnev); ISS Reshetnev's rendering of Tsyklon (tsyklon_2.jpg);
and, for the shared bus, labelled so, the civil twins on Gunter's pages: the photograph of Nadezhda in the clean room (img_sat/
nadezhda__2.jpg), the painting of Parus/Nadezhda (img_sat/nadezhda__1.jpg) and the rendering of Tsikada (img_sat/tsikada__1.jpg). They
show: a squat drum wholly clad in dark blue cells in narrow upright strips, cut by two thin light bands; the zenith deck rimmed by a red
flange with a hub, a tapering lattice tower of red and white members carrying short rods, the long thin boom out of the tower's top to a
small end mass; thin whips slanting out from the zenith rim; at the Earth end a silver skirt over a smaller equipment section, short
arms slanting down from the lower rim with small disc antennas, and a thin mast down the axis.
OURS (not published): the drum's height (2.0 m), its 24 facets and the cells' pitch, the bands' places, the tower's height (1.3 m) and
taper, the equipment section's size, the arms' and whips' lengths, the gold blanket on the equipment section, the end mass's size, the
boom's length (set so the whole craft spans the published 17 m along its axis).
"""
import math

import flib
from flib import *  # noqa: F401,F403
from milcom_flush import tracker, blanket, blanket_box  # noqa: E402  (flush faces: models-milcom-2)

FILE_ID = "parus"
R = 1.0             # the drum's radius (2.0 m across, GCAT)
Z0, Z1 = -1.0, 1.0  # the zenith deck, the Earth deck
N = 24
BANDS = (-0.42, 0.22)   # the two thin light bands round the drum
CELL = "#1F2A5C"
LINE = "#C4CAD2"
WHITE = "#E6E8E5"
DARK = "#202329"
GREY = "#8F97A3"
RED = "#B8332B"
GOLD = FOIL_GOLD[:2]


def cells(m, z0, z1, rows):
    """Cells on the 24 facets between z0 and z1: a silver skin beneath (its lines show between the cells), three upright strips a facet."""
    rf = (R - 0.006) * math.cos(math.pi / N) + 0.004
    w = 2 * (R - 0.006) * math.sin(math.pi / N)
    h = (z1 - z0) / rows
    tiles = []
    for k in range(N):
        t = 2 * math.pi * (k + 0.5) / N
        nrm, tan = V(math.cos(t), math.sin(t), 0), V(-math.sin(t), math.cos(t), 0)
        for j in range(rows):
            for i in (-1, 0, 1):
                c = nrm * rf + tan * (i * w / 3) + V(0, 0, z0 + h * (j + 0.5))
                tiles.append(grid(c, tan, (0, 0, 1), w / 3 - 0.012, h - 0.014))
    m.add("solar-cells", "solar-panel", CELL, merge(tiles))


def whip(m, a, d, length, r=0.006, knob=0.016, tip=None):
    a, d = V(a), unit(V(d))
    m.add("whip-foot", "body", GREY, frustum(a - d * 0.01, a + d * 0.05, 0.024, 0.016, 8))
    m.add("whip", "body", LINE, rod(a + d * 0.05, a + d * length, r, 5))
    if tip == "disc":
        m.add("whip-disc", "body", WHITE, frustum(a + d * length, a + d * (length + 0.03), 0.09, 0.09, 14))
        m.add("whip-disc-hub", "body", GREY, frustum(a + d * (length + 0.03), a + d * (length + 0.06), 0.03, 0.02, 8))
    else:
        m.add("whip-tip", "body", GREY, sphere(a + d * length, knob, 3, 6, axis=tuple(d)))


def tower(m, zb, h, wb, wt, levels=4):
    """The lattice tower on the zenith deck: four longerons tapering from wb to wt across, rings of red members, crossed bracing."""
    def corner(k, s):
        w = wb + (wt - wb) * s
        t = math.pi / 4 + k * math.pi / 2
        return V(math.cos(t) * w / math.sqrt(2), math.sin(t) * w / math.sqrt(2), zb - h * s)  # a corner of a square w on a side
    lon, ring, brace = [], [], []
    for k in range(4):
        lon.append(rod(corner(k, 0), corner(k, 1), 0.018, 5))
    for l in range(levels + 1):
        s = l / levels
        for k in range(4):
            ring.append(rod(corner(k, s), corner((k + 1) % 4, s), 0.013, 4))
    for l in range(levels):
        s0, s1 = l / levels, (l + 1) / levels
        for k in range(4):
            a, b = (corner(k, s0), corner((k + 1) % 4, s1)) if l % 2 == 0 else (corner((k + 1) % 4, s0), corner(k, s1))
            brace.append(rod(a, b, 0.008, 4))
    m.add("tower", "body", WHITE, merge(lon + brace))
    m.add("tower-ring", "body", RED, merge(ring))


def build():
    m = Model(FILE_ID)
    # --- the drum: a silver skin, the cells in three sections between the bands, end rims
    m.add("skin", "body", LINE, frustum((0, 0, Z0 + 0.02), (0, 0, Z1 - 0.02), R - 0.006, R - 0.006, N, caps=False))
    cells(m, Z0 + 0.06, BANDS[0] - 0.03, 4)
    cells(m, BANDS[0] + 0.03, BANDS[1] - 0.03, 4)
    cells(m, BANDS[1] + 0.03, Z1 - 0.06, 5)
    for z in BANDS:
        m.add("band", "body", LINE, frustum((0, 0, z - 0.025), (0, 0, z + 0.025), R + 0.008, R + 0.008, 48, caps=False))
    m.add("rim", "body", GREY, frustum((0, 0, Z1 - 0.05), (0, 0, Z1 + 0.01), R + 0.012, R + 0.012, 48, caps=False))
    # small white sensor plates and boxes on the drum (Nadezhda's photograph shows a few)
    for t, z in ((0.3, -0.15), (2.0, 0.55), (3.6, -0.7), (5.1, 0.45)):
        d, s = V(math.cos(t), math.sin(t), 0), V(-math.sin(t), math.cos(t), 0)
        m.add("sensor", "body", WHITE, box(d * (R + 0.03) + V(0, 0, z), (0.06, 0.1, 0.12), np.column_stack([d, s, V(0, 0, 1)])))

    # --- the zenith end: the deck, the red flange, a hub, the lattice tower and its rods, the whips off the rim
    m.add("zenith-deck", "body", WHITE, disc((0, 0, Z0), (0, 0, -1), R, 48))
    m.add("flange", "body", RED, frustum((0, 0, Z0 + 0.03), (0, 0, Z0 - 0.06), R + 0.03, R + 0.03, 48, caps=False))
    m.add("flange", "body", RED, disc((0, 0, Z0 - 0.06), (0, 0, -1), R + 0.03, 48, r_in=R - 0.1))
    m.add("flange-step", "body", LINE, frustum((0, 0, Z0 - 0.0), (0, 0, Z0 - 0.1), R * 0.62, R * 0.6, 32))
    m.add("hub", "body", LINE, frustum((0, 0, Z0 - 0.1), (0, 0, Z0 - 0.3), 0.32, 0.28, 20))
    m.add("hub-ring", "body", GREY, torus((0, 0, Z0 - 0.3), (0, 0, 1), 0.28, 0.02, 20, 4))
    TB, TH = Z0 - 0.3, 1.3
    tower(m, TB, TH, 0.62, 0.22)
    zt = TB - TH
    m.add("tower-cap", "body", GREY, box((0, 0, zt - 0.03), (0.24, 0.24, 0.06)))
    for k in range(4):
        t = math.pi / 4 + k * math.pi / 2
        d = V(math.cos(t), math.sin(t), 0)
        whip(m, d * 0.2 + V(0, 0, TB - TH * 0.55), d * 0.25 + V(0, 0, -1), 0.45, r=0.005, knob=0.014)
        whip(m, d * 0.13 + V(0, 0, zt - 0.02), d * 0.6 + V(0, 0, -1), 0.35, r=0.005, knob=0.012)
    for t in (0.5, 0.5 + math.pi):
        d = V(math.cos(t), math.sin(t), 0)
        whip(m, d * (R - 0.04) + V(0, 0, Z0 - 0.05), d * 0.55 + V(0, 0, -1), 1.6)

    # --- the Earth end: the deck, a silver skirt down to the equipment section in gold blanket, arms with disc antennas, the mast
    m.add("earth-deck", "body", DARK, disc((0, 0, Z1), (0, 0, 1), R, 48))
    m.add("skirt", "body", LINE, frustum((0, 0, Z1), (0, 0, Z1 + 0.22), R * 0.8, 0.5, 32, caps=False))
    blanket_box(m, "equipment-foil", (0, 0, Z1 + 0.47), (0.78, 0.78, 0.5), GOLD, faces="xXyY", seed=5, cut=0.13, crinkle=0.008, panels=(1, 1))
    m.add("equipment", "body", DARK, box((0, 0, Z1 + 0.47), (0.76, 0.76, 0.5), faces="Z"))
    for t in (0.0, math.pi / 2, math.pi, 1.5 * math.pi):
        d, s = V(math.cos(t), math.sin(t), 0), V(-math.sin(t), math.cos(t), 0)
        m.add("equipment-box", "body", WHITE, box(d * 0.42 + s * 0.15 + V(0, 0, Z1 + 0.4), (0.08, 0.16, 0.2), np.column_stack([d, s, V(0, 0, 1)])))
    m.add("mast-foot", "body", GREY, frustum((0, 0, Z1 + 0.72), (0, 0, Z1 + 0.82), 0.12, 0.08, 12))
    m.add("mast", "body", LINE, rod((0, 0, Z1 + 0.82), (0, 0, Z1 + 1.55), 0.018, 6))
    m.add("mast-antenna", "body", WHITE, frustum((0, 0, Z1 + 1.45), (0, 0, Z1 + 1.6), 0.07, 0.04, 10))
    m.add("mast-cross", "body", LINE, merge([rod(V(0, 0, Z1 + 1.5) - d * 0.28, V(0, 0, Z1 + 1.5) + d * 0.28, 0.006, 4) for d in (V(1, 0, 0), V(0, 1, 0))]))
    for k in range(4):
        t = k * math.pi / 2 + math.pi / 4
        d = V(math.cos(t), math.sin(t), 0)
        whip(m, d * (R - 0.02) + V(0, 0, Z1 - 0.03), d * 0.8 + V(0, 0, 0.6), 0.55, r=0.012, tip="disc")

    # --- the gravity-gradient boom and its end mass: the craft spans 17 m along its axis (GCAT)
    ZE = Z1 + 1.6           # the mast's tip, the lowest point toward the Earth
    ZM = ZE - 17.0
    zb = ZM + 0.36
    m.add("boom", "body", GREY, rod((0, 0, zt - 0.06), (0, 0, zb), 0.014, 6))
    m.add("boom-collar", "body", LINE, merge([frustum((0, 0, z + 0.01), (0, 0, z - 0.04), 0.024, 0.024, 6) for z in (zt - 0.06, -6.0, -9.0, -12.0, zb + 0.05)]))
    m.add("end-mass", "body", WHITE, lathe((0, 0, zb), (0, 0, -1), [(0.0, 0.0), (0.0, 0.06), (0.04, 0.1), (0.24, 0.1), (0.28, 0.08), (0.36, 0.0)], 14))
    return palette(m, {(None, TAPE): GREY})
