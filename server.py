#!/usr/bin/env python3
import json
import os
import time
import uuid
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"
DATA_FILE = BASE_DIR / "data" / "presets.json"
HOST = "127.0.0.1"
PORT = 8081


def load_presets():
    if not DATA_FILE.exists():
        DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
        DATA_FILE.write_text("[]", encoding="utf-8")
        return []
    try:
        data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except Exception:
        return []


def save_presets(presets):
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = DATA_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(presets, indent=2), encoding="utf-8")
    os.replace(tmp, DATA_FILE)


class SoloAmpHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC_DIR), **kwargs)

    def _send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            return self._send_json(200, {"status": "ok", "app": "SoloAmp", "port": PORT})
        if parsed.path == "/api/presets":
            return self._send_json(200, {"presets": load_presets()})
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/presets":
            return self._send_json(404, {"error": "Not found"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(min(length, 262144)).decode("utf-8")
            payload = json.loads(raw)
        except Exception:
            return self._send_json(400, {"error": "Invalid JSON"})

        name = str(payload.get("name", "")).strip()[:48]
        if not name:
            return self._send_json(400, {"error": "Preset name is required"})

        preset = {
            "id": str(uuid.uuid4())[:8],
            "name": name,
            "created_at": time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime()),
            "bpm": int(payload.get("bpm", 118)),
            "skin": str(payload.get("skin", "audion")),
            "synth": payload.get("synth", {}),
            "pattern": payload.get("pattern", {}),
        }
        presets = load_presets()
        presets.insert(0, preset)
        save_presets(presets[:50])
        return self._send_json(201, {"preset": preset})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if not parsed.path.startswith("/api/presets/"):
            return self._send_json(404, {"error": "Not found"})
        preset_id = parsed.path.split("/")[-1]
        presets = load_presets()
        updated = [p for p in presets if p.get("id") != preset_id]
        if len(updated) == len(presets):
            return self._send_json(404, {"error": "Preset not found"})
        save_presets(updated)
        return self._send_json(200, {"deleted": preset_id})

    def log_message(self, fmt, *args):
        print(f"[SoloAmp] {self.address_string()} - {fmt % args}", flush=True)


class ReusableThreadingHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    server = ReusableThreadingHTTPServer((HOST, PORT), SoloAmpHandler)
    print(f"SoloAmp listening on http://{HOST}:{PORT}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
