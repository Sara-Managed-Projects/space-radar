"""Write site/welcome/<page>/index.html from templates/welcome/<page>.html, from the shared parts and the pictures there are (internal #663)."""
import json, os, re
W = os.path.join(os.path.dirname(__file__), '..', 'site', 'welcome'); M = os.environ.get('WELCOME_MEDIA', os.path.join(W, 'media')); LISTED = os.path.join(W, 'media.json'); BASE = '/welcome-media/' + (json.load(open(LISTED))['key'] if os.path.exists(LISTED) else 'draft'); T = os.path.join(os.path.dirname(__file__), '..', 'templates', 'welcome')
def pic(name, alt, eager=False, sizes='100vw', pos=''):
    ws = [w for w in (900, 1920, 2560) if os.path.exists(f'{M}/{name}-{w}.avif')]
    if not ws: print('MISSING', name); return ''
    s = lambda e: ', '.join(f'{BASE}/{name}-{w}.{e} {w}w' for w in ws)
    st = f' style="object-position:{pos}"' if pos else ''
    return f'<source type="image/avif" srcset="{s("avif")}" sizes="{sizes}"><img class="full" src="{BASE}/{name}-{ws[min(1, len(ws) - 1)]}.webp" srcset="{s("webp")}" sizes="{sizes}" alt="{alt}" width="1920" height="1080"{st} {"fetchpriority=high" if eager else "loading=lazy"} decoding="async">'
P = {'sky': {'hero': pic('hero', 'The Earth with the Sun behind it, and satellites round it', True, pos='74% 50%'), 'first': pic('flight0', ''), 'tonight': pic('street', 'The evening sky over a city horizon', pos='50% 70%'), 'walk': pic('apollo', 'The ground at Taurus-Littrow, with the Apollo 17 lander'), 'craft': pic('hubble', 'The Hubble Space Telescope over the Earth, as the map draws it', pos='62% 50%'), 'lab': pic('lab', 'A simulator in the Lab: stealing speed from Jupiter', sizes='58vw'), 'ask': pic('andromeda', 'The Andromeda galaxy, as the map draws it', pos='22% 30%'), 'wall': pic('saturn', 'Saturn and its rings with the Sun behind'), 'last': pic('iss', 'The space station against the Milky Way')},
     'night': {'dusk': pic('dusk', 'The last light over Teruel', True), 'figures': pic('figures', 'The constellation figures of the night sky'), 'orbit': pic('earth', 'The Earth, half in daylight'), 'neb1': pic('helix', 'The Helix Nebula in three dimensions', sizes='58vw'), 'neb2': pic('andromeda', 'The Andromeda galaxy, as the map draws it', sizes='42vw'), 'walk': pic('rover', 'A rover on Mars, on ground drawn from elevation and pictures taken there'), 'craft': pic('station', 'The Tiangong space station over the Earth'), 'plansky': pic('plansky', ''), 'appblue': pic('blue', ''), 'lastdusk': pic('dusk', 'The last light over Teruel'), **{f'row-{n}': pic(n, '', sizes='100vw') for n in ('helix', 'lab', 'andromeda', 'saturn', 'mars')}, 'dawn': pic('dawn', 'The first light of morning over Teruel')}}
NONE = ''
POS = {'voyager': '56% 40%', 'mars': '82% 50%', 'moon': '78% 50%', 'jupiter': '74% 50%'}
TRIPS = [('voyager', 'outer-solar-system', 'Out past Jupiter'), ('mars', 'mars-where-we-have-driven', 'Mars, where we have driven'), ('m87', 'black-holes', 'Black holes'), ('helix', 'into-the-helix', 'Into the Helix'), ('moon', 'back-to-the-moon', 'Back to the Moon'), ('jupiter', 'planets-tonight', 'The planets tonight')]
MORE = {'night': '<li>The constellation figures: Johan Meuris, for Stellarium, <a href="https://artlibre.org/licence/lal/en/">Free Art License 1.3</a>; the pictures here that show them are free under the same licence</li>'}
part = lambda n: open(f'{T}/{n}.part.html', encoding='utf-8').read().strip()
for page, slots in P.items():
    if not os.path.exists(f'{T}/{page}.html'): continue
    os.makedirs(f'{W}/{page}', exist_ok=True)
    s = open(f'{T}/{page}.html', encoding='utf-8').read()
    s = s.replace('<!--trips-->', ''.join(f'<li><a href="/t/{t}.html"><picture>{pic(n, "", sizes="36vw", pos=POS.get(n) or NONE)}</picture><b>{label}</b></a></li>' for n, t, label in TRIPS)).replace('<!--plans-->', part('plans')).replace('<!--foot-->', part('foot')).replace('<!--credits-->', part('credits')).replace('<!--morecredits-->', MORE.get(page, ''))
    for k, v in slots.items(): s = s.replace(f'<!--{k}-->', v)
    bf = f"{M}/{'flight' if page == 'sky' else 'night'}/beats.json"
    if os.path.exists(bf):
        film = os.path.dirname(bf); count = len([f for f in os.listdir(film) if f.startswith('l')])
        for k, (a, b) in json.load(open(bf)).items():
            lead = int((re.search(r'data-lead="(\d+)"', s) or [0, 0])[1]); still = round(lead + (a + min(1, b)) / 2 * max(0, count - 1 - lead))
            s = re.sub(rf'(data-from=")[^"]*(" data-to=")[^"]*" data-beat="{k}">', lambda m: f'{m[1]}{a}{m[2]}{b}"><img class="still" src="{BASE}/{os.path.basename(film)}/l{still:03d}.webp" alt="" loading="lazy" width="1600" height="900">', s)
    d = 'flight' if page == 'sky' else 'night'; n = len([f for f in os.listdir(f'{M}/{d}') if f.startswith('l')]) if os.path.isdir(f'{M}/{d}') else 0
    s = s.replace('../media/', BASE + '/')
    s = s.replace('data-frames="0"', f'data-frames="{n}"'); open(f'{W}/{page}/index.html', 'w', encoding='utf-8').write(s); print(page, len(s), 'frames', n, 'left', re.findall(r'<!--[\w-]+-->', s))
# a picture no page names does not ship
used = set(re.findall(r'/welcome-media/\w+/([\w-]+\.(?:avif|webp))', ' '.join(open(f'{W}/{p}/index.html', encoding='utf-8').read() for p in P if os.path.exists(f'{W}/{p}/index.html'))))
for f in sorted(os.listdir(M)) if os.path.isdir(M) else []:
    if os.path.isfile(f'{M}/{f}') and f not in used: os.remove(f'{M}/{f}')
print('pictures', len(used))
