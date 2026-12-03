#!/usr/bin/env python3
"""Open every address in registry/links.yaml and registry/asset_sources.yaml and say which need a look (forge #94).

    python3 scripts/check_links.py                    # all of them, 4 at a time
    python3 scripts/check_links.py --only links       # links.yaml only (or: assets)
    python3 scripts/check_links.py --limit 5          # the first 5 addresses (a quick look)

REPORT ONLY. It changes no file. It prints one line per address that needs a look and a summary line last, and exits
1 when any address is dead or moved, 0 when all answered where they were. The internal data-jobs runner runs it monthly
(the `links-and-licences` report row) and sends the last lines to the ops topic.

WHAT IT OPENS. From links.yaml each row's `url` and, for a row with `embed:`, the player's `url` and `watch`. From
asset_sources.yaml each row's landing page `url`, its licence page `licence_url` and `licence_also.url`. An address that
several rows share is opened once and reported for each.

HOW. A HEAD request; when the host refuses HEAD or answers it with an error, one GET asking for the first kilobyte only
(Range: bytes=0-1023), read no further. A clear User-Agent naming the project, a timeout, at most --parallel requests at
once and a polite pause (--delay) between two requests to the same host.

WHAT IT SAYS.
  dead     an HTTP 4xx or 5xx (other than the three below), or no answer at all (a name that does not resolve, a timeout)
  moved    the address now redirects to another host or another path (http to https on the same path is not a move)
  refused  HTTP 401, 403 or 429: the host turns away scripts (jpl.nasa.gov answers curl 403), which says nothing about
           the page; listed so a person can open it by hand, not counted against the exit code
For a licence page the words are "licence page dead" or "licence page moved": the quote in `licence_read` was read
there, so a page that no longer answers means the licence has to be read again.

NOT HERE: the age of the `checked:` stamps of links.yaml (scripts/check_registry.py reports those), and whether a
`licence_read` sentence is still word for word on its page.
"""
from __future__ import annotations

import argparse
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
LINKS = ROOT / "registry" / "links.yaml"
ASSETS = ROOT / "registry" / "asset_sources.yaml"
UA = "space-radar-link-check/1.0 (+https://github.com/Sara-Managed-Projects/space-radar)"
REFUSED = (401, 403, 429)


def targets(only: str | None = None, links_path: Path = LINKS, assets_path: Path = ASSETS) -> list[dict]:
    """[{where, field, url, licence}] in file order: where is 'links.yaml[id]' or 'asset_sources.yaml[id]'."""
    out = []
    if only in (None, "links"):
        doc = yaml.safe_load(links_path.read_text(encoding="utf-8")) or {}
        for row in doc.get("links") or []:
            where = f"links.yaml[{row.get('id', '?')}]"
            out.append({"where": where, "field": "url", "url": row.get("url"), "licence": False})
            embed = row.get("embed") or {}
            for k in ("url", "watch"):
                out.append({"where": where, "field": f"embed.{k}", "url": embed.get(k), "licence": False})
    if only in (None, "assets"):
        doc = yaml.safe_load(assets_path.read_text(encoding="utf-8")) or {}
        for row in doc.get("sources") or []:
            where = f"asset_sources.yaml[{row.get('id', '?')}]"
            out.append({"where": where, "field": "url", "url": row.get("url"), "licence": False})
            out.append({"where": where, "field": "licence_url", "url": row.get("licence_url"), "licence": True})
            also = row.get("licence_also") or {}
            out.append({"where": where, "field": "licence_also.url", "url": also.get("url"), "licence": True})
    return [t for t in out if isinstance(t["url"], str) and t["url"].startswith(("http://", "https://"))]


def _place(url: str) -> tuple[str, str]:
    p = urllib.parse.urlsplit(url)
    return (p.hostname or "").lower(), p.path.rstrip("/") or "/"


def moved_to(url: str, final: str | None) -> str | None:
    """The new address when the request ended on another host or path, else None."""
    if not final or _place(final) == _place(url):
        return None
    return final


class Polite:
    """At most one request at a time to a host, and `delay` seconds between two of them."""

    def __init__(self, delay: float, clock=time.monotonic, sleep=time.sleep):
        self.delay, self.clock, self.sleep = delay, clock, sleep
        self.locks: dict[str, threading.Lock] = {}
        self.last: dict[str, float] = {}
        self.guard = threading.Lock()

    def lock(self, host: str) -> threading.Lock:
        with self.guard:
            return self.locks.setdefault(host, threading.Lock())

    def wait(self, host: str) -> None:
        last = self.last.get(host)
        if last is not None:
            gap = self.delay - (self.clock() - last)
            if gap > 0:
                self.sleep(gap)

    def done(self, host: str) -> None:
        self.last[host] = self.clock()


def probe(url: str, opener=urllib.request.urlopen, timeout: float = 20.0) -> dict:
    """{'status': int|None, 'final': str|None, 'error': str|None}. HEAD first, then a GET of the first kilobyte."""
    last = {"status": None, "final": None, "error": "no answer"}
    for method in ("HEAD", "GET"):
        headers = {"User-Agent": UA, "Accept": "*/*"}
        if method == "GET":
            headers["Range"] = "bytes=0-1023"
        req = urllib.request.Request(url, headers=headers, method=method)
        try:
            with opener(req, timeout=timeout) as r:
                if method == "GET":
                    r.read(1024)
                return {"status": getattr(r, "status", None) or r.getcode(), "final": r.geturl(), "error": None}
        except urllib.error.HTTPError as e:
            last = {"status": e.code, "final": getattr(e, "filename", None), "error": f"HTTP {e.code}"}
        except (urllib.error.URLError, OSError, ValueError) as e:
            reason = getattr(e, "reason", None) or e
            last = {"status": None, "final": None, "error": f"unreachable: {reason}"}
    return last


def verdict(url: str, answer: dict) -> tuple[str, str]:
    """('ok' | 'dead' | 'moved' | 'refused', detail)."""
    status = answer.get("status")
    if status is None:
        return "dead", answer.get("error") or "no answer"
    if status in REFUSED:
        return "refused", f"HTTP {status}"
    if status >= 400:
        return "dead", f"HTTP {status}"
    new = moved_to(url, answer.get("final"))
    if new:
        return "moved", f"now {new}"
    return "ok", f"HTTP {status}"


def check(rows: list[dict], opener=urllib.request.urlopen, parallel: int = 4, delay: float = 1.0,
          timeout: float = 20.0, polite: Polite | None = None) -> dict[str, tuple[str, str]]:
    """{url: (verdict, detail)} for every distinct address in rows."""
    polite = polite or Polite(delay)
    urls = list(dict.fromkeys(r["url"] for r in rows))

    def one(url: str) -> tuple[str, tuple[str, str]]:
        host = _place(url)[0]
        with polite.lock(host):
            polite.wait(host)
            try:
                answer = probe(url, opener, timeout)
            finally:
                polite.done(host)
        return url, verdict(url, answer)

    with ThreadPoolExecutor(max_workers=max(1, parallel)) as pool:
        return dict(pool.map(one, urls))


def report(rows: list[dict], results: dict[str, tuple[str, str]]) -> tuple[list[str], int]:
    """(lines, exit code). One line per row that needs a look, then the summary line."""
    lines, counts = [], {"ok": 0, "dead": 0, "moved": 0, "refused": 0}
    for url, (v, _) in results.items():
        counts[v] += 1
    for r in rows:
        v, detail = results[r["url"]]
        if v == "ok":
            continue
        word = f"licence page {v}" if r["licence"] and v in ("dead", "moved") else v
        tail = "  (not counted: the host refuses scripts; open it by hand)" if v == "refused" else ""
        lines.append(f"{word}: {r['where']} {r['field']} {r['url']}: {detail}{tail}")
    bad = counts["dead"] + counts["moved"]
    lines.append(f"links: {len(results)} addresses, {counts['ok']} ok, {counts['dead']} dead, {counts['moved']} moved, "
                 f"{counts['refused']} refused" + (": needs a look" if bad else ""))
    return lines, 1 if bad else 0


def main(argv=None, opener=urllib.request.urlopen) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--only", choices=("links", "assets"))
    ap.add_argument("--limit", type=int, help="open only the first N distinct addresses")
    ap.add_argument("--parallel", type=int, default=4, help="requests at once (default 4)")
    ap.add_argument("--delay", type=float, default=1.0, help="seconds between two requests to one host (default 1)")
    ap.add_argument("--timeout", type=float, default=20.0, help="seconds to wait for one answer (default 20)")
    a = ap.parse_args(argv)
    rows = targets(a.only)
    if a.limit is not None:
        keep = set(list(dict.fromkeys(r["url"] for r in rows))[:max(0, a.limit)])
        rows = [r for r in rows if r["url"] in keep]
    results = check(rows, opener, a.parallel, a.delay, a.timeout)
    lines, code = report(rows, results)
    print("\n".join(lines), flush=True)
    return code


if __name__ == "__main__":
    sys.exit(main())
