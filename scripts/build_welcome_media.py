"""The pictures of site/welcome (internal #663): `python3 scripts/build_welcome_media.py <folder of renders>` writes AVIF, WebP and the film's frames."""
import glob, os, sys
from _cli import usage_if_asked
usage_if_asked(__doc__)
from PIL import Image  # noqa: E402
if len(sys.argv) < 2: sys.exit('usage: build_welcome_media.py <folder of renders> [name=glob=count ...]')
SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(__file__), '..', 'site', 'welcome', 'media')
# name -> the render it is made from
PICS = {'hero': 'heroes/s0/earth-crescent', 'mars': 'heroes/s2/mars-near', 'moon': 'heroes/s2/moon-near', 'hubble': 'heroes/s3/hubble', 'iss': 'heroes/s3/iss-b', 'tiangong': 'heroes/s3/tiangong', 'helix': 'stills-b/s2/into-the-helix--shape', 'swarm': 'heroes/s0/earth-half', 'voyager': 'stills/s2/outer-solar-system--voyager-1', 'saturn': 'heroes/s1/saturn-back', 'saturnb': 'heroes/s1/saturn-near', 'jupiter': 'heroes/s1/jupiter-near', 'orion': 'heroes/s4/orion', 'm31': 'heroes/s4/m31', 'galaxy': 'heroes/s4/milky-way', 'm87': 'heroes/s4/m87', 'carina': 'heroes/s4/carina', 'eagle': 'heroes/s4/eagle', 'apollo': 'stills-b/s3/walk-the-landing-sites--apollo-17', 'jezero': 'stills-b/s3/walk-the-landing-sites--jezero', 'gale': 'stills-b/s3/walk-the-landing-sites--gale', 'a11': 'stills-b/s3/walk-the-landing-sites--apollo-11', 'lights': 'stills-b/s0/a-dark-sky--above', 'andromeda': 'stills-b/s1/through-a-telescope--andromeda', 'bubble': 'stills-b/s1/through-a-telescope--webb', 'street': 'night/night-08', 'dusk': 'night/night-02', 'dawn': 'night/night-69', 'figures': 'night/art-32', 'flight0': 'flight/first', 'lab': 'shots/lab'}
def save(im, name, w):
    if im.width < w: return None
    r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    for ext, q in (('avif', 58), ('webp', 80)):
        p = os.path.join(OUT, f'{name}-{w}.{ext}')
        r.save(p, quality=q, **({'speed': 5} if ext == 'avif' else {'method': 5}))
    return w
def main():
    os.makedirs(OUT, exist_ok=True); made = {}
    for name, src in PICS.items():
        p = os.path.join(SRC, src + '.webp')
        if not os.path.exists(p): print('missing', name); continue
        im = Image.open(p).convert('RGB'); ws = [w for w in (900, 1920, 2880) if save(im, name, w)]
        made[name] = ws
    print(made)
    for kind in sys.argv[2:]:
        d, pat, keep = kind.split('=')[0], kind.split('=')[1], int(kind.split('=')[2]); fs = sorted(glob.glob(os.path.join(SRC, pat))); n = min(keep, len(fs)); os.makedirs(os.path.join(OUT, d), exist_ok=True)
        for i in range(n):
            im = Image.open(fs[round(i * (len(fs) - 1) / max(1, n - 1))]).convert('RGB')
            for pre, w, q in (('l', 1600, 62), ('s', 860, 56)): im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(os.path.join(OUT, d, f'{pre}{i:03d}.webp'), quality=q, method=4)
        b = os.path.join(os.path.dirname(fs[0]), 'beats.json')
        if os.path.exists(b): open(os.path.join(OUT, d, 'beats.json'), 'w').write(open(b).read())
        print(d, n, 'frames')
if __name__ == '__main__': main()
