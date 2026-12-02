"""The landing page's media: the list, the refusals, and that no step of deploy.sh can remove welcome-media/ (internal #663)."""
import importlib.util, json, os, re, stat, subprocess, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('wm', ROOT / 'scripts/welcome_media.py'); wm = importlib.util.module_from_spec(spec); spec.loader.exec_module(wm)
bad = 0
def ok(c, m):
    global bad
    if not c: bad += 1
    print(('PASS: ' if c else 'FAIL: ') + m)

def reach(code):
    """Every way `code` could remove something under welcome-media/. A destination is read as text: $BUCKET/x/..."""
    text = re.sub(r'\\\n\s*', ' ', re.sub(r'(?m)^\s*#.*$', '', code)); out = []
    for line in text.split('\n'):
        if re.search(r'aws s3 (rm|mv)|s3api delete|put-bucket-lifecycle|\brb\b.*s3://|s3 sync.*s3://\$BUCKET/?["\s]', line) and not re.search(r's3 rm "s3://\$BUCKET/sitemap-pages-\$code\.xml"', line): out.append(line.strip()[:120])
        if '--delete' in line and 's3://' in line:
            for dest in re.findall(r's3://\$\{?BUCKET\}?/?([^"\s]*)', line):
                if dest == '' or dest.startswith('welcome-media') or re.match(r'^[/*]', dest): out.append(line.strip()[:120])
                if dest.startswith('$') and dest not in ('$dir', '$code', '$lang'): out.append('unknown folder: ' + dest)
    return out
code = (ROOT / 'scripts/deploy.sh').read_text(encoding='utf-8')
ok(reach(code) == [], f'no step of deploy.sh can remove welcome-media/ ({reach(code)})')
for evil in ('  "${SYNC[@]}" "$SITE" "s3://$BUCKET" --delete', '  "${SYNC[@]}" "$SITE" "s3://$BUCKET/" --delete', '  "${SYNC[@]}" x "s3://$BUCKET/welcome-media" --delete', '  aws s3 rm "s3://$BUCKET/welcome-media" --recursive', '  aws s3api delete-objects --bucket "$BUCKET"', '  "${SYNC[@]}" x "s3://$BUCKET/$any" \\\n    --delete'):
    ok(reach(code + '\n' + evil + '\n') != [], 'the reader sees ' + evil.strip().split('\n')[0][:60])
ok(not (ROOT / 'site/welcome-media').exists(), 'site/ has no welcome-media folder for a loop over folders to send')
dirs = re.findall(r'for (?:dir|code|lang) in ([^;]+);', code)
ok(all('welcome-media' not in d for d in dirs), f'no loop names it ({dirs})')
tracked = subprocess.run(['git', 'ls-files', 'site/welcome'], cwd=ROOT, capture_output=True, text=True).stdout.split()
ok(not any(f.endswith(('.avif', '.webp', '.jpg', '.png', '.mp4')) for f in tracked), 'no picture of the page is in git')
with tempfile.TemporaryDirectory() as t:
    t = Path(t); (t / 'm/night').mkdir(parents=True); (t / 'm/a-900.avif').write_bytes(b'1' * 10); (t / 'm/night/s000.webp').write_bytes(b'2' * 20); (t / 'm/night/l000.webp').write_bytes(b'3' * 30); (t / 'm/note.txt').write_text('x')
    files = wm.scan(t / 'm'); ok(sorted(files) == ['a-900.avif', 'night/l000.webp', 'night/s000.webp'], 'only pictures are listed')
    ok(wm.phone_bytes(files) == 30 and wm.faults(files) == [], 'the phone sum'); ok(wm.faults({'x.avif': {'bytes': wm.MAX_TOTAL + 1, 'sha256': ''}}) and wm.faults({}) and wm.faults({'a-900.avif': {'bytes': wm.MAX_PHONE + 1, 'sha256': ''}}), 'over a budget, or empty, is refused')
    wm.LIST = str(t / 'list.json'); wm.main(['manifest', str(t / 'm')]); doc = wm.read_list(wm.LIST); key = doc['key']
    wm.read_list.__defaults__ = (wm.LIST,)
    (t / 'bin').mkdir(); fake = t / 'bin/aws'; log = t / 'log'
    fake.write_text(f'#!{sys.executable}\nimport sys,json,os\nopen({str(log)!r},"a").write(" ".join(sys.argv[1:])+"\\n")\nif "list-objects-v2" in sys.argv: print(open({str(t / "answer")!r}).read())\n'); fake.chmod(fake.stat().st_mode | stat.S_IEXEC)
    os.environ['PATH'] = f"{t / 'bin'}{os.pathsep}{os.environ['PATH']}"
    def run(*a):
        try: wm.main(list(a)); return ''
        except SystemExit as e: return str(e.code)
    full = [{'Key': f'welcome-media/{key}/{k}', 'Size': v['bytes']} for k, v in doc['files'].items()]
    (t / 'answer').write_text(json.dumps({'Contents': full})); ok(run('check', '--bucket', 'b') == '', 'a full folder passes')
    (t / 'answer').write_text(json.dumps({'Contents': full[1:]})); ok('missing' in run('check', '--bucket', 'b'), 'a missing file fails')
    (t / 'answer').write_text(json.dumps({'Contents': [{**full[0], 'Size': 1}, *full[1:]]})); ok('differ' in run('check', '--bucket', 'b'), 'a file of another size fails')
    (t / 'answer').write_text(''); ok(run('check', '--bucket', 'b') != '', 'an empty bucket fails'); (t / 'answer').write_text(json.dumps({'Contents': full, 'IsTruncated': True})); ok(run('check', '--bucket', 'b') != '', 'a listing cut short fails')
    log.write_text(''); ok(run('upload', str(t / 'm'), '--bucket', 'b', '--dry-run') == '' and log.read_text() == '', 'a dry run calls nothing')
    ok(run('upload', str(t / 'm'), '--bucket', 'b') == '', 'an upload runs'); calls = log.read_text().splitlines()
    ok(len(calls) == 3 and all(f's3://b/welcome-media/{key}/' in c and 'immutable' in c and '--delete' not in c for c in calls) and sum('image/avif' in c for c in calls) == 1 and sum('image/webp' in c for c in calls) == 2, 'three copies, immutable, with their types, and no delete')
    (t / 'm/a-900.avif').write_bytes(b'9' * 10); log.write_text(''); ok('not the list' in run('upload', str(t / 'm'), '--bucket', 'b') and log.read_text() == '', 'a changed file is refused before anything is sent')
    j = json.loads(Path(wm.LIST).read_text()); j['files']['a-900.avif']['bytes'] = 11; Path(wm.LIST).write_text(json.dumps(j)); ok('key' in run('check', '--bucket', 'b'), 'an edited list is refused')
# the deploy: a failed check skips welcome/ alone, out loud
i = code.find('# THE LANDING PAGE'); ok(i > 0, 'deploy.sh has the landing page block'); block = code[i:code.find('# END OF THE LANDING PAGE')]
fn = f'SYNC=(echo SYNC); SITE=S; BUCKET=b; REGION=r; REVALIDATE=x; HERE={ROOT / "scripts"}; DRY_RUN=0; set -euo pipefail\n'
for rc, want in ((0, True), (1, False)):
    with tempfile.TemporaryDirectory() as t2:
        p = Path(t2) / 'python3'; p.write_text(f'#!/bin/sh\nexit {rc}\n'); p.chmod(0o755)
        s = Path(t2) / 'S/welcome'; s.mkdir(parents=True); (s / 'media.json').write_text('{}')
        r = subprocess.run(['bash', '-c', fn.replace('SITE=S', f'SITE={t2}/S') + block + '\necho REST'], capture_output=True, text=True, env={**os.environ, 'PATH': f"{t2}{os.pathsep}{os.environ['PATH']}"})
        ok(r.returncode == 0 and 'REST' in r.stdout and ('SYNC' in r.stdout) == want and (want or 'SKIPPED' in r.stdout + r.stderr), f'check exit {rc}: welcome/ is {"sent" if want else "skipped out loud"} and the rest goes on ({r.stderr[:80]})')
# two pages, four cases: each is sent or skipped by its own list, and what one sends leaves the other's files alone
for night_ok, sky_ok in ((1, 1), (1, 0), (0, 1), (0, 0)):
    with tempfile.TemporaryDirectory() as t3:
        p = Path(t3) / 'python3'; p.write_text(f'#!/bin/sh\ncase "$*" in *sky/media.json*) exit {1 - sky_ok};; esac\nexit {1 - night_ok}\n'); p.chmod(0o755)
        s = Path(t3) / 'S/welcome/sky'; s.mkdir(parents=True); (s / 'media.json').write_text('{}'); (s.parent / 'media.json').write_text('{}')
        r = subprocess.run(['bash', '-c', fn.replace('SITE=S', f'SITE={t3}/S') + block + '\necho REST'], capture_output=True, text=True, env={**os.environ, 'PATH': f"{t3}{os.pathsep}{os.environ['PATH']}"})
        sent = [l for l in r.stdout.splitlines() if l.startswith('SYNC')]; sky = [l for l in sent if 's3://b/welcome/sky ' in l + ' ']; night = [l for l in sent if l not in sky]
        ok(r.returncode == 0 and 'REST' in r.stdout and len(night) == 3 * night_ok and len(sky) == 3 * sky_ok, f'night {night_ok} sky {sky_ok}: {len(night)} and {len(sky)} uploads')
        ok(all(l.split().index('sky/*') > l.split().index('--include') and 'S/welcome s3://b/welcome ' in l for l in night), 'one night leaves sky/ out, last of its filters, --delete included')
        ok(all('S/welcome/sky s3://b/welcome/sky ' in l for l in sky), 'the second page sends its own folder alone')
        ok(('welcome/ was NOT' in r.stderr) == (not night_ok) and ('welcome/sky/ was NOT' in r.stderr) == (not sky_ok), 'what is skipped is said')
print('welcome media:', 'ok' if not bad else f'{bad} failure(s)'); sys.exit(1 if bad else 0)
