"""USA 119 (1996-029A), the US craft GCAT calls SLDCOM 4, launched with a NOSS pair. ILLUSTRATIVE: no picture of it is public; this is a
form-factor model of GCAT's numbers.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0, satcat.tsv of 2026-12-20): 'SLDCOM 4', maker Lockheed Martin Astronautics (Denver)?, bus
'NOSS B', about 3000 kg, 3.0 m (?) long, 4.0 m (?) across, span 4.0 m (?), shape 'Cyl'.
READ OFF PICTURES: none.
OURS (everything about the look): a cell-clad drum at GCAT's sizes, the silver ends, an antenna mast and a dish on the Earth end.
"""
import flib  # noqa: F401
from milcom_forms import *  # noqa: F401,F403

FILE_ID = "usa-sldcom"
L, D = 3.0, 4.0


def build():
    m = Model(FILE_ID)
    drum(m, L, D, seg=32)
    m.add("mast", "body", SILVER, frustum((0, 0, L / 2), (0, 0, L / 2 + 0.6), 0.08, 0.08, 12))
    m.add("dish", "body", WHITE, frustum((0, 0, L / 2 + 0.6), (0, 0, L / 2 + 0.9), 0.1, 0.7, 24, caps=False))
    m.add("sep-ring", "body", SILVER, frustum((0, 0, -L / 2), (0, 0, -L / 2 - 0.12), 0.9, 0.9, 32, caps=False))
    return finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
