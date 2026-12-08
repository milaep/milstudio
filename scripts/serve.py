"""Local preview server that behaves like GitHub Pages.

    python scripts/serve.py [port]      (default port 5517)

Like Pages it serves /privacy from privacy.html and answers unknown paths with 404.html.
404.html uses <base href="/">, so it renders correctly here too.
"""
import http.server
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class PagesHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_head(self):
        path = self.path.split("?", 1)[0].split("#", 1)[0]
        local = self.translate_path(path)
        # /privacy -> privacy.html, as on GitHub Pages
        if not os.path.exists(local) and os.path.isfile(local + ".html"):
            self.path = path + ".html"
        elif not os.path.exists(local):
            return self.send_404()
        return super().send_head()

    def send_404(self):
        with open(os.path.join(ROOT, "404.html"), "rb") as f:
            body = f.read()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
        return None


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5517
    print(f"Serving {ROOT} at http://localhost:{port}/")
    http.server.ThreadingHTTPServer(("", port), PagesHandler).serve_forever()
