"""The night's film: clean frames, the figures faded in and out, the dawn in the east crossfaded in, a fine grain against banding."""
import os, random, json
from PIL import Image, ImageChops
random.seed(7); os.makedirs('r/nf', exist_ok=True); os.makedirs('r/night', exist_ok=True)
def grain(im, a):
    n = Image.effect_noise(im.size, a); return ImageChops.add(im, Image.merge('RGB', (n, n, n)), 1, -128)
for i in range(72):
    a = Image.open(f'r/f/night-{i:02d}.webp').convert('RGB'); g, e = f'r/f/art-{i:02d}.webp', f'r/f/east-{i:02d}.webp'
    k = 0 if i < 15 else min(1, (i - 15) / 9) if i < 46 else max(0, (56 - i) / 10)
    if k and os.path.exists(g): a = Image.blend(a, Image.open(g).convert('RGB').resize(a.size), k * .85)
    k = max(0, min(1, (i - 57) / 5))
    if k and os.path.exists(e): a = Image.blend(a, Image.open(e).convert('RGB').resize(a.size), k)
    a = grain(a, 5); a.save(f'r/nf/n{i:02d}.webp', quality=94)
    if i in (1, 14, 30, 68): a.save(f'r/night/n{i:02d}.webp', quality=95)
json.dump({'dusk': [0, .10], 'stars': [.13, .28], 'figures': [.31, .47], 'turned': [.5, .65], 'street': [.68, .8], 'dawn': [.86, 1.01]}, open('r/nf/beats.json', 'w')); print(len(os.listdir('r/nf')), [f for f in os.listdir('r/f') if f.startswith('east')].__len__(), 'east')
from PIL import ImageStat
q = {i: Image.open(f'r/nf/n{i:02d}.webp').convert('L').resize((320, 180)) for i in range(72)}; D = lambda a, b: ImageStat.Stat(ImageChops.difference(q[a], q[b])).mean[0]
open('out/log.txt', 'a').write('flicker frames: ' + str([i for i in range(70) if D(i, i + 1) > 1.15 * D(i, i + 2) and D(i, i + 1) > 1.2]) + '
')
