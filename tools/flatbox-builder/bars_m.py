"""Bars-M (14F148; TsSKB-Progress, now RKTs Progress, Samara), Russia's cartographic imaging satellite, launched from 2015:
COSMOS 2503, 2515, 2556, 2567, 2573, 2579.

Metres, the app's axes: the craft's long axis is Z, the Karat telescope's end (the Earth) +Z, the SVIT engines' end -Z; the wings
out along X, their cells on +Y. The origin is the body's middle, 2.0 m from either end.

PUBLISHED: 4.0 x 2.3 x 2.3 m and about 4000 kg, an unpressurised body of two modules: the service module (MSS, aluminium, four
radiators, one to a side) under the payload module (MTsA) carrying the Karat telescope on the MSS's upper bulkhead; the SVIT
propulsion through the MSS's bottom bulkhead with four orbit-correction engines and twelve attitude thrusters; the OEK Karat with
two lens assemblies and laser range-finder emitters in a composite housing (A. Zak, RussianSpaceWeb, russianspaceweb.com/bars-m.html).
GCAT (J. McDowell): 3700 kg, 6.0 m long, 2.7 m across, span 10 m, "Cyl + 2 Pan" -- the 2.7 m is taken here as across the radiators'
bulge, the 4.0 m body (RussianSpaceWeb) as the length.
READ OFF PICTURES, LOOKED AT ONLY (A. Zak's labelled infographic of 2016 and his in-orbit render of 2015 on RussianSpaceWeb; the
maker's cut-away of the MSS with the SVIT reproduced there): both modules square with cut corners, in orange-gold blanket; on each
side of the MSS a white radiator bulging outward like a piece of a cylinder, ribbed round the craft, its edges toothed; handrails
on the MSS's top rim; the bottom bulkhead a grey plate with a raised rounded panel, a white telemetry disc and the engine cluster
off its middle; the Earth face with the Karat's large dark lens port, the small laser emitter below it, a tall white aperture
cover standing up at its edge, white boxes and four white broadband dishes on posts at the corners; two star trackers and a sun
sensor on the sides; each wing a long panel of two columns of blue cells (white-grey back ruled into frames) on a V truss from
the MSS's lower rim.
OURS (not published): the split of the length (MSS 1.3 m, payload module 2.7 m), the cut corners (0.35 m), the radiators' bulge
and rib count, the wing's 3.2 x 1.8 m and its truss, every instrument's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from milcom_flush import tracker, blanket, blanket_box, flush_cells  # noqa: E402  (flush faces: models-milcom-2)

FILE_ID = "bars-m"
H = 1.15                 # half-width of the square body (2.3 m across)
C = 0.35                 # the cut corners
Z0, ZM, Z1 = -2.0, -0.7, 2.0   # bottom bulkhead, MSS/MTsA joint, Earth face
GOLD = ("#D69A2E", "#C98C26", "#DDA73E")   # the render's orange-gold film
WHITE = "#E4E6E4"
GREY = "#8F97A3"
DGREY = "#5E646C"
DARK = "#1E2126"
CELL = "#24418A"
BACK = "#D3D7DC"


def octa(h=H, c=C):
    """The cross-section's eight corners, anticlockwise from +X."""
    return [(h, -(h - c)), (h, h - c), (h - c, h), (-(h - c), h), (-h, h - c), (-h, -(h - c)), (-(h - c), -h), (h - c, -h)]


def faces(h=H, c=C):
    """(outward normal, centre distance, width) of the eight side faces, straight ones first."""
    out = []
    for k in range(4):
        t = k * math.pi / 2
        out.append((V(math.cos(t), math.sin(t), 0), h, 2 * (h - c), True))
    for k in range(4):
        t = math.pi / 4 + k * math.pi / 2
        out.append((V(math.cos(t), math.sin(t), 0), (h - c / 2) * math.sqrt(2), c * math.sqrt(2), False))
    return out


def side_blanket(m, n, d, w, za, zb, seed, panels=1):
    u = np.cross(V(0, 0, 1), n)
    blanket(m, "blanket", n * (d + 0.012) + V(0, 0, (za + zb) / 2), u, (0, 0, 1), w, zb - za, GOLD, seed=seed, cut=0.22, crinkle=0.016,
            panels=(panels, max(1, int(round((zb - za) / 1.0)))))


def end_blanket(m, z, sgn, seed):
    """An end face in blanket: the middle rectangle, two side strips, the four corner triangles as plain film."""
    a, b = H - C, H
    blanket(m, "blanket", (0, 0, z), (1, 0, 0), (0, sgn, 0), 2 * H, 2 * a, GOLD, seed=seed, crinkle=0.01, panels=(2, 1))
    for s in (-1, 1):
        blanket(m, "blanket", (0, s * (a + C / 2), z), (1, 0, 0), (0, sgn, 0), 2 * a, C, GOLD, seed=seed + 3 + s, crinkle=0.006, seams=False, panels=(1, 1))
    tri = [plate([V(sx * a, sy * a, z), V(sx * b, sy * a, z), V(sx * a, sy * b, z)], 0.004, (0, 0, sgn)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("blanket", "foil", GOLD[1], merge(tri))


def radiator(m, n, zc, hz):
    """A white radiator bulging out of a straight MSS face like a piece of a cylinder about Z, ribbed round the craft, toothed edges."""
    u = np.cross(V(0, 0, 1), n)
    half, bulge = 0.86, 0.2
    R = (half ** 2 + bulge ** 2) / (2 * bulge)
    axis_d = H + 0.03 + bulge - R
    N = 12

    def pt(s, z, lift=0.0):
        t = math.asin(s * half / R) * 1.0
        return n * (axis_d + (R + lift) * math.cos(t)) + u * ((R + lift) * math.sin(t)) + V(0, 0, z)

    P, F = [], []
    nz = 4
    for i in range(N + 1):
        s = -1 + 2 * i / N
        for j in range(nz + 1):
            P.append(pt(s, zc - hz / 2 + hz * j / nz))
    for i in range(N):
        for j in range(nz):
            a, b = i * (nz + 1) + j, (i + 1) * (nz + 1) + j
            F += [[a, b, b + 1], [a, b + 1, a + 1]]
    m.add("radiator", "body", WHITE, (np.array(P), np.array(F)))
    ribs = []
    NR = 8
    for k in range(7):
        z = zc - hz / 2 + hz * (k + 0.5) / 7
        for i in range(NR):
            s0, s1 = -1 + 2 * i / NR, -1 + 2 * (i + 1) / NR
            a, b = pt(s0, z), pt(s1, z)
            a2, b2 = pt(s0, z, 0.025), pt(s1, z, 0.025)
            ribs.append((np.array([a, b, b2, a2]), np.array([[0, 1, 2], [0, 2, 3], [0, 2, 1], [0, 3, 2]])))
    # the toothed top and bottom edges: little fins standing out of the rim
    for zz in (zc - hz / 2, zc + hz / 2):
        for i in range(10):
            s = -0.92 + 1.84 * i / 9
            p = pt(s, zz, 0.02)
            ribs.append(grid(p, u, V(0, 0, 1), 0.06, 0.07, both=True))
    m.add("radiator-rib", "body", "#C3C7CC", merge(ribs))


def dish(m, base, up, r=0.2):
    """A white broadband dish on a short post, tilted outward, a feed on a stalk."""
    base, w = V(base), unit(V(up))
    m.add("dish-post", "body", GREY, rod(base, base + V(0, 0, 0.16), 0.025, 6))
    m.add("dish-post", "body", GREY, box(base + V(0, 0, 0.18), (0.09, 0.09, 0.07)))
    vtx = base + V(0, 0, 0.2)
    prof = [(0.07 * (k / 3) ** 2, r * k / 3) for k in range(4)]
    m.add("dish", "body", WHITE, lathe(vtx, w, prof, 12))
    bk = lathe(vtx - w * 0.006, w, prof, 12)
    m.add("dish", "body", WHITE, (bk[0], bk[1][:, ::-1]))
    m.add("dish-feed", "body", GREY, rod(vtx, vtx + w * 0.14, 0.008, 4))
    m.add("dish-feed", "body", DGREY, frustum(vtx + w * 0.12, vtx + w * 0.16, 0.02, 0.03, 8))


def wing(m, sgn):
    """A wing on a V truss from the MSS's lower rim: one panel 3.2 x 1.8 m, two columns of cells, four folds; frames on its back."""
    zc = ZM - 0.3                 # the panel's middle along the craft (it spans the MSS and the joint, as the infographic shows)
    x0 = sgn * (H + 0.24)         # the radiators' outer face
    xr = sgn * (H + 0.6)         # the panel's root edge
    L, W, T = 3.2, 1.8, 0.035
    root = V(sgn * (H - 0.05), 0, Z0 + 0.1)
    m.add("sada", "body", DGREY, frustum(root, root + V(sgn * 0.3, 0, 0), 0.07, 0.06, 10))
    hub = root + V(sgn * 0.3, 0, 0)
    for k in (-1, 1):
        m.add("strut", "body", GREY, rod(hub, V(xr - sgn * 0.02, 0, zc + k * 0.75), 0.022, 6))
    m.add("strut", "body", GREY, rod(V(xr - sgn * 0.02, 0, zc - 0.85), V(xr - sgn * 0.02, 0, zc + 0.85), 0.02, 6))  # along the root edge, not inside it
    m.add("strut", "body", GREY, rod(hub, V(xr - sgn * 0.02, 0, zc), 0.018, 6))
    xc = xr + sgn * L / 2
    m.add("panel-back", "body", BACK, box((xc, 0, zc), (L, T, W), faces="xXzZy"))
    # the back's frames: ribs across and along
    fr = [box((xr + sgn * L * i / 4, -T / 2 - 0.012, zc), (0.03, 0.025, W)) for i in range(5)]
    fr += [box((xc, -T / 2 - 0.012, zc + k * W / 2 * 0.98), (L, 0.025, 0.03)) for k in (-1, 0, 1)]
    fr += [rod(V(xr + sgn * L * i / 4, -T / 2 - 0.02, zc - W / 2), V(xr + sgn * L * (i + 1) / 4, -T / 2 - 0.02, zc + W / 2), 0.008, 4) for i in range(4)]
    m.add("panel-frame", "body", GREY, merge(fr))
    # the cell side FLUSH on the panel's own +Y face, section by section (models-milcom-2: no cell layer over a face plate), and the
    # light centre line as a thin round wire lying on it
    for i in range(4):
        xs = xr + sgn * (L * i / 4 + L / 8)
        flush_cells(m, (xs, T / 2, zc), (0, 0, 1), (1, 0, 0), W, L / 4, (2, 9), (0.08, 0.012), (0.04, 0.03), CELL, DGREY, label="panel-face")
    m.add("panel-line", "body", "#9AA3B2", rod(V(xr, T / 2 + 0.012, zc), V(xr + sgn * L, T / 2 + 0.012, zc), 0.006, 6))


def build():
    m = Model(FILE_ID)
    # --- the core: an eight-sided prism (dark, under the film)
    m.add("structure", "body", DARK, plate([V(x, y, 0) for x, y in octa(H - 0.045, C)], Z1 - Z0 - 0.07, (0, 0, 1)))  # 35 mm inside the film
    # --- the MSS: radiators on the straight faces, film on the cut corners, a gold collar above the radiators
    zr0, zr1 = Z0 + 0.12, ZM - 0.12
    for i, (n, d, w, straight) in enumerate(faces()):
        if straight:
            radiator(m, n, (zr0 + zr1) / 2, zr1 - zr0)
            side_blanket(m, n, d, w, Z0, Z0 + 0.12, 40 + i)
            side_blanket(m, n, d, w, ZM - 0.12, ZM, 50 + i)
        else:
            side_blanket(m, n, d, w, Z0, ZM, 60 + i)
        side_blanket(m, n, d, w, ZM, Z1, 70 + i, panels=2 if straight else 1)
    # the joint: a slim ring of tape and handrails on the MSS's top rim
    m.add("joint", "body", GREY, merge([box(n * (d + 0.03) + V(0, 0, ZM), (0.02, 0.02, 0.02)) for n, d, w, s in faces()]))
    rails = []
    for n, d, w, s in faces()[:4]:
        u = np.cross(V(0, 0, 1), n)
        p = n * (d + 0.08) + V(0, 0, ZM - 0.06)
        rails.append(rod(p - u * w * 0.4, p + u * w * 0.4, 0.012, 4))
        for k in (-0.4, 0, 0.4):
            rails.append(rod(p + u * w * k, p + u * w * k - n * 0.08, 0.01, 4))
    m.add("handrail", "body", "#B9BEC6", merge(rails))

    # --- the bottom bulkhead (-Z): grey plate, a raised rounded panel, the telemetry disc, the SVIT engines
    oc = octa(H - 0.04, C)   # inside the side film's folds
    m.add("bulkhead", "body", DGREY, plate([V(x, y, Z0 - 0.01) for x, y in oc], 0.02, (0, 0, -1)))
    m.add("bulkhead", "body", GREY, plate([V(x * 0.82, y * 0.82, Z0 - 0.05) for x, y in octa(H, 0.5)], 0.06, (0, 0, -1)))
    ring = [box((0.95 * math.cos(t), 0.95 * math.sin(t), Z0 - 0.03), (0.04, 0.04, 0.04)) for t in np.linspace(0, 2 * math.pi, 12, endpoint=False)]
    m.add("bulkhead-bolt", "body", DARK, merge(ring))
    m.add("telemetry", "body", WHITE, frustum((0.15, 0.35, Z0 - 0.08), (0.15, 0.35, Z0 - 0.16), 0.16, 0.13, 16))
    ec = V(-0.25, -0.15, Z0 - 0.08)
    m.add("svit-plate", "body", "#B9BEC6", frustum(ec, ec - V(0, 0, 0.04), 0.27, 0.27, 20))
    noz = []
    for k in range(4):           # four orbit-correction engines
        t = math.pi / 4 + k * math.pi / 2
        p = ec + V(0.13 * math.cos(t), 0.13 * math.sin(t), -0.04)
        noz.append(frustum(p, p + V(0, 0, -0.14), 0.03, 0.06, 10))
    for sx in (-1, 1):           # twelve attitude thrusters: three at each corner of the bulkhead
        for sy in (-1, 1):
            for j in range(3):
                p = V(sx * (0.62 + 0.07 * j), sy * (0.62 - 0.07 * j + 0.07), Z0 - 0.03)
                noz.append(frustum(p, p + unit(V(sx * 0.4, sy * 0.4, -1)) * 0.06, 0.01, 0.022, 6))
    m.add("nozzle", "body", DARK, merge(noz))
    m.add("sun-sensor", "body", WHITE, merge([box((H + 0.27, 0.0, Z0 + 0.06), (0.08, 0.12, 0.1)), box((0, -H - 0.27, Z0 + 0.06), (0.12, 0.08, 0.1))]))
    m.add("sync-antenna", "body", WHITE, merge([rod(V(-H, -0.3, Z0 + 0.06), V(-H - 0.3, -0.3, Z0 - 0.04), 0.01, 4),
                                               frustum(V(-H - 0.3, -0.3, Z0 - 0.04), V(-H - 0.36, -0.3, Z0 - 0.1), 0.06, 0.0, 8)]))

    # --- the payload module's sides: two star trackers and a sun sensor (the side toward -X), a dark low-gain antenna
    for zz, yy in ((ZM + 0.45, -0.35), (ZM + 0.75, 0.05)):
        tracker(m, V(-H - 0.02, yy, zz), (-1, 0, 0.35), up=(0, 0, 1), r=0.06, body_col=GREY, baffle_col=WHITE)
    m.add("sun-sensor", "body", WHITE, box((0.3, H + 0.06, Z1 - 0.5), (0.18, 0.1, 0.14)))
    # a white side panel (the kinetic-moment discharge unit's box) on +Y near the joint
    m.add("unit", "body", WHITE, merge([box((-0.4, H + 0.07, ZM + 0.35), (0.35, 0.12, 0.45)), box((0.45, -H - 0.07, ZM + 0.5), (0.3, 0.12, 0.35))]))

    # --- the Earth face (+Z): film, the Karat's lens port and laser emitter, the aperture cover, boxes, four dishes
    end_blanket(m, Z1 + 0.012, 1, 80)
    # (no film on the bottom end: the bulkhead plate is that end)
    zf = Z1 + 0.015
    lc = V(0.15, 0.2, zf)
    m.add("karat-rim", "body", GREY, frustum(lc, lc + V(0, 0, 0.06), 0.3, 0.29, 24, open_top=True))
    m.add("karat-lens", "mirror", "#141A24", disc(lc + V(0, 0, 0.03), (0, 0, 1), 0.26, 24))
    le = V(0.15, -0.3, zf)
    m.add("laser", "body", GREY, frustum(le, le + V(0, 0, 0.14), 0.08, 0.07, 12, open_top=True))
    m.add("laser-lens", "mirror", "#141A24", disc(le + V(0, 0, 0.14), (0, 0, 1), 0.07, 12))  # the lens is the barrel's own end face
    # the aperture cover: a tall white flap standing at the face's +Y edge, hinged, slightly leaning out
    hb = V(0.15, 0.55, zf)
    m.add("cover-hinge", "body", GREY, rod(hb - V(0.32, 0, 0), hb + V(0.32, 0, 0), 0.025, 6))
    m.add("cover", "body", WHITE, plate([hb + V(-0.3, 0, 0), hb + V(0.3, 0, 0), hb + V(0.28, 0.12, 0.62), hb + V(-0.28, 0.12, 0.62)], 0.02, (0, -1, 0.2)))
    boxes = [box((-0.55, 0.15, zf + 0.1), (0.25, 0.42, 0.2)), box((-0.2, -0.7, zf + 0.06), (0.4, 0.22, 0.12)),
             box((0.65, -0.45, zf + 0.05), (0.22, 0.3, 0.1)), box((-0.6, -0.4, zf + 0.04), (0.14, 0.14, 0.08))]
    m.add("deck-box", "body", WHITE, merge(boxes))
    m.add("deck-disc", "body", "#B9BEC6", frustum((0.6, 0.35, zf), (0.6, 0.35, zf + 0.06), 0.1, 0.1, 12))
    for sx, sy in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        b = V(sx * (H - 0.2), sy * (H - 0.2), zf)
        dish(m, b, V(sx * 0.5, sy * 0.5, 1))

    # --- two wings
    for sgn in (-1, 1):
        wing(m, sgn)
    return palette(m, {(None, "#9AA3B2"): GREY, (None, "#B9BEC6"): BACK, (None, "#C3C7CC"): BACK, (None, "#8E959F"): GREY, (None, "#9AA1AB"): GREY, (None, "#1A2230"): "#141A24"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
