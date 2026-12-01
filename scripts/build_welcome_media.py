"""The pictures of site/welcome (internal #663): `python3 scripts/build_welcome_media.py <folder of renders>` writes AVIF, WebP and the film's frames."""
import glob, os, sys
from _cli import usage_if_asked
usage_if_asked(__doc__)
from PIL import Image  # noqa: E402
if len(sys.argv) < 2: sys.exit('usage: build_welcome_media.py <folder of renders> [name=glob=count ...]')
SRC, OUT = sys.argv[1], os.environ.get('WELCOME_MEDIA') or os.path.join(os.path.dirname(__file__), '..', 'site', 'welcome', 'media')
# name -> the render it is made from
PICS = {'dusk': 'night/n01', 'plansky': 'night/n30', 'blue': 'night/n14', 'dawn': 'night/n68', 'figures': 'art/art-16', 'earth': 'clean/earth-lit', 'saturn': 'clean/saturn-clean', 'station': 'day/tiangong-day', 'rover': 'day/gale-c2880', 'helix': 'stills-b/into-the-helix--shape', 'andromeda': 'stills-b/through-a-telescope--andromeda', 'mars': 'heroes/mars-near', 'lab': 'shots/lab'}
def save(im, name, w):
    if im.width < w: return None
    r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    for ext, q in (('avif', 62), ('webp', 80)):
        p = os.path.join(OUT, f'{name}-{w}.{ext}')
        r.save(p, quality=q, **({'speed': 5} if ext == 'avif' else {'method': 5}))
    return w
def main():
    os.makedirs(OUT, exist_ok=True); made = {}
    for name, src in PICS.items():
        p = os.path.join(SRC, src + '.webp')
        if not os.path.exists(p): print('missing', name); continue
        im = Image.open(p).convert('RGB'); ws = [w for w in (900, 1920, 2560) if save(im, name, w)]
        made[name] = ws
    print(made)
    for kind in sys.argv[2:]:
        d, pat, keep = kind.split('=')[0], kind.split('=')[1], int(kind.split('=')[2]); fs = sorted(glob.glob(os.path.join(SRC, pat))); n = min(keep, len(fs)); os.makedirs(os.path.join(OUT, d), exist_ok=True)
        for i in range(n):
            im = Image.open(fs[round(i * (len(fs) - 1) / max(1, n - 1))]).convert('RGB')
            for pre, w, q in (('l', 1920 if i < 6 else 2560, 56 if i < 6 else 70), ('s', 1080, 72)):  # the opening's six frames are light im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(os.path.join(OUT, d, f'{pre}{i:03d}.webp'), quality=q, method=4)
        b = os.path.join(os.path.dirname(fs[0]), 'beats.json')
        if os.path.exists(b): open(os.path.join(OUT, d, 'beats.json'), 'w').write(open(b).read())
        print(d, n, 'frames')
if __name__ == '__main__': main()
