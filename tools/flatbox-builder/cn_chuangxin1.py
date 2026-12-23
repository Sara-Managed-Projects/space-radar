"""Chuangxin-1 (CX-1 01-04, 2003-2014), the Chinese Academy of Sciences' store-and-forward communications microsatellites (SECM / SIMIT):
drawn as A store-and-forward microsatellite with body-mounted cells, the kind of thing and not this exact one, for no picture of the
craft was found that this project may follow.

Metres, the app's axes: +Z the Earth face, the cells on the four sides.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S28058, S33434, S37930): maker SECM, bus 'CX', 88-90 kg, 0.5 m long, 0.5 m across, 'Box'.
SECM's own report to CEOS WGCV-36 (2013): CX-1, the first LEO communication microsatellite, store and forward communication.
OURS (not published; no picture followed): a 0.5 x 0.5 x 0.55 m box; GCAT's 'Box' (no wings) means the cells are body-mounted, drawn
on the four sides in silver frames; quarter-wave whips for the store-and-forward link and a patch on the Earth face; a GNSS patch,
sun sensors and the separation ring; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "chuangxin-1"
B, BZ = 0.5, 0.55


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", "#C9CED6", box((0, 0, 0), (B, B, BZ)))
    # the body-mounted cells: one framed panel on each of the four sides, cells outward
    for (n, u) in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, -1, 0)), ((0, 1, 0), (-1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(*n), V(*u)
        v = np.cross(n, u)
        panel(m, n * (B / 2 + 0.012), u, v, B - 0.04, BZ - 0.06, (4, 5), cell_col="#1C2440", frame_col="#C9CED6", back_col="#C9CED6", thick=0.02)
    top = BZ / 2
    m.add("deck", "body", "#E2E4E2", box((0, 0, top + 0.002), (B - 0.02, B - 0.02, 0.012)))
    m.add("patch", "body", WHITE, box((0.08, -0.08, top + 0.022), (0.16, 0.16, 0.02)))
    m.add("gnss", "body", WHITE, frustum((-0.14, 0.14, top), (-0.14, 0.14, top + 0.04), 0.05, 0.045, 12))
    for x, y in ((0.2, 0.2), (-0.2, -0.2)):
        whip(m, V(x, y, top), (0, 0, 1), 0.5)
    for x, y in ((0.2, -0.2), (-0.2, 0.2)):
        whip(m, V(x, y, -BZ / 2), (0, 0, -1), 0.5)
    sensor(m, V(0.18, 0.0, top), (0, 0, 1), r=0.03)
    m.add("rail", "body", "#E2E4E2", merge([box(V(sx * B / 2, sy * B / 2, 0), (0.016, 0.016, BZ - 0.012)) for sx in (-1, 1) for sy in (-1, 1)]))
    ring(m, -BZ / 2, 0.16, 0.05)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
