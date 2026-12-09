"""Blender job for tests/test_blender_pipeline.py: a lumpy sphere with two named materials, decimated, exported."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
import sr_blender as sr

out = sr.argv_after_dashes()[0]
sr.reset()
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=1.0)
a = bpy.context.active_object
bpy.ops.mesh.primitive_cube_add(size=0.5, location=(2, 0, 0))
b = bpy.context.active_object
sr.assign(a, 'regolith-dark')
sr.assign(b, 'foil-gold')
o = sr.join([a, b], 'selftest')
sr.weld(o)
sr.normalise(o, 10.0)
before = sr.tri_count(o)
after = sr.decimate(o, 600)
sr.shade(o)
size = sr.export_glb(out, [o])
print('SELFTEST tris %d -> %d bytes %d' % (before, after, size))
