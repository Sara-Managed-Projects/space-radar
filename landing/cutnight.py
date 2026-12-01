"""The night's film: clean frames, the figures faded in and out, a fine grain against banding."""
import os, random
from PIL import Image, ImageChops
random.seed(7); os.makedirs('r/nf', exist_ok=True); os.makedirs('r/night', exist_ok=True)
def grain(im, a):
    n = Image.effect_noise(im.size, a).point(lambda v: max(0, min(255, v))); n = Image.merge('RGB', (n, n, n)); return ImageChops.add(im, n, 1, -128)
for i in range(72):
    f = f'r/f/night-{i:02d}.webp'; a = Image.open(f).convert('RGB'); g = f'r/f/art-{i:02d}.webp'
    k = 0 if i < 15 else min(1, (i - 15) / 9) if i < 46 else max(0, (56 - i) / 10)
    if k and os.path.exists(g): a = Image.blend(a, Image.open(g).convert('RGB').resize(a.size), k * .85)
    a = grain(a, 5); a.save(f'r/nf/n{i:02d}.webp', quality=92)
    if i in (1, 14, 30, 68): a.save(f'r/night/n{i:02d}.webp', quality=94)
import json
json.dump({'dusk': [0, .12], 'stars': [.15, .29], 'figures': [.32, .48], 'turned': [.51, .66], 'street': [.69, .82], 'dawn': [.87, 1.01]}, open('r/nf/beats.json', 'w'))
print(len(os.listdir('r/nf')))
