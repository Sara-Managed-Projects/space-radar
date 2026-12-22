"""ORBCOMM Generation 2 (OG2), FM108 to FM118 in today's catalogue: forge #174 (families), #57.

Metres, the app's axes for a satellite: the Earth face on +Z with the lattice antenna boom, the one wing out of +X, its cells on +Y.

PUBLISHED: Sierra Nevada Corporation's SN-100A bus, Argon ST's payload, 172 kg at launch, 400 W, ORBCOMM's messaging service and
ship AIS (Wikipedia's OG2 infobox); a single deployable array of three panels (Spaceflight101, as quoted).
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved; nothing of them is in the file; re-cited 22 Dec 2026 to the copies SatNews
prints instead of a copy on a site whose terms forbid reuse): SNC's 2015 rendition 'ORBCOMM Generation 2' (SatNews, 2016-03-07): a
near-cubic body in copper-gold foil with a pale face and grey fittings at its corners; one wing of three square dark panels in light
frames hinged in a row from one edge; a long open lattice tube, a mesh of crossing wires, standing out of the Earth face from a round
grille. SpaceX's photograph of the eleven craft stacked on their dispenser (SatNews, 2016-03-07): copper foil, the stowed wing's white
back with grey lines folded over one face, a white radiator square with a small gold disc on another.
OURS (not published): the body's 0.76 x 0.70 x 0.62 m, the panels' 0.74 m square, the boom's 3.2 m and its 0.13 m radius, the
mesh's count of strands and turns, every fitting's size.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "orbcomm-og2"
BX, BY, BZ = 0.76, 0.70, 0.62
WHITE = "#E4E6E3"
GREY = "#9AA1AB"
DARK = "#2A2D33"
WIRE = "#B9BEC6"


def lattice(m, base, length, r0, r1, strands=6, turns=4.0, seg_per_turn=8):
    """The boom: two sets of helical wires wound opposite ways (a diamond mesh), rings at its ends."""
    t = []
    nseg = int(turns * seg_per_turn)
    for hand in (-1, 1):
        for k in range(strands):
            pts = []
            for i in range(nseg + 1):
                f = i / nseg
                a = 2 * math.pi * (k / strands + hand * turns * f)
                r = r0 + (r1 - r0) * f
                pts.append(V(base) + V(r * math.cos(a), r * math.sin(a), length * f))
            for p, q in zip(pts[:-1], pts[1:]):
                t.append(rod(p, q, 0.005, 3))
    m.add("vhf-boom", "body", WIRE, merge(t))
    m.add("boom-ring", "body", GREY, merge([torus(V(base) + V(0, 0, length * f), (0, 0, 1), r0 + (r1 - r0) * f, 0.01, 20, 4) for f in (0.0, 1.0)]))


def build():
    m = Model("orbcomm-og2")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXYzZ", seed=5, panels=(2, 2))
    # the white radiator on -Y, a grey frame round it, a dark port
    el, st = flib.flush_field((0, -BY / 2, 0), (1, 0, 0), (0, 0, 1), BX, BZ, 1, 1, margin=0.11)   # faces -Y, one plane
    m.add("radiator", "body", WHITE, el)
    m.add("y-face", "body", "#C9A24A", st)
    m.add("port", "body", "#C9A24A", frustum((0.12, -BY / 2, 0.08), (0.12, -BY / 2 - 0.01, 0.08), 0.03, 0.03, 12))
    # grey fittings at the corners (the separation interface, sensors) and the yellow-gold edge brackets
    m.add("corner-fittings", "body", GREY, merge([box((sx * (BX / 2 - 0.04), sy * (BY / 2 - 0.04), sz * (BZ / 2 + 0.012)), (0.07, 0.07, 0.024))
                                                 for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]))
    # the sky face: the launch adapter ring, a GPS patch, the star tracker
    m.add("adapter", "body", DARK, frustum((0, 0, -BZ / 2 - 0.004), (0, 0, -BZ / 2 - 0.05), 0.17, 0.16, 20, caps=False))
    m.add("adapter-ring", "body", GREY, torus((0, 0, -BZ / 2 - 0.05), (0, 0, 1), 0.165, 0.01, 20, 4))
    m.add("gps", "body", WHITE, box((-0.24, 0.2, -BZ / 2 - 0.012), (0.08, 0.08, 0.02)))
    tracker(m, (-0.2, BY / 2 + 0.004, -0.18), (0, 1, -0.5), up=(0, 0, 1), r=0.03)
    # the Earth face: the boom's base plate, the AIS and messaging antennas beside it, a thruster
    m.add("boom-base", "body", DARK, frustum((0, 0, BZ / 2 + 0.004), (0, 0, BZ / 2 + 0.06), 0.16, 0.15, 20))
    lattice(m, (0, 0, BZ / 2 + 0.06), 3.2, 0.15, 0.11)
    m.add("whip", "body", WHITE, merge([rod((sx * 0.3, sy * 0.28, BZ / 2 + 0.004), (sx * 0.5, sy * 0.42, BZ / 2 + 0.55), 0.006, 4) for sx, sy in ((1, 1), (-1, -1))]))
    m.add("patch", "body", WHITE, box((0.26, -0.22, BZ / 2 + 0.012), (0.14, 0.14, 0.016)))
    # the one wing: three square panels from the +X face, cells on +Y
    flib.array_wing_flush(m, 1, BX / 2, 3, 0.74, 0.74, (6, 6), yoke=0.12, gap=0.03, cell_col="#2C3F86", frame_col="#C9CED4", back_col="#4A505A",
                          line_col="#8C96B0", sada_col=DARK, z=0.0, thick=0.03)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#8E959F"): GREY, (None, "#4A505A"): DARK, (None, "#1E2025"): DARK,
                       (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
