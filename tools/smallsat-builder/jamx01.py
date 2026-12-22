"""JAMX01 ('Jing'an Dream Star', Jing'an Mengxiang; smallsat batch, 22 Dec 2026): a ~50 kg youth science-education microsatellite of the
Youngster Activity Center of Jing'an District, Shanghai, built with SAST's ASES, carrying an amateur FM digipeater, SSTV and image downlink,
navigation lights and 'Kaleidoscope' experiment modules, launched 25 Aug 2026 on a Long March 6C from Taiyuan with BY70-4 (NORAD 100470,
2026-195F; GCAT S100465), on the part library of tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of the craft was found that may be looked at: the IARU coordination page
has no picture, Wikipedia and Commons carry none, the Libre Space forum thread has pictures of BY70-4 only. So this is an honest form from
published numbers.
NAME (for the label): 'a cube-shaped student microsatellite with two solar wings'.
Sizes and facts: IARU satellite frequency coordination, JAMX01, https://iaru.amsat-uk.org/formal_detail.php?serialnum=1009 (read 22 Dec 2026):
about 350 x 350 x 350 mm, about 50 kg, telemetry, high-resolution cameras with digital image downlink, an FM digipeater (145.950 MHz up,
435.175 MHz down), SSTV, navigation lights, 'Kaleidoscope' modules. GCAT satcat100k.tsv (read 22 Dec 2026): 50 kg, length 0.3 m, diameter
0.3 m, span 1.0 m, 'Box + 2 pan', maker ASES/SAST, owner JINGQH. (GCAT numbers it S100465; CelesTrak gives 100470 as JAMX01, which GCAT calls
Muduo 1B: they disagree on which object is which; this model fits whatever the app shows as JAMX01.)
WHAT IS OURS (all of the shape): the 0.35 m cube in gold foil with body cells on +Y, the two single-panel wings 0.30 x 0.33 m off +/-X so the
span is GCAT's 1.0 m, the two cameras, the four navigation lights (small red and green domes at the Earth-face corners), the VHF and UHF whips,
the patches, every size and colour.
Metres, the app's axes: Earth face +Z, wings out of +/-X, cells +Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cn_kit as K  # noqa: E402

FILE = "jamx01"
KIND = "illustrative"
NAME = "a cube-shaped student microsatellite with two solar wings"

SIZE = (0.35, 0.35, 0.35)
RED = "#C0302C"
GREEN = "#3BA55A"


def build():
    m = Model("jamx01")
    sx, sy, sz = SIZE
    m.add("foil", "foil", K.GOLD, lib.box((0, 0, 0), SIZE, crinkle=0.004, seed=11, div=0.05, faces="xXy"))
    K.cells_on(m, SIZE, "Y", 0.05, 0.02)
    K.plain_faces(m, SIZE, "zZ", K.ALU)
    K.rails(m, SIZE, 0.014, proud=0.009)  # 9 mm: clear of the foil's 4 mm wrinkles
    zt = sz / 2
    K.camera(m, (0.05, 0.03, zt), (0, 0, 1), 0.05, 0.08)
    K.camera(m, (-0.07, 0.07, zt), (0, 0, 1), 0.025, 0.04, label="cam2")
    K.patch(m, (-0.07, -0.08, zt), (0, 0, 1), 0.05)
    for k, (a, b) in enumerate(((-1, -1), (1, 1), (-1, 1), (1, -1))):
        m.add("nav-light", "body", RED if k < 2 else GREEN, lib.dome((a * (sx / 2 - 0.03), b * (sy / 2 - 0.03), zt), 0.012, axis=(0, 0, 1), nlat=3, nlon=10))
    K.sep_ring(m, -zt, 0.09, h=0.02)
    K.patch(m, (0.11, 0.11, -zt), (0, 0, -1), 0.05)
    K.whip(m, (-sx / 2 + 0.03, -sy / 2 + 0.03, -zt), (-0.25, -0.25, -1), 0.5)    # VHF quarter-wave
    K.whip(m, (sx / 2 - 0.03, -sy / 2 + 0.03, -zt), (0.3, -0.3, -1), 0.17)       # UHF
    for s in (-1, 1):
        K.wing(m, s, sx / 2, 0.0, 0.0, 0.30, 0.33, (7, 6), yoke=0.025, thick=0.014, border=0.01, gap=0.004)
    return m
