"""Chang Guang's Jilin-1 Shipin (video) satellites 04 to 08 (JILIN-1 04 to 08 in today's catalogue): forge #174, redrawn 22 Dec 2026.

Metres, the app's axes for a satellite: the camera barrels to the Earth (+Z), the big fixed panel on +Y.

PUBLISHED (Chang Guang's own pages, read 2026-12-22): Shipin-04 to 06 launched 21 November 2017 on a CZ-6 from Taiyuan, Shipin-07
('Deqing-1') and 08 ('Linye-2') on 19 January 2018 on a CZ-11 from Jiuquan; 1 m colour, gaze video and push-broom imaging over
19 x 4.5 km from 535 km, up to 45 degrees off track (jl1.cn/EWeb product pages 222 and 386).
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition of Shipin-04 to 06 on its own page, the same picture it shows for Shipin-03;
not free, in no file): a body in gold foil behind one big fixed panel of dark blue cells in a brown frame across its broad face; two
camera barrels side by side at the foot, one larger, and a small white cone; a gold drum at the top.
LOOKED AT, NOT REPRODUCED: a China News Service photograph of a Jilin-1 video satellite in mechanical testing (CC BY 4.0), for the
gold foil at the corners and the brown-framed cell board; which video craft it shows is not stated, so no size is taken from it.
OURS (not published): every size. Drawn inside Shipin-03's published envelope (1085 x 553 x 1340 mm), as the operator draws the two
alike: the body, the barrels, the drum, the cell count are ours.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-shipin"


def build():
    m = Model("jilin1-shipin")
    jilin.video_kit(m, 1.085, 0.553, 1.34, seed=67)
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
