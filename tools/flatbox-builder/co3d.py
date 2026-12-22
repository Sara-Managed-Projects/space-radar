"""CO3D (Airbus for CNES and Airbus), the four stereo imagers CO3D 1 to 4 launched together on 26 July 2025: forge #174 (families).

REDRAWN 22 Dec 2026 (the owner's licence rule): the first drawing took its layout from a picture on a site whose terms forbid reuse.
This one is read off CNES's own illustrations on its project page, LOOKED AT ONLY (cnes.fr/en/projects/co3d, credit CNES/REACTIVE PROD
2025; nothing of them is in the file).
READ OFF THE ILLUSTRATIONS: a long box in silver blanket with lighter panels set in its long faces; one long face carries a copper plate a
little larger than the box, with a dark patch of cells, small fittings at its corners, and the two wings: one dark panel each side, flat
in the plate's own plane and as long as the box; a thin gold strut from each wing back to the box; the instrument's end in copper, a frame
round two dark windows, a round sensor and a dark radiator below them.
PUBLISHED (CNES's page, read 2026-12-22): four satellites, 'Around 250 kg : mass of each satellite', 50 cm resolution, launched on Vega C
on 26 July 2025 (UTC), 502 km, built by Airbus Defence and Space. OURS: every size: the 0.9 x 0.8 x 1.3 m box, the 1.1 x 1.4 m plate, the
1.2 x 1.3 m wings, the windows.
Metres, the app's axes: the instrument's end to the Earth (+Z), the plate on +Y with the wings along X, cells on +Y.
No coplanar layers: every cell field is the face itself (flib.flush_cells), fittings stand clear of the blanket.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "co3d"
BX, BY, BZ = 0.9, 0.8, 1.3
SILVER = ["#C9CCD0", "#B8BCC1", "#D8DADC"]
COPPER = ["#B4703A", "#C27F46", "#A36433"]
DARK = "#25282E"
CELL = "#2B4A8E"
LINE = "#5A6A88"
GOLD = "#C9A55A"
FRAME = "#8E7048"


def flat_panel(m, label, c, su, sv, cells, back_col, frame_col, thick=0.03):
    """A flat panel in the X-Z plane, its +Y face cells, lines and border cut flush."""
    c = V(c)
    m.add(label + "-back", "body", back_col, box(c, (su, thick, sv), faces="xXzZy"))
    cm, lm, bm = flush_cells(c + V(0, thick / 2, 0), (0, 0, 1), (1, 0, 0), sv, su, (cells[1], cells[0]), 0.008, 0.03)  # face +Y
    m.add("solar-panel", "solar-panel", CELL, cm)
    m.add(label + "-line", "body", LINE, lm)
    m.add(label + "-frame", "body", frame_col, bm)


def build():
    m = Model(FILE_ID)
    zi = BZ / 2 - 0.3          # where the copper instrument end begins
    # the box: silver blanket on the -Y, +-X faces and the sky end; lighter panels set in the long faces stand clear
    flib.blanket_box(m, "body-foil", (0, 0, (zi - BZ / 2) / 2), (BX, BY, zi + BZ / 2), SILVER, faces="xXyZ", seed=31, panels=(2, 3))
    for sx in (-1, 1):
        m.add("side-panel", "body", "#9EA3AA", box((sx * (BX / 2 + 0.012), -0.08, -0.15), (0.012, 0.36, 0.5)))
    m.add("side-panel", "body", "#9EA3AA", box((0.15, -BY / 2 - 0.012, -0.2), (0.4, 0.012, 0.42)))
    # the instrument's end in copper
    flib.blanket_box(m, "end-foil", (0, 0, zi + 0.15), (BX, BY, 0.3), COPPER, faces="xXyYz", seed=37, panels=(2, 1))
    # the frame round two dark windows, standing out of the +Z face
    fc = V(0, 0.12, BZ / 2 + 0.06)
    m.add("window-frame", "body", FRAME, box(fc, (0.62, 0.34, 0.1), faces="xXyYz"))
    wm, sm = flib.flush_field(fc + V(0, 0, 0.05), (1, 0, 0), (0, 1, 0), 0.62, 0.34, 2, 1, margin=0.05, gap=0.06)
    m.add("windows", "mirror", "#0E1116", wm)
    m.add("window-frame", "body", FRAME, sm)
    m.add("sensor", "body", "#AEB3BA", frustum((-0.3, -0.22, BZ / 2 + 0.01), (-0.3, -0.22, BZ / 2 + 0.07), 0.07, 0.065, 16))
    m.add("radiator", "body", DARK, box((0.18, -0.24, BZ / 2 + 0.02), (0.36, 0.22, 0.02)))
    m.add("foot", "body", FRAME, box((-0.12, -0.3, BZ / 2 + 0.05), (0.1, 0.08, 0.08)))
    # the plate on +Y: copper, a little larger than the box, a dark patch of cells, corner fittings
    PX, PZ = 1.1, 1.4
    py = BY / 2 + 0.03
    m.add("plate-edge", "body", "#9C5F30", box((0, py, 0), (PX, 0.04, PZ), faces="xXzZy"))
    cm, lm, bm = flush_cells((0, py + 0.02, 0.15), (0, 0, 1), (1, 0, 0), 0.5, 0.36, (6, 4), 0.008, 0.02)
    m.add("solar-panel", "solar-panel", CELL, cm)
    m.add("plate-line", "body", LINE, merge([lm, bm]))
    for a0, a1, b0, b1 in ((-PX / 2, PX / 2, -PZ / 2, -0.1), (-PX / 2, PX / 2, 0.4, PZ / 2), (-PX / 2, -0.18, -0.1, 0.4), (0.18, PX / 2, -0.1, 0.4)):
        flib.blanket(m, "plate-foil", ((a0 + a1) / 2, py + 0.02, (b0 + b1) / 2), (0, 0, 1), (1, 0, 0), b1 - b0, a1 - a0, COPPER,
                     seed=int(a0 * 10 + b0 * 7) + 50, panels=(1, 1), crinkle=0.0, seams=False)
    m.add("fittings", "body", "#D9DBDE", merge([frustum((sx * 0.46, py + 0.026, sz * 0.6), (sx * 0.46, py + 0.1, sz * 0.6), 0.025, 0.02, 8)
                                                for sx in (-1, 1) for sz in (-1, 1)]))
    m.add("fittings", "body", "#D9DBDE", merge([box((x, py + 0.045, -0.4), (0.06, 0.04, 0.06)) for x in (-0.25, 0.0, 0.25)]))
    # the two wings, flat in the plate's plane, each held by a thin gold strut back to the box
    WX, WZ = 1.2, 1.3
    for s in (-1, 1):
        cx = s * (PX / 2 + 0.03 + WX / 2)
        flat_panel(m, "wing", (cx, py - 0.005, 0), WX, WZ, (10, 11), "#2E3138", DARK)
        m.add("hinge", "body", DARK, merge([box((s * (PX / 2 + 0.015), py - 0.005, z), (0.05, 0.04, 0.1)) for z in (-0.4, 0.4)]))
        m.add("strut", "body", GOLD, rod((cx + s * 0.3, py - 0.03, -0.45), (s * BX / 2, -BY / 2 + 0.05, -BZ / 2 + 0.1), 0.012, 6))
    # the sky end: the separation ring
    m.add("adapter", "body", "#9EA3AA", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.07), 0.2, 0.19, 24, caps=False))
    m.add("adapter", "body", "#9EA3AA", disc((0, 0, -BZ / 2 - 0.07), (0, 0, -1), 0.19, 24, r_in=0.14))
    fold = {"#AEB3BA": "#B8BCC1", "#9EA3AA": "#B8BCC1", "#9C5F30": FRAME, "#2E3138": DARK, "#D9DBDE": "#B8BCC1"}
    return palette(m, {(None, k): v for k, v in fold.items()})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
