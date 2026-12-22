"""KOMPSAT-5 (KARI, on Thales Alenia Space's radar), launched 2013: fourth pass of internal #411.

Metres, the app's axes, kept from the first build: the radar antenna on the Earth end (+Z) looking toward -Y, the bus's long axis
along Z, the wings along X, the cells to +Y.

PUBLISHED (cited in the registry row, unchanged): 3.7 m high stowed and 9.1 m long deployed, 1315 kg (KARI's board beside the
structural-thermal model); two wings of four panels on booms and drives, an active phased-array antenna (eoPortal).
READ OFF PICTURES, LOOKED AT ONLY: the photograph of the structural-thermal model at the Naro Space Center (ImpMK, Wikimedia
Commons, CC0), KARI's painting of the craft over the Earth (KOGL Type 1) and a photograph of the model in the Jeju Aerospace Museum
(Hunini, CC BY-SA 3.0): a six-sided bus of two modules, the payload module wrapped in copper-amber blanket and the service module in
pale gold panels with copper wraps, white radiators on its faces; the radar antenna a long flat grey slab across the Earth end, its
face in rows of small radiating elements; the wings' panels in gold frames on booms; the X-band antennas as discs in a ring of
spikes beside the wing roots; a launch ring at the far end.
OURS (not published): the hexagon's 1.55 m, the split of the bus, the slab's 4.6 x 0.9 m and its 35 degree tilt, the panels' 0.82 x
1.3 m (so the whole is the cited 9.1 m long), every radiator's, tracker's, thruster's and cable's place and size.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "kompsat-5"
AF = 1.55                 # the hexagon across flats
Z0, ZM, Z1 = 0.0, 1.15, 2.55   # the service module Z0..ZM, the payload module ZM..Z1
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
SAR = "#9AA1AB"
FRAME = "#B8913E"


def hex_faces(m, label, z0, z1, tones, seed, crinkle=0.02, lift=0.012, skip=()):
    """Blanket on the six faces of the hexagon between z0 and z1, each face two taped sheets."""
    side = AF / math.sqrt(3)
    for k in range(6):
        if k in skip:
            continue
        a = math.radians(60 * k)
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        blanket(m, label, n * (AF / 2) + V(0, 0, (z0 + z1) / 2), u, (0, 0, 1), side, z1 - z0, tones, seed=seed + k, cut=0.18,
                crinkle=crinkle, lift=lift, panels=(1, 2))


def face(k, z, out=0.0):
    """The middle of hex face k at height z, pushed out by `out`, and its outward normal and tangent."""
    a = math.radians(60 * k)
    n = V(math.cos(a), math.sin(a), 0)
    return n * (AF / 2 + out) + V(0, 0, z), n, V(-math.sin(a), math.cos(a), 0)


def build():
    m = Model("kompsat-5")
    m.add("structure", "body", DARK, prism((0, 0, Z0), (0, 0, 1), 6, AF - 0.02, Z1 - Z0, start=(1, 0, 0)))
    # THE SERVICE MODULE in pale gold panels, a copper wrap at its middle; THE PAYLOAD MODULE in copper-amber blanket
    hex_faces(m, "service-blanket", Z0, ZM, FOIL_GOLD, 3)
    hex_faces(m, "payload-blanket", ZM, Z1, FOIL_AMBER, 11, crinkle=0.026)
    m.add("joint-band", "body", "#5A3A24", prism((0, 0, ZM - 0.04), (0, 0, 1), 6, AF + 0.14, 0.08, start=(1, 0, 0)))  # proud of both blankets' folds
    # the end decks: the far end grey with the launch ring, the Earth end in amber blanket
    m.add("far-deck", "body", GREY, prism((0, 0, Z0 - 0.02), (0, 0, 1), 6, AF + 0.01, 0.02, start=(1, 0, 0)))
    blanket(m, "end-blanket", (0, 0, Z1 + 0.012), (1, 0, 0), (0, 1, 0), AF * 0.95, AF * 0.8, FOIL_AMBER, seed=41, cut=0.18, crinkle=0.02, panels=(2, 1))
    # white radiators on the payload module's faces (the photographs: pale plates in the copper), each framed, the service module's two
    for k, z, w, h in ((1, 1.9, 0.6, 0.8), (2, 1.85, 0.55, 0.7), (4, 1.9, 0.6, 0.8), (5, 0.55, 0.6, 0.6), (2, 0.55, 0.6, 0.6)):
        c, n, u = face(k, z, 0.08)   # on the blanket's folds, not in them
        R = np.column_stack([u, V(0, 0, 1), n])
        m.add("radiator", "body", WHITE, box(c, (w, h, 0.015), R))
        m.add("radiator-frame", "body", GREY, merge([box(c + u * s * w / 2 + n * 0.005, (0.025, h + 0.02, 0.015), R) for s in (-1, 1)] +
                                                    [box(c + V(0, 0, s * h / 2) + n * 0.005, (w + 0.02, 0.025, 0.015), R) for s in (-1, 1)]))
    # yellow-gold radiators on the service module (the STM's yellow windows), and the thin copper wraps round its edges
    for k in (1, 4):
        c, n, u = face(k, 0.55, 0.07)
        R = np.column_stack([u, V(0, 0, 1), n])
        m.add("window", "body", "#D8B840", box(c, (0.5, 0.7, 0.012), R))
    # star trackers on the Earth end, looking away from the antenna; a GPS patch and a laser retro-reflector
    tracker(m, (-0.35, 0.35, Z1 + 0.02), (-0.3, 0.6, 1), up=(1, 0, 0))
    tracker(m, (-0.1, 0.5, Z1 + 0.02), (0.3, 0.6, 1), up=(1, 0, 0))
    m.add("gps", "body", WHITE, merge([frustum((x, -0.1, Z1 + 0.02), (x, -0.1, Z1 + 0.07), 0.07, 0.06, 12) for x in (0.3, 0.55)]))
    m.add("lrr", "body", GREY, frustum((0.1, 0.45, Z1 + 0.02), (0.1, 0.45, Z1 + 0.08), 0.06, 0.06, 8))
    m.add("lrr-cubes", "mirror", "#1A2230", disc((0.1, 0.45, Z1 + 0.086), (0, 0, 1), 0.05, 8))
    # THE FAR END: the launch ring and flange, four thrusters, the tank's dome
    m.add("launch-ring", "body", SAR, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.17), 0.5, 0.48, 30, caps=False))
    m.add("launch-ring-flange", "body", GREY, disc((0, 0, Z0 - 0.17), (0, 0, -1), 0.53, 30, r_in=0.44))
    m.add("tank", "body", "#B9BEC6", frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.12), 0.3, 0.18, 16))
    for k in range(4):
        a = math.radians(45 + 90 * k)
        p = V(0.6 * math.cos(a), 0.6 * math.sin(a), Z0 - 0.02)
        m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.1), 0.025, 0.045, 8, caps=False))
    # THE RADAR ANTENNA: a slab 4.6 x 0.9 x 0.14 m across the Earth end on a short boom and five hinge brackets, its face tilted 35
    # degrees toward -Y; the face a grey field cut in rows of small elements, the back dark with stiffening ribs
    t = math.radians(35)
    nrm = V(0, -math.sin(t), math.cos(t))
    vv = np.cross(nrm, V(1, 0, 0))
    R = np.column_stack([V(1, 0, 0), vv, nrm])
    sc = V(0, -0.2, Z1 + 0.38)
    m.add("sar-back", "body", DARK, box(sc, (4.6, 0.9, 0.14), R, faces="xXyYz"))
    m.add("sar-face", "body", SAR, box(sc + nrm * 0.071, (4.56, 0.86, 0.004), R, faces="Z"))
    rows = []
    for j in range(8):
        rows.append(box(sc + nrm * 0.075 + vv * (-0.38 + 0.76 * j / 7), (4.5, 0.025, 0.004), R, faces="Z"))
    for i in range(12):
        rows.append(box(sc + nrm * 0.076 + V(-2.2 + 4.4 * i / 11, 0, 0), (0.012, 0.86, 0.004), R, faces="Z"))
    m.add("sar-elements", "body", "#6E7682", merge(rows))
    m.add("sar-rib", "body", GREY, merge([box(sc - nrm * 0.08 + V(x, 0, 0), (0.05, 0.85, 0.03), R) for x in (-1.9, -0.95, 0, 0.95, 1.9)]))
    m.add("sar-boom", "body", GREY, merge([rod((x, -0.05, Z1 + 0.02), sc - nrm * 0.07 + V(x, 0, 0), 0.03, 6) for x in (-0.95, 0, 0.95)]))
    m.add("sar-hinge", "body", "#2E3238", merge([box(sc - nrm * 0.09 + V(x, 0, 0), (0.12, 0.12, 0.06), R) for x in (-1.9, -0.95, 0, 0.95, 1.9)]))
    harness(m, [(0.2, -0.3, Z1 + 0.02), (0.2, -0.2, Z1 + 0.3), sc - nrm * 0.08 + V(0.2, 0.15, 0)], 0.016, "#C9C6BC", clips=GREY)
    # THE WINGS: four panels of 0.82 x 1.3 m on each side (so the whole is the cited 9.1 m long), in gold frames, on short booms and drives from the bus's middle height
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * AF / 2, 4, 0.82, 1.3, (3, 3), yoke=0.12, cell_col="#2B3F8F", frame_col=FRAME, back_col="#3A3F48",
                   line_col="#9AA3B2", z=1.25)
    # THE X-BAND ANTENNAS: on short masts by each wing root, a gold disc in rings with a ring of 24 spikes round it, looking to -Y
    for sx in (-1, 1):
        base, n, u = face(0 if sx > 0 else 3, 1.8, 0.0)
        c = base + n * 0.25 + V(0, -0.35, 0)
        m.add("xband-mast", "body", GREY, rod(base + V(0, -0.35, 0), c, 0.02, 6))
        ax = V(0, -1, 0)
        m.add("xband-disc", "foil", FOIL_GOLD[2], disc(c + ax * 0.03, ax, 0.17, 20))
        m.add("xband-rings", "body", "#8A6A3A", merge([disc(c + ax * 0.036, ax, r, 20, r_in=r - 0.01) for r in (0.05, 0.09, 0.13)]))
        sp = []
        for k in range(24):
            a = 2 * math.pi * k / 24
            d = V(math.cos(a), 0, math.sin(a))
            sp.append(rod(c + ax * 0.02 + d * 0.16, c + ax * 0.05 + d * 0.27, 0.006, 3))
        m.add("xband-spikes", "body", "#B9BEC6", merge(sp))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#3A3F48"): DARK,
                       (None, "#C9C6BC"): WHITE, (None, "#9AA3B2"): SAR, (None, "#5A3A24"): "#8A6A3A", (None, "#1A2230"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
