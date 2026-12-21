"""Qianfan (Thousand Sails, the G60 constellation of Shanghai Spacesail), the flat-panel satellite of 2024 onward: every QIANFAN-n and
QIANFAN n OBJECT x in the catalogue (internal #58).

Metres, the app's axes (the route says `axes: 'app'`): +Z the Earth face, the plate's long side along X, the one solar wing off the +X
end, its long axis along X, standing, its cells to +Y (it turns about that axis to follow the Sun).

WHAT IS PUBLISHED, and it is little: no size, no photograph of a satellite.
  - the maker's animation as China Central Television showed it ('平板主结构', the flat-plate main structure; '动画演示', an animated
    demonstration), two frames of which the brightness study of Mallama and others reprints as its Figure 5 (arXiv:2409.20432, 2024):
    a long white plate, units on its face wrapped in gold film (a long cylinder lying along one edge, an upright drum, a square plate,
    small studs), two dish antennas on gimbals and a black unit at one short end, ONE wing of several dark panels hinged at the other;
  - the same study's words: a single solar panel that only turns about a horizontal axis; the base with its communication antennas
    Earth-facing, as on a Starlink;
  - press (China in Space, 2026): about 300 kg, a 'flat pack' design with a single solar array, eighteen to a Long March 6A in two
    parallel stacks inside its 4.2 m fairing; built by the Innovation Academy for Microsatellites of the Chinese Academy of Sciences
    (SECM) and by Genesat; 'eighteen flat panel satellites' a launch (Wikipedia).
OURS, NOT PUBLISHED: every metre (the plate 2.9 x 1.2 x 0.1 m, chosen so two stacks fit side by side inside a 3.8 m usable diameter;
the four wing panels 1.15 x 2.8 m, the size of the plate they fold onto), every unit's size and place, the dishes' 0.45 m, the zenith
face's ribs, the star trackers, the thruster.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "qianfan"
PL, PW, PT = 2.9, 1.2, 0.1     # the plate, ours
WHITE = "#E3E4E1"     # the plate (the animation's white)
GOLD = "#C9A24A"      # the units' film (foil role)
BLACK = "#1C1E22"
GREY = "#8F97A3"
CELL = "#1F2A44"
DARK = "#3B4047"      # the wing's frames and back, the plate's rim
SILVER = "#C9CED6"    # the dishes (mirror role)


def build():
    m = Model("qianfan")
    zt = PT / 2
    # --- the plate: white, a dark rim, ribs on its sky face
    m.add("plate", "body", WHITE, box((0, 0, 0), (PL, PW, PT), faces="zZ"))
    m.add("plate-rim", "body", DARK, box((0, 0, 0), (PL, PW, PT), faces="xXyY"))
    isogrid(m, "sky-rib", (0, 0, -zt), (0, 1, 0), (1, 0, 0), PW * 0.94, PL * 0.96, 3, 8, rib=0.02, height=0.025, colour=GREY, diag=False)
    # --- the Earth face's units, wrapped in gold film (the animation's), and small studs
    m.add("tank", "foil", GOLD, lathe((-0.2, -PW / 2 + 0.16, zt + 0.13), (1, 0, 0),
                                       [(0, 0.0), (0.04, 0.08), (0.1, 0.12), (0.62, 0.12), (0.68, 0.08), (0.72, 0.0)], 14))
    m.add("tank-saddle", "body", GREY, merge([box((x, -PW / 2 + 0.16, zt + 0.03), (0.05, 0.2, 0.06)) for x in (-0.05, 0.35)]))
    m.add("drum", "foil", GOLD, frustum((-0.75, -0.25, zt), (-0.75, -0.25, zt + 0.32), 0.15, 0.15, 14))
    m.add("drum-top", "body", GREY, disc((-0.75, -0.25, zt + 0.321), (0, 0, 1), 0.12, 12))
    m.add("radiator-plate", "foil", GOLD, box((0.45, 0.15, zt + 0.015), (0.5, 0.42, 0.03)))
    m.add("radiator-line", "body", DARK, merge([box((0.45 + dx, 0.15, zt + 0.032), (0.012, 0.38, 0.004), faces="Z") for dx in (-0.15, -0.05, 0.05, 0.15)]))
    for x, y in ((-0.4, 0.35), (0.0, 0.42), (0.95, -0.35), (1.15, 0.3), (-1.05, 0.4), (0.6, -0.42), (-0.25, 0.1)):
        m.add("stud", "foil", GOLD, frustum((x, y, zt), (x, y, zt + 0.09), 0.04, 0.035, 8))
        m.add("stud-cap", "body", GREY, disc((x, y, zt + 0.091), (0, 0, 1), 0.03, 8))
    m.add("box-unit", "body", WHITE, merge([box((x, y, zt + 0.06), (0.22, 0.16, 0.12)) for x, y in ((0.95, 0.35), (-0.35, -0.2), (0.15, -0.3))]))
    # --- the -X end: two gimballed dishes and a black unit (the animation's)
    gimbal_dish(m, "dish", (-PL / 2 + 0.25, 0.3, zt), (-0.3, 0.2, 1), 0.23, 0.08, arm=0.18, dish_col=SILVER, back_col=WHITE, arm_col=BLACK, mirror=True)
    gimbal_dish(m, "dish", (-PL / 2 + 0.3, -0.25, zt), (-0.4, -0.3, 1), 0.2, 0.07, arm=0.24, dish_col=SILVER, back_col=WHITE, arm_col=BLACK, mirror=True)
    m.add("end-unit", "body", BLACK, box((-PL / 2 - 0.08, 0, 0.0), (0.16, 0.36, 0.24)))
    m.add("end-unit-face", "body", GREY, box((-PL / 2 - 0.161, 0, 0.0), (0.002, 0.28, 0.16), faces="x"))
    # star trackers and the thruster on the sky face's edge
    tracker(m, (-0.9, PW / 2 - 0.12, -zt), (0.0, 0.5, -1), up=(1, 0, 0), body_col=BLACK, baffle_col=BLACK)
    tracker(m, (-0.6, PW / 2 - 0.12, -zt), (0.3, 0.5, -1), up=(1, 0, 0), body_col=BLACK, baffle_col=BLACK)
    m.add("thruster", "body", BLACK, frustum((-0.2, -PW / 2, -0.01), (-0.2, -PW / 2 - 0.1, -0.01), 0.05, 0.07, 12))
    m.add("thruster-ring", "body", GREY, torus((-0.2, -PW / 2 - 0.1, -0.01), (0, 1, 0), 0.07, 0.012, 12, 4))
    lugs(m, "release-lug", [(sx * (PL / 2 - 0.1), sy * (PW / 2 - 0.06), -zt) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), size=(0.08, 0.08, 0.05), colour=BLACK)
    # --- the one wing off the +X end: a hinge block, a yoke, four panels standing along +X, cells to +Y
    x0 = PL / 2
    m.add("wing-hinge", "body", BLACK, box((x0 + 0.06, 0, 0), (0.12, 0.2, 0.2)))
    m.add("wing-drive", "body", GREY, frustum((x0 + 0.12, 0, 0), (x0 + 0.3, 0, 0), 0.08, 0.07, 12))
    n, pl, ph, gap = 4, 1.15, 2.8, 0.04
    xs = x0 + 0.3 + 0.45
    m.add("wing-yoke", "body", GREY, merge([rod((x0 + 0.3, 0, 0), (xs, 0, k * ph * 0.4), 0.022, 6) for k in (-1, 1)] +
                                          [rod((xs, 0, -ph * 0.45), (xs, 0, ph * 0.45), 0.02, 6)]))
    frames, cells, backs = [], [], []
    for i in range(n):
        xc = xs + pl / 2 + i * (pl + gap)
        frames.append(box((xc, 0, 0), (pl, 0.03, ph), faces="xXzZY"))
        backs.append(box((xc, 0, 0), (pl, 0.03, ph), faces="y"))
        nu, nv = 3, 8
        cw, ch = (pl - 0.08) / nu, (ph - 0.08) / nv
        for a in range(nu):
            for b in range(nv):
                cells.append(grid((xc - pl / 2 + 0.04 + cw * (a + 0.5), 0.019, -ph / 2 + 0.04 + ch * (b + 0.5)), (0, 0, 1), (1, 0, 0), ch - 0.016, cw - 0.016))
    m.add("wing-frame", "body", DARK, merge(frames + backs))
    m.add("solar-panel", "solar-panel", CELL, merge(cells))
    m.add("wing-hinge", "body", BLACK, merge([box((xs + (i + 1) * (pl + gap) - gap / 2, 0, k * 0.9), (0.06, 0.05, 0.12)) for i in range(n - 1) for k in (-1, 1)]))
    return palette(m, {("mirror", "#1A2230"): SILVER, (None, "#9AA1AB"): GREY, (None, "#3A3F48"): DARK, (None, "#B9BEC6"): GREY,
                       (None, "#2A2D33"): BLACK, (None, "#E9EBEE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
