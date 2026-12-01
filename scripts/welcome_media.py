"""The pictures and film of site/welcome: not in git, in the site bucket under welcome-media/<hash>/ (internal #663).

  python3 scripts/welcome_media.py manifest <folder>                 write site/welcome/media.json (names, bytes, sha256)
  python3 scripts/welcome_media.py upload <folder> --bucket B [--dry-run]   check every file against the list, then upload
  python3 scripts/welcome_media.py check --bucket B                  exit 0 only when the bucket holds every file, at its size

The folder's name is the first 12 of the list's own sha256, so a new film is a new folder and nothing is overwritten. Never deletes."""
import argparse, hashlib, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIST = os.path.join(HERE, '..', 'site', 'welcome', 'media.json')
TYPES = {'.avif': 'image/avif', '.webp': 'image/webp'}
CACHE = 'public, max-age=31536000, immutable'
MAX_TOTAL, MAX_PHONE = 12_000_000, 2_000_000


def sha(path):
    with open(path, 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()


def key_of(files):
    return hashlib.sha256(json.dumps(files, sort_keys=True).encode()).hexdigest()[:12]


def scan(folder):
    out = {}
    for d, _, names in os.walk(folder):
        for n in sorted(names):
            p = os.path.join(d, n)
            rel = os.path.relpath(p, folder).replace(os.sep, '/')
            if os.path.splitext(n)[1] in TYPES:
                out[rel] = {'bytes': os.path.getsize(p), 'sha256': sha(p)}
    return out


def phone_bytes(files):
    """The most a phone asks for: every second frame of the small film, and the 900 px AVIF stills."""
    film = [v['bytes'] for k, v in sorted(files.items()) if '/s' in k and k.endswith('.webp')]
    return sum(film[::2]) + sum(v['bytes'] for k, v in files.items() if k.endswith('-900.avif'))


def faults(files):
    total = sum(v['bytes'] for v in files.values())
    out = [] if files else ['no files']
    if total > MAX_TOTAL: out.append(f'{total} bytes in all, over {MAX_TOTAL}')
    if phone_bytes(files) > MAX_PHONE: out.append(f'{phone_bytes(files)} bytes on a phone, over {MAX_PHONE}')
    return out


def read_list(path=LIST):
    with open(path, encoding='utf-8') as f:
        doc = json.load(f)
    if doc['key'] != key_of(doc['files']): sys.exit('media.json: its key is not the sha256 of its own list')
    return doc


def stored(bucket, key, region):
    r = subprocess.run(['aws', 's3api', 'list-objects-v2', '--region', region, '--bucket', bucket, '--prefix', f'welcome-media/{key}/', '--output', 'json'], capture_output=True, text=True)
    if r.returncode: return None
    try: body = json.loads(r.stdout or '{}')
    except ValueError: return None
    if body.get('IsTruncated'): return None
    return {o['Key'].split(f'welcome-media/{key}/', 1)[1]: o['Size'] for o in body.get('Contents', [])}


def missing(files, have):
    return [k for k, v in files.items() if have.get(k) != v['bytes']]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('what', choices=['manifest', 'upload', 'check']); ap.add_argument('folder', nargs='?')
    ap.add_argument('--bucket'); ap.add_argument('--region', default='eu-north-1'); ap.add_argument('--dry-run', action='store_true'); ap.add_argument('--list', default=None, help='another page\'s list (site/welcome/sky/media.json)')
    a = ap.parse_args(argv)
    if a.what != 'check' and not a.folder: ap.error('a folder is needed')
    if a.what != 'manifest' and not a.bucket: ap.error('--bucket is needed')
    if a.what == 'manifest':
        files = scan(a.folder); bad = faults(files)
        if bad: sys.exit('; '.join(bad))
        with open(a.list or LIST, 'w', encoding='utf-8') as f: f.write(json.dumps({'key': key_of(files), 'files': files}, indent=1, sort_keys=True) + '\n')
        print(key_of(files), len(files), 'files', sum(v['bytes'] for v in files.values()), 'bytes, phone', phone_bytes(files)); return
    doc = read_list(a.list) if a.list else read_list()
    if a.what == 'check':
        have = stored(a.bucket, doc['key'], a.region); gone = None if have is None else missing(doc['files'], have)
        if have is None: sys.exit('welcome-media: the bucket could not be listed')
        if gone: sys.exit(f"welcome-media/{doc['key']}: {len(gone)} of {len(doc['files'])} files are missing or differ, {gone[0]} first")
        print(f"welcome-media/{doc['key']}: all {len(doc['files'])} files are there"); return
    here = scan(a.folder)
    if here != doc['files']: sys.exit('the folder is not the list: ' + ', '.join(sorted(k for k in set(here) | set(doc['files']) if here.get(k) != doc['files'].get(k))[:5]))
    for rel in sorted(here):
        cmd = ['aws', 's3', 'cp', os.path.join(a.folder, rel), f"s3://{a.bucket}/welcome-media/{doc['key']}/{rel}", '--region', a.region, '--cache-control', CACHE, '--content-type', TYPES[os.path.splitext(rel)[1]], '--only-show-errors']
        if a.dry_run: print(' '.join(cmd))
        elif subprocess.run(cmd).returncode: sys.exit(f'{rel}: not uploaded')
    print(f"{'would upload' if a.dry_run else 'uploaded'} {len(here)} files to welcome-media/{doc['key']}/")


if __name__ == '__main__':
    main()
