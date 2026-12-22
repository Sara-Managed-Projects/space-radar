"""Amazon Leo (Project Kuiper until November 2025), the production satellite, 2025 onward: every KUIPER-n in the catalogue (internal #75, #886).

Metres, the app's axes (the route says `axes: 'app'`): +Z the Earth face, the chassis's long side along X, the one solar array standing
above the zenith face on a mast, its long axis along X and its cells to +Y (it turns about that long axis to follow the Sun).

WHAT IS PUBLISHED, and it is little: Amazon has not published the satellite's size, its mass or a picture of it deployed.
  - Amazon's own renders of the stowed craft on their dispensers (aboutamazon.com, the launch-vehicle line-up with a person for scale,
    and the stack leaving its upper stage): a TRAPEZOIDAL box about 2.3 m tall on the dispenser, its two broad faces one a light panel
    tiled with rows of small square elements and one a dark panel cut by a maze of lines, its narrow side faces bright metal;
  - Amazon (aboutamazon.com): a dielectric mirror film that scatters reflected sunlight, optical inter-satellite links, electric
    propulsion, krypton loaded at the Florida facility; Wikipedia (Project Kuiper): Hall-effect thrusters, laser links between craft;
    McDowell's GCAT (CC BY 4.0, S63724): 490 kg;
  - the brightness study of Mallama, Cole and others (arXiv:2601.07708, 2026), section 5 and its Figure 4, drawn by its authors from
    Amazon's images and videos as of November 2025: a chassis with auxiliary units on it, three antenna panels that are folded at
    launch and deploy to form a large nadir-facing panel, partly mirror-faced, and ONE solar array that turns about its long axis;
    Amazon's own frame from the first prototype (2023) shows that one long array of many panels too.
OURS, NOT PUBLISHED: every metre (the chassis 2.3 x 1.1/0.76 x 0.9 m read off Amazon's line-up render against the person in it; the
three antenna panels 2.3 x 1.0 m and 1.0 x 1.1 m; the array 7 panels of 1.05 x 2.2 m on a 0.7 m mast, about 8 m long), where each
panel is hinged, the antenna tiles' grid, the four units, the two laser terminals, the star trackers and the thruster's place.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "kuiper"
L, WN, WZ, D = 2.3, 1.1, 0.76, 0.9      # the chassis: long side (X), nadir width, zenith width, depth (Z); ours from the render
SILVER = "#C9CED6"      # the bright metal / mirror film of the chassis's side faces (Amazon's render; Amazon's dielectric mirror film)
PANEL = "#D6D8DA"       # the light antenna faces, tiled
LINE = "#4A4F57"        # the lines between the tiles, the dark maze on the array's back, frames
CELL = "#26324F"        # the cells
BLACK = "#1C1E22"       # units, thruster, trackers
GREY = "#8F97A3"        # fittings: hinges, mast, brackets


def tiles(m, c, u, v, su, sv, nu, nv, n):
    """The light tiled antenna face, as the render's light panel shows it: an nu x nv field of light elements and the dark lines
    between them, ONE plane (flib.flush_field; no line lies over the face, so nothing fights in the app's depth buffer)."""
    el, lines = flush_field(c, u, v, su, sv, nu, nv, margin=0.012, gap=0.012)
    m.add("antenna", "body", PANEL, el)
    m.add("antenna-tile-line", "body", LINE, lines)


def build():
    m = Model("kuiper")
    zn, zz = D / 2, -D / 2
    # --- the chassis: a trapezoid in section (Y-Z), long along X; broad face to the Earth
    outline = [(-L / 2, -WN / 2, zn), (-L / 2, WN / 2, zn), (-L / 2, WZ / 2, zz), (-L / 2, -WZ / 2, zz)]
    m.add("chassis", "mirror", SILVER, _prism_x(outline, L))
    # the nadir face: the middle antenna panel, light and tiled
    tiles(m, (0, 0, zn + 0.04), (1, 0, 0), (0, 1, 0), L - 0.04, WN - 0.04, 9, 4, (0, 0, 1))
    m.add("antenna-back", "body", LINE, box((0, 0, zn + 0.02), (L - 0.04, WN - 0.04, 0.04), faces="xXyY"))
    # the two side panels, unfolded on hinges along the long edges, flush with the middle one (the study's panels 1 and 2)
    pw = 1.0
    for s in (-1, 1):
        yc = s * (WN / 2 + 0.03 + pw / 2)
        m.add("antenna-back", "body", LINE, box((0, yc, zn + 0.02), (L - 0.04, pw, 0.04), faces="zxXyY"))
        tiles(m, (0, yc, zn + 0.04), (1, 0, 0), (0, 1, 0), L - 0.04, pw, 9, 3, (0, 0, 1))
        m.add("hinge", "body", GREY, merge([box((x, s * (WN / 2 + 0.015), zn + 0.02), (0.14, 0.05, 0.05)) for x in (-0.8, 0.0, 0.8)]))
    # the third panel, unfolded off the +X short end (the study's panel 3)
    xc = L / 2 + 0.03 + 0.5
    m.add("antenna-back", "body", LINE, box((xc, 0, zn + 0.02), (1.0, WN - 0.04, 0.04), faces="zxXyY"))
    tiles(m, (xc, 0, zn + 0.04), (1, 0, 0), (0, 1, 0), 1.0, WN - 0.04, 4, 4, (0, 0, 1))
    m.add("hinge", "body", GREY, merge([box((L / 2 + 0.015, y, zn + 0.02), (0.05, 0.14, 0.05)) for y in (-0.3, 0.3)]))
    # frame rails along the chassis's edges
    m.add("rail", "body", GREY, merge([box((0, s * (WN / 2 - 0.01), zn - 0.02), (L - 0.02, 0.03, 0.04), faces="yYz") for s in (-1, 1)] +
                                      [box((0, s * (WZ / 2 - 0.01), zz + 0.02), (L - 0.02, 0.03, 0.04), faces="yYZ") for s in (-1, 1)]))
    # ribs on the bright side faces (the render's side faces show them), and the maze of lines on the array's back
    for s_ in (-1, 1):
        yb = s_ * (WN + WZ) / 4 + s_ * 0.012
        nrm = unit(V((0, s_ * D, (WN - WZ) / 2)))
        R = up_frame(nrm, (1, 0, 0))
        m.add("side-rib", "body", GREY, merge([box((x, yb, 0), (0.03, 0.03, D * 0.96), np.column_stack([V((1, 0, 0)), np.cross(nrm, V((1, 0, 0))), nrm])) for x in (-0.75, 0.0, 0.75)]))
    # TT&C stub antennas and a GNSS patch on the zenith face
    m.add("ttc", "body", GREY, merge([rod((x, 0.3, zz), (x, 0.3, zz - 0.25), 0.012, 6) for x in (-0.15, 0.6)]))
    m.add("gnss", "body", PANEL, frustum((0.6, -0.3, zz), (0.6, -0.3, zz - 0.03), 0.07, 0.06, 10))
    # --- the zenith face: four units (the study's drawing), two laser terminals, two star trackers
    for x, y in ((-0.6, -0.17), (-0.6, 0.17), (0.25, -0.17), (0.25, 0.17)):
        m.add("unit", "body", BLACK, box((x, y, zz - 0.09), (0.5, 0.26, 0.18)))
        m.add("unit-lid", "body", GREY, box((x, y, zz - 0.18), (0.42, 0.2, 0.01), faces="z"))
    for x in (0.85, -0.05):
        m.add("laser-base", "body", GREY, frustum((x, 0, zz), (x, 0, zz - 0.12), 0.11, 0.09, 12, caps=False))
        m.add("laser-head", "body", BLACK, sphere((x, 0, zz - 0.2), 0.1, 6, 12, axis=(0, 0, -1)))
        m.add("laser-window", "mirror", SILVER, disc((x + 0.07, 0, zz - 0.22), (1, 0, -0.4), 0.045, 10))
    tracker_clear(m, (0.95, -0.3, zz + 0.1), (0.4, -1, -0.6), up=(0, 0, -1), body_col=BLACK, baffle_col=BLACK)
    tracker_clear(m, (0.95, 0.3, zz + 0.1), (0.4, 1, -0.6), up=(0, 0, -1), body_col=BLACK, baffle_col=BLACK)
    # the Hall thruster at the -X end, on a gimbal plate
    m.add("thruster-plate", "body", GREY, box((-L / 2 - 0.02, 0, 0.05), (0.04, 0.4, 0.4)))
    m.add("thruster", "body", BLACK, frustum((-L / 2 - 0.04, 0, 0.05), (-L / 2 - 0.16, 0, 0.05), 0.1, 0.1, 14))
    m.add("thruster-ring", "body", GREY, torus((-L / 2 - 0.165, 0, 0.05), (1, 0, 0), 0.075, 0.018, 14, 4))
    m.add("thruster-face", "body", BLACK, disc((-L / 2 - 0.163, 0, 0.05), (-1, 0, 0), 0.06, 12))
    # --- the solar array: a mast off the zenith face near the -X end, a drive, then seven panels along -X, standing, cells to +Y
    xm = -0.75
    mast_top = zz - 0.7
    m.add("mast", "body", GREY, merge([box((xm, 0, (zz + mast_top) / 2), (0.08, 0.08, abs(mast_top - zz)))]))
    m.add("drive", "body", BLACK, frustum((xm + 0.15, 0, mast_top - 0.05), (xm - 0.15, 0, mast_top - 0.05), 0.09, 0.09, 12))
    n, pl, ph, gap = 7, 1.05, 2.2, 0.04
    zc = mast_top - 0.1 - ph / 2
    x0 = xm + 0.6
    cells = []
    backs = []
    frames = []
    maze = []
    for i in range(n):
        xcp = x0 - pl / 2 - i * (pl + gap)
        backs.append(box((xcp, 0, zc), (pl, 0.03, ph), faces="yxXzZ"))
        el, fr = flush_field((xcp, 0.015, zc), (0, 0, 1), (1, 0, 0), ph, pl, 5, 2, margin=0.04, gap=0.02)
        cells.append(el); frames.append(fr)
        maze.append(merge([box((xcp + dx, -0.022, zc + dz), (wx, 0.004, wz), faces="y") for dx, dz, wx, wz in
                           ((-0.25, 0.5, 0.4, 0.02), (0.1, -0.2, 0.02, 0.9), (0.2, 0.7, 0.5, 0.02), (-0.3, -0.6, 0.02, 0.6), (0.0, 0.0, 0.7, 0.02), (0.3, -0.75, 0.3, 0.02))]))
    m.add("array-back", "body", LINE, merge(backs + frames))
    m.add("solar-panel", "solar-panel", CELL, merge(cells))
    m.add("array-back-line", "body", GREY, merge(maze))
    m.add("array-hinge", "body", GREY, merge([box((x0 - (i + 1) * (pl + gap) + gap / 2, 0, zc + k * 0.7), (0.06, 0.05, 0.12)) for i in range(n - 1) for k in (-1, 1)]))
    # the yoke runs down the array's back (dark side, -Y), 5 cm behind it, so no rod face lies along a panel face
    m.add("array-yoke", "body", GREY, merge([rod((xm, -0.05, mast_top - 0.05), (x0 - 0.05, -0.05, zc + k * 0.8), 0.02, 6) for k in (-1, 1)]))
    return palette(m, {("mirror", "#1A2230"): SILVER, (None, "#9AA1AB"): GREY})


def _prism_x(outline, length):
    """The outline (four points at x = -length/2, in order) swept along +X: a closed prism."""
    P = np.array([V(p) for p in outline])
    Q = P + np.array([length, 0, 0])
    Vv = np.vstack([P, Q])
    k = len(P)
    F = [[0, 2, 1], [0, 3, 2], [k, k + 1, k + 2], [k, k + 2, k + 3]]
    for i in range(k):
        j = (i + 1) % k
        F += [[i, j, k + j], [i, k + j, k + i]]
    c = Vv.mean(axis=0)
    out = []
    for f in F:
        nrm = np.cross(Vv[f[1]] - Vv[f[0]], Vv[f[2]] - Vv[f[0]])
        out.append(f if np.dot(nrm, Vv[f].mean(axis=0) - c) > 0 else f[::-1])
    F = np.array(out, dtype=np.int64)
    return Vv, F


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
