"""debris_fragments.py -- the pieces a breakup leaves, one small GLB per kind of piece (collection D1, debris). Run through run.sh:

    tools/blender/run.sh tools/blender/debris_fragments.py <out dir>

WHAT A FRAGMENT IS (sources in registry/models.yaml and CREDITS.md). NASA and the University of Florida broke up a purpose-built
satellite in the lab (DebriSat, 2014) and sorted every piece it left. Most pieces are FLAT or BENT PLATES; then rods and needles,
then small lumps ("nuggets"), and a separate, light class that folds: multi-layer insulation (MLI). Carbon-fibre composite,
aluminium and MLI are most of the material; solar-array pieces carry their cells. A rocket stage breaks into its own skin: curved
aluminium with the stiffening grid milled into its inside, dome pieces and engine parts.

So the files are those classes, each built from what the pieces in the DebriSat and recovered-hardware photographs look like:
  mli-gold, mli-silver   torn, crumpled blanket: an outer film (gold-coloured aluminised Kapton, or silver) over a few layers,
                         splayed at the torn edge
  solar-shard            a piece of an array: cells on their substrate, a jagged break, cells missing along it
  honeycomb              aluminium sandwich panel: white-painted face, bare face, the hexagonal core showing where a face tore off
  cfrp-plate             black carbon-fibre plate, bent, with frayed plies at the break
  strut                  aluminium tube, bent, one end crushed flat, an end fitting on the other
  box-chunk              half an electronics box torn open: the chassis, a circuit board, connectors
  boom                   a bent antenna boom with a torn patch of its reflector
  tank-skin              rocket stage: a curved piece of tank wall, white outside, the isogrid ribs inside
  dome-piece             rocket stage: a piece of a tank dome with its fitting
  nozzle-shard           rocket stage: a piece of a nozzle extension, dark, with its cooling tubes
Every piece is ILLUSTRATIVE: the kind of piece is measured (the DebriSat classes), the shape of any one piece is ours. Sizes are
typical tracked fragments (10 cm to about a metre); the site draws a hero at a fixed screen size, and the card says the shape is
a kind, not that piece.

Parts are named for their surfaces so scene/pbr.js gives each its finish: foil-* (folds), solar-* (cells and grid), the rest structure.
Deterministic: every random number comes from random.Random(seed) or mathutils.noise at a fixed offset.
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bmesh
import bpy
from mathutils import Vector, noise
import sr_blender as sb

# The materials these pieces need beside sr_blender's own. (base colour, metallic, roughness)
sb.MATERIALS.update({
    # Every structural part is named `body-*` so scene/pbr.js reads it as structure and the file keeps its own colours
    # (realmodels.js colourRoute wants two colours or more, roleOf wants a surface word).
    'body-aluminium': ((0.55, 0.56, 0.58), 0.0, 0.5),       # bare aluminium: pbr.js 'bare-metal'
    'body-white-paint': ((0.80, 0.80, 0.78), 0.0, 0.45),     # white thermal paint: 'body-white-paint'
    'body-cfrp': ((0.07, 0.07, 0.075), 0.0, 0.35),           # carbon-fibre composite: 'dark', a little sheen
    'body-epoxy': ((0.16, 0.14, 0.11), 0.0, 0.5),            # resin-rich ply ends at a break, browner than the face
    'body-iridite': ((0.58, 0.44, 0.16), 0.0, 0.45),         # chromate-converted (gold "Iridite") aluminium of a box: 'gold-body'
    'body-pcb': ((0.06, 0.24, 0.11), 0.0, 0.5),              # circuit board
    'body-chips': ((0.04, 0.04, 0.045), 0.0, 0.4),
    'body-nozzle': ((0.14, 0.13, 0.12), 0.0, 0.55),          # a niobium or steel nozzle wall, heat-darkened
    'body-tubes': ((0.42, 0.24, 0.12), 0.0, 0.45),           # its brazed cooling tubes, copper-brown
    'body-titanium': ((0.36, 0.36, 0.37), 0.0, 0.45),        # a darker end fitting
    'solar-array-back': ((0.55, 0.30, 0.08), 0.1, 0.5),      # Kapton substrate: pbr.js 'array-back'
    'solar-cell': ((0.035, 0.07, 0.24), 0.25, 0.4),
    'foil-gold': ((0.72, 0.50, 0.12), 1.0, 0.38),
    'foil-silver': ((0.78, 0.78, 0.80), 1.0, 0.35),
    'foil-black': ((0.03, 0.03, 0.035), 0.6, 0.5),
})

BUDGET = 3200   # triangles a piece, whole (registry budget_tris 3500)

# name: (real longest side m, builder, seed)
PIECES = {}


def piece(name, size_m, seed):
    def wrap(fn):
        PIECES[name] = (size_m, fn, seed)
        return fn
    return wrap


# ------------------------------------------------------------------------------------------- shared shapes

def torn_outline(rng, w, h, n=40, jag=0.08, tears=3, ox=0.0):
    """A torn piece's outline: an irregular quadrilateral whose edges are jagged (noise) with a few deep V tears. List of (x, y)."""
    corners = [(-w / 2 * (0.8 + 0.4 * rng.random()), -h / 2 * (0.8 + 0.4 * rng.random())),
               (w / 2 * (0.8 + 0.4 * rng.random()), -h / 2 * (0.8 + 0.4 * rng.random())),
               (w / 2 * (0.8 + 0.4 * rng.random()), h / 2 * (0.8 + 0.4 * rng.random())),
               (-w / 2 * (0.8 + 0.4 * rng.random()), h / 2 * (0.8 + 0.4 * rng.random()))]
    pts = []
    per = n // 4
    tear_at = set(rng.randrange(n) for _ in range(tears))
    for c in range(4):
        a, b = corners[c], corners[(c + 1) % 4]
        ex, ey = b[0] - a[0], b[1] - a[1]
        L = math.hypot(ex, ey) or 1
        nx, ny = ey / L, -ex / L   # outward for a counter-clockwise outline
        for k in range(per):
            t = k / per
            idx = c * per + k
            d = jag * min(w, h) * noise.noise(Vector((idx * 0.37 + ox, c * 3.1, 0.5)))
            d += 0.35 * jag * min(w, h) * (rng.random() - 0.5)
            if idx in tear_at:
                d -= (0.15 + 0.2 * rng.random()) * min(w, h)
            pts.append((a[0] + ex * t + nx * d, a[1] + ey * t + ny * d))
    return pts


def inside(pts, x, y):
    c = False
    j = len(pts) - 1
    for i in range(len(pts)):
        xi, yi = pts[i]
        xj, yj = pts[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / ((yj - yi) or 1e-9) + xi:
            c = not c
        j = i
    return c


def nearest_on(pts, x, y):
    """The nearest point of the closed outline `pts` to (x, y)."""
    best, bx, by = 1e18, x, y
    n = len(pts)
    for i in range(n):
        ax, ay = pts[i]
        cx, cy = pts[(i + 1) % n]
        ex, ey = cx - ax, cy - ay
        L2 = ex * ex + ey * ey or 1e-12
        t = max(0.0, min(1.0, ((x - ax) * ex + (y - ay) * ey) / L2))
        px, py = ax + ex * t, ay + ey * t
        d = (px - x) ** 2 + (py - y) ** 2
        if d < best:
            best, bx, by = d, px, py
    return bx, by


def sheet(bm, outline, w, h, cells=26, lift=None):
    """A grid cut to `outline`: a square is kept when any corner is inside, and every corner outside is moved onto the outline,
    so the edge follows the torn line (no stair steps). `lift(x, y)` gives each vertex its height. Returns the faces."""
    lift = lift or (lambda x, y: 0.0)
    nx = cells
    ny = max(4, int(round(cells * h / w)))
    sx, sy = w * 1.3 / nx, h * 1.3 / ny
    x0, y0 = -w * 0.65, -h * 0.65
    verts = {}

    def v(i, j):
        if (i, j) not in verts:
            x, y = x0 + i * sx, y0 + j * sy
            if not inside(outline, x, y):
                x, y = nearest_on(outline, x, y)
            verts[(i, j)] = bm.verts.new((x, y, lift(x, y)))
        return verts[(i, j)]
    faces = []
    for i in range(nx):
        for j in range(ny):
            cs = [(x0 + (i + a) * sx, y0 + (j + b) * sy) for a, b in ((0, 0), (1, 0), (1, 1), (0, 1))]
            if sum(1 for c in cs if inside(outline, *c)) >= 1:
                quad = (v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1))
                if len(set(q.co.to_tuple(6) for q in quad)) >= 3:
                    try:
                        faces.append(bm.faces.new(quad))
                    except ValueError:
                        pass
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-6)
    return [f for f in bm.faces if f.is_valid and f.calc_area() > 1e-9]


def crumple(amount, scale, ox, ridged=True):
    """A height field of folds: ridged noise gives sharp creases like crushed film."""
    def f(x, y):
        p = Vector((x * scale + ox, y * scale - ox, 0.3))
        if ridged:
            r = noise.ridged_multi_fractal(p, 1.0, 2.1, 4, 1.0, 2.0)
            return amount * (r - 1.0) * 0.5 + 0.3 * amount * noise.noise(p * 0.4)
        return amount * noise.fractal(p, 1.0, 2.0, 3)
    return f


def solidify(bm, faces, t):
    """Give a one-sided sheet a thickness `t` (both faces and the rim), so it shows from both sides."""
    if not faces:
        return
    bmesh.ops.solidify(bm, geom=faces, thickness=t)


def bend(bm, verts, x0, angle, axis='y'):
    """Fold everything past x = x0 through `angle` radians about a line parallel to `axis` at x0 (a bent plate)."""
    for v in verts:
        if v.co.x > x0:
            d = v.co.x - x0
            z = v.co.z
            v.co.x = x0 + d * math.cos(angle) - z * math.sin(angle)
            v.co.z = d * math.sin(angle) + z * math.cos(angle)


def obj(name, mat, bm):
    me = bpy.data.meshes.new(name)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    sb.assign(o, mat)
    return o


def box(bm, c, s, rot=0.0):
    """An axis box of size s at c, turned `rot` about z. Returns its verts."""
    r = bmesh.ops.create_cube(bm, size=1.0)
    vs = r['verts']
    ca, sa = math.cos(rot), math.sin(rot)
    for v in vs:
        x, y, z = v.co.x * s[0], v.co.y * s[1], v.co.z * s[2]
        v.co = Vector((c[0] + x * ca - y * sa, c[1] + x * sa + y * ca, c[2] + z))
    return vs


def tube(bm, r, length, n=12, rings=16, path=None, squash=None):
    """A thin-walled tube along x, bent along `path(t) -> (point, tangent)`, its section squashed by `squash(t)` (1 = round)."""
    path = path or (lambda t: (Vector((t * length - length / 2, 0, 0)), Vector((1, 0, 0))))
    squash = squash or (lambda t: 1.0)
    prev = None
    first = None
    for i in range(rings + 1):
        t = i / rings
        p, tg = path(t)
        tg = tg.normalized()
        up = Vector((0, 0, 1)) if abs(tg.z) < 0.9 else Vector((0, 1, 0))
        a = tg.cross(up).normalized()
        b = tg.cross(a).normalized()
        k = squash(t)
        ring = [bm.verts.new(p + a * (r * math.cos(2 * math.pi * j / n)) + b * (r * k * math.sin(2 * math.pi * j / n))) for j in range(n)]
        if prev:
            for j in range(n):
                bm.faces.new((prev[j], prev[(j + 1) % n], ring[(j + 1) % n], ring[j]))
        else:
            first = ring
        prev = ring
    return first, prev


# ------------------------------------------------------------------------------------------- the pieces

def mli(rng, outer, inner, back, ox):
    w, h = 1.0, 0.7 + 0.2 * rng.random()
    out = []
    layers = 4
    base = torn_outline(rng, w, h, n=48, jag=0.1, tears=3, ox=ox)
    # one crumple for the whole blanket (its layers are stitched and fold together), a little of each layer's own, and the layers
    # parting where it tore: past x = 0.2 each lower layer hangs further away, and the inner ones stick out beyond the outer film
    common = crumple(0.13, 2.4, ox)
    for k in range(layers):
        bm = bmesh.new()
        grow = 1.0 + 0.05 * k
        ol = [((x * grow if x > 0.15 else x), y * (1.0 - 0.04 * k)) for x, y in base]
        own = crumple(0.025, 6.0, ox + 0.37 * k)

        def lift(x, y, own=own, k=k):
            part = 0.07 * k * max(0.0, x - 0.2) ** 1.2
            return common(x, y) + own(x, y) - 0.006 * k - part
        faces = sheet(bm, ol, w * 1.15, h, cells=34, lift=lift)
        solidify(bm, faces, 0.0025)
        mat = outer if k == 0 else (back if k == layers - 1 else inner)
        out.append(obj('%s-%d' % (mat, k), mat, bm))
    return out


@piece('mli-gold', 0.5, 11)
def mli_gold(rng):
    return mli(rng, 'foil-gold', 'foil-silver', 'foil-silver', 1.3)


@piece('mli-silver', 0.45, 23)
def mli_silver(rng):
    return mli(rng, 'foil-silver', 'foil-silver', 'foil-black', 7.9)


@piece('solar-shard', 0.4, 37)
def solar_shard(rng):
    w, h = 1.0, 0.72
    ol = torn_outline(rng, w, h, n=40, jag=0.12, tears=2, ox=3.3)
    warp = crumple(0.03, 1.2, 3.3, ridged=False)
    sub = bmesh.new()
    faces = sheet(sub, ol, w, h, cells=22, lift=warp)
    solidify(sub, faces, 0.012)
    back = obj('solar-array-back', 'solar-array-back', sub)
    # cells: 4 x 7 cm cells on a 1 m piece read as about 14 x 10; a cell whose four corners are not all inside is broken off,
    # and some near the break are cracked away too
    cells = bmesh.new()
    nx, ny = 14, 11
    cw, ch = w * 1.1 / nx, h * 1.1 / ny
    for i in range(nx):
        for j in range(ny):
            cx, cy = -w * 0.55 + (i + 0.5) * cw, -h * 0.55 + (j + 0.5) * ch
            corners = [(cx + dx * cw * 0.46, cy + dy * ch * 0.46) for dx in (-1, 1) for dy in (-1, 1)]
            if not all(inside(ol, *c) for c in corners):
                continue
            edge = min(math.hypot(cx - x, cy - y) for x, y in ol)
            if edge < 0.08 and rng.random() < 0.45:
                continue
            vs = box(cells, (cx, cy, warp(cx, cy) + 0.009), (cw * 0.92, ch * 0.92, 0.004), rot=(rng.random() - 0.5) * (0.06 if edge < 0.1 else 0.0))
    c = obj('solar-cell', 'solar-cell', cells)
    # the bus bars between strings of cells: thin silver strips
    bars = bmesh.new()
    for j in range(ny + 1):
        y = -h * 0.55 + j * ch
        for i in range(nx):
            x = -w * 0.55 + (i + 0.5) * cw
            if inside(ol, x - cw / 2, y) and inside(ol, x + cw / 2, y):
                box(bars, (x, y, warp(x, y) + 0.008), (cw, 0.004, 0.003))
    b = obj('foil-silver-bars', 'foil-silver', bars)
    return [back, c, b]


@piece('honeycomb', 0.6, 41)
def honeycomb(rng):
    w, h = 1.0, 0.6
    ol = torn_outline(rng, w, h, n=40, jag=0.07, tears=2, ox=5.1)
    core_t = 0.05
    cut = -0.05 + 0.15 * rng.random()   # the painted face is torn off for x > cut, showing the core
    face_a = bmesh.new()
    fa = sheet(face_a, ol, w, h, cells=24, lift=lambda x, y: 0.0)
    solidify(face_a, fa, 0.003)
    bottom = obj('body-aluminium-face', 'body-aluminium', face_a)
    face_b = bmesh.new()
    ol_top = [p for p in ol]
    jag = crumple(0.05, 6.0, 5.1, ridged=False)
    fb = sheet(face_b, [(min(x, cut + jag(0.0, y)), y) for x, y in ol_top], w, h, cells=24, lift=lambda x, y: core_t)
    solidify(face_b, fb, -0.003)
    top = obj('body-white-paint-face', 'body-white-paint', face_b)
    # the core where it shows: hexagonal cells of thin aluminium foil, 3/16 inch-ish drawn larger to read (illustrative)
    core = bmesh.new()
    r = 0.035
    dx, dy = r * 1.5, r * math.sqrt(3)
    i = 0
    x = cut - r
    while x < w * 0.7:
        y0 = -h * 0.7 + (dy / 2 if i % 2 else 0)
        y = y0
        while y < h * 0.7:
            if inside(ol, x, y):
                crushed = 0.55 + 0.45 * rng.random() if x > cut + 0.2 * w else 1.0
                for k in range(6):
                    a0, a1 = math.pi / 3 * k, math.pi / 3 * (k + 1)
                    p0 = (x + r * math.cos(a0), y + r * math.sin(a0))
                    p1 = (x + r * math.cos(a1), y + r * math.sin(a1))
                    if not (inside(ol, *p0) and inside(ol, *p1)):
                        continue
                    hh = core_t * crushed
                    v = [core.verts.new((p0[0], p0[1], 0.0)), core.verts.new((p1[0], p1[1], 0.0)),
                         core.verts.new((p1[0], p1[1], hh)), core.verts.new((p0[0], p0[1], hh))]
                    core.faces.new(v)
            y += dy
        x += dx
        i += 1
    solidify(core, core.faces[:], 0.0015)
    c = obj('body-aluminium-core', 'body-aluminium', core)
    return [bottom, top, c]


@piece('cfrp-plate', 0.3, 53)
def cfrp_plate(rng):
    w, h = 1.0, 0.55
    ol = torn_outline(rng, w, h, n=40, jag=0.09, tears=2, ox=8.8)
    bm = bmesh.new()
    faces = sheet(bm, ol, w, h, cells=24, lift=crumple(0.025, 2.0, 8.8, ridged=False))
    solidify(bm, faces, 0.02)
    bend(bm, bm.verts[:], 0.1 + 0.15 * rng.random(), 0.55 + 0.3 * rng.random())
    plate = obj('body-cfrp-plate', 'body-cfrp', bm)
    # frayed plies along the break: thin splinters of the outer plies sticking out of the far edge
    fr = bmesh.new()
    for k in range(26):
        y = -h * 0.45 + h * 0.9 * rng.random()
        x0 = -w * 0.55
        while not inside(ol, x0 + 0.02, y) and x0 < 0:
            x0 += 0.01
        L = 0.04 + 0.1 * rng.random()
        box(fr, (x0 - L / 2 + 0.02, y, 0.02 * rng.random() - 0.005), (L, 0.006 + 0.01 * rng.random(), 0.003), rot=(rng.random() - 0.5) * 0.5)
    sp = obj('body-epoxy-plies', 'body-epoxy', fr)
    return [plate, sp]


@piece('strut', 0.7, 67)
def strut(rng):
    L = 1.0
    kink = 0.55 + 0.1 * rng.random()
    ang = 0.45 + 0.35 * rng.random()

    def path(t):
        s = t * L - L / 2
        k0 = kink * L - L / 2
        if s < k0:
            return Vector((s, 0, 0)), Vector((1, 0, 0))
        d = s - k0
        return Vector((k0 + d * math.cos(ang), 0, d * math.sin(ang))), Vector((math.cos(ang), 0, math.sin(ang)))
    bm = bmesh.new()
    tube(bm, 0.04, L, n=16, rings=24, path=path, squash=lambda t: max(0.08, 1.0 - max(0.0, (t - 0.86) / 0.14) * 0.92))
    solidify(bm, bm.faces[:], 0.003)
    t = obj('body-aluminium-tube', 'body-aluminium', bm)
    fit = bmesh.new()   # the end fitting (a clevis): a short thicker sleeve and two lugs
    tube(fit, 0.052, 0.09, n=14, rings=1, path=lambda u: (Vector((-L / 2 + 0.035 * u * 2 - 0.035, 0, 0)), Vector((1, 0, 0))))
    for s in (-1, 1):
        box(fit, (-L / 2 - 0.06, s * 0.026, 0), (0.08, 0.012, 0.07))
    bmesh.ops.contextual_create(fit, geom=fit.edges[:]) if False else None
    f = obj('body-titanium-fitting', 'body-titanium', fit)
    return [t, f]


@piece('box-chunk', 0.25, 79)
def box_chunk(rng):
    """Half an electronics box, torn open: the gold-coloured chromate-coated chassis (floor, two whole walls, one wall torn short
    and bent outward, the fourth gone), the circuit board inside snapped and lifted, its chips, and a row of connectors."""
    W, D, H, t = 1.0, 0.7, 0.42, 0.025
    ch = bmesh.new()
    box(ch, (0, 0, t / 2), (W, D, t))                                       # floor
    box(ch, (0, -D / 2 + t / 2, H / 2), (W, t, H))                           # back wall, whole
    box(ch, (-W / 2 + t / 2, 0, H / 2), (t, D, H))                           # left wall, whole
    torn = crumple(0.12, 6.0, 2.2, ridged=False)
    n = 12
    for k in range(n):                                                       # right wall: torn short, bent out at its foot
        u = (k + 0.5) / n - 0.5
        hh = H * (0.45 + 0.25 * torn(u, 0.3) + 0.15 * rng.random())
        vs = box(ch, (W / 2 - t / 2, u * D, hh / 2), (t, D / n * 1.02, hh))
        for v in vs:
            v.co.x += 0.55 * max(0.0, v.co.z) ** 1.1
    for s_ in (-1, 1):                                                       # mounting flanges with their holes' bosses
        box(ch, (s_ * (W / 2 + 0.06), -D * 0.1, t / 2), (0.12, D * 0.6, t))
    chassis = obj('body-iridite-chassis', 'body-iridite', ch)
    pcb = bmesh.new()
    vs = box(pcb, (0.04, 0.03, H * 0.42), (W * 0.84, D * 0.8, 0.018), rot=0.05)
    for v in vs:
        if v.co.x > 0.18:
            v.co.z += (v.co.x - 0.18) * 0.7                                 # the board snapped and lifted
    board = obj('body-pcb-board', 'body-pcb', pcb)
    parts = bmesh.new()
    for k in range(10):                                                      # chips on the flat part of the board
        x = -0.32 + 0.1 * (k % 5)
        y = -0.18 + 0.24 * (k // 5)
        box(parts, (x, y, H * 0.42 + 0.02), (0.07 + 0.03 * (k % 2), 0.06, 0.022))
    for k in range(4):                                                       # connectors through the left wall
        tube(parts, 0.032, 0.1, n=12, rings=1, path=lambda u, k=k: (Vector((-W / 2 - 0.05 + 0.1 * u, -0.24 + 0.16 * k, H * 0.6)), Vector((1, 0, 0))))
    chips = obj('body-chips-parts', 'body-chips', parts)
    return [chassis, board, chips]


@piece('boom', 0.9, 83)
def boom(rng):
    L = 1.0

    def path(t):
        a = 0.9 * t * t
        return Vector((t * L - L / 2, 0, 0.18 * math.sin(a) * L)), Vector((1, 0, 0.18 * math.cos(a) * 1.8 * t))
    bm = bmesh.new()
    tube(bm, 0.012, L, n=10, rings=24, path=path)
    solidify(bm, bm.faces[:], 0.002)
    b = obj('body-white-paint-boom', 'body-white-paint', bm)
    # a torn patch of the reflector it held: a shallow dish piece of metal mesh-coloured film
    ol = torn_outline(rng, 0.45, 0.35, n=32, jag=0.12, tears=2, ox=4.4)
    dish = bmesh.new()
    faces = sheet(dish, ol, 0.45, 0.35, cells=18, lift=lambda x, y: 0.6 * (x * x + y * y) + crumple(0.015, 8.0, 4.4)(x, y))
    solidify(dish, faces, 0.002)
    for v in dish.verts:
        v.co += Vector((L / 2 - 0.05, 0.0, 0.16))
    d = obj('foil-silver-reflector', 'foil-silver', dish)
    return [b, d]


@piece('tank-skin', 1.2, 97)
def tank_skin(rng):
    """A piece of a stage's tank wall: radius 1.5 m (a Zenit or Long March second stage is 3 to 3.9 m across), 1 unit = 1 m here
    then normalised; the ribs of the isogrid on its inside, white paint outside."""
    R = 1.5
    w, h = 1.0, 0.8
    ol = torn_outline(rng, w, h, n=44, jag=0.08, tears=3, ox=9.9)
    dent = crumple(0.05, 2.5, 9.9, ridged=True)

    def onto(x, y, z):
        a = x / R
        rr = R + z + dent(x, y) * (1.0 if x > 0.1 else 0.3)
        return Vector((rr * math.sin(a), y, rr * math.cos(a) - R))
    skin = bmesh.new()
    faces = sheet(skin, ol, w, h, cells=26)
    solidify(skin, faces, 0.006)
    for v in skin.verts:
        v.co = onto(v.co.x, v.co.y, v.co.z)
    s = obj('body-white-paint-skin', 'body-white-paint', skin)
    # isogrid: ribs in three directions 60 degrees apart, every 0.16 m, kept where both ends are inside the piece
    ribs = bmesh.new()
    step = 0.16
    for a in (0.0, math.pi / 3, 2 * math.pi / 3):
        da = (math.cos(a), math.sin(a))
        nrm = (-da[1], da[0])
        for k in range(-8, 9):
            off = k * step
            for m in range(-12, 12):
                t0, t1 = m * step * 0.5, (m + 1) * step * 0.5
                p0 = (nrm[0] * off + da[0] * t0, nrm[1] * off + da[1] * t0)
                p1 = (nrm[0] * off + da[0] * t1, nrm[1] * off + da[1] * t1)
                if not (inside(ol, *p0) and inside(ol, *p1)):
                    continue
                mx, my = (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2
                vs = box(ribs, (mx, my, -0.018), (step * 0.5 + 0.004, 0.006, 0.03), rot=a)
                for v in vs:
                    v.co = onto(v.co.x, v.co.y, v.co.z)
    r = obj('body-aluminium-isogrid', 'body-aluminium', ribs)
    return [s, r]


@piece('dome-piece', 0.9, 101)
def dome_piece(rng):
    """A piece of a tank dome: a spherical cap segment with the boss ring of a fitting at its pole and a torn rim."""
    R = 1.4
    bm = bmesh.new()
    ol = torn_outline(rng, 1.0, 0.8, n=40, jag=0.09, tears=3, ox=12.1)
    dent = crumple(0.04, 3.0, 12.1)
    faces = sheet(bm, ol, 1.0, 0.8, cells=28)
    solidify(bm, faces, 0.008)
    for v in bm.verts:
        x, y, z = v.co.x + 0.25, v.co.y, v.co.z
        rho = math.hypot(x, y)
        cap = math.sqrt(max(0.0, R * R - rho * rho)) - R
        v.co.x = x
        v.co.z = cap + z + dent(x, y)
    d = obj('body-aluminium-dome', 'body-aluminium', bm)
    fit = bmesh.new()
    tube(fit, 0.12, 0.08, n=18, rings=1, path=lambda u: (Vector((0, 0, -0.02 + 0.08 * u)), Vector((0, 0, 1))))
    tube(fit, 0.06, 0.18, n=14, rings=1, path=lambda u: (Vector((0, 0, 0.02 + 0.18 * u)), Vector((0, 0, 1))))
    solidify(fit, fit.faces[:], 0.01)
    f = obj('foil-silver-fitting', 'foil-silver', fit)
    return [d, f]


@piece('nozzle-shard', 0.7, 113)
def nozzle_shard(rng):
    """A piece of a nozzle extension: a curved cone strip, dark, with its cooling tubes running along it."""
    bm = bmesh.new()
    a0, a1 = -0.5, 0.5          # radians of the cone kept
    z0, z1 = 0.0, 1.0
    r0, r1 = 0.35, 0.6
    tear = crumple(0.12, 4.0, 2.7, ridged=False)
    n, m = 30, 16
    grid = []
    for i in range(n + 1):
        row = []
        a = a0 + (a1 - a0) * i / n
        for j in range(m + 1):
            t = j / m
            z = z0 + (z1 - z0) * t
            r = r0 + (r1 - r0) * t
            row.append(bm.verts.new((r * math.sin(a), z, r * math.cos(a))))
        grid.append(row)
    for i in range(n):
        for j in range(m):
            u = i / n - 0.5
            t = j / m
            if t > 0.85 + tear(u, 0) or t < 0.08 + 0.5 * max(0, tear(u, 1)):
                continue
            bm.faces.new((grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]))
    loose = [v for v in bm.verts if not v.link_faces]
    bmesh.ops.delete(bm, geom=loose, context='VERTS')
    solidify(bm, bm.faces[:], 0.008)
    s = obj('body-nozzle-wall', 'body-nozzle', bm)
    tb = bmesh.new()
    for i in range(0, n, 2):
        a = a0 + (a1 - a0) * (i + 0.5) / n
        tube(tb, 0.008, 1.0, n=6, rings=6, path=lambda t, a=a: (Vector(((r0 + (r1 - r0) * (0.15 + 0.65 * t) + 0.012) * math.sin(a), 0.15 + 0.65 * t, (r0 + (r1 - r0) * (0.15 + 0.65 * t) + 0.012) * math.cos(a))), Vector((0, 1, 0))))
    t = obj('body-tubes', 'body-tubes', tb)
    return [s, t]


# ------------------------------------------------------------------------------------------- export

def main():
    out = sb.argv_after_dashes()[0]
    only = set(sb.argv_after_dashes()[1:])
    os.makedirs(out, exist_ok=True)
    for name, (size_m, fn, seed) in PIECES.items():
        if only and name not in only:
            continue
        sb.reset()
        rng = random.Random(seed)
        noise.seed_set(seed)
        objs = fn(rng)
        # normalise the whole piece together: longest side `size_m` metres, centred
        mn = Vector((1e9, 1e9, 1e9))
        mx = Vector((-1e9, -1e9, -1e9))
        for o in objs:
            for v in o.data.vertices:
                for k in range(3):
                    mn[k] = min(mn[k], v.co[k])
                    mx[k] = max(mx[k], v.co[k])
        c = (mn + mx) / 2
        k = size_m / max(mx - mn)
        tris = 0
        whole = sum(sb.tri_count(o) for o in objs)
        for o in objs:
            for v in o.data.vertices:
                v.co = (v.co - c) * k
            sb.weld(o, 1e-6)
            if whole > BUDGET:   # a phone draws a crowd of these: each piece under BUDGET triangles
                sb.decimate(o, int(sb.tri_count(o) * BUDGET / whole))
            bpy.context.view_layer.objects.active = o
            sb.shade(o, 28.0 if o.name.startswith('foil') else 40.0)
            tris += sb.tri_count(o)
        path = os.path.join(out, 'debris-%s.glb' % name)
        size = sb.export_glb(path, objs)
        print('PIECE', name, size_m, 'm', tris, 'tris', size, 'bytes')


main()
