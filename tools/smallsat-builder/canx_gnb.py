"""CanX-4 and CanX-5 (smallsat batch, 22 Dec 2026): the UTIAS Space Flight Laboratory's twin formation-flying nanosatellites on the Generic
Nanosatellite Bus (GNB), NORAD 40055 and 40056, launched 30 June 2014 on PSLV-C23; on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT CanX-4/5 (the GNB) (written down before building, and read off the clean-room photographs and SFL's CAD view):
  1. a bare 20 cm cube with no wings: every face is a pale gold-silver (chromate-coated aluminium) plate carrying body-mounted cells, four
     square cell boards to a face in a 2 x 2 field with a plain cross of plate between them, each board two tall dark cells with clipped corners
     on a gold-edged board;
  2. on one side face one board's place taken by a black square with a white rounded S-band patch; on the next face one board's place taken by
     gold foil round a white square sensor plate with a dark window (and the CNAPS cold-gas nozzles in the plate's cross);
  3. four long launch rails (the XPOD separation rails) along the top and bottom edges of two opposite faces, standing a little past the cube
     at each end, and from the rails' ends four thin canted UHF monopoles on gold SMA feet (a canted turnstile);
  4. on the top face a square GPS patch and a gold mast carrying a small gold box (the magnetometer) well clear of the body.
Pictures, looked at only (nothing traced, nothing shipped): UTIAS/SFL's clean-room photographs of the two flight units on their white
handling bases, 2014 ('CanX-4-5.jpg', close three-quarter view of one unit; 'CanX-45-perspective.jpg', both units), as hosted by the
Nanosats Database (nanosats.eu/sat/canx-4, credited there to UTIAS/SFL); SFL's CAD view of the GNB craft with its four deployed monopoles
(SatNOGS DB, db.satnogs.org/satellite/40055, 'CANX-4.jpg', credited UTIAS/SFL). The Canadian Space Agency image library lists a UTIAS/SFL
launch picture (asc-csa.gc.ca image 6394), not opened (its server's certificate chain did not verify).
Sizes: the GNB's 20 cm cube and the 'approximately 6.5 kg' craft: Bonin, Roth, Armitage, Risi, Zee, 'The CanX-4&5 Formation Flying Mission'
(SSC13-WK-24, abstract on digitalcommons.usu.edu) and Roth, Risi, Zee, 'Flight Results from the CanX-4 and CanX-5 Formation Flying Mission'
(IWSCFF 17-10, utias-sfl.net, as quoted by the search index); GCAT: 7 kg, 0.2 m, 'Box+antennae'. Four CNAPS thrusters: the IWSCFF paper.
WHAT IS OURS: the board and cell sizes (two 39 x 78 mm cells on an 86 mm board, read off the photograph's proportions), which hidden faces
carry what (a second S-band patch on the face opposite the first, plain cells on the fourth side and the Earth face), the nozzles' place and
size (four small nozzles in the cross of the sensor face; the photograph shows small round ports there), the monopoles' length (0.17 m, a
quarter wave at the UHF uplink; the photographs crop them, SFL's CAD shows them about a cube long) and 55-degree cant, which rail ends carry
them (the photograph's two at the top rails' +Y ends; the bottom two at the -Y ends: ours), the mast's height and the box's size (from the
photograph), the screw heads. Left out: the red remove-before-flight tag, the test cables and the gold tip flags on the monopoles (ground items).
Metres, the app's axes for a satellite: the photographs' top (GPS patch, mast: space-facing) is -Z, the bottom face +Z (Earth); rails along Y
on the +/-X faces; the four side faces are +/-X and +/-Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
from aprizesat import flat_face, clipped_cell  # noqa: E402  (one plane cut into pieces; octagonal cells with their corners)

FILE = "canx-gnb"

PLATE = "#C9C3AA"       # chromate-coated aluminium face plates (pale gold-silver)
CELL = "#161B2C"        # triple-junction cells, near black-blue
BOARD = "#C3963A"       # the gold-edged cell boards, the mast, the SMA feet
RAIL = "#D2CDBC"        # the bright launch rails
BLACK = "#1F2127"       # the S-band patch's black ground, nozzles, windows' surround
WHITE = "#ECECE6"       # the S-band patch, the sensor plate
FOIL = "#D6A846"        # gold foil round the sensor
GPS = "#D9CFB2"         # the GPS patch's ceramic
GLASS = "#2E4B68"       # sensor window, GPS patch centre
WIRE = "#5E6268"        # the UHF monopoles
SCREW = "#8E949B"       # screw heads

S = 0.20                # the GNB cube
H = S / 2
Q = 0.086               # one cell board (square)
QC = 0.049              # board centre from the face centre: 12 mm cross between boards, 8 mm margin
CW, CHT, CG = 0.039, 0.078, 0.002   # one cell (across, tall) and the gap between the two

# per face: normal, v (the photographs' up = -Z for the sides), and what sits in each board place (col -/+ u, row 0 top / 1 bottom)
SIDE_V = (0, 0, -1)
FACES = (
    ((0, 1, 0), SIDE_V, {(1, 0): "sband"}),                  # the photograph's left face
    ((1, 0, 0), SIDE_V, {(1, 0): "sensor"}),                 # the photograph's right face (nozzles in its cross)
    ((0, -1, 0), SIDE_V, {(0, 0): "sband"}),                 # ours
    ((-1, 0, 0), SIDE_V, {}),                                # ours
    ((0, 0, -1), (0, 1, 0), {(1, 0): "gps"}),                # top (space)
    ((0, 0, 1), (0, 1, 0), {}),                              # bottom (Earth): ours
)


def face_frame(n, v):
    n, v = V(n), V(v)
    u = np.cross(v, n)
    return n * H, u, v


def board_cells(c, u, v, cells, sub):
    """Two tall cells side by side on one board, clipped corners showing the board."""
    for k in (-1, 1):
        clipped_cell(c + u * k * (CW + CG) / 2, u, v, CW, CHT, 0.006, cells, sub)


def body(m):
    cells, put = [], {"plate": [], "board": [], "black": [], "white": [], "sub": []}
    foils, specials = [], []
    for n, v, special in FACES:
        c, u, v = face_frame(n, v)
        rects = []
        for col in (0, 1):
            for row in (0, 1):
                x, y = (col * 2 - 1) * QC, (1 - row * 2) * QC
                bc = c + u * x + v * y
                kind = special.get((col, row))
                if kind is None:
                    for k in (-1, 1):
                        xc = x + k * (CW + CG) / 2
                        rects.append((xc - CW / 2, xc + CW / 2, y - CHT / 2, y + CHT / 2, "cell"))
                    rects.append((x - Q / 2, x + Q / 2, y - Q / 2, y + Q / 2, "board"))
                    board_cells(bc, u, v, cells, put["sub"])
                elif kind == "sband":
                    rects.append((x - Q / 2, x + Q / 2, y - Q / 2, y + Q / 2, "black"))
                    specials.append(("sband", bc, u, v, np.cross(u, v)))
                elif kind == "sensor":
                    rects.append((x - 0.024, x + 0.024, y - 0.024, y + 0.024, "white"))
                    rects.append((x - Q / 2, x + Q / 2, y - Q / 2, y + Q / 2, "hole"))   # the foil, drawn crinkled below
                    foils.append((bc, u, v, x, y))
                    specials.append(("sensor", bc, u, v, np.cross(u, v)))
                elif kind == "gps":
                    specials.append(("gps", bc, u, v, np.cross(u, v)))
        for k, ms in flat_face(c, u, v, H, H, rects).items():
            put["plate" if k == "sub" else k] += ms
        # the substrate under the clipped cell corners is the board
    m.add("plates", "body", PLATE, lib.merge(put["plate"]))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("boards", "body", BOARD, lib.merge(put["board"] + put["sub"]))
    m.add("sband-ground", "body", BLACK, lib.merge(put["black"]))
    m.add("sensor-plate", "body", WHITE, lib.merge(put["white"]))
    # the gold foil round the sensor plate: four crinkled strips of the face plane (edges kept flat, so they meet the plate and plane cleanly)
    strips = []
    for bc, u, v, x, y in foils:
        w_in, w_out = 0.024, Q / 2
        for su, sv, du, dv in ((2 * w_out, w_out - w_in, 0, (w_in + w_out) / 2), (2 * w_out, w_out - w_in, 0, -(w_in + w_out) / 2),
                               (w_out - w_in, 2 * w_in, (w_in + w_out) / 2, 0), (w_out - w_in, 2 * w_in, -(w_in + w_out) / 2, 0)):
            strips.append(lib.grid(bc + u * du + v * dv, u, v, su, sv, 4, 3, crinkle=0.0012, seed=len(strips)))
    m.add("foil", "foil", FOIL, lib.merge(strips))
    return specials


def fittings(m, specials):
    """Things standing proud of the faces: the S-band patches, the sensor window, the GPS patch, the CNAPS nozzles."""
    white, black, glass, gps = [], [], [], []
    for kind, c, u, v, n in specials:
        R = np.column_stack([u, v, n])
        if kind == "sband":
            # a white rounded patch radome, 5 mm proud, on the black ground (its back face 3 mm inside the plate)
            pts = []
            a, b, r = 0.026, 0.032, 0.008
            for cx, cy, a0 in ((a - r, b - r, 0), (-a + r, b - r, 90), (-a + r, -b + r, 180), (a - r, -b + r, 270)):
                for k in range(4):
                    t = math.radians(a0 + 30 * k)
                    pts.append(c + u * (cx + r * math.cos(t)) + v * (cy + r * math.sin(t)) + n * 0.001)
            white.append(lib.plate(pts, 0.008, n))
        elif kind == "sensor":
            glass.append(lib.box(c + n * 0.002, (0.022, 0.022, 0.008), R, faces="xXyYZ"))   # the window, 6 mm proud of the white plate
        elif kind == "gps":
            gps.append(lib.box(c + n * 0.0015, (0.046, 0.046, 0.009), R, faces="xXyYZ"))     # the ceramic patch, 6 mm proud
            glass.append(lib.box(c + n * 0.0065, (0.012, 0.012, 0.008), R, faces="xXyYZ"))   # its feed, 4 mm above the patch
    # CNAPS: four small nozzles in the cross of the sensor face (+X), feet 5 mm inside the plate
    n = V(1, 0, 0)
    for y, z in ((0.0, 0.03), (0.0, -0.03), (0.03, 0.0), (-0.03, 0.0)):
        p = V(H - 0.005, y, z)
        black.append(lib.frustum(p, p + n * 0.009, 0.0035, 0.0045, 10))
    m.add("sband-patches", "body", WHITE, lib.merge(white))
    m.add("nozzles", "body", BLACK, lib.merge(black))
    m.add("windows", "body", GLASS, lib.merge(glass))
    m.add("gps-patch", "body", GPS, lib.merge(gps))


def rails_and_antennas(m):
    """The four launch rails along Y on the top and bottom edges of the +/-X faces (the sensor face and its opposite, as in the photograph and the CAD),
    10 mm past the cube at each end; the UHF monopoles from four rail ends: the two top ones at +Y (the photograph), the bottom ones at -Y (ours)."""
    rails = [lib.box((sx * H, 0, sz * H), (0.012, S + 0.02, 0.012)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    feet, wires = [], []
    el = math.radians(55)
    for sx, sy, sz in ((1, 1, -1), (-1, 1, -1), (1, -1, 1), (-1, -1, 1)):
        d = lib.unit(V(sx * math.cos(el) / math.sqrt(2), sy * math.cos(el) / math.sqrt(2), sz * math.sin(el)))
        p0 = V(sx * H, sy * (H + 0.010), sz * H)
        feet.append(lib.frustum(p0 - d * 0.004, p0 + d * 0.014, 0.0035, 0.003, 8))
        wires.append(lib.rod(p0 + d * 0.010, p0 + d * 0.17, 0.0012, 5))
    # screw heads at the ends of each side face's cross (3.5 mm proud, no inner face)
    heads = []
    for n, v, _ in FACES[:4]:
        c, u, vv = face_frame(n, v)
        nn = np.cross(u, vv)
        R = np.column_stack([u, vv, nn])
        for du, dv in ((0, 0.089), (0, -0.089), (0.089, 0), (-0.089, 0)):
            heads.append(lib.box(c + u * du + vv * dv + nn * 0.0015, (0.006, 0.006, 0.004), R, faces="xXyYZ"))
    # the magnetometer mast: a gold rod from a foot on the top face's cross, a gold box on top
    foot = V(0.075, 0.0, -H)
    mast = [lib.box(foot + V(0, 0, -0.002), (0.016, 0.016, 0.010), faces="xXyYz"),
            lib.rod(foot + V(0, 0, -0.006), foot + V(0, 0, -0.062), 0.0045, 8),
            lib.box(foot + V(0, 0, -0.084), (0.022, 0.032, 0.046))]
    m.add("mast", "body", BOARD, lib.merge(mast + feet))
    m.add("monopoles", "body", WIRE, lib.merge(wires))
    m.add("screw-heads", "body", SCREW, lib.merge(heads))


def build():
    m = Model("canx-gnb")
    specials = body(m)
    fittings(m, specials)
    rails_and_antennas(m)
    return m
