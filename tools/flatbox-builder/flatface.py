"""Solar panels whose cell face is ONE plane (models-milcom-4, 22 Dec 2026): the cells, the pale lines between them and the frame's border
are faces of the panel's +Y surface itself, side by side and never stacked, so nothing fights in the app's log depth buffer
(tools/stage-builder/coplanar.py). The panel lies in the XZ plane with its cells toward +Y, as flib.array_wing's."""
from flib import box, grid, merge


def flush_panel(m, xc, z, plen, pw, cells, cell_col, line_col, frame_col, back_col, y=0.0, thick=0.03, border=0.04, line=0.012,
                label="panel"):
    """A panel plen (along X) by pw (along Z) centred at (xc, y, z): its edges in frame_col, its back (-Y) in back_col, and on +Y a field
    of nu x nv cells (`cells` = across Z, along X) cut by line_col lines `line` wide inside a frame_col border `border` wide."""
    nu, nv = cells
    m.add(label + "-frame", "body", frame_col, box((xc, y, z), (plen, thick, pw), faces="xXzZ"))
    m.add(label + "-back", "body", back_col, box((xc, y, z), (plen, thick, pw), faces="y"))
    yf = y + thick / 2
    x0, x1, z0, z1 = xc - plen / 2, xc + plen / 2, z - pw / 2, z + pw / 2
    ix0, ix1, iz0, iz1 = x0 + border, x1 - border, z0 + border, z1 - border
    quad = lambda xa, xb, za, zb: grid(((xa + xb) / 2, yf, (za + zb) / 2), (0, 0, 1), (1, 0, 0), zb - za, xb - xa)
    m.add(label + "-border", "body", frame_col, merge([quad(x0, x1, z0, iz0), quad(x0, x1, iz1, z1), quad(x0, ix0, iz0, iz1), quad(ix1, x1, iz0, iz1)]))
    cw = (iz1 - iz0 - (nu - 1) * line) / nu
    ch = (ix1 - ix0 - (nv - 1) * line) / nv
    tiles, lines = [], []
    for a in range(nu):
        za = iz0 + a * (cw + line)
        for b in range(nv):
            xa = ix0 + b * (ch + line)
            tiles.append(quad(xa, xa + ch, za, za + cw))
            if b < nv - 1:
                lines.append(quad(xa + ch, xa + ch + line, za, za + cw))
        if a < nu - 1:
            lines.append(quad(ix0, ix1, za + cw, za + cw + line))
    m.add("solar-panel", "solar-panel", cell_col, merge(tiles))
    if lines:
        m.add(label + "-line", "body", line_col, merge(lines))


def flush_wing(m, sgn, x0, n, plen, pw, cells, yoke=0.8, gap=0.05, cell_col="#2B4580", frame_col="#2A2D33", back_col="#3A3F48",
               line_col="#9AA3B2", sada_col="#2A2D33", z=0.0, thick=0.03, label="panel", sada_r=0.13, yoke_col=None, sada_len=0.22):
    """flib.array_wing with flush panels: a drive, an A-frame yoke, then n panels in line. Returns the tip's x."""
    from flib import frustum, rod
    s = sgn
    yc = yoke_col or frame_col
    m.add("sada", "body", sada_col, frustum((x0, 0, z), (x0 + s * sada_len, 0, z), sada_r, sada_r * 0.85, 12))
    xe = x0 + s * (sada_len + yoke)
    for k in (-1, 1):
        m.add("yoke", "body", yc, rod((x0 + s * sada_len, 0, z), (xe, 0, z + k * pw * 0.42), 0.025, 6))
    m.add("yoke", "body", yc, rod((xe, 0, z - pw * 0.45), (xe, 0, z + pw * 0.45), 0.022, 6))
    xs = xe
    for i in range(n):
        flush_panel(m, xs + s * plen / 2, z, plen, pw, cells, cell_col, line_col, frame_col, back_col, thick=thick, label=label)
        if i < n - 1:
            m.add("hinge", "body", frame_col, merge([box((xs + s * (plen + gap / 2), 0, z + k * pw * 0.3), (gap + 0.02, thick * 1.4, 0.08)) for k in (-1, 1)]))
        xs += s * (plen + gap)
    return xs


# --- flib's blanket and tracker without stacked faces. Importing this module swaps them in flib for this process only: a blanket's tape
# strips stand clear of its crinkle (and seams can be dropped), and a tracker's lens sits in an open ring on the head instead of on its cap.
import flib as _flib  # noqa: E402
from flib import V, disc, frustum, unit, up_frame  # noqa: E402

_blanket = _flib.blanket


def blanket(m, label, c, u, v, su, sv, tones, seed=1, cut=0.22, crinkle=0.012, seams=True, lift=0.0, panels=(2, 2)):
    _blanket(m, label, c, u, v, su, sv, tones, seed=seed, cut=cut, crinkle=crinkle, seams=False, lift=lift, panels=panels)
    pu, pv = panels
    if seams and (pu > 1 or pv > 1):
        import numpy as np
        c, u, v = V(c), unit(u), unit(v)
        n = np.cross(u, v)
        R = np.column_stack([u, v, n])
        h = lift + crinkle + 0.02          # the tape clears the film's folds by more than the 3 mm a depth fight needs
        tape = [box(c + u * (-su / 2 + su * i / pu) + n * h, (0.03, sv, 0.004), R, faces="Z") for i in range(1, pu)]
        tape += [box(c + v * (-sv / 2 + sv * j / pv) + n * h, (su, 0.03, 0.004), R, faces="Z") for j in range(1, pv)]
        m.add(label + "-tape", "body", _flib.TAPE, merge(tape))


def tracker(m, c, n, up=(0, 0, 1), r=0.045, body_col="#1E2025", baffle_col="#2E3238", label="star-tracker"):
    c, n = V(c), unit(V(n))
    R = up_frame(n, up)
    m.add(label, "body", body_col, box(c + n * 0.04, (r * 2.6, r * 2.2, 0.08), R))
    m.add(label + "-head", "body", "#9AA1AB", frustum(c + n * 0.08, c + n * 0.12, r * 0.9, r * 0.9, 10, caps=False))
    m.add(label + "-head", "body", "#9AA1AB", disc(c + n * 0.12, n, r * 0.9, 10, r_in=r * 0.7))
    m.add(label + "-baffle", "body", baffle_col, frustum(c + n * 0.12, c + n * 0.3, r * 0.95, r * 1.5, 12, caps=False))
    m.add(label + "-lens", "mirror", "#1A2230", disc(c + n * 0.12, n, r * 0.7, 10))


_flib.blanket = blanket
_flib.tracker = tracker
