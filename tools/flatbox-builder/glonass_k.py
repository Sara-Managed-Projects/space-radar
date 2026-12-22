"""GLONASS-K (K1; ISS Reshetnev, the unpressurised Express-1000K bus), launched from 2011: second pass of internal #411.

Metres, the app's axes, kept from the first build: the maker's -X (the Earth) is +Z, its Z (the wing axis) is X, its -Y (the Sun) is +Y.
The origin is the centre of mass, 1.346 m from the far end (cited).

PUBLISHED (V. Mitrikas, GLONASS information centre, letter to the IGS of 2011-08-24 with the maker's figures, cited in the registry row):
the body 2.66 m along the Earth axis, 1.6 m toward the Sun, 0.795 m along the wing axis, flaring to 2.18 m toward the Sun at the Earth
end; the retroreflector panel 633 mm across and 158 mm deep on the Earth face; the phase centres of L1 (-1561, 6, 0), L2 (-1431, 6, 0)
and L3 (-1798.5, 626, -570) mm; the SLR (-1471, 0, 0) mm; each wing a V of two 905 mm struts and two panels 1600 x 2650 mm.
READ OFF PICTURES, LOOKED AT ONLY (share-alike photographs of the maker's full-size model at CeBIT 2011 and of a model at MAKS 2015, on
Wikimedia Commons): gold blanket on the box with large white radiator panels, notched at their corners, on the broad faces and small
dark-centred triangular brackets on them; on the Earth face a white drum carrying a ring of copper helices, each a stack of tapering
bands on a white foot; a large copper conical spiral (the L3 antenna) leaning out from the corner; a bronze horn; pairs of white drums
with dark nozzles (the thruster blocks) at the Earth end's corners; deep blue cells cut by grey lines.
OURS (not published): the flare's 0.25 m, the helices' count (twelve) and size, the spiral's and horn's size, the radiators' outlines,
the brackets, the thruster drums, the wings' place along the Earth axis.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "glonass-k"
DX, DY, LZ = 0.795, 1.6, 2.66
Z0 = -1.346               # the far end
Z1 = Z0 + LZ              # the Earth face, 1.314
YW = 2.18                 # the Earth end's width toward the Sun
FLARE = 0.25
WHITE = "#E6E8E6"
DARK = "#24272D"
GREY = "#8F97A3"
COPPER = "#B8693A"
COPPER_D = "#7E4A2C"


def body_outline():
    """The side outline in the Y-Z plane: 1.6 m wide (-0.8 to +0.8), flaring toward the Sun (+Y) to 2.18 m over the last 0.25 m."""
    return [(-0.8, Z0), (0.8, Z0), (0.8, Z1 - FLARE), (-0.8 + YW, Z1), (-0.8, Z1)]


def build():
    m = Model("glonass-k")
    out = body_outline()
    # --- the body: a prism of the outline along X, in gold blanket on every face
    # the outline is not convex (the flare), so the core is a box and a three-sided plate
    m.add("structure", "body", DARK, box((0, 0, (Z0 + Z1) / 2), (DX - 0.07, DY - 0.07, LZ - 0.07)))  # 35 mm inside the blanket
    m.add("structure", "body", DARK, plate([V(0, 0.8, Z1 - FLARE), V(0, -0.8 + YW, Z1), V(0, 0.8, Z1)], DX - 0.07, (1, 0, 0)))
    blanket(m, "blanket", (DX / 2 + 0.01, 0, (Z0 + Z1) / 2), (0, 1, 0), (0, 0, 1), DY, LZ, FOIL_GOLD, seed=3, cut=0.18, crinkle=0.014, panels=(2, 3))
    blanket(m, "blanket", (-DX / 2 - 0.01, 0, (Z0 + Z1) / 2), (0, 0, 1), (0, 1, 0), LZ, DY, FOIL_GOLD, seed=4, cut=0.2, crinkle=0.014, panels=(3, 2))
    blanket(m, "blanket", (0, -0.8 - 0.01, (Z0 + Z1) / 2), (1, 0, 0), (0, 0, 1), DX, LZ, FOIL_GOLD, seed=5, cut=0.2, crinkle=0.014, panels=(1, 3))
    blanket(m, "blanket", (0, 0.8 + 0.01, (Z0 + Z1 - FLARE) / 2), (0, 0, 1), (1, 0, 0), LZ - FLARE, DX, FOIL_GOLD, seed=6, cut=0.2, crinkle=0.014, panels=(3, 1))
    blanket(m, "blanket", (0, 0, Z0 - 0.01), (0, 1, 0), (1, 0, 0), DY, DX, FOIL_GOLD, seed=7, cut=0.2, crinkle=0.014, panels=(2, 1))
    # the flare's sloping face and its two side triangles (gold), the Earth face (gold under the instruments)
    a, b = V(0, 0.8, Z1 - FLARE), V(0, -0.8 + YW, Z1)
    o = unit(V(0, 0.25, -0.58)) * 0.03  # the flare face's outward normal (30 mm out: its folds clear the core)
    q = quad(a + o + V(-DX / 2, 0, 0), a + o + V(DX / 2, 0, 0), b + o + V(DX / 2, 0, 0), b + o + V(-DX / 2, 0, 0), 3, 2, crinkle=0.008, seed=8)
    m.add("blanket", "foil", FOIL_GOLD[1], merge([q, (q[0], q[1][:, ::-1])]))  # both sides: the sheet is seen from outside whichever way it was wound
    for sx in (-1, 1):
        m.add("blanket", "foil", FOIL_GOLD[2], plate([V(sx * (DX / 2 + 0.01), 0.8, Z1 - FLARE) + o, V(sx * (DX / 2 + 0.01), -0.8 + YW, Z1) + o, V(sx * (DX / 2 + 0.01), 0.8, Z1)], 0.004, (sx, 0, 0)))
    blanket(m, "blanket", (0, (-0.8 + (-0.8 + YW)) / 2, Z1 + 0.01), (1, 0, 0), (0, 1, 0), DX, YW, FOIL_GOLD, seed=9, cut=0.18, crinkle=0.01, panels=(1, 2))
    # the broad faces: large white radiator panels notched at their corners, dark-centred triangular brackets on them
    for sx in (-1, 1):
        x = sx * (DX / 2 + 0.05)   # above the blanket's folds
        for yc, zc, w, h in ((0.0, 0.55, 1.3, 1.05), (0.0, -0.75, 1.3, 0.95)):
            m.add("radiator", "body", WHITE, plate([V(x, yc + p * w / 2 - p * 0.12 * (q > 0), zc + q * h / 2) for p, q in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 0.02, (sx, 0, 0)))
            for py, pz in ((-0.4, 0.3), (0.4, -0.3)):
                c = V(x + sx * 0.02, yc + py * w / 2, zc + pz * h / 2)
                m.add("bracket", "body", GREY, prism(c, (sx, 0, 0), 3, 0.11, 0.03))
                m.add("bracket-eye", "body", DARK, disc(c + V(sx * 0.036, 0, 0), (sx, 0, 0), 0.02, 8))
    m.add("sep-ring", "body", GREY, torus((0, 0, Z0 - 0.03), (0, 0, 1), 0.33, 0.025, 24, 5))

    # --- the Earth face: the white drum of the retroreflector panel (633 mm across, 158 mm deep), its rim of cube corners, the helices
    fz = Z1 + 0.015
    c = V(0, -0.006, fz)
    m.add("drum", "body", WHITE, frustum(c, c + V(0, 0, 0.158), 0.3165, 0.3165, 28))
    m.add("lrr-cubes", "mirror", "#B7C1CF", merge([disc(c + V(0.285 * math.cos(t), 0.285 * math.sin(t), 0.165), (0, 0, 1), 0.022, 6) for t in [2 * math.pi * k / 24 for k in range(24)]]))
    for k in range(12):
        t = 2 * math.pi * (k + 0.5) / 12
        p = c + V(0.2 * math.cos(t), 0.2 * math.sin(t), 0.158)
        helix(m, p, (0, 0, 1), 0.3, 0.035, cup=0.05, radome=COPPER, band=COPPER_D, cup_col=WHITE, bands=4, seg=8)
    helix(m, c + V(0, 0, 0.158), (0, 0, 1), 0.34, 0.04, cup=0.06, radome=COPPER, band=COPPER_D, cup_col=WHITE, bands=4, seg=8)
    # the L3 antenna: a copper conical spiral leaning out to its phase centre (-570, -626, 1798.5 mm in the app's axes, cited)
    l3 = V(-0.57, -0.626, 1.7985)
    root = V(-DX / 2 + 0.05, -0.55, fz)
    m.add("l3-arm", "body", GREY, rod(root, root + V(-0.12, -0.04, 0.12), 0.03, 6))
    base = root + V(-0.12, -0.04, 0.12)
    w = unit(l3 - base)
    m.add("l3-spiral", "body", COPPER, frustum(base, l3 + w * 0.12, 0.13, 0.02, 14))
    m.add("l3-band", "body", COPPER_D, merge([frustum(base + (l3 - base) * s, base + (l3 - base) * (s + 0.05), 0.13 * (1 - s) + 0.03, 0.13 * (1 - s - 0.05) + 0.03, 14, caps=False) for s in (0.15, 0.35, 0.55, 0.75)]))
    # a bronze horn and two Earth sensors on the flare's side of the face
    h0 = V(0.15, 0.95, fz)
    m.add("horn", "body", "#8A6A3E", frustum(h0, h0 + V(0, 0.05, 0.35), 0.06, 0.17, 16, caps=False))
    m.add("horn-in", "body", DARK, disc(h0 + V(0, 0, 0.01), (0, 0, 1), 0.06, 12))
    for y in (0.45, 1.25):
        m.add("earth-sensor", "body", WHITE, box((-0.2, y, fz + 0.06), (0.14, 0.14, 0.12)))
        m.add("earth-sensor-eye", "body", DARK, frustum((-0.2, y, fz + 0.12), (-0.2, y, fz + 0.16), 0.03, 0.04, 8, caps=False))
    # the thruster blocks: pairs of white drums with dark nozzles at the Earth end's anti-Sun corners
    for sx in (-1, 1):
        for k in (0, 1):
            p = V(sx * (DX / 2 - 0.12), -0.8 - 0.09, Z1 - 0.18 - 0.2 * k)
            m.add("thruster-drum", "body", WHITE, frustum(p + V(0, 0.08, 0), p + V(0, -0.06, 0), 0.085, 0.085, 14))
            m.add("thruster-nozzle", "body", DARK, merge([disc(p + V(dx, -0.066, 0), (0, -1, 0), 0.022, 8) for dx in (-0.035, 0.035)]))

    # --- two wings (cited): a V of two struts 905 mm long, then two panels 1.6 x 2.65 m, 4.205 m from the body to the tip
    zc = -0.15
    for sgn in (-1, 1):
        x0 = sgn * DX / 2
        m.add("sada", "body", DARK, frustum((x0, 0, zc), (x0 + sgn * 0.12, 0, zc), 0.1, 0.09, 12))
        xe = x0 + sgn * 0.905
        for k in (-1, 1):
            m.add("yoke", "body", GREY, rod((x0 + sgn * 0.12, 0, zc), (xe, 0, zc + k * 1.1), 0.022, 6))
        m.add("yoke", "body", GREY, rod((xe, 0, zc - 1.25), (xe, 0, zc + 1.25), 0.02, 6))
        xs = xe + sgn * 0.03   # clear of the yoke's cross rod
        for i in range(2):
            xc = xs + sgn * 0.8
            m.add("panel-frame", "body", "#5C626C", box((xc, 0, zc), (1.6, 0.03, 2.65), faces="xXzZ"))
            m.add("panel-back", "body", "#3A3F48", box((xc, 0, zc), (1.6, 0.03, 2.65), faces="y"))
            # the +Y face itself cut into the cells, the lines between them and the frame's border (flib.flush_cells): no layers
            cm, lm, bm = flush_cells((xc, 0.015, zc), (0, 0, 1), (1, 0, 0), 2.65, 1.6, (6, 4), 0.012, 0.036)
            m.add("solar-panel", "solar-panel", "#1F3A86", cm)
            m.add("panel-line", "body", "#9AA3B2", lm)
            m.add("panel-frame", "body", "#5C626C", bm)
            xs += sgn * 1.6
    return palette(m, {(None, "#5C626C"): GREY, (None, "#9AA3B2"): GREY, (None, "#8E959F"): GREY, (None, "#3A3F48"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
