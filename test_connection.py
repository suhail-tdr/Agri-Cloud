"""
=============================================================
  HONEYPOT TEST SCRIPT — Simulate TCP Probe & Verify Feeds
=============================================================
  Run this in a SECOND terminal WHILE honeypot.py is running
  to simulate an attacker probe on port 8888 and verify the
  local JSON dashboard API on port 8889.

  Usage:
    1. Open Terminal 1: python honeypot.py
    2. Open Terminal 2: python test_connection.py
=============================================================
"""

import json
import socket
import urllib.error
import urllib.request


def verify_http_feed(host="127.0.0.1", port=8889):
    """Verify /api/log POST and /api/logs GET on the local dashboard feed."""
    base_url = f"http://{host}:{port}"
    req = urllib.request.Request(
        f"{base_url}/api/log",
        data=json.dumps({
            "event": "HONEYPOT_HIT",
            "user": "test_probe",
            "ip": "127.0.0.1",
            "activity": "Automated smoke probe from test_connection.py",
        }).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=5) as post_resp:
            post_data = json.loads(post_resp.read().decode("utf-8"))
        with urllib.request.urlopen(f"{base_url}/api/logs", timeout=5) as get_resp:
            get_data = json.loads(get_resp.read().decode("utf-8"))
        with urllib.request.urlopen(f"{base_url}/index.html", timeout=5) as web_resp:
            web_status = web_resp.status
        with urllib.request.urlopen(f"{base_url}/.env", timeout=5) as canary_resp:
            canary_status = canary_resp.status
        with urllib.request.urlopen(f"{base_url}/robots.txt", timeout=5) as robots_resp:
            robots_status = robots_resp.status
        with urllib.request.urlopen(f"{base_url}/api/stats", timeout=5) as stats_resp:
            stats_data = json.loads(stats_resp.read().decode("utf-8"))
        print(
            f"[+] JSON Feed API OK ({base_url}) — POST id={post_data.get('entry', {}).get('id')}, "
            f"total buffered logs={get_data.get('count', 0)}, unique_ips={stats_data.get('unique_ips', 0)}, "
            f"static HTTP {web_status}, /.env HTTP {canary_status}, /robots.txt HTTP {robots_status}"
        )
    except urllib.error.URLError as e:
        print(f"[!] JSON Feed API check failed ({base_url}): {e}")


def simulate_attacker():
    TARGET_HOST = "127.0.0.1"
    TARGET_PORT = 8888

    print(f"[*] Simulating attacker connecting to {TARGET_HOST}:{TARGET_PORT}")
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(5)

    try:
        sock.connect((TARGET_HOST, TARGET_PORT))
        print("[+] Connected! Receiving response from honeypot...")

        response = sock.recv(1024).decode("utf-8", errors="replace")
        print("\n--- ATTACKER SEES THIS ---")
        print(response, end="")
        print("--- END OF RESPONSE ---\n")

        verify_http_feed()
    except ConnectionRefusedError:
        print("[!] Connection refused — is honeypot.py running?")
    except Exception as e:
        print(f"[!] Error: {e}")
    finally:
        sock.close()


if __name__ == "__main__":
    simulate_attacker()
