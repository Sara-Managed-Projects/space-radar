"""SDA Tranche 1 Transport Layer, Lockheed Martin's 21 (T1TL "LM" batch, launch 2025-230 of 15 Oct 2025, SDA_1664..SDA_1684), on the
Terran Orbital bus: milcom batch, first build.

Metres, the app's axes: the black antenna plate with its six stepped-cone antennas is the Earth face (+Z), the two wings along X, the
cells to +Y. In the clean-room pictures the craft stands on its dispenser with the antennas pointing sideways; the end that is up there
(the laser terminals) is +Y here, the bus end with the separation ring is -Y.

PUBLISHED: about 400 kg, span about 3.6 m, "box + panels", maker LMSSD/Terran Orbital (J. McDowell, GCAT, approximate); payloads
optical inter-satellite laser terminals (Tesat), Ka-band and Link 16 (Lockheed Martin and Terran Orbital releases, 2022-2025).
READ OFF PICTURES, LOOKED AT ONLY (no file reused): Lockheed Martin's two photographs of the flight craft in its Satellite Processing and
Delivery Center (lockheedmartin.com, transport-layer/T1TL-P1-1920.jpg and WF-3Final-VP.jpg): a tall box of bare aluminium panels cut
by dark stiffener rails, on one face a black plate carrying six antennas in two columns of three, each a wide silver cup with a long
black cone of stepped rings; on the top end a gold-blanketed terminal on a silver block, a large silver cylinder lying across and a
white drum with a black cap; at the bottom (bus) end small patches of blue body-mounted cells; on a side face the stowed wing.
Terran Orbital's render of the T1TL bus (satellitetoday.com, 23 Sep 2025): two wings of four violet cell panels each with small gold
fittings, out of the box's narrow sides on short yokes.
OURS (not published): every proportion (the box 0.8 x 1.2 x 0.9 m and the panels 0.5 x 0.85 m as read from the people beside the craft
and from the render, a 5.98 m span), then the whole craft scaled as one to GCAT's 3.6 m span: span from GCAT; proportions from the maker's render), the rails' layout, the antennas' steps, which antenna
is Ka-band and which Link 16 (not said), the terminals' exact shapes, the star trackers, thrusters, GPS patch and separation ring.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "sda-t1tl-lockheed"
flib.FLUSH_TRACKER = True  # the no-coplanar rule: flush star-tracker lenses
BX, BY, BZ = 0.80, 1.20, 0.90
YB = -0.28                 # the seam between the Terran Orbital bus (below) and the payload section
ALU = "#B9C0C9"
ALU_D = "#8F97A3"
DARK = "#2A2D33"
BLACK = "#15171B"
CUP = "#D6D9DD"
CELL = "#3C3A78"           # the render's violet cells
BODYCELL = "#2B4580"
GOLD = FOIL_GOLD[0]


def rails(m, c, u, v, su, sv, n, nu_lines, nv_lines, seed=0):
    """Dark stiffener rails on a face centred on c (normal n): lines along v at the given u fractions, along u at the v fractions."""
    c, u, v, n = V(c), unit(u), unit(v), unit(n)
    R = np.column_stack([u, v, n])
    parts = []
    for f in nu_lines:
        parts.append(box(c + u * (su * (f - 0.5)) + n * 0.012, (0.025, sv * 0.96, 0.024), R, faces="xXZ"))
    for f, a, b in nv_lines:
        L = su * (b - a)
        parts.append(box(c + u * (su * ((a + b) / 2 - 0.5)) + v * (sv * (f - 0.5)) + n * 0.01, (L, 0.02, 0.02), R, faces="yYZ"))
    m.add("rail", "body", DARK, merge(parts))


def stepped_cone(m, base, axis, cup_r=0.12, cup_l=0.14, r0=0.08, r1=0.028, length=0.5, steps=6, seg=14):
    """One of the six plate antennas: a silver cup on the plate and a black cone of stepped rings out of it."""
    b, w = V(base), unit(V(axis))
    m.add("ant-cup", "body", CUP, frustum(b, b + w * cup_l, cup_r, cup_r, seg + 4, caps=True))
    prof = [(cup_l - 0.08, r0)]
    for k in range(steps):
        z0 = cup_l + length * k / steps
        z1 = cup_l + length * (k + 1) / steps
        ra = r0 + (r1 - r0) * k / steps
        rb = r0 + (r1 - r0) * (k + 1) / steps
        prof += [(z0, ra * 0.97), (z1 - 0.012, rb * 1.2), (z1 - 0.004, rb * 0.82)]
    prof += [(cup_l + length, r1 * 0.9), (cup_l + length + 0.01, 0.0)]
    m.add("ant-cone", "body", BLACK, lathe(b, w, prof, seg))


def build():
    m = Model(FILE_ID)
    # --- THE BOX: bare aluminium panels, the bus section below the seam a shade darker, dark stiffener rails on the side and zenith faces
    yp = (YB + BY / 2) / 2
    m.add("structure", "body", ALU, box((0, yp, 0), (BX, BY / 2 - YB, BZ)))
    m.add("bus", "body", ALU_D, box((0, (-BY / 2 + YB) / 2, 0), (BX - 0.03, YB + BY / 2, BZ - 0.03)))
    m.add("seam", "body", DARK, box((0, YB, 0), (BX + 0.01, 0.025, BZ + 0.01), faces="xXzZ"))
    hy = BY / 2 - YB
    for s in (-1, 1):
        rails(m, (s * BX / 2, yp, 0), (0, 0, 1), (0, 1, 0), BZ, hy, (s, 0, 0), (0.12, 0.3, 0.52, 0.7, 0.88),
              ((0.25, 0.0, 0.52), (0.6, 0.3, 1.0), (0.85, 0.0, 0.7)))
        # long tubes (heat pipes / harness) across the side face, and black ground-handling stubs
        m.add("tube", "body", ALU_D, merge([rod((s * (BX / 2 + 0.03), YB + 0.1 + 0.25 * k, -BZ / 2 + 0.06), (s * (BX / 2 + 0.03), YB + 0.1 + 0.25 * k, BZ / 2 - 0.06), 0.008, 5) for k in range(3)]))
    rails(m, (0, yp, -BZ / 2), (1, 0, 0), (0, 1, 0), BX, hy, (0, 0, -1), (0.15, 0.4, 0.62, 0.85), ((0.3, 0.0, 1.0), (0.7, 0.0, 0.62)))
    # --- THE EARTH FACE: the black plate with the six stepped-cone antennas in two columns of three
    pz = BZ / 2
    m.add("ant-plate", "body", BLACK, box((0, 0.05, pz + 0.015), (BX - 0.04, 0.98, 0.03)))
    m.add("ant-plate-rim", "body", DARK, box((0, 0.05, pz + 0.005), (BX + 0.02, 1.02, 0.012), faces="xXyY"))
    for x in (-0.19, 0.19):
        for y in (-0.27, 0.05, 0.37):
            stepped_cone(m, (x, y, pz + 0.03), (0, 0, 1))
    # the bus's Earth face below the plate: a GPS patch and a small panel
    m.add("bus-panel", "body", BLACK, box((0, -0.5, pz + 0.008), (0.5, 0.14, 0.016)))
    # --- THE BUS END (-Y): separation ring, thrusters, blue body-mounted cells on the side faces
    m.add("sep-ring", "body", ALU_D, torus((0, -BY / 2 - 0.02, 0), (0, 1, 0), 0.2, 0.02, 24, 5))
    m.add("sep-ring", "body", DARK, frustum((0, -BY / 2, 0), (0, -BY / 2 - 0.02, 0), 0.22, 0.22, 24, caps=False))
    for x, z in ((0.28, 0.3), (-0.28, 0.3), (0.28, -0.3), (-0.28, -0.3)):
        m.add("thruster", "body", DARK, frustum((x, -BY / 2, z), (x, -BY / 2 - 0.05, z), 0.025, 0.02, 8))
        m.add("thruster-bell", "body", ALU_D, frustum((x, -BY / 2 - 0.05, z), (x, -BY / 2 - 0.09, z), 0.012, 0.028, 8, caps=False))
    for s in (-1, 1):
        tiles = []
        for zc in (-0.28, 0.28):
            for j in range(4):
                for k in range(3):
                    tiles.append(grid((s * (BX / 2 + 0.004), -BY / 2 + 0.05 + 0.055 * (j + 0.5), zc - 0.09 + 0.06 * (k + 0.5)), (0, 1, 0) if s > 0 else (0, 0, 1), (0, 0, 1) if s > 0 else (0, 1, 0), 0.048, 0.052))
        m.add("body-cells", "solar-panel", BODYCELL, merge(tiles))
        m.add("bus-box", "body", CUP, box((s * (BX / 2 + 0.05), -0.42, 0.0), (0.1, 0.12, 0.14)))
        m.add("bus-box", "body", ALU, frustum((s * (BX / 2 + 0.1), -0.42, 0.0), (s * (BX / 2 + 0.13), -0.42, 0.0), 0.04, 0.04, 10))
    # star trackers on the zenith face, looking away from the Earth and up the craft
    tracker(m, (0.22, 0.42, -BZ / 2), (0.3, 0.5, -1), r=0.04, up=(0, 1, 0))
    tracker(m, (-0.22, 0.42, -BZ / 2), (-0.3, 0.5, -1), r=0.04, up=(0, 1, 0))
    m.add("gps-patch", "body", CUP, disc((0, -0.45, -BZ / 2 - 0.012), (0, 0, -1), 0.06, 12))
    # --- THE TOP END (+Y): the optical terminals
    ty = BY / 2
    # the gold-blanketed terminal on its silver block (the far corner in the photographs)
    m.add("oct-block", "body", ALU, box((0.18, ty + 0.07, -0.2), (0.28, 0.14, 0.26)))
    blanket_box(m, "oct-blanket", (0.18, ty + 0.24, -0.2), (0.26, 0.18, 0.24), FOIL_GOLD, faces="xXzZY", seed=5, cut=0.08, crinkle=0.012, panels=(1, 1))
    m.add("oct-drum", "body", ALU_D, frustum((0.18, ty + 0.14, 0.03), (0.18, ty + 0.26, 0.03), 0.1, 0.1, 16))
    m.add("oct-drum", "body", DARK, frustum((0.18, ty + 0.26, 0.03), (0.18, ty + 0.27, 0.03), 0.06, 0.06, 12))  # a raised black cap, not a disc on the end
    # the large silver telescope lying across the top on its fork
    tc = V(-0.12, ty + 0.17, 0.18)
    m.add("oct-fork", "body", ALU_D, merge([box(tc + V(dx, -0.09, 0), (0.03, 0.16, 0.08)) for dx in (-0.15, 0.15)]))
    m.add("oct-base", "body", DARK, frustum(V(-0.12, ty, 0.18), V(-0.12, ty + 0.03, 0.18), 0.12, 0.12, 14))
    m.add("oct-tube", "body", ALU, frustum(tc + V(-0.14, 0, 0), tc + V(0.14, 0, 0), 0.1, 0.1, 18))
    m.add("oct-tube", "body", CUP, sphere(tc + V(-0.14, 0, 0), 0.1, 6, 12, top=90, axis=(-1, 0, 0)))
    m.add("oct-hood", "body", DARK, frustum(tc + V(0.14, 0, 0), tc + V(0.2, 0, 0), 0.085, 0.095, 16, caps=False))
    m.add("oct-lens", "mirror", BLACK, disc(tc + V(0.15, 0, 0), (1, 0, 0), 0.08, 14))
    # the white drum with its black cap
    m.add("oct-head", "body", CUP, frustum((-0.28, ty, -0.24), (-0.28, ty + 0.2, -0.24), 0.07, 0.07, 14))
    m.add("oct-cap", "body", BLACK, frustum((-0.28, ty + 0.2, -0.24), (-0.28, ty + 0.25, -0.24), 0.072, 0.06, 14))
    harness(m, [(0.05, ty + 0.01, -0.3), (0.05, ty + 0.03, 0.0), (-0.1, ty + 0.03, 0.08)], r=0.01, colour=GOLD)
    # --- THE WINGS: two, four violet panels each, small gold fittings at the panels' hold-down points
    for s in (-1, 1):
        xs = s * (BX / 2) + s * 0.22 + s * 0.25
        array_wing(m, s, s * BX / 2, 4, 0.5, 0.85, (6, 8), yoke=0.25, gap=0.04, cell_col=CELL, frame_col=DARK, back_col=DARK, line_col=ALU_D,
                   sada_col=DARK, thick=0.025, flush=True)
        fit = []
        for i in range(4):
            xc = xs + s * (0.25 + 0.54 * i)
            for dx, dz in ((-0.1, -0.2), (0.1, 0.2), (0.0, 0.0)):
                fit.append(box((xc + dx, 0.025, dz), (0.045, 0.01, 0.045)))
        m.add("panel-fitting", "body", GOLD, merge(fit))
    m = palette(m, {(None, "#9AA1AB"): ALU_D, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#1A2230"): BLACK, (None, "#3A3F48"): DARK,
                       (None, "#8E959F"): ALU_D, (None, "#9AA3B2"): ALU_D, (None, FOIL_GOLD[1]): FOIL_GOLD[0], (None, FOIL_GOLD[2]): FOIL_GOLD[0]})
    # SPAN FROM GCAT, PROPORTIONS FROM THE MAKER'S RENDER (the lead, 21 Dec 2026): a published figure beats a size read off a picture,
    # so the whole craft, drawn above at the render's proportions (5.98 m tip to tip), is scaled as one so its deployed span is GCAT's 3.6 m.
    k = SPAN / (max(float(Vv[:, 0].max()) for _, _, _, (Vv, _) in m.parts) - min(float(Vv[:, 0].min()) for _, _, _, (Vv, _) in m.parts))
    m.parts[:] = [(label, role, colour, (Vv * k, F)) for label, role, colour, (Vv, F) in m.parts]
    return m


SPAN = 3.6  # GCAT (J. McDowell, satcat.tsv of 2026-12-20, CC BY 4.0): span 3.6 m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
