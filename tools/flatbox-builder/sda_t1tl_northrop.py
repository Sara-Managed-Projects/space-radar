"""SDA Tranche 1 Transport Layer satellite by Northrop Grumman (T1TL-A, SDA-NG-T1TL-401..421, launched 2026-10-10 as 2026-231):
the relay node of the Space Development Agency's Transport Layer, with optical inter-satellite laser terminals, Ka-band and Link 16.

Metres, the app's axes: +Z the Earth (nadir) face, +X the wing axis, +Y the side the cells face. The origin is the body's centre.
The clean-room photographs show the craft with its laser heads on the deck the photographs put on top; that deck is the zenith (-Z)
here, so the laser heads look out over the limb and the dispenser fittings and Link 16 apertures are on the Earth face.

PUBLISHED: Northrop Grumman, "T1TL by the numbers" (northropgrumman.com/what-we-do/space/missions/proliferated-space-systems/
t1tl-by-the-numbers): plane 1 is 21 craft, a launch mass of more than 9,000 kg (about 430 kg a craft at most, dispenser included),
a stack 25.8 ft (7.9 m) tall, 1,000 km orbit; Northrop Grumman news of 2022 and 2026: optical
inter-satellite links (Mynaric CONDOR Mk3 terminals named in 2022); SDA's award notice (sda.mil): optical terminals for at least four
links, Link 16 and Ka-band payloads. The solar arrays are read off the photographs. No dimensions are
published.
READ OFF PICTURES, LOOKED AT ONLY (Northrop Grumman's three clean-room photographs on the page above and in its 2026 news: the row of
21 finished craft on their carts, the production floor with the payload box still bare, the team fitting a stowed array): a long box,
gold blanket below and on its ends, white radiator panels framed in gold on the long sides above; the top deck in gold with a flat
black-blanket box in the middle and a row of dark, orange-banded stacking cups along it; white laser heads (a boxy base, a turret
and a periscope head with a round window and a laser warning label) at the deck's corners, the one at the front taller; a white
Ka-band dish on a short arm and gimbal at the upper corner of a long side near one end; the solar array stowed flat against each end
as a stack of dark-cell panels with orange-kapton edges, silver hinge rails and hold-downs; blue and orange harness on the sides.
OURS (not published): every size (from people and carts in the pictures: body 2.1 x 1.25 x 1.15 m), four laser heads (three are
seen in each picture), how the arrays deploy (each end's stack unfolds along X as a wing of four panels 1.05 x 1.0 m, cells to +Y),
the Earth face (four Link 16 L-band patch apertures, a Ka-band nadir horn, a GPS patch), the star trackers' place, the four
thrusters, the dish's size (0.48 m).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "sda-t1tl-northrop"
flib.FLUSH_TRACKER = True  # the no-coplanar rule: flush star-tracker lenses
LX, LY, LZ = 2.1, 1.25, 1.15
ZT, ZB = -LZ / 2, LZ / 2           # zenith deck (the photographs' top), Earth face
ZM = 0.0                           # where the gold lower half meets the radiator band (Z grows toward the Earth)
WHITE = "#E9EAE6"
SILVER = "#AEB4BC"
DARK = "#24272D"
ORANGE = "#C46A2A"
CELL = "#22284A"
GOLD = FOIL_GOLD[:2]
BLACKF = FOIL_BLACK[:1]


def laser_head(m, c, tall=0.0, face=(1, 0, 0)):
    """A laser terminal: a white boxy base on the deck (looking along -Z), a turret, and the periscope head with its round window."""
    c = V(c)
    f = unit(V(face))
    up = V(0, 0, -1)
    m.add("oct-base", "body", WHITE, box(c + up * (0.024 + (0.196 + tall) / 2), (0.32, 0.3, 0.196 + tall)))  # standing on the plinth, not through it
    m.add("oct-plinth", "body", SILVER, box(c + up * 0.012, (0.36, 0.34, 0.024)))
    t0 = c + up * (0.22 + tall)
    m.add("oct-turret", "body", SILVER, frustum(t0, t0 + up * 0.05, 0.12, 0.12, 14))
    m.add("oct-turret", "body", WHITE, frustum(t0 + up * 0.05, t0 + up * 0.09, 0.13, 0.11, 14))
    h = t0 + up * 0.2
    R = up_frame(f, (0, 0, -1))
    m.add("oct-head", "body", WHITE, box(h, (0.2, 0.22, 0.2), R))
    m.add("oct-head", "body", WHITE, prism(h + f * 0.1, f, 8, 0.2, 0.05, across_end=0.16))
    # the window a short dark lens standing out of the head's end, the rim a collar round it (no disc lies on another face)
    m.add("oct-window", "mirror", "#1A2230", frustum(h + f * 0.15, h + f * 0.16, 0.055, 0.055, 12))
    m.add("oct-window-rim", "body", SILVER, frustum(h + f * 0.15, h + f * 0.168, 0.07, 0.07, 12, caps=False))
    side = np.cross(f, up)
    m.add("oct-label", "body", "#E8C21E", box(h + side * 0.111, (0.05, 0.002, 0.05), up_frame(side, (0, 0, -1)), faces="Z"))


def wing(m, sgn):
    """One array: the stowed stack on the end face unfolded along X, four panels with orange-kapton edges, cells to +Y."""
    s = sgn
    x0 = s * LX / 2
    z = -0.02
    m.add("sada", "body", DARK, box((x0 + s * 0.05, 0, z), (0.1, 0.24, 0.3)))
    m.add("sada", "body", SILVER, frustum((x0 + s * 0.1, 0, z), (x0 + s * 0.2, 0, z), 0.07, 0.06, 12))
    xe = x0 + s * 0.42
    for k in (-1, 1):
        m.add("yoke", "body", SILVER, rod((x0 + s * 0.2, 0, z), (xe, 0, z + k * 0.42), 0.018, 6))
    m.add("yoke", "body", SILVER, rod((xe, 0, z - 0.48), (xe, 0, z + 0.48), 0.018, 6))
    PL, PW, T, GAP = 1.05, 1.0, 0.028, 0.04
    xs = xe + s * 0.02
    for i in range(4):
        xc = xs + s * PL / 2
        m.add("panel-edge", "body", ORANGE, box((xc, 0, z), (PL, T, PW), faces="xXzZ"))
        m.add("panel-back", "body", DARK, box((xc, 0, z), (PL, T, PW), faces="y"))
        m.add("panel-face", "body", ORANGE, box((xc, 0, z), (PL, T, PW), faces="Y"))
        tiles = []
        nu, nv = 6, 4          # strings across the panel (along Z), cell rows along X
        bd = 0.035
        cw, ch = (PW - 2 * bd) / nu, (PL - 2 * bd) / nv
        for a in range(nu):
            for b in range(nv):
                tiles.append(grid((xc - PL / 2 + bd + ch * (b + 0.5), T / 2 + 0.003, z - PW / 2 + bd + cw * (a + 0.5)), (0, 0, 1), (1, 0, 0), cw - 0.014, ch - 0.01))
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
        # the silver hold-down cups and hinge rails read off the stowed stack
        m.add("hinge", "body", SILVER, merge([box((xs + s * (PL + GAP / 2), 0, z + k * 0.34), (GAP + 0.03, T * 1.5, 0.09)) for k in (-1, 1)]))
        m.add("panel-holddown", "body", SILVER, merge([frustum((xc + s * dx, T / 2, z + dz), (xc + s * dx, T / 2 + 0.012, z + dz), 0.025, 0.025, 8) for dx, dz in ((-0.35, -0.4), (0.35, 0.4))]))
        xs += s * (PL + GAP)


def build():
    m = Model(FILE_ID)
    # --- the body: a dark core, gold blanket on the lower half and the ends, white radiators framed in gold on the long sides above
    m.add("structure", "body", DARK, box((0, 0, 0), (LX - 0.1, LY - 0.1, LZ - 0.06)))  # well inside the crinkled blankets (no face within a crinkle of a blanket)
    hz = ZB - ZM
    blanket(m, "blanket", (0, LY / 2 + 0.01, (ZM + ZB) / 2), (0, 0, 1), (1, 0, 0), hz, LX, GOLD, seed=3, cut=0.16, crinkle=0.026, panels=(1, 3))
    blanket(m, "blanket", (0, -LY / 2 - 0.01, (ZM + ZB) / 2), (1, 0, 0), (0, 0, 1), LX, hz, GOLD, seed=4, cut=0.16, crinkle=0.026, panels=(3, 1))
    for sx in (-1, 1):
        u, v = ((0, 1, 0), (0, 0, 1)) if sx > 0 else ((0, 0, 1), (0, 1, 0))
        su, sv = (LY, LZ) if sx > 0 else (LZ, LY)
        blanket(m, "blanket", (sx * (LX / 2 + 0.01), 0, 0), u, v, su, sv, GOLD, seed=5 + sx, cut=0.16, crinkle=0.026, panels=(2, 2))
    # the radiator band: white panels with gold blanket edges round them
    for sy in (-1, 1):
        y = sy * (LY / 2 + 0.012)
        m.add("radiator", "body", WHITE, box((0, y, (ZT + ZM) / 2), (LX - 0.34, 0.01, (ZM - ZT) - 0.08), faces="Y" if sy > 0 else "y"))
        for xe in (-1, 1):
            u, v = ((0, 0, 1), (1, 0, 0)) if sy > 0 else ((1, 0, 0), (0, 0, 1))
            su, sv = ((ZM - ZT), 0.17) if sy > 0 else (0.17, (ZM - ZT))
            blanket(m, "blanket", (xe * (LX / 2 - 0.085), sy * (LY / 2 + 0.01), (ZT + ZM) / 2), u, v, su, sv, GOLD, seed=9 + xe + 3 * sy, cut=0.15, crinkle=0.012, panels=(1, 1))
        m.add("radiator-trim", "foil", GOLD[0], merge([box((0, y, z), (LX - 0.34, 0.012, 0.06), faces="Y" if sy > 0 else "y") for z in (ZT + 0.02, ZM - 0.02)]))
        # the radiator's fastener rows
        m.add("radiator-bolts", "body", SILVER, merge([box((x, y + sy * 0.006, z), (0.02, 0.004, 0.02), faces="Y" if sy > 0 else "y") for x in np.linspace(-0.85, 0.85, 9) for z in (ZT + 0.08, ZM - 0.08)]))
    # the zenith deck: gold blanket, a flat black-blanket box in the middle, the orange-banded stacking cups along the edges
    blanket(m, "blanket", (0, 0, ZT - 0.01), (0, 1, 0), (1, 0, 0), LY, LX, GOLD, seed=13, cut=0.18, crinkle=0.012, panels=(2, 3))
    blanket_box(m, "black-blanket", (-0.05, 0.0, ZT - 0.09), (1.15, 0.72, 0.15), BLACKF, faces="xXyYz", seed=17, cut=0.2, crinkle=0.016, panels=(2, 1))
    for sy in (-1, 1):
        for x in (-0.55, -0.2, 0.15, 0.5):
            c = V(x, sy * 0.5, ZT - 0.01)
            m.add("cup", "body", DARK, frustum(c, c + V(0, 0, -0.1), 0.045, 0.045, 10))
            m.add("cup-band", "body", ORANGE, frustum(c + V(0, 0, -0.04), c + V(0, 0, -0.065), 0.05, 0.05, 10, caps=False))
    # four laser heads at the deck's corners; the one at the front taller, each looking out over its quarter
    for (sx, sy, tall) in ((1, -1, 0.12), (1, 1, 0.0), (-1, 1, 0.06), (-1, -1, 0.0)):
        laser_head(m, (sx * (LX / 2 - 0.2), sy * (LY / 2 - 0.2), ZT - 0.02), tall=tall, face=(sx, sy, 0))
    # two star trackers on the deck between the heads, looking up and out
    tracker(m, (0.62, 0.0, ZT - 0.02), (0.5, 0, -1), up=(0, 1, 0), r=0.04)
    tracker(m, (-0.65, 0.05, ZT - 0.02), (-0.3, 0.45, -1), up=(1, 0, 0), r=0.04)

    # the Ka-band dish on a short arm and gimbal at the upper corner of the -Y side near the +X end
    base = V(LX / 2 - 0.3, -LY / 2 - 0.02, ZT + 0.2)
    gimbal_dish(m, "ka", base, (0.25, -1, -0.35), 0.24, 0.065, arm=0.2, dish_col=WHITE, back_col=WHITE, arm_col=SILVER, seg=18)
    # the side harness, blue and orange
    harness(m, [(LX / 2 - 0.25, -LY / 2 - 0.03, ZT + 0.25), (LX / 2 - 0.1, -LY / 2 - 0.03, ZT + 0.4), (LX / 2 - 0.1, -LY / 2 - 0.03, ZM + 0.1)], r=0.012, colour="#3A64B8")
    harness(m, [(-LX / 2 + 0.08, LY / 2 + 0.03, ZT + 0.1), (-LX / 2 + 0.08, LY / 2 + 0.03, ZB - 0.15)], r=0.01, colour=ORANGE)

    # --- the Earth face: the four dispenser fittings, four Link 16 patch apertures, a Ka-band nadir horn, a GPS patch
    blanket(m, "blanket", (0, 0, ZB + 0.01), (1, 0, 0), (0, 1, 0), LX, LY, GOLD, seed=21, cut=0.2, crinkle=0.01, panels=(3, 2))
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = V(sx * 0.82, sy * 0.48, ZB)
            m.add("fitting", "body", SILVER, frustum(c, c + V(0, 0, 0.07), 0.06, 0.05, 10))
            m.add("fitting-band", "body", ORANGE, frustum(c + V(0, 0, 0.02), c + V(0, 0, 0.04), 0.062, 0.062, 10, caps=False))
    for (x, y) in ((-0.42, -0.25), (-0.42, 0.25), (0.42, -0.25), (0.42, 0.25)):
        c = V(x, y, ZB + 0.02)
        m.add("link16", "body", WHITE, box(c + V(0, 0, 0.02), (0.3, 0.3, 0.04)))
        m.add("link16-patch", "body", SILVER, box(c + V(0, 0, 0.042), (0.2, 0.2, 0.004), faces="Z"))
    h0 = V(0.0, 0.0, ZB + 0.02)
    m.add("ka-horn", "body", SILVER, frustum(h0, h0 + V(0, 0, 0.18), 0.05, 0.11, 14, caps=False))
    m.add("ka-horn-in", "body", DARK, disc(h0 + V(0, 0, 0.01), (0, 0, 1), 0.05, 12))
    m.add("gps", "body", WHITE, frustum((0.0, 0.42, ZB + 0.02), (0.0, 0.42, ZB + 0.05), 0.07, 0.06, 12))
    # thrusters: four small nozzles at the Earth face's -X corners, firing along -X
    for sy in (-1, 1):
        for sz in (0.3, 0.45):
            p = V(-LX / 2 - 0.02, sy * 0.45, sz)
            m.add("thruster", "body", SILVER, frustum(p, p + V(-0.06, 0, 0), 0.02, 0.035, 10, caps=False))
            m.add("thruster", "body", DARK, box(p + V(0.02, 0, 0), (0.05, 0.07, 0.07)))

    # --- the arrays
    for sgn in (-1, 1):
        wing(m, sgn)
    return palette(m, {(None, "#8E959F"): SILVER, (None, "#9AA1AB"): SILVER, (None, "#B9BEC6"): SILVER, (None, "#8F97A3"): SILVER,
                       (None, "#C9CED6"): WHITE, (None, "#E9EBEE"): WHITE, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK,
                       (None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#E8C21E"): ORANGE, (None, "#3A64B8"): SILVER,
                       ("mirror", "#1A2230"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
