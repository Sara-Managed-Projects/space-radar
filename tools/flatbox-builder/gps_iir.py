"""GPS Block IIR and IIR-M (Lockheed Martin, on the AS-4000 bus), launched 1997 to 2009: second pass of internal #411.

Metres, the app's axes, kept from the first build: +Z the antenna face (the Earth), +X the wing axis, +Y the side the cells face.

PUBLISHED (cited in the registry row, unchanged): the body 2.1 x 2.0 x 2.1 m and the span 11.4 m, the same for IIR and IIR-M (eoPortal's
table); the UHF crosslink between craft (eoPortal); eight helices in a circle round four (Lockheed Martin's words for the legacy panel).
READ OFF PICTURES, LOOKED AT ONLY (US Air Force paintings of IIR and IIR-M, public domain, on Wikimedia Commons: 'GPS-IIR', 'GPS-IIRM'):
a box in rumpled copper blanket, its panels taped, with silver radiator windows on the two faces the wings do not stand on;
the helices under the box, the outer ones fat and banded red and white; an apogee nozzle on the far side; two lattice antennas (a grid of
crossed rods) on long booms square to the wing axis, one toward the Earth's side and one away; two panels a wing.
OURS (not published): which body number lies along which axis (as before), every helix's and window's size, the booms' 2.2 m, the lattice
pattern, the panels' size and cell grid.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gps-iir"
BX, BY, BZ = 2.1, 2.0, 2.1
SPAN = 11.4
WHITE = "#E3E5E2"
DARK = "#2A2D33"
GREY = "#8F97A3"
SILVER = "#B9C0C9"
RED = "#B8553F"


def lattice(m, c, n, size, rods=5, r=0.02, col="#D9DBD6"):
    """A UHF lattice antenna: two layers of crossed rods, a square grid `size` across, square to n."""
    c, n = V(c), unit(V(n))
    u, v = lib.frame(n)
    out = []
    for layer, off in ((0, 0.0), (1, 0.18)):
        for k in range(rods):
            t = -size / 2 + size * k / (rods - 1)
            a, b = (c + n * off + u * t - v * size / 2, c + n * off + u * t + v * size / 2) if layer == 0 else (c + n * off + v * t - u * size / 2, c + n * off + v * t + u * size / 2)
            out.append(rod(a, b, r, 4))
    m.add("lattice", "body", col, merge(out))
    m.add("lattice-hub", "body", DARK, box(c + n * 0.09, (0.12, 0.12, 0.22), np.column_stack([u, v, n])))


def build():
    m = Model("gps-iir")
    zf = BZ / 2
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    # three close copper tones and shallow, broad folds: rumpled film read as one blanket, not as patches (review of #1739). The hue
    # is held under 18 degrees on purpose: there the app's look (scene/pbr.js finishOf) gives copper film its softer `foil` finish,
    # not the gold-foil one whose stronger metal and folds lit the blanket in bright patches
    tones = ("#B3613F", "#A85B3B", "#B66442")
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), tones, faces="xXyYz", seed=5, cut=0.3, crinkle=0.008)
    # silver radiator windows on the two Y faces, each in a dark frame
    for sy in (-1, 1):
        for x, z, w, h in ((-0.5, -0.35, 0.7, 0.9), (0.45, 0.1, 0.6, 1.2)):
            m.add("radiator", "body", SILVER, box((x, sy * (BY / 2 + 0.06), z), (w, 0.02, h)))
            m.add("radiator-frame", "body", DARK, box((x, sy * (BY / 2 + 0.045), z), (w + 0.06, 0.02, h + 0.06), faces="xXzZY"))  # above the blanket's folds
    # the far face: the apogee nozzle in a gold sleeve, thrusters at the corners
    engine(m, (0, 0, -zf - 0.03), r_throat=0.08, r_exit=0.26, length=0.5, foil=FOIL_GOLD[0])
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.15), sy * (BY / 2 - 0.15), -zf - 0.03)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.1), 0.025, 0.05, 8, caps=False))

    # the Earth face: a grey plate, eight fat banded helices round four slender ones, a dark horn at the corner
    fz = zf + 0.02
    m.add("deck", "body", "#6C737E", box((0, 0, zf + 0.01), (BX * 0.96, BY * 0.96, 0.02)))
    m.add("antenna-plate", "body", WHITE, prism((0, 0, fz), (0, 0, 1), 8, 1.55, 0.04, start=(1, 0, 0)))
    for k in range(8):
        a = math.radians(22.5 + 45 * k)
        helix(m, (0.6 * math.sin(a), 0.6 * math.cos(a), fz + 0.04), (0, 0, 1), 0.5, 0.075, radome=WHITE, band=RED, cup_col=GREY, bands=3, seg=12)
    for k in range(4):
        a = math.radians(45 + 90 * k)
        helix(m, (0.22 * math.sin(a), 0.22 * math.cos(a), fz + 0.04), (0, 0, 1), 0.62, 0.035, radome=WHITE, band=GREY, cup_col=GREY, bands=2)
    m.add("horn", "body", DARK, frustum((BX / 2 - 0.18, -BY / 2 + 0.18, fz), (BX / 2 - 0.18, -BY / 2 + 0.18, fz + 0.3), 0.06, 0.13, 4))
    for sx in (-1, 1):
        p = V(sx * 0.85, BY / 2 - 0.18, fz)
        m.add("earth-sensor", "body", "#1C1E22", box(p + V(0, 0, 0.06), (0.12, 0.12, 0.12)))
        m.add("earth-sensor-eye", "body", GREY, frustum(p + V(0, 0, 0.12), p + V(0, 0, 0.17), 0.035, 0.045, 10, caps=False))

    # two lattice crosslink antennas on booms square to the wing axis (out of the two Y faces)
    for sy in (-1, 1):
        a = V(0, sy * BY / 2, -0.4)
        b = V(0, sy * (BY / 2 + 2.2), -0.4)
        m.add("boom", "body", "#A8643A", rod(a, b, 0.025, 6))
        lattice(m, b, (0, sy, 0), 1.0)

    # two wings of two panels, 11.4 m tip to tip
    n, yoke = 2, 0.6
    plen = (SPAN / 2 - BX / 2 - 0.22 - yoke - (n - 1) * 0.05) / n
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, n, plen, 1.9, (5, 7), yoke=yoke, cell_col="#26324F", frame_col="#9AA3B0", back_col="#3A3F48", line_col="#B9C2CF", z=0.0)
    return palette(m, {(None, "#1C1E22"): DARK, (None, "#D9DBD6"): WHITE, (None, "#9AA3B0"): SILVER, (None, "#B9C2CF"): SILVER, (None, "#8E959F"): GREY,
                       (None, "#7B6A55"): "#6C737E", (None, "#24272E"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
