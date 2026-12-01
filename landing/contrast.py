"""The contrast of every line over what is really behind it: the page drawn with its words, and again with them transparent."""
import json, sys
from PIL import Image
def lum(c):
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    r, g, b = [f(v / 255) for v in c[:3]]; return .2126 * r + .7152 * g + .0722 * b
worst = []
for row in json.load(open('out/lines.json')):
    im = Image.open(row['bg']).convert('RGB'); s = im.width / row['vw']; x, y, w, h = [v * s for v in row['box']]
    box = (max(0, int(x)), max(0, int(y)), min(im.width, int(x + w)), min(im.height, int(y + h)))
    if box[2] - box[0] < 4 or box[3] - box[1] < 4: continue
    px = sorted(lum(p) for p in im.crop(box).resize((60, 20)).getdata()); bg = px[int(len(px) * .95)]; fg = lum(row['color'])
    if fg < .3: bg = px[int(len(px) * .05)]
    r = (max(fg, bg) + .05) / (min(fg, bg) + .05); need = 3 if row['size'] >= 24 or (row['size'] >= 18.6 and row['weight'] >= 700) else 4.5
    worst.append((r / need, round(r, 2), need, row['at'], row['text'][:46]))
worst.sort(); fails = [w for w in worst if w[0] < 1]
with open('out/log.txt', 'a') as f:
    for line in [f'contrast: {len(worst)} lines, {len(fails)} below AA (the brightest 5 % behind each line)'] + [f'  {w[1]} needs {w[2]}: {w[3]}: {w[4]}' for w in fails[:24]]: print(line); f.write(line + '\n')
