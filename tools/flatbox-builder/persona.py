"""Persona (14F137, TsSKB-Progress): Russia's electro-optical reconnaissance satellites COSMOS 2486 (2013) and COSMOS 2506 (2015) on
the map. ILLUSTRATIVE: no photograph or maker's render of a Persona has been published; this is a form-factor model of GCAT's sizes
and of the published account of its lineage, and the card says so.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0, satcat.tsv of 2026-12-20): 'Persona No. 2L' and 'No. 3L', bus 'Persona-1', maker TsSKB-
Progress, 7000 kg, 6.3 m long, 2.7 m across, span 6.3 m, shape 'Cyl + 2 Pan'. The Space Review (B. Hendrickx, 'Persona', article
4006) and Spaceflight101: a bus evolved from Yantar-4KS1M's, carrying a large optical telescope (the 'Tsentr' system by LOMO) looking
out of one end of the drum, and two deployed solar arrays.
READ OFF PICTURES: none of Persona.
OURS (everything about the look): the gold-blanketed drum with its silver frames, the telescope's sunshade and door ring at +Z,
the instrument and service bays' boxes, the two wings (1.8 m out from the drum each, so the craft spans GCAT's 6.3 m), the dish,
the engine and thruster pods at -Z.
"""
import flib  # noqa: F401
from milcom_forms import *  # noqa: F401,F403

FILE_ID = "persona"
L, D, SPAN = 6.3, 2.7, 6.3


def build():
    m = Model(FILE_ID)
    r = D / 2
    z0, z1 = -L / 2, L / 2
    seg = 32
    # the drum in three blanketed sections between silver frames (each a face of the side itself, no layer on a layer)
    zt = z1 - 0.7   # the drum's top; the sunshade takes the last 0.7 m of GCAT's 6.3
    cuts = [z0, z0 + 0.15, z0 + 2.0, z0 + 2.15, zt - 1.6, zt - 1.45, zt - 0.15, zt]
    for k in range(len(cuts) - 1):
        a, b = cuts[k], cuts[k + 1]
        frame = k % 2 == 0
        m.add("frame" if frame else "blanket", "body", SILVER if frame else GOLD, frustum((0, 0, a), (0, 0, b), r, r, seg, caps=False))
    m.add("aft-deck", "body", SILVER_D, disc((0, 0, z0), (0, 0, -1), r, seg))
    # the telescope end: the drum tapers into the sunshade, a dark aperture behind a raised door ring
    m.add("sunshade", "body", GOLD, frustum((0, 0, zt), (0, 0, z1 - 0.1), r, r * 0.82, seg, caps=False))
    m.add("door-ring", "body", SILVER, frustum((0, 0, z1 - 0.1), (0, 0, z1), r * 0.82, r * 0.82, seg, caps=False))
    m.add("door-ring", "body", SILVER, lathe((0, 0, z1), (0, 0, 1), [(0.0, r * 0.82), (0.0, r * 0.7), (-0.25, r * 0.7)], seg))
    m.add("aperture", "mirror", "#141A24", disc((0, 0, z1 - 0.25), (0, 0, 1), r * 0.7, seg))
    # service bay boxes on the drum's sides (standing out of it, their inner faces left out)
    for t in (math.pi / 2, -math.pi / 2):
        n = V(math.cos(t), math.sin(t), 0)
        m.add("bay", "body", SILVER_D, box(n * (r + 0.12), (0.9 if abs(n[0]) < 0.5 else 0.24, 0.24, 1.2), faces="xXyYzZ"))
    # two wings out of +-X at the drum's middle
    for s in (-1, 1):
        wing(m, s, r, SPAN / 2, 1.6, cells=(4, 4), z=-0.4)
    # the dish on a short boom at -Y, the engine and four thruster pods at -Z
    m.add("dish-boom", "body", SILVER, rod((0, -r, z0 + 1.0), (0, -r - 0.5, z0 + 1.0), 0.03, 8))
    m.add("dish", "body", WHITE, frustum((0, -r - 0.5, z0 + 1.0), (0, -r - 0.75, z0 + 1.0), 0.06, 0.45, 20, caps=False))
    m.add("nozzle", "body", DARK, frustum((0, 0, z0), (0, 0, z0 - 0.35), 0.1, 0.25, 16, caps=False))
    m.add("pod", "body", SILVER_D, merge([box((math.cos(t) * (r - 0.25), math.sin(t) * (r - 0.25), z0 - 0.1), (0.2, 0.2, 0.2), faces="xXyYz")
                                          for t in (math.pi / 4, 3 * math.pi / 4, 5 * math.pi / 4, 7 * math.pi / 4)]))
    return finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
