"""D-Orbit's ION Satellite Carrier (ION SCV-002 to -026 in today's catalogue): forge #174 (families).

Metres, the app's axes for a satellite: the dispensers' doors on the sky face (-Z), the separation ring on +X, the cell panels on +/-Y.

PUBLISHED: a free-flying carrier that releases CubeSats one by one from its own dispensers and changes orbit between releases;
up to 64 CubeSat units, 128 kg of CubeSats or 160 kg of other payload (eoPortal's D-Orbit page, D-Orbit's data sheet); 150 to
160 kg itself (Gunter's Space Page, Wikipedia: 'ION mk01 platform', 'Solar cells, batteries'); three-axis control with wheels and
magnetorquers, optional propulsion up to 1 km/s.
READ OFF PICTURES, LOOKED AT ONLY (D-Orbit's renditions of ION in orbit as eoPortal prints them; not free, in no file): a box of
bare aluminium panels and frame; a big black cell panel on one long face and a second one opposite; a bank of dispensers with gold
and silver doors on the top face; the launcher's separation ring with gold foil inside it on an end face; a gold-foiled horn and
tanks at the corners; small black thruster blocks at the corners; round ports in the bare panels.
WHICH RENDITION: the later, larger ION (SCV-004 on); the first two flights' cube with a face of dispenser doors is not drawn
(SCV-002, the one survivor of that build in the catalogue, wears this one too).
OURS (not published): every size: the 0.96 x 0.82 x 0.78 m box, the panel and cell counts, the dispensers' 2 x 3 bank, the ring's
0.24 m radius, the horn's and the thrusters' sizes.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "ion-scv"
BX, BY, BZ = 0.96, 0.82, 0.78
ALU = "#C3C8CE"
ALU2 = "#A7AEB7"
DARK = "#24272D"
CELL = "#1B1F2B"
GOLD = "#C9A24A"
WHITE = "#E4E6E3"


def build():
    m = Model("ion-scv")
    m.add("structure", "body", ALU2, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    e = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            e.append(box((sx * BX / 2, sy * BY / 2, 0), (0.03, 0.03, BZ + 0.02)))
        for sz in (-1, 1):
            e.append(box((sx * BX / 2, 0, sz * BZ / 2), (0.03, BY, 0.03)))
    for sy in (-1, 1):
        for sz in (-1, 1):
            e.append(box((0, sy * BY / 2, sz * BZ / 2), (BX, 0.03, 0.03)))
    m.add("frame", "body", ALU, merge(e))
    # the two cell panels on +/-Y: a dark substrate, cells in a 10 x 8 grid with two bare strips, cells on +Y and -Y
    for s in (-1, 1):
        c = V(0, s * (BY / 2 + 0.012), 0)
        m.add("panel", "body", DARK, box(c, (BX - 0.04, 0.016, BZ - 0.04), faces="xXyzZ" if s > 0 else "xXYzZ"))
        # the outer face itself cut into the cells, the dark lines between them and the bare strip (flib.flush_field): no layers
        f, W, H = c + V(0, s * 0.008, 0), BX - 0.04, BZ - 0.04
        p = W / 10
        cells, dark = [], []
        for x0, x1, nu in ((-W / 2, -W / 2 + 4 * p, 4), (-W / 2 + 5 * p, W / 2, 5)):
            ce, st = flush_field(f + V((x0 + x1) / 2, 0, 0), V(-s, 0, 0), V(0, 0, 1), x1 - x0, H, nu, 8, margin=0.005, gap=0.01)
            cells.append(ce)
            dark.append(st)
        m.add("solar-panel", "solar-panel", CELL, merge(cells))
        m.add("panel", "body", DARK, merge(dark))
        m.add("panel-strip", "body", "#8E959F", grid(f + V(-W / 2 + 4.5 * p, 0, 0), V(-s, 0, 0), V(0, 0, 1), p, H))
        m.add("panel-clamps", "body", ALU, merge([box(c + V(x, s * 0.012, z), (0.04, 0.012, 0.03)) for x in (-0.44, 0.44) for z in (-0.34, 0.34)]))
    # the dispenser bank on the sky face (-Z): six boxes, gold and silver doors with hinges and a dark latch
    for i in range(3):
        for j in range(2):
            x, y = -0.3 + i * 0.3, -0.17 + j * 0.34
            m.add("dispenser", "body", ALU, box((x, y, -BZ / 2 - 0.08), (0.27, 0.31, 0.16)))
            m.add("door", "body", GOLD if (i + j) % 2 == 0 else "#D1D6DC", box((x, y, -BZ / 2 - 0.165), (0.24, 0.28, 0.01)))
            m.add("latch", "body", DARK, box((x + 0.1, y, -BZ / 2 - 0.172), (0.03, 0.08, 0.008)))
    # the separation ring on +X with gold foil inside it, four ports round it
    rc = V(BX / 2 + 0.005, 0, 0)
    m.add("ring", "body", "#B9A060", frustum(rc, rc + V(0.06, 0, 0), 0.25, 0.25, 32, caps=False))
    m.add("ring-lip", "body", "#B9A060", torus(rc + V(0.06, 0, 0), (1, 0, 0), 0.25, 0.012, 32, 4))
    m.add("ring-foil", "foil", GOLD, frustum(rc, rc + V(0.01, 0, 0), 0.24, 0.24, 28))
    m.add("ring-bolts", "body", DARK, merge([box(rc + V(0.06, 0.25 * math.cos(a), 0.25 * math.sin(a)), (0.02, 0.03, 0.03)) for a in np.linspace(0, 2 * math.pi, 12, endpoint=False)]))
    # -X: bare panel with round ports, a gold-foiled horn at the upper corner, the tanks' foil domes
    m.add("ports", "body", DARK, merge([disc((-BX / 2 - 0.004, y, z), (-1, 0, 0), 0.045, 14) for y, z in ((0.15, 0.1), (0.15, -0.1), (-0.15, 0.1))]))
    m.add("horn", "foil", GOLD, frustum((-BX / 2 - 0.004, -0.22, -0.2), (-BX / 2 - 0.16, -0.22, -0.2), 0.05, 0.1, 18, caps=False))
    m.add("horn-throat", "body", DARK, disc((-BX / 2 - 0.006, -0.22, -0.2), (-1, 0, 0), 0.05, 14))
    m.add("tank-dome", "foil", GOLD, merge([frustum((x, -0.12, BZ / 2), (x, -0.12, BZ / 2 + 0.05), 0.09, 0.07, 16) for x in (-0.2, 0.2)]))
    # Earth face (+Z): S-band patches, a GNSS patch, the star tracker
    m.add("patch", "body", WHITE, merge([box((x, 0.25, BZ / 2 + 0.008), (0.08, 0.08, 0.012)) for x in (-0.3, 0.3)]))
    tracker(m, (0.3, -0.25, BZ / 2 + 0.01), (0.3, -0.4, 1), up=(1, 0, 0), r=0.025)
    # thruster blocks at four corners
    m.add("thrusters", "body", DARK, merge([box((sx * (BX / 2 + 0.02), sy * (BY / 2 - 0.06), sz * (BZ / 2 - 0.06)), (0.04, 0.05, 0.05))
                                            for sx in (-1, 1) for sy in (-1, 1) for sz in (1,)]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#8E959F"): ALU2})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
