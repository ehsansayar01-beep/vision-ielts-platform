#!/usr/bin/env python3
import http.server
import socketserver
import os
import sys
import threading
import time

DEFAULT_PORT = 5173
WATCH_DIR = os.path.dirname(os.path.abspath(__file__))

clients = []
clients_lock = threading.Lock()

def get_latest_mtime():
    max_mtime = 0
    for root, _, files in os.walk(WATCH_DIR):
        if 'node_modules' in root or '.git' in root or '__pycache__' in root:
            continue
        for f in files:
            if f.endswith(('.jsx', '.js', '.html', '.css', '.json', '.svg', '.ts', '.tsx')):
                filepath = os.path.join(root, f)
                try:
                    mt = os.path.getmtime(filepath)
                    if mt > max_mtime:
                        max_mtime = mt
                except OSError:
                    pass
    return max_mtime

def file_watcher():
    last_mtime = get_latest_mtime()
    while True:
        time.sleep(0.4)
        current_mtime = get_latest_mtime()
        if last_mtime != 0 and current_mtime > last_mtime:
            last_mtime = current_mtime
            print("\n🔄 [Hot Reload] File change detected! Reloading browser...", flush=True)
            with clients_lock:
                dead_clients = []
                for client in clients:
                    try:
                        client.wfile.write(b"data: reload\n\n")
                        client.wfile.flush()
                    except Exception:
                        dead_clients.append(client)
                for client in dead_clients:
                    if client in clients:
                        clients.remove(client)
        elif last_mtime == 0:
            last_mtime = current_mtime

LIVERELOAD_CLIENT_SCRIPT = """
<!-- Live Reload Client Script -->
<script>
(function() {
  let isConnecting = false;
  function connect() {
    if (isConnecting) return;
    isConnecting = true;
    const es = new EventSource('/__livereload');
    es.onopen = function() {
      isConnecting = false;
      console.log('%c⚡ [Live Reload] Connected to dev server.', 'color: #4f46e5; font-weight: bold;');
    };
    es.onmessage = function(e) {
      if (e.data === 'reload') {
        console.log('%c⚡ [Live Reload] Update detected. Re-rendering component...', 'color: #16a34a; font-weight: bold;');
        if (typeof loadAndRender === 'function') {
          loadAndRender();
        } else {
          location.reload();
        }
      }
    };
    es.onerror = function() {
      isConnecting = false;
      es.close();
      setTimeout(connect, 1500);
    };
  }
  connect();
})();
</script>
"""

class LiveReloadHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WATCH_DIR, **kwargs)

    def log_message(self, format, *args):
        if len(args) > 0 and '/__livereload' in str(args[0]):
            return
        super().log_message(format, *args)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def do_HEAD(self):
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.end_headers()

    def do_GET(self):
        if self.path == '/__livereload':
            self.send_response(200)
            self.send_header('Content-Type', 'text/event-stream')
            self.send_header('Cache-Control', 'no-cache')
            self.send_header('Connection', 'keep-alive')
            self.end_headers()
            with clients_lock:
                clients.append(self)
            try:
                while True:
                    time.sleep(2)
                    self.wfile.write(b": ping\n\n")
                    self.wfile.flush()
            except Exception:
                with clients_lock:
                    if self in clients:
                        clients.remove(self)
            return

        clean_path = self.path.split('?')[0]
        if clean_path == '/__env.js':
            import json
            env_vars = {}
            env_path = os.path.join(WATCH_DIR, '.env.local')
            if os.path.isfile(env_path):
                with open(env_path, 'r', encoding='utf-8') as ef:
                    for raw_line in ef:
                        line = raw_line.strip()
                        if not line or line.startswith('#') or '=' not in line:
                            continue
                        k, v = line.split('=', 1)
                        k = k.strip()
                        v = v.strip().strip('"').strip("'")
                        if k.startswith('VITE_'):
                            env_vars[k] = v
            js_payload = ('window.__VITE_ENV__ = ' + json.dumps(env_vars) + ';\n').encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/javascript; charset=utf-8')
            self.send_header('Content-Length', str(len(js_payload)))
            self.end_headers()
            self.wfile.write(js_payload)
            return

        if clean_path in ('', '/', '/index.html'):
            dev_file = os.path.join(WATCH_DIR, 'dev.html')
            index_file = dev_file if os.path.exists(dev_file) else os.path.join(WATCH_DIR, 'index.html')
            if os.path.exists(index_file):
                with open(index_file, 'r', encoding='utf-8') as f:
                    html = f.read()
                if '</body>' in html:
                    html = html.replace('</body>', LIVERELOAD_CLIENT_SCRIPT + '\n</body>')
                else:
                    html += LIVERELOAD_CLIENT_SCRIPT
                encoded = html.encode('utf-8')
                self.send_response(200)
                self.send_header('Content-Type', 'text/html; charset=utf-8')
                self.send_header('Content-Length', str(len(encoded)))
                self.end_headers()
                self.wfile.write(encoded)
                return

        # Mirror Vite's public/ directory serving (e.g., /writing/*.png -> public/writing/*.png)
        rel_path = clean_path.lstrip('/')
        if rel_path and not os.path.exists(os.path.join(WATCH_DIR, rel_path)):
            public_candidate = os.path.join(WATCH_DIR, 'public', rel_path)
            if os.path.isfile(public_candidate):
                self.path = '/public/' + rel_path

        return super().do_GET()

LiveReloadHandler.extensions_map.update({
    '.jsx': 'application/javascript',
    '.js': 'application/javascript',
    '.mjs': 'application/javascript',
    '.json': 'application/json',
    '.css': 'text/css',
    '.html': 'text/html',
})

class ThreadedTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True

def find_available_port(start_port):
    import socket
    port = start_port
    while port < start_port + 50:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            if s.connect_ex(('127.0.0.1', port)) != 0:
                return port
            port += 1
    return start_port

def main():
    port = find_available_port(DEFAULT_PORT)
    watcher = threading.Thread(target=file_watcher, daemon=True)
    watcher.start()

    with ThreadedTCPServer(('127.0.0.1', port), LiveReloadHandler) as httpd:
        print("=" * 60)
        print("  🚀 IELTS Platform Dev Server with Hot-Reloading")
        print("=" * 60)
        print(f"  Local URL:       http://localhost:{port}/")
        print(f"  Watching Dir:    {WATCH_DIR}")
        print(f"  Main Component:  src/IeltsPlatform.jsx")
        print("=" * 60)
        print("  Hot-reloading is active. Edit any file to update instantly!")
        print("=" * 60)
        sys.stdout.flush()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down dev server.")

if __name__ == '__main__':
    main()
