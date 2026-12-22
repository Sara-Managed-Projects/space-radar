"""Satrec Initiative's SI-200 and SI-300 buses (forge #174, families): the shared parts of dubaisat_1.py and si_300.py.

Metres, the app's axes for a satellite: the camera to the Earth (+Z), the panels hinged at the sky end, opening towards the sky,
their cells on the sky side.

READ OFF PICTURES (MBRSC's and EIAST's CAD renderings on Wikimedia Commons, CC BY-SA 3.0: File:DubaiSat-1.jpg, File:DubaiSat-2.jpg;
looked at, not copied into any file): a six-sided body in pale blue-silver panels with bolted seams and rails along the edges; flat
black panels hinged at the sky end of the body's faces; the camera's dark barrel at the Earth end on a ring of struts.
No coplanar layers: the faces' seams are cut flush (flib.flush_field), the fittings stand clear.
"""
import math
import flib
from flib import *  # noqa: F401,F403

SILVER = "#B7C4D3"
SEAM = "#8E9AA8"
TILE2 = "#C9D2DC"
RAIL = "#9AA3AE"
GOLD = "#C9A24A"
DARK = "#2A2D33"
PANEL = "#1B1E24"
CELL = "#1A1F2B"


def body(m, R, Hb, col=SILVER, seam=SEAM, tones=None):
    """The six-sided body, corner radius R, height Hb, centred on the origin. Each upright face is a 2 x 3 field of honeycomb panels
    cut flush with the seams between them (one plane, no layers), the panels in two tones of the finish so the faces read as built
    panels; rails stand along the six upright edges and round both ends."""
    ap = R * math.cos(math.pi / 6)
    tones = tones or (col, TILE2)
    tiles = {t: [] for t in tones}
    seams = []
    for i in range(6):
        a = math.radians(30 + 60 * i)
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        nu, nv, mg, gp = 2, 3, 0.03, 0.012
        ew, eh = (R - 2 * mg - (nu - 1) * gp) / nu, (Hb - 2 * mg - (nv - 1) * gp) / nv
        c0 = n * ap
        for iu in range(nu):
            for iv in range(nv):
                cu = -R / 2 + mg + iu * (ew + gp) + ew / 2
                cv = -Hb / 2 + mg + iv * (eh + gp) + eh / 2
                tiles[tones[(iu + iv + i) % len(tones)]].append(grid(c0 + u * cu + V(0, 0, cv), u, V(0, 0, 1), ew, eh))
        _, st = flush_field(c0, u, V(0, 0, 1), R, Hb, nu, nv, margin=mg, gap=gp)
        seams.append(st)
    for t, ms in tiles.items():
        m.add("body", "body", t, merge(ms))
    m.add("body-seams", "body", seam, merge(seams))
    m.add("body-ends", "body", col, merge([disc((0, 0, s * Hb / 2), (0, 0, s), R, 6) for s in (-1, 1)]))
    rails(m, R, Hb)
    return ap


def rails(m, R, Hb, col=RAIL):
    """Rails along the six upright edges and round both ends (rods over the corners, clear of every face's plane)."""
    cs = [V((R + 0.004) * math.cos(math.radians(60 * i)), (R + 0.004) * math.sin(math.radians(60 * i)), 0) for i in range(6)]
    rs = [rod(c + V(0, 0, -Hb / 2 - 0.01), c + V(0, 0, Hb / 2 + 0.01), 0.02, 4) for c in cs]
    for s in (-1, 1):
        rs += [rod(cs[i] + V(0, 0, s * (Hb / 2 + 0.012)), cs[(i + 1) % 6] + V(0, 0, s * (Hb / 2 + 0.012)), 0.016, 4) for i in range(6)]
    m.add("rails", "body", col, merge(rs))


def details(m, R, Hb, thrusters=4, trackers=1, sun_faces=(1, 4)):
    """The small parts round the body: thruster nozzles and a GPS patch on the sky end, two star trackers leaning out of it, sun
    sensors on two faces (one tracker on the smaller buses), S-band patch antennas and an X-band horn on the Earth end."""
    ap = R * math.cos(math.pi / 6)
    zs, ze = -Hb / 2, Hb / 2
    noz = []
    for k in range(thrusters):
        t = math.radians(45 + 360 * k / thrusters)
        p = V(ap * 0.72 * math.cos(t), ap * 0.72 * math.sin(t), zs - 0.02)
        noz.append(frustum(p, p + V(0, 0, -0.07), 0.018, 0.04, 6, caps=False))
    m.add("thrusters", "foil", GOLD, merge(noz))
    m.add("gps-patch", "body", "#E8E6DE", box((-ap * 0.45, 0.0, zs - 0.02), (0.12, 0.12, 0.03)))
    for k in range(trackers):
        s = 1 if k == 0 else -1
        flib.tracker_clear(m, (0.12, s * 0.32, zs - 0.03), (0.35, s * 0.35, -1), up=(1, 0, 0), r=0.035)
    sens = []
    for i in sun_faces:
        a = math.radians(30 + 60 * i)
        o, u = V(math.cos(a), math.sin(a), 0), V(-math.sin(a), math.cos(a), 0)
        Rm = np.column_stack([u, V(0, 0, 1), o])
        sens.append(box(o * (ap + 0.035) + V(0, 0, -Hb * 0.3), (0.1, 0.08, 0.05), Rm))
    m.add("sun-sensors", "body", "#D9DCDF", merge(sens))
    m.add("sun-sensor-windows", "mirror", "#1A2230", merge([disc(V(math.cos(math.radians(30 + 60 * i)), math.sin(math.radians(30 + 60 * i)), 0) * (ap + 0.068) + V(0, 0, -Hb * 0.3),
                                                                 V(math.cos(math.radians(30 + 60 * i)), math.sin(math.radians(30 + 60 * i)), 0), 0.025, 10) for i in sun_faces]))
    ant = [box((ap * 0.62 * math.cos(t), ap * 0.62 * math.sin(t), ze + 0.02), (0.1, 0.1, 0.03)) for t in (math.radians(100), math.radians(260))]
    m.add("s-band", "body", "#E8E6DE", merge(ant))
    hp = V(ap * 0.62 * math.cos(math.radians(180)), 0, ze)
    m.add("x-band", "body", "#C9CED4", frustum(hp + V(0, 0, 0.01), hp + V(0, 0, 0.12), 0.03, 0.06, 10, caps=False))
    m.add("x-band-mouth", "mirror", "#1A2230", disc(hp + V(0, 0, 0.11), V(0, 0, 1), 0.06, 10))


def body_blanket(m, R, Hb, tones, seed=1, end_col=None, panels=(2, 3), crinkle=0.014, cut=0.25):
    """The six-sided body wrapped in blanket: each upright face (a rectangle R x Hb) its own taped sheets of crinkled film
    (flib.blanket), the ends flat; rails along the edges."""
    ap = R * math.cos(math.pi / 6)
    for i in range(6):
        a = math.radians(30 + 60 * i)
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        flib.blanket(m, "body-blanket", n * ap, u, V(0, 0, 1), R, Hb, tones, seed=seed + 5 * i, crinkle=crinkle, panels=panels, cut=cut)
    m.add("body-ends", "foil", end_col or tones[0], merge([disc((0, 0, s * Hb / 2), (0, 0, s), R, 6) for s in (-1, 1)]))
    rails(m, R, Hb, col="#5A4E40")
    return ap


def panels(m, R, Hb, faces, L, W, lean_deg, cells, cell_col=CELL, line_col="#2C313B", back_col=PANEL, struts=False):
    """Flat panels hinged at the sky-end edge of the named faces (0..5), opening `lean_deg` from the body's axis towards the sky side."""
    ap = R * math.cos(math.pi / 6)
    lean = math.radians(lean_deg)
    for i in faces:
        a = math.radians(30 + 60 * i)
        out = V(math.cos(a), math.sin(a), 0)
        side = V(-math.sin(a), math.cos(a), 0)
        hinge = out * (ap + 0.03) + V(0, 0, -Hb / 2)
        along = unit(out * math.sin(lean) - V(0, 0, math.cos(lean)))
        c = hinge + along * (L / 2 + 0.04)
        n = unit(np.cross(along, side))
        if np.dot(n, out) < 0:
            n = -n                      # cells face outward and skyward
        u, v = (along, side) if np.dot(np.cross(along, side), n) > 0 else (side, along)
        su, sv = (L, W) if u is along else (W, L)
        cm, lm, bm = flush_cells(c + n * 0.011, u, v, su, sv, cells if u is along else cells[::-1], 0.01, 0.025)
        m.add("cells", "solar-panel", cell_col, cm)
        m.add("panel-lines", "body", line_col, merge([lm, bm]))
        Rm = np.column_stack([u, v, np.cross(u, v)])
        m.add("panel-back", "body", back_col, box(c, (su, sv, 0.022), Rm, faces="xXyYz"))
        if struts:      # a tripod of struts from the body's side to the panel's back
            foot = out * (ap - 0.3) + V(0, 0, -Hb / 2 - 0.01)
            m.add("panel-struts", "body", "#8A9099", merge([rod(foot + side * k * 0.2, c - n * 0.012 + side * k * W * 0.2, 0.012, 4) for k in (-1, 1)]))
        m.add("hinges", "foil", GOLD, merge([box(hinge + side * k * W * 0.3 + along * 0.02, (0.06, 0.06, 0.06)) for k in (-1, 1)]))


def camera(m, Hb, r, length, strut_r, plate_r=None, struts=True):
    """The camera's dark barrel standing off the Earth end on six struts; on SI-300 a flat grey baffle plate round its mouth."""
    z0 = Hb / 2 + (0.06 if struts else 0.03)
    if not struts:      # set straight onto the end in a short dark collar
        m.add("barrel-collar", "body", DARK, frustum((0, 0, Hb / 2), (0, 0, z0 + 0.05), r * 1.18, r * 1.04, 24, caps=False))
    m.add("barrel", "body", "#2B2E34", frustum((0, 0, z0), (0, 0, z0 + length), r, r, 24, caps=False))
    m.add("barrel-base", "body", DARK, disc((0, 0, z0), (0, 0, -1), r, 24))
    m.add("mouth", "mirror", "#0E1116", disc((0, 0, z0 + length - 0.05), (0, 0, 1), r * 0.92, 24))
    if struts:
        m.add("struts", "body", "#4A4F57", merge([rod((strut_r * math.cos(t), strut_r * math.sin(t), Hb / 2 + 0.01), (r * 1.15 * math.cos(t + 0.6), r * 1.15 * math.sin(t + 0.6), z0 + length * 0.7), 0.014, 4)
                                                for t in [k * math.pi / 3 for k in range(6)]]))
    if plate_r:
        m.add("baffle-plate", "body", "#9AA1AB", frustum((0, 0, z0 + length), (0, 0, z0 + length + 0.02), plate_r, plate_r, 28, caps=False))
        m.add("baffle-plate", "body", "#9AA1AB", merge([disc((0, 0, z0 + length + d), (0, 0, s), plate_r, 28, r_in=r * 1.02) for d, s in ((0.0, -1), (0.02, 1))]))
        m.add("barrel-lip", "body", "#2B2E34", frustum((0, 0, z0 + length), (0, 0, z0 + length + 0.02), r, r, 24, caps=False))


def finish_palette(m):
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK})
