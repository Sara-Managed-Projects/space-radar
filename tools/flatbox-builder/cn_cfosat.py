"""CFOSAT (2018), the China-France Oceanography Satellite (CNSA and CNES): built from CNES's illustration on its project page
(CNES/ill./Sattler, 2017, looked at only) and published figures.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: CNES: launched 29 Oct 2018 on a Long March 2C to a 520 km sun-synchronous orbit; 650 kg; two radars, SWIM (France; six
rotating beams) and SCAT (China; a rotating fan-beam scatterometer), 13.2 to 13.6 GHz. GCAT (McDowell, CC BY 4.0): CAST-2000 bus by
DFH, 1.4 m long, 1.2 m across, 10 m over the panels, 'Box + 2 Pan'.
READ OFF THE ILLUSTRATION: a silver box (white radiator paint with fine dots) under a payload deck wrapped in gold film on the Earth
face; SCAT's broad flat elliptical dish, gold-backed, on an arm off one side of the deck; SWIM's cluster of round horn feeds in a gold
drum beside it; a black star-tracker barrel and a mast on the deck; two long wings of panels, silver-backed with cell patches.
OURS: the box 1.2 x 1.2 x 1.4 m, the panels 1.35 x 1.0 m (for GCAT's 10 m), every small size."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear

FILE_ID = "cfosat"
BX, BY, BZ = 1.2, 1.2, 1.4


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, foil=FOIL_SILVER, faces="xXyYz", seed=441, top=FOIL_GOLD)
    for s in (-1, 1):
        radiator(m, V(0, s * (BY / 2 + 0.045), -0.2), (0, s, 0), (1, 0, 0), BX * 0.7, BZ * 0.5, nl=6)
    zt = BZ / 2 + 0.012
    # the payload deck in gold film
    dk = V(0.0, 0.0, zt + 0.16)
    m.add("deck-core", "body", DARK, box(dk, (0.98, 0.98, 0.28)))
    blanket_box(m, "deck-film", dk, (1.0, 1.0, 0.3), FOIL_GOLD, faces="xXyYZ", seed=443, cut=0.24, crinkle=0.018, panels=(2, 2))
    top = zt + 0.31 + 0.012
    # SCAT: the rotating flat elliptical dish on its arm, off the +Y side of the deck, tilted toward the Earth
    p0 = V(0.0, 0.5, top - 0.05)
    p1 = V(0.0, 0.95, top + 0.15)
    m.add("scat-arm", "body", GREY, rod(p0, p1, 0.035, 8))
    m.add("scat-drive", "body", DARK, frustum(p1, p1 + V(0, 0, 0.08), 0.08, 0.08, 14))
    cm_ = p1 + V(0, 0, 0.12)
    ax = flib.unit(V(0, 0.35, 1))
    m.add("scat-dish", "body", "#C9A24A", frustum(cm_, cm_ + ax * 0.04, 0.62, 0.6, 28))
    m.add("scat-face", "body", "#E2E5E8", disc(cm_ + ax * 0.044, ax, 0.56, 28))
    m.add("scat-feed", "body", GREY, rod(cm_ + ax * 0.044, cm_ + ax * 0.35, 0.02, 6))
    # SWIM: a gold drum with six round horn feeds around a central one
    sw = V(-0.2, -0.15, top)
    m.add("swim-drum", "body", "#C9A24A", frustum(sw, sw + V(0, 0, 0.16), 0.26, 0.26, 20))
    for k in range(7):
        a = k * math.pi / 3
        q = sw + V(0, 0, 0.16) + (V(0.15 * math.cos(a), 0.15 * math.sin(a), 0) if k < 6 else V(0, 0, 0))
        m.add("swim-horn", "body", "#D7DBDF", frustum(q, q + V(0, 0, 0.08), 0.035, 0.055, 10, caps=False))
        m.add("swim-horn-throat", "mirror", "#1A2230", disc(q + V(0, 0, 0.004), (0, 0, 1), 0.033, 10))
    # the star-tracker barrel and the mast
    st = V(0.32, -0.3, top)
    m.add("st-barrel", "body", "#1E2025", frustum(st, st + V(0, 0, 0.22), 0.07, 0.07, 14))
    m.add("st-hood", "body", "#2E3238", frustum(st + V(0, 0, 0.22), st + V(0, 0, 0.3), 0.075, 0.09, 14, caps=False))
    whip(m, V(0.35, 0.3, top), (0, 0, 1), 0.45, r=0.012)
    thrusters(m, [V(a * (BX / 2 - 0.1), b * (BY / 2 - 0.1), -BZ / 2 - 0.045) for a in (-1, 1) for b in (-1, 1)], (0, 0, -1), r=0.018)
    ring(m, -BZ / 2 - 0.05, 0.4, 0.1)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 3, 1.35, 1.0, (6, 5), yoke=0.3, sada_r=0.07, back_col="#C9CDD3", z=-0.2)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
