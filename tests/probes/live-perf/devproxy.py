# devproxy.py SITEDIR PORT: the tree's unbundled dev pages from SITEDIR; anything not there (/tex/, /m/, kit/) from the live site.
import http.server, os, sys, urllib.request, urllib.error, mimetypes
SITE, PORT = sys.argv[1], int(sys.argv[2])
LIVE = 'https://tree.spaceradar.ai'
CACHE = {}
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        p = self.path.split('?')[0]
        f = os.path.normpath(os.path.join(SITE, p.lstrip('/')))
        if f.startswith(os.path.abspath(SITE)) and os.path.isfile(f):
            code, ct, body = 200, mimetypes.guess_type(f)[0] or 'application/octet-stream', open(f, 'rb').read()
            if f.endswith('.js'): ct = 'text/javascript'
        else:
            if p not in CACHE:
                try:
                    with urllib.request.urlopen(urllib.request.Request(LIVE + p, headers={'User-Agent': 'Mozilla/5.0 perf-proxy'}), timeout=30) as r:
                        CACHE[p] = (r.status, r.headers.get('Content-Type', 'application/octet-stream'), r.read())
                except urllib.error.HTTPError as e:
                    CACHE[p] = (e.code, 'text/plain', b'')
            code, ct, body = CACHE[p]
        self.send_response(code); self.send_header('Content-Type', ct); self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
