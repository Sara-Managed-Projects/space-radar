"""Jilin-1 Shipin-03 (Chang Guang's video satellite, JILIN-1 03): forge #174, redrawn 22 Dec 2026.

Metres, the app's axes for a satellite: the camera barrels to the Earth (+Z), the big fixed panel on +Y.

PUBLISHED (Chang Guang's own page, read 2026-12-22): visible-light video of the Earth at 0.92 m ground pixel from 535.35 km over an
11 x 4.5 km picture, gaze video; an integrated satellite inheriting Shipin-01 and 02, with an air-breathing propulsion system added
for orbit keeping; the launch envelope 1085 x 553 x 1340 mm; long-term power at most 55 W (jl1.cn/EWeb product page 156).
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition on that page, the same picture it shows for Shipin-04 to 06; not free, in
no file): a body in gold foil behind one big fixed panel of dark blue cells in a brown frame across its broad face; two camera
barrels side by side at the foot, one larger, and a small white cone; a gold drum at the top.
THE ENVELOPE IS PUBLISHED; everything inside it is OURS: the body, the barrels' 0.2 and 0.16 m radii, the drum, the cell count.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-shipin03"


def build():
    m = Model("jilin1-shipin03")
    jilin.video_kit(m, 1.085, 0.553, 1.34, seed=61)
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
