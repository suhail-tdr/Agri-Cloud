import socket       # Core library for network connections
import datetime     # For timestamping log entries
import threading    # For handling multiple connections at once
import os           # For file path operations
import json         # For HTTP JSON feed to dashboard
import re           # For parsing existing log file lines
import time         # For optional tarpit delays
import mimetypes    # For static web asset MIME types
import urllib.request
from urllib.parse import unquote
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


# ─────────────────────────────────────────────
#  CONFIGURATION  (change these as needed)
# ─────────────────────────────────────────────
HOST = "0.0.0.0"               # Listen on ALL network interfaces
PORT = 8888                    # Honeypot port (simulating Agri-IoT portal)
MQTT_PORT = 1883               # Optional IoT MQTT decoy listener port
HTTP_HOST = "127.0.0.1"        # Local web + dashboard JSON API host
HTTP_PORT = 8889               # Local web + dashboard JSON API port
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOG_FILE = os.path.join(BASE_DIR, "honeypot_log.txt")  # Anchored to project dir
ALLOWED_WEB_EXTS = {".html", ".css", ".js", ".svg", ".png", ".jpg", ".ico", ".json"}
ALLOWED_CORS_ORIGINS = {
    f"http://127.0.0.1:{HTTP_PORT}",
    f"http://localhost:{HTTP_PORT}",
    f"http://{HTTP_HOST}:{HTTP_PORT}",
}
MIME_OVERRIDES = {
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".svg": "image/svg+xml",
    ".json": "application/json; charset=utf-8",
}
MAX_TCP_CONNS = 32
_tcp_semaphore = threading.BoundedSemaphore(MAX_TCP_CONNS)
MAX_LOG_BYTES = 2 * 1024 * 1024  # Rotate honeypot_log.txt at 2 MB
MAX_MEMORY_LOGS = 500          # Max events kept in memory for JSON feed
TARPIT_DELAY = max(0.0, min(2.0, float(os.environ.get("HONEYPOT_TARPIT_SEC", "0") or 0)))
WEBHOOK_URL = os.environ.get("HONEYPOT_WEBHOOK_URL", "").strip()
HIGH_SEV_EVENTS = {"SQL_INJECTION_DETECTED", "HONEYPOT_HIT", "BOT_TRAP_HIT", "ACCESS_DENIED"}

CANARY_ROUTES = {
    "/robots.txt": (
        200,
        "text/plain; charset=utf-8",
        "User-agent: *\nDisallow: /.env\nDisallow: /wp-login.php\n"
        "Disallow: /phpmyadmin\nDisallow: /api/v1/secrets\nDisallow: /backup/db-dump.sql\n",
    ),
    "/backup/db-dump.sql": (
        200,
        "text/plain; charset=utf-8",
        "-- AgriCloud PostgreSQL Decoy Dump (AGRI-CLUSTER-07)\n"
        "-- Canary generated for unauthorized download detection\n"
        "CREATE TABLE IF NOT EXISTS api_audit_canary (id SERIAL, tag TEXT, note TEXT);\n"
        "INSERT INTO api_audit_canary (tag, note) VALUES ('CANARY-SQL-07', 'Access logged');\n",
    ),
    "/.env": (
        200,
        "text/plain; charset=utf-8",
        "APP_NAME=AgriCloud-Cluster-07\nAPP_ENV=production\nDB_HOST=10.42.8.14\n"
        "DB_USER=agri_replicator\nDB_PASS=TrapCanary#2026\nAWS_ACCESS_KEY_ID=AKIAIOSFODNN7CANARY07\n",
    ),
    "/wp-login.php": (
        200,
        "text/html; charset=utf-8",
        "<!doctype html><html><head><title>Log In &lsaquo; AgriCloud Portal — WordPress</title></head>"
        "<body style='font-family:sans-serif;background:#f0f0f1;padding:48px'><form method='post' action='/wp-login.php' "
        "style='max-width:320px;margin:auto;background:#fff;padding:24px;border:1px solid #c3c4c7'>"
        "<h3>AgriCloud Admin</h3><p><label>Username<br><input name='log' style='width:100%'></label></p>"
        "<p><label>Password<br><input name='pwd' type='password' style='width:100%'></label></p>"
        "<button type='submit'>Log In</button></form></body></html>",
    ),
    "/phpmyadmin": (
        200,
        "text/html; charset=utf-8",
        "<!doctype html><html><head><title>phpMyAdmin · agri-db-prod</title></head>"
        "<body style='font-family:sans-serif;background:#f5f5f5;padding:48px'><div style='max-width:360px;margin:auto;"
        "background:#fff;padding:24px;border:1px solid #ccc'><h3>phpMyAdmin (agri_telemetry)</h3>"
        "<p>Access logged by AGRI-CLUSTER-07.</p></div></body></html>",
    ),
    "/api/v1/secrets": (
        403,
        "application/json; charset=utf-8",
        json.dumps({
            "node": "AGRI-CLUSTER-07",
            "status": "quarantined",
            "error": "Unauthorized secret vault probe recorded",
        }),
    ),
}


# ─────────────────────────────────────────────
#  IN-MEMORY LOG STORE (for live dashboard)
# ─────────────────────────────────────────────
_log_lock = threading.Lock()
_recent_logs = []
_event_seq = 0


def _load_existing_logs():
    """Load recent entries from LOG_FILE so dashboard sees prior probe history."""
    global _event_seq
    if not os.path.exists(LOG_FILE):
        return
    tcp_pattern = re.compile(
        r"^\[(?P<ts>[^\]]+)\]\s+CONNECTION ATTEMPT\s+\|\s+IP:\s+(?P<ip>\S+)\s+\|\s+Port:\s+(?P<port>\d+)"
    )
    web_pattern = re.compile(
        r"^\[(?P<ts>[^\]]+)\]\s+WEB EVENT\s+\|\s+IP:\s+(?P<ip>\S+)\s+\|\s+(?:Peer:\s+\S+\s+\|\s+)?Event:\s+(?P<event>\S+)\s+\|\s+User:\s+(?P<user>[^|]+)"
    )
    loaded = []
    try:
        with open(LOG_FILE, "r", encoding="utf-8", errors="replace") as f:
            for line in f:
                stripped = line.strip()
                m = tcp_pattern.match(stripped)
                if m:
                    _event_seq += 1
                    loaded.append({
                        "id": f"tcp-{_event_seq}",
                        "ts": m.group("ts"),
                        "event": "ACCESS_DENIED",
                        "ip": m.group("ip"),
                        "port": int(m.group("port")),
                        "user": "TCP-PROBE",
                        "source": "honeypot.py",
                    })
                    continue
                wm = web_pattern.match(stripped)
                if wm:
                    _event_seq += 1
                    loaded.append({
                        "id": f"web-{_event_seq}",
                        "ts": wm.group("ts"),
                        "event": wm.group("event"),
                        "ip": wm.group("ip"),
                        "port": HTTP_PORT,
                        "user": wm.group("user").strip(),
                        "source": "browser",
                    })
    except Exception as e:
        print(f"[WARN] Could not preload {LOG_FILE}: {e}")

    with _log_lock:
        _recent_logs.extend(loaded[-MAX_MEMORY_LOGS:])


# ─────────────────────────────────────────────
#  FAKE BANNER (what attackers see when they connect)
# ─────────────────────────────────────────────
FAKE_BANNER = """
==================================================
   AGRITECH SMART FARM MANAGEMENT SYSTEM v2.1
   IoT Sensor Dashboard | Crop Monitoring Portal
   Powered by AgriCloud Infrastructure
==================================================

[!] ALERT: Unauthorized access attempt detected.
[!] ACCESS DENIED - This incident has been logged.
[!] Your IP address and timestamp have been recorded.
[!] Authorities have been notified.

"""


def log_connection(ip_address, port, timestamp):
    """
    LOG CONNECTION ATTEMPT
    ─────────────────────
    Saves connection details to LOG_FILE and the in-memory JSON feed.
    """
    global _event_seq
    log_entry = (
        f"[{timestamp}] "
        f"CONNECTION ATTEMPT | "
        f"IP: {ip_address:20s} | "
        f"Port: {port} | "
        f"Status: LOGGED & DENIED\n"
    )

    # Print to terminal (so you can watch live)
    print(log_entry.strip())

    # Save to log file and record for live JSON API under lock + rotation
    with _log_lock:
        _rotate_log_if_needed()
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(log_entry)
        _event_seq += 1
        _recent_logs.append({
            "id": f"tcp-{_event_seq}",
            "ts": timestamp,
            "event": "ACCESS_DENIED",
            "ip": ip_address,
            "port": port,
            "user": "TCP-PROBE",
            "source": "honeypot.py",
        })
        if len(_recent_logs) > MAX_MEMORY_LOGS:
            del _recent_logs[:-MAX_MEMORY_LOGS]


def _rotate_log_if_needed():
    """Rotate LOG_FILE to .1 when it exceeds MAX_LOG_BYTES."""
    try:
        if os.path.exists(LOG_FILE) and os.path.getsize(LOG_FILE) >= MAX_LOG_BYTES:
            rotated = f"{LOG_FILE}.1"
            if os.path.exists(rotated):
                os.remove(rotated)
            os.replace(LOG_FILE, rotated)
    except OSError:
        pass


def _send_webhook_async(entry):
    """Optional stdlib webhook notification when HONEYPOT_WEBHOOK_URL is configured."""
    if not WEBHOOK_URL or entry.get("event") not in HIGH_SEV_EVENTS:
        return

    def _post():
        try:
            payload = json.dumps({
                "text": (
                    f"[AgriCloud Honeypot] {entry.get('event')} | IP: {entry.get('ip')} "
                    f"| User: {entry.get('user')} | Port: {entry.get('port')}"
                ),
                "entry": entry,
            }).encode("utf-8")
            req = urllib.request.Request(
                WEBHOOK_URL,
                data=payload,
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=4):
                pass
        except Exception:
            pass

    threading.Thread(target=_post, daemon=True).start()


def log_web_event(event, user, ip_address, details="", remote_ip=""):
    """Persist browser telemetry / trap event to LOG_FILE and _recent_logs."""
    global _event_seq
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    clean_event = re.sub(r"[^A-Za-z0-9_.-]", "_", str(event or "PAGE_VISIT"))[:48]
    clean_user = str(user or "—").replace("\r", " ").replace("\n", " ").replace("|", "/")[:48]
    clean_ip = str(ip_address or "127.0.0.1").replace("\r", "").replace("\n", "").replace("|", "")[:64]
    clean_remote = str(remote_ip or clean_ip).replace("\r", "").replace("\n", "").replace("|", "")[:64]
    clean_details = str(details or "").replace("\r", " ").replace("\n", " ")[:120]

    log_entry = (
        f"[{timestamp}] "
        f"WEB EVENT | "
        f"IP: {clean_ip:20s} | "
        f"Peer: {clean_remote} | "
        f"Event: {clean_event} | "
        f"User: {clean_user}"
        f"{(' | ' + clean_details) if clean_details else ''}\n"
    )
    with _log_lock:
        _rotate_log_if_needed()
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(log_entry)
        _event_seq += 1
        entry = {
            "id": f"web-{_event_seq}",
            "ts": timestamp,
            "event": clean_event,
            "ip": clean_ip,
            "remote_ip": clean_remote,
            "port": HTTP_PORT,
            "user": clean_user,
            "source": "browser",
        }
        _recent_logs.append(entry)
        if len(_recent_logs) > MAX_MEMORY_LOGS:
            del _recent_logs[:-MAX_MEMORY_LOGS]
    _send_webhook_async(entry)
    return entry


class DashboardFeedHandler(BaseHTTPRequestHandler):
    """Static web server + CORS-enabled JSON endpoint for AgriCloud dashboards."""

    def _cors_origin(self):
        origin = (self.headers.get("Origin") or "").strip()
        if origin in ALLOWED_CORS_ORIGINS:
            return origin
        return None

    def _is_origin_allowed(self):
        origin = (self.headers.get("Origin") or "").strip()
        return (not origin) or (origin in ALLOWED_CORS_ORIGINS)

    def _send_json(self, status_code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        cors = self._cors_origin()
        if cors:
            self.send_header("Access-Control-Allow-Origin", cors)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Agri-Local")
        self.end_headers()
        self.wfile.write(body)

    def _serve_static(self, raw_path):
        rel = unquote(raw_path).lstrip("/\\") or "index.html"
        target = os.path.abspath(os.path.join(BASE_DIR, rel))
        base_norm = os.path.normcase(BASE_DIR)
        target_norm = os.path.normcase(target)
        if not target_norm.startswith(base_norm + os.sep) and target_norm != base_norm:
            self._send_json(403, {"error": "Forbidden"})
            return
        if os.path.isdir(target):
            target = os.path.join(target, "index.html")
        _, ext = os.path.splitext(target)
        ext_lower = ext.lower()
        if ext_lower not in ALLOWED_WEB_EXTS or not os.path.isfile(target):
            self._send_json(404, {"error": "Not found"})
            return
        mime = MIME_OVERRIDES.get(ext_lower) or mimetypes.guess_type(target)[0]
        with open(target, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", mime or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        self.send_response(204)
        cors = self._cors_origin()
        if cors:
            self.send_header("Access-Control-Allow-Origin", cors)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Agri-Local")
        self.end_headers()

    def _serve_canary(self, path, method="GET"):
        status_code, content_type, body_text = CANARY_ROUTES[path]
        ua = self.headers.get("User-Agent", "unknown")
        client_ip = self.client_address[0]
        event_name = "LOGIN_ATTEMPT" if (method == "POST" and path == "/wp-login.php") else "HONEYPOT_HIT"
        log_web_event(event_name, f"CANARY:{path}", client_ip, f"{method} {path} UA={ua}", remote_ip=client_ip)
        if TARPIT_DELAY > 0:
            time.sleep(TARPIT_DELAY)
        body = body_text.encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _build_stats(self):
        with _log_lock:
            snapshot = list(_recent_logs)
        ip_counts = {}
        event_counts = {}
        canary_counts = {}
        for item in snapshot:
            ip = item.get("ip", "unknown")
            ev = item.get("event", "UNKNOWN")
            usr = str(item.get("user", ""))
            ip_counts[ip] = ip_counts.get(ip, 0) + 1
            event_counts[ev] = event_counts.get(ev, 0) + 1
            if usr.startswith("CANARY:"):
                canary_counts[usr] = canary_counts.get(usr, 0) + 1
        top_ips = sorted(ip_counts.items(), key=lambda x: x[1], reverse=True)[:10]
        return {
            "node": "AGRI-CLUSTER-07",
            "total_logs": len(snapshot),
            "unique_ips": len(ip_counts),
            "tarpit_sec": TARPIT_DELAY,
            "top_ips": [{"ip": ip, "hits": c} for ip, c in top_ips],
            "events": event_counts,
            "canary_hits": canary_counts,
        }

    def do_GET(self):
        path = self.path.split("?")[0]
        if path in CANARY_ROUTES:
            self._serve_canary(path, "GET")
        elif path == "/api/stats":
            self._send_json(200, self._build_stats())
        elif path == "/api/logs":
            with _log_lock:
                snapshot = list(_recent_logs)
            self._send_json(200, {
                "node": "AGRI-CLUSTER-07",
                "port": PORT,
                "mqtt_port": MQTT_PORT,
                "count": len(snapshot),
                "logs": snapshot,
            })
        else:
            self._serve_static(path)

    def do_POST(self):
        path = self.path.split("?")[0]
        if path in CANARY_ROUTES:
            self._serve_canary(path, "POST")
            return
        if path == "/api/clear":
            if not self._is_origin_allowed() or self.headers.get("X-Agri-Local") != "1":
                self._send_json(403, {"error": "Forbidden"})
                return
            with _log_lock:
                _recent_logs.clear()
            self._send_json(200, {"cleared": True})
        elif path == "/api/log":
            if not self._is_origin_allowed():
                self._send_json(403, {"error": "Forbidden"})
                return
            try:
                length = min(8192, max(0, int(self.headers.get("Content-Length", "0"))))
            except ValueError:
                length = 0
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                data = json.loads(raw.decode("utf-8", errors="replace"))
                if not isinstance(data, dict):
                    data = {}
            except Exception:
                self._send_json(400, {"error": "Invalid JSON body"})
                return
            remote_ip = self.client_address[0]
            client_ip = data.get("ip") or remote_ip
            entry = log_web_event(
                data.get("event", "PAGE_VISIT"),
                data.get("user", "—"),
                client_ip,
                data.get("activity") or data.get("page") or "",
                remote_ip=remote_ip,
            )
            self._send_json(200, {"ok": True, "entry": entry})
        else:
            self._send_json(404, {"error": "Not found"})

    def log_message(self, format, *args):
        # Suppress noisy HTTP polling logs in terminal
        return


def start_http_feed():
    """Start local HTTP web portal + JSON feed in a background thread."""
    try:
        httpd = ThreadingHTTPServer((HTTP_HOST, HTTP_PORT), DashboardFeedHandler)
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        print(f"  [*] Web Portal    : http://{HTTP_HOST}:{HTTP_PORT}/index.html")
        print(f"  [*] JSON feed API : http://{HTTP_HOST}:{HTTP_PORT}/api/logs")
        return httpd
    except OSError as e:
        print(f"  [!] HTTP portal/API disabled ({HTTP_HOST}:{HTTP_PORT} unavailable: {e})")
        return None


MQTT_DECOY_BANNER = (
    "\n[AGRI-CLUSTER-07 LoRaWAN/MQTT Broker v5.0]\n"
    "[!] AUTHENTICATION REQUIRED — UNAUTHORIZED TELEMETRY PROBE LOGGED\n"
)


def handle_connection(client_socket, client_address, listen_port=PORT, banner=FAKE_BANNER):
    """
    HANDLE ONE CONNECTION
    ─────────────────────
    Called for EACH incoming connection in its own thread.
    Sends the fake banner, logs the attempt, then closes.
    """
    ip_address = client_address[0]
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    try:
        client_socket.settimeout(10)
        if TARPIT_DELAY > 0:
            for line in banner.splitlines(True):
                client_socket.send(line.encode("utf-8"))
                time.sleep(TARPIT_DELAY / 4.0)
        else:
            client_socket.send(banner.encode("utf-8"))
        log_connection(ip_address, listen_port, timestamp)
    except Exception as e:
        print(f"[ERROR] Problem handling connection from {ip_address}: {e}")
    finally:
        client_socket.close()
        _tcp_semaphore.release()


def start_secondary_decoy(port, banner):
    """Optionally bind a secondary IoT decoy port (e.g. 1883 MQTT)."""
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        sock.bind((HOST, port))
        sock.listen(5)

        def accept_loop():
            while True:
                try:
                    c_sock, c_addr = sock.accept()
                    if not _tcp_semaphore.acquire(blocking=False):
                        c_sock.close()
                        continue
                    threading.Thread(
                        target=handle_connection,
                        args=(c_sock, c_addr, port, banner),
                        daemon=True,
                    ).start()
                except OSError:
                    break

        threading.Thread(target=accept_loop, daemon=True).start()
        print(f"  [*] IoT MQTT Trap : {HOST}:{port}")
        return sock
    except OSError as e:
        print(f"  [!] Secondary IoT trap port {port} skipped ({e})")
        return None


def start_honeypot():
    """START THE HONEYPOT SERVER"""
    _load_existing_logs()

    print("=" * 60)
    print("  AGRICULTURE HONEYPOT — THREAT INTELLIGENCE SYSTEM")
    print("=" * 60)
    print(f"  [*] Listening on  : {HOST}:{PORT}")
    print(f"  [*] Logging to    : {os.path.abspath(LOG_FILE)}")
    print(f"  [*] Started at    : {datetime.datetime.now()}")
    http_server = start_http_feed()
    mqtt_socket = start_secondary_decoy(MQTT_PORT, MQTT_DECOY_BANNER)
    print("=" * 60)
    print("  [*] Waiting for connections... (Press Ctrl+C to stop)\n")

    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(f"\n{'='*60}\n")
        f.write(f"  HONEYPOT SESSION STARTED: {datetime.datetime.now()}\n")
        f.write(f"  Listening on {HOST}:{PORT}\n")
        f.write(f"{'='*60}\n")

    server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server_socket.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    server_socket.bind((HOST, PORT))
    server_socket.listen(5)

    try:
        while True:
            client_socket, client_address = server_socket.accept()
            if not _tcp_semaphore.acquire(blocking=False):
                client_socket.close()
                continue
            thread = threading.Thread(
                target=handle_connection,
                args=(client_socket, client_address, PORT, FAKE_BANNER),
                daemon=True
            )
            thread.start()
    except KeyboardInterrupt:
        print("\n\n[!] Honeypot stopped by user.")
        print(f"[*] All logs saved to: {os.path.abspath(LOG_FILE)}")
    finally:
        if mqtt_socket:
            mqtt_socket.close()
        if http_server:
            http_server.shutdown()
            http_server.server_close()
        server_socket.close()


if __name__ == "__main__":
    start_honeypot()
