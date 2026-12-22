"""Three-Body Computing Constellation, 'type two' (smallsat batch, 22 Dec 2026): ADA Space's (Guoxing Yuhang, 国星宇航) ~50 kg computing
satellites of the constellation's first launch with Zhejiang Lab (之江实验室), 12 satellites on one Long March 2D from Jiuquan on 14 May 2025
(GCAT 2025-100, catalogue names SCS-01 A to M, NORAD 63982-63993). Ten of the twelve are this type (GCAT: 'Xingshidai 27'..'36', bus 'XSD',
50 kg); the other two, Zhijiang-1 and -2 (GCAT 'XSD Large', 100 kg), are the 'type one' in ada_computing_large.py. On the part library of
tools/stage-builder/lib.py.

WHAT MAKES IT A THREE-BODY 'TYPE TWO' (written down before building, read off ADA Space's photographs):
  1. a tall, narrow box in bright yellow-gold foil; its broad face (the Earth face) carries the camera's round aperture in a gold collar,
     a white radiator rectangle above it, a white square patch antenna and a round silver sensor at the top corners;
  2. at the foot of that face a big silver dish antenna, almost as wide as the box, and a pale end block under the foil;
  3. two wings of two near-black panels each, every panel split in four squares, deployed sideways in a plane behind the camera face;
     their back (the side seen from the camera face) carries white harness runs and small green connector blocks;
  4. small gold hinge brackets where the wings meet the box.
Pictures, looked at only (ADA Space, all rights reserved; none public domain or CC; nothing traced, nothing shipped), as reproduced in China in
Space, 'ADA Space Eyes Launching 2,800 AI Satellites' (Jack C., china-in-space.com/p/ada-space-eyes-launching-2800-ai, read 22 Dec 2026):
  - 'A "type one" satellite (left) and "type two" satellite' (the type two deployed on its trolley, face-on: wings out, red remove-before-flight
    cover on the aperture, the dish at the foot);
  - 'Twelve satellites for ADA Space's computing constellation being prepared for launch' (the ten type twos round the dispenser column,
    wings folded on the side faces, the two type ones stacked on top).
Identity: Xinhua, 'Launch highlights of China's space computing constellation' (news.cn 2025-05-14, read 22 Dec 2026): 12 computing satellites,
first launch of the Three-Body Computing Constellation; Zhejiang Lab built the on-board computer and models, ADA Space the platform and whole
satellites; laser inter-satellite links up to 100 Gbps (the laser terminals by a third firm); highest single-satellite compute 744 TOPS.
Sizes: the mass 50 kg is GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026; flagged as an estimate there). No dimension is published: the box
0.30 x 0.36 x 0.80 m is OURS, from the 50 kg and the photographs' ratios (face 145 x 390 px; each panel 170 x 315 px, so a panel is 1.17 box
widths wide and 0.8 box heights tall; folded, a panel covers a side face, so the box is about a panel's width deep).
WHAT IS OURS: every absolute size (above), the wings' plane (behind the camera face, a third of the depth from the back), the cell count
(not visible: the photographs show the panels' backs, so the cells face away from the camera face), the harness pattern, the zenith face
(not seen), and the laser terminal (not identifiable in the photographs, so not drawn).
Metres, the app's axes: camera face (Earth) +Z, long axis Y (dish end -Y), wings out of +/-X; the cells face -Z as on the real craft (the
wings lie parallel to the camera face, as in neonsat.py).
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "ada-computing"

GOLD = "#D8B23A"        # the bright yellow-gold foil
GOLD_D = "#A87E2A"      # collar, hinge brackets
WHITE = "#E6E8EA"       # radiator, patch, pale end block
SILVER = "#BFC3C8"      # dish, sensor
DARK = "#1C1E23"        # aperture throat, side sensor
CELL = "#15181F"        # near-black cells
BACK = "#2B2D32"        # panel back and frame
WIRE = "#D9DBDD"        # harness runs on the panel backs
GREEN = "#3F8F5A"       # connector blocks on the panel backs


class P:
    BX, BY, BZ = 0.30, 0.80, 0.36     # box: across (wing faces), long, toward the Earth
    END = 0.08                        # pale end block at -Y
    PW, PL, GAP, YOKE = 0.36, 0.64, 0.02, 0.05
    ZW = -0.36 / 2 + 0.12             # the wings' plane
    AP_R = 0.06                       # aperture radius
    DISH_R = 0.13


def body(m, p):
    yb = -p.BY / 2 + p.END
    lf = p.BY / 2 - yb
    yc = (yb + p.BY / 2) / 2
    for faces, seed in (("xX", 3), ("zZ", 7), ("Y", 11)):
        m.add("foil", "foil", GOLD, lib.box((0, yc, 0), (p.BX - 0.002, lf - 0.002, p.BZ - 0.002), crinkle=0.005, seed=seed, div=0.07, faces=faces))
    m.add("end-block", "body", WHITE, lib.box((0, -p.BY / 2 + p.END / 2, 0), (p.BX - 0.01, p.END, p.BZ - 0.01)))


def earth_face(m, p):
    z = p.BZ / 2
    # aperture: a gold collar standing 3 cm off the face, the dark throat inside it
    yA = 0.0
    m.add("collar", "body", GOLD_D, lib.frustum((0, yA, z - 0.004), (0, yA, z + 0.03), p.AP_R + 0.012, p.AP_R + 0.01, 24, caps=False))
    m.add("collar-rim", "body", GOLD_D, lib.disc((0, yA, z + 0.03), (0, 0, 1), p.AP_R + 0.01, 24, r_in=p.AP_R))
    m.add("throat", "body", DARK, lib.disc((0, yA, z + 0.008), (0, 0, 1), p.AP_R + 0.004, 24))
    # a dark slim sensor beside the aperture (seen left of it in the deployed photograph)
    m.add("side-sensor", "body", DARK, lib.box((-0.105, yA, z + 0.006), (0.04, 0.12, 0.012)))
    # white radiator rectangle above the aperture, patch antenna and pale box at the top-left, a round sensor top-right
    m.add("radiator", "body", WHITE, lib.box((0, 0.15, z + 0.004), (0.17, 0.09, 0.008)))
    m.add("patch", "body", WHITE, lib.box((-0.07, 0.33, z + 0.008), (0.07, 0.07, 0.016)))
    m.add("patch-grid", "body", SILVER, lib.merge([lib.box((-0.07 + dx, 0.33, z + 0.0155), (0.004, 0.06, 0.012)) for dx in (-0.02, 0.0, 0.02)] +
                                                 [lib.box((-0.07, 0.33 + dy, z + 0.0155), (0.06, 0.004, 0.012)) for dy in (-0.02, 0.0, 0.02)]))
    m.add("box", "body", WHITE, lib.box((-0.07, 0.235, z + 0.012), (0.05, 0.04, 0.024)))
    m.add("sensor", "body", SILVER, lib.frustum((0.065, 0.33, z), (0.065, 0.33, z + 0.035), 0.035, 0.033, 18))
    m.add("sensor-eye", "body", DARK, lib.disc((0.065, 0.33, z + 0.04), (0, 0, 1), 0.022, 16))
    # the dish at the foot of the face, on a short pedestal, looking +Z
    yd = -p.BY / 2 + 0.15
    m.add("dish-post", "body", GOLD_D, lib.frustum((0, yd, z), (0, yd, z + 0.03), 0.03, 0.025, 12))
    # one closed shell: the concave front out to the rim, back over a shallow cone to the post
    R = p.DISH_R
    dish = lib.lathe((0, yd, z + 0.03), (0, 0, 1), [(0.004, 0.0), (0.012, 0.06 * R / 0.13), (0.03, 0.10 * R / 0.13), (0.05, R), (0.046, R), (0.006, 0.04), (0.0, 0.0)], seg=28)
    m.add("dish", "body", SILVER, dish)
    m.add("feed", "body", GOLD_D, lib.merge([lib.rod((0, yd, z + 0.035), (0, yd, z + 0.075), 0.008, 8),
                                             lib.frustum((0, yd, z + 0.075), (0, yd, z + 0.085), 0.014, 0.01, 10)]))


def wings(m, p):
    """Two wings of two panels in the plane z = ZW, cells facing -Z; on the +Z back, white harness runs and green connector blocks."""
    hinges, wires, plugs = [], [], []
    for s in (-1, 1):
        x0 = s * (p.BX / 2 + p.YOKE)
        hinges += [lib.box((s * (p.BX / 2 + p.YOKE / 2), dy, p.ZW), (p.YOKE + 0.012, 0.04, 0.03)) for dy in (-0.18, 0.18)]
        for k in range(2):
            xc = x0 + s * (p.PW / 2 + k * (p.PW + p.GAP))
            c = V(xc, 0, p.ZW)
            # u = X, v = -Y: u x v = -Z, the cells away from the camera face; a 2 x 2 split of each panel in the frame
            for role, col, mesh in lib.cell_panel(c, (1, 0, 0), (0, -1, 0), p.PW, p.PL, (6, 10), 0.004, BACK, cell_col=CELL, thick=0.016, back_col=BACK, border=0.01, flush=True):
                m.add("panel", role, col, mesh)
            zb = p.ZW + 0.008 + 0.002          # 2 mm proud of the panel's back
            # harness: a spine along the panel and branches to the four squares
            wires.append(lib.box((xc, 0, zb), (0.006, p.PL * 0.8, 0.004)))
            for dy in (-p.PL / 4, p.PL / 4):
                wires.append(lib.box((xc, dy, zb), (p.PW * 0.7, 0.006, 0.004)))
                for dx in (-p.PW * 0.35, p.PW * 0.35):
                    wires.append(lib.box((xc + dx, dy - 0.05, zb), (0.006, 0.1, 0.004)))
            for dx, dy in ((-0.08, -0.06), (0.08, -0.06), (-0.08, p.PL / 4 + 0.05), (0.08, p.PL / 4 + 0.05)):
                plugs.append(lib.box((xc + dx, dy, zb + 0.003), (0.045, 0.02, 0.01)))
            if k == 0:
                xh = x0 + s * (p.PW + p.GAP / 2)
                hinges += [lib.box((xh, dy, p.ZW), (p.GAP + 0.02, 0.04, 0.026)) for dy in (-0.2, 0.2)]
    m.add("hinges", "body", GOLD_D, lib.merge(hinges))
    m.add("harness", "body", WIRE, lib.merge(wires))
    m.add("plugs", "body", GREEN, lib.merge(plugs))


def build():
    m = Model("ada-computing")
    body(m, P)
    earth_face(m, P)
    wings(m, P)
    return m
