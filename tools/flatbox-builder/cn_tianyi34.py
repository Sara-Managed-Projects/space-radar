"""Tianyi-34 (SUSTech-1, Nankeda-1), the Southern University of Science and Technology's first space-science microsatellite, built on a
Spacety bus and launched on 17 May 2025 on a Zhuque-2E (COSPAR 2025-103B).

Metres, the app's axes: +Z the Earth face (the aurora camera's side; the top in the photograph), the wings along X, the cells to +Y,
the electric-field antenna along +/-Y.

PUBLISHED: Spacety's launch note (en.spacety.com, "SPACETY's 20th Space Mission", June 2025): a space electric field payload whose
antenna is up to 12 metres long (the first such on a microsatellite), an aurora camera, a gamma-ray burst detector, an X-ray
polarimeter, an IP ground-link terminal and a thermoelectric test unit. GCAT (McDowell, CC BY 4.0): Nankeda-1 / Tianyi-34, 50 kg ?,
0.5 m long, 0.3 m across, 12 m span.
READ OFF PICTURES, LOOKED AT ONLY: Spacety's clean-room photograph of the craft with its wings out (same note): a small white box
with a red cover on top and a gold-anodised base; a wing each side of two panels side by side, black cells (5 across, 3 up) on an
amber substrate with white hold-down cups along the edges, brass hinge brackets at the joints.
OURS (not published): the body's 0.40 x 0.36 x 0.42 m, the panels' 0.46 x 0.34 m, the antenna drawn as two 6 m wire booms along
+/-Y (its direction and the number of booms are not published), every small part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel

FILE_ID = "tianyi-34-sustech"
BX, BY, BZ = 0.40, 0.36, 0.42
AMBER = "#C08A3A"
CELL = "#14171F"
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
RED = "#C23A2E"
BRASS = "#B08A3E"


def panel(m, c, u, v, su, sv, cells):
    for role, col, mesh in cell_panel(c, u, v, su, sv, cells, 0.012, AMBER, cell_col=CELL, thick=0.012, back_col=AMBER, border=0.025):
        m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)


def build():
    m = Model(FILE_ID)
    m.add("body", "body", WHITE, box((0, 0, 0.02), (BX, BY, BZ - 0.04)))
    # panel seams and access plates on the white walls
    seams = [box((0, sy * (BY / 2 + 0.002), z), (BX - 0.04, 0.004, 0.008)) for sy in (-1, 1) for z in (-0.06, 0.1)]
    seams += [box((sx * (BX / 2 + 0.002), 0, z), (0.004, BY - 0.04, 0.008)) for sx in (-1, 1) for z in (-0.06, 0.1)]
    m.add("seams", "body", "#B9BEC6", merge(seams))
    m.add("base", "body", BRASS, box((0, 0, -BZ / 2 + 0.02), (BX + 0.01, BY + 0.01, 0.04)))
    m.add("red-cover", "body", RED, frustum((0.06, 0.04, BZ / 2), (0.06, 0.04, BZ / 2 + 0.05), 0.04, 0.035, 14))
    m.add("camera", "body", DARK, frustum((-0.08, -0.06, BZ / 2), (-0.08, -0.06, BZ / 2 + 0.04), 0.03, 0.03, 12))
    m.add("detector", "body", GREY, box((-0.1, 0.1, BZ / 2 + 0.03), (0.1, 0.08, 0.06)))
    m.add("patch", "body", "#C9CED6", box((0.12, -0.1, BZ / 2 + 0.008), (0.08, 0.08, 0.012)))
    tracker(m, V(0.15, 0.12, BZ / 2), (0.3, 0.3, 1), up=(1, 0, 0), r=0.022)
    m.add("sep-ring", "body", GREY, frustum((0, 0, -BZ / 2), (0, 0, -BZ / 2 - 0.035), 0.1, 0.1, 18, caps=False))
    # THE WINGS: two panels side by side each side, cells to +Y, white hold-down cups along the edges
    pw, ph = 0.46, 0.34
    cups = []
    for s in (-1, 1):
        for k in range(2):
            xc = s * (BX / 2 + 0.04 + pw / 2 + k * (pw + 0.02))
            panel(m, (xc, 0.0, 0.0), (1, 0, 0), (0, 0, -1), pw, ph, (5, 3))
            cups += [box((xc + dx * pw * 0.48, 0.02, dz * ph * 0.42), (0.02, 0.014, 0.025)) for dx in (-1, 1) for dz in (-1, 0, 1)]
        m.add("hinge", "body", BRASS, merge([box((s * (BX / 2 + 0.02 + k * (pw + 0.02)), 0, dz), (0.03, 0.025, 0.05)) for k in (0, 1) for dz in (-0.1, 0.1)]))
    m.add("holddown", "body", WHITE, merge(cups))
    # THE ELECTRIC-FIELD ANTENNA: two wire booms along +/-Y from small deployer drums, a probe at each tip
    for sy in (-1, 1):
        b = V(0.0, sy * (BY / 2 + 0.008), -0.08)
        m.add("deployer", "body", GREY, frustum(b, b + V(0, sy * 0.05, 0), 0.03, 0.03, 10))
        m.add("efield-boom", "body", "#D7DBDF", rod(b + V(0, sy * 0.05, 0), b + V(0, sy * 6.0, 0), 0.006, 4))
        m.add("efield-probe", "body", DARK, frustum(b + V(0, sy * 5.85, 0), b + V(0, sy * 6.05, 0), 0.02, 0.02, 8))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL,
                       (None, "#D7DBDF"): WHITE, (None, "#C9CED6"): "#B9BEC6"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
