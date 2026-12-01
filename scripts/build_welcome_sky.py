"""The second landing page (internal #663): `python3 scripts/build_welcome_sky.py <frames> <out> [--page-only]` writes its film and stills to <out>, their list to
site/welcome/sky/media.json and the page. <frames> holds <leg>/<leg>-NN.png. Other pictures are One night's, by its key: nothing of that page is written."""
import glob, json, os, re, sys
from _cli import usage_if_asked
usage_if_asked(__doc__)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import welcome_media as wm  # noqa: E402
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); SKY = os.path.join(ROOT, 'site/welcome/sky'); T = os.path.join(ROOT, 'templates/welcome')
LEGS = {'earth': 36, 'saturn': 36, 'eskimo': 36, 'm82': 48, 'cartwheel': 36}
ALT = {'earth': 'The Earth in sunlight, South America in the middle', 'saturn': 'Saturn and its whole ring', 'eskimo': 'The Eskimo Nebula, two shells of gas round a star', 'm82': 'The galaxy M82, edge on, with red gas above and below', 'cartwheel': 'The Cartwheel Galaxy, a ring with spokes'}
TRIPS = [('roof-to-the-edge', 'saturn', 'From your roof to the edge'), ('into-the-helix', 'helix', 'Into the Helix'), ('walk-the-landing-sites', 'rover', 'Walk the landing sites'), ('mars-where-we-have-driven', 'mars', 'Mars, where we have driven'), ('the-constellations', 'figures', 'The figures in the stars')]
CRED = '<li>The Eskimo: NASA, ESA, Andrew Fruchter (STScI) and the ERO team. M82: NASA, ESA and The Hubble Heritage Team (STScI/AURA); its wind also NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), image processing A. Pagan (STScI) (CC BY 4.0). The Cartwheel: NASA, ESA, CSA, STScI. Stars removed, depth modelled by Space Radar</li>'


# THE ONE SWITCH of this page's plans: False while nothing can be bought. True takes the note away.
PLANS_ON_SALE = False
NOT_YET = '<p class="plans__note"><b>Plans are not on sale yet.</b> Want Pro or Ultra? Write to <a href="mailto:support@spaceradar.ai">support@spaceradar.ai</a> and we will help you get set up.</p>'


def plans(html, on_sale=None):
    """The shared plans part with this page's own note in place of the one it carries, or with none when plans are on sale."""
    out, n = re.subn(r'<p class="plans__note">.*?</p>\n?', '' if (PLANS_ON_SALE if on_sale is None else on_sale) else NOT_YET + '\n', html, flags=re.S)
    if n > 1: sys.exit('more than one note in the plans part')
    return out


def film(src, out):
    from PIL import Image
    for leg, n in LEGS.items():
        fs = sorted(glob.glob(f'{src}/{leg}/{leg}-*.png'))
        if len(fs) != n: sys.exit(f'{leg}: {len(fs)} frames, not {n}')
        os.makedirs(f'{out}/{leg}', exist_ok=True)
        for i, f in enumerate(fs):
            im = Image.open(f).convert('RGB')
            for pre, w, q in (('l', 1920, 62), ('s', 1080, 52)): im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(f'{out}/{leg}/{pre}{i:03d}.webp', quality=q, method=5)
        if leg == 'earth':
            im = Image.open(fs[0]).convert('RGB')
            for w in (900, 1920):
                r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); r.save(f'{out}/first-{w}.avif', quality=60, speed=5); r.save(f'{out}/first-{w}.webp', quality=78, method=5)
    files = wm.scan(out); doc = {'files': dict(sorted(files.items())), 'key': wm.key_of(files)}
    json.dump(doc, open(f'{SKY}/media.json', 'w'), indent=1); open(f'{SKY}/media.json', 'a').write('\n')
    total = sum(v['bytes'] for v in files.values()); phone = sum(v['bytes'] for l in LEGS for v in [files[k] for k in sorted(files) if k.startswith(l + '/s')][::2])
    print('files', len(files), 'bytes', total, 'phone', phone, 'key', doc['key'])
    if total > wm.MAX_TOTAL or phone > wm.MAX_PHONE: sys.exit('over the budget')


def page(sats):
    own, night = json.load(open(f'{SKY}/media.json')), json.load(open(os.path.join(ROOT, 'site/welcome/media.json'))); B, N = f"/welcome-media/{own['key']}", f"/welcome-media/{night['key']}"
    part = lambda n: open(f'{T}/{n}.part.html', encoding='utf-8').read().strip()

    def pic(name, alt='', sizes='100vw', base=N, files=night['files'], eager=False, widths=(900, 1920, 2560)):
        ws = [w for w in widths if f'{name}-{w}.avif' in files]
        if not ws: sys.exit(f'no picture {name}')
        s = lambda e: ', '.join(f'{base}/{name}-{w}.{e} {w}w' for w in ws)
        return f'<source type="image/avif" srcset="{s("avif")}" sizes="{sizes}"><img class="full" src="{base}/{name}-{ws[min(1, len(ws) - 1)]}.webp" srcset="{s("webp")}" sizes="{sizes}" alt="{alt}" width="1920" height="1080" {"fetchpriority=high" if eager else "loading=lazy"} decoding="async">'
    s = open(f'{T}/sky.html', encoding='utf-8').read()
    for k, v in {'plans': plans(part('plans')), 'foot': part('foot')}.items(): s = s.replace(f'<!--{k}-->', v)
    slots = {'credits': part('credits'), 'base': B, 'sats': str(sats), 'first': pic('first', ALT['earth'], base=B, files=own['files'], eager=True), 'station': pic('station', 'The Tiangong space station over the Earth'), 'rover': pic('rover', 'A rover on Mars, on ground drawn from elevation and pictures taken there'), 'blue': pic('blue'), 'last': pic('saturn', 'Saturn and its rings'), 'plansky': pic('plansky'), 'ask': f'<img class="full" src="{B}/cartwheel/l006.webp" alt="{ALT["cartwheel"]}" width="1920" height="1080" loading="lazy" decoding="async">',
             'trips': ''.join(f'<li><a href="/t/{t}.html"><picture>{pic(p, sizes="24vw")}</picture><b>{w}</b></a></li>' for t, p, w in TRIPS),
             **{f'still-{l}': f'<img class="still" src="{B}/{l}/l{(0 if l == "earth" else n // 2):03d}.webp" alt="{ALT[l]}" loading="lazy" width="1920" height="1080">' for l, n in LEGS.items()}}
    for k, v in slots.items(): s = s.replace(f'<!--{k}-->', v)
    s = s.replace('<!--morecredits-->', CRED)
    left = re.findall(r'<!--[\w-]+-->', s)
    if left: sys.exit(f'empty slots {left}')
    for t, _, _ in TRIPS:
        if not os.path.exists(os.path.join(ROOT, f'site/t/{t}.html')): sys.exit(f'no trip page {t}')
    open(f'{SKY}/index.html', 'w', encoding='utf-8').write(s); print('page', len(s))


if __name__ == '__main__':
    if '--page-only' not in sys.argv: film(sys.argv[1], sys.argv[2])
    page(843)
