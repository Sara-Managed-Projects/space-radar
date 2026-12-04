"""scripts/check_links.py and scripts/check_releases.py (forge #94): report-only checks, held with a fake opener (no network)."""

import importlib.util
import io
import tempfile
import unittest
import urllib.error
from contextlib import redirect_stdout
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    spec = importlib.util.spec_from_file_location(name, ROOT / "scripts" / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


L = load("check_links")
C = load("check_releases")


class Answer:
    def __init__(self, status=200, final=None, body=b""):
        self.status, self.final, self.body = status, final, body

    def __enter__(self):
        return self

    def __exit__(self, *a):
        return False

    def geturl(self):
        return self.final

    def getcode(self):
        return self.status

    def read(self, n=-1):
        return self.body if n < 0 else self.body[:n]


def fake(table):
    """An opener: table maps (method, url) or url to a status int, ('redirect', final), bytes, or an exception."""
    seen = []

    def opener(req, timeout=None):
        url, method = req.full_url, req.get_method()
        seen.append((method, url, dict(req.header_items())))
        what = table.get((method, url), table.get(url, 404))
        if isinstance(what, BaseException):
            raise what
        if isinstance(what, tuple):
            return Answer(200, what[1])
        if isinstance(what, bytes):
            return Answer(200, url, what)
        if what >= 400:
            raise urllib.error.HTTPError(url, what, "no", {}, None)
        return Answer(what, url)

    opener.seen = seen
    return opener


class Quick(L.Polite):
    def __init__(self):
        super().__init__(0, sleep=lambda s: None)


LINKS_YAML = """version: 1
links:
  - {id: a, url: "https://ex.org/a"}
  - {id: b, url: "https://ex.org/b", embed: {url: "https://player.ex/e/1", watch: "https://ex.org/a"}}
"""
ASSETS_YAML = """version: 1
sources:
  - {id: s, url: "https://src.ex/", licence_url: "https://src.ex/terms", licence_also: {url: "https://law.ex/x"}}
  - {id: own, url: "https://src.ex/", licence_url: ""}
"""


class LinksTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        d = Path(self.tmp.name)
        (d / "links.yaml").write_text(LINKS_YAML)
        (d / "assets.yaml").write_text(ASSETS_YAML)
        self.rows = L.targets(None, d / "links.yaml", d / "assets.yaml")
        self.d = d

    def tearDown(self):
        self.tmp.cleanup()

    def run_check(self, table, rows=None):
        opener = fake(table)
        rows = self.rows if rows is None else rows
        return rows, L.check(rows, opener, parallel=2, polite=Quick()), opener

    def test_every_address_of_both_files_and_only_those(self):
        got = [(r["where"], r["field"], r["url"], r["licence"]) for r in self.rows]
        self.assertIn(("links.yaml[b]", "embed.url", "https://player.ex/e/1", False), got)
        self.assertIn(("asset_sources.yaml[s]", "licence_url", "https://src.ex/terms", True), got)
        self.assertIn(("asset_sources.yaml[s]", "licence_also.url", "https://law.ex/x", True), got)
        self.assertNotIn("", [g[2] for g in got])  # an empty licence_url is not an address
        only = L.targets("links", self.d / "links.yaml", self.d / "assets.yaml")
        self.assertEqual({r["where"].split("[")[0] for r in only}, {"links.yaml"})

    def test_the_real_registry_files_read(self):
        rows = L.targets()
        self.assertTrue(any(r["where"].startswith("links.yaml") for r in rows))
        self.assertTrue(any(r["licence"] for r in rows))
        self.assertTrue(all(r["url"].startswith("http") for r in rows))

    def test_all_fine_is_exit_0_and_one_line(self):
        table = {u: 200 for u in {r["url"] for r in self.rows}}
        rows, res, opener = self.run_check(table)
        lines, code = L.report(rows, res)
        self.assertEqual(code, 0)
        self.assertEqual(len(lines), 1)
        self.assertTrue(lines[0].startswith("links: 6 addresses, 6 ok"))
        # each distinct address once, HEAD only, with the project's User-Agent and no person in it
        self.assertEqual(len(opener.seen), 6)
        self.assertTrue(all(m == "HEAD" for m, _, _ in opener.seen))
        ua = opener.seen[0][2]["User-agent"]
        self.assertIn("space-radar", ua)
        self.assertNotIn("@", ua)

    def test_head_refused_falls_back_to_a_small_get(self):
        table = {u: 200 for u in {r["url"] for r in self.rows}}
        table[("HEAD", "https://ex.org/a")] = 405
        table[("GET", "https://ex.org/a")] = b"x" * 5000
        rows, res, opener = self.run_check(table)
        self.assertEqual(res["https://ex.org/a"][0], "ok")
        get = [h for m, u, h in opener.seen if m == "GET"]
        self.assertEqual(len(get), 1)
        self.assertEqual(get[0]["Range"], "bytes=0-1023")

    def test_dead_moved_refused_and_a_licence_page(self):
        table = {u: 200 for u in {r["url"] for r in self.rows}}
        table["https://ex.org/b"] = 404
        table["https://player.ex/e/1"] = urllib.error.URLError("name does not resolve")
        table["https://src.ex/terms"] = ("redirect", "https://other.ex/legal")
        table["https://src.ex/"] = ("redirect", "https://src.ex")  # the same place, slash or not
        table["https://law.ex/x"] = 403
        rows, res, _ = self.run_check(table)
        lines, code = L.report(rows, res)
        text = "\n".join(lines)
        self.assertEqual(code, 1)
        self.assertIn("dead: links.yaml[b] url https://ex.org/b: HTTP 404", text)
        self.assertIn("dead: links.yaml[b] embed.url https://player.ex/e/1: unreachable: name does not resolve", text)
        self.assertIn("licence page moved: asset_sources.yaml[s] licence_url https://src.ex/terms: now https://other.ex/legal", text)
        self.assertIn("refused: asset_sources.yaml[s] licence_also.url https://law.ex/x: HTTP 403  (not counted", text)
        self.assertNotIn("asset_sources.yaml[own]", text)
        self.assertTrue(lines[-1].endswith("2 dead, 1 moved, 1 refused: needs a look"), lines[-1])

    def test_refused_alone_is_still_exit_0(self):
        table = {u: 200 for u in {r["url"] for r in self.rows}}
        table["https://law.ex/x"] = 429
        rows, res, _ = self.run_check(table)
        self.assertEqual(L.report(rows, res)[1], 0)

    def test_moved_means_another_host_or_path(self):
        self.assertIsNone(L.moved_to("http://a.ex/p", "https://a.ex/p/"))
        self.assertIsNone(L.moved_to("https://a.ex/p?x=1", "https://A.ex/p?x=2"))
        self.assertEqual(L.moved_to("https://a.ex/p", "https://b.ex/p"), "https://b.ex/p")
        self.assertEqual(L.moved_to("https://a.ex/p", "https://a.ex/q"), "https://a.ex/q")

    def test_one_host_waits_the_delay_between_requests(self):
        t = [0.0]
        slept = []
        p = L.Polite(2.0, clock=lambda: t[0], sleep=lambda s: slept.append(s))
        p.wait("h"); p.done("h")
        t[0] = 0.5
        p.wait("h")
        self.assertEqual(slept, [1.5])
        p.wait("other")
        self.assertEqual(slept, [1.5])

    def test_limit_and_only_through_main(self):
        table = {}
        out = io.StringIO()
        with redirect_stdout(out):
            code = L.main(["--only", "links", "--limit", "2", "--delay", "0"], opener=fake(table))
        self.assertEqual(code, 1)  # the fake answers 404 to everything
        self.assertIn("links: 2 addresses, 0 ok, 2 dead", out.getvalue().splitlines()[-1])


SHOWERS = """peaks_from:
  "2026": "IMO Meteor Shower Calendar 2026"
  "2027": "IMO Meteor Shower Calendar 2027 (cal2027.pdf)"
  "2028": "computed from the IMO 2027 solar longitudes"
"""


class ReleasesTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        r = self.root = Path(self.tmp.name)
        (r / "registry").mkdir()
        (r / "scripts").mkdir()
        (r / "registry/asset_sources.yaml").write_text(
            "sources:\n  - {id: hyg-database, name: 'HYG Stellar Database v4.4 (astronexus)'}\n")
        (r / "registry/showers.yaml").write_text(SHOWERS)
        (r / "scripts/build_deep_catalogue.py").write_text('READ_ON = "2026-10-28"\n')
        (r / "scripts/build-eclipse-places.mjs").write_text("// populated places, version 5.1.2 (public domain)\n")

    def tearDown(self):
        self.tmp.cleanup()

    def table(self, hyg="hyg_v44.csv.gz", ngc=("v20260501", "2026-05-01T06:47:17Z"), ne="v5.1.2", imo=()):
        t = {
            C.HYG_API: f'[{{"name": "LICENSE"}}, {{"name": "{hyg}"}}]'.encode(),
            C.OPENNGC_API: f'{{"tag_name": "{ngc[0]}", "published_at": "{ngc[1]}"}}'.encode(),
            C.NE_API: f'{{"tag_name": "{ne}"}}'.encode(),
        }
        for y in imo:
            t[("HEAD", C.IMO_PDF.format(year=y))] = 200
        return t

    def run_main(self, table):
        out = io.StringIO()
        with redirect_stdout(out):
            code = C.main([], opener=fake(table), root=self.root)
        return code, out.getvalue()

    def test_the_repositorys_own_records_read(self):
        self.assertEqual(C.hyg_have(), "4.4")
        self.assertRegex(C.openngc_have(), r"^\d{4}-\d\d-\d\d$")
        self.assertRegex(C.ne_have(), r"^\d+\.\d+\.\d+$")
        self.assertGreaterEqual(C.imo_have(), 2027)

    def test_all_current_is_exit_0(self):
        code, out = self.run_main(self.table())
        self.assertEqual(code, 0, out)
        self.assertIn("HYG: current: v4.4", out)
        self.assertIn("Natural Earth: current: v5.1.2", out)
        self.assertIn("IMO meteor-shower calendar: current: the 2027 calendar", out)
        self.assertTrue(out.strip().splitlines()[-1].endswith("4 catalogues, all current"))

    def test_newer_releases_are_said_with_ours(self):
        code, out = self.run_main(self.table(hyg="hyg_v45.csv.gz", ngc=("v20261201", "2026-12-01T00:00:00Z"),
                                             ne="v5.2.0", imo=(2028,)))
        self.assertEqual(code, 1)
        self.assertIn("HYG: newer release available: v4.5 (we have v4.4)", out)
        self.assertIn("OpenNGC: newer release available: v20261201 of 2026-12-01 (we have master as read on 2026-10-28)", out)
        self.assertIn("Natural Earth: newer release available: v5.2.0 (we have v5.1.2)", out)
        self.assertIn("IMO meteor-shower calendar: newer release available: the 2028 calendar (we have 2027)", out)
        self.assertIn("needs a look: HYG, OpenNGC, Natural Earth, IMO meteor-shower calendar", out)

    def test_versions_compare_as_numbers(self):
        code, out = self.run_main(self.table(ne="v5.10.0", hyg="hyg_v410.csv.gz"))
        self.assertIn("Natural Earth: newer release available: v5.10.0", out)
        self.assertIn("HYG: newer release available: v4.10", out)

    def test_an_upstream_that_cannot_be_asked_is_said_not_ok(self):
        t = self.table()
        t[C.NE_API] = 503
        t[C.HYG_API] = urllib.error.URLError("timed out")
        code, out = self.run_main(t)
        self.assertEqual(code, 1)
        self.assertIn("Natural Earth: could not look: " + C.NE_API + ": HTTP 503", out)
        self.assertIn("HYG: could not look: " + C.HYG_API + ": unreachable: timed out", out)
        self.assertIn("OpenNGC: current", out)

    def test_a_missing_record_is_said(self):
        (self.root / "scripts/build-eclipse-places.mjs").write_text("// no version here\n")
        code, out = self.run_main(self.table())
        self.assertEqual(code, 1)
        self.assertIn("Natural Earth: could not look: scripts/build-eclipse-places.mjs: no 'version X.Y.Z'", out)


if __name__ == "__main__":
    unittest.main()
