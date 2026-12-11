# variant.py IN OUT NAME: the map's index.html as variant NAME (a: as is; b: one font preload; c: module preloads first; d: b and c)
import re, sys
src, out, name = sys.argv[1:4]
h = open(src, encoding='utf-8').read()
lines = h.split('\n')
if name in ('b', 'd'):
    lines = [l for l in lines if not re.search(r'rel="preload" href="fonts/(inter-600|barlow-semi-condensed-600|jetbrains-mono-400)-latin\.woff2"', l)]
if name in ('c', 'd'):
    mp = [l for l in lines if 'rel="modulepreload"' in l]
    rest = [l for l in lines if 'rel="modulepreload"' not in l]
    at = next(i for i, l in enumerate(rest) if 'rel="stylesheet"' in l)
    lines = rest[:at] + mp + rest[at:]
open(out, 'w', encoding='utf-8').write('\n'.join(lines))
print(name, 'font preloads', sum('as="font"' in l for l in lines), 'first modulepreload line', next(i for i, l in enumerate(lines) if 'modulepreload' in l), 'first stylesheet line', next(i for i, l in enumerate(lines) if 'rel="stylesheet"' in l))
