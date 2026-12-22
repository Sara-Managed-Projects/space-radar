"""GeeSAT, Geely's (Geespace's) low-orbit constellation for navigation augmentation, IoT and imaging: GeeSAT-1 01 to 6-11, forge #174 (families).

Metres, the app's axes for a satellite: the Earth face on +Z with its round aperture, the two wings along X, their cells on +Y.

PUBLISHED: Geespace (Zhejiang Geely Holding Group) builds and operates them; the first nine (2022) about 100 kg, the eleven of
February 2024 about 130 kg (CircleID, 'Geely Geespace update', 2024-07-14; NASASpaceflight, 2022-06 and 2024-02); six batches of
nine to eleven since 2022; one file serves the whole family.
READ OFF A PICTURE, LOOKED AT ONLY (Geespace's rendition as SatNews prints it, 2024-02-04, all rights reserved; nothing of it is in
the file; re-cited 22 Dec 2026 instead of a copy on a site whose terms forbid reuse): a tall box wrapped in bright gold foil (its
upright edges cut off at an angle; drawn square here); two wings of three blue panels each, out of opposite faces on white arms;
round pale fittings on one broad face; small cylinders and an antenna under it.
OURS (not published): every size: the 0.62 x 0.62 x 0.72 m box, the 0.62 x 0.48 m panels, the arms, the plate's 0.14 m radius.
No coplanar layers: every patch stands clear of the crinkled foil (tools/stage-builder/coplanar.py reports it clean).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "geesat"
B, H = 0.62, 0.72
WHITE = "#E4E6E3"
GREY = "#9AA1AB"
DARK = "#2A2D33"
CELL = "#2B4AB0"


def build():
    m = Model("geesat")
    # the box, foiled on every face
    flib.blanket_box(m, "body-foil", (0, 0, 0), (B, B, H), FOIL_GOLD, faces="xXyYzZ", seed=31, panels=(2, 2))
    # the Earth face: the pale round plate on a short drum, gold fittings, two small cylinders and a stub antenna
    m.add("plate-drum", "body", GREY, frustum((0.08, -0.06, H / 2 + 0.01), (0.08, -0.06, H / 2 + 0.06), 0.14, 0.14, 20, caps=False))
    m.add("plate", "body", "#D9D3B8", disc((0.08, -0.06, H / 2 + 0.06), (0, 0, 1), 0.14, 20, r_in=0.05))
    m.add("plate-eye", "mirror", "#1A2230", disc((0.08, -0.06, H / 2 + 0.06), (0, 0, 1), 0.05, 20))
    m.add("fittings", "foil", FOIL_GOLD[2], merge([box((x, y, H / 2 + 0.045), (0.07, 0.07, 0.07)) for x, y in ((-0.18, 0.17), (-0.2, -0.16), (0.2, 0.2))]))
    m.add("cylinders", "body", WHITE, merge([frustum((x, 0.12, H / 2 + 0.02), (x, 0.12, H / 2 + 0.16), 0.03, 0.03, 10) for x in (-0.05, 0.08)]))
    m.add("antenna", "body", DARK, rod((-0.22, -0.02, H / 2 + 0.02), (-0.22, -0.02, H / 2 + 0.22), 0.01, 6))
    # the sky face: the separation ring and a star tracker
    m.add("adapter", "body", DARK, frustum((0, 0, -H / 2 - 0.02), (0, 0, -H / 2 - 0.06), 0.15, 0.14, 20, caps=False))
    m.add("adapter-ring", "body", GREY, torus((0, 0, -H / 2 - 0.06), (0, 0, 1), 0.145, 0.01, 20, 4))
    tracker(m, (-0.18, B / 2 + 0.03, -0.2), (0, 1, -0.6), up=(0, 0, 1), r=0.03)
    # two wings of three panels on white arms out of +/-X
    for s in (-1, 1):
        flib.array_wing(m, s, s * (B / 2 + 0.02), 3, 0.62, 0.48, (5, 6), yoke=0.25, gap=0.03, cell_col=CELL, frame_col="#C9CED4",
                        back_col="#3A3F48", line_col="#5A6AAE", sada_col=WHITE, z=-0.05, thick=0.025, sada_r=0.05)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
