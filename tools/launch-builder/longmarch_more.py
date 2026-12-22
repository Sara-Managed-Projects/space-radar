"""Six more Long Marches as they stand at liftoff, for the launch layer (internal #409, fourth batch): 4B, 2F/G, 6A, 6C, 8A
and 12, one builder, six files, each built to the height of its row in registry/rockets.yaml, +Y up the vehicle, the core's
engine exits on y = 0.

  python3 longmarch_more.py <outdir> [long-march-4b|long-march-2f|long-march-6a|long-march-6c|long-march-8a|long-march-12]
                                       writes <variant>-launch.json (vlib.Vehicle.export); tools/launch-builder/build.sh
                                       makes the glbs

PUBLISHED (Wikipedia "Long March 4B", "Long March 2F", "Long March 6A", "Long March 6C", "Long March 8" and "Long March 12",
read 2026-12-21):
  4B   44.1 m, 3.35 m; first stage 27.91 m on four YF-21C chambers, second 10.9 m (one YF-22C and four verniers), third
       2.9 m across on two YF-40.
  2F/G 58.34 m, 3.35 m; four boosters 15.33 m x 2.25 m on one YF-20B each; first stage 23.7 m on four YF-20B, second
       15.52 m; a 3.8 m fairing.
  6A   50 m, 3.35 m; four FG-112 solid boosters 15.1 m x 2.0 m; first stage 30.5 m on two YF-100, second 3.35 m on one
       YF-115.
  6C   43 m, 3.35 m; first stage on two YF-100, second 2.9 m across on one YF-115.
  8A   50.5 m, 3.35 m; two boosters 26.903 m x 2.25 m on one YF-100 each; first stage 25.083 m on two YF-100; second
       12.375 m x 3.35 m on two YF-75H; a 5.2 m fairing.
  12   62 m, 3.8 m; first stage on four YF-100K, second on two YF-115; a 5.2 m or 4.2 m fairing.

OURS, read off the side renders on Wikimedia Commons by Shujianyang (CC BY-SA 4.0, looked at only, none traced, copied
or shipped: 'CZ-4B rendering no background.png', 'CZ-2F rendering no background.png', 'CZ-6A rendering no background
(brigtened).png', 'CZ-6C rendering no background (brightened).png', 'CZ-8A rendering no background.png', 'CZ-12 rendering
no background.png') and checked against launch photographs on Commons ('HXMT launch 02 (cropped).jpg', a 4B at liftoff;
'中国成功发射天绘五号卫星1.png', a 6A on its pad; 'China's Long March-6C rocket makes maiden flight1.png';
'长征八号甲运载火箭（遥三）起飞.jpg', an 8A at liftoff): every station along each stack, measured in pixels and scaled by the
published height; the fairings' boat-tails, cylinders and ogives; the boosters' noses, flares and fins and where they stand
round the core (each render sees them 40 to 45 degrees off its own plane); the navy bands, the red roll marks of the 4B and
2F/G and the red-and-navy checker of the 6A; the 2F/G's escape tower, its four flaps and its nozzle ring; the 12's cable
raceway; the bells' sizes. Where a render and a published length disagree (the 6A's boosters reach 18.5 m in both the render
and the pad photograph; the 15.1 m published is the motor's), the pictures are drawn. No flag, lettering or logo is drawn:
those are decals.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
from vlib import Vehicle  # noqa: E402
import lib  # noqa: E402
from lib import V, box, frustum, rod, merge  # noqa: E402
from stagelib import Stage  # noqa: E402

WHITE = "#EEF0F1"
FAIR = "#F3F4F5"
WELD = "#D3D6D9"
RIB = "#DFE2E5"
NAVY = "#1E2A55"
RED = "#C8342E"
BELL = "#8D9299"
KBELL = "#6F747B"       # the kerosene engines' darker bells (YF-100, YF-115)
DARK = "#3A3C41"
METAL = "#9A9FA6"
SEAM = "#A9ADB2"


def frame_at(deg):
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


# ---- shared parts ------------------------------------------------------------------------------------------------
def bells(s, label, n, ring, y_top, rt, re, length, col, az0=45.0, x=0.0, z=0.0, head=None):
    """n bells hanging from y_top on a ring of radius `ring` (one on the axis when ring is 0), exits at y_top - length."""
    for k in range(n):
        a = math.radians(az0 + 360.0 * k / n)
        bx, bz = x + ring * math.cos(a), z + ring * math.sin(a)
        s.bell(label, y_top, rt, re, length, col, x=bx, z=bz, seg=20, n=8, p=1.7, ribs=1, inner_col=DARK)
        if head:
            s.body(label + "-head", "#5E6268", frustum((bx, y_top - 0.02, bz), (bx, y_top + head, bz), rt * 1.9, rt * 1.6, 10))


def ogive(r0, r_end, length, cap_h, n=15, nc=5):
    """A tangent ogive from radius r0 down to r_end over `length`, then a round cap `cap_h` tall: [(d, r)] from d = 0."""
    d_end = length - cap_h
    rho = ((r0 - r_end) ** 2 + d_end ** 2) / (2 * (r0 - r_end))
    pts = []
    for i in range(1, n + 1):
        d = d_end * i / n
        pts.append((d, math.sqrt(max(0.0, rho * rho - d * d)) + r0 - rho))
    pts[-1] = (d_end, r_end)
    rc = (r_end ** 2 + cap_h ** 2) / (2 * cap_h)
    th0 = math.asin(min(1.0, r_end / rc))
    for i in range(1, nc + 1):
        t = th0 * (1 - i / nc)
        pts.append((length - rc + rc * math.cos(t), rc * math.sin(t) + (1e-3 if i == nc else 0.0)))
    return pts


def fairing(s, base, r_below, boat, rf, cyl, nose, seg, cap_h=0.3, r_end=None, vents=True):
    """A payload fairing on a stage of radius r_below: a boat-tail `boat` long (0: none), a cylinder of radius rf (a painted tube,
    so a band on it is the skin's own faces), an ogive."""
    pts = [(0.0, r_below)]
    if boat > 0:
        pts.append((boat, rf))
        s.add("fairing-boat", "body", FAIR, lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    tube(s, "fairing-skin", base + boat, base + boat + cyl, rf, FAIR, seg, welds=0)
    nose_pts = [(0.0, rf)] + ogive(rf, r_end if r_end else 0.16 * rf, nose, cap_h)
    s.add("fairing-nose", "body", FAIR, lib.lathe((0, base + boat + cyl, 0), (0, 1, 0), nose_pts, seg))
    pts += [(boat + cyl + d, r) for d, r in nose_pts]
    if boat > 0.3:
        ribs = []
        for k in range(32):
            a = math.radians(360.0 * k / 32)
            d = V(math.cos(a), 0, math.sin(a))
            ribs.append(rod(d * (r_below + 0.03) + V(0, base + 0.05, 0), d * (rf + 0.015) + V(0, base + boat - 0.05, 0), 0.022, 3))
        s.body("fairing-boat-ribs", "#CDD0D4", merge(ribs))
    for side in (90, 270):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.01) + V(0, base + ya, 0), nrm * (rb + 0.01) + V(0, base + yb, 0), 0.018, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:]) if rb > 0.05 and yb > ya]
        s.body("fairing-seam", SEAM, merge(strip))
    band(s, "fairing-sep-line", base + boat + 0.3, 0.04, rf, "#8C9096", seg)
    if vents:
        for a in (20, 200):
            s.pad("fairing-vent", base + boat + cyl - 0.8, a, rf, (0.24, 0.24, 0.05), "#B9BDC2")
    return base + boat + cyl + nose


# ---- PAINT AS THE SKIN'S OWN FACES (BRIEF-3D-ALL, "No coplanar layers"): bands, welds, roll marks and the checker are not layers
# laid over a tank, which the app's log depth buffer speckles at a distance, but cells of the tank's own surface in another colour.
# A stage's tubes are registered by tube(); band(), roll_marks() and checker() add rules; paint(s) builds every tube once, its
# surface cut along each rule's edges, each cell in the colour of the last rule that covers it.
def _store(s):
    if not hasattr(s, "tubes"):
        s.tubes, s.rules = [], []
    return s


def _cx(cx):
    return (round(float(cx[0]), 4), round(float(cx[2]), 4))


def tube(s, label, y0, y1, r, col, seg, welds=2, panels=2, cx=(0, 0, 0)):
    _store(s).tubes.append((label, y0, y1, r, col, seg, _cx(cx)))
    for k in range(1, welds + 1):
        y = y0 + (y1 - y0) * k / (welds + 1)
        s.rules.append(("b", y - 0.03, y + 0.03, WELD, _cx(cx), None, None))


def band(s, label, y, h, r, col, seg, cx=(0, 0, 0)):
    _store(s).rules.append(("b", y - h / 2, y + h / 2, col, _cx(cx), None, None))


def rect(s, az, width, ya, yb, col, cx=(0, 0, 0)):
    """A patch `width` metres wide round the skin at azimuth az (degrees), from ya to yb."""
    _store(s).rules.append(("r", ya, yb, col, _cx(cx), az, width))


def roll_marks(s, label, az_list, r, y0, y1, col=RED, step=1.05, size=(0.22, 0.6), cx=(0, 0, 0)):
    for a in az_list:
        y = y0
        while y < y1 - size[1]:
            rect(s, a, size[0], y, y + size[1], col, cx)
            y += step


def checker(s, label, az, r, y0, y1, cols=(RED, NAVY), sq=0.22, cx=(0, 0, 0)):
    """A two-column checker on the skin at azimuth az: cols[0] on the even squares, cols[1] on the odd (the 6A's roll pattern)."""
    da = math.degrees(sq / (2 * r))
    for i in range(int((y1 - y0) / sq)):
        for col in (0, 1):
            rect(s, az + (col - 0.5) * 2 * da, sq, y0 + sq * i, y0 + sq * (i + 1), cols[(i + col) % 2], cx)


def _painted(label, y0, y1, r, col, seg, cx, rules):
    """One tube's surface: columns at the seg azimuths and every rect's edges, rows at every rule's edges, each column's runs of one
    colour merged into one quad. Returns {colour: mesh}."""
    angs = {round(360.0 * k / seg, 6) for k in range(seg)}
    ys = {y0, y1}
    mine = []
    for kind, ya, yb, c, rcx, az, w in rules:
        if rcx != cx or yb <= y0 or ya >= y1:
            continue
        half = math.degrees(w / (2 * r)) if kind == "r" else None
        mine.append((kind, ya, yb, c, az, half))
        ys.update(y for y in (ya, yb) if y0 < y < y1)
        if kind == "r":
            angs.update(round((az + d) % 360.0, 6) for d in (-half, half))
    angs = sorted(angs)
    ys = sorted(ys)

    def colour_at(am, ym):
        out = col
        for kind, ya, yb, c, az, half in mine:
            if not (ya <= ym <= yb):
                continue
            if kind == "r" and abs((am - az + 180.0) % 360.0 - 180.0) > half + 1e-6:
                continue
            out = c
        return out

    quads = {}
    ox, oz = cx
    for k, a0 in enumerate(angs):
        a1 = angs[k + 1] if k + 1 < len(angs) else angs[0] + 360.0
        am = (a0 + a1) / 2
        p0 = V(ox + r * math.cos(math.radians(a0)), 0, oz + r * math.sin(math.radians(a0)))
        p1 = V(ox + r * math.cos(math.radians(a1)), 0, oz + r * math.sin(math.radians(a1)))
        run_c, run_y = None, None
        for j in range(len(ys) - 1):
            c = colour_at(am % 360.0, (ys[j] + ys[j + 1]) / 2)
            if c != run_c:
                if run_c is not None:
                    quads.setdefault(run_c, []).append((p0, p1, run_y, ys[j]))
                run_c, run_y = c, ys[j]
        quads.setdefault(run_c, []).append((p0, p1, run_y, ys[-1]))
    out = {}
    for c, qs in quads.items():
        P, F = [], []
        for p0, p1, ya, yb in qs:
            n = len(P)
            P += [p0 + V(0, ya, 0), p1 + V(0, ya, 0), p1 + V(0, yb, 0), p0 + V(0, yb, 0)]
            F += [[n, n + 2, n + 1], [n, n + 3, n + 2]]
        P, F = np.array(P), np.array(F, dtype=np.int64)
        t = P[F]
        nrm = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        rad = t.mean(axis=1) - np.array([ox, 0, oz])
        rad[:, 1] = 0
        flip = (nrm * rad).sum(axis=1) < 0
        F[flip] = F[flip][:, ::-1]
        out[c] = (P, F)
    return out


def paint(s):
    """Build every tube registered on stage s with its rules (see tube)."""
    if not hasattr(s, "tubes"):
        return s
    for label, y0, y1, r, col, seg, cx in s.tubes:
        for c, mesh in _painted(label, y0, y1, r, col, seg, cx, s.rules).items():
            s.add(label if c == col else label + "-paint", "body", c, mesh)
    for kind, ya, yb, c, cx, az, w in s.rules:   # every band lands on a tube of its stage; a mark may fall on a ribbed band and go
        assert kind == "r" or any(t[6] == cx and ya < t[2] and yb > t[1] for t in s.tubes), (s.name, kind, ya, yb, cx)
    return s


def booster(s, az, dist, rb, y_exit, y_body, y_top, y_tip, seg, nozzle=(0.16, 0.45, 0.9), flare=None, fin=None,
            bands=(), marks=None, chk=None, nose_kind="ogive", col=WHITE, struts=(2.6, None)):
    """A strap-on at azimuth az, its axis `dist` from the core's: nozzle exit at y_exit, the body from y_body to y_top, the
    nose to y_tip. flare = (y0, y1, r_wide): a flared skirt; fin = (y0, y1, span): one outboard fin."""
    rh, th, up, Rm = frame_at(az)
    c = rh * dist
    t = (c[0], 0, c[2])
    rt, re, L = nozzle
    s.bell("b-nozzle", y_exit + L, rt, re, L, BELL, x=c[0], z=c[2], seg=16, n=8, p=1.7, inner_col=DARK)
    if flare:
        fy0, fy1, rw = flare
        s.add("b-flare", "body", "#E6E8EA", lib.xf(frustum((0, fy0, 0), (0, fy1, 0), rw, rb, seg, caps=False), t=t))
        s.add("b-base", "body", DARK, lib.xf(lib.disc((0, fy0, 0), V(0, -1, 0), rw, seg), t=t))
    else:
        s.add("b-base", "body", DARK, lib.xf(lib.disc((0, y_body, 0), V(0, -1, 0), rb, seg), t=t))
    if fin:
        f0, f1, span = fin
        root0, root1 = c + rh * (rb + 0.1) + up * f0, c + rh * (rb + 0.02) + up * f1
        tip0, tip1 = c + rh * (rb + span) + up * f0, c + rh * (rb + span) + up * (f0 + 0.45 * (f1 - f0))
        s.body("b-fin", "#E9EBED", lib.plate([root0, tip0, tip1, root1], 0.09, th))
    tube(s, "b-tank", y_body, y_top, rb, col, seg, welds=2, cx=t)
    for y, h in bands:
        band(s, "b-band", y, h, rb, NAVY, seg, cx=t)
    if marks:
        roll_marks(s, "b-roll-mark", (az,), rb, marks[0], marks[1], size=(0.2, 0.6), cx=t)
    if chk:
        checker(s, "b-checker", az, rb, chk[0], chk[1], cx=t)
    if nose_kind == "cone":
        s.add("b-nose", "body", "#F1F2F3", lib.xf(frustum((0, y_top, 0), (0, y_tip - 0.12, 0), rb, 0.13, seg, caps=False), t=t))
        s.add("b-nose-tip", "body", "#D6D9DC", lib.xf(lib.sphere((0, y_tip - 0.13, 0), 0.14, 4, 10), t=t))
    else:
        prof = [(0.0, rb)] + ogive(rb, 0.12 * rb, y_tip - y_top, 0.12)
        s.add("b-nose", "body", "#F1F2F3", lib.lathe((c[0], y_top, c[2]), (0, 1, 0), prof, seg))
    # the attachments: two aft struts and a forward beam
    y_aft, y_fwd = struts
    y_fwd = y_fwd if y_fwd is not None else y_top - 0.8
    rc = dist - rb - 0.05
    for k in (-1, 1):
        s.body("b-aft-strut", "#7E838A", rod(rh * (rc - 0.1) + th * 0.35 * k + up * y_aft, c - rh * (rb - 0.05) + th * 0.4 * k + up * (y_aft + 0.3), 0.06, 6))
    s.body("b-fwd-beam", "#7E838A", rod(rh * (rc - 0.1) + up * y_fwd, c - rh * (rb - 0.05) + up * (y_fwd - 0.2), 0.12, 8))


def open_truss(s, y0, y1, r, seg, dome_col=NAVY, engine=True):
    """The open truss between two hypergolic stages, the upper stage's engine dome seen through it (the 2D's way)."""
    s.dome("s2-aft-dome", y1, r - 0.2, 0.6, dome_col, up=False, seg=seg)
    if engine:
        s.body("s2-engine", BELL, frustum((0, y0 + 0.1, 0), (0, y1 - 0.4, 0), 0.4, 0.18, 16))
    s.truss_band("interstage-truss", y0, y1, r - 0.05, r - 0.05, "#E4E6E8", n=8, tube=0.05)
    s.ring("truss-ring-lo", y0 + 0.05, r, 0.1, RIB, lift=0.01, seg=seg)
    s.ring("truss-ring-hi", y1 - 0.05, r, 0.1, RIB, lift=0.01, seg=seg)


def finned_skirt(s, y0, y_top, r, fins_h, span, seg, azs=(0, 90, 180, 270), navy=0.0):
    """The hypergolic Long Marches' flared aft skirt and its four fins; its lowest `navy` metres navy, as the flare's own faces."""
    s.plate_disc("aft-plate", y0, r + 0.25, DARK, up=False, seg=seg)
    rn = r + 0.25 - 0.25 * navy / 1.6
    if navy > 0:
        s.cone("aft-flare-navy", y0, y0 + navy, r + 0.25, rn, NAVY, seg=seg)
    s.cone("aft-flare", y0 + navy, y0 + 1.6, rn, r, WHITE, seg=seg)
    s.barrel("aft-skirt", y0 + 1.6, y_top, r, RIB, seg=seg, stringers=48, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    for a in azs:
        rh, th, up, Rm = frame_at(a)
        root0, root1 = rh * (r + 0.15) + up * (y0 + 0.04), rh * r + up * (y0 + fins_h)   # 4 cm up: not in the aft plate's plane
        tip0, tip1 = rh * (r + span) + up * (y0 + 0.04), rh * (r + span) + up * (y0 + 0.4 * fins_h)
        s.body("fin", "#E9EBED", lib.plate([root0, tip0, tip1, root1], 0.1, th))


# ---- the vehicles --------------------------------------------------------------------------------------------------
def lm4b(seg):
    R, R3 = 1.675, 1.43
    st = {}
    s1 = Stage("stage1")
    bells(s1, "yf20", 4, 0.62, 0.9, 0.17, 0.42, 0.9, BELL, head=0.35)
    finned_skirt(s1, 0.9, 3.7, R, 1.6, 0.62, seg, navy=0.24)
    tube(s1, "fuel-tank", 3.7, 10.4, R, WHITE, seg, welds=3)
    s1.barrel("intertank", 10.4, 11.3, R, RIB, seg=seg, stringers=48, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    tube(s1, "ox-tank", 11.3, 21.9, R, WHITE, seg, welds=3)
    roll_marks(s1, "roll-mark", (90, 270), R, 4.3, 21.4)
    rh, th, up, Rm = frame_at(200)
    s1.body("cable-tunnel", "#D9DCDF", rod(rh * (R + 0.07) + up * 3.9, rh * (R + 0.07) + up * 21.5, 0.08, 6))
    st["stage1"] = s1
    s2 = Stage("stage2")
    open_truss(s2, 21.9, 23.15, R, seg)
    tube(s2, "s2-tanks", 23.15, 30.4, R, WHITE, seg, welds=2)
    roll_marks(s2, "roll-mark", (90, 270), R, 24.2, 30.0)
    band(s2, "s2-navy", 23.3, 0.2, R, NAVY, seg)
    s2.cone("s3-interstage", 30.4, 33.2, R, R3, RIB, seg=seg)
    ribs = []
    for k in range(32):
        a = math.radians(360.0 * k / 32)
        d = V(math.cos(a), 0, math.sin(a))
        ribs.append(rod(d * (R + 0.015) + V(0, 30.45, 0), d * (R3 + 0.03) + V(0, 33.15, 0), 0.022, 3))
    s2.body("s3-interstage-ribs", "#C7CACE", merge(ribs))
    for a in (110, 290):
        s2.pad("s2-box", 28.6, a, R, (0.35, 0.8, 0.18), "#E3E5E7")
    st["stage2"] = s2
    s3 = Stage("stage3")
    tube(s3, "s3-tank", 33.2, 35.6, R3, WHITE, seg, welds=1)
    band(s3, "s3-navy", 35.45, 0.25, R3, NAVY, seg)
    st["stage3"] = s3
    f = Stage("fairing")
    top = fairing(f, 35.6, R3, 1.6, 1.62, 3.4, 3.5, seg, cap_h=0.35, r_end=0.42)
    st["fairing"] = f
    return st, top


def lm2f(seg):
    R, RB, RF = 1.675, 1.125, 1.9
    st = {}
    s1 = Stage("stage1")
    bells(s1, "yf20b", 4, 0.62, 0.9, 0.17, 0.42, 0.9, BELL, head=0.35)
    s1.plate_disc("aft-plate", 0.9, R + 0.1, DARK, up=False, seg=seg)
    for ya, yb, c in ((0.9, 1.4, RIB), (1.4, 2.4, NAVY), (2.4, 3.4, RIB)):   # the navy band as the skirt's own faces
        s1.barrel("aft-skirt", ya, yb, R, c, seg=seg, stringers=48, stringer_col="#CFD2D6" if c == RIB else "#2A3666", stringer_h=0.02, stringer_w=0.05)
    tube(s1, "fuel-tank", 3.4, 10.6, R, WHITE, seg, welds=3)
    s1.barrel("intertank", 10.6, 11.5, R, RIB, seg=seg, stringers=48, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    tube(s1, "ox-tank", 11.5, 22.9, R, WHITE, seg, welds=3)
    for a in (0, 90, 180, 270):
        s1.pad("fwd-attach-pad", 13.0, a + 45, R, (0.6, 0.6, 0.15), METAL)
    st["stage1"] = s1
    s2 = Stage("stage2")
    open_truss(s2, 22.9, 24.0, R, seg)
    tube(s2, "s2-tanks", 24.0, 39.2, R, WHITE, seg, welds=3)
    roll_marks(s2, "roll-mark", (90, 270), R, 34.5, 39.0, step=0.5, size=(0.2, 0.25))
    for a in (90, 270):
        for y in (35.0, 32.5, 29.5, 26.5):
            rect(s2, a, 0.22, y - 0.15, y + 0.15, NAVY)
    band(s2, "s2-ribbed", 26.8, 0.5, R, RIB, seg)
    st["stage2"] = s2
    f = Stage("fairing")
    base = 39.2
    f.add("fairing-flare", "body", FAIR, lib.lathe((0, base, 0), (0, 1, 0), [(0.0, R), (0.75, RF)], seg))
    tube(f, "fairing-skin", base + 0.75, base + 8.7, RF, FAIR, seg, welds=0)
    f.add("fairing-cone", "body", FAIR, lib.lathe((0, base + 8.7, 0), (0, 1, 0), [(0.0, RF), (3.6, 0.52)], seg))
    f.plate_disc("fairing-top", base + 12.3, 0.52, "#E3E5E7", seg=24)
    band(f, "fairing-navy", base + 8.55, 0.32, RF, NAVY, seg)
    band(f, "fairing-sep-line", base + 1.2, 0.04, RF, "#8C9096", seg)
    # the four flaps folded against the fairing, and the window of the orbital module's grille
    for a in (45, 135, 225, 315):
        rh, th, up, Rm = frame_at(a)
        f.body("escape-flap", "#E3E5E7", box(rh * (RF + 0.08) + up * (base + 5.0), (0.75, 2.6, 0.14), Rm))
        f.body("flap-hinge", METAL, box(rh * (RF + 0.05) + up * (base + 6.35), (0.5, 0.15, 0.1), Rm))
    f.pad("grille", base + 6.9, 0, RF, (1.1, 1.4, 0.03), "#8F949A")
    for a in (60, 240):
        f.pad("fairing-vent", base + 3.0, a, RF, (0.3, 0.3, 0.05), "#B9BDC2")
    st["fairing"] = f
    t = Stage("escape-tower")
    y0 = base + 12.3
    t.body("tower-base", "#E6E8EA", frustum((0, y0, 0), (0, y0 + 0.7, 0), 0.5, 0.33, 16))
    t.body("tower", "#E9EBED", frustum((0, y0 + 0.7, 0), (0, 57.0, 0), 0.33, 0.28, 16, caps=False))
    for k in range(4):   # the escape motor's canted nozzles
        a = math.radians(45 + 90 * k)
        d = V(math.cos(a), 0, math.sin(a))
        p = d * 0.3 + V(0, 54.1, 0)
        t.body("escape-nozzle", "#7E1E22", frustum(p, p + d * 0.32 - V(0, 0.28, 0), 0.08, 0.15, 10))
    t.ring("tower-ring", 54.3, 0.3, 0.12, NAVY, lift=0.01, seg=16)
    t.body("tower-nose", "#E9EBED", frustum((0, 57.0, 0), (0, 57.6, 0), 0.28, 0.12, 16, caps=False))
    t.body("tower-spike", "#C9CCD0", frustum((0, 57.6, 0), (0, 58.34, 0), 0.06, 0.02, 8))
    for k in range(4):
        a = math.radians(90 * k)
        d = V(math.cos(a), 0, math.sin(a))
        t.body("tower-canard", "#D0D3D7", box(d * 0.36 + V(0, 56.6, 0), (0.05, 0.5, 0.2), frame_at(90 * k)[3]))
    st["escape-tower"] = t
    for k, az in enumerate((45, 135, 225, 315)):
        b = Stage("booster-%s" % "abcd"[k])
        booster(b, az, R + RB + 0.12, RB, 0.6, 1.5, 13.7, 16.6, 24, nozzle=(0.17, 0.42, 0.9), flare=(1.5, 3.0, RB + 0.22),
                fin=(1.55, 3.6, 1.15), bands=((1.9, 0.9), (13.55, 0.25)), marks=(3.4, 13.2), nose_kind="cone", struts=(2.6, 13.0))
        st[b.name] = b
    return st, 58.34


def kerosene_aft(s, y_top, r, seg, n_eng, ring, bell=(0.24, 0.62, 1.25), skirt_col=RIB, navy=None):
    """A YF-100 family aft end: n bells on a ring, exits on y = 0, a ribbed aft skirt up to y_top; `navy` = (y, h): a navy band
    as the skirt's own faces (BRIEF-3D-ALL, no coplanar layers)."""
    rt, re, L = bell
    bells(s, "yf100", n_eng, ring, L, rt, re, L, KBELL, az0=0.0 if n_eng == 2 else 45.0, head=0.45)
    s.plate_disc("aft-plate", L, r - 0.02, DARK, up=False, seg=seg)
    cuts = [(L, y_top, skirt_col)]
    if navy:
        ya, yb = navy[0] - navy[1] / 2, navy[0] + navy[1] / 2
        cuts = [(L, ya, skirt_col), (ya, yb, NAVY), (yb, y_top, skirt_col)]
    for a, b, c in cuts:
        if b - a < 1e-6:
            continue
        s.barrel("aft-skirt", a, b, r, c, seg=seg, stringers=seg, stringer_col="#CFD2D6" if c != NAVY else "#2A3666", stringer_h=0.02, stringer_w=0.05)


# The 6A's four boosters at 20 sides and its core at 40: the whole stack under the 20000-triangle cap for one file.
BSEG, CSEG = 20, 40


def lm6a(seg):
    seg = min(seg, CSEG)
    R, RB, RF = 1.675, 1.0, 2.1
    st = {}
    s1 = Stage("stage1")
    kerosene_aft(s1, 3.2, R, seg, 2, 0.75, navy=(1.9, 0.45))
    tube(s1, "fuel-tank", 3.2, 12.5, R, WHITE, seg, welds=3)
    tube(s1, "intertank", 12.5, 13.2, R, RIB, seg, welds=0)
    tube(s1, "ox-tank", 13.2, 30.8, R, WHITE, seg, welds=4)
    for a in (0, 180):
        checker(s1, "checker", a, R, 17.5, 30.2)
    band(s1, "s1-navy", 30.8, 0.3, R, NAVY, seg)
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.barrel("interstage", 30.95, 32.6, R, RIB, seg=seg, stringers=seg, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    tube(s2, "s2-tank", 32.6, 39.0, R, WHITE, seg, welds=1)
    band(s2, "s2-navy", 34.6, 0.22, R, NAVY, seg)
    for a in (0, 180):
        checker(s2, "checker", a, R, 35.0, 38.6)
    band(s2, "s2-navy-top", 38.85, 0.3, R, NAVY, seg)
    for a in (110, 290):
        s2.pad("s2-box", 33.5, a, R, (0.35, 0.8, 0.18), "#E3E5E7")
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 39.0, R, 1.7, RF, 5.1, 4.2, seg, cap_h=0.3, r_end=0.42)
    band(f, "fairing-navy", 39.0 + 1.7 + 5.1 - 0.15, 0.12, RF, NAVY, seg)
    st["fairing"] = f
    for k, az in enumerate((45, 135, 225, 315)):
        b = Stage("booster-%s" % "abcd"[k])
        booster(b, az, R + RB + 0.15, RB, 0.35, 1.8, 16.5, 18.5, BSEG, nozzle=(0.22, 0.5, 1.45), flare=(0.8, 1.8, RB + 0.18),
                fin=(0.85, 2.4, 0.75), bands=((1.95, 0.3), (16.35, 0.25)), chk=(2.6, 16.0), struts=(2.4, 15.5))
        st[b.name] = b
    return st, top


def lm6c(seg):
    R, R2 = 1.675, 1.45
    st = {}
    s1 = Stage("stage1")
    kerosene_aft(s1, 3.0, R, seg, 2, 0.75, navy=(1.6, 0.55))
    tube(s1, "fuel-tank", 3.0, 11.6, R, WHITE, seg, welds=3)
    tube(s1, "intertank", 11.6, 12.3, R, RIB, seg, welds=0)
    tube(s1, "ox-tank", 12.3, 27.9, R, WHITE, seg, welds=4)
    for a in (110, 290):
        s1.pad("side-pod", 13.2, a, R, (0.4, 0.9, 0.2), "#E3E5E7")
    rh, th, up, Rm = frame_at(200)
    s1.body("cable-tunnel", "#D9DCDF", rod(rh * (R + 0.07) + up * 3.2, rh * (R + 0.07) + up * 27.5, 0.08, 6))
    band(s1, "s1-navy", 27.75, 0.3, R, NAVY, seg)
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.cone("interstage", 27.9, 30.0, R, R2, RIB, seg=seg)
    tube(s2, "s2-tank", 30.0, 34.2, R2, WHITE, seg, welds=1)
    band(s2, "s2-navy", 30.3, 0.2, R2, NAVY, seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 34.2, R2, 1.0, R, 4.2, 3.6, seg, cap_h=0.3, r_end=0.4)
    band(f, "fairing-navy", 35.4, 0.15, R, NAVY, seg)
    st["fairing"] = f
    return st, top


def lm8a(seg):
    R, RB, RF = 1.675, 1.125, 2.6
    st = {}
    s1 = Stage("stage1")
    kerosene_aft(s1, 3.0, R, seg, 2, 0.78)
    tube(s1, "fuel-tank", 3.0, 11.0, R, WHITE, seg, welds=3)
    tube(s1, "intertank", 11.0, 11.7, R, RIB, seg, welds=0)
    tube(s1, "ox-tank", 11.7, 25.1, R, WHITE, seg, welds=4)
    rh, th, up, Rm = frame_at(90)
    s1.body("cable-tunnel", "#D9DCDF", rod(rh * (R + 0.07) + up * 3.2, rh * (R + 0.07) + up * 24.8, 0.08, 6))
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.barrel("interstage", 25.1, 29.5, R, RIB, seg=seg, stringers=56, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    for a in (90, 270):
        s2.pad("side-fairing", 29.6, a, R, (0.7, 2.5, 0.28), "#E3E5E7")
    tube(s2, "s2-tank", 29.5, 37.7, R, WHITE, seg, welds=2)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 37.7, R, 1.6, RF, 5.4, 5.8, seg, cap_h=0.4, r_end=0.55)
    st["fairing"] = f
    for k, az in enumerate((0, 180)):
        b = Stage("booster-%s" % "ab"[k])
        booster(b, az, R + RB + 0.05, RB, 0.15, 3.0, 24.2, 27.3, 28, nozzle=(0.24, 0.58, 1.2), flare=(1.2, 3.0, RB + 0.3),
                fin=(1.25, 3.4, 0.95), bands=(), struts=(3.6, 23.6))
        rh, th, up, Rm = frame_at(az)
        b.body("b-cable", "#D9DCDF", rod(rh * (R + RB + 0.05) + th * (RB + 0.05) + up * 3.3, rh * (R + RB + 0.05) + th * (RB + 0.05) + up * 23.8, 0.06, 6))
        c = rh * (R + RB + 0.05)
        band(b, "b-ring", 14.85, 0.5, RB, RIB, 28, cx=(c[0], 0, c[2]))
        st[b.name] = b
    return st, top


def lm12(seg):
    R, RF = 1.9, 2.6
    st = {}
    s1 = Stage("stage1")
    kerosene_aft(s1, 4.4, R, seg, 4, 0.95, bell=(0.24, 0.6, 1.13), navy=(4.15, 0.5))
    tube(s1, "fuel-tank", 4.4, 18.0, R, WHITE, seg, welds=4)
    tube(s1, "intertank", 18.0, 19.2, R, RIB, seg, welds=0)
    for a in (0, 180):
        s1.pad("side-pod", 18.7, a + 90, R, (0.45, 1.0, 0.2), "#E3E5E7")
    tube(s1, "ox-tank", 19.2, 37.7, R, WHITE, seg, welds=4)
    # the cable raceway with its ladder of clamps, up the side the render sees
    rh, th, up, Rm = frame_at(0)
    s1.body("raceway", "#D9DCDF", box(rh * (R + 0.06) + up * 21.0, (0.16, 33.0, 0.12), Rm))
    clamps = [box(rh * (R + 0.09) + th * 0.12 + up * y, (0.1, 0.06, 0.06), Rm) for y in np.arange(4.8, 37.4, 0.55)]
    s1.body("raceway-clamps", "#8F949A", merge(clamps))
    band(s1, "s1-navy", 37.9, 0.4, R, NAVY, seg)
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.barrel("interstage", 38.1, 41.4, R, RIB, seg=seg, stringers=56, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    for a in (60, 300):
        s2.pad("s2-pod", 42.4, a, R, (0.35, 0.7, 0.18), "#E3E5E7")
    tube(s2, "s2-tank", 41.4, 48.0, R, WHITE, seg, welds=2)
    band(s2, "s2-navy-wide", 44.5, 1.45, R, NAVY, seg)
    for a in (-20, 20):
        s2.pad("s2-port", 44.5, a, R, (0.25, 0.25, 0.03), "#C9CCD0")
    band(s2, "s2-navy-top", 47.9, 0.3, R, NAVY, seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 48.0, R, 1.9, RF, 6.1, 6.0, seg, cap_h=0.4, r_end=0.55)
    st["fairing"] = f
    return st, top


VARIANTS = {
    "long-march-4b": (lm4b, 44.1),
    "long-march-2f": (lm2f, 58.34),
    "long-march-6a": (lm6a, 50.0),
    "long-march-6c": (lm6c, 43.0),
    "long-march-8a": (lm8a, 50.5),
    "long-march-12": (lm12, 62.0),
}


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (published %.2f), %.2f m across, base at %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.05 and abs(lo[1]) < 0.02, (veh.name, h, want, lo[1])


def build(variant, seg=48):
    fn, total = VARIANTS[variant]
    stages, _ = fn(seg)
    veh = Vehicle(variant + "-launch")
    for name, s in stages.items():
        veh.add(name, paint(s), (0.0, 0.0, 0.0))
    return veh, total


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    for v in (sys.argv[2:] or list(VARIANTS)):
        veh, total = build(v)
        check_height(veh, total)
        veh.export(os.path.join(out, v + "-launch.json"))
