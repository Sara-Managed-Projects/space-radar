"""KazEOSat-1 (Kazakhstan Gharysh Sapary; Airbus Defence and Space's AstroSat-250, 2014), formerly DZZ-HR: forge #174 (families).

PUBLISHED (Airport Technology's KazEOSat-1 project page, read 2026-12-22): AstroBus-L (AstroSat-250); 918 kg at launch, 830 kg dry;
a fixed solar array of 1.2 kW; a silicon carbide telescope, 1 m resolution; launched 30 April 2014 on Vega. No size is published.
READ OFF A RENDER, LOOKED AT ONLY (Airbus's artist's rendition as that page prints it; not free, in no file): a six-sided body wrapped
in gold blanket; the telescope's round black mouth at the Earth end and a small dish antenna beside it; three flat panels at the sky
end, on alternate faces, standing out along the body's axis, each held by struts from the body; white star-tracker heads.
OURS (nothing published): every size: the body's 0.8 m corner radius and 1.7 m length, the 1.4 x 1.0 m panels and their lean.
Shared parts: satreci.py (the six-sided body and the hinged panels).
"""
import math
import flib
import satreci
from satreci import *  # noqa: F401,F403

FILE_ID = "kazeosat-1"
R, HB = 0.8, 1.7


def build():
    m = Model("kazeosat-1")
    satreci.body_blanket(m, R, HB, flib.FOIL_GOLD, seed=61, end_col="#B8913E")
    satreci.panels(m, R, HB, (1, 3, 5), 1.4, 1.0, 22, (7, 5), cell_col="#24305A", line_col="#3A4258", back_col="#B4B096", struts=True)
    # the telescope's mouth at the Earth end, set straight on the body
    satreci.camera(m, HB, 0.36, 0.22, 0.0, struts=False)
    # the small dish antenna on a post beside it
    m.add("dish-post", "body", "#9AA1AB", rod((0.55, -0.2, HB / 2), (0.55, -0.2, HB / 2 + 0.22), 0.025, 6))
    m.add("dish", "body", "#C9A24A", frustum((0.55, -0.2, HB / 2 + 0.2), (0.55, -0.2, HB / 2 + 0.28), 0.04, 0.16, 14))
    # white star-tracker heads on two faces, standing clear of the blanket
    ap = R * math.cos(math.pi / 6)
    heads = []
    for i, z in ((0, 0.1), (2, -0.2)):
        a = math.radians(30 + 60 * i)
        o = V(math.cos(a), math.sin(a), 0)
        heads.append(frustum(o * (ap + 0.02) + V(0, 0, z), o * (ap + 0.16) + V(0, 0, z), 0.05, 0.06, 10))
    m.add("trackers", "body", "#ECEEF0", merge(heads))
    flib.tracker_clear(m, (0.25, 0.3, -HB / 2 - 0.05), (0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    return satreci.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
