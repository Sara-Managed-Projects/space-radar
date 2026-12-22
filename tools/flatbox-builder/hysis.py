"""HySIS (ISRO, 2018), on ISRO's IMS-2 bus: forge #174 (families).

PUBLISHED (ISRO's HySIS page, read 2026-12-22): about 380 kg; the IMS-2 bus; a hyperspectral imager (VNIR and SWIR); launched
29 November 2018 on PSLV-C43. No size is published.
LOOKED AT ONLY (ISRO's PSLV-C43 gallery photographs of HySIS in the clean room and under test; in no file): SARAL's box in gold and
copper blanket with two stowed panels on opposite sides; on the Earth deck, under blanket, the imager's two camera blocks, white
sensor cubes, a tan patch antenna; a white stub antenna on one side.
OURS (no size published): every size, scaled by eye from the photographs (the same bus as saral.glb); the deployed wings are estimated.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "hysis"
BX, BY, BZ = 1.0, 1.1, 1.0      # the body; +Z to the Earth
COPPER = ("#B07A3A", "#C9A24A", "#A86E34")


def build():
    m = Model("hysis")
    flib.blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), COPPER, faces="xXyYzZ", seed=23, crinkle=0.016, panels=(2, 2))
    m.add("radiators", "body", "#D9DCE0", merge([box((0.0, s * (BY / 2 + 0.035), -0.15), (0.45, 0.02, 0.4)) for s in (-1, 1)]))
    # the imager's two camera blocks on the Earth deck (+Z), blanketed, dark apertures facing the Earth
    z0 = BZ / 2 + 0.02
    for k, (x, y, sx, sy, h) in enumerate(((-0.15, -0.2, 0.42, 0.38, 0.32), (0.22, 0.2, 0.36, 0.34, 0.26))):
        flib.blanket_box(m, "imager", (x, y, z0 + h / 2), (sx, sy, h), flib.FOIL_GOLD, faces="xXyYZ", seed=40 + 7 * k, crinkle=0.012, panels=(1, 1))
        m.add("imager-aperture", "mirror", "#1A2230", disc((x, y, z0 + h + 0.035), (0, 0, 1), min(sx, sy) * 0.3, 14))
        m.add("imager-hood", "body", "#2A2D33", frustum((x, y, z0 + h + 0.015), (x, y, z0 + h + 0.06), min(sx, sy) * 0.34, min(sx, sy) * 0.34, 14, caps=False))
    m.add("sensor-cubes", "body", "#ECEDEF", merge([box((x, y, z0 + 0.08), (0.12, 0.12, 0.14)) for x, y in ((0.3, -0.35), (0.38, -0.15), (-0.35, 0.35))]))
    m.add("patch-antenna", "body", "#A88B5A", box((BX / 2 + 0.06, 0.25, 0.25), (0.02, 0.22, 0.22)))
    m.add("patch-arm", "body", "#5A5F68", rod((BX / 2 + 0.015, 0.25, 0.25), (BX / 2 + 0.05, 0.25, 0.25), 0.015, 5))
    m.add("stub-antenna", "body", "#E6E8EA", rod((0.2, -BY / 2 - 0.02, 0.25), (0.2, -BY / 2 - 0.3, 0.25), 0.025, 6))
    flib.tracker_clear(m, (0.25, 0.3, -BZ / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.035)
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.08), 0.33, 0.33, 20, caps=False))
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.02), 2, 1.0, 1.0, (6, 6), yoke=0.25, gap=0.05, cell_col="#1C2236", frame_col="#2A2D33",
                        back_col="#3A3F48", line_col="#4A5270", z=0.0, flush=True)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
