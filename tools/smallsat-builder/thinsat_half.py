"""NSL ThinSat 0.5U, the Dream Big bus (smallsat batch, 22 Dec 2026): NearSpace Launch's half-unit ThinSat that carried the six university payloads of
NearSpace Education's Dream Big constellation (Transporter-16, 30 Mar 2026), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT AN NSL 0.5U THINSAT (written down before building, read off NSL's CAD views of the Dream Big bus):
  1. a squat half-unit box (a 1U CubeSat cut in half: 100 x 100 mm, about 50 mm tall) in grey anodised aluminium with four corner rails;
  2. a black body solar panel (four cells on a green circuit board) filling the top face;
  3. two flat solar wings, one hinged at the top edge of each of two opposite side faces, laid out level with the top face: a 0.3 m span,
     each wing a green board with a 3 x 2 grid of black cells and small green tie-down tabs at its tip;
  4. green circuit-board windows let into the grey side plates (two on the long faces, one on the wing faces);
  5. on one side face a cream square patch antenna with copper sides and a white disc, high at a corner, and a round black port (sensor/view
     port), small grey hinge clips on the top edges, a red-brown connector strip on the top edge of the far face.
Pictures, looked at only (nothing traced, nothing shipped; NearSpace Launch, all rights reserved; as reproduced on the Nanosats Database's
Dream Big 5 (BECON-2) page, nanosats.eu/sat/dream-big-5, which cites the USU SmallSat 2025 Dream Big paper (digitalcommons.usu.edu, article
6254) and the NASASpaceflight forum): NearSpace_DreamBig_Thinsat.png (the deployed bus, three-quarter view), NearSpace_DreamBig_Thinsat_2.png
(cover/payload/bus assembly and the stowed spacecraft), NearSpace_DreamBig_Thinsat_3.png (three buses stowed end to end). Also the
University of Toledo's photograph of its scale mock-up (news.utoledo.edu, 25 Mar 2026: grey frame, green side windows), and NSL's ThinSat
page photographs (nearspacelaunch.com/thinsat: green boards, black cells, copper hinges).
Sizes: GCAT (J. McDowell, planet4589.org, read 2026-12-22): bus 'Thinsat 0.5U', 0.5 kg, length 0.05 m, diameter 0.1 m, span 0.3 m,
'Box+2 pan'. Notre Dame's CHARMS article (ee.nd.edu, Nov 2025): '0.5U', payload 300 g. Purdue Fort Wayne's Dream Big project proposal
(sites.pfw.edu, 2024): payload 'Standard PC104 Format size and ~1in thick', 1 W from solar.
WHAT IS OURS: the exact heights (51 mm plates, 59 mm over the rail ends), each wing's 98 x 88 mm and the 3 x 2 and 2 x 2 cell counts (read off
the CAD's cell-corner dots), the windows' sizes, which face carries the patch antenna and port (we call it the Earth face, +Z), the bottom
face's single board window (the CAD never shows the bottom), every small part's size.
Metres, the app's axes: top face and all cells +Y, wings out of +/-X, patch antenna and port on +Z.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "nsl-thinsat-half"

PLATE = "#868B91"       # grey anodised side plates
RAIL = "#A9AEB4"        # corner rails, lighter grey
GREEN = "#2C7A45"       # circuit-board (solder mask) green
CELL = "#15171D"        # black cells
SILVER = "#C4C8CD"      # hinge clips, screws
COPPER = "#B8743E"      # patch antenna sides
CREAM = "#DCD3BE"       # patch antenna ceramic
WHITE = "#ECEDEE"       # patch disc
DARK = "#1B1D22"        # port lens
RED = "#8E3B2C"         # connector strip


class P:
    B = 0.090            # plate faces at +/-B/2 (rails to 0.100)
    H = 0.051            # plate height (Y)
    RL = 0.059           # rail length (4 mm past each plate face)
    RS = 0.010           # rail square
    WL, WW = 0.098, 0.088  # one wing: along X, along Z
    WT = 0.003
    WGAP = 0.002         # rail face to wing root


def side_face(m, n, u, nwin, p):
    """One side plate (normal n, u along the face, v = +Y): a lower row of green board windows and a plain upper strip, all flush."""
    n, u = V(*n), V(*u)
    v = V(0, 1, 0)
    if abs(np.dot(np.cross(u, v), n) - 1) > 1e-6:
        u = -u
    c = n * (p.B / 2)
    lo = 0.032
    yl = -p.H / 2 + lo / 2
    win, rest = lib.tiled_face(c + v * yl, u, v, p.B, lo, (nwin, 1), 0.004, 0.005)
    up = lib.grid(c + v * (-p.H / 2 + lo + (p.H - lo) / 2), u, v, p.B, p.H - lo)
    m.add("windows", "body", GREEN, win)
    m.add("plates", "body", PLATE, lib.merge([rest, up]))
    return c, u, v


def screws(c, u, v, n, pts):
    out = []
    for a, b in pts:
        q = c + u * a + v * b
        out.append(lib.frustum(q, q + n * 0.0035, 0.0022, 0.0018, 6, caps=False))
        out.append(lib.disc(q + n * 0.0035, n, 0.0018, 6))
    return out


def body(m, p):
    h2, b2 = p.H / 2, p.B / 2
    scr = []
    for n, u, k in (((0, 0, 1), (1, 0, 0), 2), ((0, 0, -1), (1, 0, 0), 2), ((1, 0, 0), (0, 0, 1), 1), ((-1, 0, 0), (0, 0, 1), 1)):
        c, uu, vv = side_face(m, n, u, k, p)
        xs = (-0.034, 0.0, 0.034) if k == 2 else (-0.034, 0.034)
        scr += screws(c, uu, vv, V(*n), [(x, y) for x in xs for y in (-0.0225, 0.004)])
    m.add("screws", "body", SILVER, lib.merge(scr))
    # top face: the body solar panel, 2 x 2 cells on a green board, flush (face X x -Z = +Y)
    cells, gaps = lib.tiled_face((0, h2, 0), (1, 0, 0), (0, 0, -1), p.B, p.B, (2, 2), 0.003, 0.006)
    m.add("body-cells", "solar-panel", CELL, cells)
    m.add("top-board", "body", GREEN, gaps)
    # bottom face: grey plate with one board window (ours), face X x Z = -Y
    win, rest = lib.tiled_face((0, -h2, 0), (1, 0, 0), (0, 0, 1), p.B, p.B, (1, 1), 0.004, 0.014)
    m.add("windows", "body", GREEN, win)
    m.add("plates", "body", PLATE, rest)
    # corner rails
    rc = 0.045  # rail centre: 0.040 .. 0.050
    rails = [lib.box((sx * rc, 0, sz * rc), (p.RS, p.RL, p.RS)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))


def wings(m, p):
    clips, tabs = [], []
    y = p.H / 2 + 0.002          # wing mid-plane: 0.5 mm over the plate top, beside the rails, never over the body
    for s in (-1, 1):
        x0 = s * (0.050 + p.WGAP)
        xc = x0 + s * p.WL / 2
        for role, col, mesh in lib.cell_panel((xc, y, 0), (1, 0, 0), (0, 0, -1), p.WL, p.WW, (3, 2), 0.002, GREEN, cell_col=CELL,
                                              thick=p.WT, back_col=GREEN, border=0.005, flush=True):
            m.add("wing", role, col, mesh)
        # hinge clips at the root: 3.5 mm clear of the wing's faces and of the side plate
        for z in (-0.03, 0.03):
            clips.append(lib.box((s * 0.052, y, z), (0.007, 0.010, 0.012)))
        # the green tie-down tabs at the tip, flush with the board
        xt = s * (abs(x0) + p.WL + 0.0035)
        for z in (-0.026, 0.026):
            tabs.append(lib.box((xt, y, z), (0.007, p.WT, 0.014), faces="xXyYzZ"))
    m.add("hinge-clips", "body", SILVER, lib.merge(clips))
    m.add("tabs", "body", GREEN, lib.merge(tabs))


def fittings(m, p):
    zf = p.B / 2
    # the patch antenna high on the +Z face at the -X corner: copper sides, a cream ceramic face, a white disc on a short boss
    pc = V(-0.026, 0.0135, zf)
    m.add("patch-base", "body", COPPER, lib.box(pc + V(0, 0, 0.0025), (0.024, 0.022, 0.005), faces="xXyY"))
    m.add("patch-ceramic", "body", CREAM, lib.box(pc + V(0, 0, 0.0065), (0.024, 0.022, 0.003), faces="xXyYZ"))
    d0 = pc + V(0, 0, 0.008)
    m.add("patch-disc", "body", WHITE, lib.merge([lib.frustum(d0, d0 + V(0, 0, 0.0035), 0.0075, 0.0075, 16, caps=False),
                                                  lib.disc(d0 + V(0, 0, 0.0035), (0, 0, 1), 0.0075, 16)]))
    # the round port: a grey boss with a black lens
    q = V(0.016, 0.014, zf)
    m.add("port-boss", "body", PLATE, lib.frustum(q, q + V(0, 0, 0.004), 0.0075, 0.0075, 16, caps=False))
    m.add("port-lens", "body", DARK, lib.disc(q + V(0, 0, 0.004), (0, 0, 1), 0.0075, 16))
    # a hinge clip at the top edge of the +Z face, and the red-brown connector strip at the top edge of the -Z face
    m.add("hinge-clips", "body", SILVER, lib.box((0.0, 0.021, zf + 0.004), (0.010, 0.008, 0.004), faces="xXyYZ"))
    m.add("connector", "body", RED, lib.box((0.022, 0.020, -zf - 0.0035), (0.022, 0.007, 0.007), faces="xXyYz"))


def build():
    m = Model("nsl-thinsat-half")
    body(m, P)
    wings(m, P)
    fittings(m, P)
    return m
