"""The eight unidentified Russian craft of 2026-023 (COSMOS 2601 to 2608, launched with COSMOS 2600). ILLUSTRATIVE: nothing about them
is published but GCAT's numbers, and those are marked uncertain; this is a form-factor model of them.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0, satcat.tsv of 2026-12-20): 'RU UNK A1' to 'A8', maker unknown, about 500 kg (?), 3.0 m (?)
long, 1.3 m across, span 3.0 m (?), shape 'Cyl + 2 Pan?' (McDowell's own doubt).
READ OFF PICTURES: none.
OURS (everything about the look): the cell-clad drum, its silver ends, the two wings' size (each 0.75 m by 0.9 m, so the craft spans
GCAT's 3.0 m), the antenna, the nozzle.
"""
import flib  # noqa: F401
from milcom_forms import *  # noqa: F401,F403

FILE_ID = "ru-unk-a"
L, D, SPAN = 3.0, 1.3, 3.0


def build():
    m = Model(FILE_ID)
    drum(m, L, D)
    for s in (-1, 1):
        wing(m, s, D / 2, SPAN / 2 + 0.0, 0.9, cells=(3, 4))
    raised_disc(m, "patch", "body", WHITE, (0.3, 0.0, L / 2), (0, 0, 1), 0.12)
    m.add("dish", "body", WHITE, frustum((-0.3, 0.2, L / 2), (-0.3, 0.2, L / 2 + 0.15), 0.05, 0.22, 16, caps=False))
    m.add("nozzle", "body", DARK, frustum((0, 0, -L / 2), (0, 0, -L / 2 - 0.15), 0.04, 0.09, 12, caps=False))
    return finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
