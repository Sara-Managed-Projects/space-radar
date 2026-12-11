"""small_bodies.py -- six illustrative small bodies, one GLB each (collection A1: asteroids and minor moons). Run on a GitHub runner
(.github/workflows/blender.yml), never on the laptop:

    tools/blender/run.sh tools/blender/small_bodies.py <out dir>      writes smallbody-<kind>-hi.obj, about 330 000 triangles each

Then scripts/gen_smallbody_shapes.py --only smallbody-... --src <dir above> simplifies each to its budget and bakes the full model's
relief into an object-space normal map, and a gentle albedo mottling into a colour map (.github/workflows/smallbody-shapes.yml).

WHAT A SMALL BODY LOOKS LIKE, from the bodies spacecraft have imaged (each kind named after the ones it follows; ILLUSTRATIVE shapes,
ours, drawn from the kinds, not any one body):
  spinning-top     a rubble pile spun into a top with an equatorial ridge and a boulder-strewn surface: Bennu (OSIRIS-REx), Ryugu
                   (Hayabusa2), Didymos (DART)
  contact-binary   two lobes resting on each other, a smooth neck: Itokawa (535 x 294 x 209 m), Arrokoth, 67P among comets
  elongated        a long, slightly bent body with a deep saddle and grooves along it: Eros (34 x 11 x 11 km)
  cratered         a potato saturated with craters of every size, rims and bowls: Ida, Gaspra, Mathilde
  diamond          a top with flattened facets, a big crater at one pole: Steins (6.8 x 5.7 x 4.4 km)
  wedge            a body with one great flat face and a cratered back: Lutetia (121 x 101 x 75 km)
Each is normalised to a longest side of 1.0; the site scales it, tints it by the body's albedo (realmodels.js smallBodyFor) and
draws it with the smooth 'world' ramp as it draws the real shape models (Bennu, Eros). One material, `regolith`, no textures.
Deterministic: mathutils.noise at fixed seeds and random.Random(seed).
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

sb.MATERIALS['regolith'] = ((0.30, 0.29, 0.28), 0.0, 0.9)


def rand_dirs(rng, n):
    out = []
    while len(out) < n:
        v = Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(-1, 1)))
        if 0.05 < v.length <= 1.0:
            out.append(v.normalized())
    return out


def craters(rng, n, rmin, rmax, depth):
    """Craters with a power-law of sizes (many small, few large): (direction, angular radius, depth)."""
    out = []
    for d in rand_dirs(rng, n):
        u = rng.random()
        r = rmin * (rmax / rmin) ** (u ** 2.2)          # most near rmin
        out.append((d, r, depth * (0.6 + 0.6 * rng.random()) * (r / rmax) ** 0.4))
    return out


def crater_term(n, cs):
    """Bowl inside, raised rim just outside, as a fraction of the radius."""
    t = 0.0
    for c, rad, dep in cs:
        d = (n - c).length / rad
        if d < 1.0:
            t -= dep * (1.0 - d * d)
        elif d < 1.35:
            x = (d - 1.0) / 0.35
            t += 0.18 * dep * (1.0 - x) * (1.0 - x)
    return t


def boulders(rng, n, size):
    """Boulders as small sharp bumps: (direction, angular radius, height)."""
    return [(d, size * (0.4 + rng.random() ** 3 * 1.6), size * (0.25 + 0.5 * rng.random())) for d in rand_dirs(rng, n)]


def boulder_term(n, bs):
    t = 0.0
    for c, rad, h in bs:
        d = (n - c).length / rad
        if d < 1.0:
            t += h * math.sqrt(1.0 - d * d)
    return t


def fine_detail(rng, kind):
    """Boulders and craters at three scales below the shape's own features (OSIRIS-REx and Hayabusa2 close-ups: boulders from
    metres to tens of metres on a rubble pile, craters of every size on a monolith). (craters, boulders) on the unit sphere."""
    rubble = kind in ('spinning-top', 'contact-binary')
    cs = (craters(rng, 60 if rubble else 140, 0.04, 0.09, 0.05)
          + craters(rng, 160 if rubble else 420, 0.014, 0.035, 0.035))
    bs = (boulders(rng, 1400 if rubble else 260, 0.012) + boulders(rng, 160 if rubble else 30, 0.03))
    return cs, bs


def body(name, radius_fn, axes, tris, out, rng, subdiv=8):
    """The shape at full resolution (subdivision 8: 327 680 triangles) with its fine detail, written as an OBJ for
    scripts/gen_smallbody_shapes.py to simplify and bake (the relief rides in a normal map)."""
    from mathutils import kdtree
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=subdiv, radius=0.5)
    o = bpy.context.active_object
    o.name = 'regolith-' + name
    bm = bmesh.new()
    bm.from_mesh(o.data)
    dirs = [v.co.normalized() for v in bm.verts]
    rad = [radius_fn(n) for n in dirs]
    tree = kdtree.KDTree(len(dirs))
    for i, n in enumerate(dirs):
        tree.insert(n, i)
    tree.balance()
    cs, bs = fine_detail(rng, name)
    for c, r, dep in cs:   # bowls with raised rims, only where they are
        for (_, i, d) in tree.find_range(c, r * 1.35):
            x = d / r
            rad[i] += -dep * (1.0 - x * x) if x < 1.0 else 0.18 * dep * (1.0 - (x - 1.0) / 0.35) ** 2
    for c, r, h in bs:     # boulders: sharp-sided bumps
        for (_, i, d) in tree.find_range(c, r):
            rad[i] += h * math.sqrt(max(0.0, 1.0 - (d / r) ** 2))
    for v, n, r in zip(bm.verts, dirs, rad):
        r *= 0.5
        v.co = Vector((n.x * r * axes[0] * 2, n.y * r * axes[1] * 2, n.z * r * axes[2] * 2))
    bm.to_mesh(o.data)
    bm.free()
    sb.normalise(o, 1.0)
    sb.assign(o, 'regolith')
    path = os.path.join(out, 'smallbody-%s-hi.obj' % name)
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.ops.wm.obj_export(filepath=path, export_selected_objects=True, export_materials=False, export_uv=False,
                          export_normals=False, forward_axis='NEGATIVE_Z', up_axis='Y')
    return o, path


def fractal(n, ox, rough, f1=1.6, f2=6.0):
    return rough * noise.fractal(n * f1 + ox, 1.0, 2.0, 4) * 2.0 + 0.35 * rough * noise.fractal(n * f2 + ox, 1.0, 2.0, 3)


SHAPES = []


def shape(name, seed):
    def wrap(fn):
        SHAPES.append((name, seed, fn))
        return fn
    return wrap


@shape('spinning-top', 3)
def spinning_top(rng, ox):
    bs = boulders(rng, 160, 0.06)
    cs = craters(rng, 10, 0.08, 0.3, 0.06)

    def f(n):
        lat = math.asin(max(-1.0, min(1.0, n.z)))
        top = 1.0 - 0.22 * abs(math.sin(lat)) ** 1.4          # two cones joined at the equator
        ridge = 0.07 * math.exp(-(lat / 0.18) ** 2)            # the equatorial ridge
        return top + ridge + fractal(n, ox, 0.03) + crater_term(n, cs) + boulder_term(n, bs)
    return f, (1.0, 0.97, 0.9)


@shape('contact-binary', 7)
def contact_binary(rng, ox):
    bs = boulders(rng, 90, 0.05)
    cs = craters(rng, 6, 0.08, 0.22, 0.05)

    def f(n):
        neck = 1.0 - 0.42 * math.exp(-((n.x + 0.12) / 0.22) ** 2)   # the neck nearer the smaller lobe
        lobe = 1.0 - 0.12 * max(0.0, -n.x)                         # one lobe smaller
        return neck * lobe + fractal(n, ox, 0.05) + crater_term(n, cs) + boulder_term(n, bs)
    return f, (1.0, 0.55, 0.40)


@shape('elongated', 11)
def elongated(rng, ox):
    cs = craters(rng, 30, 0.05, 0.25, 0.07)
    saddle = (Vector((0.15, 0.0, 1.0)).normalized(), 0.55, 0.22)    # the great saddle on the concave side

    def f(n):
        groove = 0.012 * math.sin(38.0 * (n.x * 0.8 + n.y * 0.6))    # long grooves across the body
        bend = -0.08 * (1.0 - n.x * n.x) * n.z                       # a banana: concave on +z
        return 1.0 + bend + groove + fractal(n, ox, 0.05) + crater_term(n, cs + [saddle])
    return f, (1.0, 0.34, 0.32)


@shape('cratered', 17)
def cratered(rng, ox):
    cs = craters(rng, 70, 0.04, 0.42, 0.12)

    def f(n):
        return 1.0 + fractal(n, ox, 0.08) + crater_term(n, cs)
    return f, (1.0, 0.62, 0.50)


@shape('diamond', 23)
def diamond(rng, ox):
    cs = craters(rng, 14, 0.05, 0.2, 0.06)
    big = (Vector((0.0, 0.0, 1.0)), 0.45, 0.22)                       # the big polar crater

    def f(n):
        lat = math.asin(max(-1.0, min(1.0, n.z)))
        facet = 1.0 - 0.28 * abs(math.sin(lat)) ** 1.1
        lon = math.atan2(n.y, n.x)
        facet *= 1.0 - 0.05 * abs(math.cos(3 * lon))                  # a few flat facets round the girth
        return facet + fractal(n, ox, 0.035) + crater_term(n, cs + [big])
    return f, (1.0, 0.84, 0.65)


@shape('wedge', 29)
def wedge(rng, ox):
    cs = craters(rng, 40, 0.05, 0.35, 0.09)
    plane = Vector((0.35, -0.2, 0.92)).normalized()

    def f(n):
        r = 1.0 + fractal(n, ox, 0.06) + crater_term(n, cs)
        # one great flat face: the radius is cut where the direction crosses the plane at 0.55 of the radius
        d = n.dot(plane)
        if d > 0.0:
            r = min(r, 0.62 / d)
        return r
    return f, (1.0, 0.83, 0.62)


def main():
    a = sb.argv_after_dashes()
    out = a[0]
    os.makedirs(out, exist_ok=True)
    for name, seed, fn in SHAPES:
        sb.reset()
        rng = random.Random(seed)
        noise.seed_set(seed)
        f, axes = fn(rng, Vector((seed * 3.7, seed * 1.3, seed * 2.9)))
        o, path = body(name, f, axes, 0, out, rng)
        print('BODY', name, sb.tri_count(o), 'tris', os.path.getsize(path), 'bytes', path)


main()
