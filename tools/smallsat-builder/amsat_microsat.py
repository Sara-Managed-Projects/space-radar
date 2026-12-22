"""AMSAT Microsat (smallsat batch, 22 Dec 2026): AMSAT-NA's 1990 'nine-inch cube' amateur-radio bus, built at the Microsat Lab in Boulder and
flown first on the first Ariane ASAP ring (V35, 22 Jan 1990: AO-16 PACSAT, DO-17 DOVE, WO-18 WEBERSAT, LO-19 LUSAT), then again for AMSAT-Italia
(IO-26 ITAMSAT, 1993), Interferometrics (AO-27 EYESAT-A, 1993) and UNAM (MO-30 UNAMSAT-B, 1996). On the part library of tools/stage-builder/lib.py.
WEBERSAT, with its extra three-inch experiment tray, is tools/smallsat-builder/amsat_webersat.py, built on `craft()` here.

WHAT MAKES IT A MICROSAT (written down before building, read off the LUSAT, DOVE and UNAMSAT-B photographs and the AJ8MH drawing):
  1. a squat 23 cm cube: five machined aluminium module trays stacked into a dark core, the stack's corners left open as dark channels
     with small white brackets at the tray joints, and a bright rim round the top and bottom edges;
  2. on each of the four sides one body-mounted panel in a white frame, cut by a white cross into four 'clips' of 5 x 5 small square
     silicon cells (dark blue-grey, silver interconnects): the four-window face that every photograph shows;
  3. smaller cell panels on the top and bottom faces (cells on all six faces, about 440 in all);
  4. one long VHF (2 m) receive whip standing straight out of the middle of the top face from a small block, a flat steel tape
     painted white on one side and black on the other (so sunlight spins the craft slowly);
  5. on the bottom face the short UHF (70 cm) transmit turnstile: four flat tape elements, one from each edge, canted out and down.
Pictures, looked at only (nothing traced or shipped):
  - 'Lusat-1.jpg', Wikimedia Commons (source AMSAT, author unknown, 1990; public domain in Argentina): LUSAT-1 face-on on its stand: the
    four clips of 5 x 5 cells per side, the white frame and cross, the dark corner channels with tray brackets, the top panel and whip block.
  - 'OSCAR-17 (DOVE) Promotion Photo.jpg', Wikimedia Commons (Junior Torres de Castro, 1989; public domain in Brazil / CC0 on Wikidata):
    DOVE three-quarter view, the same four-clip sides and white frame, cells on the top.
  - UNAMSAT-B on its adapter, Gaceta UNAM 6 Sep 2021 ('Foto: Archivo de Gaceta UNAM', reproduction allowed for non-profit use with credit):
    single long whip on top, the four white tape elements of the turnstile splayed out and down below; the same four-clip sides.
  - 'PACSAT and LUSAT' drawing, AJ8MH's 'Microsats' page (qsl.net/aj8mh/microind.html, no licence stated): long whip on top, four short
    canted elements below, 2 x 2 cell blocks per side.
  - For AO-51 (not built here, see amsat_echo.py): 'AO-51-2.jpg' (VE4NSA, CC BY-SA 3.0) and 'Amsat-echo51.jpg' (AMSAT-NA, public domain).
Sizes and facts (read 22 Dec 2026):
  - 21.3 x 23.0 x 23.0 cm, 12.9 kg: English Wikipedia 'Dove-OSCAR 17'. 'Approximately ... 9 inches on a side', five stacked modules,
    panels 9" x 9" forming the outer skin, 'less than 10 kg': T. Clark W3IWI, 'PACSAT/Microsat' paper, 7th ARRL Computer Networking
    Conference, 1 Oct 1988 (text copy on discmaster.textfiles.com). Five 8" x 8" x 1.6" trays; four side panels plus cells on top and
    bottom: C. Duncan N5BF, 'MICROSAT: a new, small satellite bus concept', 1989 Small Satellite Conference (USU digitalcommons abstract).
  - one quarter-wave 145 MHz element on +Z 'about twice the length of the main body', four shorter 437 MHz elements on -Z, tape-measure
    steel, white/black paint, 440 cells, four bar magnets: AJ8MH 'Microsats' page.
  - WEBERSAT 'nine inches by nine inches by twelve inches' with an extra three-inch module, colour CCD camera: S. Sjol W0KP, 'WEBERSAT',
    The AMSAT Journal, Nov 1989, p. 30 (1989 AMSAT Symposium proceedings, klofas.com archive).
  - GCAT (J. McDowell, planet4589.org, satcat.tsv): bus 'Microsat'; 10 to 12 kg; 0.2 m box for AO-16, DO-17, LO-19; 0.3 x 0.2 for WO-18;
    0.3 m 'Cube' (a round figure) for IO-26, AO-27, MO-30.
WHAT IS OURS: the tray height split (core 203 mm, five equal trays), the frame and cross widths, the 4 x 3 cell clips of the top and bottom
panels, the whip block's size, the VHF whip's 0.50 m (a quarter wave, matching 'twice the body'), the UHF elements' 0.165 m (a quarter wave
at 437 MHz) and 40 degree cant, their mounting at the middle of each bottom edge (read off the UNAMSAT-B photograph and the drawing),
and the colours. The AO-16/DO-17 2.4 GHz S-band beacon antenna and small sensors are left out (not visible at map scale, no picture).
Metres, the app's axes: the UHF turnstile (the 'bottom', -Z of the paper) is put on +Z, the long VHF whip on -Z; sides +/-X, +/-Y
(a body-mounted, magnet-stabilised craft has no wings; cells face all ways).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "amsat-microsat"

CELL = "#2A303E"        # silicon cells, dark blue-grey
LINE = "#9CA2A9"        # silver interconnects between cells
FRAME = "#DAD8D0"       # white panel frames and cross, tray brackets
CORE = "#2F3237"        # the dark tray stack seen in the corner channels
RIM = "#C3C7CC"         # bright aluminium rim round top and bottom
TAPE_W = "#ECEBE6"      # the tape antennas' white paint
TAPE_K = "#1C1C1F"      # the black side of the VHF tape, the whip blocks

W0 = 0.103              # half width of the tray stack
PT = 0.006              # side panel thickness (outer face at 0.109)
ET = 0.003              # end panel thickness
VHF = 0.50
UHF = 0.165


def intervals(size, clips, ncell, frame, gap, divider):
    """Cuts along one panel edge: [(length, kind)], kind 'f' frame, 'g' cell gap, 'c' cell."""
    inner = (size - 2 * frame - (clips - 1) * divider) / clips
    cl = (inner - (ncell - 1) * gap) / ncell
    out = [(frame, "f")]
    for k in range(clips):
        for i in range(ncell):
            out.append((cl, "c"))
            if i < ncell - 1:
                out.append((gap, "g"))
        out.append((divider if k < clips - 1 else frame, "f"))
    return out


def clip_face(c, u, v, su, sv, clips, cells, frame=0.008, gap=0.0016, divider=0.007):
    """A flush cell face: cells, interconnect lines and the white frame/cross are separate, non-overlapping faces of one plane.
    Gap and frame rows are drawn as long strips, so a 10 x 10 face costs about 500 triangles. Returns {kind: mesh}."""
    c, u, v = V(c), lib.unit(u), lib.unit(v)
    us = intervals(su, clips[0], cells[0], frame, gap, divider)
    vs = intervals(sv, clips[1], cells[1], frame, gap, divider)
    parts = {"c": [], "g": [], "f": []}
    y = -sv / 2
    for hv, kv in vs:
        yc = y + hv / 2
        if kv == "f":
            parts["f"].append(lib.grid(c + v * yc, u, v, su, hv))
        else:
            # merge runs of the same colour along u
            runs, x = [], -su / 2
            for hu, ku in us:
                kind = "f" if ku == "f" else ("c" if (ku == "c" and kv == "c") else "g")
                if runs and runs[-1][2] == kind and kind != "c":
                    runs[-1][1] += hu
                else:
                    runs.append([x, hu, kind])
                x += hu
            for x0, hu, kind in runs:
                parts[kind].append(lib.grid(c + u * (x0 + hu / 2) + v * yc, u, v, hu, hv))
        y += hv
    return {k: lib.merge(p) for k, p in parts.items() if p}


def add_face(m, label, c, u, v, su, sv, thick, clips, cells):
    """A panel: a box without its back (it sits on the stack) and without its front, and the flush clip face as the front."""
    n = np.cross(lib.unit(u), lib.unit(v))
    R = np.column_stack([lib.unit(u), lib.unit(v), n])
    m.add(label + "-edge", "body", FRAME, lib.box(V(c), (su, sv, thick), R, faces="xXyY"))
    f = clip_face(V(c) + n * (thick / 2), u, v, su, sv, clips, cells)
    m.add(label, "solar-panel", CELL, f["c"])
    m.add(label + "-lines", "body", LINE, f["g"])
    m.add(label + "-frame", "body", FRAME, f["f"])


def tape(p0, d, length, side, width=0.012, thick=0.0012):
    """A flat tape element from p0 along d, its width along `side`. Returns (R, centre, size)."""
    d = lib.unit(d)
    a = lib.unit(np.cross(d, side))
    b = np.cross(d, a)
    R = np.column_stack([a, b, d])
    return R, V(p0) + d * (length / 2), (thick, width, length)


def craft(name, height=0.203, camera=False):
    """The cube: height is the tray stack's (0.203 m for five trays; WEBERSAT adds a three-inch tray)."""
    m = Model(name)
    H2 = height / 2
    m.add("core", "body", CORE, lib.box((0, 0, 0), (2 * W0, 2 * W0, height), faces="xXyY"))
    # four side panels, a little shorter than the stack, leaving the rims clear
    ps = 2 * (W0 - 0.006)            # 0.194 wide: the corner channels stay open
    ph = height - 0.030
    rows = 5 if height < 0.23 else 7  # the taller WEBERSAT side carries more cell rows
    for k in range(4):
        a = k * math.pi / 2
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        add_face(m, "side", n * (W0 + PT / 2), u, (0, 0, 1), ps, ph, PT, (2, 2), (5, rows))
    # end panels (top -Z, bottom +Z): smaller cells, inside the rims
    for s in (-1, 1):
        nz = V(0, 0, s)
        u = V(1, 0, 0)
        v = np.cross(nz, u)
        add_face(m, "end", nz * (H2 + ET / 2), u, v, 2 * W0 - 0.016, 2 * W0 - 0.016, ET, (2, 2), (4, 3))
    # the rims: bright rails round the top and bottom edges, standing proud of panels and end faces
    rails = []
    for s in (-1, 1):
        zc = s * (H2 + 0.0005)
        for k in range(4):
            a = k * math.pi / 2
            n = V(math.cos(a), math.sin(a), 0)
            u = V(-math.sin(a), math.cos(a), 0)
            R = np.column_stack([n, u, V(0, 0, 1)])
            rails.append(lib.box(n * 0.108 + V(0, 0, zc), (0.014, 2 * W0 + 0.024, 0.010), R))
    m.add("rims", "body", RIM, lib.merge(rails))
    # white brackets at the tray joints in the four open corner channels
    trays = [0.0406] * 5 + ([height - 0.203] if height > 0.21 else [])
    joints = list(-H2 + np.cumsum(trays)[:-1])
    br = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            for z in joints:
                br.append(lib.box((sx * 0.1065, sy * 0.1065, z), (0.012, 0.012, 0.008)))
    m.add("tray-brackets", "body", FRAME, lib.merge(br))
    # VHF whip on -Z: a small block in the middle of the end panel and the long tape, white one side, black the other
    ze = -(H2 + ET)
    m.add("whip-block", "body", TAPE_K, lib.box((0, 0, ze - 0.010), (0.022, 0.030, 0.024)))
    R, cc, size = tape((0, 0, ze - 0.020), (0, 0, -1), VHF, V(0, 1, 0), width=0.010)
    m.add("vhf-white", "body", TAPE_W, lib.box(cc, size, R, faces="XyYz"))
    m.add("vhf-black", "body", TAPE_K, lib.box(cc, size, R, faces="xZ"))
    # UHF turnstile on +Z: four tapes from the middle of each bottom edge, out and 40 degrees down
    zb = H2 + ET
    roots, tapes = [], []
    for k in range(4):
        a = k * math.pi / 2  # along the sides' normals
        n = V(math.cos(a), math.sin(a), 0)
        p = n * 0.080 + V(0, 0, zb + 0.004)
        roots.append(lib.box(p, (0.022, 0.022, 0.014), np.column_stack([n, np.cross(V(0, 0, 1), n), V(0, 0, 1)])))
        d = n * math.cos(math.radians(40)) + V(0, 0, math.sin(math.radians(40)))
        R, cc, size = tape(p + V(0, 0, 0.003), d, UHF, V(0, 0, 1))
        tapes.append(lib.box(cc, size, R))
    m.add("uhf-roots", "body", TAPE_K, lib.merge(roots))
    m.add("uhf-tapes", "body", TAPE_W, lib.merge(tapes))
    if camera:
        camera_port(m, height)
    return m


def camera_port(m, height):
    """WEBERSAT's colour CCD camera looking out of the +Y side through the extra tray, with the two horizon photocells beside the lens."""
    y = W0 + PT
    zc = height / 2 - 0.040
    m.add("camera-bezel", "body", TAPE_K, lib.frustum((0, y - 0.004, zc), (0, y + 0.006, zc), 0.020, 0.020, 16))
    m.add("camera-lens", "body", "#3C4A5C", lib.frustum((0, y + 0.006, zc), (0, y + 0.014, zc), 0.013, 0.011, 16))
    m.add("photocells", "body", TAPE_K, lib.merge([lib.box((sx * 0.032, y + 0.003, zc), (0.010, 0.012, 0.010)) for sx in (-1, 1)]))


def build():
    return craft("amsat-microsat")
