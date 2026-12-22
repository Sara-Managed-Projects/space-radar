"""GOSAT-2 "IBUKI-2" (JAXA, Japan's Ministry of the Environment and NIES; Mitsubishi Electric, 2018): forge #174 (families).

PUBLISHED (JAXA's GOSAT-2 page, read 2026-12-22): 1,800 kg or less; 5.3 m (X) x 2.0 m (Y) x 2.8 m (Z) stowed, 16.5 m across (Y) in
orbit; 5,000 W; TANSO-FTS-2 and TANSO-CAI-2; launched 29 October 2018 on H-IIA F40.
LOOKED AT ONLY (JAXA's two renders of the craft in orbit on that page; in no file): a long box in gold blanket; two wings of three
dark panels each out on trusses from its sides; the FTS-2's box under it towards the Earth with a white pointing-mirror housing on
its front; equipment and antennas over the top.
OURS: the split of the published 5.3 x 2.0 x 2.8 m and 16.5 m between the boxes, trusses and panels. Here the wings run along X
(JAXA's Y) and the body's long side along Y (JAXA's X); +Z is the Earth.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gosat-2"
BX, BY, BZ = 2.0, 3.8, 1.6     # the main body (JAXA's Y, X, Z)


def build():
    m = Model("gosat-2")
    flib.blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), flib.FOIL_GOLD, faces="xXyYzZ", seed=21, crinkle=0.016, panels=(2, 3))
    # the FTS-2's box under the body (+Z), its white pointing-mirror housing on the front (+Y), the CAI-2 beside it
    fz = BZ / 2 + 0.02 + 0.4
    flib.blanket_box(m, "fts", (0, 0.5, fz), (1.4, 1.8, 0.8), flib.FOIL_GOLD, faces="xXyYZ", seed=33, crinkle=0.014, panels=(1, 2))
    m.add("fts-mirror-housing", "body", "#E6E8EA", merge([box((0, 1.55, fz + 0.05), (0.7, 0.5, 0.6)), frustum((0, 1.82, fz + 0.05), (0, 1.86, fz + 0.05), 0.2, 0.2, 14)]))
    m.add("fts-window", "mirror", "#1A2230", disc((0, 1.865, fz + 0.05), (0, 1, 0), 0.17, 14))
    m.add("cai", "body", "#2A2D33", box((0.5, -0.9, BZ / 2 + 0.2), (0.4, 0.5, 0.36)))
    m.add("cai-lens", "mirror", "#1A2230", disc((0.5, -0.9, BZ / 2 + 0.385), (0, 0, 1), 0.1, 12))
    # equipment on the sky deck (-Z): a smaller blanketed box, radiators standing off, the antenna mast and star trackers
    flib.blanket_box(m, "top", (0, -0.6, -BZ / 2 - 0.02 - 0.3), (1.5, 1.8, 0.6), flib.FOIL_GOLD, faces="xXyYz", seed=47, crinkle=0.014, panels=(1, 2))
    m.add("radiators", "body", "#E2E4E6", merge([box((s * (BX / 2 + 0.035), 0.9, 0.0), (0.02, 1.4, 1.1)) for s in (-1, 1)]))
    m.add("mast", "body", "#C9CED4", rod((0.4, 1.2, -BZ / 2 - 0.01), (0.4, 1.2, -BZ / 2 - 0.7), 0.03, 6))
    m.add("antenna", "body", "#E8E6DE", frustum((0.4, 1.2, -BZ / 2 - 0.7), (0.4, 1.2, -BZ / 2 - 0.78), 0.05, 0.22, 16))
    flib.tracker_clear(m, (-0.4, 1.3, -BZ / 2 - 0.02), (-0.4, 0.3, -1), up=(1, 0, 0), r=0.045)
    flib.tracker_clear(m, (0.0, 1.5, -BZ / 2 - 0.02), (0.3, 0.4, -1), up=(1, 0, 0), r=0.045)
    m.add("x-band", "body", "#C9CED4", frustum((-0.5, -1.4, BZ / 2 + 0.01), (-0.5, -1.4, BZ / 2 + 0.2), 0.05, 0.1, 10, caps=False))
    # the two wings, three panels each, on trusses: 16.5 m across
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.02), 3, 2.0, 2.3, (5, 8), yoke=1.0, gap=0.06, cell_col="#2A2230", frame_col="#2A2D33",
                        back_col="#3A3F48", line_col="#5A5060", z=-0.2, flush=True)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
