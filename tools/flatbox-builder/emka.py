"""EMKA (VNIIEM's experimental small military imaging satellite, Kosmos-2525 of 2018) and the family that followed it (EO-MKA,
OO-MKA, "MKA-V"/Razbeg): first build.

Metres, the app's axes: +Z the Earth (nadir) face, the craft's long axis along Z (the camera looks down it), +Y the face the window
is NOT on; there are no wings, the cells are on the four sides.

PUBLISHED: the experimental craft about 150 kg, 90 x 70 x 140 cm (RussianSpaceWeb's comparison table, russianspaceweb.com/emka.html,
from a 2015 VNIIEM presentation); the optical module's carbon body by SKTB Plastik 1 276 x 405 x 721 mm with the camera's round
hood at one end (same page); three-axis control on flywheels, OKB Fakel K50-10.5 hydrazine thrusters (same page); the camera by
OAO Peleng, 0.9 m resolution (Gunter's Space Page, space.skyrocket.de/doc_sdat/emka.htm). The later EO-MKA / OO-MKA are listed at
about 520 kg (Gunter, doc_sdat/oo-mka.htm; GCAT, with doubt), and no picture of them is published.
READ OFF PICTURES, LOOKED AT ONLY (in no file): VNIIEM's small render of the craft ("a possible depiction of the Zvezda (EMKA)
satellite", on RussianSpaceWeb): a box with dark-blue cells on its faces, yellow edges and yellow corner plates, a light window in
one long face, a dark round camera end with teal antennas beside it, and cream star-tracker heads with small whips at the other end;
SKTB Plastik's CAD views of the optical module (the round hood with its rings at the end of the box); Anatoly Zak's labelled
illustration (2018, RussianSpaceWeb): cells on all sides in a fine grid, gold corners, two star trackers on top, the camera's hood
and two disc-and-rod antennas underneath, a two-block connector plate on one side.
OURS (not published): every size below the box's (hood 0.36 m across, trackers, antennas, thrusters, window), the cell count, the
colours.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "emka"
SX, SY, SZ = 0.90, 0.70, 1.40
CELL = "#22336B"
LINE = "#7D8CB4"
YEL = "#D4A62A"
BLACK = "#1E2025"
ALU = "#9AA1AB"
CREAM = "#D8CDA4"
TEAL = "#3FB0A8"
ORANGE = "#D9792B"
WHITE = "#E6E8E6"
LENS = "#1A2230"


def cell_face(m, c, n, u, v, su, sv, nu, nv):
    """Body-mounted cells: a light-lined backing and a grid of dark-blue cells, inside a yellow rim with corner plates."""
    c, n, u, v = V(c), V(n), V(u), V(v)
    bd = 0.035
    m.add("cell-backing", "body", LINE, grid(c + n * 0.003, u, v, su - 2 * bd, sv - 2 * bd))
    cu, cv = (su - 2 * bd) / nu, (sv - 2 * bd) / nv
    tiles = []
    for i in range(nu):
        for j in range(nv):
            p = c + u * (-su / 2 + bd + cu * (i + 0.5)) + v * (-sv / 2 + bd + cv * (j + 0.5)) + n * 0.006
            tiles.append(grid(p, u, v, cu - 0.008, cv - 0.008))
    m.add("solar-panel", "solar-panel", CELL, merge(tiles))
    # the yellow corner plates of VNIIEM's render
    R = np.column_stack([u, v, n])
    plates = []
    for a in (-1, 1):
        for b in (-1, 1):
            plates.append(box(c + u * a * (su / 2 - 0.06) + v * b * (sv / 2 - 0.06) + n * 0.008, (0.12, 0.12, 0.008), R, faces="Z"))
    m.add("corner-plate", "body", YEL, merge(plates))


def disc_antenna(m, base, axis, length, r_disc):
    """A rod antenna with a small ground disc partway up (Zak's illustration)."""
    b, w = V(base), unit(V(axis))
    m.add("antenna-rod", "body", ALU, rod(b, b + w * length, 0.007, 6))
    m.add("antenna-disc", "body", BLACK, frustum(b + w * length * 0.45, b + w * (length * 0.45 + 0.01), r_disc, r_disc, 14))
    m.add("antenna-tip", "body", WHITE, frustum(b + w * length, b + w * (length + 0.03), 0.012, 0.004, 6, caps=False))


def build():
    m = Model("emka")
    hx, hy, hz = SX / 2, SY / 2, SZ / 2
    # THE BOX: a dark structure, the four sides in cells, a yellow frame on every edge
    m.add("bus", "body", BLACK, box((0, 0, 0), (SX - 0.01, SY - 0.01, SZ - 0.01)))
    cell_face(m, (hx, 0, 0), (1, 0, 0), (0, 1, 0), (0, 0, 1), SY, SZ, 9, 18)
    cell_face(m, (-hx, 0, 0), (-1, 0, 0), (0, 0, 1), (0, 1, 0), SZ, SY, 18, 9)
    cell_face(m, (0, hy, 0), (0, 1, 0), (0, 0, 1), (1, 0, 0), SZ, SX, 18, 12)
    cell_face(m, (0, -hy, 0), (0, -1, 0), (1, 0, 0), (0, 0, 1), SX, SZ, 12, 18)
    e = 0.03
    edges = []
    for a in (-1, 1):
        for b in (-1, 1):
            edges.append(box((a * hx, b * hy, 0), (e, e, SZ + e)))
            edges.append(box((a * hx, 0, b * hz), (e, SY, e)))
            edges.append(box((0, a * hy, b * hz), (SX, e, e)))
    m.add("edge-frame", "body", YEL, merge(edges))
    # the light window in one long face (VNIIEM's render), set over the cells
    wc = V(-0.1, -hy - 0.012, -0.15)
    m.add("window-frame", "body", WHITE, box(wc, (0.22, 0.02, 0.16)))
    m.add("window", "mirror", LENS, box(wc + V(0, -0.011, 0), (0.15, 0.004, 0.1), faces="y"))
    # the connector plate with its two blocks on +X (Zak's illustration)
    m.add("connector-plate", "body", YEL, box((hx + 0.015, 0.12, -0.05), (0.02, 0.12, 0.26)))
    m.add("connector", "body", ALU, merge([box((hx + 0.04, 0.12, -0.05 + k * 0.07), (0.04, 0.08, 0.05)) for k in (-1, 1)]))

    # THE EARTH DECK (+Z): gold blanket, the camera's round hood, the antennas
    blanket_box(m, "blanket", (0, 0, 0), (SX - 0.04, SY - 0.04, SZ), FOIL_GOLD, faces="Z", seed=5, panels=(1, 1), pad=0.004)
    hc = V(-0.12, 0.0, hz)
    m.add("hood", "foil", FOIL_GOLD[0], frustum(hc, hc + V(0, 0, 0.16), 0.19, 0.19, 24, caps=False))
    m.add("hood-inner", "body", BLACK, frustum(hc + V(0, 0, 0.16), hc + V(0, 0, 0.005), 0.175, 0.175, 24, caps=False))
    m.add("hood-ring", "body", ALU, merge([torus(hc + V(0, 0, z), (0, 0, 1), 0.192, 0.008, 24, 4) for z in (0.05, 0.1, 0.158)]))
    m.add("lens", "mirror", LENS, disc(hc + V(0, 0, 0.02), (0, 0, 1), 0.16, 24))
    # the teal downlink antennas beside the camera (VNIIEM's render)
    ac = V(0.27, -0.15, hz)
    m.add("downlink-base", "body", TEAL, box(ac + V(0, 0, 0.04), (0.12, 0.1, 0.08)))
    m.add("downlink-horn", "body", TEAL, frustum(ac + V(0, 0, 0.08), ac + V(0, 0, 0.17), 0.03, 0.06, 12, caps=False))
    m.add("downlink-throat", "body", BLACK, disc(ac + V(0, 0, 0.1), (0, 0, -1), 0.035, 12))
    disc_antenna(m, (0.3, 0.2, hz), (0, 0, 1), 0.26, 0.05)
    disc_antenna(m, (0.12, 0.24, hz), (0, 0, 1), 0.22, 0.045)

    # THE TOP DECK (-Z): gold blanket, two cream star trackers, an orange box, whips, four thruster pods at the corners
    blanket_box(m, "blanket", (0, 0, 0), (SX - 0.04, SY - 0.04, SZ), FOIL_GOLD, faces="z", seed=9, panels=(1, 1), pad=0.004)
    for p, n in (((-0.28, -0.2, -hz), (-0.25, -0.2, -1)), ((0.25, -0.22, -hz), (0.3, -0.1, -1))):
        p, n = V(p), unit(V(n))
        m.add("tracker", "body", CREAM, frustum(p, p + n * 0.13, 0.055, 0.06, 14))
        m.add("tracker-baffle", "body", CREAM, frustum(p + n * 0.13, p + n * 0.2, 0.06, 0.075, 14, caps=False))
        m.add("tracker-lens", "mirror", LENS, disc(p + n * 0.125, n, 0.045, 12))
    m.add("electronics", "body", ORANGE, box((0.28, 0.18, -hz - 0.04), (0.12, 0.1, 0.08)))
    m.add("radiator", "body", WHITE, box((-0.05, 0.12, -hz - 0.012), (0.3, 0.26, 0.016)))
    disc_antenna(m, (-0.32, 0.24, -hz), (0, 0, -1), 0.22, 0.045)
    disc_antenna(m, (0.06, -0.24, -hz), (0, 0, -1), 0.2, 0.04)
    thr = []
    for a in (-1, 1):
        for b in (-1, 1):
            c = V(a * (hx - 0.06), b * (hy - 0.06), -hz)
            thr.append(box(c + V(0, 0, -0.025), (0.05, 0.05, 0.05)))
    m.add("thruster-pod", "body", ALU, merge(thr))
    m.add("thruster", "body", BLACK, merge([frustum(V(a * (hx - 0.06), b * (hy - 0.06), -hz - 0.05), V(a * (hx - 0.06), b * (hy - 0.06), -hz - 0.08), 0.008, 0.016, 8, caps=False) for a in (-1, 1) for b in (-1, 1)]))
    # harness from the connector plate round the top edge
    harness(m, [(hx + 0.02, 0.12, -0.18), (hx + 0.02, 0.12, -hz + 0.02), (0.3, 0.12, -hz - 0.01), (0.28, 0.18, -hz - 0.01)], r=0.008, colour=WHITE)
    return palette(m, {(None, "#1E2025"): BLACK, (None, "#E8E6DE"): WHITE, (None, "#1C1E22"): BLACK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
