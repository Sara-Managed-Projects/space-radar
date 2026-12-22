"""Skykraft (smallsat batch, 22 Dec 2026): the Australian space-based air traffic management satellites built by Skykraft in Canberra
(ADS-B surveillance and VHF voice from orbit), on the part library of tools/stage-builder/lib.py. GCAT's Skykraft 1A-1D (2023-001,
Skykraft's own 'Block II', launched 3 Jan 2023 on a Falcon 9 rideshare with the Skykraft 1 Carrier), Skykraft 3A-3D (2023-084, 'Block III')
and Skykraft 4A-4E (2025-154, the 'Skykraft 4' mission of 23 Jul 2025): one family form.

WHAT MAKES IT SKYKRAFT (written down before building, read off the operator's labelled Block II diagram, its renders and its clean-room photographs):
  1. a FLAT slab body, about a metre long and a fifth of that thick (the satellites fly stacked like trays: the photographs show a stack of
     white slabs), white side panels dotted with small black squares, a pale-green circuit-board deck on the space-facing side with
     orange PEEK hold-down blocks and round stack cups at the corners;
  2. ONE big deployable solar array: a near-square panel of about 10 x 9 cells, hinged on the deck near the front long edge and standing up
     almost upright, leaning back over the deck (the diagram's 'Deployable solar array');
  3. four long booms out of the lower corners, each ending in a big crossed-dipole turnstile of yellow tape elements (the 'VHF antennas',
     voice to and from aircraft); with them the 6 m span the operator quotes;
  4. small crossed ADS-B antennas: one on a dark mast under the Earth face, more on short booms off the lower edges (the 'ADS-B antennas');
  5. a small green S-band patch board on a long face, gold square spiral antennas on the side panels, and a thin deck tray with a slot
     standing out past one long side.
Pictures, looked at only (nothing traced or shipped; all Skykraft's, all rights reserved unless stated):
  - 'Skykraft's Block II ATM Satellite' labelled diagram and 'Rendition of Skykraft's Block II ATM Satellites deployed in LEO' (credit Skykraft),
    in AirlineGeeks, 6 Jan 2023, airlinegeeks.com/2023/01/06/skykraft-launches-first-air-traffic-management-satellites/ : the whole form;
  - 'Skykraft's satellites orbiting above Australia, illustration by Tony Bela' (credit Skykraft), Airways New Zealand media statement
    'Skykraft and Airways partner to test space-based air traffic management service' (airways.co.nz): the same form from three angles;
  - the Skykraft ATM render in Defence Connect, 12 Jan 2023 ('Locally designed and built Skykraft satellites now operational'): ditto;
  - 'The 300kg payload stack in the Skykraft clean room' (Skykraft, May 2022), Australian Defence Magazine 'Australian space company set to
    launch': the slab stack, white panels, black squares, green deck, booms stowed on top, orange blocks;
  - the stack photograph in create digital (Engineers Australia), 30 Aug 2023, 'Enhancing air traffic management services with spacecraft':
    the same stack sharper, the gold spiral antennas, the stowed booms with copper fittings, the panel and side detail;
  - 'Skykraft Block III satellites in the clean room before shipping to US' (Skykraft), Australian Defence Magazine: the same slab stack;
  - 'Image of deployment, captured at T+1:44:07' (Skykraft 4 on the TRACERS Falcon 9, Skykraft press release via EIN Presswire, Aug 2025):
    the 2025 stack is again a pile of flat layers with stowed booms; no picture shows a 2025 craft deployed;
  - Space Australia 'Using satellites to improve air traffic control coverage' (2021-22): the earlier pink-anodised development bus with
    gold foil and folded boom truss (Skykraft); looked at for the boom fittings only, it is not the flying form.
Sizes: '[the spacecraft] weigh about 80 kilos, and when all of the antennas are deployed, they're about 6 metres across' (CEO Michael Frater,
Australian Space Agency, 'The hidden ingredient managing air traffic from space', 2025, as quoted in its search summary; the page itself refused
our reader); the 300 kg five-object stack (Skykraft's own launch release, 4 Jan 2023, skykraft.com.au) and GCAT's 100 kg carrier + 50 kg each;
'opened to roughly the size of a small car' (AirlineGeeks, above). GCAT's 0.6 x 0.1 x 0.6 m is flagged as a guess there ('?'), so not used.
WHAT IS OURS: the body's 1.00 x 0.62 x 0.20 m (from the stack photographs: a slab about three times as long as a layer is thick on the near face,
the long face about five times; with 80 kg that is a 0.6 g/cm3 craft, usual for a microsatellite), the panel's 0.86 x 0.78 m and 20-degree lean,
the cell count, the booms' 1.80 m and the turnstile arms' 0.72 m (the span comes out 4.6 m along the body and 5.0 m across the diagonal turnstiles in plan, near the quoted 6 m; longer booms would outrun the renders' proportions), the ADS-B crosses' count and size,
the tray's size and the slot, the black squares' layout and the spiral antennas' places. The diagram's colours are kept for the booms (slate)
and the cells (dark blue); the photographs' for the white panels, green deck and orange blocks.
Metres, the app's axes for a satellite: the Earth face (ADS-B mast) is +Z, the deck with the solar array is -Z, the long axis is X, the array's
cells face +Y (and a little up, -Z).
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
from aprizesat import flat_face  # noqa: E402

FILE = "skykraft"

WHITE = "#E9EAE6"       # the white side panels
NADIR = "#C9CCCF"       # the Earth face: bare aluminium
BLACK = "#1B1D21"       # the small black squares, feet
DECK = "#B9D3A6"        # the pale-green FR4 deck
PEEK = "#D99A45"        # orange PEEK hold-down blocks
COPPER = "#B86F3E"      # boom root fittings and hinges
BOOM = "#55627A"        # the slate boom tubes (the diagram)
TAPE = "#D4B23A"        # the yellow tape-spring antenna elements
CELL = "#1C2C58"        # the array's cells
PANEL = "#2E4F8F"       # the array's blue substrate rim
GOLD = "#C9A048"        # the square spiral antennas
SBAND = "#3E8A4E"       # the S-band patch board
ALU = "#A9AEB4"         # cups, hubs, brackets

BX, BY, BZ = 1.00, 0.62, 0.20     # body: long axis, short axis (+Y the array's side), thickness (Earth +Z)
PW, PH, LEAN = 0.86, 0.78, 20.0   # the array: along X, up its face, lean back from upright (degrees)
BOOM_L, ARM = 1.80, 0.72          # VHF booms and one turnstile arm


def side_faces(m):
    """The four side faces, each one plane cut into white, black squares, gold spiral squares and the S-band board's footprint."""
    put = {}
    # (normal, u along the face, half-length) ; v is -Z (up, toward the deck)
    faces = (((0, 1, 0), BX / 2), ((0, -1, 0), BX / 2), ((1, 0, 0), BY / 2), ((-1, 0, 0), BY / 2))
    ev = BZ / 2
    for n, eu in faces:
        n = V(n)
        v = V(0, 0, -1)
        u = np.cross(v, n)
        c = n * (BY / 2 if abs(n[1]) else BX / 2)
        rects = []
        long = abs(n[1]) > 0
        # black squares: a row near the deck edge and a scatter lower down (the photographs)
        xs = (-0.42, -0.30, -0.17, 0.05, 0.21, 0.37) if long else (-0.22, -0.08, 0.10, 0.23)
        for k, x in enumerate(xs):
            y = 0.055 if k % 2 == 0 else -0.035
            s = 0.022 if k % 3 else 0.03
            rects.append((x - s / 2, x + s / 2, y - s / 2, y + s / 2, "blk"))
        # a gold spiral antenna square on each face but the S-band one
        if not (long and n[1] > 0):
            gx = -0.12 if long else 0.0
            rects.append((gx - 0.045, gx + 0.045, -0.045, 0.045, "gold"))
        for k, mesh in flat_face(c, u, v, eu, ev, rects).items():
            put.setdefault(k, []).extend(mesh)
    m.add("side-panels", "body", WHITE, lib.merge(put["sub"]))
    m.add("black-squares", "body", BLACK, lib.merge(put["blk"]))
    m.add("spiral-antennas", "body", GOLD, lib.merge(put["gold"]))


def deck_and_base(m):
    """The green deck (-Z) with the tray past the -Y side, the aluminium Earth face (+Z), corner cups, feet and PEEK blocks."""
    z = -BZ / 2
    # the deck plane; the tray continues it at the -Y side over the -X half, a slot in it (the diagram's notch)
    TX0, TX1, TD = -0.48, -0.06, 0.20
    deck = [lib.grid((0, 0, z), (0, 1, 0), (1, 0, 0), BY, BX)]
    ty = -BY / 2 - TD / 2
    # tray top as four pieces round the slot, its under side, its three edges (none faces the body's side face)
    SX0, SX1, SY0, SY1 = -0.36, -0.18, -BY / 2 - 0.15, -BY / 2 - 0.05
    tray_top = [((TX0, SX0), (-BY / 2 - TD, -BY / 2)), ((SX1, TX1), (-BY / 2 - TD, -BY / 2)),
                ((SX0, SX1), (-BY / 2 - TD, SY0)), ((SX0, SX1), (SY1, -BY / 2))]
    for (x0, x1), (y0, y1) in tray_top:
        deck.append(lib.grid(((x0 + x1) / 2, (y0 + y1) / 2, z), (0, 1, 0), (1, 0, 0), y1 - y0, x1 - x0))
    m.add("deck", "body", DECK, lib.merge(deck))
    T = 0.018
    edges = [lib.box(((TX0 + TX1) / 2, ty, z + T / 2), (TX1 - TX0, TD, T), faces="xXy")]
    for (x0, x1), (y0, y1) in tray_top:   # the tray's under side, cut round the slot like its top
        edges.append(lib.grid(((x0 + x1) / 2, (y0 + y1) / 2, z + T), (1, 0, 0), (0, 1, 0), x1 - x0, y1 - y0))
    walls = []
    for a, b in (((SX0, SY0), (SX1, SY0)), ((SX1, SY0), (SX1, SY1)), ((SX1, SY1), (SX0, SY1)), ((SX0, SY1), (SX0, SY0))):
        mid = V((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z + T / 2)
        d = V(b[0] - a[0], b[1] - a[1], 0)
        L = float(np.linalg.norm(d))
        walls.append(lib.grid(mid, lib.unit(d), (0, 0, 1), L, T, both=True))
    # the tray's down-turned lips along its outer and end edges
    lips = [lib.box(((TX0 + TX1) / 2, -BY / 2 - TD + 0.004, z + 0.03), (TX1 - TX0, 0.008, 0.06), faces="xXyYZ"),
            lib.box((TX0 + 0.004, ty, z + 0.03), (0.008, TD - 0.016, 0.06), faces="xXZ"),
            lib.box((TX1 - 0.004, ty, z + 0.03), (0.008, TD - 0.016, 0.06), faces="xXZ")]
    m.add("tray", "body", WHITE, lib.merge(edges + walls + lips))
    # the Earth face
    m.add("earth-face", "body", NADIR, lib.grid((0, 0, BZ / 2), (1, 0, 0), (0, 1, 0), BX, BY))
    # stack cups on the deck corners, feet under the Earth-face corners (5 mm inside the body: no base disc on a face)
    cups, feet, peek = [], [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            x, y = sx * (BX / 2 - 0.035), sy * (BY / 2 - 0.035)
            cups.append(lib.frustum((x, y, z + 0.005), (x, y, z - 0.03), 0.024, 0.024, 12))
            feet.append(lib.frustum((x, y, BZ / 2 - 0.005), (x, y, BZ / 2 + 0.022), 0.02, 0.016, 10))
    # the vertical corner rails of the frame (4 mm proud of both side faces they border)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cups.append(lib.box((sx * (BX / 2 - 0.008), sy * (BY / 2 - 0.008), 0), (0.024, 0.024, BZ - 0.004), faces="xXyY"))
    m.add("stack-cups", "body", ALU, lib.merge(cups))
    m.add("feet", "body", BLACK, lib.merge(feet))
    # PEEK hold-down blocks on the deck (where the stowed booms and the array clamp down)
    for x, y in ((-0.40, -0.22), (-0.12, -0.24), (0.16, -0.22), (0.40, -0.18), (-0.38, 0.05), (0.38, 0.06), (0.0, -0.05)):
        peek.append(lib.box((x, y, z - 0.012), (0.05, 0.035, 0.034), faces="xXyYz"))
    m.add("peek-blocks", "body", PEEK, lib.merge(peek))


def solar_array(m):
    """The one deployable array: hinged on the deck near the +Y edge, leaning back over the deck, cells facing +Y and a little up."""
    a = math.radians(LEAN)
    up = V(0, -math.sin(a), -math.cos(a))           # up the panel's face
    hinge = V(0, BY / 2 - 0.07, -BZ / 2 - 0.035)
    c = hinge + up * (PH / 2 + 0.02)
    for role, col, mesh in lib.cell_panel(c, (1, 0, 0), up, PW, PH, (10, 9), 0.006, PANEL, cell_col=CELL, thick=0.022,
                                          back_col=PANEL, border=0.02, flush=True):
        m.add("array", role, col, mesh)
    # the hinge: a copper block on the deck and two arms up to the panel's foot
    n = np.cross(V(1, 0, 0), up)
    parts = [lib.box((0, hinge[1], -BZ / 2 - 0.012), (0.09, 0.05, 0.034), faces="xXyYz")]
    for x in (-0.03, 0.03):
        parts.append(lib.rod(V(x, hinge[1], -BZ / 2 - 0.02), hinge + up * 0.05 + V(x, 0, 0) - n * 0.02, 0.008, 6))
    # two dampers out at the panel's lower corners
    for x in (-0.36, 0.36):
        parts.append(lib.rod(V(x, hinge[1] - 0.01, -BZ / 2 - 0.005), hinge + up * 0.06 + V(x, 0, 0) - n * 0.016, 0.006, 6))
    m.add("array-hinge", "body", COPPER, lib.merge(parts))


def turnstile(hub, d, arm, r):
    """Two crossed dipoles in the plane square to d, turned 45 degrees: four rods out from the hub."""
    e1, e2 = lib.frame(d)
    rods = []
    for k in range(4):
        t = math.radians(45 + 90 * k)
        w = e1 * math.cos(t) + e2 * math.sin(t)
        rods.append(lib.rod(hub + w * 0.02, hub + w * arm, r, 4))
    return rods


def antennas(m):
    """Four VHF booms with big turnstiles from the lower corners; short ADS-B booms and the ADS-B mast; the S-band board."""
    tubes, roots, hubs, tape = [], [], [], []
    zc = BZ / 2 - 0.04
    for sx in (-1, 1):
        for sy in (-1, 1):
            corner = V(sx * BX / 2, sy * BY / 2, zc)
            az = math.atan2(sy * 0.8, sx * 1.0)
            d = lib.unit(V(math.cos(az), math.sin(az), 0.42))
            roots.append(lib.box(corner - V(sx * 0.02, sy * 0.02, 0), (0.07, 0.07, 0.05)))
            a = corner + d * 0.02
            b = corner + d * BOOM_L
            tubes.append(lib.rod(a, b, 0.012, 8))
            tubes.append(lib.rod(corner + d * (BOOM_L * 0.48), corner + d * (BOOM_L * 0.52), 0.017, 8))   # the boom's mid hinge
            hubs.append(lib.frustum(b - d * 0.03, b + d * 0.03, 0.028, 0.028, 8))
            tape += turnstile(b, d, ARM, 0.007)
    # short ADS-B booms off the lower long edges, small crosses on their ends
    small = []
    for x, sy, az in ((-0.30, 1, 110), (0.30, -1, -70), (-0.15, -1, -115)):
        p0 = V(x, sy * BY / 2, zc)
        d = lib.unit(V(math.cos(math.radians(az)), math.sin(math.radians(az)), 0.45))
        roots.append(lib.box(p0 - V(0, sy * 0.012, 0), (0.04, 0.04, 0.04)))
        b = p0 + d * 0.34
        tubes.append(lib.rod(p0 + d * 0.01, b, 0.008, 6))
        hubs.append(lib.box(b, (0.03, 0.03, 0.03)))
        small += turnstile(b, d, 0.12, 0.005)
    # the ADS-B mast under the Earth face
    mb = V(0.12, -0.05, BZ / 2)
    tip = mb + V(0, 0, 0.24)
    roots.append(lib.frustum(mb - V(0, 0, 0.004), mb + V(0, 0, 0.03), 0.03, 0.022, 10))
    tubes.append(lib.rod(mb + V(0, 0, 0.03), tip, 0.009, 6))
    hubs.append(lib.box(tip, (0.03, 0.03, 0.02)))
    small += turnstile(tip, V(0, 0, 1), 0.12, 0.005)
    m.add("boom-roots", "body", COPPER, lib.merge(roots))
    m.add("booms", "body", BOOM, lib.merge(tubes))
    m.add("hubs", "body", ALU, lib.merge(hubs))
    m.add("vhf-turnstiles", "body", TAPE, lib.merge(tape + small))
    # the S-band patch board on the +Y face, near the +X end, on a small bracket tipped toward the Earth
    y = BY / 2
    br = lib.box((0.36, y + 0.012, 0.01), (0.10, 0.024, 0.07), faces="xXYzZ")
    m.add("sband-bracket", "body", ALU, br)
    m.add("sband", "body", SBAND, lib.box((0.36, y + 0.03, 0.01), (0.085, 0.01, 0.06), faces="xXYzZ"))


def build():
    m = Model("skykraft")
    side_faces(m)
    deck_and_base(m)
    solar_array(m)
    antennas(m)
    return m
