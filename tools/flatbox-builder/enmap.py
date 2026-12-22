"""EnMAP (DLR's Space Agency; OHB System, 2022): forge #174 (families).

PUBLISHED (DLR's EnMAP facts and figures, read 2026-12-22): about 980 kg; 3.0 x 2.0 x 1.7 m; 650 km sun-synchronous; launched 1 April
2022 on Falcon 9; a hyperspectral imager (VNIR and SWIR cameras), 30 m over a 30 km swath.
LOOKED AT ONLY (DLR's labelled render of the craft in orbit, and OHB's clean-room photograph of the flight model, both on DLR's pages;
in no file): a long box in gold blanket with stepped black radiator areas on its sides; ONE body-fixed solar generator over the whole
sky deck, overhanging its far end, with the sun presence sensor under its tip; the launch adapter ring on one end face, the magnetometer
beside it; the telescope assembly's dark boxes under the Earth deck; star sensors, S-band and GPS antennas at the near end.
OURS: the split of the published 3.0 x 2.0 x 1.7 m between body and generator, the sizes of the parts.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "enmap"
SX, SY, SZ = 2.6, 1.7, 1.5        # the body; with the generator the craft is 3.0 x 2.0 x 1.7 m (DLR)
PX0, PX1, PW, PT = -1.2, 1.8, 2.0, 0.05   # the generator: x from PX0 to PX1 (3.0 m), 2.0 m wide, 5 cm thick


def build():
    m = Model("enmap")
    flib.blanket_box(m, "body", (0, 0, 0), (SX, SY, SZ), flib.FOIL_GOLD, faces="xXyYZ", seed=9, crinkle=0.012, panels=(3, 2))
    zt = -SZ / 2
    m.add("sky-deck", "body", "#9AA1AB", grid((0, 0, zt), (0, 1, 0), (1, 0, 0), SY, SX))
    # the solar generator: one rigid plate on stand-offs over the sky deck, cells on its sky face (one plane, no layers)
    zp = zt - 0.08
    pc = V((PX0 + PX1) / 2, 0, zp - PT / 2)
    m.add("generator", "body", "#3A3F48", box(pc, (PX1 - PX0, PW, PT), faces="xXyYZ"))
    cells, strips = flib.flush_field(pc - V(0, 0, PT / 2), (0, 1, 0), (1, 0, 0), PW, PX1 - PX0, 12, 18, margin=0.04, gap=0.014)
    m.add("solar-cells", "solar-panel", "#1A2236", cells)
    m.add("cell-lines", "body", "#B89A5A", strips)
    m.add("generator-posts", "body", "#C9CED4", merge([box((x, y, zt - 0.04), (0.06, 0.06, 0.08)) for x in (-1.0, 0.0, 1.0) for y in (-0.7, 0.7)]))
    m.add("sun-sensor", "body", "#C9CED4", box((PX1 - 0.1, 0.6, zp + 0.06), (0.1, 0.12, 0.12)))
    # stepped black radiator areas standing 3 cm off the +-Y sides
    rads = []
    for s in (-1, 1):
        y = s * (SY / 2 + 0.04)
        for cx, cz, w, h in ((0.55, -0.35, 0.9, 0.45), (0.35, 0.15, 0.5, 0.55), (0.75, 0.5, 0.5, 0.3), (-0.75, 0.1, 0.5, 0.9)):
            rads.append(box((cx, y, cz), (w, 0.02, h)))
    m.add("radiators", "body", "#15171C", merge(rads))
    # the launch adapter ring on the -X end face: a ribbed ring and the dark plate inside it
    xa = -SX / 2 - 0.04
    m.add("adapter-plate", "body", "#2A2D33", disc((xa, 0, 0), (-1, 0, 0), 0.56, 20))
    m.add("adapter-ring", "body", "#3A3F48", frustum((xa + 0.02, 0, 0), (xa - 0.16, 0, 0), 0.66, 0.66, 24, caps=False))
    m.add("adapter-ring-inner", "body", "#2A2D33", frustum((xa - 0.16, 0, 0), (xa + 0.02, 0, 0), 0.58, 0.58, 24, caps=False))
    m.add("adapter-ring-face", "body", "#5A5F68", disc((xa - 0.16, 0, 0), (-1, 0, 0), 0.66, 24, r_in=0.58))
    m.add("magnetometer", "body", "#C9A24A", box((-SX / 2 - 0.1, -0.62, 0.15), (0.16, 0.3, 0.5)))
    # the telescope assembly's dark boxes under the Earth deck (+Z), towards the far end
    ze = SZ / 2 + 0.02
    m.add("telescope-assembly", "body", "#1E2025", merge([box((0.75, 0.0, ze + 0.14), (0.9, 0.8, 0.28)), box((0.75, 0.0, ze + 0.32), (0.6, 0.5, 0.08))]))
    m.add("telescope-aperture", "mirror", "#1A2230", disc((0.75, 0.0, ze + 0.37), (0, 0, 1), 0.18, 16))
    m.add("x-band", "body", "#C9CED4", frustum((-0.9, -0.5, ze), (-0.9, -0.5, ze + 0.18), 0.09, 0.05, 10))
    m.add("earth-antennas", "body", "#E8E6DE", merge([frustum((-1.0, 0.45, ze), (-1.0, 0.45, ze + 0.06), 0.06, 0.06, 8), box((-0.6, 0.6, ze + 0.02), (0.12, 0.12, 0.04))]))
    # star sensors and antennas on the strip of sky deck left uncovered at the near end
    flib.tracker_clear(m, (-1.26, -0.35, zt - 0.02), (-0.4, -0.3, -1), up=(1, 0, 0), r=0.04)
    flib.tracker_clear(m, (-1.26, 0.35, zt - 0.02), (-0.4, 0.3, -1), up=(1, 0, 0), r=0.04)
    m.add("sky-antennas", "body", "#E8E6DE", merge([frustum((-1.26, 0.0, zt), (-1.26, 0.0, zt - 0.08), 0.05, 0.05, 8)]))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
