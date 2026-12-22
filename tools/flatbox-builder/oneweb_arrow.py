"""OneWeb's first-generation satellite (Airbus OneWeb Satellites' Arrow platform), every catalogue record named ONEWEB: public #1001.

REDRAWN 22 Dec 2026 (the owner's licence rule): the earlier file's layout was read off pictures on a site whose terms forbid reuse, so
this is a new drawing from open pictures only:
  * ISRO, 'LVM3 M2, OneWeb India-1 campaign 16' (Wikimedia Commons, GODL-India: use and adaptation allowed with attribution): 36 flight
    satellites on their dispenser, Earth faces out. READ OFF IT: a box framed in bright metal; on its Earth face a gold-foil deck carrying
    the Ku-band user antenna as two fans of eight ribbed silver slats, each fan narrow at one end and spread at the other; under it two
    gold Ka-band gateway dishes on gimbals; the solar wings stowed as near-black panels with gold-taped edges on the box's sides.
  * NASA/Kim Shiflett, 'KSC-20170316-PH_KLS01_0007' (Wikimedia Commons, public domain: a NASA photograph): a scale model of the craft at
    the Florida factory's ground-breaking. READ OFF IT: the deployed layout: a gold-foil box, a pale silver radiator on each face a wing
    comes out of, each wing ONE panel on a long thin boom, the slat fans on the Earth face, a gateway dish on a gimbal arm at its edge.
PUBLISHED (Wikipedia 'Eutelsat OneWeb', read 2026-12-22): built by OneWeb Satellites, Airbus's joint venture with OneWeb; about 150 kg
(first planned at 125 kg, then '140 kg-satellites'); Ku-band user beams and Ka-band gateway links (Wikipedia, same article).
OURS (read off the two pictures, no dimensions of the craft being published in an open source): the box 1.0 x 1.05 x 0.9 m, each slat
0.56 x 0.11 m, each fan's spread of 38 degrees, the dishes' 0.36 m, each wing's single panel 1.25 x 0.9 m on a 0.55 m boom.
Metres, the app's axes for a satellite: +Z the Earth face, +X the wing axis, the cells to +Y.
No coplanar layers: slots, cells, tiles and seams are cut from their faces (flib.flush_field, flib.array_wing_flush).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "oneweb"
BX, BY, BZ = 1.0, 1.05, 0.9
FRAME = "#C7CCD2"
RAD = "#D8DCE0"
SLAT = "#C9CDD3"
SLOT = "#4A4F57"
DARK = "#22252B"
CELL = "#1D2030"
GOLD = "#C9A24A"
DISH = "#C9A85A"


def slat(m, c, along, up, length=0.56, height=0.11, thick=0.03):
    """One ribbed slat of the user antenna: a thin bright plate standing on edge, a row of dark slots cut flush in each face."""
    along, up = unit(V(along)), unit(V(up))
    n = np.cross(along, up)
    R = np.column_stack([along, up, n])
    m.add("slat-edge", "body", SLAT, box(c, (length, height, thick), R, faces="xXyY"))
    for s in (-1, 1):
        slots, rib = flib.flush_field(c + n * (s * thick / 2), along * s, up, length, height, 12, 1, margin=0.018, gap=0.014)
        m.add("slat-slots", "body", SLOT, slots)
        m.add("slat-face", "body", SLAT, rib)


def fan(m, x0, flip, z0):
    """Eight slats on the Earth deck, narrow at one end (y = -0.42 * flip) and spread at the other, each leaned a little outward."""
    for k in range(8):
        f = (k - 3.5) / 3.5
        a = math.radians(19 * f)
        along = V(math.sin(a), flip * math.cos(a), 0)
        root = V(x0 + 0.07 * f, -flip * 0.27, z0)
        lean = math.radians(14 * f)
        side = unit(np.cross(V(0, 0, 1), along))
        up = unit(V(0, 0, 1) * math.cos(lean) + side * math.sin(lean))
        slat(m, root + along * 0.28 + up * 0.06, along, up)
    m.add("fan-foot", "body", FRAME, box((x0, -flip * 0.29, z0 + 0.01), (0.2, 0.05, 0.02)))


def build():
    m = Model(FILE_ID)
    # the box: gold blanket on the Y faces and the sky face, the bright frame on its edges
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="yYz", seed=11, panels=(2, 2))
    edges = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            edges.append(box((sx * BX / 2, sy * BY / 2, 0), (0.04, 0.04, BZ + 0.04)))
        for sz in (-1, 1):
            edges.append(box((sx * BX / 2, 0, sz * BZ / 2), (0.04, BY, 0.04)))
    for sy in (-1, 1):
        for sz in (-1, 1):
            edges.append(box((0, sy * BY / 2, sz * BZ / 2), (BX, 0.04, 0.04)))
    m.add("frame", "body", FRAME, merge(edges))
    # the two wing faces: a pale silver radiator of tiles, cut flush, inside a gold border
    for sx in (-1, 1):
        tiles, lines = flib.flush_field((sx * (BX / 2 + 0.004), 0, 0), (0, sx, 0), (0, 0, 1), BY - 0.06, BZ - 0.06, 4, 4, margin=0.05, gap=0.012)
        m.add("radiator", "body", RAD, tiles)
        m.add("radiator-lines", "body", "#A9AEB5", lines)
        # hold-down cups for the stowed panel at the corners
        m.add("holddowns", "body", FRAME, merge([box((sx * (BX / 2 + 0.03), sy * (BY / 2 - 0.08), sz * (BZ / 2 - 0.08)), (0.05, 0.06, 0.06))
                                                 for sy in (-1, 1) for sz in (-1, 1)]))
    # the Earth face: a gold-foil deck inside the frame, the two slat fans, small TT&C patches
    flib.blanket(m, "deck-foil", (0, 0, BZ / 2 + 0.006), (1, 0, 0), (0, 1, 0), BX - 0.04, BY - 0.04, FOIL_GOLD, seed=19, panels=(2, 2))
    zd = BZ / 2 + 0.02
    fan(m, -0.24, 1, zd)
    fan(m, 0.24, 1, zd)
    m.add("ttc", "body", "#E6E7E2", merge([box((sx * 0.4, 0.44, zd + 0.01), (0.09, 0.09, 0.02)) for sx in (-1, 1)]))
    # the two Ka gateway dishes on gimbals at the Earth face's -Y edge
    for sx in (-1, 1):
        base = V(sx * 0.27, -BY / 2 - 0.06, BZ / 2 - 0.12)
        m.add("dish-bracket", "body", FRAME, box(base + V(0, 0.04, 0), (0.12, 0.1, 0.08)))
        flib.gimbal_dish(m, "gateway", base + V(0, 0, 0.04), (0, -0.25, 1), 0.18, 0.06, arm=0.22, dish_col=DISH, back_col="#B9BEC6", arm_col=DARK)
    # the sky face: the separation fittings, the Hall thruster's plate with its ring, two star trackers
    m.add("sep-fittings", "body", FRAME, merge([frustum((sx * 0.35, sy * 0.38, -BZ / 2 - 0.006), (sx * 0.35, sy * 0.38, -BZ / 2 - 0.06), 0.04, 0.035, 10)
                                                for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("thruster-plate", "body", "#9AA1AB", box((0, -0.2, -BZ / 2 - 0.015), (0.3, 0.3, 0.02)))
    m.add("thruster", "body", DARK, frustum((0, -0.2, -BZ / 2 - 0.025), (0, -0.2, -BZ / 2 - 0.07), 0.07, 0.07, 18, caps=False))
    m.add("thruster-ring", "body", "#E6E7E2", torus((0, -0.2, -BZ / 2 - 0.07), (0, 0, 1), 0.055, 0.012, 18, 4))
    m.add("thruster-pole", "body", "#B9BEC6", disc((0, -0.2, -BZ / 2 - 0.05), (0, 0, -1), 0.03, 12))
    for sx in (-1, 1):
        flib.tracker_clear(m, (sx * 0.3, 0.3, -BZ / 2 - 0.01), (sx * 0.3, 0.3, -1), up=(1, 0, 0), r=0.03)
    # the two wings: a drive, a long thin boom and ONE panel each (the model's layout), cells on +Y, gold-taped edges
    for s in (-1, 1):
        flib.array_wing_flush(m, s, s * (BX / 2 + 0.01), 1, 1.25, 0.9, (8, 12), yoke=0.55, gap=0.03, cell_col=CELL, frame_col=FRAME, back_col="#2E3138",
                              line_col="#6E7686", sada_col=DARK, z=0.0, thick=0.025, sada_r=0.07)
    # 13 colours on purpose: the near-blacks to DARK, the small greys to the frame's metal, the wing's lines to the slots' grey
    fold = {"#1E2025": DARK, "#2E3238": DARK, "#2A2D33": DARK, "#3A3F48": DARK, "#2E3138": DARK, "#8F97A3": FRAME, "#9AA1AB": FRAME,
            "#E9EBEE": FRAME, "#B9BEC6": FRAME, "#8E959F": FRAME, "#6E7686": SLOT, "#A9AEB5": RAD}
    return palette(m, {(None, k): v for k, v in fold.items()})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
