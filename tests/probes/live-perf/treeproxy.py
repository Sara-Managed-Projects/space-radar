# treeproxy.py APPDIR PORT: tree.spaceradar.ai as served live, except /app/* from APPDIR and the page's app entry pointed at
# APPDIR's own app-*.js. Gzips text for the browser, as the CDN does.
import gzip, http.server, os, re, sys, urllib.request, urllib.error
APP, PORT = sys.argv[1], int(sys.argv[2])
TEX = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != '-' else None
# THUMBS (4th): a folder of <id>.webp served at /img/thumbs/ and named on #tree-app, as tree/build.mjs does
THUMBS = sys.argv[4] if len(sys.argv) > 4 else None
ENTRY = next(f for f in os.listdir(APP) if f.startswith('app-'))
LIVE = 'https://tree.spaceradar.ai'
CACHE = {}


def live(path):
    if path not in CACHE:
        req = urllib.request.Request(LIVE + path, headers={'User-Agent': 'Mozilla/5.0 perf-proxy', 'Accept-Encoding': 'identity'})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                CACHE[path] = (r.status, r.headers.get('Content-Type', 'application/octet-stream'), r.read())
        except urllib.error.HTTPError as e:
            CACHE[path] = (e.code, 'text/plain', b'')
    return CACHE[path]


class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        path = self.path
        if path.split('?')[0].startswith('/app/'):
            f = os.path.join(APP, path.split('?')[0][5:])
            if os.path.isfile(f):
                code, ct, body = 200, 'text/javascript; charset=utf-8', open(f, 'rb').read()
            else:
                code, ct, body = 404, 'text/plain', b''
        elif THUMBS and path.startswith('/img/thumbs/'):
            f = os.path.join(THUMBS, os.path.basename(path.split('?')[0]))
            code, ct, body = (200, 'image/webp', open(f, 'rb').read()) if os.path.isfile(f) else (404, 'text/plain', b'')
        elif TEX and path.startswith('/tex/') and os.path.isfile(os.path.join(TEX, path[5:].split('?')[0])):
            code, ct, body = 200, 'image/webp', open(os.path.join(TEX, path[5:].split('?')[0]), 'rb').read()
        else:
            code, ct, body = live(path)
            if 'text/html' in ct:
                if THUMBS:
                    ids = ','.join(sorted(f[:-5] for f in os.listdir(THUMBS) if f.endswith('.webp')))
                    body = body.replace(b'<div id="tree-app"></div>', ('<div id="tree-app" data-thumbs="/img/thumbs/" data-thumb-ids="%s" data-thumb-v="probe"></div>' % ids).encode())
                body = re.sub(rb'/app/app-[A-Za-z0-9]+\.js', ('/app/' + ENTRY).encode(), body)
        gz = 'gzip' in self.headers.get('Accept-Encoding', '') and re.search(r'text|javascript|json|svg|xml', ct)
        if gz:
            body = gzip.compress(body, 6)
        self.send_response(code)
        self.send_header('Content-Type', ct)
        self.send_header('Content-Length', str(len(body)))
        if gz:
            self.send_header('Content-Encoding', 'gzip')
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *a):
        pass


http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
