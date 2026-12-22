"""Nivelir-L on NPO Lavochkin's Karat-200 bus: COSMOS 2576 (2024) and COSMOS 2588 (2025), the larger Russian low-orbit inspectors.
ILLUSTRATIVE (level 4): no picture of these craft is public. The BUS follows NPO Lavochkin's own renders of Karat-200 craft; the
payload end is ours.

Metres, the app's axes: the bus's long axis along Z, the payload end toward +Z, the two wings along X with their cells toward +Y.
The origin is the middle of the bus.

PUBLISHED: GCAT (J. McDowell): "Nivelir-L", about 500 kg, 3.0 m long, 1.3 m across, "Cyl + 2 Pan"; Gunter's Space Page
(space.skyrocket.de/doc_sdat/nivelir-l.htm): NPO Lavochkin (reportedly), 500 kg for COSMOS 2576 and 2588, a thermal catalytic
hydrazine thruster on the earlier ones; the Karat-200 bus named for COSMOS 2576 (keeptrack.space bus page, typical mass 400 kg, maker
NPO Lavochkin); RussianSpaceWeb (karat5_arka.html): Karat-200 chosen in 2016 for the Arka solar observatory.
READ OFF PICTURES, LOOKED AT ONLY: Roskosmos/NPO Lavochkin renders of Arka on Karat-200 shown on RussianSpaceWeb (arka_2016_1.jpg,
arka_2017_2.jpg): a short prism bus with cut corners in gold blanket, framed silver radiator panels on two faces, small boxes, sensors
and a dark unit on the faces; each wing an open rectangular frame yoke from the bus's side, then three deep-blue panels in line with
pale hinges; the payload stood on the top deck.
OURS (not published): the octagonal section, every size inside GCAT's 3.0 x 1.3 m, the panels 1.0 x 0.75 m (span 9.3 m), the payload
(a silver optical head under a sunshade, a rangefinder, a small steerable dish, a star-tracker pair), the thruster block and adapter.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "karat-200"
A = 1.3                    # across flats (GCAT)
Z0, Z1 = -1.05, 0.55       # the bus's far deck and top deck
WHITE = "#E3E5E2"
OSR = "#C3CAD3"
FRAME = "#8F97A3"
DARK = "#24272E"
CELL = "#22407F"
GOLD2 = FOIL_GOLD[:2]


def octa_faces():
    """The eight faces of the octagonal bus: (normal, along-face direction u) with u x Z = normal... u = Z x n."""
    out = []
    for k in range(8):
        t = 2 * math.pi * k / 8
        n = V(math.cos(t), math.sin(t), 0)
        out.append((k, n, np.cross(V(0, 0, 1), n)))
    return out


def wing(m, sgn, x0, n, pl, pw, z):
    m.add("sada", "body", DARK, frustum((x0, 0, z), (x0 + sgn * 0.12, 0, z), 0.07, 0.06, 10))
    # the open rectangular frame yoke (the renders)
    ya, yb = x0 + sgn * 0.12, x0 + sgn * 0.95
    pts = [V(ya, 0, z - 0.3), V(yb, 0, z - pw * 0.48), V(yb, 0, z + pw * 0.48), V(ya, 0, z + 0.3)]
    m.add("yoke", "body", WHITE, merge([rod(pts[i], pts[(i + 1) % 4], 0.015, 4) for i in range(4)]))
    xs = yb + sgn * 0.04
    for i in range(n):
        xc = xs + sgn * pl / 2
        m.add("panel-frame", "body", WHITE, box((xc, 0, z), (pl, 0.025, pw), faces="xXzZY"))
        m.add("panel-back", "body", DARK, box((xc, 0, z), (pl, 0.025, pw), faces="y"))
        tiles = [grid((xc - pl / 2 + 0.03 + (pl - 0.06) * (b + 0.5) / 4, 0.0135, z - pw / 2 + 0.03 + (pw - 0.06) * (a + 0.5) / 3), (0, 0, 1), (1, 0, 0),
                      (pw - 0.06) / 3 - 0.012, (pl - 0.06) / 4 - 0.012) for a in range(3) for b in range(4)]
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
        if i < n - 1:
            m.add("hinge", "body", FOIL_GOLD[0], merge([box((xs + sgn * (pl + 0.025), 0, z + k * pw * 0.35), (0.06, 0.04, 0.06)) for k in (-1, 1)]))
        xs += sgn * (pl + 0.05)
    return xs


def build():
    m = Model(FILE_ID)
    zc, L = (Z0 + Z1) / 2, Z1 - Z0
    m.add("structure", "body", DARK, prism((0, 0, Z0), (0, 0, 1), 8, A - 0.02, L, start=(1, 0, 0)))
    fw = A * math.tan(math.pi / 8)   # a face's width
    for k, n, u in octa_faces():
        c = n * (A / 2 + 0.01) + V(0, 0, zc)
        if k in (2, 6):
            # +Y and -Y: framed silver radiator panels (the renders), a dark unit on one
            m.add("radiator", "body", OSR, plate([c + u * fw * 0.45 * p + V(0, 0, L * 0.4 * q) for p, q in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 0.02, n))
            m.add("radiator-frame", "body", FRAME, merge([rod(c + n * 0.012 + u * fw * 0.45 * p + V(0, 0, -L * 0.4), c + n * 0.012 + u * fw * 0.45 * p + V(0, 0, L * 0.4), 0.012, 4) for p in (-1, 1)]
                                                          + [rod(c + n * 0.012 - u * fw * 0.45 + V(0, 0, z), c + n * 0.012 + u * fw * 0.45 + V(0, 0, z), 0.01, 4) for z in (-L * 0.4, -L * 0.13, L * 0.13, L * 0.4)]))
        else:
            blanket(m, "blanket", c, u, (0, 0, 1), fw, L, GOLD2, seed=5 + k, cut=0.22, crinkle=0.012, panels=(1, 2))
    blanket(m, "blanket", (0, 0, Z1 + 0.01), (1, 0, 0), (0, 1, 0), A * 0.95, A * 0.95, GOLD2, seed=41, cut=0.25, crinkle=0.01, panels=(1, 1))
    m.add("deck-rim", "body", FRAME, prism((0, 0, Z1 - 0.03), (0, 0, 1), 8, A + 0.02, 0.05, start=(1, 0, 0)))
    # small boxes, sensors and a dark unit on the faces (the renders)
    for k, n, u in octa_faces():
        if k in (1, 4, 7):
            c = n * (A / 2 + 0.05) + V(0, 0, zc - 0.25)
            m.add("face-unit", "body", FRAME, box(c, (0.18, 0.18, 0.14), up_frame(n, (0, 0, 1))))
    m.add("face-unit", "body", DARK, box((-A / 2 - 0.05, 0, zc - 0.45), (0.1, 0.36, 0.22)))
    lugs(m, "lug", [V(A / 2 + 0.01, 0, z) for z in (Z0 + 0.15, Z1 - 0.15)] + [V(-A / 2 - 0.01, 0, z) for z in (Z0 + 0.15, Z1 - 0.15)], (1, 0, 0), colour=DARK)
    harness(m, [(0.3, -A / 2 - 0.02, Z0 + 0.1), (0.3, -A / 2 - 0.02, zc), (0.05, -A / 2 - 0.02, Z1 - 0.1)], r=0.012, colour=WHITE)

    # --- the payload end (ours): a silver optical head under a black sunshade on a short drum, a rangefinder, a small dish, trackers
    zt = Z1 + 0.02
    m.add("payload-drum", "body", OSR, frustum((0.1, 0, zt), (0.1, 0, zt + 0.35), 0.3, 0.3, 20))
    m.add("payload-ring", "body", FRAME, torus((0.1, 0, zt + 0.35), (0, 0, 1), 0.3, 0.015, 20, 4))
    m.add("sunshade", "body", DARK, frustum((0.1, 0, zt + 0.35), (0.1, 0, zt + 0.95), 0.25, 0.27, 20, caps=False))
    m.add("lens", "mirror", "#1A2230", disc((0.1, 0, zt + 0.5), (0, 0, 1), 0.22, 20))
    m.add("rangefinder", "body", WHITE, box((-0.38, 0.2, zt + 0.1), (0.16, 0.14, 0.2)))
    m.add("lens", "mirror", "#1A2230", merge([disc((-0.38, 0.2 + d, zt + 0.201), (0, 0, 1), 0.03, 8) for d in (-0.035, 0.035)]))
    gimbal_dish(m, "dish", (-0.35, -0.3, zt), (-0.3, -0.4, 1), 0.2, 0.06, arm=0.2, dish_col=WHITE, back_col=WHITE, arm_col=DARK, seg=16)
    tracker(m, (0.45, 0.42, zt), (0.4, 0.5, 1), up=(1, 0, 0))
    tracker(m, (0.45, -0.42, zt), (0.4, -0.5, 1), up=(1, 0, 0))
    # --- the far end: adapter ring, a thruster block, a whip pair (the radio)
    m.add("adapter", "body", FRAME, frustum((0, 0, Z0 - 0.01), (0, 0, Z0 - 0.14), 0.42, 0.45, 24, caps=False))
    m.add("adapter-flange", "body", DARK, torus((0, 0, Z0 - 0.14), (0, 0, 1), 0.45, 0.02, 24, 4))
    m.add("tank", "body", OSR, lathe((0, 0, Z0), (0, 0, -1), [(0.1 * math.sin(math.pi / 2 * k / 4), 0.3 * math.cos(math.pi / 2 * k / 4)) for k in range(5)], 18))
    for x, y in ((0.5, 0.2), (-0.5, -0.2), (0.2, -0.5), (-0.2, 0.5)):
        p = V(x, y, Z0 - 0.01)
        m.add("thruster", "body", WHITE, box(p + V(0, 0, -0.04), (0.08, 0.08, 0.08)))
        m.add("nozzle", "body", DARK, frustum(p + V(0, 0, -0.08), p + V(0, 0, -0.15), 0.012, 0.03, 8, caps=False))
    m.add("whip", "body", WHITE, merge([rod((sx * 0.45, 0.45, Z0 + 0.1), (sx * 0.75, 0.75, Z0 - 0.4), 0.006, 4) for sx in (-1, 1)]))

    # --- two wings out of the +X and -X faces at the middle of the bus
    for sgn in (-1, 1):
        wing(m, sgn, sgn * (A / 2 + 0.01), 3, 1.0, 0.75, zc)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#1C1E22"): DARK, (None, "#9AA1AB"): FRAME,
                       (None, "#3A3F48"): DARK, (None, "#1A2230"): DARK, (None, "#B9BEC6"): FRAME, ("body", "#8E959F"): FRAME, (None, "#E8E6DE"): WHITE,
                       (None, "#E9EBEE"): WHITE, ("body", "#C9A24A"): "#C9A24A"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
