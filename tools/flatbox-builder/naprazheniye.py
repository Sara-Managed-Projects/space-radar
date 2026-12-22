"""Naprazheniye (COSMOS 2523, 2017-037E): the small craft released in orbit from COSMOS 2521, itself released from COSMOS 2519 (the
TsNIIKhM inspector chain of 2017). ILLUSTRATIVE: no picture of it is public; this is a form-factor model of GCAT's numbers.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0, satcat.tsv of 2026-12-20): 'Naprazheniye No. 1?' (McDowell's own doubt), maker TsNIIKhM?,
47 kg, 0.4 m long, 0.2 m across, shape 'Box'. The Space Review (B. Hendrickx) on the 2017 Kosmos 2519/2521/2523 chain: the third object
was released by the second and its role was not stated.
READ OFF PICTURES: none.
OURS (everything about the look): body-mounted cells on the four long faces, the silver ends, a whip, a patch and a small nozzle.
"""
import flib  # noqa: F401
from milcom_forms import *  # noqa: F401,F403

FILE_ID = "naprazheniye"


def build():
    m = Model(FILE_ID)
    cell_box(m, (0.2, 0.2, 0.4), cells=(2, 4))
    raised_disc(m, "patch", "body", WHITE, (0.0, 0.0, 0.2), (0, 0, 1), 0.05)
    raised_disc(m, "lens", "mirror", "#1A2230", (0.06, 0.06, 0.2), (0, 0, 1), 0.015)
    whip(m, (0.07, -0.07, 0.205), (0.3, -0.3, 1), 0.35)
    m.add("nozzle", "body", DARK, frustum((0, 0, -0.2), (0, 0, -0.24), 0.012, 0.025, 10, caps=False))
    return finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
