"""report.py -- what is in a GLB, from Blender's side: mesh objects, triangles, world-space bounds (metres). Read-only.

    tools/blender/run.sh tools/blender/report.py in.glb [min_extent_to_flag]
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from mathutils import Vector
import sr_blender as sr

a = sr.argv_after_dashes()
sr.reset()
objs = sr.import_model(a[0])
tot = 0
for o in objs:
    cs = [o.matrix_world @ Vector(c) for c in o.bound_box]
    mn = [min(c[i] for c in cs) for i in range(3)]
    mx = [max(c[i] for c in cs) for i in range(3)]
    t = sr.tri_count(o); tot += t
    print('OBJ %-24s tris %6d  x %7.1f %7.1f  y(blender, depth) %7.1f %7.1f  z(up) %7.1f %7.1f' % (o.name[:24], t, mn[0], mx[0], mn[1], mx[1], mn[2], mx[2]))
print('TOTAL', len(objs), 'objects', tot, 'triangles')
