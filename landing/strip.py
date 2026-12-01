import glob, json
from PIL import Image, ImageChops, ImageStat
LEGS = ['earth', 'saturn', 'eskimo', 'm82', 'cartwheel']; POS = {'earth': .82, 'saturn': .5, 'eskimo': .5, 'm82': .5, 'cartwheel': .5}
rows = {}; log = {}
for leg in LEGS:
    n = sorted(glob.glob(f'in/legs-{leg}/{leg}-*.png')); rows[leg] = n; prev = None; d = []; lit = []
    for p in n:
        g = Image.open(p).convert('L').resize((320, 180)); lit.append(round(sum(v > 60 for v in g.getdata()) / 57600, 4))
        if prev: d.append(round(ImageStat.Stat(ImageChops.difference(g, prev)).mean[0], 2))
        prev = g
    c = Image.open(n[0]).convert('RGB').resize((192, 108)); log[leg] = {'frames': len(n), 'diff': d, 'lit': lit, 'corner': c.getpixel((2, 2)), 'last_corner': Image.open(n[-1]).convert('RGB').resize((192, 108)).getpixel((2, 105))}
json.dump(log, open('out/log.json', 'w'), indent=1); print(json.dumps(log))
def strip(name, w, h, crop):
    k = max(len(range(0, len(rows[l]), 6)) + 1 for l in LEGS); S = Image.new('RGB', ((w + 6) * k, (h + 6) * 5), '#333')
    for r, leg in enumerate(LEGS):
        n = rows[leg]; idx = list(range(0, len(n), 6)); idx += [] if idx[-1] == len(n) - 1 else [len(n) - 1]
        for c, i in enumerate(idx):
            im = Image.open(n[i]).convert('RGB')
            if crop: W = int(im.height * 390 / 844); x = int((im.width - W) * POS[leg]); im = im.crop((x, 0, x + W, im.height))
            S.paste(im.resize((w, h), Image.LANCZOS), (c * (w + 6), r * (h + 6)))
    S.save(f'out/{name}.jpg', quality=88)
strip('strip-1440', 360, 203, False); strip('strip-390', 195, 422, True)
for leg in LEGS: Image.open(rows[leg][len(rows[leg]) // 2]).convert('RGB').save(f'out/mid-{leg}.jpg', quality=90)
