"""USA 81 (1992-023A): a US signals-intelligence subsatellite of the P-11 series, released in 1992. ILLUSTRATIVE: no picture of this
craft is public; this is a form-factor model of GCAT's numbers.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0, satcat.tsv of 2026-12-20): 'P-11 No. 5105', makers LMSC / Motorola, 1450 kg (?), 0.5 m (?)
long, 1.0 m (?) across, span 10.0 m (?), shape 'Cyl + Ant'. Earlier P-11 subsatellites (1960s-70s, declassified) were small drums
clad in cells with long antenna booms.
READ OFF PICTURES: none of this craft.
OURS (everything about the look): the cell-clad drum, its ends, four booms spanning GCAT's 10 m, their tip masses.
"""
import flib  # noqa: F401
from milcom_forms import *  # noqa: F401,F403

FILE_ID = "usa-p11"
L, D, SPAN = 0.5, 1.0, 10.0


def build():
    m = Model(FILE_ID)
    drum(m, L, D, seg=16)
    booms = []
    tips = []
    for k in range(4):
        t = math.pi / 4 + k * math.pi / 2
        d = V(math.cos(t), math.sin(t), 0)
        a = d * (D / 2)
        b = d * (SPAN / 2)
        booms.append(rod(a, b, 0.012, 6))
        tips.append(box(b, (0.06, 0.06, 0.06)))
    m.add("boom", "body", SILVER, merge(booms))
    m.add("boom-tip", "body", DARK, merge(tips))
    m.add("antenna", "body", WHITE, frustum((0, 0, L / 2), (0, 0, L / 2 + 0.12), 0.08, 0.08, 12))
    return finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
