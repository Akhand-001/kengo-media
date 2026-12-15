#!/usr/bin/env python3
"""Kengo Media by Akhand — Web Server & Quote Queries Backend."""

from __future__ import annotations

import csv
import hashlib
import hmac
import http.cookies
import io
import json
import mimetypes
import os
import re
import secrets
import sqlite3
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = (BASE_DIR / "public").resolve()


def load_dotenv(env_path: Path) -> None:
    """Load simple KEY=VALUE pairs from .env if present."""
    if not env_path.is_file():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        os.environ.setdefault(key, val)


load_dotenv(BASE_DIR / ".env")

PORT = int(os.environ.get("PORT", "8080"))
HOST = os.environ.get("HOST", "0.0.0.0")
DB_PATH = Path(os.environ.get("DB_PATH", str(BASE_DIR / "data" / "kengo_quotes.db")))
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "kengo2026")
USING_DEFAULT_PASSWORD = "ADMIN_PASSWORD" not in os.environ
SECRET_KEY = os.environ.get("SECRET_KEY") or hashlib.sha256(
    f"kengo-secret:{ADMIN_PASSWORD}:{BASE_DIR}".encode("utf-8")
).hexdigest()

WEBHOOK_URL = os.environ.get("WEBHOOK_URL", "").strip()
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "").strip()
NOTIFY_EMAIL = os.environ.get("NOTIFY_EMAIL", "").strip()
FROM_EMAIL = os.environ.get("FROM_EMAIL", "Kengo Media <onboarding@resend.dev>").strip()

ALLOWED_STATUSES = {"new", "contacted", "proposal_sent", "won", "archived"}
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")

_db_lock = threading.Lock()
_rate_lock = threading.Lock()
_rate_buckets: dict[str, list[float]] = {}


def get_notify_channels() -> list[str]:
    channels: list[str] = []
    if WEBHOOK_URL:
        channels.append("Webhook")
    if TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID:
        channels.append("Telegram")
    if RESEND_API_KEY and NOTIFY_EMAIL:
        channels.append("Email")
    return channels


def init_db() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("PRAGMA journal_mode=WAL;")
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS quote_queries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ref_id TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                brand TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                social_url TEXT DEFAULT '',
                services_json TEXT NOT NULL,
                budget TEXT NOT NULL,
                timeline TEXT DEFAULT '',
                brief TEXT DEFAULT '',
                source TEXT DEFAULT 'web',
                status TEXT NOT NULL DEFAULT 'new',
                notes TEXT DEFAULT '',
                client_ip TEXT DEFAULT '',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            """
        )
        conn.execute("CREATE INDEX IF NOT EXISTS idx_quote_status ON quote_queries(status);")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_quote_created ON quote_queries(created_at DESC);")
        conn.commit()


def db_connect() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def row_to_dict(row: sqlite3.Row) -> dict[str, Any]:
    services: list[str]
    try:
        services = json.loads(row["services_json"])
        if not isinstance(services, list):
            services = []
    except Exception:
        services = []
    return {
        "id": row["id"],
        "ref_id": row["ref_id"],
        "name": row["name"],
        "brand": row["brand"],
        "email": row["email"],
        "phone": row["phone"],
        "social_url": row["social_url"],
        "services": services,
        "budget": row["budget"],
        "timeline": row["timeline"],
        "brief": row["brief"],
        "source": row["source"],
        "status": row["status"],
        "notes": row["notes"],
        "created_at": row["created_at"],
        "updated_at": row["updated_at"],
    }


def generate_unique_ref(conn: sqlite3.Connection) -> str:
    for _ in range(15):
        num = secrets.randbelow(9000) + 1000
        ref_id = f"KM-{num}"
        exists = conn.execute("SELECT 1 FROM quote_queries WHERE ref_id = ?", (ref_id,)).fetchone()
        if not exists:
            return ref_id
    return f"KM-{secrets.token_hex(3).upper()}"


def check_rate_limit(ip: str, limit: int = 15, window_sec: int = 600) -> bool:
    now = time.time()
    with _rate_lock:
        timestamps = [t for t in _rate_buckets.get(ip, []) if now - t < window_sec]
        if len(timestamps) >= limit:
            _rate_buckets[ip] = timestamps
            return False
        timestamps.append(now)
        _rate_buckets[ip] = timestamps
        return True


def sign_session(ttl_seconds: int = 60 * 60 * 24 * 7) -> str:
    exp = int(time.time()) + ttl_seconds
    nonce = secrets.token_hex(8)
    payload = f"{exp}.{nonce}"
    sig = hmac.new(SECRET_KEY.encode("utf-8"), payload.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{payload}.{sig}"


def verify_session(token: str) -> bool:
    if not token or token.count(".") != 2:
        return False
    exp_str, nonce, sig = token.split(".", 2)
    try:
        exp = int(exp_str)
    except ValueError:
        return False
    if exp < int(time.time()):
        return False
    payload = f"{exp_str}.{nonce}"
    expected = hmac.new(SECRET_KEY.encode("utf-8"), payload.encode("utf-8"), hashlib.sha256).hexdigest()
    return hmac.compare_digest(sig, expected)


def _post_json(url: str, payload: dict[str, Any], headers: dict[str, str] | None = None) -> None:
    req_headers = {"Content-Type": "application/json", "User-Agent": "KengoMedia/1.0"}
    if headers:
        req_headers.update(headers)
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=req_headers, method="POST")
    with urllib.request.urlopen(req, timeout=8) as resp:
        resp.read()


def dispatch_notifications(quote: dict[str, Any]) -> None:
    """Send optional real-time alerts without blocking the HTTP response."""
    services_str = ", ".join(quote.get("services") or [])
    summary_text = (
        f"New Kengo Quote Query ({quote['ref_id']})\n"
        f"Brand: {quote['brand']}\n"
        f"Client: {quote['name']}\n"
        f"Email: {quote['email']}\n"
        f"Phone/WA: {quote['phone']}\n"
        f"Services: {services_str}\n"
        f"Budget: {quote['budget']}\n"
        f"Timeline: {quote.get('timeline') or 'N/A'}\n"
        f"Link: {quote.get('social_url') or 'N/A'}\n"
        f"Brief: {quote.get('brief') or 'N/A'}"
    )

    if WEBHOOK_URL:
        try:
            _post_json(WEBHOOK_URL, {"event": "quote_created", "quote": quote, "text": summary_text})
        except Exception as exc:
            print(f"[notify] webhook error: {exc}")

    if TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID:
        try:
            tg_url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
            _post_json(tg_url, {"chat_id": TELEGRAM_CHAT_ID, "text": summary_text})
        except Exception as exc:
            print(f"[notify] telegram error: {exc}")

    if RESEND_API_KEY and NOTIFY_EMAIL:
        try:
            _post_json(
                "https://api.resend.com/emails",
                {
                    "from": FROM_EMAIL,
                    "to": [NOTIFY_EMAIL],
                    "subject": f"[{quote['ref_id']}] New Quote Query — {quote['brand']}",
                    "text": summary_text,
                },
                headers={"Authorization": f"Bearer {RESEND_API_KEY}"},
            )
        except Exception as exc:
            print(f"[notify] resend error: {exc}")


class KengoHandler(BaseHTTPRequestHandler):
    server_version = "KengoMedia/1.0"

    def log_message(self, format: str, *args: Any) -> None:
        ts = datetime.now().strftime("%H:%M:%S")
        print(f"[{ts}] {self.address_string()} - {format % args}")

    def _client_ip(self) -> str:
        fwd = self.headers.get("X-Forwarded-For", "").split(",")[0].strip()
        return fwd or self.client_address[0]

    def _read_json(self, max_bytes: int = 32768) -> dict[str, Any] | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None
        if length <= 0 or length > max_bytes:
            return None
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
            return data if isinstance(data, dict) else None
        except Exception:
            return None

    def _send_json(self, status: int, payload: Any, extra_headers: dict[str, str] | None = None) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def _is_authenticated(self) -> bool:
        cookie_hdr = self.headers.get("Cookie", "")
        if not cookie_hdr:
            return False
        jar = http.cookies.SimpleCookie()
        try:
            jar.load(cookie_hdr)
        except Exception:
            return False
        morsel = jar.get("kengo_admin")
        return bool(morsel and verify_session(morsel.value))

    def _serve_file(self, file_path: Path, cache_control: str = "public, max-age=3600") -> None:
        try:
            resolved = file_path.resolve()
        except Exception:
            self._send_json(404, {"error": "Not found"})
            return
        if PUBLIC_DIR not in resolved.parents and resolved != PUBLIC_DIR:
            self._send_json(403, {"error": "Forbidden"})
            return
        if not resolved.is_file():
            self._send_json(404, {"error": "Not found"})
            return

        ctype, _ = mimetypes.guess_type(str(resolved))
        if resolved.suffix == ".html":
            ctype = "text/html; charset=utf-8"
        elif resolved.suffix == ".js":
            ctype = "application/javascript; charset=utf-8"
        elif resolved.suffix == ".css":
            ctype = "text/css; charset=utf-8"
        elif not ctype:
            ctype = "application/octet-stream"

        data = resolved.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", cache_control)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            self._send_json(200, {"ok": True, "service": "kengo-media"})
            return

        if path == "/api/admin/session":
            self._send_json(
                200,
                {
                    "authenticated": self._is_authenticated(),
                    "using_default_password": USING_DEFAULT_PASSWORD,
                    "notify_channels": get_notify_channels(),
                },
            )
            return

        if path == "/api/quotes/track":
            qs = urllib.parse.parse_qs(parsed.query)
            ref = (qs.get("ref") or [""])[0].strip().upper()
            if not ref:
                self._send_json(400, {"error": "Please enter a Reference ID."})
                return
            with _db_lock, db_connect() as conn:
                row = conn.execute(
                    "SELECT ref_id, brand, status, created_at FROM quote_queries WHERE ref_id = ?",
                    (ref,),
                ).fetchone()
            if not row:
                self._send_json(404, {"error": f"No quote found for {ref}."})
                return
            self._send_json(200, dict(row))
            return

        if path == "/api/quotes":
            if not self._is_authenticated():
                self._send_json(401, {"error": "Unauthorized"})
                return
            with _db_lock, db_connect() as conn:
                rows = conn.execute("SELECT * FROM quote_queries ORDER BY created_at DESC").fetchall()
            quotes = [row_to_dict(r) for r in rows]
            stats = {
                "total": len(quotes),
                "new": sum(1 for q in quotes if q["status"] == "new"),
                "contacted": sum(1 for q in quotes if q["status"] == "contacted"),
                "proposal_sent": sum(1 for q in quotes if q["status"] == "proposal_sent"),
                "won": sum(1 for q in quotes if q["status"] == "won"),
                "archived": sum(1 for q in quotes if q["status"] == "archived"),
            }
            self._send_json(200, {"quotes": quotes, "stats": stats})
            return

        if path == "/api/quotes/export.csv":
            if not self._is_authenticated():
                self._send_json(401, {"error": "Unauthorized"})
                return
            with _db_lock, db_connect() as conn:
                rows = conn.execute("SELECT * FROM quote_queries ORDER BY created_at DESC").fetchall()
            buf = io.StringIO()
            writer = csv.writer(buf)
            writer.writerow(
                [
                    "Ref ID",
                    "Status",
                    "Brand",
                    "Client Name",
                    "Email",
                    "WhatsApp / Phone",
                    "Instagram / Website",
                    "Services",
                    "Budget",
                    "Timeline",
                    "Project Brief",
                    "Internal Notes",
                    "Source",
                    "Created At",
                ]
            )
            for r in rows:
                d = row_to_dict(r)
                writer.writerow(
                    [
                        d["ref_id"],
                        d["status"],
                        d["brand"],
                        d["name"],
                        d["email"],
                        d["phone"],
                        d["social_url"],
                        ", ".join(d["services"]),
                        d["budget"],
                        d["timeline"],
                        d["brief"],
                        d["notes"],
                        d["source"],
                        d["created_at"],
                    ]
                )
            csv_bytes = buf.getvalue().encode("utf-8-sig")
            self.send_response(200)
            self.send_header("Content-Type", "text/csv; charset=utf-8")
            self.send_header("Content-Disposition", 'attachment; filename="kengo-quote-queries.csv"')
            self.send_header("Content-Length", str(len(csv_bytes)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(csv_bytes)
            return

        if path in {"/", "/index.html"}:
            self._serve_file(PUBLIC_DIR / "index.html", cache_control="no-cache")
            return

        if path in {"/admin", "/admin/", "/admin.html", "/quotes"}:
            self._serve_file(PUBLIC_DIR / "admin.html", cache_control="no-cache")
            return

        rel = path.lstrip("/")
        cache = "public, max-age=604800" if rel.startswith("assets/") else "public, max-age=3600"
        self._serve_file(PUBLIC_DIR / rel, cache_control=cache)

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/admin/login":
            data = self._read_json()
            if not data:
                self._send_json(400, {"error": "Invalid JSON body"})
                return
            pw = str(data.get("password") or "")
            if not hmac.compare_digest(pw, ADMIN_PASSWORD):
                self._send_json(401, {"error": "Incorrect admin passcode."})
                return
            token = sign_session()
            cookie = f"kengo_admin={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800"
            self._send_json(
                200,
                {
                    "authenticated": True,
                    "using_default_password": USING_DEFAULT_PASSWORD,
                    "notify_channels": get_notify_channels(),
                },
                extra_headers={"Set-Cookie": cookie},
            )
            return

        if path == "/api/admin/logout":
            cookie = "kengo_admin=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"
            self._send_json(200, {"authenticated": False}, extra_headers={"Set-Cookie": cookie})
            return

        if path == "/api/quotes":
            ip = self._client_ip()
            if not check_rate_limit(ip):
                self._send_json(429, {"error": "Too many requests. Please wait a few minutes or email hello@kengomedia.in."})
                return

            data = self._read_json()
            if not data:
                self._send_json(400, {"error": "Invalid request payload."})
                return

            # Honeypot anti-spam trap
            if str(data.get("company_website") or "").strip():
                self._send_json(201, {"ok": True, "ref_id": "KM-0000"})
                return

            name = str(data.get("name") or "").strip()[:120]
            brand = str(data.get("brand") or "").strip()[:140]
            email = str(data.get("email") or "").strip()[:160]
            phone = str(data.get("phone") or "").strip()[:60]
            social_url = str(data.get("social_url") or "").strip()[:240]
            budget = str(data.get("budget") or "₹50k – ₹1.5L/mo").strip()[:80]
            timeline = str(data.get("timeline") or "Immediately").strip()[:80]
            brief = str(data.get("brief") or "").strip()[:2500]
            source = str(data.get("source") or "web").strip()[:40]
            services_raw = data.get("services") or []
            if not isinstance(services_raw, list):
                services_raw = [str(services_raw)]
            services = [str(s).strip()[:80] for s in services_raw if str(s).strip()][:10]

            if not name or not brand or not email or not phone:
                self._send_json(400, {"error": "Name, brand, work email, and WhatsApp/phone are required."})
                return
            if not EMAIL_RE.match(email):
                self._send_json(400, {"error": "Please provide a valid email address."})
                return
            if not services:
                services = ["Custom Inquiry"]

            now_iso = datetime.now(timezone.utc).isoformat()
            with _db_lock, db_connect() as conn:
                ref_id = generate_unique_ref(conn)
                conn.execute(
                    """
                    INSERT INTO quote_queries (
                        ref_id, name, brand, email, phone, social_url,
                        services_json, budget, timeline, brief, source,
                        status, notes, client_ip, created_at, updated_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?, ?, ?)
                    """,
                    (
                        ref_id,
                        name,
                        brand,
                        email,
                        phone,
                        social_url,
                        json.dumps(services),
                        budget,
                        timeline,
                        brief,
                        source,
                        ip,
                        now_iso,
                        now_iso,
                    ),
                )
                conn.commit()
                row = conn.execute("SELECT * FROM quote_queries WHERE ref_id = ?", (ref_id,)).fetchone()

            quote_obj = row_to_dict(row)
            threading.Thread(target=dispatch_notifications, args=(quote_obj,), daemon=True).start()
            self._send_json(201, {"ok": True, "ref_id": ref_id, "quote": quote_obj})
            return

        self._send_json(404, {"error": "Not found"})

    def do_PATCH(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        if not path.startswith("/api/quotes/"):
            self._send_json(404, {"error": "Not found"})
            return
        if not self._is_authenticated():
            self._send_json(401, {"error": "Unauthorized"})
            return

        ref_id = urllib.parse.unquote(path[len("/api/quotes/"):]).strip().upper()
        data = self._read_json()
        if not data:
            self._send_json(400, {"error": "Invalid JSON body"})
            return

        status = str(data.get("status") or "").strip()
        notes = str(data.get("notes") or "").strip()[:3000]
        if status and status not in ALLOWED_STATUSES:
            self._send_json(400, {"error": "Invalid status value"})
            return

        now_iso = datetime.now(timezone.utc).isoformat()
        with _db_lock, db_connect() as conn:
            existing = conn.execute("SELECT * FROM quote_queries WHERE ref_id = ?", (ref_id,)).fetchone()
            if not existing:
                self._send_json(404, {"error": "Quote query not found"})
                return
            next_status = status or existing["status"]
            conn.execute(
                "UPDATE quote_queries SET status = ?, notes = ?, updated_at = ? WHERE ref_id = ?",
                (next_status, notes, now_iso, ref_id),
            )
            conn.commit()
            updated = conn.execute("SELECT * FROM quote_queries WHERE ref_id = ?", (ref_id,)).fetchone()

        self._send_json(200, {"ok": True, "quote": row_to_dict(updated)})

    def do_DELETE(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        if not path.startswith("/api/quotes/"):
            self._send_json(404, {"error": "Not found"})
            return
        if not self._is_authenticated():
            self._send_json(401, {"error": "Unauthorized"})
            return

        ref_id = urllib.parse.unquote(path[len("/api/quotes/"):]).strip().upper()
        with _db_lock, db_connect() as conn:
            cur = conn.execute("DELETE FROM quote_queries WHERE ref_id = ?", (ref_id,))
            conn.commit()
        if cur.rowcount == 0:
            self._send_json(404, {"error": "Quote query not found"})
            return
        self._send_json(200, {"ok": True})


def main() -> None:
    init_db()
    server = ThreadingHTTPServer((HOST, PORT), KengoHandler)
    print(f"Kengo Media server running on http://127.0.0.1:{PORT}")
    print(f"Queries Desk: http://127.0.0.1:{PORT}/admin")
    print(f"Database: {DB_PATH}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
