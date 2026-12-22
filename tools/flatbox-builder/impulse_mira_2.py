"""Impulse Space Mira, the upgraded form (deployable, sun-tracking wings), unveiled August 2025: LEO Express 3 (Transporter-15,
November 2025) was its first flight; LEO Express 4 (October 2026) is listed with it as Mira 3, 4. LEO Express 1 and 2 flew the first,
fixed-array form: see impulse_mira.py.

Metres, the app's axes: the wings out along +/-X with their cells to +Y, which is also the thruster side (the base); the payload deck
faces -Y. Mira is a transfer vehicle with no fixed Earth face: +Z is the long side with the two square patches. The origin is the
middle of the bus.

PUBLISHED (impulsespace.com/updates/introducing-the-upgraded-mira-bringing-in-space-mobility-to-geo-and-beyond, impulsespace.com/mira):
fixed arrays replaced by deployable, sun-tracking arrays with more than twice the power; eight Saiph thrusters of 6 lbf (nitrous oxide
and ethane); four reaction wheels and four star trackers of Impulse's own; a single-bay form for SpaceX rideshare; payload volume over
1 cubic metre, up to 300 kg; 250 kg (Gunter's Space Page, space.skyrocket.de/doc_sdat/mira-leo-express-3.htm).
READ OFF PICTURES, LOOKED AT ONLY (Impulse's renders on impulsespace.com/mira: front, angle, top, bottom, wingspan views; its factory
photographs on the upgrade page; the LEO-2/LEO-3 flyby image): a bus whose side is a trapezoid, the wide payload deck on top and the
ends sloped where the folded wings lie; bare ribbed aluminium sides with two large salmon-pink square patches and two round pink ports
on the long side; the deck an aluminium plate pierced with rows of square holes, black hinge brackets at its four corners; under the
bus a thinner box, then a propulsion block with a turbine-like rosette in the middle, coiled separation springs at the corners; each
wing a small inner panel and three large ones, the cells deep blue in big squares on the thruster side, the back white with orange
Kapton round square windows; the stowed wings show orange edges (not drawn: this is the deployed form).
OURS (not published): every size: the deck 1.6 m long (scaled from a CubeSat dispenser in the factory photographs), and from it the
bus 0.36 m deep, 0.87 m across, the base 1.25 m, the wings 1.8 m each (span about 5.2 m, scaled off the wingspan view), and every small part.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "impulse-mira-2"
LT, LB, H, D = 1.6, 1.25, 0.36, 0.87
ALU = "#C3C8CE"
ALU_D = "#8F97A3"
DARK = "#24272D"
CELL = "#1F2B4D"
ORANGE = "#D2601F"
PINK = "#D7AE9C"
WHITE = "#E6E8E6"


def build():
    m = Model(FILE_ID)
    ty, by = -H / 2, H / 2
    # THE BUS: a prism of the trapezoid (wide deck at -Y, the base at +Y) across Z, bare aluminium with ribs on the long sides
    outline = [V(-LT / 2, ty, 0), V(LT / 2, ty, 0), V(LB / 2, by, 0), V(-LB / 2, by, 0)]
    m.add("bus", "body", ALU, plate(outline, D, (0, 0, 1)))
    for sz in (-1, 1):
        z = sz * (D / 2 + 0.003)
        gap = 0.36 if sz > 0 else 0.26     # the ribs stop at the patches' edges (no rib under a patch: no two faces on one plane)
        ribs = []
        for k in range(7):
            y, L = ty + 0.03 + k * 0.05, LB + (LT - LB) * (1 - (0.03 + k * 0.05) / H) - 0.06
            if -0.165 < y < 0.125:
                ribs += [box((sx * (gap + L / 2) / 2, y, z), (L / 2 - gap, 0.006, 0.004)) for sx in (-1, 1)]
            else:
                ribs.append(box((0, y, z), (L, 0.006, 0.004)))
        m.add("rib", "body", ALU_D, merge(ribs))
    zf = D / 2 + 0.006
    # the long side (+Z): two salmon patches, two round ports, small connector plates; the -Z side: one patch
    m.add("patch", "body", PINK, merge([box((x, -0.02, zf), (0.34, 0.27, 0.006), faces="xXyYZ") for x in (-0.18, 0.18)] + [box((0, -0.02, -zf), (0.5, 0.27, 0.006), faces="xXyYz")]))
    for x in (-0.52, 0.52):
        m.add("port", "body", PINK, frustum((x, 0.02, zf), (x, 0.02, zf + 0.012), 0.08, 0.08, 16))
        m.add("port-eye", "body", DARK, frustum((x, 0.02, zf + 0.012), (x, 0.02, zf + 0.018), 0.025, 0.025, 10))
        m.add("port", "body", PINK, box((x, -0.11, zf), (0.06, 0.06, 0.008), faces="xXyYZ"))
    # THE DECK (-Y): an aluminium plate pierced with rows of square holes (dark squares), black hinge brackets at the corners
    # NO LAYERS: the deck's -Y face is the plate and its holes cut from one plane (inlay; u = X, v = Z, the face looks along -Y)
    m.add("deck", "body", ALU, box((0, ty - 0.008, 0), (LT - 0.04, 0.016, D - 0.04), faces="xXYzZ"))
    holes = []
    for i in range(16):
        for j in range(9):
            if 4 <= i <= 11 and 2 <= j <= 6:
                continue
            x, z = -LT / 2 + 0.08 + (LT - 0.16) * (i + 0.5) / 16, -D / 2 + 0.06 + (D - 0.12) * (j + 0.5) / 9
            holes.append((x - 0.0225, x + 0.0225, z - 0.0225, z + 0.0225))
    plate_m, holes_m = inlay((0, ty - 0.016, 0), (1, 0, 0), (0, 0, 1), -(LT - 0.04) / 2, (LT - 0.04) / 2, -(D - 0.04) / 2, (D - 0.04) / 2, [holes])
    m.add("deck", "body", ALU, plate_m)
    m.add("deck-holes", "body", DARK, holes_m)
    for sx in (-1, 1):
        for sz in (-1, 1):
            m.add("hinge-bracket", "body", DARK, prism((sx * (LT / 2 - 0.05), ty - 0.06, sz * (D / 2 - 0.08)), (0, 0, 1), 3, 0.14, 0.05))
    # the four star trackers at the deck's corners, looking out over the long sides
    for sx in (-1, 1):
        for sz in (-1, 1):
            tracker_clear(m, (sx * (LT / 2 - 0.22), ty - 0.016, sz * (D / 2 - 0.1)), (sx * 0.3, -0.35, sz * 1), up=(0, -1, 0), r=0.025)
    # THE BASE (+Y): a thinner box, the propulsion block with its rosette, eight thrusters in pairs at the corners, separation springs
    m.add("base", "body", ALU_D, box((0, by + 0.05, 0), (LB - 0.12, 0.1, D - 0.1)))
    m.add("base-plate", "body", WHITE, box((0, by + 0.105, 0), (LB - 0.2, 0.01, D - 0.16)))
    m.add("prop-block", "body", ALU, box((0, by + 0.17, 0), (0.42, 0.12, 0.42)))
    for z in (-0.09, 0.09):
        c = V(0, by + 0.242, z)
        m.add("rosette", "body", DARK, frustum(c - V(0, 0.012, 0), c, 0.085, 0.085, 16))
        m.add("rosette-vane", "body", ALU, merge([prism(c + V(math.cos(t) * 0.05, 0.004, math.sin(t) * 0.05), (0, 1, 0), 3, 0.04, 0.008) for t in [2 * math.pi * k / 7 for k in range(7)]]))
        m.add("rosette-hub", "body", ALU, frustum(c, c + V(0, 0.02, 0), 0.02, 0.012, 10))
    for sx in (-1, 1):
        for sz in (-1, 1):
            p = V(sx * (LB / 2 - 0.12), by + 0.1, sz * (D / 2 - 0.1))
            m.add("spring", "body", ALU_D, merge([torus(p + V(0, 0.012 * k, 0), (0, 1, 0), 0.03, 0.005, 10, 3) for k in range(5)]))
            for k in (-1, 1):
                q = p + V(-sx * 0.12, 0.02, k * 0.035)
                w = unit(V(sx * 0.2, 1, sz * 0.15))
                m.add("thruster-valve", "body", ALU, frustum(q, q + w * 0.04, 0.014, 0.014, 8))
                m.add("thruster-nozzle", "body", DARK, frustum(q + w * 0.04, q + w * 0.1, 0.009, 0.026, 12, caps=False))
                m.add("thruster-nozzle", "body", DARK, frustum(q + w * 0.1, q + w * 0.04, 0.025, 0.008, 12, caps=False))
    # THE WINGS: at the sloped ends, a root block and a yoke of struts, a small inner panel and three large ones, cells (+Y) deep
    # blue in big squares, the backs (-Y) white with orange Kapton windows
    wy = 0.02
    xh = LT / 2 - (LT - LB) / 2 * (wy - ty) / H
    for sx in (-1, 1):
        m.add("wing-root", "body", DARK, box((sx * (xh + 0.04), wy, 0), (0.08, 0.05, 0.3)))
        m.add("wing-yoke", "body", ALU_D, merge([rod((sx * (LT / 2 - (LT - LB) / 2 * (y - ty) / H), y, z), (sx * (xh + 0.08), wy, z * 0.5), 0.012, 5) for y in (ty + 0.04, by - 0.04) for z in (-0.3, 0.3)]))
        x = xh + 0.08
        cells, backs = [], []
        for k, (w, h, nu, nv) in enumerate(((0.22, 0.32, 1, 1), (0.5, 0.74, 2, 3), (0.5, 0.74, 2, 3), (0.5, 0.74, 2, 3))):
            xc = sx * (x + w / 2)
            m.add("panel-frame", "body", ALU_D, box((xc, wy, 0), (w - 0.02, 0.025, h), faces="xXzZ"))
            # NO LAYERS: the cell face (+Y) and the back (-Y) each cut into their colours on the panel's own planes (inlay)
            cw, ch = (w - 0.06) / nu, (h - 0.05) / nv
            fr = []
            for a in range(nu):
                for b in range(nv):
                    px, pz = -(w - 0.06) / 2 + cw * (a + 0.5), -(h - 0.05) / 2 + ch * (b + 0.5)
                    fr.append((pz - (ch - 0.015) / 2, pz + (ch - 0.015) / 2, px - (cw - 0.015) / 2, px + (cw - 0.015) / 2))
            face, cm = inlay((xc, wy + 0.0125, 0), (0, 0, 1), (1, 0, 0), -h / 2, h / 2, -(w - 0.02) / 2, (w - 0.02) / 2, [fr])
            m.add("panel-face", "body", ALU, face)
            cells.append(cm)
            br = []
            na = max(1, nu * 2 - 1)
            for a in range(na):
                for b in range(nv * 2):
                    px, pz = -(w - 0.08) / 2 + (w - 0.08) * (a + 0.5) / na, -(h - 0.08) / 2 + (h - 0.08) * (b + 0.5) / (nv * 2)
                    hw, hh = ((w - 0.08) / na - 0.05) / 2, ((h - 0.08) / (nv * 2) - 0.045) / 2
                    br.append((px - hw, px + hw, pz - hh, pz + hh))
            bk, wm = inlay((xc, wy - 0.0125, 0), (1, 0, 0), (0, 0, 1), -(w - 0.02) / 2, (w - 0.02) / 2, -h / 2, h / 2, [br])
            m.add("panel-back", "body", WHITE, bk)
            backs.append(wm)
            if k:
                m.add("panel-hinge", "body", DARK, merge([box((sx * (x - 0.005), wy, z), (0.03, 0.035, 0.05)) for z in (-0.25, 0.25)]))
            x += w + 0.02
        m.add("solar-panel", "solar-panel", CELL, merge(cells))
        m.add("panel-window", "body", ORANGE, merge(backs))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): ALU_D, (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
