# A static server that gzips text on the fly (level 6) and sends max-age=0 like the site: gzserve.py DIR PORT
import functools, gzip, http.server, os, sys
DIR, PORT = sys.argv[1], int(sys.argv[2])
TEXT = ('.js', '.mjs', '.css', '.html', '.json', '.svg', '.webmanifest', '.txt', '.xml')
CACHE = {}
class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path): path = os.path.join(path, 'index.html')
        if path.endswith(TEXT) and 'gzip' in self.headers.get('Accept-Encoding', '') and os.path.isfile(path):
            body = CACHE.get(path)
            if body is None:
                with open(path, 'rb') as f: body = CACHE[path] = gzip.compress(f.read(), 6)
            self.send_response(200)
            self.send_header('Content-Type', self.guess_type(path))
            self.send_header('Content-Encoding', 'gzip')
            self.send_header('Content-Length', str(len(body)))
            self.send_header('Cache-Control', 'public, max-age=0, must-revalidate')
            self.end_headers()
            import io; return io.BytesIO(body)
        return super().send_head()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(H, directory=DIR)).serve_forever()
