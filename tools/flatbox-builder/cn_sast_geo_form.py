"""ILLUSTRATIVE: a SAST geostationary satellite of the 4,000 to 6,000 kg class (the SAST-5000 size), for the SAST and SISE craft that no
picture shows: TJS-3, TJS-7, TJS-10, TJS-14, TJS-15, TJS-16, TJS-17, TJS-19, TJS-22, TJS-24, TJS-26A, Shijian-21, Shijian-29A, Shijian-31.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. It is a form of the published maker, mass and size: nothing published shows any of these craft, and their payloads
are not published, so none is drawn.
PUBLISHED: McDowell's GCAT (CC BY 4.0) for each: maker SAST or SISE (SAST's Shanghai Institute of Satellite Engineering; TJS-3 'CAST'),
3,000 to 6,000 kg, 5.0 m long, 2.5 m across (4.0 m for TJS-22 and SJ-31), 20 to 30 m over the wings (25 m for SJ-29A), 'Box + 2 Pan';
Gunter's Space Page: TJS-3 'Configuration: SAST-5000', TJS-7 'SAST-5000 ?' and SAST as maker, the others SAST or no maker named, masses
'3000 kg ?' to '6000 kg ?'.
LOOKED AT ONLY, for the bus family's general look: SAST's render of TJS-5 (Gunter's Space Page tjs-2) and NSMC's render of Fengyun-4 (the
SAST-5000 bus): a tall box in gold blanket, radiators, two wings of three panels.
OURS: everything else -- the box's 2.4 x 2.3 x 3.4 m inside GCAT's 5.0 m, the deck's small dishes, omnis and tower, the panels' 2.2 m width
(the length from 30 m), the radiator tiling.
"""
import cn_geokit as k
from cn_geokit import palette, FOLDS

FILE_ID = "sast-geo-form"


def build():
    m = k.Model(FILE_ID)
    k.geo_form(m, 2.4, 2.3, 3.4, 30.0, 3, 2.2, (7, 10), yoke=0.9, seed=111)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
