"""sr_blender.py -- the scripted Blender half of the model pipeline (run INSIDE Blender, never imported by the site).

    blender --background --factory-startup --python tools/blender/<job>.py -- <args>

Blender does geometry, materials and bakes; it exports an UNCOMPRESSED .glb (its exporter has Draco but no meshopt).
tools/stage-builder/write-glb.mjs (gltf-transform) then applies meshopt and quantisation, as for every other model.

Conventions (the site's): metres, glTF axes (+Y up, -Z forward), Z-up Blender scenes are converted on export (export_yup).
Material classes are the names scene/pbr.js reads: body, foil, solar-panel (see MATERIALS).
"""
import math
import os
import sys

import bpy
import bmesh

MATERIALS = {
    # name: (base colour sRGB-ish linear tuple, metallic, roughness)
    'body': ((0.62, 0.62, 0.60), 0.0, 0.55),
    'white-paint': ((0.80, 0.80, 0.78), 0.0, 0.45),
    'foil-gold': ((0.72, 0.50, 0.12), 1.0, 0.38),
    'foil-silver': ((0.78, 0.78, 0.80), 1.0, 0.35),
    'foil-black': ((0.03, 0.03, 0.035), 0.6, 0.5),
    'solar-panel': ((0.02, 0.05, 0.16), 0.2, 0.5),
    'radiator': ((0.85, 0.86, 0.88), 0.7, 0.3),
    'copper-pcb': ((0.52, 0.20, 0.10), 0.35, 0.45),  # phased-array tiles
    'solar-cell': ((0.035, 0.07, 0.24), 0.25, 0.4),
    'regolith-dark': ((0.045, 0.043, 0.04), 0.0, 0.92),  # comet nuclei: albedo about 4 %
}


def argv_after_dashes():
    return sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def material(name):
    """A named principled material from MATERIALS (created once)."""
    m = bpy.data.materials.get(name)
    if m:
        return m
    col, metal, rough = MATERIALS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1.0)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    return m


def import_model(path):
    """Import glb/gltf/obj/fbx/stl/ply and return the new mesh objects."""
    before = set(bpy.data.objects)
    ext = os.path.splitext(path)[1].lower()
    if ext in ('.glb', '.gltf'):
        bpy.ops.import_scene.gltf(filepath=path)
    elif ext == '.obj':
        bpy.ops.wm.obj_import(filepath=path)
    elif ext == '.fbx':
        bpy.ops.import_scene.fbx(filepath=path)
    elif ext == '.stl':
        bpy.ops.wm.stl_import(filepath=path)
    elif ext == '.ply':
        bpy.ops.wm.ply_import(filepath=path)
    else:
        raise ValueError('unsupported model format: ' + ext)
    return [o for o in bpy.data.objects if o not in before and o.type == 'MESH']


def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = name
    return o


def weld(obj, dist=1e-5):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=dist)
    bm.to_mesh(obj.data)
    bm.free()


def tri_count(obj):
    obj.data.calc_loop_triangles()
    return len(obj.data.loop_triangles)


def normalise(obj, longest_m):
    """Origin at the bounding-box centre, longest side scaled to `longest_m` metres, transforms applied."""
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS')
    obj.location = (0, 0, 0)
    d = max(obj.dimensions)
    if d > 0:
        obj.scale = (longest_m / d,) * 3
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)


def shade(obj, angle_deg=35.0):
    """Weighted normals + sharp edges by angle: hard edges survive decimation."""
    me = obj.data
    for p in me.polygons:
        p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(angle_deg))
    obj.modifiers.new('wn', 'WEIGHTED_NORMAL').keep_sharp = True
    _apply(obj, 'wn')


def _apply(obj, mod):
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod)


def decimate(obj, target_tris):
    """Collapse-decimate to about `target_tris` triangles, keeping UVs and sharp edges. Returns the final count."""
    n = tri_count(obj)
    if n <= target_tris:
        return n
    m = obj.modifiers.new('dec', 'DECIMATE')
    m.ratio = max(0.001, target_tris / n)
    m.use_collapse_triangulate = True
    _apply(obj, 'dec')
    return tri_count(obj)


def lods(obj, targets):
    """Duplicate `obj` once per target triangle count: [(name, object)], largest first."""
    out = []
    for i, t in enumerate(sorted(targets, reverse=True)):
        c = obj.copy()
        c.data = obj.data.copy()
        c.name = '%s_lod%d' % (obj.name, i)
        bpy.context.collection.objects.link(c)
        decimate(c, t)
        out.append((c.name, c))
    return out


def assign(obj, material_name):
    obj.data.materials.clear()
    obj.data.materials.append(material(material_name))


def bake_ao(obj, size=1024, samples=64):
    """Bake ambient occlusion into an image on `obj`'s active UV map (Cycles, CPU). Heavy: run on a runner for big meshes."""
    scn = bpy.context.scene
    scn.render.engine = 'CYCLES'
    scn.cycles.device = 'CPU'
    scn.cycles.samples = samples
    img = bpy.data.images.new(obj.name + '_ao', size, size)
    m = obj.data.materials[0] if obj.data.materials else material('body')
    m.use_nodes = True
    nt = m.node_tree
    tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image = img
    nt.nodes.active = tex
    if not obj.data.uv_layers:
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project(island_margin=0.01)
        bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.bake(type='AO')
    return img


def export_glb(path, objs=None):
    """Uncompressed .glb of `objs` (default: all), +Y up. Compression is the next step (write-glb.mjs)."""
    bpy.ops.object.select_all(action='DESELECT')
    for o in (objs or [o for o in bpy.data.objects if o.type == 'MESH']):
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True,
                              export_apply=True, export_draco_mesh_compression_enable=False)
    return os.path.getsize(path)
