"""WorldView Legion (Maxar Space Systems for Maxar Intelligence, now Vantor; six craft, LEGION 1 to 6, launched in pairs 2024-081,
2024-146 and 2025-025): milcom batch.

Metres, the app's axes: the telescope looks down +Z (the Earth), the long axis of the craft is Z, the one solar wing goes out along +X
with its cells to +Y. The origin is near the middle of the body.

PUBLISHED: the Maxar 500-series bus; the spacecraft about 3 m tall x 2 m x 2 m, not counting the solar array's span, dry mass about
630 kg, orbit 518 km, 30 cm-class imagery (L3Harris / Maxar WorldView Legion data sheet, 2025; Maxar press releases of 2024 and 2025);
the optical instrument by Raytheon, with a hinged aperture cover that protected it during launch (Maxar blog "WorldView Legion: the new
telescope packs more punch", now on vantor.com); the solar arrays deployed shortly after separation (Maxar press release, May 2024).
READ OFF PICTURES, LOOKED AT ONLY: Maxar's photograph of a flight craft in the clean room with its aperture cover (vantor.com blog,
Maxar copyright): a square-ended body in white beta-cloth blankets held by small round snaps, gold film showing at the side seams, the
round black aperture taking most of the end face, the white-faced cover hinged at one side of the rim, black baffle vanes deep inside;
Maxar's 2024 artist's rendering (as reproduced by airport-technology.com and Gunter's Space Page, Maxar copyright): a tall box, the
telescope's short barrel standing out of the Earth end with the cover swung open beside it (its inside face black), one large flat
wing on a white boom with a black back, body-mounted cell panels on the zenith end and the upper part of one side, a large white domed
housing with a smaller drum beside it near the zenith end, two small trackers at the zenith corners, a gimballed dish on a short arm
near the Earth end, two white cones at the Earth end's corner.
OURS (not published): the body's 1.5 x 1.5 x 2.7 m, the 1.24 m opening and barrel, the wing's two panels of 1.25 x 2.6 m and the
boom's length and place, the cover's resting angle (230 degrees, leaning out beside the side as the rendering shows), the reading of the domed housings as the control moment gyros, the cones as antennas,
the thrusters, the gold patches' places, every size of the small parts.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import dome, cell_panel  # noqa: E402

FILE_ID = "worldview-legion"
flib.FLUSH_TRACKER = True  # the no-coplanar rule: flush star-tracker lenses
BX, BY = 1.5, 1.5          # body across (X, Y)
Z0, Z1 = -1.45, 1.25       # zenith end, Earth end
RA = 0.62                  # aperture opening radius (the barrel's inside)
AC = (0.0, 0.04)           # aperture centre on the Earth face
BAR = 0.3                  # the barrel's stand-out beyond the Earth face
WHITE_CLOTH = ("#E3E4E0", "#D6D8D4", "#ECECE8")   # white beta cloth, as in the clean-room photograph
WHITE = "#E3E4E0"
BLACK = "#16181C"
DARK = "#2A2D33"
GREY = "#8F97A3"
CELL = "#1F3570"
GOLD = FOIL_GOLD


def flip(mesh):
    return mesh[0], mesh[1][:, ::-1]


def square_ring(cz, hx, hy, c, r, per_side=8):
    """The Earth face: a flat sheet over the square |x|<hx, |y|<hy at z=cz with a round hole of radius r at c (facing +Z)."""
    cx, cy = c
    corners = [(hx, -hy), (hx, hy), (-hx, hy), (-hx, -hy)]
    outer = []
    for k in range(4):
        a, b = np.array(corners[k]), np.array(corners[(k + 1) % 4])
        for i in range(per_side):
            outer.append(a + (b - a) * i / per_side)
    P = []
    for o in outer:
        d = o - np.array([cx, cy])
        p = np.array([cx, cy]) + d / np.linalg.norm(d) * r
        P.append((o[0], o[1], cz))
        P.append((p[0], p[1], cz))
    n = len(outer)
    F = []
    for i in range(n):
        j = (i + 1) % n
        F += [[2 * i + 1, 2 * i, 2 * j], [2 * i + 1, 2 * j, 2 * j + 1]]
    return np.array(P, float), np.array(F, dtype=np.int64)


def build():
    m = Model(FILE_ID)
    zc = (Z0 + Z1) / 2
    L = Z1 - Z0
    # --- THE BODY: a dark core in white beta cloth on its four sides and the zenith end, gold film showing at two seams
    m.add("structure", "body", DARK, box((0, 0, zc), (BX - 0.06, BY - 0.06, L - 0.02), faces="xXyYz"))
    blanket_box(m, "blanket", (0, 0, zc), (BX, BY, L), WHITE_CLOTH, faces="xXyY", seed=5, cut=0.2, crinkle=0.012, panels=(2, 3))
    # the Earth face round the aperture, white cloth
    m.add("blanket", "foil", WHITE_CLOTH[1], square_ring(Z1 + 0.012, BX / 2 + 0.01, BY / 2 + 0.01, AC, RA + 0.06, per_side=10))
    # gold film where the cloth parts (the photograph's side seams)
    for x, y, n, u in ((-BX / 2 - 0.032, -0.45, (-1, 0, 0), (0, 1, 0)), (0.35, -BY / 2 - 0.032, (0, -1, 0), (1, 0, 0))):
        blanket(m, "blanket-gold", V(x, y, 0.15), (0, 0, 1), np.cross((0, 0, 1), n) * -1, 1.4, 0.16, GOLD, seed=11, cut=0.12, crinkle=0.01, panels=(2, 1))
    # small round snaps of the cloth, in rows along the vertical edges
    snaps = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            for k in range(7):
                z = Z0 + 0.2 + k * (L - 0.4) / 6
                snaps.append(disc((sx * (BX / 2 + 0.036), sy * (BY / 2 - 0.08), z), (sx, 0, 0), 0.016, 5))
                snaps.append(disc((sx * (BX / 2 - 0.08), sy * (BY / 2 + 0.036), z), (0, sy, 0), 0.016, 5))
    m.add("blanket-snap", "body", GREY, merge(snaps))

    # --- THE TELESCOPE: the barrel standing out of the Earth end (white cloth outside, a dark rim), black inside with baffle rings,
    # the secondary on three vanes, the primary deep in the body
    a = V(AC[0], AC[1], Z1)
    m.add("barrel-cloth", "foil", WHITE_CLOTH[0], frustum(a, a + V(0, 0, BAR), RA + 0.06, RA + 0.05, 48, caps=False))
    m.add("barrel-rim", "body", DARK, torus(a + V(0, 0, BAR), (0, 0, 1), RA + 0.03, 0.025, 48, 5))
    m.add("barrel-inside", "body", BLACK, flip(frustum(a + V(0, 0, -1.1), a + V(0, 0, BAR), RA, RA, 48, caps=False)))
    m.add("baffle", "body", "#24272D", merge([flip(disc(a + V(0, 0, z), (0, 0, 1), RA, 48, r_in=RA - 0.06)) for z in (-0.25, -0.6)] +
                                               [disc(a + V(0, 0, z), (0, 0, 1), RA, 48, r_in=RA - 0.06) for z in (-0.25, -0.6)]))
    m.add("primary", "mirror", "#1A2230", disc(a + V(0, 0, -1.08), (0, 0, 1), RA - 0.02, 48, r_in=0.14))
    m.add("primary-hub", "body", BLACK, disc(a + V(0, 0, -1.075), (0, 0, 1), 0.14, 12))
    sc = a + V(0, 0, -0.05)
    m.add("secondary", "body", DARK, frustum(sc + V(0, 0, -0.12), sc, 0.15, 0.13, 16))
    m.add("secondary-mirror", "mirror", "#2A3448", frustum(sc + V(0, 0, -0.12), sc + V(0, 0, -0.128), 0.12, 0.12, 16))
    vanes = []
    for k in range(3):
        t = 2 * math.pi * k / 3 + 0.5
        d = V(math.cos(t), math.sin(t), 0)
        vanes.append(box(sc + d * (0.14 + (RA - 0.14) / 2) + V(0, 0, -0.06), (RA - 0.14, 0.012, 0.12), up_frame((0, 0, 1), (-d[1], d[0], 0))))
    m.add("vane", "body", BLACK, merge(vanes))
    # the aperture cover, hinged at the rim's +Y side: outside white cloth, inside black
    hinge = a + V(0, RA + 0.08, BAR + 0.02)
    R = rot((1, 0, 0), -230)   # swung up and over so it leans out beside the +Y side, its inside face out
    cc = hinge + R @ V(0, -(RA + 0.08), 0)
    nrm = R @ V(0, 0, 1)
    m.add("cover-black", "body", BLACK, disc(cc - nrm * 0.022, -nrm, RA + 0.08, 48))
    m.add("cover-cloth", "foil", WHITE_CLOTH[2], disc(cc + nrm * 0.022, nrm, RA + 0.08, 48))
    m.add("cover-edge", "body", GREY, frustum(cc - nrm * 0.022, cc + nrm * 0.022, RA + 0.08, RA + 0.08, 48, caps=False))
    m.add("cover-snap", "body", GREY, merge([disc(cc + nrm * 0.028 + (R @ V(math.cos(t), math.sin(t), 0)) * r, nrm, 0.015, 5)
                                            for r in (0.3, 0.55) for t in np.linspace(0, 2 * math.pi, 7 if r < 0.4 else 11, endpoint=False)]))
    m.add("cover-hinge", "body", DARK, merge([box(hinge + V(x, -0.04, -0.03), (0.12, 0.1, 0.08)) for x in (-0.35, 0.35)] +
                                             [rod(hinge + V(-0.45, 0, 0), hinge + V(0.45, 0, 0), 0.02, 6)]))
    m.add("cover-motor", "body", GREY, frustum(hinge + V(0.45, 0, 0), hinge + V(0.6, 0, 0), 0.05, 0.05, 10))

    # --- THE ZENITH END: body-mounted cells over the end, two more cell panels on the upper -Y side
    m.addmany("zenith-cells", cell_panel((0, 0, Z0 - 0.03), (0, 1, 0), (1, 0, 0), BY - 0.12, BX - 0.12, (5, 6), 0.02, DARK, CELL, thick=0.03))
    for k, x in enumerate((-0.38, 0.38)):
        m.addmany("side-cells", cell_panel((x, -BY / 2 - 0.035, Z0 + 0.48), (1, 0, 0), (0, 0, 1), 0.7, 0.8, (3, 4), 0.02, DARK, CELL, thick=0.03))
    # the control moment gyros: a large white domed housing and a smaller drum beside it on the -X side near the zenith end
    dc = V(-BX / 2, 0.2, Z0 + 0.5)
    m.add("cmg-ring", "body", WHITE, frustum(dc, dc + V(-0.08, 0, 0), 0.36, 0.36, 24))
    m.add("cmg-dome", "foil", WHITE_CLOTH[2], dome(dc + V(-0.08, 0, 0), 0.34, axis=(-1, 0, 0), nlat=7, nlon=28, height=0.22))
    dc2 = V(-BX / 2, -0.4, Z0 + 0.95)
    m.add("cmg-drum", "body", WHITE, frustum(dc2, dc2 + V(-0.22, -0.05, 0.05), 0.2, 0.2, 20))
    m.add("cmg-drum-end", "body", GREY, frustum(dc2 + V(-0.22, -0.05, 0.05), dc2 + V(-0.22, -0.05, 0.05) + unit(V(-0.22, -0.05, 0.05)) * 0.008, 0.17, 0.17, 20))
    # two star trackers at the zenith corners, leaning out
    for sy in (-1, 1):
        tracker(m, (0.55, sy * (BY / 2 - 0.05), Z0 - 0.02), (0.35, sy * 0.45, -1), up=(1, 0, 0), r=0.05)
    # thrusters at the zenith end's four corners
    noz = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.1), sy * (BY / 2 - 0.1), Z0 - 0.02)
            if sx > 0:
                p = V(sx * (BX / 2 - 0.1), sy * (BY / 2 - 0.25), Z0 - 0.02)
            noz.append(frustum(p, p + V(0, 0, -0.08), 0.02, 0.045, 10, caps=False))
            noz.append(box(p + V(0, 0, 0.01), (0.07, 0.07, 0.04)))
    m.add("thruster", "body", GREY, merge(noz))

    # --- THE SOLAR WING: a drive in a cloth-covered housing low on +X, a white boom, two panels with the cells to +Y and a black back
    zw = -0.05
    hz = 0.55
    blanket_box(m, "boom-housing", (BX / 2 + 0.13, 0, hz), (0.24, 0.42, 0.4), WHITE_CLOTH, faces="XyYzZ", seed=21, cut=0.12, crinkle=0.01, panels=(1, 1))
    root = V(BX / 2 + 0.26, 0, hz)
    elbow = V(BX / 2 + 0.95, 0, hz)
    m.add("boom", "body", WHITE, rod(root, elbow, 0.035, 8))
    m.add("boom-joint", "body", GREY, merge([frustum(root - V(0.02, 0, 0), root + V(0.08, 0, 0), 0.06, 0.06, 10),
                                             frustum(elbow - V(0.05, 0, 0), elbow + V(0.05, 0, 0), 0.055, 0.055, 10)]))
    PL, PH = 1.25, 2.6
    x0 = elbow[0] + 0.03
    m.add("wing-yoke", "body", WHITE, merge([rod(elbow, V(x0, 0, zw + k * 0.9), 0.025, 6) for k in (-1, 1)]))
    for i in range(2):
        xc = x0 + PL / 2 + i * (PL + 0.04)
        m.add("panel-frame", "body", DARK, box((xc, 0, zw), (PL, 0.035, PH), faces="xXzZY"))
        m.add("panel-back", "body", BLACK, box((xc, 0, zw), (PL, 0.035, PH), faces="y"))
        m.add("panel-dots", "body", GREY, merge([disc((xc + dx, -0.0225, zw + dz), (0, -1, 0), 0.02, 6) for dx in (-0.45, 0.45) for dz in (-1.0, 0.0, 1.0)]))
        tiles = []
        nu, nv = 4, 9
        cw, ch = (PL - 0.08) / nu, (PH - 0.08) / nv
        for p in range(nu):
            for q in range(nv):
                tiles.append(grid((xc - PL / 2 + 0.04 + cw * (p + 0.5), 0.022, zw - PH / 2 + 0.04 + ch * (q + 0.5)), (0, 0, 1), (1, 0, 0), ch - 0.015, cw - 0.015))
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
        if i == 0:
            m.add("hinge", "body", GREY, merge([box((x0 + PL + 0.02, 0, zw + k * 0.8), (0.06, 0.05, 0.1)) for k in (-1, 1)]))

    # --- THE EARTH END: a gimballed downlink dish on a short arm off the -X/-Y corner, two white cone antennas at the +X/+Y corner
    arm0 = V(-BX / 2 + 0.15, -BY / 2, Z1 - 0.25)
    arm1 = arm0 + V(-0.25, -0.35, 0.1)
    m.add("dish-arm", "body", WHITE, rod(arm0, arm1, 0.03, 6))
    gimbal_dish(m, "downlink", arm1, (0, -0.2, 1), 0.21, 0.07, arm=0.16, dish_col="#E9EBEE", back_col="#C9CED6", arm_col=DARK, seg=18)
    for k, (x, y) in enumerate(((BX / 2 - 0.12, BY / 2 - 0.12), (BX / 2 - 0.38, BY / 2 - 0.08))):
        b = V(x, y, Z1 + 0.012)
        m.add("cone-foot", "body", DARK, frustum(b, b + V(0, 0, 0.04), 0.06, 0.06, 10))
        m.add("cone", "body", WHITE, frustum(b + V(0, 0, 0.04), b + V(0.04, 0.03, 0.24), 0.055, 0.0, 12, caps=True))
    # a sun sensor and a GPS patch on the Earth face's free corner
    m.add("sensor", "body", DARK, box((-BX / 2 + 0.18, BY / 2 - 0.16, Z1 + 0.04), (0.12, 0.1, 0.06)))
    m.add("sensor", "body", DARK, frustum((BX / 2 - 0.15, -BY / 2 + 0.15, Z1 + 0.012), (BX / 2 - 0.15, -BY / 2 + 0.15, Z1 + 0.05), 0.07, 0.06, 12))

    return palette(m, {(None, "#1E2025"): BLACK, (None, "#2E3238"): DARK, (None, "#24272D"): BLACK, (None, "#9AA1AB"): GREY,
                       (None, "#3A3F48"): DARK, (None, "#8E959F"): GREY, (None, "#C9CED6"): "#E9EBEE", (None, "#B9BEC6"): GREY,
                       (None, "#1A2230"): "#1A2230", (None, "#2A3448"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
