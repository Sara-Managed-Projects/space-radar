"""Write site/welcome/<page>/index.html from templates/welcome/<page>.html, from the shared parts and the pictures there are (internal #663)."""
import os, re, sys
W = os.path.join(os.path.dirname(__file__), '..', 'site', 'welcome'); M = os.path.join(W, 'media'); T = os.path.join(os.path.dirname(__file__), '..', 'templates', 'welcome')
def pic(name, alt, eager=False, sizes='100vw', pos=''):
    ws = [w for w in (900, 1920, 2880) if os.path.exists(f'{M}/{name}-{w}.avif')]
    if not ws: print('MISSING', name); return ''
    s = lambda e: ', '.join(f'../media/{name}-{w}.{e} {w}w' for w in ws)
    st = f' style="object-position:{pos}"' if pos else ''
    return f'<source type="image/avif" srcset="{s("avif")}" sizes="{sizes}"><img class="full" src="../media/{name}-{ws[min(1, len(ws) - 1)]}.webp" srcset="{s("webp")}" sizes="{sizes}" alt="{alt}" width="1920" height="1080"{st} {"fetchpriority=high" if eager else "loading=lazy"} decoding="async">'
P = {'sky': {'hero': pic('hero', 'The Earth with the Sun behind it, and satellites round it', True, pos='68% 50%'), 'first': pic('flight0', ''), 'tonight': pic('street', 'The evening sky over a city horizon', pos='50% 70%'), 'walk': pic('apollo', 'The ground at Taurus-Littrow, with the Apollo 17 lander'), 'craft': pic('hubble', 'The Hubble Space Telescope over the Earth, as the map draws it'), 'lab': pic('lab', 'A simulator in the Lab: stealing speed from Jupiter', sizes='58vw'), 'ask': pic('andromeda', 'The Andromeda galaxy, as the map draws it'), 'wall': pic('saturn', 'Saturn and its rings with the Sun behind'), 'last': pic('iss', 'The space station against the Milky Way')},
     'night': {'dusk': pic('dusk', 'The last light over Madrid', True), 'figures': pic('figures', 'The constellation figures of the night sky'), 'orbit': pic('swarm', 'The Earth and the satellites round it'), 'neb1': pic('helix', 'The Helix Nebula in three dimensions', sizes='58vw'), 'neb2': pic('orion', 'The Orion Nebula', sizes='42vw'), 'walk': pic('jezero', 'The ground in Jezero crater on Mars'), 'craft': pic('tiangong', 'The Tiangong space station over the Earth'), 'dawn': pic('dawn', 'The first light of morning over Madrid')}}
TRIPS = [('voyager', 'outer-solar-system', 'Out past Jupiter'), ('mars', 'mars-where-we-have-driven', 'Mars, where we have driven'), ('m87', 'black-holes', 'Black holes'), ('helix', 'into-the-helix', 'Into the Helix'), ('moon', 'back-to-the-moon', 'Back to the Moon'), ('jupiter', 'planets-tonight', 'The planets tonight')]
part = lambda n: open(f'{T}/{n}.part.html', encoding='utf-8').read().strip()
for page, slots in P.items():
    s = open(f'{T}/{page}.html', encoding='utf-8').read()
    for k, v in slots.items(): s = s.replace(f'<!--{k}-->', v)
    s = s.replace('<!--trips-->', ''.join(f'<li><a href="/t/{t}.html"><picture>{pic(n, "", sizes="36vw")}</picture><b>{label}</b></a></li>' for n, t, label in TRIPS)).replace('<!--plans-->', part('plans')).replace('<!--foot-->', part('foot'))
    d = 'flight' if page == 'sky' else 'night'; n = len([f for f in os.listdir(f'{M}/{d}') if f.startswith('l')]) if os.path.isdir(f'{M}/{d}') else 0
    s = s.replace('data-frames="0"', f'data-frames="{n}"'); open(f'{W}/{page}/index.html', 'w', encoding='utf-8').write(s); print(page, len(s), 'frames', n, 'left', re.findall(r'<!--\w+-->', s))
