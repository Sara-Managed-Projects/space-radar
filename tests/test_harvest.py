#!/usr/bin/env python3
"""The harvester, tested the way its guards will be trusted: by breaking them.

Spec 0003 (amendment 1). Five things, in the order a reviewer should doubt them:

  1. Every parser, against what its source REALLY sends -- fixtures under tests/fixtures/harvest/
     are captured answers, trimmed only where CAPTURED.json says so. A parser written from the
     implementation passes forever and documents the wrong thing; these were written from the
     bodies.
  2. The never-worse guard at its edges: zero refused, 49 % refused, 50 % accepted.
  3. The clock: `valid_until = fetched_at + refresh`, the Cache-Control values from the contract.
  4. The two quirks the design names: CelesTrak's "has not updated since" 200/403 text is
     `not-modified`, never an error; a `secret:NAME` row without NAME is `skipped`, never failed.
  5. One whole run into a directory, through the real registry mirror, yielding an index.json
     that matches the contract key for key -- and a second run through the CLI that touches no
     network because nothing is due.

Nothing here reaches the network. The transport is injected; CelesTrak allows one download per
file per two hours and a test suite that spent it would be a test suite nobody could run twice.

Run: python3 tests/test_harvest.py
"""

from __future__ import annotations

import base64
import json
import os
import subprocess
import sys
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from harvest import fetch, parsers, registry  # noqa: E402
from harvest import snapshot as snap  # noqa: E402
from harvest.run import ForceError, check_force, expand_url, run  # noqa: E402

FIXTURES = ROOT / "tests" / "fixtures" / "harvest"
NOW = snap.parse_iso("2026-09-08T00:00:00Z")

# What each captured body holds. A parser that disagrees with the body is wrong, not the body.
EXPECTED_COUNTS = {
    "celestrak_gp": 1,
    "celestrak_satcat": 15,
    "ll2": 2,
    "ll2_events": 2,
    "jpl_sbdb": 3,        # `count` in the body says 42293; the parser counts rows
    "jpl_cad": 15,
    "esa_neocc": 8,
    "mpc_comets": 5,
    "horizons": 1,        # two ids, one of which Horizons answered "No such record"
    "dsn_now": 14,
    "swpc": 81,
    "swpc_ovation": 10,
    "wind": 12,
    "sea_grid": 48,       # 56 points round Florida, 8 of them land: cells with a value are counted
    "eonet": 4,
    "swpc_solar_regions": 11,
    "swpc_edited_events": 16,
    "donki_cme_analysis": 7,
    "wikidata": 3,
    "space_track_tip": 1,  # documented shape, not a capture -- CAPTURED.json says so
    "nasa_exoplanet_archive": 12,
    "gdacs_tc": 20,
    "ll2_crew": 15,       # LL2's flag, Starman and four who had landed included; the page joins
    "ll2_stations": 7,    # vehicles docked now, over two stations
    "ll2_previous": 6,
    "sdo_aia": 1,          # one picture: the Sun of the day (internal spec 0076 W1-d)
    "gibs_clouds": 1,      # 0078 r14-data: one satellite's picture in the fixture (a run saves up to three)
    "nowcoast_lightning": 1,  # 0078 r14-data: the newest 15-minute picture
    "celestrak_socrates": 20,  # research train (ops): the first twenty close approaches of a SOCRATES sort-maxProb.csv
    "gcat_launch": 11,    # forge #551: 20 rows of GCAT's launch list, 11 of them orbital (O*) or deep-space (D*) attempts
}

CELESTRAK_TEXT = "GP data has not updated since your last successful download"


def fixture(parser: str):
    path = next(FIXTURES.glob(parser + ".*"))
    text = path.read_text(encoding="utf-8")
    if path.suffix == ".json":
        return json.loads(text), text, "application/json"
    ct = {"xml": "text/xml", "csv": "text/csv", "txt": "text/plain; charset=UTF-8"}[path.suffix[1:]]
    return text, text, ct


def response(url, status=200, text="", content_type="application/json", etag=None) -> fetch.Response:
    body = text.encode("utf-8")
    return fetch.Response(url=url, status=status, body=body, content_type=content_type, etag=etag,
                          last_modified=None, duration_ms=1)


class Fetcher:
    """A transport that answers from a table and remembers what it was asked."""

    def __init__(self, answer):
        self.answer = answer  # callable(url, headers, etag, since) -> Response, or raises
        self.calls = []

    def __call__(self, url, *, headers=None, etag=None, since=None, **_):
        self.calls.append({"url": url, "headers": headers or {}, "etag": etag, "since": since})
        return self.answer(url, headers or {}, etag, since)


class RecordingStore(snap.DirStore):
    def __init__(self, root):
        super().__init__(root)
        self.writes = []

    def write(self, key, data, *, content_type, cache_control):
        self.writes.append((key, content_type, cache_control, len(data)))
        super().write(key, data, content_type=content_type, cache_control=cache_control)


def source(**over) -> registry.Source:
    base = dict(id="test-source", url="https://example.test/data", auth="none", refresh="3h",
                freshness_max="48h", parser="celestrak_gp", outputs=("test.json",))
    base.update(over)
    return registry.Source(**base)


GP3 = json.dumps([
    {"OBJECT_NAME": "A", "EPOCH": "2026-09-07T00:00:00", "MEAN_MOTION": 15.5, "NORAD_CAT_ID": 1},
    {"OBJECT_NAME": "B", "EPOCH": "2026-09-07T00:00:00", "MEAN_MOTION": 15.5, "NORAD_CAT_ID": 2},
    {"OBJECT_NAME": "C", "EPOCH": "2026-09-07T00:00:00", "MEAN_MOTION": 15.5, "NORAD_CAT_ID": 3},
])


def gp(n: int) -> str:
    return json.dumps([{"OBJECT_NAME": f"S{i}", "EPOCH": "2026-09-07T00:00:00", "MEAN_MOTION": 15.5,
                        "NORAD_CAT_ID": i} for i in range(1, n + 1)])


# --- 1. parsers ---------------------------------------------------------------------------------


class Parsers(unittest.TestCase):
    def test_every_registry_parser_has_a_module_and_a_fixture(self):
        names = {s.parser for s in registry.load()}
        for name in sorted(names):
            with self.subTest(parser=name):
                parsers.load(name)
                self.assertTrue(list(FIXTURES.glob(name + ".*")), f"no fixture for parser {name}")
                self.assertIn(name, EXPECTED_COUNTS)

    def test_counts_match_the_captured_bodies(self):
        for name, want in EXPECTED_COUNTS.items():
            with self.subTest(parser=name):
                body, _, _ = fixture(name)
                mod = parsers.load(name)
                if hasattr(mod, "validate"):
                    mod.validate(body)
                self.assertEqual(mod.count(body), want)

    def test_every_parser_refuses_a_body_that_is_not_its_source(self):
        for name in EXPECTED_COUNTS:
            with self.subTest(parser=name):
                mod = parsers.load(name)
                with self.assertRaises(ValueError):
                    mod.count(42)

    def test_a_parser_that_does_not_exist_is_named(self):
        with self.assertRaises(parsers.ParserMissing) as cm:
            parsers.load("no_such_parser")
        self.assertIn("no_such_parser", str(cm.exception))

    def test_horizons_names_the_ids_that_came_back_empty(self):
        body, _, _ = fixture("horizons")
        self.assertEqual(parsers.load("horizons").missing(body), ["-999999"])

    def test_horizons_pack_keeps_what_the_page_reads(self):
        # perf review, 11 Dec 2026: the deep-space snapshot was 957 KB compressed on the map's first visit; pack() keeps
        # the centre line, the column line and the rows, to 1 m and 1 mm/s, and nothing the page does not read.
        hz = parsers.load("horizons")
        real = json.loads((ROOT / "tests" / "fixtures" / "horizons" / "ut-and-tdb.json").read_text(encoding="utf-8"))
        packed = json.loads((ROOT / "tests" / "fixtures" / "horizons" / "ut-and-tdb.packed.json").read_text(encoding="utf-8"))
        for k in ("ut", "tdb"):
            p = hz.pack_text(real[k])
            self.assertEqual(p, packed[k], f"tests/fixtures/horizons/ut-and-tdb.packed.json is stale ({k})")
            self.assertEqual(hz.rows(p), hz.rows(real[k]))
            self.assertEqual(hz.pack_text(p), p, "packing twice changes nothing")
            self.assertLess(len(p), len(real[k]) * 0.6)
            self.assertIn("Center body name: Mars (499)", p)
            self.assertRegex(p, r"(?m)^\s*JD(UT|TDB)\s*,\s*Calendar Date")
            self.assertNotIn("Revised:", p)
        body, _, _ = fixture("horizons")
        packed_body = hz.pack(body)
        self.assertEqual(hz.missing(packed_body), ["-999999"], "a reply Horizons refused is kept whole")
        self.assertEqual(hz.count(packed_body), hz.count(body))

    def test_celestrak_text_is_recognised(self):
        gp_mod = parsers.load("celestrak_gp")
        self.assertTrue(gp_mod.not_modified(CELESTRAK_TEXT))
        self.assertFalse(gp_mod.not_modified("[]"))
        self.assertFalse(gp_mod.not_modified("Forbidden"))


# --- 1b. the one parser that packs (the ocean currents overlay) ----------------------------------------


class SeaGrid(unittest.TestCase):
    """MEASURED 2026-10-12: the currents' table is 4.4 MB for 64 800 rows, nearly all of it coordinates."""

    def test_the_florida_current_is_packed_as_the_source_gave_it(self):
        body, _, _ = fixture("sea_grid")
        g = parsers.load("sea_grid").pack(body)
        self.assertEqual((g["grid"], g["time"], g["lat0"], g["lon0"], g["stepDeg"], g["nLat"], g["nLon"], g["cells"]),
                         ("sea-grid/1", "2026-10-10T00:00:00Z", 24.125, -82.875, 1.0, 7, 8, 48))
        v = [row.split(",") for row in g["fields"]["v_current"]["rows"]]
        u = [row.split(",") for row in g["fields"]["u_current"]["rows"]]
        self.assertEqual(g["fields"]["v_current"]["scale"], 100)
        # Row 0 is the southernmost latitude whatever order the server sent; column 3 is 79.875 W,
        # where the Florida Current runs north at more than a metre a second between Florida and the Bahamas.
        self.assertEqual([v[j][3] for j in (3, 4, 5, 6)], ["125", "122", "129", "124"])
        # Land is nothing at all, in both components, and never a zero.
        self.assertEqual((u[3][1], v[3][1], u[3][2], v[3][2]), ("", "", "", ""))
        self.assertEqual(sum(1 for row in u for x in row if x != ""), 48)
        by_place = {(r[1], r[2]): r for r in body["table"]["rows"]}
        self.assertEqual(int(u[0][2]), round(by_place[(24.125, -80.875)][3] * 100))

    def test_a_grid_that_is_not_whole_or_not_one_day_is_refused(self):
        mod = parsers.load("sea_grid")
        body, _, _ = fixture("sea_grid")
        short = json.loads(json.dumps(body)); short["table"]["rows"].pop()
        two = json.loads(json.dumps(body)); two["table"]["rows"][0][0] = "2026-10-09T00:00:00Z"
        twice = json.loads(json.dumps(body)); twice["table"]["rows"][1] = list(twice["table"]["rows"][0])
        other = json.loads(json.dumps(body)); other["table"]["columnNames"][3] = "chlorophyll"
        for bad in (short, two, twice, other):
            with self.assertRaises(ValueError):
                mod.pack(bad)
        # One component alone has no direction: the cell is no data, and is not counted.
        half = json.loads(json.dumps(body)); half["table"]["rows"][0][4] = None
        self.assertEqual(mod.count(half), 47)
        self.assertEqual(mod.pack(half)["cells"], 47)

    def test_the_run_saves_the_packed_grid_and_counts_what_the_source_sent(self):
        _, text, ct = fixture("sea_grid")
        with tempfile.TemporaryDirectory() as tmp:
            store = snap.DirStore(tmp)
            src = source(id="ocean-currents", parser="sea_grid", refresh="24h", outputs=("ocean-currents.json",))
            doc = run(store, [src], now=NOW, fetcher=Fetcher(lambda url, *_: response(url, text=text, content_type=ct)), log=lambda _l: None)
            e = doc["snapshots"]["ocean-currents"]
            self.assertEqual((e["status"], e["items"], e["bytes"]), ("ok", 48, len(text.encode("utf-8"))))
            saved = snap.read_snapshot(store, "ocean-currents")
            self.assertEqual(saved["source"], "ocean-currents")
            self.assertEqual(saved["body"]["grid"], "sea-grid/1")
            self.assertNotIn("table", saved["body"])
            self.assertLess(len(json.dumps(saved["body"])), len(text) // 4)


# --- 2. the guard ---------------------------------------------------------------------------------


class Guard(unittest.TestCase):
    def test_zero_is_refused(self):
        self.assertFalse(snap.accept(0, None)[0])
        self.assertFalse(snap.accept(0, 100)[0])

    def test_under_half_is_refused(self):
        ok, reason = snap.accept(49, 100)
        self.assertFalse(ok)
        self.assertIn("49", reason)
        self.assertIn("100", reason)

    def test_half_is_accepted(self):
        self.assertTrue(snap.accept(50, 100)[0])
        self.assertTrue(snap.accept(100, 100)[0])
        self.assertTrue(snap.accept(1, None)[0])

    def test_no_previous_accepts_anything_positive(self):
        self.assertTrue(snap.accept(1, 0)[0])


# --- 3. the clock ---------------------------------------------------------------------------------


class Clock(unittest.TestCase):
    def test_durations(self):
        self.assertEqual(registry.parse_duration("15m"), 900)
        self.assertEqual(registry.parse_duration("3h"), 10800)
        self.assertEqual(registry.parse_duration("24h"), 86400)
        self.assertEqual(registry.parse_duration("168h"), 604800)
        for bad in ("", "3", "h", "3 h", "sometimes", "3.5h"):
            with self.assertRaises(registry.RegistryError):
                registry.parse_duration(bad)

    def test_valid_until_is_fetched_at_plus_refresh(self):
        self.assertEqual(snap.iso(snap.valid_until(NOW, 10800)), "2026-09-08T03:00:00Z")
        self.assertEqual(snap.iso(snap.valid_until(NOW, 604800)), "2026-09-15T00:00:00Z")

    def test_cache_control_values_from_the_contract(self):
        self.assertEqual(snap.INDEX_CACHE_CONTROL, "public, max-age=60, s-maxage=300, stale-while-revalidate=600")
        self.assertEqual(snap.snapshot_cache_control(NOW + timedelta(hours=3), NOW), "public, max-age=10800, s-maxage=300")
        self.assertEqual(snap.snapshot_cache_control(NOW + timedelta(seconds=5), NOW), "public, max-age=60, s-maxage=300")
        self.assertEqual(snap.snapshot_cache_control(NOW - timedelta(hours=1), NOW), "public, max-age=60, s-maxage=300")

    def test_iso_shape(self):
        self.assertEqual(snap.iso(NOW), "2026-09-08T00:00:00Z")
        self.assertEqual(fetch.http_date("2026-09-08T00:00:00Z"), "Tue, 08 Sep 2026 00:00:00 GMT")


class UrlBuilding(unittest.TestCase):
    def test_with_params_encodes_and_keeps_an_existing_query(self):
        self.assertEqual(fetch.with_params("https://x.org/a", {}), "https://x.org/a")
        # a space becomes %20, an ampersand %26
        self.assertEqual(fetch.with_params("https://x.org/a", {"a": "1 2", "b": "x&y"}), "https://x.org/a?a=1%202&b=x%26y")
        self.assertEqual(fetch.with_params("https://x.org/a?z=1", {"a": "1"}), "https://x.org/a?z=1&a=1")

    def test_expand_url_rounds_the_hour_down_to_a_multiple_of_three_in_utc(self):
        url = "https://e.org/wind_{hour3}.json"
        for hour, minute, want in ((0, 41, "00"), (2, 41, "00"), (5, 41, "03"), (23, 59, "21")):
            self.assertEqual(
                expand_url(url, datetime(2026, 10, 9, hour, minute, tzinfo=timezone.utc)),
                f"https://e.org/wind_2026-10-09T{want}:00:00Z.json",
            )
        # another offset is converted to UTC first: 23:59 at +02:00 is 21:59 UTC
        self.assertEqual(
            expand_url("https://e.org/{hour3}", datetime(2026, 10, 9, 23, 59, tzinfo=timezone(timedelta(hours=2)))),
            "https://e.org/2026-10-09T21:00:00Z",
        )
        # no placeholder: the url comes back unchanged
        self.assertEqual(expand_url("https://e.org/x.json", datetime(2026, 10, 9, 5, tzinfo=timezone.utc)), "https://e.org/x.json")


# --- 4. the quirks ---------------------------------------------------------------------------------


class Quirks(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = RecordingStore(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def first_run(self, src=None, body=GP3, etag='"abc"'):
        src = src or source()
        f = Fetcher(lambda url, h, e, s: response(url, text=body, etag=etag))
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(doc["snapshots"][src.id]["status"], "ok")
        return src, doc

    def test_celestrak_200_text_is_not_modified(self):
        src, _ = self.first_run()
        later = NOW + timedelta(hours=4)
        f = Fetcher(lambda url, h, e, s: response(url, text=CELESTRAK_TEXT, content_type="text/plain"))
        doc = run(self.store, [src], now=later, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "not-modified")
        self.assertIsNone(e["last_error"])
        self.assertEqual(e["items"], 3)
        self.assertEqual(e["fetched_at"], "2026-09-08T00:00:00Z", "fetched_at is when the bytes arrived")
        self.assertEqual(e["valid_until"], "2026-09-08T07:00:00Z", "confirmed current: validity extended")
        snapshot = json.loads((Path(self.tmp.name) / "test-source.json").read_text())
        self.assertEqual(len(snapshot["body"]), 3, "the previous body stays")
        self.assertEqual(snapshot["valid_until"], "2026-09-08T07:00:00Z")

    def test_celestrak_403_text_is_not_modified_too(self):
        src, _ = self.first_run()
        f = Fetcher(lambda url, h, e, s: response(url, status=403, text=CELESTRAK_TEXT, content_type="text/html"))
        doc = run(self.store, [src], now=NOW + timedelta(hours=4), fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(doc["snapshots"][src.id]["status"], "not-modified")

    def test_http_304_is_not_modified_and_the_etag_was_sent(self):
        src, _ = self.first_run(etag='"v1"')
        f = Fetcher(lambda url, h, e, s: response(url, status=304, text=""))
        doc = run(self.store, [src], now=NOW + timedelta(hours=4), fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(doc["snapshots"][src.id]["status"], "not-modified")
        self.assertEqual(f.calls[0]["etag"], '"v1"')
        self.assertEqual(f.calls[0]["since"], "2026-09-08T00:00:00Z")

    def test_not_modified_without_a_snapshot_is_an_error_that_resets(self):
        src = source()
        f = Fetcher(lambda url, h, e, s: response(url, text=CELESTRAK_TEXT, content_type="text/plain"))
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "error")
        self.assertIn("no previous snapshot", e["last_error"])
        self.assertIsNone(e["valid_until"], "so the next run fetches fresh")

    def test_secret_row_is_skipped_not_failed(self):
        src = source(auth="secret:HARVEST_TEST_SECRET")
        f = Fetcher(lambda url, h, e, s: self.fail("must not fetch without the secret"))
        doc = run(self.store, [src], now=NOW, fetcher=f, env={}, sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "skipped")
        self.assertIn("HARVEST_TEST_SECRET", e["last_error"])
        self.assertEqual(f.calls, [])

    def test_secret_row_with_the_secret_is_not_skipped(self):
        src = source(auth="secret:HARVEST_TEST_SECRET")
        f = Fetcher(lambda url, h, e, s: response(url, text=GP3))
        doc = run(self.store, [src], now=NOW, fetcher=f, env={"HARVEST_TEST_SECRET": "x"},
                  sleep=lambda s: None, log=lambda s: None)
        self.assertNotEqual(doc["snapshots"][src.id]["status"], "skipped")

    def test_disabled_row_is_skipped(self):
        src = source(enabled=False)
        f = Fetcher(lambda url, h, e, s: self.fail("must not fetch a disabled row"))
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(doc["snapshots"][src.id]["status"], "skipped")

    def test_not_due_touches_no_network(self):
        src, _ = self.first_run()
        f = Fetcher(lambda url, h, e, s: self.fail("not due; must not fetch"))
        doc = run(self.store, [src], now=NOW + timedelta(hours=2), fetcher=f, sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "not-due")
        self.assertEqual(e["items"], 3)
        self.assertEqual(e["valid_until"], "2026-09-08T03:00:00Z")

    def test_under_half_is_refused_and_the_snapshot_stays(self):
        src, _ = self.first_run(body=gp(100))
        f = Fetcher(lambda url, h, e, s: response(url, text=gp(49)))
        doc = run(self.store, [src], now=NOW + timedelta(hours=4), fetcher=f, sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "refused")
        self.assertEqual(e["items"], 100)
        self.assertEqual(e["fetched_at"], "2026-09-08T00:00:00Z")
        self.assertIn("49", e["last_error"])
        self.assertEqual(len(json.loads((Path(self.tmp.name) / "test-source.json").read_text())["body"]), 100)

    def test_half_is_accepted(self):
        src, _ = self.first_run(body=gp(100))
        f = Fetcher(lambda url, h, e, s: response(url, text=gp(50)))
        doc = run(self.store, [src], now=NOW + timedelta(hours=4), fetcher=f, sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "ok")
        self.assertEqual(e["items"], 50)

    def test_zero_items_is_refused(self):
        src = source()
        f = Fetcher(lambda url, h, e, s: response(url, text="[]"))
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(doc["snapshots"][src.id]["status"], "refused")
        self.assertFalse((Path(self.tmp.name) / "test-source.json").exists())

    def test_transport_failure_keeps_the_previous_stamps(self):
        src, _ = self.first_run()

        def boom(url, h, e, s):
            raise fetch.FetchError("could not reach the server: timed out (after 2 attempt(s))")

        doc = run(self.store, [src], now=NOW + timedelta(hours=4), fetcher=Fetcher(boom), sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "error")
        self.assertIn("timed out", e["last_error"])
        self.assertEqual(e["items"], 3)
        self.assertEqual(e["fetched_at"], "2026-09-08T00:00:00Z")

    def test_http_500_is_an_error_with_the_status_in_words(self):
        src = source()
        f = Fetcher(lambda url, h, e, s: response(url, status=500, text="oops", content_type="text/plain"))
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertIn("HTTP 500", doc["snapshots"][src.id]["last_error"])

    def test_a_parser_that_raises_is_an_error_not_a_crash(self):
        src = source()
        f = Fetcher(lambda url, h, e, s: response(url, text='{"not": "a list"}'))
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "error")
        self.assertIn("celestrak_gp", e["last_error"])

    def test_json_body_is_stored_parsed_and_text_as_text(self):
        src, _ = self.first_run()
        doc = json.loads((Path(self.tmp.name) / "test-source.json").read_text())
        self.assertEqual(set(doc), {"schema", "source", "fetched_at", "valid_until", "upstream_url", "content_type", "items", "body"})
        self.assertIsInstance(doc["body"], list)
        text_src = source(id="text-source", parser="mpc_comets", url="https://example.test/c.txt")
        body, text, ct = fixture("mpc_comets")
        f = Fetcher(lambda url, h, e, s: response(url, text=text, content_type=ct))
        run(self.store, [text_src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        doc = json.loads((Path(self.tmp.name) / "text-source.json").read_text())
        self.assertIsInstance(doc["body"], str)
        self.assertEqual(doc["content_type"], ct)

    def test_snapshot_and_index_carry_the_contract_headers(self):
        self.first_run()
        by_key = {k: (ct, cc) for k, ct, cc, _ in self.store.writes}
        self.assertEqual(by_key["index.json"], ("application/json", snap.INDEX_CACHE_CONTROL))
        self.assertEqual(by_key["test-source.json"], ("application/json", "public, max-age=10800, s-maxage=300"))

    def test_list_row_makes_one_request_per_id_and_maps_them(self):
        good = fixture("horizons")[0]["-170"]
        lst = {"params": {"COMMAND": "'{id}'", "START_TIME": "'{start}'", "STOP_TIME": "'{stop}'", "format": "json"},
               "window": {"before": "1d", "after": "30d"}, "pause_s": 0.5,
               "ids": [{"id": "-170"}, {"id": "-31"}, {"id": "-999999"}]}
        src = source(id="list-source", parser="horizons", list=lst, refresh="24h")
        pauses = []

        def answer(url, h, e, s):
            if "-999999" in url:
                return response(url, text=json.dumps({"result": "No such record, positive values only"}))
            return response(url, text=json.dumps({"result": good}))

        f = Fetcher(answer)
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=pauses.append, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(len(f.calls), 3)
        self.assertEqual(pauses, [0.5, 0.5], "a pause between requests, not before the first")
        self.assertIn("COMMAND=%27-170%27", f.calls[0]["url"])
        self.assertIn("START_TIME=%272026-09-07%27", f.calls[0]["url"])
        self.assertIn("STOP_TIME=%272026-10-08%27", f.calls[0]["url"])
        self.assertEqual(e["status"], "ok")
        self.assertEqual(e["items"], 2, "the id with no rows does not count")
        snapshot = json.loads((Path(self.tmp.name) / "list-source.json").read_text())
        self.assertEqual(set(snapshot["body"]), {"-170", "-31", "-999999"})
        # The `result` text, unwrapped from Horizons' JSON, and packed (harvest/parsers/horizons.py pack(), 11 Dec 2026).
        saved = snapshot["body"]["-170"]
        self.assertTrue(saved.startswith(parsers.load("horizons").PACKED) and "$$SOE" in saved and "signature" not in saved, "the `result` text, unwrapped and packed")

    def test_an_id_row_with_its_own_center_asks_for_it_and_only_it_does(self):
        # 2026-09-22: a craft round another world is fetched relative to that world
        # (harvest/lists/horizons-ids.yaml, `center:`); every other id keeps the list's CENTER.
        good = fixture("horizons")[0]["-170"]
        lst = {"params": {"COMMAND": "'{id}'", "CENTER": "'500@10'"},
               "ids": [{"id": "-170"}, {"id": "-74", "center": "'500@499'"}]}
        src = source(id="list-source", parser="horizons", list=lst, refresh="24h")
        f = Fetcher(lambda url, h, e, s: response(url, text=json.dumps({"result": good})))
        run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertIn("CENTER=%27500%4010%27", f.calls[0]["url"])
        self.assertIn("COMMAND=%27-74%27", f.calls[1]["url"])
        self.assertIn("CENTER=%27500%40499%27", f.calls[1]["url"])
        self.assertNotIn("500%4010", f.calls[1]["url"], "the row's centre replaces the list's, it is not added")

    def test_an_id_row_with_its_own_step_and_window_asks_for_them_and_only_it_does(self):
        # 2026-11-16 (internal #397): the list covers 120 days either side at a daily step; a craft that bends in
        # hours (Parker, JUICE ...) has `step:` and one round a world a narrower `window:`.
        good = fixture("horizons")[0]["-170"]
        lst = {"params": {"COMMAND": "'{id}'", "START_TIME": "'{start}'", "STOP_TIME": "'{stop}'", "STEP_SIZE": "'1 d'"},
               "window": {"before": "120d", "after": "120d"},
               "ids": [{"id": "-170"}, {"id": "-96", "step": "'6 h'"},
                       {"id": "-74", "step": "'6 h'", "window": {"before": "45d", "after": "45d"}}]}
        src = source(id="list-source", parser="horizons", list=lst, refresh="24h")
        f = Fetcher(lambda url, h, e, s: response(url, text=json.dumps({"result": good})))
        run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        u = [c["url"] for c in f.calls]
        self.assertIn("STEP_SIZE=%271+d%27", u[0].replace("%20", "+"))
        self.assertIn("START_TIME=%272026-05-11%27", u[0])
        self.assertIn("STOP_TIME=%272027-01-06%27", u[0])
        self.assertIn("STEP_SIZE=%276+h%27", u[1].replace("%20", "+"))
        self.assertIn("START_TIME=%272026-05-11%27", u[1], "a step of its own keeps the list's window")
        self.assertIn("START_TIME=%272026-07-25%27", u[2])
        self.assertIn("STOP_TIME=%272026-10-23%27", u[2])

    def test_list_row_reports_a_failed_id_without_losing_the_others(self):
        good = fixture("horizons")[0]["-170"]
        lst = {"params": {"COMMAND": "'{id}'"}, "ids": [{"id": "-170"}, {"id": "-31"}]}
        src = source(id="list-source", parser="horizons", list=lst, refresh="24h")

        def answer(url, h, e, s):
            if "-31" in url:
                raise fetch.FetchError("timed out (after 2 attempt(s))")
            return response(url, text=json.dumps({"result": good}))

        doc = run(self.store, [src], now=NOW, fetcher=Fetcher(answer), sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(e["status"], "ok")
        self.assertEqual(e["items"], 1)
        self.assertIn("-31", e["last_error"])

    def test_query_row_sends_the_query_and_the_sparql_accept_header(self):
        body, text, ct = fixture("wikidata")
        src = source(id="query-source", parser="wikidata", url="https://query.example.test/sparql",
                     query="SELECT ?x WHERE { ?x ?p ?o } LIMIT 1\n")
        f = Fetcher(lambda url, h, e, s: response(url, text=text, content_type=ct))
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(doc["snapshots"][src.id]["status"], "ok")
        self.assertIn("query=SELECT", f.calls[0]["url"])
        self.assertEqual(f.calls[0]["headers"].get("Accept"), "application/sparql-results+json")
        self.assertEqual(f.calls[0]["headers"].get("User-Agent", fetch.USER_AGENT), fetch.USER_AGENT)


# --- 5. a whole run ------------------------------------------------------------------------------


INDEX_KEYS = {"schema", "generated_at", "run", "snapshots"}
RUN_KEYS = {"started_at", "duration_ms", "runner"}
ENTRY_KEYS = {"fetched_at", "valid_until", "items", "bytes", "duration_ms", "status", "last_error", "etag"}
# Present only on a published row, and only when they apply (harvest/publish.py).
OPTIONAL_ENTRY_KEYS = {"kept_after", "columns", "note"}
# The files cut from a bigger one, listed in the manifest beside the registry's rows (harvest/publish.py derived()).
DERIVED_IDS = {"celestrak-notable", "celestrak-geo", "celestrak-starlink-recent", "state-of-space", "reentry-watch"}


def assert_valid_index(tc: unittest.TestCase, doc: dict, source_ids: set[str]) -> None:
    tc.assertEqual(set(doc), INDEX_KEYS)
    tc.assertEqual(doc["schema"], 1)
    tc.assertEqual(set(doc["run"]), RUN_KEYS)
    tc.assertIn(doc["run"]["runner"], ("lambda", "local"))
    snap.parse_iso(doc["generated_at"])
    snap.parse_iso(doc["run"]["started_at"])
    tc.assertEqual(set(doc["snapshots"]) - DERIVED_IDS, source_ids, "every registry row appears, no more, no fewer")
    for sid, e in doc["snapshots"].items():
        tc.assertTrue(ENTRY_KEYS <= set(e) <= ENTRY_KEYS | OPTIONAL_ENTRY_KEYS, sid)
        tc.assertIn(e["status"], snap.STATUSES, sid)
        for k in ("items", "bytes", "duration_ms"):
            tc.assertIsInstance(e[k], int, f"{sid}.{k}")
        for k in ("fetched_at", "valid_until"):
            if e[k] is not None:
                snap.parse_iso(e[k])
        if e["status"] in ("ok", "not-modified"):
            tc.assertIsNotNone(e["fetched_at"], sid)
            tc.assertIsNotNone(e["valid_until"], sid)
            tc.assertGreater(e["items"], 0, sid)


def sdo_answer(url):
    """harvest/parsers/sdo_aia.py reads a day's folder, then the newest picture in it (internal spec 0076 W1-d)."""
    b = fixture("sdo_aia")[0]
    if url.endswith(".jpg"):
        return fetch.Response(url=url, status=200, body=base64.b64decode(b["base64"]), content_type="image/jpeg",
                              etag=None, last_modified=None, duration_ms=1)
    return response(url, text=f'<a href="{b["file"]}">{b["file"]}</a>', content_type="text/html")


# 0078 r14-data: begin
GIBS_JPEG = b"\xff\xd8\xff" + b"\x00" * 50000 + b"\xff\xd9"   # a real-sized stand-in: the blank is 12 572 bytes


def gibs_answer(url):
    """harvest/parsers/gibs_clouds.py reads a layer's slots (DescribeDomains), then a picture of the newest."""
    if url.endswith(".xml"):
        # The captured answer, with its interval moved to the window this URL asks for (the run's clock is 2026-09-08).
        start, end = url.rsplit("/", 1)[1][:-4].split("--")
        end = (snap.parse_iso(end) - timedelta(minutes=10)).strftime("%Y-%m-%dT%H:%M:%SZ")
        xml = (FIXTURES / "raw-gibs-domains.xml").read_text(encoding="utf-8")
        xml = xml.replace("2026-10-26T15:00:00Z/2026-10-26T22:00:00Z/PT10M", f"{start}/{end}/PT10M")
        return response(url, text=xml, content_type="text/xml")
    return fetch.Response(url=url, status=200, body=GIBS_JPEG, content_type="image/jpeg", etag=None, last_modified=None, duration_ms=1)


def lightning_answer(url):
    """harvest/parsers/nowcoast_lightning.py reads the capabilities, then the newest slot's PNG."""
    if "GetCapabilities" in url:
        return response(url, text=(FIXTURES / "raw-nowcoast-caps.xml").read_text(encoding="utf-8"), content_type="text/xml")
    return fetch.Response(url=url, status=200, body=base64.b64decode(fixture("nowcoast_lightning")[0]["base64"]),
                          content_type="image/png", etag=None, last_modified=None, duration_ms=1)
# 0078 r14-data: end


# forge #564: begin
exo = parsers.load("nasa_exoplanet_archive")
EXO_DATES = (FIXTURES / "nasa_exoplanet_archive_dates.csv").read_text(encoding="utf-8")


class ExoplanetReleaseDates(unittest.TestCase):
    """The day the Archive released each planet's discovery numbers, asked of `ps` and joined onto `pscomppars`."""

    def planets(self):
        return fixture("nasa_exoplanet_archive")[1]

    def test_the_dates_are_read_from_the_captured_answer(self):
        d = exo.release_dates(EXO_DATES)
        self.assertEqual(len(d), 12)
        self.assertEqual(d["Kepler-1753 b"], "2021-12-05")
        self.assertEqual(d["HD 2039 b"], "2014-08-21")

    def test_a_date_that_is_not_a_day_is_left_out_never_guessed(self):
        body = 'pl_name,disc_releasedate\n"A b","2026-11-05"\n"B b",""\n"C b","2026-13-40"\n"D b","soon"\n'
        self.assertEqual(exo.release_dates(body), {"A b": "2026-11-05"})

    def test_an_answer_that_is_not_the_dates_is_refused(self):
        for bad in (self.planets(), "<?xml version='1.0'?><VOTABLE/>", 42):
            with self.assertRaises(ValueError):
                exo.release_dates(bad)

    def test_the_join_adds_one_last_column_and_keeps_every_planet(self):
        dates = exo.release_dates(EXO_DATES)
        dates.pop("K2-85 b")  # a planet with no set from its discovery paper
        text, dated = exo.join_dates(self.planets(), dates)
        self.assertEqual(dated, 11)
        self.assertEqual(exo.count(text), exo.count(self.planets()))
        import csv as _csv
        import io as _io
        rows = list(_csv.reader(_io.StringIO(text)))
        self.assertEqual(rows[0][-1], "disc_releasedate")
        by = {r[0]: r for r in rows[1:]}
        self.assertEqual(by["HD 2039 b"][-1], "2014-08-21")
        self.assertEqual(by["K2-85 b"][-1], "", "no date where the Archive has none")
        self.assertEqual(by["HD 2039 b"][9], "Radial Velocity", "a quoted field survives the re-write")
        self.assertNotIn('"', text, "minimal quoting: nothing in the fixture needs a quote")
        with self.assertRaises(ValueError):
            exo.join_dates(text, dates)

    def test_the_second_question_goes_to_the_same_service(self):
        row = next(s for s in registry.load() if s.id == "nasa-exoplanet-archive")
        url = exo.dates_url(row.url)
        self.assertTrue(url.startswith("https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query="))
        self.assertIn("from%20ps%20", url)
        self.assertIn("format=csv", url)
        self.assertNotIn("releasedate", row.url, "pscomppars has no release date: the row's own query is unchanged")

    def run_once(self, dates_answer, prev=None):
        row = next(s for s in registry.load() if s.id == "nasa-exoplanet-archive")
        planets = self.planets()

        def answer(url, h, e, s):
            if url == exo.dates_url(row.url):
                return dates_answer(url)
            return response(url, text=planets, content_type="text/csv; charset=UTF-8", etag='"p1"')

        f = Fetcher(answer)
        with tempfile.TemporaryDirectory() as tmp:
            store = snap.DirStore(tmp)
            doc = run(store, [row], now=NOW, fetcher=f, env={}, sleep=lambda s: None, log=lambda s: None)
            saved = snap.read_snapshot(store, row.id)
        return doc["snapshots"][row.id], saved, f

    def test_a_run_saves_the_planets_with_their_dates(self):
        e, saved, f = self.run_once(lambda url: response(url, text=EXO_DATES, content_type="text/csv"))
        self.assertEqual(e["status"], "ok")
        self.assertEqual(e["items"], 12)
        self.assertFalse(e.get("last_error"))
        self.assertEqual(len(f.calls), 2)
        self.assertEqual(saved["content_type"], "text/csv; charset=UTF-8", "the planets' own content type, not JSON")
        self.assertIsInstance(saved["body"], str)
        self.assertIn("disc_releasedate", saved["body"].splitlines()[0])
        self.assertIn("2021-12-05", saved["body"])

    def test_without_dates_the_planets_are_saved_as_sent_and_the_row_says_why(self):
        for broken in (
            lambda url: response(url, status=504, text="error code: 504", content_type="text/plain"),
            lambda url: response(url, text="<?xml version='1.0'?><VOTABLE/>", content_type="text/xml"),
            lambda url: response(url, text='pl_name,disc_releasedate\n"HD 2039 b","2014-08-21"\n', content_type="text/csv"),
        ):
            with self.subTest():
                e, saved, _ = self.run_once(broken)
                self.assertEqual(e["status"], "ok")
                self.assertEqual(e["items"], 12)
                self.assertIn("release dates not read", e["last_error"])
                self.assertEqual(saved["body"], self.planets(), "verbatim, with no date column at all")

    def test_a_refused_planets_answer_asks_no_second_question(self):
        row = next(s for s in registry.load() if s.id == "nasa-exoplanet-archive")
        f = Fetcher(lambda url, h, e, s: response(url, text="<?xml version='1.0'?><VOTABLE/>", content_type="text/xml"))
        with tempfile.TemporaryDirectory() as tmp:
            doc = run(snap.DirStore(tmp), [row], now=NOW, fetcher=f, env={}, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(doc["snapshots"][row.id]["status"], "error")
        self.assertEqual(len(f.calls), 1)


class Force(unittest.TestCase):
    """{"force": [ids]} on the Lambda (run(force=...)): fetched now, stamped with the real clock; unknown ids refused."""

    def two_rows(self):
        return [source(id="row-a", outputs=("a.json",)), source(id="row-b", outputs=("b.json",))]

    def seeded(self, tmp, rows):
        """A store whose copies of both rows were fetched at NOW and are good for 3 h: neither is due at NOW + 1 h."""
        store = snap.DirStore(tmp)
        run(store, rows, now=NOW, fetcher=Fetcher(lambda url, h, e, s: response(url, text=GP3)), env={},
            sleep=lambda s: None, log=lambda s: None)
        return store

    def test_a_forced_row_is_fetched_though_not_due_and_stamped_with_the_real_now(self):
        rows = self.two_rows()
        with tempfile.TemporaryDirectory() as tmp:
            store = self.seeded(tmp, rows)
            f = Fetcher(lambda url, h, e, s: response(url, text=GP3))
            later = NOW + timedelta(hours=1)
            before = snap.utcnow().replace(microsecond=0)
            doc = run(store, rows, now=later, force=["row-a"], fetcher=f, env={}, sleep=lambda s: None, log=lambda s: None)
            after = snap.utcnow()
            a, b = doc["snapshots"]["row-a"], doc["snapshots"]["row-b"]
            self.assertEqual(a["status"], "ok")
            stamped = snap.parse_iso(a["fetched_at"])
            self.assertTrue(before <= stamped <= after, f"{a['fetched_at']} is the wall clock at the fetch, not the run's {snap.iso(later)}")
            self.assertEqual(snap.parse_iso(a["valid_until"]) - stamped, timedelta(hours=3))
            self.assertEqual(snap.read_snapshot(store, "row-a")["fetched_at"], a["fetched_at"], "the saved copy carries the same true stamp")
            self.assertEqual(b["status"], "not-due", "a row not forced keeps its cadence")
            self.assertEqual(b["fetched_at"], snap.iso(NOW))
            self.assertEqual(len(f.calls), 1)

    def test_an_unknown_id_is_refused_before_anything_is_fetched(self):
        rows = self.two_rows()
        with tempfile.TemporaryDirectory() as tmp:
            f = Fetcher(lambda url, h, e, s: response(url, text=GP3))
            with self.assertRaises(ForceError) as cm:
                run(snap.DirStore(tmp), rows, now=NOW, force=["row-a", "no-such-row"], fetcher=f, env={},
                    sleep=lambda s: None, log=lambda s: None)
            self.assertIn("no-such-row", str(cm.exception))
            self.assertEqual(f.calls, [])
            self.assertFalse((Path(tmp) / "index.json").exists())
        for bad in ({"a": 1}, [""], [3]):
            with self.subTest(bad=bad), self.assertRaises(ForceError):
                check_force(bad, rows)

    def test_with_only_force_applies_to_that_row(self):
        rows = self.two_rows()
        with tempfile.TemporaryDirectory() as tmp:
            store = self.seeded(tmp, rows)
            f = Fetcher(lambda url, h, e, s: response(url, text=GP3))
            doc = run(store, rows, now=NOW + timedelta(hours=1), only="row-b", force=["row-b"], fetcher=f, env={},
                      sleep=lambda s: None, log=lambda s: None)
            self.assertEqual(doc["snapshots"]["row-b"]["status"], "ok")
            self.assertEqual(doc["snapshots"]["row-a"]["fetched_at"], snap.iso(NOW))
            self.assertEqual(len(f.calls), 1)
            with self.assertRaises(ForceError):
                run(store, rows, now=NOW, only="row-b", force=["row-a"], fetcher=f, env={}, sleep=lambda s: None, log=lambda s: None)

    def test_the_lambda_passes_the_events_force_and_the_cli_has_it(self):
        handler = (ROOT / "harvest" / "lambda_handler.py").read_text(encoding="utf-8")
        self.assertIn('force=event.get("force")', handler)
        with tempfile.TemporaryDirectory() as tmp:
            cli = subprocess.run([sys.executable, "-m", "harvest", "--dest", tmp, "--force", "nope", "--dry-run"],
                                 cwd=ROOT, capture_output=True, text=True, timeout=60)
            self.assertEqual(cli.returncode, 2)
            self.assertIn("no such source 'nope'", cli.stderr)
            self.assertIn("nasa-exoplanet-archive", cli.stderr)
# forge #564: end


class WholeRun(unittest.TestCase):
    def test_a_dest_run_through_the_real_mirror_yields_a_valid_index(self):
        sources = registry.load()
        ids = {s.id for s in sources}
        by_url = {s.url: s for s in sources}
        good_hz = fixture("horizons")[0]["-170"]

        def answer(url, h, e, s):
            if url.startswith("https://sdo.gsfc.nasa.gov/assets/img/browse/"):  # 0076 W1-d: a folder, then a picture
                return sdo_answer(url)
            if url.startswith("https://gibs.earthdata.nasa.gov/"):  # 0078 r14-data: slots, then a picture
                return gibs_answer(url)
            if url.startswith("https://nowcoast.noaa.gov/"):  # 0078 r14-data: the capabilities, then a picture
                return lightning_answer(url)
            if url.startswith("https://eonet.gsfc.nasa.gov/api/v3/categories/"):  # 2 Dec 2026: one request per category
                body, text, ct = fixture("eonet")
                return response(url, text=text, content_type=ct)
            if url == exo.dates_url(url):  # forge #564: the planets, then their release dates (the `ps` table)
                return response(url, text=EXO_DATES, content_type="text/csv")
            if "gp.php?CATNR=" in url:  # celestrak-elements is `harvest: false`: a runner never asks for it
                raise AssertionError(f"a harvest: false source was fetched: {url}")
            base = url.split("?")[0]
            src = by_url.get(url) or next((v for k, v in by_url.items() if k.split("?")[0] == base), None)
            if src is None:
                raise AssertionError(f"unexpected url {url}")
            if src.list:
                return response(url, text=json.dumps({"result": good_hz}))
            body, text, ct = fixture(src.parser)
            return response(url, text=text, content_type=ct, etag='"e1"')

        with tempfile.TemporaryDirectory() as tmp:
            store = snap.DirStore(tmp)
            doc = run(store, sources, now=NOW, fetcher=Fetcher(answer), env={}, sleep=lambda s: None, log=lambda s: None)
            assert_valid_index(self, doc, ids)
            on_disk = json.loads((Path(tmp) / "index.json").read_text())
            self.assertEqual(on_disk, doc)
            for s in sources:
                e = doc["snapshots"][s.id]
                if not s.enabled or s.secret or s.extra.get("harvest") is False:
                    # `harvest: false` (celestrak-elements): read by the account service, never by a runner
                    self.assertEqual(e["status"], "skipped", s.id)
                    self.assertFalse((Path(tmp) / f"{s.id}.json").exists(), f"{s.id}: nothing published")
                    continue
                self.assertEqual(e["status"], "ok", f"{s.id}: {e['last_error']}")
                snapshot = json.loads((Path(tmp) / f"{s.id}.json").read_text())
                self.assertEqual(snapshot["schema"], 1)
                self.assertEqual(snapshot["source"], s.id)
                self.assertEqual(snapshot["upstream_url"], s.url)
                self.assertEqual(snapshot["items"], e["items"])
                self.assertEqual(snapshot["valid_until"], e["valid_until"])

            # The second run, through the CLI, one minute later: nothing is due (the shortest refresh
            # is 5 m), so it must touch no network -- and there is none to touch in CI.
            cli = subprocess.run(
                [sys.executable, "-m", "harvest", "--dest", tmp, "--now", "2026-09-08T00:01:00Z"],
                cwd=ROOT, capture_output=True, text=True, timeout=60,
            )
            self.assertEqual(cli.returncode, 0, cli.stdout + cli.stderr)
            again = json.loads((Path(tmp) / "index.json").read_text())
            assert_valid_index(self, again, ids)
            for s in sources:
                want = "skipped" if (not s.enabled or s.secret or s.extra.get("harvest") is False) else "not-due"
                self.assertEqual(again["snapshots"][s.id]["status"], want, s.id)
                self.assertEqual(again["snapshots"][s.id]["items"], doc["snapshots"][s.id]["items"])

    def test_dry_run_writes_nothing_and_says_what_it_would_do(self):
        with tempfile.TemporaryDirectory() as tmp:
            cli = subprocess.run(
                [sys.executable, "-m", "harvest", "--dest", tmp, "--dry-run"],
                cwd=ROOT, capture_output=True, text=True, timeout=60,
            )
            self.assertEqual(cli.returncode, 0, cli.stderr)
            self.assertFalse((Path(tmp) / "index.json").exists())
            for s in registry.load():
                self.assertIn(s.id, cli.stdout)

    def test_only_refuses_an_unknown_source(self):
        with tempfile.TemporaryDirectory() as tmp:
            cli = subprocess.run(
                [sys.executable, "-m", "harvest", "--dest", tmp, "--only", "nope", "--dry-run"],
                cwd=ROOT, capture_output=True, text=True, timeout=60,
            )
            self.assertEqual(cli.returncode, 2)
            self.assertIn("nope", cli.stderr)


# --- the Lambda entry, without AWS ----------------------------------------------------------------


class FakeS3:
    class exceptions:
        class NoSuchKey(Exception):
            pass

    def __init__(self):
        self.objects = {}

    def get_object(self, Bucket, Key):
        if Key not in self.objects:
            raise FakeS3.exceptions.NoSuchKey()
        import io
        return {"Body": io.BytesIO(self.objects[Key][0])}

    def put_object(self, Bucket, Key, Body, ContentType, CacheControl):
        self.objects[Key] = (Body, ContentType, CacheControl)


class LambdaEntry(unittest.TestCase):
    def test_module_imports_without_boto3(self):
        saved = sys.modules.get("boto3")
        sys.modules["boto3"] = None  # makes `import boto3` raise ImportError
        try:
            for m in list(sys.modules):
                if m == "harvest.lambda_handler":
                    del sys.modules[m]
            import harvest.lambda_handler as lh  # noqa: F401
            self.assertTrue(callable(lh.handler))
        finally:
            if saved is None:
                sys.modules.pop("boto3", None)
            else:
                sys.modules["boto3"] = saved

    def test_s3_store_prefixes_keys_and_passes_headers(self):
        from harvest.lambda_handler import S3Store
        s3 = FakeS3()
        store = S3Store(s3, "bucket", "data/v1")
        self.assertIsNone(store.read("index.json"))
        store.write("index.json", b"{}", content_type="application/json", cache_control=snap.INDEX_CACHE_CONTROL)
        self.assertEqual(set(s3.objects), {"data/v1/index.json"})
        self.assertEqual(s3.objects["data/v1/index.json"][1:], ("application/json", snap.INDEX_CACHE_CONTROL))
        self.assertEqual(store.read("index.json"), b"{}")

    def test_handler_runs_against_a_fake_bucket(self):
        import harvest.lambda_handler as lh
        s3 = FakeS3()
        fake_boto3 = type(sys)("boto3")
        fake_boto3.client = lambda name: s3
        saved_boto3 = sys.modules.get("boto3")
        saved_run = lh.run
        # No network in a test: the handler's run is the real one with the transport swapped.
        lh.run = lambda store, sources, **kw: saved_run(
            store, sources, fetcher=Fetcher(lambda url, h, e, s: response(url, text=GP3)),
            sleep=lambda s: None, log=lambda s: None, **kw)
        sys.modules["boto3"] = fake_boto3
        old_env = dict(os.environ)
        os.environ["HARVEST_BUCKET"] = "b"
        os.environ.pop("HARVEST_PREFIX", None)
        try:
            out = lh.handler({"only": "celestrak-stations", "now": "2026-09-08T00:00:00Z"}, None)
        finally:
            lh.run = saved_run
            os.environ.clear()
            os.environ.update(old_env)
            if saved_boto3 is None:
                sys.modules.pop("boto3", None)
            else:
                sys.modules["boto3"] = saved_boto3
        self.assertIn("data/v1/index.json", s3.objects)
        self.assertIn("data/v1/celestrak-stations.json", s3.objects)
        index = json.loads(s3.objects["data/v1/index.json"][0])
        self.assertEqual(index["run"]["runner"], "lambda")
        self.assertEqual(index["snapshots"]["celestrak-stations"]["status"], "ok")
        self.assertEqual(out["statuses"].get("ok"), 1)


# --- Horizons refuses a window past a trajectory file, and the run asks again ---------------------

MRO_REFUSAL = (
    "*******************************************************************************\n"
    " Revised: Sep 01, 2026    Mars Reconnaisance Orbiter (MRO)  / (Sun)         -74\n"
    "  mro_psp                                 2026-Aug-30 19:01  2026-Sep-28 07:30\n"
    "*******************************************************************************\n"
    "\n"
    'No ephemeris for target "Mars Reconnaissance Orbiter (spacecraft)" after A.D. 2026-SEP-28 07:32:00.0000 TDB\n'
)


class FrozenContent(unittest.TestCase):
    """An upstream that answers 200 with a body that stopped changing (review 2026-11-16: Open Notify
    said "success" every hour with the crews of mid-2024, and the index called it ok)."""

    def crew_source(self, **over):
        return source(id="ll2-astronauts", parser="ll2_crew", refresh="6h", content_max_age="300d", **over)

    def test_each_dated_parser_reads_the_newest_date_in_its_fixture(self):
        want = {"ll2": "2026-09-10T09:00:00Z", "ll2_previous": "2026-10-07T03:25:00Z",
                "ll2_crew": "2026-10-01T15:10:06Z", "ll2_stations": "2026-10-01T23:05:00Z"}
        for name, stamp in want.items():
            with self.subTest(parser=name):
                self.assertEqual(parsers.load(name).newest(fixture(name)[0]), stamp)

    def test_starman_is_not_the_newest_person(self):
        body = {"results": [{"name": "Starman", "last_flight": "2030-01-01T00:00:00Z", "type": {"name": "Non-Human"}},
                            {"name": "A Person", "last_flight": "2024-03-01T00:00:00Z", "type": {"name": "Government"}}]}
        self.assertEqual(parsers.load("ll2_crew").newest(body), "2024-03-01T00:00:00Z")

    def test_the_rows_with_a_limit_have_a_parser_that_can_read_dates(self):
        limited = [s for s in registry.load() if s.content_max_age]
        self.assertGreaterEqual(len(limited), 4)
        for s in limited:
            with self.subTest(source=s.id):
                self.assertTrue(callable(getattr(parsers.load(s.parser), "newest", None)))
                self.assertGreater(s.content_max_age_seconds, 0)
        self.assertNotIn("open-notify-astros", {s.id for s in registry.load()})

    def test_a_frozen_body_is_refused_with_the_date_in_words_and_never_stamped(self):
        _, text, ct = fixture("ll2_crew")
        late = snap.parse_iso("2028-06-01T00:00:00Z")   # the fixture's newest launch is 2026-10-01
        with tempfile.TemporaryDirectory() as tmp:
            store = snap.DirStore(tmp)
            doc = run(store, [self.crew_source()], now=late, fetcher=Fetcher(lambda u, h, e, s: response(u, text=text, content_type=ct)),
                      env={}, sleep=lambda s: None, log=lambda s: None)
            e = doc["snapshots"]["ll2-astronauts"]
            self.assertEqual(e["status"], "refused")
            self.assertIn("2026-10-01T15:10:06Z", e["last_error"])
            self.assertIn("stopped changing", e["last_error"])
            self.assertIsNone(e["fetched_at"])
            self.assertFalse((Path(tmp) / "ll2-astronauts.json").exists())

    def test_a_copy_that_froze_later_keeps_its_old_stamps(self):
        _, text, ct = fixture("ll2_crew")
        answer = Fetcher(lambda u, h, e, s: response(u, text=text, content_type=ct))
        with tempfile.TemporaryDirectory() as tmp:
            store = snap.DirStore(tmp)
            first = run(store, [self.crew_source()], now=NOW, fetcher=answer, env={}, sleep=lambda s: None, log=lambda s: None)
            self.assertEqual(first["snapshots"]["ll2-astronauts"]["status"], "ok")
            late = snap.parse_iso("2028-06-01T00:00:00Z")
            again = run(store, [self.crew_source()], now=late, fetcher=answer, env={}, sleep=lambda s: None, log=lambda s: None)
            e = again["snapshots"]["ll2-astronauts"]
            self.assertEqual(e["status"], "refused")
            self.assertEqual(e["fetched_at"], "2026-09-08T00:00:00Z")   # the age the browser shows is the true one

    def test_a_row_without_a_limit_or_a_body_without_dates_is_not_refused(self):
        _, text, ct = fixture("ll2_crew")
        late = snap.parse_iso("2028-06-01T00:00:00Z")
        with tempfile.TemporaryDirectory() as tmp:
            doc = run(snap.DirStore(tmp), [source(id="ll2-astronauts", parser="ll2_crew")], now=late,
                      fetcher=Fetcher(lambda u, h, e, s: response(u, text=text, content_type=ct)),
                      env={}, sleep=lambda s: None, log=lambda s: None)
            self.assertEqual(doc["snapshots"]["ll2-astronauts"]["status"], "ok")
        from harvest.run import frozen_reason
        self.assertIsNone(frozen_reason(parsers.load("ll2_crew"), {"results": [{"name": "x", "last_flight": None}]}, self.crew_source(), late))
        self.assertIsNone(frozen_reason(parsers.load("ll2_crew"), {"results": [{"name": "x", "last_flight": "not a date"}]}, self.crew_source(), late))


class ListParams(unittest.TestCase):
    """Forge #112: from 17 Nov to 2 Dec 2026 harvest/lists/horizons-ids.yaml had lost its `params:` block, every
    Horizons request carried no COMMAND, and every run was refused "parsed to zero items" for 15 days."""

    ROW = dict(id="list-source", url="https://example.test/api", auth="none", refresh="24h",
               freshness_max="168h", parser="horizons", outputs=["x.json"])

    def test_a_list_row_without_params_is_refused_at_load(self):
        for params in (None, {}, {"COMMAND": "'{id}'"}):
            lst = {"ids": ["-170"]}
            if params is not None:
                lst["params"] = params
            with self.subTest(params=params), self.assertRaises(registry.RegistryError):
                registry._source_of(dict(self.ROW, list=lst), Path("sources.json"))

    def test_a_full_list_row_loads(self):
        lst = {"ids": ["-170"], "params": {"COMMAND": "'{id}'", "START_TIME": "'{start}'", "STOP_TIME": "'{stop}'"}}
        self.assertEqual(registry._source_of(dict(self.ROW, list=lst), Path("sources.json")).list, lst)

    def test_the_shipped_deep_space_list_asks_for_vectors_of_each_id(self):
        src = registry.by_id(registry.load())["horizons-deep-space"]
        p = src.list["params"]
        self.assertEqual(p["COMMAND"], "'{id}'")
        self.assertEqual(p["EPHEM_TYPE"], "VECTORS")
        self.assertEqual(p["CENTER"], "'500@10'")
        self.assertEqual(p["STEP_SIZE"], "'1 d'")


class LoudRefusal(unittest.TestCase):
    """Forge #112 / #97: a zero-item parse is refused (the old copy stays) and must reach the run summary as
    numbers the stack's metric filters alarm on, not only as a string in `errors`."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = RecordingStore(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def test_a_zero_item_horizons_run_is_counted_as_refused(self):
        from harvest.lambda_handler import summarise
        lst = {"params": {"COMMAND": "'{id}'", "START_TIME": "'{start}'", "STOP_TIME": "'{stop}'"},
               "ids": ["-170", "-144"], "pause_s": 0}
        src = source(id="horizons-deep-space", parser="horizons", list=lst, refresh="24h", freshness_max="168h")
        # What Horizons answers a request with no COMMAND: a help text, no $$SOE block.
        empty = json.dumps({"signature": {"version": "1.2"}, "result": "API usage: COMMAND is required\n"})
        f = Fetcher(lambda url, h, e, s: response(url, text=empty))
        now = datetime(2026, 11, 18, tzinfo=timezone.utc)
        doc = run(self.store, [src], now=now, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(doc["snapshots"]["horizons-deep-space"]["status"], "refused")
        out = summarise(doc, [src], now)
        self.assertEqual(out["refused"], ["horizons-deep-space"])
        self.assertEqual(out["refused_count"], 1)
        self.assertIn("zero items", out["errors"]["horizons-deep-space"])

    def test_a_copy_older_than_freshness_max_is_stale(self):
        from harvest.lambda_handler import summarise
        src = source(id="horizons-deep-space", parser="horizons", refresh="24h", freshness_max="168h")
        off = source(id="switched-off", parser="horizons", refresh="24h", freshness_max="1h", enabled=False)
        doc = {"generated_at": "2026-12-02T05:38:04Z", "run": {"duration_ms": 1}, "snapshots": {
            "horizons-deep-space": {"status": "ok", "fetched_at": "2026-11-17T01:38:04Z"},
            "switched-off": {"status": "skipped", "fetched_at": "2026-10-01T00:00:00Z"}}}
        out = summarise(doc, [src, off])
        self.assertEqual(out["stale"], {"horizons-deep-space": "2026-11-17T01:38:04Z"})
        self.assertEqual(out["stale_count"], 1)
        doc["snapshots"]["horizons-deep-space"]["fetched_at"] = "2026-12-01T05:38:04Z"
        self.assertEqual(summarise(doc, [src, off])["stale_count"], 0)


class DailyReport(unittest.TestCase):
    """Forge #97: once a day the harvester tells the ops topic what is fresh, what is not, and whether the three
    services the browser reads directly answer."""

    SOURCES = None

    def setUp(self):
        self.src = [source(id="horizons-deep-space", parser="horizons", refresh="24h", freshness_max="168h"),
                    source(id="eonet-storms-floods", parser="eonet", refresh="1h", freshness_max="48h"),
                    source(id="celestrak-stations", parser="celestrak_gp"),
                    source(id="space-track-tip", parser="space_track_tip", enabled=False)]
        self.doc = {"generated_at": "2026-12-02T07:38:04Z", "run": {"duration_ms": 1}, "snapshots": {
            "horizons-deep-space": {"status": "ok", "fetched_at": "2026-11-17T01:38:04Z"},
            "eonet-storms-floods": {"status": "error", "fetched_at": "2026-11-28T09:38:04Z", "last_error": "upstream answered HTTP 500"},
            "celestrak-stations": {"status": "ok", "fetched_at": "2026-12-02T07:38:04Z"},
            "space-track-tip": {"status": "skipped", "fetched_at": None}}}
        self.now = datetime(2026, 12, 2, 7, 38, 4, tzinfo=timezone.utc)

    def test_the_report_names_what_is_stale_and_what_failed(self):
        from harvest import report
        from harvest.lambda_handler import summarise
        out = summarise(self.doc, self.src, self.now)
        probed = [("NASA Trek (Moon tiles)", "ok"), ("CDS alasky (other-light skies)", "ok"), ("NASA GIBS (Earth imagery)", "HTTP 503")]
        subject, text = report.daily(out, self.doc, self.src, self.now, probed)
        self.assertEqual(subject, "Space Radar harvester 02 Dec: 2 stale, 1 with errors, 1 outside service(s) down")
        self.assertIn("1 of 3 enabled sources fresh", text)
        self.assertIn("horizons-deep-space: 2026-11-17T01:38:04Z, 15 days old (limit 168h)", text)
        self.assertIn("eonet-storms-floods: upstream answered HTTP 500", text)
        self.assertIn("NASA GIBS (Earth imagery): HTTP 503", text)
        self.assertNotIn("space-track-tip", text, "a source switched off is counted, not listed")

    def test_a_good_day_is_one_line_of_subject(self):
        from harvest import report
        from harvest.lambda_handler import summarise
        for k in ("horizons-deep-space", "eonet-storms-floods"):
            self.doc["snapshots"][k] = {"status": "ok", "fetched_at": "2026-12-02T07:00:00Z"}
        out = summarise(self.doc, self.src, self.now)
        subject, _ = report.daily(out, self.doc, self.src, self.now, [("x", "ok")])
        self.assertEqual(subject, "Space Radar harvester 02 Dec: all 3 sources fresh")

    def test_probes_never_raise_and_gibs_asks_for_yesterday(self):
        from harvest import report
        def fetcher(url):
            if "trek" in url:
                raise OSError("down")
            return response(url, status=200 if "alasky" in url else 404)
        got = dict(report.probe_all(self.now, fetcher))
        self.assertEqual(got["NASA Trek (Moon tiles)"], "unreachable (OSError)")
        self.assertEqual(got["CDS alasky (other-light skies)"], "ok")
        self.assertEqual(got["NASA GIBS (Earth imagery)"], "HTTP 404")
        self.assertIn("/2026-12-01/", report.probes(self.now)[2][1])

    def test_only_the_report_hour_sends_and_a_failure_is_not_raised(self):
        from harvest import report
        from harvest.lambda_handler import send_report, summarise
        self.assertTrue(report.due(self.now)); self.assertFalse(report.due(self.now.replace(hour=8)))
        sent = []
        class SNS:
            def publish(self, **kw):
                sent.append(kw); return {"MessageId": "m-1"}
        out = summarise(self.doc, self.src, self.now)
        mid = send_report(SNS(), "arn:aws:sns:eu-north-1:1:space-radar-ops-alarms", out, self.doc, self.src, self.now,
                          fetcher=lambda u: response(u))
        self.assertEqual(mid, "m-1")
        self.assertEqual(sent[0]["TopicArn"], "arn:aws:sns:eu-north-1:1:space-radar-ops-alarms")
        self.assertLessEqual(len(sent[0]["Subject"]), 100)
        class Broken:
            def publish(self, **kw):
                raise RuntimeError("no permission")
        self.assertIsNone(send_report(Broken(), "t", out, self.doc, self.src, self.now, fetcher=lambda u: response(u)))


class EonetPerCategory(unittest.TestCase):
    """2 Dec 2026: EONET's /events answered 500 for days; the rows now ask /categories/{id} once per category and merge.
    A complete merge is the truth even when it is empty (no open storm today); one category failing keeps the old copy."""

    LIST = {"url": "https://eonet.example/api/v3/categories/{id}", "params": {"status": "open", "days": "30"},
            "pause_s": 0, "ids": ["severeStorms", "floods"]}

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = RecordingStore(self.tmp.name)
        self.src = source(id="eonet-storms-floods", url="https://eonet.example/api/v3/events?category=severeStorms,floods",
                          parser="eonet", list=self.LIST, refresh="1h", freshness_max="12h")

    def tearDown(self):
        self.tmp.cleanup()

    @staticmethod
    def cat(n, prefix):
        return json.dumps({"title": "c", "events": [{"id": f"EONET_{prefix}{i}", "title": "e", "geometry": [{"coordinates": [0, 0]}],
                                                      "categories": [{"id": prefix}]} for i in range(n)]})

    def go(self, answers, hour):
        def reply(url, h, e, s):
            for cid, (status, text) in answers.items():
                if f"/categories/{cid}?" in url:
                    return response(url, status=status, text=text)
            raise AssertionError(url)
        f = Fetcher(reply)
        doc = run(self.store, [self.src], now=datetime(2026, 12, 2, hour, tzinfo=timezone.utc), fetcher=f,
                  sleep=lambda s: None, log=lambda s: None)
        return doc["snapshots"]["eonet-storms-floods"], f

    def test_each_category_is_asked_once_and_merged(self):
        entry, f = self.go({"severeStorms": (200, self.cat(3, "s")), "floods": (200, self.cat(2, "f"))}, 1)
        self.assertEqual((entry["status"], entry["items"]), ("ok", 5))
        self.assertEqual(len(f.calls), 2)
        self.assertTrue(all("status=open" in c["url"] and "days=30" in c["url"] for c in f.calls))
        body = json.loads((Path(self.tmp.name) / "eonet-storms-floods.json").read_text())["body"]
        self.assertEqual(body["categories_answered"], ["severeStorms", "floods"])
        self.assertEqual([e["id"] for e in body["events"]][:1], ["EONET_s0"])

    def test_an_honest_zero_is_published_dated_not_refused(self):
        self.go({"severeStorms": (200, self.cat(3, "s")), "floods": (200, self.cat(2, "f"))}, 1)
        entry, _ = self.go({"severeStorms": (200, self.cat(0, "s")), "floods": (200, self.cat(0, "f"))}, 3)
        self.assertEqual((entry["status"], entry["items"]), ("ok", 0))
        self.assertTrue(entry["fetched_at"].startswith("2026-12-02T03"), "a fresh, dated empty copy")

    def test_one_category_failing_keeps_the_previous_copy(self):
        self.go({"severeStorms": (200, self.cat(3, "s")), "floods": (200, self.cat(2, "f"))}, 1)
        entry, _ = self.go({"severeStorms": (200, self.cat(0, "s")), "floods": (500, "<html>down</html>")}, 3)
        self.assertEqual((entry["status"], entry["items"]), ("error", 5))
        self.assertIn("1 of 2 ids failed, nothing merged", entry["last_error"])
        self.assertTrue(entry["fetched_at"].startswith("2026-12-02T01"))

    def test_every_category_failing_is_an_error_too(self):
        self.go({"severeStorms": (200, self.cat(1, "s")), "floods": (200, self.cat(1, "f"))}, 1)
        entry, _ = self.go({"severeStorms": (500, "x"), "floods": (500, "x")}, 3)
        self.assertEqual((entry["status"], entry["items"]), ("error", 2))

    def test_a_single_url_eonet_body_keeps_the_never_worse_guard(self):
        from harvest.parsers import eonet
        self.assertFalse(eonet.complete({"events": []}))
        self.assertTrue(eonet.complete(eonet.merge({"a": {"events": []}}, ["a"])))

    def test_the_registry_wants_id_in_the_list_url_or_params(self):
        row = dict(id="e", url="https://x.test/events", auth="none", refresh="1h", freshness_max="12h", parser="eonet",
                   outputs=["e.json"])
        with self.assertRaises(registry.RegistryError):
            registry._source_of(dict(row, list={"ids": ["a"], "params": {"status": "open"}}), Path("s.json"))
        ok = registry._source_of(dict(row, list={"ids": ["a"], "url": "https://x.test/categories/{id}", "params": {}}), Path("s.json"))
        self.assertEqual(ok.list["ids"], ["a"])
        for sid in ("eonet-fires", "eonet-volcanoes-ice", "eonet-storms-floods"):
            self.assertIn("/categories/{id}", registry.by_id(registry.load())[sid].list["url"])


class HorizonsClamp(unittest.TestCase):
    """MEASURED 2026-09-08: MRO's predicted file ended 28 Sep and a 30-day window lost the object."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = RecordingStore(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def test_the_refusal_is_read_into_a_time_one_minute_inside_the_limit(self):
        from harvest.run import horizons_limit
        self.assertEqual(horizons_limit(MRO_REFUSAL), ("after", "2026-09-28 07:31"))
        self.assertIsNone(horizons_limit(fixture("horizons")[0]["-170"]), "a good block is not a refusal")
        self.assertIsNone(horizons_limit(""))

    def test_a_refused_id_is_asked_again_with_the_window_it_has_and_the_manifest_says_so(self):
        good = fixture("horizons")[0]["-170"]
        lst = {"params": {"COMMAND": "'{id}'", "START_TIME": "'{start}'", "STOP_TIME": "'{stop}'", "format": "json"},
               "window": {"before": "1d", "after": "30d"}, "pause_s": 0.5,
               "ids": [{"id": "-170"}, {"id": "-74"}]}
        src = source(id="list-source", parser="horizons", list=lst, refresh="24h")

        def answer(url, h, e, s):
            if "-74" in url and "2026-09-28" not in url:
                return response(url, text=json.dumps({"result": MRO_REFUSAL}))
            return response(url, text=json.dumps({"result": good}))

        f = Fetcher(answer)
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        e = doc["snapshots"][src.id]
        self.assertEqual(len(f.calls), 3, "one request for -170, two for -74: the refusal and the clamped retry")
        self.assertIn("STOP_TIME=%272026-09-28%2007%3A31%27", f.calls[2]["url"])
        self.assertEqual(e["status"], "ok")
        self.assertEqual(e["items"], 2, "the clamped id counts; nothing was dropped")
        self.assertIn("window shortened", e.get("last_error") or e.get("partial") or json.dumps(e),
                      "the manifest says the window was shortened, so nobody mistakes 27 days for 30")
        # ... and KEEPS saying so while that copy is the one published: the next run, which is not due, clears
        # `last_error` (review 2026-11-16: the live index said nothing of an MRO path two weeks short).
        self.assertIn("-74: window after 2026-09-28", e.get("note") or "")
        later = run(self.store, [src], now=NOW + timedelta(hours=1), fetcher=f, sleep=lambda s: None, log=lambda s: None)
        e2 = later["snapshots"][src.id]
        self.assertEqual(e2["status"], "not-due")
        self.assertIsNone(e2["last_error"])
        self.assertIn("window shortened", e2.get("note") or "", "the row still says the span is short")

    def test_a_second_refusal_is_not_retried_forever(self):
        lst = {"params": {"COMMAND": "'{id}'", "STOP_TIME": "'{stop}'"}, "ids": [{"id": "-74"}]}
        src = source(id="list-source", parser="horizons", list=lst, refresh="24h")
        f = Fetcher(lambda url, h, e, s: response(url, text=json.dumps({"result": MRO_REFUSAL})))
        doc = run(self.store, [src], now=NOW, fetcher=f, sleep=lambda s: None, log=lambda s: None)
        self.assertEqual(len(f.calls), 2, "exactly one retry")
        self.assertNotEqual(doc["snapshots"][src.id]["status"], "ok", "no id had rows, so this is not a good snapshot")


def main() -> int:
    suite = unittest.defaultTestLoader.loadTestsFromModule(sys.modules[__name__])
    result = unittest.TextTestRunner(verbosity=1).run(suite)
    if result.wasSuccessful():
        print(f"\nPASS: {result.testsRun} checks -- every parser counts what its source really sends, "
              f"the guard refuses at 49 % and accepts at 50 %, CelesTrak's text is not an error, a "
              f"missing secret is a skip, and a whole run writes the index the contract fixes.")
        return 0
    return 1


if __name__ == "__main__":
    sys.exit(main())
