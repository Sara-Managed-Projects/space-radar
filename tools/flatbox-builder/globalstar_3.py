"""Globalstar's replenishment satellites (the "Globalstar 2-R" mission, HIBLEO-4 replacements; MDA Space prime, the 500 kg bus a
tailored Rocket Lab Lightning platform), the first eight launched together on a Falcon 9 on 2026-08-16 UTC (2026-185, M098 to M106).

Metres, the app's axes: +Z the Earth face (the payload's antenna arrays), +X the wing axis (the wings fold onto the +/-X ends for
launch), +Y the side the cells face. The origin is the body's centre.

PUBLISHED: about 500 kg each, a tailored Rocket Lab Lightning bus built in Long Beach with Rocket Lab's own solar arrays, reaction
wheels and software, payload, integration and test by MDA Space in Montreal; 17 ordered in 2022, eight on the first launch
(MDA Space release 2026-08-16; Rocket Lab release 2026-08-16; Via Satellite 2022-02-24); deployable solar arrays, C-to-S and L-to-C
transponders, 15 years, 1,414 km at 52 degrees, raised from a 680 to 700 km insertion orbit (Gunter's Space Page, globalstar-2r;
FCC SAT-MOD-20230804-00192 and the 2026 STA as summarised in press). CelesTrak SATCAT: 2026-185A..H, launched 2026-08-16 from AFETR.
No dimensions are published.
READ OFF PICTURES, LOOKED AT ONLY: MDA Space's photograph of the satellites in its Montreal plant (on its launch release; also used by
SpaceQ and Via Satellite) -- a box in bright gold blanket, a stack of four folded panels (silver-black backs, white edge rails, hinge
fittings) on each end, two square units under red covers marked Busek one above the other on a broad face, a person for scale;
SpaceX's webcast frame of the deployment (SpaceQ, credit SpaceX) -- the same two square units with round centres on a gold face,
black-wrapped faces with gold trim, a bare silver deck with fittings (the dispenser side), two silver posts with flanged tops;
Rocket Lab's render (Gunter's Space Page, credit Rocket Lab) -- black faces with gold edges, two wings of four panels each with
silver frames and blue cells laid like bricks, and on the Earth face a cluster of copper hexagonal elements and a dark hexagonal
array beside it.
OURS (not published): every size (the body 1.4 x 1.05 x 1.0 m and the 0.95 m square panels, scaled off the plant photograph's person
and the stack), the arrays' element counts and sizes, taking the Busek units for the Hall thrusters, the C-band feeder horns, the
star trackers, the posts' use, which face is which, the wings' 2 x 2 fold.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "globalstar-3"
flib.FLUSH_TRACKER = True  # the no-coplanar rule: flush star-tracker lenses
BX, BY, BZ = 1.4, 1.05, 1.0
SILVER = "#C3C8CF"
ALU = "#9DA4AE"
DARK = "#24272D"
COPPER = "#C07A45"
COPPER_D = "#8A5232"
CELL = "#2A4A8C"
WHITE = "#E6E8E6"
GOLD = ("#C9A24A", "#D6B25C")
BLACK = ("#2A2D34",)
PANEL = 0.95


def hexgrid(rings, pitch):
    """Centres of a hexagonal cluster of `rings` rings round one element (axial coordinates), in a plane (a, b)."""
    out = []
    for q in range(-rings, rings + 1):
        for r in range(max(-rings, -q - rings), min(rings, -q + rings) + 1):
            out.append((pitch * (q + r / 2), pitch * r * math.sqrt(3) / 2))
    return out


def wing(m, sgn):
    """One wing out of the +/-X end: a short drive and yoke, then a 2 x 2 fold of square panels, silver frames, cells like bricks on +Y."""
    x0 = sgn * BX / 2
    m.add("sada", "body", DARK, frustum((x0, 0, 0), (x0 + sgn * 0.12, 0, 0), 0.09, 0.075, 12))
    xe = x0 + sgn * 0.38
    for k in (-1, 1):
        m.add("yoke", "body", ALU, rod((x0 + sgn * 0.12, 0, 0), (xe, 0, k * PANEL * 0.7), 0.02, 6))
    m.add("yoke", "body", ALU, rod((xe, 0, -PANEL * 0.9), (xe, 0, PANEL * 0.9), 0.018, 6))
    gap = 0.03
    tiles, frames, backs, bands = [], [], [], []
    for i in range(2):
        xc = xe + sgn * (gap + PANEL / 2 + i * (PANEL + gap))
        for j in (-1, 1):
            zc = j * (PANEL + gap) / 2
            frames.append(box((xc, 0, zc), (PANEL, 0.025, PANEL), faces="xXzZY"))
            backs.append(box((xc, 0, zc), (PANEL, 0.025, PANEL), faces="y"))
            rows, per = 8, 6
            bd = 0.05
            ch = (PANEL - 2 * bd) / rows
            cw = (PANEL - 2 * bd) / per
            for a in range(rows):
                off = 0.5 * cw if a % 2 else 0.0
                for b in range(per):
                    x = xc - PANEL / 2 + bd + off + cw * (b + 0.5)
                    if abs(x - xc) > PANEL / 2 - bd - cw * 0.45:
                        continue
                    tiles.append(grid((x, 0.0175, zc - PANEL / 2 + bd + ch * (a + 0.5)), (0, 0, 1), (1, 0, 0), ch - 0.014, cw - 0.012))
            # the white bands across each panel (the strings' busbars, as the render shows)
            bands.append(box((xc, 0.0205, zc), (PANEL - 0.06, 0.006, 0.03), faces="xXzZY"))
            bands.append(box((xc, 0.0205, zc + j * PANEL * 0.25), (PANEL - 0.06, 0.006, 0.02), faces="xXzZY"))
        if i == 0:
            m.add("hinge", "body", DARK, merge([box((xc + sgn * (PANEL / 2 + gap / 2), 0, z), (gap + 0.03, 0.04, 0.07)) for z in (-0.7, -0.25, 0.25, 0.7)]))
    m.add("panel-frame", "body", SILVER, merge(frames + bands))
    m.add("panel-back", "body", DARK, merge(backs))
    m.add("solar-panel", "solar-panel", CELL, merge(tiles))


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.06, BY - 0.06, BZ - 0.06)))  # well inside the crinkled blankets
    # --- blankets: gold on the ends and the zenith face, black (gold-trimmed) on the sun-side face, gold round the Earth face's rim
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), GOLD, faces="xXz", seed=3, cut=0.16, crinkle=0.016)
    blanket(m, "blanket-black", (0, BY / 2 + 0.01, 0), (0, 0, 1), (1, 0, 0), BZ, BX, BLACK, seed=11, cut=0.2, crinkle=0.01, panels=(1, 2), seams=False)
    trim = [box((sx * (BX / 2 + 0.01), BY / 2 + 0.028, 0), (0.035, 0.012, BZ + 0.02)) for sx in (-1, 1)]
    trim += [box((0, BY / 2 + 0.028, sz * (BZ / 2 + 0.01)), (BX + 0.02, 0.012, 0.035)) for sz in (-1, 1)]
    trim += [box((sx * (BX / 2 + 0.01), 0, sz * (BZ / 2 + 0.01)), (0.03, BY, 0.03)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("trim", "foil", GOLD[1], merge(trim))
    # the dispenser side (-Y): a bare silver deck, its four separation fittings and a few boxes
    m.add("deck", "body", SILVER, box((0, -BY / 2 - 0.01, 0), (BX, 0.02, BZ)))
    lugs(m, "sep-fitting", [(sx * 0.5, -BY / 2 - 0.02, sz * 0.34) for sx in (-1, 1) for sz in (-1, 1)], (0, -1, 0), size=(0.1, 0.1, 0.06), colour=ALU)
    m.add("deck-unit", "body", ALU, merge([box((-0.15, -BY / 2 - 0.05, 0.05), (0.32, 0.06, 0.18)), box((0.25, -BY / 2 - 0.04, -0.2), (0.2, 0.04, 0.14)),
                                            box((0.05, -BY / 2 - 0.035, 0.32), (0.45, 0.03, 0.06))]))
    m.add("deck-unit", "body", DARK, merge([frustum((x, -BY / 2 - 0.02, -0.28), (x, -BY / 2 - 0.07, -0.28), 0.05, 0.05, 10) for x in (-0.3, 0.0)]))

    # --- the zenith face (-Z): the two square thruster units one above the other (Hall thrusters, ours), two silver posts, trackers
    for x in (-0.12, 0.2):
        c = V(x, -0.05, -BZ / 2 - 0.03)
        m.add("thruster", "body", SILVER, box(c + V(0, 0, -0.02), (0.17, 0.17, 0.07)))
        m.add("thruster-ring", "body", ALU, frustum(c + V(0, 0, -0.055), c + V(0, 0, -0.075), 0.06, 0.06, 14))
        m.add("thruster-core", "body", DARK, frustum(c + V(0, 0, -0.075), c + V(0, 0, -0.083), 0.035, 0.035, 12))
    for x in (-0.55, 0.55):
        b = V(x, 0.35, -BZ / 2 - 0.02)
        m.add("post", "body", SILVER, frustum(b, b + V(0, 0, -0.28), 0.025, 0.025, 10))
        m.add("post", "body", SILVER, frustum(b + V(0, 0, -0.28), b + V(0, 0, -0.31), 0.045, 0.045, 10))
    tracker(m, (-0.5, -0.35, -BZ / 2 - 0.02), (-0.3, -0.4, -1), up=(1, 0, 0), r=0.035)
    tracker(m, (0.5, -0.35, -BZ / 2 - 0.02), (0.3, -0.4, -1), up=(1, 0, 0), r=0.035)

    # --- the Earth face (+Z): a white panel, the copper hexagonal cluster (the S-band transmit array, ours), the dark hexagonal array
    # beside it (the L-band receive array, ours), two small C-band feeder horns, a gold rim
    zf = BZ / 2
    m.add("payload-deck", "body", WHITE, box((0, 0, zf + 0.01), (BX - 0.1, BY - 0.1, 0.02)))
    blanket(m, "blanket", (0, 0, zf + 0.004), (1, 0, 0), (0, 1, 0), BX + 0.02, BY + 0.02, GOLD, seed=21, cut=0.3, crinkle=0.006, panels=(1, 1), seams=False)
    cu = V(0.3, 0.0, zf + 0.02)
    cells = hexgrid(4, 0.1)
    m.add("s-array", "body", COPPER, merge([prism(cu + V(a, b, 0.02), (0, 0, 1), 6, 0.084, 0.06, start=(1, 0, 0)) for a, b in cells]))
    m.add("s-array-base", "body", COPPER_D, prism(cu, (0, 0, 1), 6, 0.9, 0.02, start=(0, 1, 0)))
    dk = V(-0.38, 0.0, zf + 0.02)
    m.add("l-array-base", "body", ALU, box(dk + V(0, 0, 0.01), (0.56, 0.62, 0.02)))
    m.add("l-array", "body", "#33373F", merge([prism(dk + V(a, b, 0.016), (0, 0, 1), 6, 0.075, 0.016, start=(0, 1, 0)) for a, b in hexgrid(3, 0.08) if abs(b) < 0.27 and abs(a) < 0.25]))
    for y in (-0.42, 0.42):
        b = V(-0.6, y, zf + 0.02)
        m.add("c-horn", "body", SILVER, frustum(b, b + V(0, 0, 0.05), 0.04, 0.04, 12))
        m.add("c-horn", "body", COPPER_D, frustum(b + V(0, 0, 0.05), b + V(0, 0, 0.15), 0.035, 0.065, 12, caps=False))
    m.add("radiator", "body", WHITE, merge([box((sx * (BX / 2 - 0.06), 0, zf + 0.035), (0.06, BY - 0.2, 0.02)) for sx in (-1, 1)]))

    # --- the folded-panel hinges' brackets on the ends, then the wings
    for sx in (-1, 1):
        lugs(m, "hold-down", [(sx * (BX / 2 + 0.02), y, z) for y in (-0.38, 0.38) for z in (-0.38, 0.38)], (sx, 0, 0), size=(0.07, 0.07, 0.05), colour=ALU)
        wing(m, sx)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): ALU, (None, "#1A2230"): DARK, (None, "#8E959F"): ALU,
                       (None, "#33373F"): DARK, (None, "#1C1E22"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
