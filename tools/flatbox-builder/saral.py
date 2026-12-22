"""SARAL (ISRO and CNES, 2013), on ISRO's IMS-2 bus: forge #174 (families).

PUBLISHED (ISRO's SARAL page, read 2026-12-22): 407 kg at lift-off; the IMS-2 bus; 906 W; 781 km sun-synchronous; CNES's AltiKa
Ka-band altimeter and ARGOS; launched 25 February 2013 on PSLV-C20. No size is published.
LOOKED AT ONLY (ISRO's PSLV-C20 gallery photographs of SARAL in the clean room and on the launcher; in no file): a box in gold blanket
with silver radiator windows; AltiKa's round reflector, about as wide as the body, on a blanketed support on the Earth deck, tilted;
two stowed solar panels on opposite sides; two round sensor heads at the base, a white stub antenna.
OURS (no size published): every size, scaled by eye from the photographs; the deployed wings (two panels each) are estimated.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "saral"
BX, BY, BZ = 1.0, 1.1, 1.0      # the body; +Z to the Earth


def build():
    m = Model("saral")
    flib.blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), flib.FOIL_GOLD, faces="xXyYzZ", seed=13, crinkle=0.014, panels=(2, 2))
    # silver radiator windows standing off the +-Y faces
    m.add("radiators", "body", "#D9DCE0", merge([box((0.0, s * (BY / 2 + 0.035), -0.1), (0.55, 0.02, 0.45)) for s in (-1, 1)]))
    # AltiKa: the reflector on a blanketed support on the Earth deck, tilted, its feed below it
    flib.blanket_box(m, "altika-support", (0.0, -0.1, BZ / 2 + 0.03 + 0.18), (0.55, 0.5, 0.36), flib.FOIL_GOLD, faces="xXyYZ", seed=29, crinkle=0.012, panels=(1, 1))
    axis = unit(V(0, 0.6, 1.0))
    flib.gimbal_dish(m, "altika", V(0.0, 0.05, BZ / 2 + 0.42), axis, 0.5, 0.1, arm=0.12, dish_col="#C9CED6", back_col="#C9A24A", arm_col="#2A2D33", seg=20)
    # sensor heads at the sky end, a stub antenna
    m.add("sensor-heads", "body", "#2A2D33", merge([frustum((s * 0.35, BY / 2 + 0.02, -BZ / 2 + 0.12), (s * 0.35, BY / 2 + 0.12, -BZ / 2 + 0.12), 0.07, 0.06, 12, caps=False) for s in (-1, 1)]))
    m.add("sensor-lenses", "mirror", "#1A2230", merge([disc((s * 0.35, BY / 2 + 0.12, -BZ / 2 + 0.12), (0, 1, 0), 0.05, 12) for s in (-1, 1)]))
    m.add("stub-antenna", "body", "#E6E8EA", rod((-BX / 2 - 0.02, -0.35, 0.3), (-BX / 2 - 0.22, -0.35, 0.3), 0.025, 6))
    flib.tracker_clear(m, (0.25, 0.3, -BZ / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.035)
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.08), 0.33, 0.33, 20, caps=False))
    # two wings of two panels along +-X
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.02), 2, 1.0, 1.0, (6, 6), yoke=0.25, gap=0.05, cell_col="#1C2236", frame_col="#2A2D33",
                        back_col="#3A3F48", line_col="#4A5270", z=0.0, flush=True)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
