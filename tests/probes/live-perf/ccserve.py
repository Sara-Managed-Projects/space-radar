# A static server that sets Cache-Control by extension, for the repeat-view test: ccserve.py DIR PORT CSS_CC OTHER_CC
import http.server, sys, functools
DIR, PORT, CSS_CC, OTHER_CC = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', CSS_CC if self.path.split('?')[0].endswith('.css') else OTHER_CC)
        super().end_headers()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(H, directory=DIR)).serve_forever()
