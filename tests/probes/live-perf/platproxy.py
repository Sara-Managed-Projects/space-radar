# platproxy.py PLATDIR PORT: tree.spaceradar.ai as served live, with platform.js (and its chunks) from PLATDIR at /v1/,
# and /v1/api/* passed to account.spaceradar.ai (no cookies). Open it as http://local.spaceradar.ai:PORT/ with
# cdp.mjs --host-rules='MAP local.spaceradar.ai 127.0.0.1', so platform.js's host check sees a spaceradar.ai page.
import gzip, http.server, os, re, sys, urllib.request, urllib.error
PLAT, PORT = sys.argv[1], int(sys.argv[2])
CACHE = {}
def get(url):
    if url not in CACHE:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 perf-proxy', 'Accept-Encoding': 'identity'})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                CACHE[url] = (r.status, r.headers.get('Content-Type', 'application/octet-stream'), r.read())
        except urllib.error.HTTPError as e:
            CACHE[url] = (e.code, e.headers.get('Content-Type', 'text/plain'), e.read())
    return CACHE[url]
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        path = self.path; bare = path.split('?')[0]
        if bare.startswith('/v1/api/'):
            code, ct, body = get('https://account.spaceradar.ai' + path)
        elif bare.startswith('/v1/') and os.path.isfile(os.path.join(PLAT, bare[4:])):
            code, ct, body = 200, 'text/javascript; charset=utf-8', open(os.path.join(PLAT, bare[4:]), 'rb').read()
        elif bare.startswith('/v1/'):
            code, ct, body = get('https://account.spaceradar.ai' + path)
        else:
            code, ct, body = get('https://tree.spaceradar.ai' + path)
            if 'text/html' in ct:
                body = body.replace(b'https://account.spaceradar.ai/v1/platform.js', b'/v1/platform.js')
        gz = 'gzip' in self.headers.get('Accept-Encoding', '') and re.search(r'text|javascript|json|svg|xml', ct)
        if gz: body = gzip.compress(body, 6)
        self.send_response(code); self.send_header('Content-Type', ct); self.send_header('Content-Length', str(len(body)))
        if gz: self.send_header('Content-Encoding', 'gzip')
        self.send_header('Cache-Control', 'no-store'); self.end_headers(); self.wfile.write(body)
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
