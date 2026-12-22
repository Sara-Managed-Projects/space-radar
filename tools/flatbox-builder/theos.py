"""THEOS (GISTDA; EADS Astrium, 2008), Thailand's first Earth-observation satellite: an ILLUSTRATIVE FORM (forge #174, families).
No picture of it from a source this project may use is public, so the route says made 'form' and generic, and the card says so.

PUBLISHED (Wikipedia, THEOS (satellite), CC BY-SA 4.0, read 2026-12-22): EADS Astrium; 715 kg; 2.1 m x 2.1 m x 2.4 m; 840 W from a
panel that folds; launched 1 October 2008 on Dnepr.
OURS (no picture): the box in gold blanket at the published size, one wing of two panels off one side, the telescope's barrel on the
Earth face, every part's size and place.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "theos"
SX, SY, SZ = 2.1, 2.1, 2.4


def build():
    m = Model("theos")
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), flib.FOIL_GOLD, seed=33, panels=(2, 3), crinkle=0.02)
    z0 = SZ / 2 + 0.03
    m.add("barrel", "body", "#2B2E34", frustum((0, 0, z0), (0, 0, z0 + 0.5), 0.42, 0.42, 20, caps=False))
    m.add("barrel-lip", "body", "#C9CED4", frustum((0, 0, z0 + 0.5), (0, 0, z0 + 0.56), 0.42, 0.47, 20, caps=False))
    m.add("barrel-lip", "body", "#C9CED4", disc((0, 0, z0 + 0.56), (0, 0, 1), 0.47, 20, r_in=0.38))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, z0 + 0.35), (0, 0, 1), 0.38, 20))
    m.add("barrel-inner", "body", "#14171C", frustum((0, 0, z0 + 0.35), (0, 0, z0 + 0.56), 0.38, 0.38, 20, caps=False))
    m.add("radiators", "body", "#E2E4E6", merge([box((s * (SX / 2 + 0.04), 0.3 * s, -0.2), (0.03, 0.6, 0.8), faces="xXyYzZ") for s in (-1, 1)]))
    flib.array_wing(m, 1, SX / 2, 2, 1.5, 1.6, (6, 6), yoke=0.5, gap=0.05, cell_col="#22305A", frame_col="#C9CED4", back_col="#3A3F48",
                    line_col="#6A7690", sada_col="#2A2D33", z=-0.4, thick=0.03, sada_r=0.08, flush=True)
    flib.tracker_clear(m, (-0.5, 0.5, -SZ / 2 - 0.05), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.045)
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
