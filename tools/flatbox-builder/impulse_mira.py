"""Impulse Space Mira, the first form (fixed array), as flown on LEO Express 1 (Transporter-9, November 2023) and LEO Express 2
(Transporter-12, January 2025). LEO Express 3 and 4 fly the upgraded Mira, a different shape: see impulse_mira_2.py.

Metres, the app's axes: the fixed array's cells to +Y, its long side along X; the thruster end (the launch interface) to -Z, so +Z
is the top. Mira is a transfer vehicle with no fixed Earth face; the origin is the middle of the box.

PUBLISHED: eight Saiph bipropellant thrusters (nitrous oxide and ethane), 5 lbf each on this form; payloads up to 300 kg; 350 W
(impulsespace.com/mira, impulsespace.com/updates/leo-express-1-mission-updates); GCAT's 0.9 x 0.5 m box (McDowell, CC BY 4.0); the upgraded
Mira "replaced fixed arrays with deployable arrays" (impulsespace.com/updates/introducing-the-upgraded-mira-bringing-in-space-mobility-
to-geo-and-beyond); GCAT: 0.9 x 0.5 m, "Box".
READ OFF PICTURES, LOOKED AT ONLY (Impulse's own photographs on the pages above): the team photograph with LEO Express 1 and the
low-angle clean-room photograph: one big flat array of six dark panels (three across, two high) in a bare-aluminium frame with blue
fittings, wider than the box behind it; the box wrapped in rumpled gold blanket with a black square logo plate on its end; pairs of
thrusters with bell nozzles on bare plumbing brackets at the lower corners; a machined aluminium bracket block on a dark post at the
top corner. The on-orbit selfies of LEO Express 1 and 2: gold and silver blanket, thruster pairs firing from the corners, a small white
camera box. The LEO Express 2 patch: two round tank ends.
OURS (not published): the box's 0.9 x 0.5 x 0.9 m (GCAT's two figures, the third read as equal), the array's 1.5 x 1.0 m, the
bracket and camera, the separation ring, the tank domes' and every small part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "impulse-mira"
SX, SY, SZ = 0.9, 0.5, 0.9
ALU = "#BFC5CC"
ALU_D = "#8F97A3"
DARK = "#24272D"
CELL = "#1B2130"
BLUE = "#3E6FC2"
WHITE = "#E6E8E6"


def thruster_pair(m, base, out):
    """Two Saiph thrusters on a bare bracket: valves and a manifold, two bell nozzles side by side, firing along `out`."""
    base, w = V(base), unit(V(out))
    u, v = lib.frame(w)
    m.add("thruster-bracket", "body", ALU, box(base - w * 0.03, (0.12, 0.08, 0.06), np.column_stack([u, v, w])))
    for k in (-1, 1):
        p = base + u * k * 0.035
        m.add("thruster-valve", "body", ALU_D, frustum(p - w * 0.01, p + w * 0.04, 0.016, 0.016, 8))
        m.add("thruster-nozzle", "body", DARK, frustum(p + w * 0.04, p + w * 0.11, 0.011, 0.03, 12, caps=False))
        m.add("thruster-nozzle", "body", DARK, frustum(p + w * 0.11, p + w * 0.04, 0.029, 0.01, 12, caps=False))
    m.add("thruster-line", "body", ALU, merge([rod(base - w * 0.03 + u * k * 0.035, base - w * 0.12 + v * 0.05, 0.004, 4) for k in (-1, 1)]))


def build():
    m = Model(FILE_ID)
    hx, hy, hz = SX / 2, SY / 2, SZ / 2
    m.add("structure", "body", DARK, box((0, 0, 0), (SX - 0.02, SY - 0.02, SZ - 0.02)))
    # THE BOX in gold blanket on every face but the array side; a black square logo plate on the -X end
    blanket_box(m, "blanket", (0, 0, 0), (SX, SY, SZ), FOIL_GOLD, faces="xXyZ", seed=5, cut=0.1, crinkle=0.016, panels=(2, 2))
    blanket_box(m, "blanket-lower", (0, 0, -0.02), (SX - 0.04, SY - 0.04, SZ), FOIL_GOLD, faces="z", seed=11, cut=0.14, crinkle=0.012, panels=(1, 1))
    # (the plate is drawn plain: no logo on the mesh)
    m.add("logo-plate", "body", DARK, box((-hx - 0.03, 0, 0.05), (0.006, 0.26, 0.26)))
    # the propellant tanks' domes pressing through the blanket on the -Y side (the patch's two round tank ends)
    for z in (-0.2, 0.2):
        m.add("tank-dome", "foil", FOIL_SILVER[0], sphere((0.0, -hy - 0.01, z), 0.16, 6, 14, top=90, squash=0.35, axis=(0, 1, 0)))
    # THE ARRAY on +Y: six dark panels (three across, two high) in a bare-aluminium frame, wider than the box (it overhangs -X)
    AW, AH = 1.5, 1.0
    ac = V(-0.25, hy + 0.04, 0.02)
    # NO LAYERS: the array's +Y face is the dark back and the cells cut from one plane (inlay; u = Z, v = X, the face looks along +Y)
    m.add("array-back", "body", DARK, box(ac, (AW, 0.025, AH), faces="xXyzZ"))
    rects = []
    for i in range(3):
        for j in range(2):
            px, pz = -AW / 2 + AW * (i + 0.5) / 3, -AH / 2 + AH * (j + 0.5) / 2
            for a in range(6):
                for b in range(8):
                    x = px - AW / 6 + 0.02 + (AW / 3 - 0.04) * (a + 0.5) / 6
                    z = pz - AH / 4 + 0.02 + (AH / 2 - 0.04) * (b + 0.5) / 8
                    hw, hh = ((AW / 3 - 0.04) / 6 - 0.004) / 2, ((AH / 2 - 0.04) / 8 - 0.004) / 2
                    rects.append((z - hh, z + hh, x - hw, x + hw))
    back, cells = inlay(ac + V(0, 0.0125, 0), (0, 0, 1), (1, 0, 0), -AH / 2, AH / 2, -AW / 2, AW / 2, [rects])
    m.add("array-back", "body", DARK, back)
    m.add("solar-panel", "solar-panel", CELL, cells)
    frame = [box(ac + V(0, 0.016, z), (AW + 0.02, 0.012, 0.022)) for z in (-AH / 2, 0, AH / 2)]
    frame += [box(ac + V(x, 0.016, 0), (0.022, 0.012, AH + 0.02)) for x in (-AW / 2, -AW / 6, AW / 6, AW / 2)]
    m.add("array-frame", "body", ALU, merge(frame))
    m.add("array-fitting", "body", BLUE, merge([box(ac + V(x, 0.024, z), (0.032, 0.008, 0.03)) for x in (-AW / 6, AW / 6) for z in (-0.4, -0.15, 0.15, 0.4)]))
    m.add("array-strut", "body", ALU_D, merge([rod(ac + V(x, -0.012, z), V(x * 0.9, hy, z * 0.8), 0.012, 5) for x in (-0.72, -0.4, 0.4) for z in (-0.4, 0.4)]))
    # THE THRUSTERS: four pairs on bare brackets at the lower corners, firing down and a little out
    for sx in (-1, 1):
        for sy in (-1, 1):
            thruster_pair(m, (sx * (hx - 0.02), sy * (hy - 0.04), -hz - 0.05), (sx * 0.35, sy * 0.25, -1))
    # THE TOP: the machined bracket block on a dark post, a white camera box, an S-band patch, a GPS patch
    m.add("bracket-post", "body", DARK, box((hx - 0.08, -0.1, hz + 0.12), (0.08, 0.08, 0.24)))
    m.add("bracket-block", "body", ALU, box((hx - 0.08, -0.1, hz + 0.26), (0.2, 0.16, 0.1)))
    m.add("camera", "body", WHITE, box((-hx + 0.12, -hy - 0.06, hz - 0.1), (0.12, 0.1, 0.09)))
    m.add("camera-lens", "body", DARK, frustum((-hx + 0.12, -hy - 0.11, hz - 0.1), (-hx + 0.12, -hy - 0.125, hz - 0.1), 0.025, 0.025, 10))
    m.add("s-band", "body", WHITE, box((-0.15, 0.05, hz + 0.03), (0.12, 0.12, 0.02)))
    m.add("gps", "body", WHITE, frustum((0.05, 0.08, hz + 0.02), (0.05, 0.08, hz + 0.05), 0.04, 0.03, 12))
    tracker_clear(m, (-hx + 0.1, 0.1, hz + 0.02), (-0.4, 0.2, 1), up=(1, 0, 0), r=0.03)
    # THE BOTTOM: the launch-interface ring and the plumbing to the thruster pairs
    m.add("sep-ring", "body", ALU, frustum((0, 0, -hz - 0.01), (0, 0, -hz - 0.06), 0.2, 0.2, 24, caps=False))
    m.add("sep-ring-flange", "body", ALU_D, torus((0, 0, -hz - 0.06), (0, 0, 1), 0.2, 0.012, 24, 4))
    harness(m, [(-hx + 0.05, -hy + 0.05, -hz - 0.03), (0, -hy + 0.05, -hz - 0.03), (hx - 0.05, -hy + 0.05, -hz - 0.03)], r=0.008, colour=ALU)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): ALU_D, (None, "#1A2230"): CELL, (None, "#8E959F"): ALU_D,
                       (None, "#E8E6DE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
