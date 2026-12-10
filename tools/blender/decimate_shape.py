"""Decimate a measured shape model (OBJ, the body's own axes) to a triangle budget, in Blender.

    tools/blender/run.sh tools/blender/decimate_shape.py IN.obj OUT.obj TRIANGLES

Collapse decimation, no re-meshing, no smoothing: the body's own axes are kept (the import and the
export use the same axis pair, so +z stays the pole and +x the prime meridian). scripts/small-body-glb.py
then packs the result and prints the volume and extent beside the source's.
"""
import sys
import bpy

src, dst, target = sys.argv[sys.argv.index("--") + 1:][:3]
target = int(target)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.obj_import(filepath=src, forward_axis="Y", up_axis="Z")
ob = bpy.context.selected_objects[0]
bpy.context.view_layer.objects.active = ob
n0 = len(ob.data.polygons)
if target < n0:
    m = ob.modifiers.new("d", "DECIMATE")
    m.decimate_type = "COLLAPSE"
    m.ratio = target / n0
    m.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier="d")
bpy.ops.wm.obj_export(filepath=dst, forward_axis="Y", up_axis="Z", export_selected_objects=True,
                      export_normals=False, export_uv=False, export_materials=False)
print(f"decimate_shape: {n0} -> {len(ob.data.polygons)} polygons, {dst}")
