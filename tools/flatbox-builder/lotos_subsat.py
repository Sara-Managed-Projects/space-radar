"""The two Lotos subsatellites (COSMOS 2566, 2022-163C, and COSMOS 2571, 2023-165C): small craft launched with the Lotos-S1 signals-
intelligence satellites COSMOS 2565 and 2570. ILLUSTRATIVE: no picture of either is public; this is a form-factor model of GCAT's numbers.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0, satcat.tsv of 2026-12-20): 'Lotos subsat 1' and '2', makers TsSKB-Progress / Arsenal (?),
about 10 kg, 0.3 m long, 0.2 m across, shape 'Box?' (McDowell's own doubt), bus unknown.
READ OFF PICTURES: none.
OURS (everything about the look): body-mounted cells, silver ends, a whip and a patch.
"""
import flib  # noqa: F401
from milcom_forms import *  # noqa: F401,F403

FILE_ID = "lotos-subsat"


def build():
    m = Model(FILE_ID)
    cell_box(m, (0.2, 0.2, 0.3), cells=(2, 3))
    raised_disc(m, "patch", "body", WHITE, (0.0, 0.0, 0.15), (0, 0, 1), 0.04)
    whip(m, (0.06, 0.06, 0.155), (0.2, 0.2, 1), 0.25)
    return finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
