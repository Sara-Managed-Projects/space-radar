"""Jilin-1 Kuanfu-01 (Chang Guang's 1 250 kg wide-swath imagers: JILIN-1 KUANFU 01, 01B, 01C): forge #174.

Metres, the app's axes for a satellite: the camera's foot on the Earth face (+Z), the four panels round the top deck (-Z), cells away
from the Earth.

PUBLISHED (Gunter's Space Page, read 2026-12-21): about 1 250 kg, a push-broom imager over a swath of more than 136 km, multispectral
better than 4 m; 01 launched 15 January 2020, 01B on 3 July 2021, 01C on 5 May 2022.
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition as Gunter's Space Page prints it; not free, in no file): a big wedge-shaped
body in gold foil, its two long sides leaning in toward the top; a white-blanketed band between the body and the top deck, cut back at
the corners; a square gold top deck with a raised copper ring in its middle; four square panels out from the deck's four corners in
an X, flat with the deck; small antennas at the foot.
OURS (not published): every size: the 1.6 x 1.3 m foot, the 1.7 m height, the 1.4 m deck, the 1.4 x 1.25 m panels.
"""
import math
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-kuanfu01"
CELL = "#2C3A8C"
WHITE = "#E6E8E6"


def build():
    m = Model("jilin1-kuanfu01")
    # the wedge: a gold box whose +/-Y sides lean in, as a prism from the foot (+Z) to the band
    flib.blanket_box(m, "body-foil", (0, 0, 0.35), (1.6, 1.3, 1.0), FOIL_GOLD, faces="xXZ", seed=43, panels=(2, 2), crinkle=0.02)
    for sy in (-1, 1):
        R = rot((1, 0, 0), sy * 12)
        m.add("lean-foil", "foil", FOIL_GOLD[1 if sy > 0 else 2], box((0, sy * 0.6, 0.35), (1.6, 0.04, 1.02), R, crinkle=0.012, seed=44 + sy))
    m.add("band", "body", WHITE, box((0, 0, -0.35), (1.3, 1.0, 0.4)))
    m.add("band-cuts", "body", DARK, merge([box((sx * 0.62, sy * 0.47, -0.35), (0.12, 0.12, 0.38)) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("deck", "foil", FOIL_GOLD[0], box((0, 0, -0.6), (1.4, 1.4, 0.1)))
    m.add("deck-ring", "foil", "#B07A3A", frustum((0, 0, -0.65), (0, 0, -0.72), 0.48, 0.45, 32, caps=False))
    m.add("deck-ring-floor", "body", "#8E6A30", disc((0, 0, -0.68), (0, 0, -1), 0.45, 32))
    m.add("foot-plate", "body", DARK, box((0, 0, 0.86), (1.2, 0.9, 0.02), faces="Z"))
    m.add("foot-legs", "body", DARK, merge([box((sx * 0.6, sy * 0.45, 0.88), (0.08, 0.08, 0.06)) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("antennas", "body", "#E4E6E3", merge([frustum((x, 0.5, 0.85), (x, 0.5, 0.95), 0.02, 0.012, 8) for x in (-0.55, 0.55)]))
    tracker(m, (0.5, -0.55, -0.66), (0.3, -0.3, -1), up=(1, 0, 0), r=0.04)
    # four square panels from the deck's corners in an X, flat with the deck, cells away from the Earth (-Z)
    for k in range(4):
        a = math.radians(45 + 90 * k)
        d = V(math.cos(a), math.sin(a), 0)
        u = d
        v = V(-d[1], d[0], 0)
        c = d * (0.99 + 0.08 + 0.7) + V(0, 0, -0.6)
        jilin.panel(m, c, v, u, 1.25, 1.4, (14, 16), CELL)
        m.add("panel-arm", "body", "#C9CED4", rod(d * 0.95 + V(0, 0, -0.6), d * (0.99 + 0.08) + V(0, 0, -0.6), 0.02, 6))
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
