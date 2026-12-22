"""Yunhai-3 01 and 02 (launched 2022 and 2024): Chinese satellites for 'observation of atmospheric, marine and space environment,
disaster prevention and mitigation, and scientific experiments' (Gunter's Space Page), on the SAST-3000 bus per GCAT. NO PICTURE OF
THE CRAFT WAS FOUND, so this is an ILLUSTRATIVE FORM: a SAST-3000 satellite of the published 1500 kg and 2.0 x 1.5 m, dressed in the
white and black films of the one SAST-3000 craft whose pictures were seen (Fengyun-3G, NSMC's photograph and render, LOOKED AT ONLY),
with two wings and the sensors its published role implies. It does NOT claim to be the craft's own shape.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0) S54235, S59343: maker SAST, bus SAST-3000, 1500 kg, 2.0 m long, 1.5 m across, 4.0 m span,
'Box + 2 Pan'; Gunter's Space Page 'Yunhai-3 01' (deployable solar arrays, 1500 kg with a query, CZ-6A from Taiyuan; the role
quoted above).
OURS (not published, a form): the box's 1.5 x 2.0 x 1.5 m in white and black blanket, the two wings of two 0.7 x 2.0 m panels (4.9 m
span as built with the drives, against the cited 4.0 m), an imager block, a sounder drum and a small data dish on the Earth face,
GNSS occultation patches fore and aft, every size and place (the shared form builder in cn_yunhai1.py).
"""
import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403
from cn_yunhai1 import sast_form, FOLDS

FILE_ID = "yunhai-3-form"


def build():
    m = Model(FILE_ID)
    sast_form(m, 1.5, 2.0, 1.5, FOIL_SILVER, FOIL_BLACK, 2, 0.7, 2.0, 0.05, "#1F2C5C", dish=True)
    return palette(m, FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
