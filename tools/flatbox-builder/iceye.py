"""ICEYE (the Finnish radar microsatellites, from 2018): third pass of internal #411.

Metres, the app's axes, kept from the first build: the antenna's face to +Z (the Earth), its length along X, the solar panels' cells
to +Y.

PUBLISHED (cited in the registry row, unchanged): the antenna 3.2 x 0.4 m; the craft 85 kg and 70 x 60 cm (ESA). Ours, kept (their source is
dropped): the five elements, the middle one fixed to the body and two folding out to each side.
READ OFF PICTURES, LOOKED AT ONLY (share-alike, in no file): two renders of the current craft published by the Netherlands' Ministry of
Defence (Defensie Nederland, CC BY-SA 4.0, Wikimedia Commons): the antenna a long bare-aluminium slab of five panels with hinge seams,
on its back a row of five dark solar panels of six cells each in thin frames, leaning back from the slab, the gold-wrapped bus behind
the middle one, and on the Earth side a thin mast to a small downlink antenna.
OURS (not published): the slab's 4.5 cm thickness (as before), the solar panels' size (0.6 x 0.6 m, as before) and their 20 degree
lean, the bus box, the mast's length and every small part on the bus.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "iceye"
AL, AW, AT = 3.2, 0.4, 0.045
ALU = "#B9C0C9"
ALU_D = "#8F97A3"
DARK = "#1E2126"
CELL = "#22335F"
WHITE = "#E6E8E6"


def build():
    m = Model("iceye")
    el = AL / 5
    # THE ANTENNA: five bare-aluminium elements with hinge seams and the radiating face's rows of patch tiles toward the Earth
    for k in range(5):
        xc = -AL / 2 + el * (k + 0.5)
        m.add("antenna", "body", ALU, box((xc, 0, 0), (el - 0.012, AW, AT)))
        m.add("antenna-tiles", "body", ALU_D, merge([box((xc - el / 2 + 0.04 + (el - 0.08) * (i + 0.5) / 8, 0, AT / 2 + 0.002), ((el - 0.08) / 8 - 0.02, AW - 0.06, 0.003)) for i in range(8)]))
        m.add("antenna-back-rib", "body", ALU_D, merge([box((xc, s * (AW / 2 - 0.03), -AT / 2 - 0.01), (el - 0.04, 0.02, 0.02)) for s in (-1, 1)]))
    m.add("hinge", "body", DARK, merge([box((-AL / 2 + el * k, s * 0.14, -AT / 2), (0.03, 0.05, 0.03)) for k in (1, 2, 3, 4) for s in (-1, 1)]))
    # THE BUS behind the middle element, in gold blanket, its top face a dark radiator, a star tracker, a magnetorquer
    bc = V(0, 0.02, -AT / 2 - 0.3)
    m.add("bus", "body", DARK, box(bc, (0.56, 0.32, 0.56)))
    blanket_box(m, "blanket", bc, (0.58, 0.34, 0.58), FOIL_GOLD, faces="xXyY", seed=3, cut=0.12, crinkle=0.008, panels=(1, 1))
    m.add("bus-radiator", "body", WHITE, box(bc + V(0, 0, -0.3), (0.5, 0.28, 0.02)))
    tracker(m, bc + V(0.18, -0.17, -0.18), (0.3, -1, -0.4), r=0.03, up=(0, 0, -1))
    m.add("torquer", "body", ALU_D, rod(bc + V(-0.2, -0.18, -0.2), bc + V(0.1, -0.18, -0.2), 0.015, 8))
    # THE SOLAR PANELS: five, one behind each element, leaning back 20 degrees, six cells each in a thin dark frame
    lean = math.radians(20)
    up = V(0, math.sin(lean), -math.cos(lean))   # along the panel, away from the slab
    nrm = V(0, math.cos(lean), math.sin(lean))   # the cells' side
    ps = 0.6
    for k in range(5):
        xc = -AL / 2 + el * (k + 0.5)
        base = V(xc, AW / 2 - 0.02, -AT / 2 - 0.02)
        c = base + up * (ps / 2 + 0.03)
        R = np.array([[1, 0, 0], list(nrm), list(up)]).T  # x, the panel's normal, along the panel
        m.add("panel-frame", "body", "#3A3F48", box(c, (ps, 0.02, ps), R))
        tiles = []
        for i in range(2):
            for j in range(3):
                p = c + V(-ps / 2 + 0.03 + (ps - 0.06) * (i + 0.5) / 2, 0, 0) + up * (-ps / 2 + 0.03 + (ps - 0.06) * (j + 0.5) / 3) + nrm * 0.012
                tiles.append(grid(p, (1, 0, 0), tuple(up), (ps - 0.06) / 2 - 0.015, (ps - 0.06) / 3 - 0.015))
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
        m.add("panel-strut", "body", ALU_D, rod(base, c + up * 0.15 - nrm * 0.12, 0.008, 5))
    # THE MAST on the Earth side, from the slab's edge, to the small downlink antenna
    mb = V(0.15, -AW / 2 + 0.05, AT / 2)
    mt = mb + V(0, 0, 0.7)
    m.add("mast", "body", ALU_D, merge([rod(mb + V(dx, dy, 0), mt + V(dx * 0.4, dy * 0.4, 0), 0.01, 5) for dx, dy in ((-0.03, -0.03), (0.03, -0.03), (0, 0.03))]))
    m.add("downlink", "body", WHITE, box(mt + V(0, 0, 0.04), (0.1, 0.08, 0.08)))
    m.add("downlink-horn", "body", ALU_D, frustum(mt + V(0, 0, 0.08), mt + V(0, 0, 0.16), 0.025, 0.05, 10, caps=False))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): ALU_D, (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
