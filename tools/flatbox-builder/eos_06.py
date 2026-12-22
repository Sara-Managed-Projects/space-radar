"""EOS-06 (Oceansat-3, ISRO, on the IRS-1 bus), launched 2022: fourth pass of internal #411.

Metres, the app's axes, kept from the first build: the payload deck and the scatterometer's dish on +Z (the Earth), the wings
along X, the cells to +Y.

PUBLISHED (cited in the registry row, unchanged): 1117 kg, a main platform and a secondary platform of aluminium honeycomb
(eoPortal); OSCAT-3 scans with two conical beams (eoPortal).
READ OFF PICTURES, LOOKED AT ONLY (GODL-India, ISRO, Wikimedia Commons): ISRO's photograph of the craft on the PSLV's fourth
stage, its photograph of the encapsulation and its drawing of the craft deployed: the main platform a box in crinkled gold
blanket with white radiator panels; the secondary platform a deck above it on a short cylinder; on the deck the scatterometer's
dark dish at the top, tilted, its feed a gold square on four spokes, held on a tall gold tower at one edge; the colour camera's
block with a black finned radiator on one side; a tall white radiator at the other edge; on the platform's side a long white horn
and a white disc; two wings of two panels with dark backs on short arms.
OURS (not published): the platform's 1.9 x 1.9 x 1.1 m and the dish's 1.35 m and the panels' 1.7 x 1.6 m (as before), the deck's
height, the tower's, every radiator's, horn's, tracker's and thruster's place and size.
"""
import flib
from flib import *  # noqa: F401,F403
from clib import dish

FILE_ID = "eos-06"
BX, BY, BZ = 1.9, 1.9, 1.1        # the main platform, Z 0..BZ
ZD = 1.55                         # the secondary deck's top
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
FIN = "#15171B"


def build():
    m = Model("eos-06")
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="xXyYzZ", seed=11, cut=0.2, crinkle=0.02)
    # the platform's white radiator panels: two on -Y, one on +Y, each in a grey frame (ISRO's photograph: white plates on the gold)
    for (y, x, w, h) in ((-BY / 2 - 0.065, -0.35, 0.55, 0.7), (-BY / 2 - 0.065, 0.4, 0.4, 0.75), (BY / 2 + 0.065, 0.1, 0.9, 0.6)):  # on the folds
        m.add("radiator", "body", WHITE, box((x, y, BZ / 2 + 0.05), (w, 0.02, h)))
        s = 1 if y > 0 else -1
        m.add("radiator-frame", "body", GREY, merge([box((x + k * w / 2, y + s * 0.006, BZ / 2 + 0.05), (0.025, 0.02, h + 0.02)) for k in (-1, 1)] +
                                                    [box((x, y + s * 0.006, BZ / 2 + 0.05 + k * h / 2), (w + 0.02, 0.02, 0.025)) for k in (-1, 1)]))
    # -X SIDE: the long white horn standing up beside the wing root, flared at its foot, the white disc antenna low down
    hx = -BX / 2 - 0.12
    m.add("horn", "body", WHITE, frustum((hx, -0.35, 0.15), (hx, -0.35, 0.85), 0.08, 0.07, 12))
    m.add("horn-flare", "body", WHITE, frustum((hx, -0.35, 0.15), (hx, -0.35, 0.05), 0.08, 0.13, 12))
    m.add("horn-rings", "body", GREY, merge([torus((hx, -0.35, z), (0, 0, 1), 0.085, 0.008, 12, 4) for z in (0.12, 0.17, 0.22)]))
    m.add("horn-clamp", "body", GREY, merge([box((hx + 0.07, -0.35, z), (0.1, 0.05, 0.04)) for z in (0.4, 0.75)]))
    m.add("disc-post", "body", GREY, frustum((-BX / 2 - 0.01, 0.45, 0.25), (-BX / 2 - 0.12, 0.45, 0.25), 0.04, 0.04, 8))
    m.add("disc", "body", WHITE, disc((-BX / 2 - 0.125, 0.45, 0.25), (-1, 0, 0), 0.17, 20))
    m.add("disc-tip", "body", GREY, frustum((-BX / 2 - 0.125, 0.45, 0.25), (-BX / 2 - 0.2, 0.45, 0.25), 0.03, 0.01, 8))
    # the small sensors on the -X side: two sun sensors and a pair of thin tubes (the render's yellow rods)
    m.add("sun-sensor", "body", "#2E3238", merge([box((-BX / 2 - 0.03, y, 0.95), (0.05, 0.1, 0.08)) for y in (-0.6, 0.15)]))
    m.add("rods", "body", "#D6B25C", merge([rod((-BX / 2, y, 0.6), (-BX / 2 - 0.3, y, 0.6), 0.018, 6) for y in (0.15, 0.3)]))
    # THE FAR END (-Z): the launch adapter ring, four thrusters at the corners, the propellant tank's dome inside the ring
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -0.01), (0, 0, -0.16), 0.5, 0.48, 32, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.16), (0, 0, -1), 0.53, 32, r_in=0.44))
    m.add("tank", "body", "#B9BEC6", frustum((0, 0, -0.01), (0, 0, -0.12), 0.3, 0.18, 16))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.8, sy * 0.8, -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.1), 0.025, 0.045, 8, caps=False))
    # THE SECONDARY PLATFORM: a short central cylinder in amber blanket, four struts, the deck plate wrapped in gold
    m.add("cylinder", "foil", FOIL_AMBER[0], frustum((0, 0, BZ), (0, 0, ZD - 0.05), 0.42, 0.38, 20, caps=False))
    m.add("strut", "body", GREY, merge([rod((sx * 0.8, sy * 0.7, BZ), (sx * 0.55, sy * 0.5, ZD - 0.05), 0.02, 6) for sx in (-1, 1) for sy in (-1, 1)]))
    dc = V(0, -0.05, ZD - 0.025)
    m.add("deck", "body", "#D8DADC", box(dc, (BX + 0.1, BY - 0.2, 0.05)))
    blanket(m, "deck-blanket", dc + V(0, 0, 0.04), (1, 0, 0), (0, 1, 0), BX + 0.1, BY - 0.2, FOIL_GOLD, seed=4, cut=0.2, crinkle=0.012, panels=(2, 2))
    # ON THE DECK. The colour camera's block (OCM-3) at -X: a gold box, its finned black radiator on the outer side, two dark
    # apertures looking down to the Earth (+Z here is the Earth: they look up the deck's normal)
    oc = V(-0.55, -0.35, ZD + 0.27)
    blanket_box(m, "ocm", oc, (0.75, 0.75, 0.5), FOIL_GOLD, faces="XyYZ", seed=21, cut=0.15, crinkle=0.022, panels=(1, 1))
    m.add("ocm-core", "body", DARK, box(oc + V(-0.015, 0, -0.005), (0.70, 0.68, 0.47)))  # 30-50 mm inside the blanket
    m.add("ocm-fin-plate", "body", FIN, box((oc[0] - 0.39, oc[1], oc[2]), (0.03, 0.72, 0.46)))
    m.add("ocm-fins", "body", "#2A2D33", merge([box((oc[0] - 0.46, oc[1], oc[2] - 0.2 + 0.4 * k / 6), (0.12, 0.7, 0.018)) for k in range(7)]))
    m.add("ocm-aperture", "body", "#0B0D10", merge([frustum(oc + V(dx, 0.1, 0.26), oc + V(dx, 0.1, 0.34), 0.08, 0.09, 14, caps=False) for dx in (-0.15, 0.15)]))
    m.add("ocm-lens", "mirror", "#1A2230", merge([disc(oc + V(dx, 0.1, 0.262), (0, 0, 1), 0.075, 14) for dx in (-0.15, 0.15)]))
    # the sea-surface radiometer's box (SSTM) and the two star trackers beside the camera
    blanket_box(m, "sstm", (-0.45, 0.4, ZD + 0.15), (0.45, 0.35, 0.3), FOIL_GOLD, faces="xXyYZ", seed=27, cut=0.12, crinkle=0.02, panels=(1, 1))
    m.add("sstm-port", "body", "#0B0D10", box((-0.45, 0.4, ZD + 0.335), (0.2, 0.14, 0.03)))  # proud of the folds
    tracker(m, (0.15, -0.65, ZD + 0.03), (0.2, -0.4, 1), up=(1, 0, 0))
    tracker(m, (0.4, -0.65, ZD + 0.03), (-0.2, -0.4, 1), up=(1, 0, 0))
    # the tall white radiator at the +X edge of the deck, standing up in its frame, ribbed
    rx = BX / 2 - 0.02
    m.add("tall-radiator", "body", WHITE, box((rx, 0.0, ZD + 0.5), (0.04, 0.95, 0.95)))
    m.add("tall-radiator-ribs", "body", "#B9BEC6", merge([box((rx + 0.025, -0.4 + 0.8 * k / 5, ZD + 0.5), (0.01, 0.02, 0.92)) for k in range(6)]))
    m.add("tall-radiator-stay", "body", GREY, merge([rod((rx - 0.02, y, ZD + 0.9), (rx - 0.45, y, ZD + 0.02), 0.015, 5) for y in (-0.4, 0.4)]))
    # THE SCATTERometer's TOWER at the +Y edge: a tall gold box, then the drive, the dark dish tilted 25 degrees from the Earth
    # toward -Y, its feed a gold square on four spokes
    tc = V(0.1, 0.55, ZD + 0.55)
    blanket_box(m, "tower", tc, (0.6, 0.35, 1.1), FOIL_GOLD, faces="xXyYZ", seed=33, cut=0.15, crinkle=0.022, panels=(1, 2))
    m.add("tower-core", "body", DARK, box(tc, (0.58, 0.33, 1.08)))
    m.add("scan-drive", "body", "#2E3238", frustum(tc + V(0, -0.05, 0.56), tc + V(0, -0.05, 0.72), 0.16, 0.13, 16))
    m.add("scan-drive-ring", "body", GREY, torus(tc + V(0, -0.05, 0.64), (0, 0, 1), 0.16, 0.012, 16, 4))
    ax = unit(V(0, -math.sin(math.radians(25)), math.cos(math.radians(25))))
    vtx = tc + V(0, -0.12, 0.74)
    m.add("dish-mount", "body", "#2E3238", rod(tc + V(0, -0.05, 0.7), vtx, 0.05, 8))
    m.add("dish", "body", "#2B2F37", dish(vtx, ax, 0.675, 0.2, seg=28, rim=0.02))
    m.add("dish-rim", "body", "#3A3F48", torus(vtx + ax * 0.2, ax, 0.675, 0.012, 28, 4))
    f = vtx + ax * 0.55
    u, v = lib.frame(ax)
    m.add("feed", "foil", FOIL_GOLD[2], box(f, (0.14, 0.14, 0.1), np.column_stack([u, v, ax])))
    m.add("feed-spokes", "body", "#B9BEC6", merge([rod(vtx + ax * 0.2 + (u * math.cos(t) + v * math.sin(t)) * 0.66, f, 0.008, 4) for t in (0.785, 2.356, 3.927, 5.498)]))
    # harness up the tower
    harness(m, [(0.42, 0.45, ZD + 0.03), (0.42, 0.45, ZD + 0.8), (0.3, 0.45, ZD + 1.08)], 0.015, "#C9C6BC", clips=GREY)
    # THE WINGS: two panels of 1.7 x 1.6 m on each side, on short arms from the platform's mid-height, dark backs, cells to +Y
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 2, 1.7, 1.6, (6, 6), yoke=0.35, cell_col="#23306E", frame_col="#3A3F48", back_col="#1E2126",
                   line_col="#8F97A3", z=BZ / 2 + 0.05)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#15171B"): "#0B0D10",
                       (None, "#D8DADC"): WHITE, (None, "#C9C6BC"): WHITE, (None, "#3A3F48"): DARK, (None, "#B9BEC6"): "#B9BEC6"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
