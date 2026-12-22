"""KORONAS-FOTON (S33504, 2009-003A), Russia's solar observatory of 2009 on VNIIEM's Meteor-M bus, built in models/layers-17 (2026-12-22) to an artist's render.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face. The bus's long axis is Z: the instrument platform at its
-Z end looks at the Sun, as the craft's solar instruments did.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S33504: 2 250 kg, 'Length' 6.5 m, 'Diameter' 2.4 m, 'Span' 12.7 m, bus 'Meteor-3', shape 'Cyl + 2 Pan';
Wikipedia's Koronas-Foton article: 1 900 kg at launch, built on a bus made for the Meteor-M weather satellites.
WHAT IS READ OFF A PICTURE (LOOKED AT ONLY, nothing of it is in the file): 'Coronas-photon.png' on Wikimedia Commons (A. Kochemasov, CC0), a
render: a long cylinder in orange-brown blanket with a white band low down and a narrower base section, the platform at the top crowded with
blanketed cylinders and boxes of the solar instruments, a gold-foil radiator box with a white head along one side, two wings of two long panels
each on short yokes at mid-height, a long thin boom from the top, small antennas at the base. No photograph of the craft with a known licence
was found, so the card says it is built from an artist's render.
WHAT IS OURS (ESTIMATED): the cylinder's 1.7 m across (2.4 m with the radiator box) and its sections, the platform's instruments and their sizes,
the wings' panels 2.6 x 1.1 m (12.7 m span), the boom's 4 m, every small part.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import mast  # noqa: E402

FILE_ID = "koronas-foton"
ORANGE = "#C46A2A"
ORANGE_D = "#9A5020"
R = 0.85


def build(wings=True):
    m = Model(FILE_ID)
    # the hull: from the platform (z -2.0) to the white band, the band, the base section
    m.add("core", "body", BLACK, lib.frustum((0, 0, -2.0), (0, 0, 2.35), R - 0.06, R - 0.06, 24))
    m.add("hull", "foil", ORANGE, lib.frustum((0, 0, -2.0), (0, 0, 1.0), R, R, 24, caps=False))
    m.add("band", "body", WHITE, lib.frustum((0, 0, 1.0), (0, 0, 1.6), R, R, 24, caps=False))
    m.add("base", "foil", ORANGE, lib.frustum((0, 0, 1.6), (0, 0, 2.4), R, R * 0.92, 24, caps=False))
    m.add("base-deck", "body", "#3A3F48", lib.disc((0, 0, 2.4), (0, 0, 1), R * 0.92, 24))
    for z in (-1.2, -0.3, 0.6):
        m.add("hull-seam", "foil", ORANGE_D, lib.torus((0, 0, z), (0, 0, 1), R + 0.008, 0.02, 24, 4))
    for k in range(6):
        a = 2 * math.pi * (k + 0.5) / 6
        m.add("hull-patch", "body", "#C3C9D0", lib.box((math.cos(a) * (R + 0.02), math.sin(a) * (R + 0.02), -0.6), (0.04 + 0.12 * abs(math.sin(a)), 0.04 + 0.12 * abs(math.cos(a)), 0.3)))
    # the instrument platform at -Z, and the solar instruments on it
    m.add("platform", "foil", ORANGE, lib.frustum((0, 0, -2.0), (0, 0, -2.25), R + 0.1, R + 0.1, 24))
    m.add("platform-rim", "body", "#C3C9D0", lib.torus((0, 0, -2.25), (0, 0, 1), R + 0.1, 0.025, 24, 4))
    m.add("big-instrument", "foil", ORANGE, lib.frustum((0.15, -0.1, -2.25), (0.15, -0.1, -2.6), 0.5, 0.5, 20))
    for (x, y, r, h, col) in ((-0.6, 0.35, 0.17, 0.4, GOLD), (-0.55, -0.4, 0.15, 0.3, GOLD), (0.6, 0.45, 0.14, 0.45, GOLD),
                              (0.55, -0.55, 0.12, 0.25, ORANGE), (-0.1, 0.7, 0.1, 0.3, ORANGE), (0.0, -0.75, 0.11, 0.35, ORANGE)):
        m.add("instrument", "foil", col, lib.frustum((x, y, -2.25), (x, y, -2.25 - h), r, r, 14))
        m.add("aperture", "body", "#5E7A2E" if col == GOLD else "#2A2C31", lib.disc((x, y, -2.25 - h - 0.006), (0, 0, -1), r * 0.8, 14))
    m.add("camera-box", "body", "#C3C9D0", lib.box((-0.78, -0.02, -2.43), (0.26, 0.26, 0.36)))
    m.add("camera-lens", "body", "#2A2C31", lib.box((-0.78, -0.02, -2.62), (0.12, 0.12, 0.02)))
    for (x, y) in ((0.75, 0.0), (-0.75, 0.1)):
        whip(m, (x, y, -2.25), (x * 1.15, y, -2.75), r=0.008)
    # the radiator box along +Y: gold foil with a white head
    m.add("radiator-box", "foil", GOLD, lib.box((0, R + 0.25, -0.5), (0.6, 0.45, 2.2), crinkle=0.012, seed=7))
    m.add("radiator-head", "body", WHITE, lib.box((0, R + 0.25, -1.8), (0.6, 0.45, 0.4)))
    m.add("radiator-head-cap", "body", "#2A2C31", lib.box((0, R + 0.25, -2.01), (0.3, 0.1, 0.02)))
    # the boom from the top edge, and the antennas at the base
    mast(m, (-0.6, -0.55, -2.25), (-2.6, -1.8, -5.2), r=0.025, col=SILVER_D)
    m.add("boom-tip", "body", "#C3C9D0", lib.box((-2.6, -1.8, -5.25), (0.1, 0.1, 0.12)))
    m.add("boom-hinge", "body", GREY, lib.box((-1.9, -1.36, -4.2), (0.08, 0.08, 0.1)))
    for k in range(3):
        a = 2 * math.pi * k / 3 + 0.4
        whip(m, (math.cos(a) * 0.6, math.sin(a) * 0.6, 2.4), (math.cos(a) * 0.75, math.sin(a) * 0.75, 2.9), r=0.01)
    m.add("thruster", "body", "#5A606A", lib.frustum((0.4, 0.3, 2.4), (0.4, 0.3, 2.55), 0.04, 0.07, 10, caps=False))
    if wings:
        z = -0.2
        for s in (-1, 1):
            m.add("yoke", "body", SILVER_D, lib.rod((s * R, 0, z), (s * (R + 0.5), 0, z), 0.04, 8))
            m.add("drive", "body", GREY, lib.frustum((s * (R - 0.02), 0, z), (s * (R + 0.18), 0, z), 0.12, 0.1, 12))
            for i in range(2):
                xc = s * (R + 0.5 + 1.3 + i * 2.65)
                c = (xc, 0, z)
                m.add("panel-edge", "body", BLACK, lib.box(c, (2.6, 0.03, 1.1), faces="xXzZ"))
                el, st = flush_field((xc, 0.015, z), (0, 0, 1), (1, 0, 0), 1.1, 2.6, 5, 12, margin=0.03, gap=0.012)
                m.add("cells", "solar-panel", "#2E2E5C", el)
                m.add("cell-frame", "body", SILVER_D, st)
                panel_back(m, c, (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.1, 2.6, 0.03, 2, 3)
                m.add("panel-hinge", "body", GREY, lib.box((s * (R + 0.5 + 0.02 + i * 2.65), -0.06, z), (0.1, 0.05, 0.4)))
    return palette(m, {**COMMON_FOLDS, (None, "#5A606A"): GREY})
