"""XW-3 (CAS-9, Hope-OSCAR-113, 2021), CAMSAT's 6U amateur radio satellite: built from CAMSAT's render published by AMSAT (image
courtesy CAMSAT, looked at only) and AMSAT's published figures.

Metres, the app's axes: the Earth face on +Z, the wings along X. A 6U craft with its wings in the plane of its broad -Z face: the
cells face -Z, the camera looks out of the +Y end.

PUBLISHED (AMSAT, Dec 2021): 6U; deployed 340.5 x 121.76 x 998 mm; four solar panels; a visible-light camera; VHF/UHF amateur
transponders. GCAT (CC BY 4.0): about 10 kg, 'Box + 2 pan + antenna'.
READ OFF THE RENDER: a silver body with a blue end cap holding the camera's round lens; two wings of two panels each, in line with
the body's long side, black cells on gold frames; a long whip standing up and one down.
OURS: the body 0.226 x 0.34 x 0.10 m (6U), the panels 0.19 x 0.30 m (so the deployed size is AMSAT's), every small size."""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import whip, panel, WHITE, GREY, DARK
import cn_clear

FILE_ID = "xw-3"
BX, BY, BZ = 0.226, 0.34, 0.10
SILVER = "#C9CDD3"
BLUE = "#2F5FA8"


def build():
    m = Model(FILE_ID)
    m.add("shell", "body", SILVER, box((0, 0, 0), (BX - 0.02, BY - 0.012, BZ - 0.012)))
    rails = [box(V(a * (BX / 2 - 0.004), 0, b * (BZ / 2 - 0.004)), (0.0085, BY, 0.0085)) for a in (-1, 1) for b in (-1, 1)]
    m.add("rail", "body", "#8E959F", merge(rails))
    m.add("panel-line", "body", "#9AA1AB", merge([box(V(0, y, BZ / 2 - 0.001), (BX - 0.03, 0.003, 0.002)) for y in (-0.06, 0.06)]))
    # the blue end cap with the camera
    ye = BY / 2
    m.add("end-cap", "body", BLUE, box(V(0, ye + 0.006, 0), (BX - 0.03, 0.012, BZ - 0.02)))
    m.add("cam-ring", "body", GREY, frustum(V(0.03, ye + 0.012, 0), V(0.03, ye + 0.03, 0), 0.03, 0.028, 18))
    m.add("cam-lens", "mirror", "#1A2230", disc(V(0.03, ye + 0.034, 0), (0, 1, 0), 0.022, 18))
    # the wings: two panels each side along X, in the body's -Z plane, cells to -Z
    for s in (-1, 1):
        for k in range(2):
            c = V(s * (BX / 2 + 0.006 + 0.095 + k * 0.193), 0, -BZ / 2 - 0.008)
            panel(m, c, (1, 0, 0), (0, -1, 0), 0.19, 0.30, (4, 6), frame_col="#B8913A", back_col="#C9A24A", thick=0.006, gap=0.004, border=0.01)
        m.add("hinge", "body", GREY, merge([frustum(V(s * (BX / 2 - 0.002), y, -BZ / 2 - 0.008), V(s * (BX / 2 + 0.008), y, -BZ / 2 - 0.008), 0.004, 0.004, 6) for y in (-0.1, 0.1)]))
    whip(m, V(-0.06, -0.1, BZ / 2), (0, 0, 1), 0.5, r=0.002)
    whip(m, V(0.06, 0.1, -BZ / 2 - 0.02), (0, 0, -1), 0.17, r=0.002)
    cn_clear.hidden(m)
    return palette(m, {(None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
