"""Rassvet-3 (Rassvet Gen 1), Byuro 1440's broadband constellation: RASSVET-3 1 to 48 in today's catalogue, forge #174 (families).

Metres, the app's axes for a satellite: the Earth face of the flat chassis on +Z, the chassis and its booms along X, the one tall
array standing off the sky face (-Z) with its cells on +Y.

PUBLISHED: Byuro 1440 builds and operates them; 370 kg; solar arrays and batteries; krypton electric thrusters; a broadband payload
with laser links between the satellites; three batches of sixteen on Soyuz-2.1b from Plesetsk in 2026 (Gunter's Space Page, Rassvet-3).
READ OFF A PICTURE, LOOKED AT ONLY (the rendition Gunter's Space Page prints; not free, in no file): a long, flat white chassis with
blocks along its top; one array of eight dark panels in gold frames, two across and four high, on thin struts above the chassis; a
boom out of each end of the chassis with a small white dish; four arched antenna units along the top; gold-wrapped units under it.
OURS (not published): every size: the 2.4 x 0.9 x 0.22 m chassis, the 1.0 x 0.55 m panels, the booms' 0.5 m, the dishes' 0.14 m.
No coplanar layers: the cells are cut into the panels' faces (flib.flush_cells), and every unit stands clear of the chassis faces.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "rassvet-3"
L, W, T = 2.4, 0.9, 0.22
WHITE = "#E4E6E3"
PALE = "#C9CED4"
GREY = "#9AA1AB"
DARK = "#2A2D33"
CELL = "#22252E"
GOLDF = "#C9A24A"


def build():
    m = Model("rassvet-3")
    # the chassis and the blocks along its sky face
    m.add("chassis", "body", WHITE, box((0, 0, 0), (L, W, T)))
    m.add("blocks", "body", PALE, merge([box((x, y, -T / 2 - 0.06), (w, 0.3, 0.12), faces="xXyYz") for x, y, w in
                                         ((-0.85, 0.15, 0.4), (-0.3, -0.2, 0.5), (0.35, 0.2, 0.45), (0.85, -0.15, 0.35))]))
    # four arched antenna units along the sky face
    m.add("arches", "body", GREY, merge([torus((x, 0.0, -T / 2 - 0.02), (0, 1, 0), 0.09, 0.018, 12, 4) for x in (-0.6, -0.2, 0.2, 0.6)]))
    # the Earth face: gold-wrapped units and the dark antenna faces between them
    m.add("units", "foil", GOLDF, merge([box((x, y, T / 2 + 0.07), (0.22, 0.22, 0.14)) for x, y in ((-0.8, 0.2), (-0.15, -0.2), (0.5, 0.2), (0.95, -0.15))]))
    m.add("antenna-faces", "body", DARK, merge([box((x, 0.0, T / 2 + 0.03), (0.3, 0.5, 0.06), faces="xXyYZ") for x in (-0.5, 0.15, 0.75)]))
    m.add("thruster", "body", GREY, merge([frustum((sx * (L / 2 - 0.15), 0.3, T / 2 + 0.02), (sx * (L / 2 - 0.15), 0.3, T / 2 + 0.12), 0.04, 0.06, 10) for sx in (-1, 1)]))
    # a boom out of each end with a small white dish (the laser terminals' housings)
    for s in (-1, 1):
        b0 = V(s * L / 2, 0, 0)
        m.add("boom", "body", PALE, rod(b0, b0 + V(s * 0.5, 0, -0.08), 0.025, 6))
        m.add("dish", "body", WHITE, frustum(b0 + V(s * 0.5, 0, -0.08), b0 + V(s * 0.56, 0, -0.08), 0.04, 0.14, 16))
    # the array: struts up from the chassis, then eight panels (two across, four high) in the XZ plane, cells on +Y
    pw, ph, g = 1.0, 0.55, 0.04
    z0 = -T / 2 - 0.25
    m.add("struts", "body", GREY, merge([rod((x, 0, -T / 2 - 0.12), (x, 0, z0), 0.015, 5) for x in (-0.7, -0.2, 0.2, 0.7)]))
    m.add("array-frame", "body", GOLDF, box((0, 0, z0 - 4 * ph / 2 - 1.5 * g), (2 * pw + g, 0.03, 4 * ph + 3 * g), faces="xXzZ"))
    m.add("array-back", "body", DARK, box((0, 0, z0 - 4 * ph / 2 - 1.5 * g), (2 * pw + g, 0.03, 4 * ph + 3 * g), faces="y"))
    cells, lines, rims = [], [], []
    for i in range(2):
        for j in range(4):
            cx = (i - 0.5) * (pw + g)
            cz = z0 - ph / 2 - j * (ph + g)
            c_, l_, r_ = flush_cells((cx, 0.015, cz), (0, 0, 1), (1, 0, 0), ph, pw, (6, 10), 0.008, 0.025)
            cells.append(c_); rims.append(r_)
            if l_ is not None:
                lines.append(l_)
    # the gaps between the panels, in the frame's face too
    for i in range(2):
        for j in range(3):
            cx = (i - 0.5) * (pw + g)
            rims.append(grid((cx, 0.015, z0 - ph - g / 2 - j * (ph + g)), (0, 0, 1), (1, 0, 0), g, pw))
    rims.append(grid((0, 0.015, z0 - 4 * ph / 2 - 1.5 * g), (0, 0, 1), (1, 0, 0), 4 * ph + 3 * g, g))
    m.add("solar-panel", "solar-panel", CELL, merge(cells))
    m.add("panel-line", "body", "#3A3220", merge(lines))
    m.add("array-frame", "body", GOLDF, merge(rims))
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
