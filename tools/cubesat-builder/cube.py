"""CubeSat models of release 2.0.0 (batch m2-buses; forge #118): 1U, 2U, 3U, 6U and 12U, each stowed (body-mounted cells) and, for 3U, 6U and 12U, with two
deployed wings; plus Spire's Lemur-2 as the NASA photograph shows it. On the part library of tools/stage-builder/lib.py.

Metres, the app's axes for a satellite: the long axis is Z (the end with the aperture or the antenna on +Z, the Earth end), the wings come out of the +/-X faces and their cells
face +Y. The standard fixes the body: the CubeSat Design Specification rev. 14.1 (cubesat.org, 2022-02-09) gives a 1U as 100 x 100 x 113.5 mm, a 2U as 227.0 mm long, a 3U as 340.5 mm,
a 6U as 100 x 226.3 x 366 mm and a 12U as 226.3 x 226.3 x 366 mm, with rails at least 8.5 mm wide. WHAT THE STANDARD DOES NOT FIX, AND IS OURS: the cell layout (two 40 x 80 mm cells
a unit on each long face), the end plates' fittings and the antenna, and the deployed wings (three hinged panels a side, each 0.095 m out by the body's length along it, read off the
public-domain NASA photograph of a Planet Dove with its wings open, ISS-49, `ISS-49 CubeSat deploying.jpg` on Wikimedia Commons, looked at only). Which craft wears the wings is read from
McDowell's GCAT `Shape` column ('Box + 2 pan' against 'Box'), which registry/cubesats.yaml cites per catalogue number.

POCKETQUBES (smallsat-6, 2026-12-22): generic forms 1p, 1p-ant, 1.5p, 2p, 3p and 3p-wings (files cubesat-<form>.glb), the forms GCAT's `Bus` names 1P to 3P, wearing its
`Shape` 'Box', 'Box+2 ant' (1p-ant) or 'Box+2 pan' (3p-wings). SIZES FROM THE STANDARD: "The PocketQube Standard", Issue 1, 7 June 2018, by TU Delft (S. Radu, M.S. Uludag,
S. Speretta, J. Bouwmeester), Alba Orbital (A. Dunn, T. Walkinshaw) and GAUSS Srl (P.L. Kaled Da Cas, C. Cappelletti), published on Alba Orbital's own site
(https://static1.squarespace.com/static/53d7dcdce4b07a1cdbbc08a4/t/5b34c395352f5303fcec6f45/1530184648111/PocketQube+Standard+issue+1+-+Published.pdf, linked from
albaorbital.com/pocketqube-standard; read 2026-12-22). Its Table 1 and PQ-Mech-02 to 07: the body without its backplate is 50 x 50 x 50 mm (1P), 50 x 50 x 114 mm (2P) and
50 x 50 x 178 mm (3P), so one unit more is 64 mm more; the SLIDING BACKPLATE, the deployer's rail, is 58 x 64 x 1.6 mm (1P), 58 x 128 x 1.6 mm (2P), 58 x 192 x 1.6 mm (3P): 4 mm
proud of the body each side across it and 7 mm beyond each end, and the craft is 51.6 mm across the plate (50 + 1.6); the deployer's rails clamp 2 mm of each long edge of the plate
(PQ-Mech-07); components keep within 7 mm of the body (10 mm for deployables with a waiver, PQ-Mech-08); kill switches sit at the -Z end (PQ-Mech-14). Our axes are the Standard's:
Z is the long axis, the backplate is the -Y face. 1.5P is NOT in the Standard: ours, on its 64 mm pitch (82 mm body, 96 mm plate). WHAT IS OURS: the cells (two columns of cells
about 21 mm wide in rows about 24 mm long on +X, -X and +Y, a 1.2 mm plated gold rim round each side board, a black board), the end boards' fittings (four corner screw heads,
a sun sensor on +Z, a kill-switch plunger on -Z), the backplate's anodised grey, the 1p-ant antennas (two tape whips 0.165 m long, a half-wave dipole for 435 MHz, out along +X and
-X from a deployer box on the +Z end, as Libre Space Foundation's QUBIK photograph shows its two tapes leaving in opposite directions), and the 3p-wings panels (one 48 mm panel a
side, the side board itself hinged along its +Y edge and swung out flat, cells to +Y, the bare board left on the +/-X faces). Looked at only, nothing traced: Libre Space
Foundation's QUBIK photograph (libre.space/projects/qubik, CC BY-SA 4.0), TU Delft's Delfi-PQ renders (tudelft.nl/lr/delfi-space/delfi-pq), Alba Orbital's photograph of a 3P
PocketQube in its clean room (albaorbital.com/pocketqube-standard) and Clara Marques's photograph of the Orbital Temple PocketQube (Wikimedia Commons, CC BY-SA 4.0): black boards
with rows of small cells and gold-plated edges and pads, the backplate standing out under the body as a flange.

MORE GCAT SHAPES (smallsat-7, 2026-12-22): generic forms for the `Shape` words the forms above do not draw, files cubesat-<units>-<variant>.glb, on the same body, rails, end
fittings and whip. ILLUSTRATIVE: each is the common layout of its kind, not any one craft. Read in GCAT (planet4589.org satcat, 2026-12-22) for the CubeSat rows of each shape.
  -4pan ('Box+4 pan'; 3u 6u 8u 12u 16u): THE CROSS. Each long face's panel, as long as the body and as wide as the face between its rails, hinged at the -Z end and swung out
     90 degrees, the four lying in one plane across the end, cells on the panel's outer (stowed) face, now facing -Z (away from the +Z aperture), the bare board facing +Z. Looked at
     only: USC ISI's MAVERIC render (isi.edu/centers-serc/research/nanosatellites/maveric, read 2026-12-22, all rights reserved) and the CSUM picture of ROBUSTA-3A in orbit
     (csum.umontpellier.fr, 'Robusta-3A celebrates 2 years in orbit', all rights reserved): four full-length panels in a cross at one end. Read: ALBus (Guzik et al., ESMATS 2018,
     esmats.eu/amspapers/pastpapers/pdfs/2018/guzik.pdf: four panels the body's length deployed along a short side); SAMSON (SmallSat 2012 SSC12-VII-2: a 6U with four deployable panels, two 30 x 20 cm
     and two 30 x 10 cm, i.e. one per long face). 16u-4pan is NOT the cross: all seven GCAT 16U 'Box+4 pan' rows are Spire LEMUR 16U craft (Lemur-2 JohnnyTruong, Rocinante,
     TomatoKechup; Hubble Network's Lilo, Stitch, Scooby, Shaggy), and Spire's own 16U render (spire.com/space-services/lemur-space-platform, looked at, all rights reserved)
     shows two wings of two body-length panels, hinged on the long rails: drawn so, panels as wide as the face between its rails (0.209 m).
  -3pan ('Box+3 pan'; 6u): NO PHOTOGRAPH of AISTECHSAT 2, Hydra 2/3 or Polar Scout (Yukon, Kodiak) was found. AISTECHSAT 2 and the Hydra craft are Aistech's, whose platforms GomSpace
     builds; GomSpace's NanoPower DSP datasheet (rev. 3.2, 2025-08-25, gomspace.com, looked at) mounts its wings only on a 6U's 3U sides, each with up to two deployed panels of the
     side's width. OURS: three 0.095 m panels the body's length, two on +X and one on -X, hinged on the rails and laid flat, cells +Y (the wings above): span 0.52 m, near GCAT's 0.5 m.
  -1pan ('Box+pan', 'Box+1 pan', 'Box+panel'; 3u 6u 8u 12u): one wing of one panel off +X, cells +Y; on a 3U 0.095 m wide, on the wider forms as wide as the 226 mm face between its
     rails (0.209 m; EnduroSat's 6U deployable array is 209 x 342 mm stowed, endurosat.com, read 2026-12-22).
  -boom ('Box+boom'; 2u 3u 4u): one boom along -Z from a canister on the -Z end (STACER-like, 11 to 7 mm across), a 25 mm sensor box at its tip. Lengths: 2u 0.5 m (SNUGLITE: 100 x 100 x
     227 mm stowed, 727 mm with the boom out, gnss.snu.ac.kr/projects/snuglite-i and Applied Sciences 10(7):2507, 2020); 3u 1.0 m (CINEMA's magnetometer boom, 'a 1 m boom', UC Berkeley
     EECS-2010-83 and Berkeley News 2012-07-31); 4u 0.75 m (IO-1: GCAT span 1.2 m less the 0.454 m body; ours).
  -sail ('Box+sail'; 1u 12u): a square drag sail across the -Z end, four booms along its diagonals from a hub, the film's edges slack between the boom tips; both sides drawn.
     Corner-to-corner span from GCAT: 1u 0.6 m (WASEDA-SAT-ZERO-II), 12u 1.5 m (Ernst). ACS3 (12U, a 9 m solar sail) has its own procedural shape and is not this form. 6u-sail is
     NOT drawn: GCAT's only 6U 'Box+sail' rows are PREFIRE 1 and 2, with ACS3's exact 12.7 m span; PREFIRE is a 6U Earth-science CubeSat carrying a spectrometer, with no sail (NASA Small Satellite Missions blog), so
     the rows look copied from ACS3 and should not be routed to a sail.
  The -Z end plate of these forms is sized along its own axes (frame(true_aft_plate=True)); the forms above keep their bytes, and on 6U and 8U their -Z plate stands out of the end.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "comms-builder"))
from clib import *  # noqa: F401,F403,E402
import lib  # noqa: E402

RAIL = "#B9BEC6"
RAIL_D = "#8F97A3"
PLATE = "#C9CDD3"        # anodised aluminium end plates
SIDE = "#454B55"         # the PCB back and the frame between cells
CELL = "#223A6E"
CELL_D = "#1B2D55"
GOLD = "#C9A24A"
BLACK = "#24272E"
GREY = "#6C737E"
GREEN = "#2F7A52"
WING_BACK = "#D8CBB4"    # the pale back of a Dove's wing, as the photograph shows it
WHITE = "#E6E9EE"

DIMS = {  # units -> (x, y, z) in metres
    "1u": (0.1, 0.1, 0.1135), "2u": (0.1, 0.1, 0.227), "3u": (0.1, 0.1, 0.3405),
    "6u": (0.2263, 0.1, 0.366), "12u": (0.2263, 0.2263, 0.366),
    # smallsat-1 (2026-12-21): the forms McDowell's GCAT names that the specification does not draw. 1.5U is in CDS rev. 14.1 (170.25 mm); 0.5U (56.75 mm) and 16U
    # (226.3 x 226.3 x 488 mm) are the community figures the cubesat-specs package tabulates (0.2.1, 2026-03-01) and marks as not in the specification; 4U is four 1U pitches (454 mm,
    # ours); 8U is two by four units, one unit high, as GomSpace's NanoStructure 8U datasheet (2025) draws it, at the 6U's 226.3 mm width and four 1U pitches long (ours).
    "0.5u": (0.1, 0.1, 0.05675), "1.5u": (0.1, 0.1, 0.17025), "4u": (0.1, 0.1, 0.454),
    "8u": (0.2263, 0.1, 0.454), "16u": (0.2263, 0.2263, 0.488),
}
RW = 0.0085  # rail width, the standard's minimum


def long_faces(m, x, y, z, cell_rows=None):
    """Body-mounted cell panels on the four long faces: a dark PCB panel and two cells a unit (40 x 80 mm), a 2 mm border."""
    units = max(1, round(z / 0.1135))
    for axis, sgn in (("x", 1), ("x", -1), ("y", 1), ("y", -1)):
        if axis == "x":
            n, u, v, su, sv = V(sgn, 0, 0), V(0, 1, 0), V(0, 0, 1), y, z
            c = V(sgn * (x / 2 + 0.002), 0, 0)
        else:
            n, u, v, su, sv = V(0, sgn, 0), V(0, 0, 1), V(1, 0, 0), z, x
            c = V(0, sgn * (y / 2 + 0.002), 0)
        # the panel: u x v must point along n; swap when it does not
        if np.dot(np.cross(u, v), n) < 0:
            u, v, su, sv = v, u, sv, su
        inner_u, inner_v = su - 2 * RW - 0.004, sv - 2 * RW - 0.004
        # cells: columns along the short side of 0.042 pitch, rows 0.082 pitch along the long side
        long_is_u = abs(np.dot(u, V(0, 0, 1))) > 0.5
        lng, sht = (inner_u, inner_v) if long_is_u else (inner_v, inner_u)
        ncol = max(1, int(sht // 0.042))
        nrow = max(2, int(lng // 0.082))
        # ONE FLUSH FACE (smallsat-1 review): the PCB panel cut into cells and the board between them (lib.tiled_face), no cell layer over the board
        cells_ = (nrow, ncol) if long_is_u else (ncol, nrow)
        cm, gm = lib.tiled_face(c, u, v, inner_u + 0.004, inner_v + 0.004, cells_, 0.004, border=0.004)
        m.add("pcb", "body", SIDE, gm)
        m.add("cells", "solar-panel", CELL, cm)


def frame(m, x, y, z, true_aft_plate=False):
    """Four rails (8.5 mm square, the standard's minimum), a frame, two end plates.
    `true_aft_plate` (smallsat-7): the -Z plate's sizes follow its swapped axes. Without it (the forms built before, kept byte for byte) the -Z plate of a body that is not square
    across (6U, 8U) is drawn turned 90 degrees and stands out of the body's end; the new variants pass True."""
    m.add("frame", "body", SIDE, lib.box((0, 0, 0), (x - 0.02, y - 0.02, z - 0.02)))  # 10 mm inside the faces and end plates, so nothing is coplanar with them
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("rail", "body", RAIL, lib.box((ex * (x / 2 - RW / 2), ey * (y / 2 - RW / 2), 0), (RW, RW, z)))
            # the rail ends stand a hair proud: the dispenser's contact
            for ez in (-1, 1):
                m.add("rail-end", "body", RAIL_D, lib.box((ex * (x / 2 - RW / 2), ey * (y / 2 - RW / 2), ez * (z / 2 + 0.002)), (RW * 0.9, RW * 0.9, 0.004)))
    # the end plates: aluminium, with a recess frame
    for ez in (-1, 1):
        su, sv = (x - 2 * RW, y - 2 * RW) if (ez > 0 or not true_aft_plate) else (y - 2 * RW, x - 2 * RW)
        m.add("end-plate", "body", PLATE, lib.grid((0, 0, ez * (z / 2 + 0.0005)), (1, 0, 0) if ez > 0 else (0, 1, 0), (0, 1, 0) if ez > 0 else (1, 0, 0), su, sv, 1, 1))
        # the ring sits ON the plate's plane, half sunk: it crosses the plate at right angles, never grazes it (a grazing ring speckled)
        m.add("end-recess", "body", RAIL_D, lib.torus((0, 0, ez * (z / 2 + 0.0005)), (0, 0, 1), min(x, y) * 0.3, 0.0015, 24, 4))


def fittings(m, x, y, z):
    """The +Z end: an aperture window with a baffle, a patch antenna, a sun sensor; the -Z end: a separation switch, a remove-before-flight pin socket, an access port."""
    zt = z / 2
    s = min(x, y)
    m.add("aperture", "body", BLACK, lib.frustum((0, 0, zt), (0, 0, zt + 0.012), s * 0.22, s * 0.2, 20))
    # the baffle is a wall with two sides: its inside drawn as its own faces turned inward (one-sided, the far wall vanished and the end looked broken)
    bo = lib.frustum((0, 0, zt + 0.012), (0, 0, zt + 0.03), s * 0.21, s * 0.25, 20, caps=False)
    bi = lib.frustum((0, 0, zt + 0.012), (0, 0, zt + 0.03), s * 0.21 - 0.0015, s * 0.25 - 0.0015, 20, caps=False)
    m.add("aperture-baffle", "body", GREY, lib.merge([bo, (bi[0], bi[1][:, ::-1].copy())]))
    m.add("aperture-glass", "body", "#243044", lib.frustum((0, 0, zt + 0.009), (0, 0, zt + 0.016), s * 0.19, s * 0.19, 20))  # a glass puck crossing the barrel's cap, its face 4 mm above it (an open barrel showed through its culled walls)
    m.add("sun-sensor", "body", BLACK, lib.box((s * 0.33, s * 0.33, zt + 0.003), (0.012, 0.012, 0.006)))
    m.add("patch", "body", GOLD, lib.box((-s * 0.27, s * 0.27, zt + 0.003), (0.03, 0.03, 0.004)))  # clear of the rail ends
    zb = -z / 2
    m.add("rbf-socket", "body", RAIL_D, lib.frustum((s * 0.28, 0, zb), (s * 0.28, 0, zb - 0.008), 0.007, 0.007, 12))
    m.add("rbf-pin-flag", "body", "#B33A3A", lib.box((s * 0.28, 0, zb - 0.012), (0.03, 0.008, 0.002)))
    m.add("access-port", "body", BLACK, lib.frustum((-s * 0.28, 0, zb), (-s * 0.28, 0, zb - 0.006), 0.011, 0.011, 12))
    m.add("sep-switch", "body", GREY, lib.box((0, s * 0.3, zb - 0.002), (0.012, 0.012, 0.004)))


def whip(m, x, y, z, length=0.17):
    """A UHF whip, a tape-measure blade (we draw it straight, rod 1.2 mm), from a socket on the aft end, out along the body."""
    p = V(-x * 0.3, -y * 0.3, -z / 2)
    m.add("whip-socket", "body", GREY, lib.frustum(p, p + V(0, 0, -0.008), 0.005, 0.004, 8))
    m.add("whip", "foil", RAIL, lib.rod(p + V(0, 0, -0.008), p + V(x * 0.55, y * 0.2, -0.008 - length * 0.6), 0.0012, 4))


def wings(m, x, y, z, panels=3, out=0.095, sides=(-1, 1)):
    """Two wings (or the wings on `sides` only) of `panels` hinged panels, each `out` m out by the body's length, on hinges along the +/-X rails. Cells face +Y, the pale back -Y."""
    for sgn in sides:
        # the panels start 8 mm off the body face; the root block fills 2.5 to 7.5 mm, so no face of one lies on a face of another
        x0 = sgn * (x / 2 + 0.008)
        for k in range(panels):
            xc = x0 + sgn * (out * (k + 0.5) + 0.004 * k)
            # the panel: u = Z, v = X so that n = u x v = +Y
            for role, col, mesh in lib.cell_panel((xc, y / 2 * 0.0, 0), (0, 0, 1), (1, 0, 0), z * 0.96, out, (max(2, round(z / 0.082)), max(1, int(out // 0.042))), 0.003, WING_BACK, cell_col=CELL, thick=0.003, back_col=WING_BACK, border=0.004, flush=True):
                m.add("wing-panel", role, col, mesh)
            # the hinge on the pale back, clear of the panel (rod axis 4.5 mm behind its mid-plane)
            hx = x0 + sgn * (out * k + 0.004 * k - 0.002)
            if k:  # the first hinge is the root block itself
                m.add("wing-hinge", "body", GREY, lib.rod((hx, -0.0045, -z * 0.45), (hx, -0.0045, z * 0.45), 0.0028, 6))
        m.add("wing-root", "body", RAIL_D, lib.box((sgn * (x / 2 + 0.005), 0, 0), (0.005, 0.012, z * 0.92)))


# ---- more GCAT shapes (smallsat-7) -------------------------------------------------------------------------------------------------------------------------------
PANEL_T = 0.003


def cross(m, x, y, z, faces=("+x", "-x", "+y", "-y")):
    """End-hinged panels (the 'cross'): each long face's panel, as long as the body and as wide as the face between its rails, hinged at the -Z end and swung
    out 90 degrees, so that the panels lie in one plane across the body's end. Cells on the panel's outer (stowed) face, which now faces -Z; the bare board's back faces +Z.
    The panel's back is flush with the end (z = -Z/2), its root 3 mm off the long face; two hinge blocks a panel sit on its back, 1.5 mm clear of it."""
    n = V(0, 0, -1)
    L = z * 0.96
    for f in faces:
        d = V(1, 0, 0) if f[1] == "x" else V(0, 1, 0)
        d = d * (1 if f[0] == "+" else -1)
        half, w = (x / 2, y - 2 * RW) if f[1] == "x" else (y / 2, x - 2 * RW)
        c = d * (half + 0.003 + L / 2) + V(0, 0, -z / 2 - PANEL_T / 2)
        u, v = d, np.cross(n, d)  # u x v = n
        cells_ = (max(2, int(L // 0.082)), max(1, int(w // 0.042)))
        for role, col, mesh in lib.cell_panel(c, u, v, L, w, cells_, 0.003, SIDE, cell_col=CELL, thick=PANEL_T, back_col=SIDE, border=0.004, flush=True):
            m.add("cross-panel", role, col, mesh)
        for s in (-1, 1):
            m.add("cross-hinge", "body", GREY, lib.box(d * (half + 0.0045) + v * (s * w * 0.3) + V(0, 0, -z / 2 + 0.0045), (0.005, 0.012, 0.006) if f[1] == "x" else (0.012, 0.005, 0.006)))


def boom(m, x, y, z, length):
    """One deployable boom along -Z from a canister on the -Z end (clear of the end's fittings), a tapered STACER-like rod, a small sensor box at its tip."""
    p = V(x * 0.25, -y * 0.25, -z / 2)
    m.add("boom-canister", "body", GREY, lib.frustum(p, p + V(0, 0, -0.02), 0.009, 0.008, 12))
    m.add("boom", "body", RAIL, lib.frustum(p + V(0, 0, -0.02), p + V(0, 0, -0.02 - length), 0.0055, 0.0035, 8, caps=True))
    m.add("boom-tip", "body", BLACK, lib.box(p + V(0, 0, -0.02 - length - 0.0115), (0.025, 0.025, 0.025)))


SAIL = "#D2D6DC"         # aluminised film


def sail(m, x, y, z, diag):
    """A square drag sail across the -Z end: a deployer hub, four booms along the sail's diagonals, four film quadrants between them (both sides drawn).
    `diag` is the sail's corner-to-corner span, as GCAT's `Span` gives it."""
    s = min(x, y)
    hb = s * 0.3
    zs = -z / 2 - 0.02
    m.add("sail-hub", "body", GREY, lib.box((0, 0, -z / 2 - 0.015), (hb, hb, 0.026)))
    R = diag / 2
    corners = [V(R * cx / math.sqrt(2), R * cy / math.sqrt(2), zs) for cx, cy in ((1, 1), (-1, 1), (-1, -1), (1, -1))]
    # each edge slack between its two boom tips: its middle drawn 8% of the half-diagonal in towards the hub (the film's scalloped edge)
    mids = [(corners[k] + corners[(k + 1) % 4]) / 2 for k in range(4)]
    mids = [V(p_[0], p_[1], 0) * (1 - 0.08 * math.sqrt(2)) + V(0, 0, zs) for p_ in mids]
    Vv = np.array([V(0, 0, zs)] + corners + mids)
    F = np.array([f for k in range(4) for f in ([0, 1 + k, 5 + k], [0, 5 + k, 1 + (k + 1) % 4])], dtype=np.int64)
    m.add("sail", "body", SAIL, lib.merge([(Vv, F), (Vv.copy(), F[:, ::-1].copy())]))
    for cn in corners:
        dxy = unit(V(cn[0], cn[1], 0))
        a = V(0, 0, zs + 0.006) + dxy * (hb / 2 * math.sqrt(2))
        m.add("sail-boom", "body", RAIL_D, lib.rod(a, V(cn[0], cn[1], zs + 0.006), 0.002, 6))


# variant -> how it is drawn; see the module docstring for the layouts and where they come from
BOOM_LEN = {"2u": 0.5, "3u": 1.0, "4u": 0.75}
SAIL_DIAG = {"1u": 0.6, "12u": 1.5}
VARIANTS = {"4pan": ("3u", "6u", "8u", "12u", "16u"), "3pan": ("6u",), "1pan": ("3u", "6u", "8u", "12u"), "boom": ("2u", "3u", "4u"), "sail": ("1u", "12u")}


def build_variant(units, var):
    assert units in VARIANTS[var], (units, var)
    X, Y, Z = DIMS[units]
    m = Model("cubesat-%s-%s" % (units, var))
    frame(m, X, Y, Z, true_aft_plate=True)
    long_faces(m, X, Y, Z)
    fittings(m, X, Y, Z)
    if var != "sail":
        whip(m, X, Y, Z)
    if var == "4pan":
        if units == "16u":
            wings(m, X, Y, Z, panels=2, out=X - 2 * RW)   # Spire's LEMUR 16U: two wings of two panels
        else:
            cross(m, X, Y, Z)
    elif var == "3pan":
        wings(m, X, Y, Z, panels=2, sides=(1,))
        wings(m, X, Y, Z, panels=1, sides=(-1,))
    elif var == "1pan":
        wings(m, X, Y, Z, panels=1, out=0.095 if X < 0.15 else X - 2 * RW, sides=(1,))
    elif var == "boom":
        boom(m, X, Y, Z, BOOM_LEN[units])
    elif var == "sail":
        sail(m, X, Y, Z, SAIL_DIAG[units])
    return m


# ---- PocketQubes (smallsat-6) ------------------------------------------------------------------------------------------------------------------------------------
PQ_BOARD = "#1E2126"     # the black side boards
PQ_CELL = "#2A3570"
PQ_PLATE = "#8E949C"     # the hard-anodised aluminium backplate
PQ_TAPE = "#D9BC4E"      # the tape-measure antenna blades
PQ_W = 0.05              # the Standard's 50 mm unit
PQ_PLATE_W, PQ_PLATE_T, PQ_PLATE_END = 0.058, 0.0016, 0.007


def pq_length(n):
    """The body's length without the backplate: 50, 114, 178 mm for 1P, 2P, 3P (the Standard's Table 1), 64 mm a unit."""
    return 0.064 * n - 0.014


def pq_board(m, c, u, v, su, sv, cells=True):
    """One flush board face: a gold plated rim, then the black board, cut into cells (two columns across the 50 mm side, rows about 24 mm along Z) or left bare."""
    rim = 0.0012
    inner, gold = lib.tiled_face(c, u, v, su, sv, (1, 1), 0.0, border=rim)
    m.add("pq-rim", "body", GOLD, gold)
    iu, iv = su - 2 * rim, sv - 2 * rim
    if not cells:
        m.add("pq-board", "body", PQ_BOARD, inner)
        return
    along_u = abs(np.dot(unit(u), V(0, 0, 1))) > 0.5
    rows = max(2, int((iu if along_u else iv) // 0.024))
    grid_ = (rows, 2) if along_u else (2, rows)
    cm, bm = lib.tiled_face(c, u, v, iu, iv, grid_, 0.002, border=0.0025)
    m.add("pq-board", "body", PQ_BOARD, bm)
    m.add("pq-cells", "solar-panel", PQ_CELL, cm)


def build_pq(n, ant=False, with_wings=False):
    L = pq_length(n)
    h, zt = PQ_W / 2, L / 2
    m = Model("cubesat-%gp" % n + ("-ant" if ant else "") + ("-wings" if with_wings else ""))
    # the long faces: +X, -X and +Y (the backplate is -Y); with wings the +/-X boards have swung out and the bare inner boards show
    pq_board(m, (h, 0, 0), (0, 1, 0), (0, 0, 1), PQ_W, L, cells=not with_wings)
    pq_board(m, (-h, 0, 0), (0, 0, 1), (0, 1, 0), L, PQ_W, cells=not with_wings)
    pq_board(m, (0, h, 0), (0, 0, 1), (1, 0, 0), L, PQ_W)
    # the end boards
    pq_board(m, (0, 0, zt), (1, 0, 0), (0, 1, 0), PQ_W, PQ_W, cells=False)
    pq_board(m, (0, 0, -zt), (0, 1, 0), (1, 0, 0), PQ_W, PQ_W, cells=False)
    # the sliding backplate: 58 mm across, 14 mm longer than the body, 1.6 mm thick, under the -Y face
    m.add("pq-backplate", "body", PQ_PLATE, lib.box((0, -h - PQ_PLATE_T / 2, 0), (PQ_PLATE_W, PQ_PLATE_T, L + 2 * PQ_PLATE_END)))
    # the end fittings, all inside the Standard's 7 mm envelope (PQ-Mech-08): four screw heads a end (4 mm proud), a sun sensor on +Z, a kill-switch plunger on -Z
    for ez in (-1, 1):
        for ex in (-1, 1):
            for ey in (-1, 1):
                p = V(ex * 0.019, ey * 0.019, ez * zt)
                m.add("pq-screw", "body", RAIL, lib.frustum(p, p + V(0, 0, ez * 0.004), 0.0022, 0.0018, 8))
    m.add("pq-sun-sensor", "body", BLACK, lib.box((0.009, 0.011, zt + 0.0025), (0.008, 0.008, 0.005)))
    m.add("pq-kill-switch", "body", GREY, lib.box((0.0, -0.013, -zt - 0.0015), (0.010, 0.006, 0.003)))
    m.add("pq-plunger", "body", GREY, lib.frustum((0.0, -0.013, -zt - 0.003), (0.0, -0.013, -zt - 0.0065), 0.0018, 0.0018, 8))
    if ant:
        # a deployer box on +Z and two tape blades, a dipole, out along +X and -X from its ends
        bw = 0.032
        m.add("pq-ant-box", "body", GREY, lib.box((0, -0.004, zt + 0.003), (bw, 0.012, 0.006)))
        for sx in (-1, 1):
            a = V(sx * bw / 2, -0.004, zt + 0.0035)
            b = a + V(sx * 0.165, 0, 0.012)  # a slight lift, the blade's set
            d = unit(b - a)
            R = np.column_stack([d, V(0, 1, 0), np.cross(d, V(0, 1, 0))])
            m.add("pq-tape", "body", PQ_TAPE, lib.box((a + b) / 2, (0.165, 0.006, 0.0004), R))
    if with_wings:
        # one panel a side: the side board, hinged along its +Y edge and swung out flat, cells to +Y
        for sx in (-1, 1):
            xc = sx * (h + 0.0015 + 0.024)
            for role, col, mesh in lib.cell_panel((xc, h + 0.0008, 0), (0, 0, 1), (1, 0, 0), L * 0.97, 0.048, (max(2, int(L * 0.97 // 0.024)), 2), 0.002, PQ_BOARD,
                                                  cell_col=PQ_CELL, thick=0.0016, back_col=PQ_BOARD, border=0.0025, flush=True):
                m.add("pq-wing", role, col, mesh)
            m.add("pq-hinge", "body", GREY, lib.rod((sx * (h + 0.0008), h + 0.0008, -L * 0.45), (sx * (h + 0.0008), h + 0.0008, L * 0.45), 0.0012, 6))
    return m


def build(units="3u", with_wings=False):
    if "-" in units and units.split("-", 1)[1] in VARIANTS:
        return build_variant(*units.split("-", 1))
    if units.endswith("p") or units.endswith("p-ant"):
        return build_pq(float(units.split("p")[0]), ant=units.endswith("-ant"), with_wings=with_wings)
    X, Y, Z = DIMS[units]
    m = Model("cubesat-" + units + ("-wings" if with_wings else ""))
    frame(m, X, Y, Z)
    long_faces(m, X, Y, Z)
    fittings(m, X, Y, Z)
    whip(m, X, Y, Z)
    if with_wings:
        wings(m, X, Y, Z)
    return m
