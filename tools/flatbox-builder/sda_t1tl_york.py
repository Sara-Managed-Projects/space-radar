"""SDA Tranche 1 Transport Layer, York Space Systems lot (T1TL-B, 2025-203, PRAETORIAN SDA_601..621; T1TL-E, 2026-163, SDA_501..521):
the York-built optical-relay satellites of the Proliferated Warfighter Space Architecture, on York's LX-CLASS bus.

Metres, the app's axes: +Z the Earth face (the Link 16 array), +X the wing axis, +Y the side the cells face. The origin is the box's centre.

PUBLISHED: York's LX-CLASS platform, 34 x 34 in (0.86 m) stowed cross-section, 1.5 kW peak power (yorkspacesystems.com/platforms);
the T1 satellites on LX-CLASS with Skyloom optical terminals and ExoTerra propulsion modules (Payload, Aug 2025); SDA's T1TL
requirement of optical terminals for at least four simultaneous links, a Link 16 payload and a Ka-band payload (SDA contract award,
as reported); about 300 kg (McDowell's GCAT).
READ OFF PICTURES, LOOKED AT ONLY (York Space Systems photographs, no reuse licence): the T1TL full stack of 21 satellites (Satellite
Today, Aug 2025, and The Defense Post, Jul 2026) and three T1TL-E satellites in the Vandenberg clean room (Spaceflight Now, Jul 2026):
a bare-aluminium box with gold tape at its edges; on the outward (Earth) face a grey square ground plate turned 45 degrees to the box
with a four-by-four field of gold lattice towers (the Link 16 array); in the face's corners two white optical-terminal heads (a block
and a round turret) and two small white patch panels of six gold patches, a white gimballed dish on the far edge, amber-wrapped units at
the corners; one solar wing of three panels stowed flat on one side face (three gold-edged panel edges seen in the stack), black cells
about 14 by 9 to a panel; two small grey sensor boxes at the top edge; the satellite stands on its separation ring.
OURS (not published): the box's 0.8 m depth, the panels' size (0.95 x 0.8 m) and the wing's deployed line (hinged at the box's +X+Y
edge, swung out flat along +X; no deployed picture seen), the towers' height, the dish's size and gimbal, the amber units read as two
more optical terminals, the radiator patches on the +/-Y faces, the star trackers, the ExoTerra Hall thruster and its tank on the
zenith face, the ring's 0.4 m diameter.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "sda-t1tl-york"
flib.FLUSH_TRACKER = True  # the no-coplanar rule: flush star-tracker lenses
W, D = 0.86, 0.8              # box: 0.86 x 0.86 (published), 0.8 deep along Z (ours)
ALU = "#B9BEC6"
GREY = "#8F97A3"
WHITE = "#E6E8E6"
DARK = "#24272D"
GOLD = "#C9A24A"
PLATE = "#9C9A8C"
CELL = "#1B2233"
AMBER = FOIL_AMBER


def lattice_tower(base, h=0.22, a=0.055):
    """One Link 16 element: a gold open lattice tower (four corner rods, rings of cross bars) with a crossbar at its top."""
    b = V(base)
    parts = [rod(b + V(sx * a / 2, sy * a / 2, 0), b + V(sx * a / 2, sy * a / 2, h), 0.004, 3) for sx in (-1, 1) for sy in (-1, 1)]
    for z in (0.05, 0.11, 0.17):
        parts.append(box(b + V(0, 0, z), (a + 0.01, a + 0.01, 0.008), faces="xXyYZ"))
    parts.append(box(b + V(0, 0, h + 0.006), (0.09, 0.03, 0.012)))
    parts.append(box(b + V(0, 0, h + 0.004), (0.03, 0.06, 0.008)))
    return merge(parts)


def optical_head(m, c, look, label="optical-terminal", col=WHITE):
    """An optical terminal as the stack photo shows it: a square body and a round turret on its side, a dark window."""
    c, look = V(c), unit(V(look))
    R = up_frame(V(0, 0, 1), look)
    m.add(label, "body", col, box(c + V(0, 0, 0.06), (0.12, 0.12, 0.12)))
    t = c + V(0, 0, 0.07) + look * 0.06
    m.add(label + "-turret", "body", col, frustum(t, t + look * 0.07, 0.055, 0.05, 12))
    m.add(label + "-turret", "body", col, sphere(t + look * 0.07, 0.05, 4, 10, top=90, axis=tuple(look)))
    m.add(label + "-window", "mirror", DARK, disc(t + look * 0.105 + V(0, 0, 0.015), look, 0.022, 8))


def build():
    m = Model(FILE_ID)
    h = W / 2
    zt = D / 2
    # --- THE BOX: bare aluminium panels, gold tape along the edges
    m.add("structure", "body", ALU, box((0, 0, 0), (W, W, D)))
    tape = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            tape.append(box((sx * h, sy * h, 0), (0.025, 0.025, D + 0.01)))
        for sz in (-1, 1):
            tape.append(box((sx * h, 0, sz * zt), (0.025, W + 0.025, 0.025)))
            tape.append(box((0, sx * h, sz * zt), (W + 0.025, 0.025, 0.025)))
    m.add("tape", "body", GOLD, merge(tape))
    # panel seams on the bare faces
    m.add("seam", "body", GREY, merge([box((0, s * (h + 0.002), z), (W - 0.04, 0.004, 0.012), faces="xXzZ" + ("Y" if s > 0 else "y")) for s in (-1, 1) for z in (-0.15, 0.2)]
                                     + [box((-h - 0.002, 0, z), (0.004, W - 0.04, 0.012), faces="xyYzZ") for z in (-0.15, 0.2)]))
    # radiator patches on +/-Y (ours): white, with a dark seam
    for s in (-1, 1):
        m.add("radiator", "body", WHITE, box((-0.1, s * (h + 0.004), -0.12), (0.5, 0.008, 0.42), faces="xXzZ" + ("Y" if s > 0 else "y")))
    # --- THE EARTH FACE: the Link 16 array, a grey ground plate turned 45 degrees with a 4 x 4 field of gold lattice towers
    R45 = rot((0, 0, 1), 45)
    side = 0.6
    m.add("link16-plate", "body", PLATE, box((0, 0, zt + 0.015), (side, side, 0.03), R45, faces="xXyYZ"))
    m.add("link16-rim", "body", GOLD, xf(merge([box((0, k * side / 2, zt + 0.035), (side, 0.012, 0.01)) for k in (-1, 1)]
                                                + [box((k * side / 2, 0, zt + 0.035), (0.012, side, 0.01)) for k in (-1, 1)]), R45))
    towers = []
    for i in range(4):
        for j in range(4):
            p = V(-side / 2 + side * (i + 0.5) / 4, -side / 2 + side * (j + 0.5) / 4, 0)
            towers.append(xf(lattice_tower((0, 0, 0)), R45, R45 @ p + V(0, 0, zt + 0.03)))
    m.add("link16-element", "body", GOLD, merge(towers))
    # feed lines between the towers on the plate
    m.add("link16-feed", "body", GOLD, xf(merge([box((0, -side / 2 + side * (j + 0.5) / 4, zt + 0.032), (side * 0.75, 0.006, 0.003)) for j in range(4)]), R45))
    # the face's corners: two white optical-terminal heads, two white patch panels, amber-wrapped units, sensors
    ze = zt
    optical_head(m, (-h + 0.12, h - 0.12, ze), (-1, 1, 0.6))
    optical_head(m, (h - 0.12, -h + 0.12, ze), (1, -1, 0.6))
    for sx, sy in ((1, 1), (-1, -1)):
        c = V(sx * (h - 0.12), sy * (h - 0.12), ze)
        blanket_box(m, "amber-unit", c + V(0, 0, 0.035), (0.14, 0.14, 0.07), AMBER, faces="xXyYZ", seed=4 + sx, cut=0.07, crinkle=0.008, panels=(1, 1), pad=0.004)
        pc = c + V(0, 0, 0.08)
        m.add("patch-panel", "body", WHITE, box(pc, (0.12, 0.12, 0.025)))
        m.add("patch", "body", GOLD, merge([box(pc + V(-0.03 + 0.06 * a, -0.035 + 0.035 * b, 0.014), (0.022, 0.022, 0.003)) for a in (0, 1) for b in (0, 1, 2)]))
    # the Ka-band dish on a gimbal at the -X edge (white)
    gimbal_dish(m, "ka", (-h + 0.06, 0, ze), (-0.55, 0, 1), 0.13, 0.04, arm=0.2, dish_col=WHITE, back_col=WHITE, arm_col=DARK, seg=16)
    m.add("ka-box", "body", WHITE, box((-h + 0.14, 0.13, ze + 0.06), (0.1, 0.1, 0.12)))
    # two small grey sensor boxes on the +Y top edge (as the clean-room photo)
    for x in (-0.12, 0.08):
        m.add("sensor", "body", GREY, box((x, h - 0.05, ze + 0.04), (0.09, 0.07, 0.08)))
        m.add("sensor-eye", "body", DARK, disc((x, h - 0.05, ze + 0.086), (0, 0, 1), 0.022, 8))
    # --- THE SIDES: two amber-wrapped optical terminals at the +X edge (the stack's amber corner units), harness
    for sy in (-1, 1):
        c = V(h - 0.02, sy * (h + 0.095), zt - 0.12)
        blanket_box(m, "amber-terminal", c, (0.16, 0.14, 0.16), AMBER, faces="xXyYzZ", seed=9 + sy, cut=0.06, crinkle=0.012, panels=(1, 1), pad=0.004)
        m.add("terminal-bracket", "body", GREY, box(c + V(0, -sy * 0.08, 0), (0.12, 0.03, 0.12)))
        dome = c + V(0, sy * 0.08, 0.04)
        m.add("optical-terminal-turret", "body", WHITE, sphere(dome, 0.06, 5, 12, top=90, axis=(0, sy, 0)))
        m.add("optical-terminal-window", "mirror", DARK, disc(dome + V(0, sy * 0.045, 0.03), (0, sy, 0.6), 0.02, 8))
    # -X face: a GPS patch and a sun sensor (ours), and a fill-and-drain panel
    m.add("gps-patch", "body", WHITE, box((-h - 0.012, -0.2, -0.2), (0.024, 0.12, 0.12)))
    m.add("sun-sensor", "body", DARK, box((-h - 0.02, 0.25, 0.25), (0.04, 0.06, 0.06)))
    m.add("fill-drain", "body", GREY, box((-h - 0.006, 0.2, -0.25), (0.012, 0.14, 0.1)))
    harness(m, [(h + 0.005, -0.3, zt - 0.05), (h + 0.005, -0.3, -0.3), (h + 0.005, 0.3, -0.3)], r=0.008, colour=WHITE)
    # --- THE ZENITH FACE: separation ring, star trackers, the ExoTerra Hall thruster and its tank (ours)
    zb = -zt
    m.add("sep-ring", "body", GREY, frustum((0, 0, zb), (0, 0, zb - 0.06), 0.2, 0.2, 24, caps=False))
    m.add("sep-ring", "body", GREY, torus((0, 0, zb - 0.06), (0, 0, 1), 0.2, 0.015, 24, 4))
    m.add("tank", "body", ALU, sphere((0, 0, zb - 0.02), 0.13, 5, 14, top=90, axis=(0, 0, -1)))
    hall = V(0.28, -0.28, zb)
    m.add("thruster", "body", DARK, frustum(hall, hall - V(0, 0, 0.08), 0.07, 0.07, 14))
    m.add("thruster-ring", "body", GREY, disc(hall - V(0, 0, 0.086), (0, 0, -1), 0.06, 14, r_in=0.03))
    m.add("thruster-cathode", "body", GREY, rod(hall - V(0.07, 0, 0.04), hall - V(0.09, 0, 0.1), 0.012, 6))
    tracker(m, (-0.3, -0.3, zb), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    tracker(m, (-0.3, 0.3, zb), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.035)
    # --- THE WING: three panels 0.95 x 0.8 m, hinged at the +X+Y edge, swung out flat along +X, cells to +Y
    pl, pw, gap = 0.95, 0.8, 0.03
    yw = h + 0.03
    m.add("hinge", "body", DARK, merge([box((h + 0.0385, yw - 0.01, z), (0.05, 0.06, 0.08)) for z in (-0.12, 0.12)]))
    x = h + 0.03
    for k in range(3):
        xc = x + pl / 2
        # flush: the +Y face cut into the frame's border, the cells and the lines between them (flib.flat_cells), no layer over another
        m.add("panel-frame", "body", DARK, box((xc, yw, 0), (pl, 0.025, pw), faces="xXyzZ"))
        ring, cel, lines = flat_cells((xc, yw + 0.0125, 0), (0, 0, 1), (1, 0, 0), pw, pl, (9, 14), 0.008, 0.02)
        m.add("panel-frame", "body", DARK, ring)
        m.add("solar-panel", "solar-panel", CELL, cel)
        m.add("cell-lines", "body", GREY, lines)
        m.add("panel-edge", "body", GOLD, merge([box((xc, yw, s * (pw / 2 + 0.006)), (pl, 0.026, 0.012)) for s in (-1, 1)]))
        m.add("panel-mark", "body", GOLD, box((xc, yw + 0.0175, 0.05), (0.06, 0.01, 0.012)))
        if k < 2:
            m.add("hinge", "body", DARK, merge([box((x + pl + gap / 2, yw, s * 0.25), (gap + 0.02, 0.035, 0.06)) for s in (-1, 1)]))
        x += pl + gap
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): DARK,
                       (None, "#3A3F48"): DARK, (None, "#B9BEC6"): ALU, (None, "#8E959F"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
