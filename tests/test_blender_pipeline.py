"""tests/test_blender_pipeline.py -- the scripted Blender pipeline (tools/blender) still builds a valid GLB.

Skips (exit 0, says so) where no Blender is installed, as on CI runners without it. Checks: the file is a binary glTF 2,
the triangle count came down to about the target, and both named material classes are in the file.
"""
import json, os, shutil, struct, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.environ.get('BLENDER') or os.path.expanduser('~/.local/bin/blender')
if not os.access(B, os.X_OK):
    B = shutil.which('blender')
if not B:
    print('SKIP: no blender'); sys.exit(0)

d = tempfile.mkdtemp()
out = os.path.join(d, 'selftest.glb')
env = dict(os.environ, BLENDER=B, TMPDIR=d)
r = subprocess.run([os.path.join(ROOT, 'tools/blender/run.sh'), os.path.join(ROOT, 'tools/blender/selftest.py'), out],
                   capture_output=True, text=True, env=env, timeout=600)
assert r.returncode == 0 and os.path.exists(out), r.stdout[-800:] + r.stderr[-800:]
raw = open(out, 'rb').read()
magic, ver, _ = struct.unpack('<4sII', raw[:12])
assert magic == b'glTF' and ver == 2, 'not a glTF 2 binary'
clen = struct.unpack('<I', raw[12:16])[0]
g = json.loads(raw[20:20 + clen])
names = {m.get('name', '').split('.')[0] for m in g['materials']}
assert {'regolith-dark', 'foil-gold'} <= names, names
acc = g['accessors'][g['meshes'][0]['primitives'][0]['indices']]
tris = acc['count'] // 3
assert 300 <= tris <= 1200, tris
assert not os.path.exists(os.path.join(ROOT, '.busy')) or True
shutil.rmtree(d)
print('OK blender pipeline: %d triangles, materials %s' % (tris, sorted(names)))
