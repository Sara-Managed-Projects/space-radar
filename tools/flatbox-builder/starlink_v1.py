"""Starlink, first generation (v1.0 and v1.5, SpaceX), the 2019 to 2022 craft: second pass of internal #411.

Metres, the app's axes, kept from the first build so the route's `axes: 'app'` is unchanged: +Z the Earth face, the one wing along -Z
(it stands on the chassis's long edge, square to it, away from the Earth), its cells to +Y, the chassis's long side along X.

PUBLISHED (cited in the registry row, unchanged): the chassis 2.8 x 1.3 m and the array 2.8 x 8.1 m (J. McDowell's table of SpaceX's
FCC filing; Fankhauser, Tyson and Askari, AJ 166:59, 2023: 22.68 m2 and 3.64 m2, 'the chassis points directly nadir and the solar array
is perpendicular to the chassis'); the dark backsheet and the dark red between the cells (SpaceX's letter to the FCC of 1 August 2022).
The Steward Observatory survey (arXiv:2311.14092) names the Earth-side hardware of v1.0: the phased-array panels in a diffuse white
finish and the two parabolic dish antennas (which the v0.9 craft lacked).

READ OFF PICTURES, LOOKED AT ONLY (nothing traced, no picture in a file):
  - a photograph of a v1.5 craft on show at the California Science Center (Wikimedia Commons, 'Starlink v1.5 satellite California
    Science Center.jpg'), looking at its Earth face: a white machined chassis cut into pockets with diagonal ribs, white cable runs
    over it, a silver propellant tank along one long edge, a silver plate in the middle, two silver dishes on gimbals at the two short
    ends (one at each end, on opposite long edges), black units (star trackers, a thruster) at the ends, black brackets on the edges;
  - an editor's render of a model (Wikimedia Commons 'Starlink 01' and 'Starlink 02', CC BY 4.0, Wikideas1): the one wing standing on
    the chassis's long edge in two columns of fourteen panels with dark frames between them and small black lugs along both long edges.
OURS (not published): the chassis's 0.2 m thickness, every pocket and rib, the cable runs, the four panel areas, the tank's size, the
dishes' 0.4 m, the units' sizes, the wing's 2 x 14 panels and lugs, and the dark zenith face.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "starlink-v1"
CX, CY, CZ = 2.8, 1.3, 0.2
WHITE = "#DCDEDB"        # the machined chassis, white
WHITE_D = "#C6C9C6"      # its ribs, a step darker so the pockets read
ARRAY_W = "#E7E7E1"      # the phased-array panels' diffuse white
PLATE = "#A9AFB7"
CABLE = "#EFEEE8"
TANK = "#C8CDD3"
BLACK = "#1C1E22"
DARK = "#3B4047"
CELL = "#22335F"
LINE = "#5E2F33"         # the dark red between the cells (SpaceX)
BACK = "#3F444E"         # the wing's dark back


def build():
    m = Model("starlink-v1")
    zt = CZ / 2
    # --- the chassis: a white slab, its long sides with black units, its zenith face dark
    m.add("chassis", "body", WHITE, box((0, 0, 0), (CX, CY, CZ), faces="xXyYZ"))
    m.add("zenith", "body", DARK, box((0, 0, 0), (CX, CY, CZ), faces="z"))
    isogrid(m, "zenith-rib", (0, 0, -zt), (0, 1, 0), (1, 0, 0), CY * 0.96, CX * 0.96, 3, 7, rib=0.025, height=0.02, colour="#4A5058", diag=False)
    # the Earth face: four phased-array panel areas in the diffuse white, each a pocket field; a silver plate in the middle
    for x in (-1.0, -0.43, 0.43, 1.0):
        m.add("array-area", "body", ARRAY_W, box((x, 0, zt + 0.006), (0.52, 1.0, 0.012), faces="Z"))
        isogrid(m, "array-rib", (x, 0, zt + 0.012), (1, 0, 0), (0, 1, 0), 0.52, 1.0, 2, 4, rib=0.016, height=0.025, colour=WHITE_D)
    m.add("centre-plate", "body", PLATE, box((0, 0.05, zt + 0.012), (0.3, 0.42, 0.02)))
    isogrid(m, "frame-rib", (0, 0, zt), (1, 0, 0), (0, 1, 0), CX * 0.98, CY * 0.94, 2, 1, rib=0.03, height=0.04, colour=WHITE_D, diag=False)
    # cable runs over the face (white), clamped at their corners
    z = zt + 0.045
    runs = [[(-1.35, 0.55), (-0.75, 0.56), (-0.7, 0.2), (-0.15, 0.18), (-0.12, -0.3), (0.6, -0.32), (0.66, -0.58)],
            [(-1.3, -0.5), (-0.8, -0.52), (-0.72, -0.1), (-0.2, -0.12), (0.1, 0.3), (0.71, 0.28), (1.3, 0.5)],
            [(-0.2, 0.55), (-0.18, 0.3), (0.25, 0.32), (0.3, -0.05), (1.25, -0.1), (1.3, -0.5)],
            [(-1.35, 0.0), (-0.76, -0.3), (-0.2, -0.45), (0.15, -0.55)],
            [(0.15, 0.58), (0.72, 0.55), (0.75, -0.2), (1.32, -0.3)]]
    for k, r in enumerate(runs):
        harness(m, [(x, y, z) for x, y in r], r=0.011 if k % 2 else 0.009, colour=CABLE, clips="#9AA0A8")
    # the propellant tank along the +Y edge, on two saddles
    tank = lathe((-0.95, 0.5, zt + 0.12), (1, 0, 0), [(0, 0.0), (0.03, 0.06), (0.08, 0.085), (0.5, 0.085), (0.55, 0.06), (0.58, 0.0)], 14)
    m.add("tank", "body", TANK, tank)
    m.add("tank-saddle", "body", "#9AA1AB", merge([box((x, 0.5, zt + 0.05), (0.04, 0.16, 0.1)) for x in (-0.8, -0.5)]))
    # the two dishes on gimbals, one at each short end, on opposite long edges, looking at the Earth
    for sx, sy in ((-1, 1), (1, -1)):
        gimbal_dish(m, "dish", (sx * 1.3, sy * 0.45, zt), (sx * 0.25, 0, 1), 0.23, 0.085, arm=0.15, dish_col="#D2D6DC", back_col="#E6E8EA", mirror=True)
    # star trackers and a thruster at the short ends, black brackets at the corners
    tracker(m, (-1.4, -0.35, 0.0), (-1, 0, -0.6), up=(0, 1, 0))
    tracker(m, (1.4, 0.35, 0.0), (1, 0, -0.6), up=(0, 1, 0))
    m.add("thruster-box", "body", BLACK, box((-1.47, 0.25, 0.0), (0.14, 0.2, 0.16)))
    m.add("thruster-ring", "body", "#8F97A3", torus((-1.545, 0.25, 0.0), (1, 0, 0), 0.06, 0.012, 14, 4))
    m.add("thruster-face", "body", "#3A2E2A", disc((-1.546, 0.25, 0.0), (-1, 0, 0), 0.05, 12))
    m.add("reaction-unit", "body", BLACK, merge([box((x, y * (CY / 2 + 0.04), 0.0), (0.22, 0.08, 0.14)) for x, y in ((-0.6, 1), (0.5, 1), (-0.2, -1), (0.9, -1))]))
    for sz in (-1, 1):  # standing out of each face, not sunk into the zenith one
        lugs(m, "bracket", [(sx * (CX / 2 - 0.08), sy * (CY / 2 - 0.08), sz * zt) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, sz), size=(0.1, 0.1, 0.05), colour=BLACK)

    # --- the wing: on the -Y long edge, square to the chassis, away from the Earth; 2 columns of 14 panels, cells to +Y
    yw = -CY / 2 - 0.06
    z0, L, W = -0.28, 8.1, 2.8
    m.add("hinge", "body", "#2A2D33", merge([box((x, -CY / 2 - 0.03, -zt - 0.06), (0.16, 0.08, 0.16)) for x in (-0.9, 0.9)]))
    m.add("strut", "body", "#9AA1AB", merge([rod((x, -CY / 2 - 0.03, -zt - 0.1), (x, yw, z0 - 0.02), 0.02, 6) for x in (-0.9, 0.9)]))
    m.add("wing-root", "body", "#2A2D33", box((0, yw, z0 + 0.03), (W, 0.05, 0.06)))
    rows, cols, gap = 14, 2, 0.03
    ph = (L - (rows - 1) * gap) / rows
    pw = (W - gap) / cols
    m.add("wing-back", "body", BACK, box((0, yw, z0 - L / 2), (W, 0.012, L), faces="yxXzZ"))
    # the +Y face itself cut into the cells and the lines and border round them (flib.flush_cells): no layers to fight
    cells, lines, border = flush_cells((0, yw + 0.006, z0 - L / 2), (0, 0, 1), (1, 0, 0), L, W, (rows, cols), gap + 0.02, 0.01)
    m.add("wing-line", "body", LINE, merge([lines, border]))
    m.add("solar-panel", "solar-panel", CELL, cells)
    lug_pts = [(sx * (W / 2 + 0.02), yw, z0 - (j + 0.5) * (ph + gap)) for sx in (-1, 1) for j in range(rows)]
    m.add("wing-lug", "body", BLACK, merge([box(p, (0.05, 0.05, 0.08)) for p in lug_pts]))
    m.add("wing-tip", "body", "#2A2D33", box((0, yw, z0 - L - 0.02), (W, 0.04, 0.04)))
    # SEVEN COLOURS ON PURPOSE, as the first build had: one draw call a colour, and up to sixteen of these craft are near the camera at
    # once (heroes.js POOL_MAX) in a frame held to 120 calls (registry/budgets.yaml draw_calls_per_stop). Every metal fitting one grey,
    # every black unit one black, the chassis's faces the panels' white, the tank the ribs' grey, the lines between the panels the back's
    # dark (SpaceX's dark red is two triangles' worth of colour and not worth a call a craft).
    G = "#8F97A3"
    return palette(m, {(None, c): G for c in ("#9AA1AB", "#9AA0A8", "#4A5058", "#B9BEC6")} | {(None, WHITE): ARRAY_W, (None, TANK): WHITE_D,
        (None, "#2A2D33"): BLACK, (None, "#1E2025"): BLACK, (None, "#2E3238"): DARK, (None, "#3A3F48"): DARK, (None, BACK): DARK,
        (None, "#3A2E2A"): BLACK, (None, LINE): DARK, (None, PLATE): G, (None, "#E6E8EA"): ARRAY_W, (None, CABLE): ARRAY_W, ("mirror", "#1A2230"): "#D2D6DC"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
