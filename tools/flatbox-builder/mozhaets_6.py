"""Mozhaets-6 (COSMOS 2595, 2025-206A): the Mozhaisky Military Space Academy's small training satellite. ILLUSTRATIVE: no picture of the
flight craft is public; this is a form-factor model of GCAT's numbers.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0, satcat.tsv of 2026-12-20): 'Mozhaets-6', maker NPO PM (Reshetnev), about 20 kg, 0.3 m long,
0.1 m across, bus 'Cubesat?' (McDowell's own doubt, so the CubeSat forms of registry/cubesats.yaml do not take it), shape 'Box?'.
READ OFF PICTURES: none.
OURS (everything about the look): a 0.1 x 0.1 x 0.3 m box with body-mounted cells and silver rails' ends, a tape antenna.
"""
import flib  # noqa: F401
from milcom_forms import *  # noqa: F401,F403

FILE_ID = "mozhaets-6"


def build():
    m = Model(FILE_ID)
    cell_box(m, (0.1, 0.1, 0.3), cells=(1, 3))
    m.add("rail-end", "body", SILVER, merge([box((sx * 0.045, sy * 0.045, sz * 0.155), (0.012, 0.012, 0.01)) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]))
    whip(m, (0.0, 0.03, 0.16), (0, 0.4, 1), 0.3, r=0.003)
    return finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
