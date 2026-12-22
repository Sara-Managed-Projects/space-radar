"""Jilin-1 Shipin-03 (Chang Guang's 165 kg video satellite, JILIN-1 03): forge #174.

Metres, the app's axes for a satellite: the camera's barrel to the Earth (+Z), the big cell face on +Y with a narrow wing hinged out
of each side.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 165 kg, a fixed solar array and batteries, visible-light video of the Earth;
launched 9 January 2017 on a Kuaizhou-1A from Jiuquan.
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition as Gunter's Space Page prints it; not free, in no file): a white box; one
broad face covered by an olive board of dark rounded cells; two narrow panels of the same cells hinged out of its sides, in its plane;
a white ribbed camera barrel at one end with a comb of dark radiator fins beside it; a red dish and a gold strip at the other end;
small antennas.
OURS (not published): every size: the 0.8 x 0.6 x 1.0 m box, the 0.32 x 0.9 m side panels, the barrel's 0.2 m radius.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-shipin03"
WHITE = "#E6E8E6"
OLIVE = "#8C8758"
CELL = "#2A1E24"


def build():
    m = Model("jilin1-shipin03")
    m.add("body", "body", WHITE, box((0, 0, 0), (0.8, 0.6, 1.0)))
    m.add("rails", "body", "#C9CED4", merge([box((sx * 0.405, sy * 0.305, 0), (0.02, 0.02, 0.98)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the broad face of cells on +Y, and a narrow panel hinged out each side in its plane
    jilin.panel(m, (0, 0.315, 0), (1, 0, 0), (0, 0, -1), 0.78, 0.98, (6, 10), CELL, frame_col=OLIVE, back_col=WHITE, line_col="#A8A070")
    for s in (-1, 1):
        jilin.panel(m, (s * (0.4 + 0.2), 0.315, 0.0), (1, 0, 0), (0, 0, -1), 0.34, 0.9, (2, 9), CELL, frame_col=OLIVE, back_col="#3A3F48", line_col="#A8A070")
        m.add("hinges", "body", "#C9CED4", merge([box((s * 0.41, 0.33, z), (0.04, 0.03, 0.06)) for z in (-0.25, 0.25)]))
    # the camera at the Earth end (+Z), the fins beside it
    m.add("barrel", "body", "#DCDDD8", frustum((-0.12, -0.05, 0.5), (-0.12, -0.05, 0.75), 0.2, 0.2, 18, caps=False))
    m.add("barrel-ribs", "body", "#C2C4BE", merge([frustum((-0.12, -0.05, z), (-0.12, -0.05, z + 0.02), 0.205, 0.205, 18, caps=False) for z in (0.56, 0.62, 0.68)]))
    m.add("aperture", "mirror", "#1A2230", disc((-0.12, -0.05, 0.745), (0, 0, 1), 0.17, 18))
    m.add("fins", "body", "#2A2D33", merge([box((0.22 + 0.025 * i, -0.15, 0.58), (0.008, 0.18, 0.16)) for i in range(6)]))
    # the far end (-Z): the red dish, the gold strip, antennas
    m.add("dish", "body", "#C83A32", sphere((0.1, 0.05, -0.5), 0.22, 5, 16, top=True, axis=(0, 0, -1), squash=0.45))
    m.add("dish-struts", "body", "#C9CED4", merge([rod((0.1, 0.05, -0.6), (0.1 + 0.12 * c, 0.05 + 0.12 * s2, -0.5), 0.006, 4) for c, s2 in ((1, 0), (-0.5, 0.86), (-0.5, -0.86))]))
    m.add("gold-strip", "foil", "#D9B45A", box((0, 0.29, -0.49), (0.6, 0.03, 0.04)))
    m.add("antennas", "body", "#1C1E22", merge([frustum((x, y, -0.5), (x, y, -0.62), 0.015, 0.008, 6) for x, y in ((-0.35, 0.25), (0.35, -0.25))]))
    tracker(m, (-0.3, -0.31, -0.3), (-0.3, -1, -0.3), up=(0, 0, 1), r=0.03)
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
