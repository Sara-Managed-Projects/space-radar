"""IMAGE (NASA's Imager for Magnetopause-to-Aurora Global Exploration, Explorer 78, 2000-017A, NORAD 26113): a photo-matched build, routed by
catalogue number from site/js/data/familyroutes.js (models/highorbit-6, 2026-12-22).

Metres, the app's axes: the spin axis is +Z (the deck with the helix antenna).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0): length 1.5 m, diameter 2.3 m, span 500 m (the wire antennas), 494 kg,
bus 'LM100', shape 'Oct Cyl + 4 Ant'. NASA's diagram of the spacecraft (below): RPI's four 250 m radial wire antennas and two 10 m axial
antennas, a helix antenna with an omni at its tip, the FUV and HENA apertures and radiators on the side walls.
PICTURES, LOOKED AT ONLY (nothing of them is in the file): NASA's photograph of IMAGE in preparation (Wikimedia Commons,
File:IMAGE_(Explorer_78).jpg, public domain): an eight-sided drum, black cell fields on every wall and on the deck in six patches round the
adapter ring, copper-coloured Kapton between them; NASA's labelled iso view (File:Image-spacecraft-iso-view.gif, public domain).
WHAT IS OURS (ESTIMATED): the patches' outlines, the apertures' and radiators' sizes, the helix's 1.0 m, the axial lattices' 0.14 m section.
RPI's four 250 m wires are a few millimetres thick and are NOT drawn (only their deployer units are).
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "nasa-image"
KAPTON = "#B8702E"
CELL_DK = "#262C3A"


def deck_patches(m, z, sg, seed):
    """Six cell patches on a copper deck, each a thin plate proud of it (never in its plane)."""
    for k in range(6):
        a = math.radians(30 + 60 * k)
        c = (0.72 * math.cos(a), 0.72 * math.sin(a), z)
        pad(m, c, (0, 0, sg), (math.cos(a), math.sin(a), 0), 0.55, 0.5, 0.012, CELL_DK, "deck-cells", role="solar-panel")


def build(wings=True):
    m = sci_model(FILE_ID)
    r, h = 1.15 / math.cos(math.pi / 8), 1.5
    drum(m, 8, r, h, 0.0, cells=(3, 4), cell=CELL_DK, frame=KAPTON, top=KAPTON, bottom=KAPTON)
    zt = h / 2
    deck_patches(m, zt, 1, 0)
    deck_patches(m, -zt, -1, 1)
    m.add("adapter-ring", "body", SILVER_D, lib.frustum((0, 0, -zt + 0.02), (0, 0, -zt - 0.12), 0.3, 0.3, 20, caps=False))
    # side-wall apertures and radiators: thin plates proud of the walls
    apo = 1.15
    for k, (wall, zz, w, hh, col, lab) in enumerate(((0, -0.15, 0.45, 0.55, "#D8DCE2", "radiator"), (0, 0.25, 0.3, 0.25, BLACK, "fuv-aperture"),
                                                       (2, -0.1, 0.35, 0.6, GREY, "hena-aperture"), (5, 0.0, 0.5, 0.4, "#D8DCE2", "radiator"))):
        a = math.pi * (2 * wall + 1) / 8
        n = (math.cos(a), math.sin(a), 0)
        pad(m, (apo * n[0], apo * n[1], zz), n, (-n[1], n[0], 0), w, hh, 0.03, col, lab, role="body")
    # the helix antenna with its omni, near the deck's edge
    hx = (0.55, -0.55)
    m.add("helix-core", "body", WHITE, lib.frustum((hx[0], hx[1], zt - 0.02), (hx[0], hx[1], zt + 1.0), 0.11, 0.05, 12))
    helix(m, (hx[0], hx[1], zt + 0.05), (hx[0], hx[1], zt + 0.95), 0.125, 7, r=0.008, R2=0.065, label="helix")
    m.add("omni", "body", WHITE, lib.frustum((hx[0], hx[1], zt + 1.0), (hx[0], hx[1], zt + 1.12), 0.04, 0.04, 10))
    # RPI's two 10 m axial antennas: lattice masts
    m.add("axial-base", "body", GREY, lib.frustum((0, 0, zt - 0.02), (0, 0, zt + 0.12), 0.22, 0.18, 16))
    truss(m, (0, 0, zt + 0.12), (0, 0, zt + 10.0), w=0.14, bay=0.5, r=0.008, label="axial-antenna")
    truss(m, (0, 0, -zt - 0.12), (0, 0, -zt - 10.0), w=0.14, bay=0.5, r=0.008, label="axial-antenna")
    # RPI's four radial wire deployers on the walls (the wires are not drawn)
    for k in range(4):
        a = math.pi * (2 * (2 * k + 1) + 1) / 8
        m.add("wire-deployer", "body", BLACK, lib.box((1.17 * math.cos(a), 1.17 * math.sin(a), 0.55), (0.1, 0.14, 0.12), R=rot_z(a)))
    return finish(m)
