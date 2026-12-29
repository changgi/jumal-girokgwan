#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""시험 — engine/jumal.js 를 QuickJS 에서 그대로 실행해 규칙을 확인한다."""
import json
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
import engine_run as er  # noqa: E402


class JumalEngineTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.ctx = er.load()
        cls.channels = er.channels(cls.ctx)
        cls.meta = er.meta(cls.ctx)
        cls.scenarios = er.scenarios(cls.ctx)

    def test_43_channels_from_kmcp_inventory(self):
        self.assertEqual(len(self.channels), 43)
        self.assertEqual(len({c['key'] for c in self.channels}), 43)
        self.assertEqual(self.meta['total'], 43)
        self.assertEqual(self.meta['kr'], 20)
        self.assertEqual(sum(1 for c in self.channels if c['region'] == 'overseas'), 21)
        self.assertEqual(sum(1 for c in self.channels if c['region'] == 'online'), 2)

    def test_region_counts_sum(self):
        regions = [c['region'] for c in self.channels]
        self.assertEqual(regions.count('seoul'), 9)
        self.assertEqual(regions.count('gyeonggi'), 3)
        self.assertEqual(regions.count('chung'), 8)

    def test_counts_from_sources(self):
        self.assertEqual(self.meta['ledgerTotal'], 1975)
        self.assertEqual(self.meta['oldDocs'], 748)
        aks = [c for c in self.channels if c['key'] == 'aks'][0]
        self.assertEqual(aks['ledger'], 103)
        nara = [c for c in self.channels if c['key'] == 'nara'][0]
        self.assertEqual(nara['ledger'], 200)

    def test_every_channel_has_topic_url_and_https(self):
        topics = set(json.loads(self.ctx.eval('JSON.stringify(JUMAL_ENGINE.TOPICS)')))  # nextsast:ignore KR-GOV-KISA-1-02-CODE-001 — QuickJS 샌드박스에서 자체 엔진 상수 읽기(사용자 입력 아님)
        for c in self.channels:
            self.assertTrue(c['topics'], c['key'])
            self.assertTrue(set(c['topics']) <= topics, (c['key'], c['topics']))
            self.assertTrue(c['url'].startswith('https://'), c['key'])
            self.assertTrue(c['searchUrl'].startswith('https://korea.archives.ai.kr/channels?q='), c['key'])
            self.assertTrue(c['mapUrl'].startswith('https://map.naver.com/p/search/'), c['key'])

    def test_all_24_scenarios_exact(self):
        for sc in self.scenarios:
            got = er.search(self.ctx, sc)
            self.assertEqual(len(got), len(set(got)), sc['id'])
            self.assertEqual(set(got), set(sc['expect']), '%s %s' % (sc['id'], sc['need']))

    def test_baseline_never_exact(self):
        exact = 0
        for sc in self.scenarios:
            if set(er.baseline(self.ctx, sc)) == set(sc['expect']):
                exact += 1
        self.assertEqual(exact, 0)

    def test_weekend_badge(self):
        js = "JSON.stringify(JUMAL_DATA.channels.map(function(c){return [c.key, JUMAL_ENGINE.weekendBadge(c).code]}))"
        pairs = dict(json.loads(self.ctx.eval(js)))  # nextsast:ignore KR-GOV-KISA-1-02-CODE-001 — QuickJS 샌드박스에서 자체 엔진 함수 실행(테스트 상수 JS)
        self.assertEqual(pairs['archives'], 'check')
        self.assertEqual(pairs['nara'], 'online')
        self.assertEqual(sum(1 for v in pairs.values() if v == 'check'), sum(1 for c in self.channels if c['visit']))

    def test_summarize(self):
        s = json.loads(self.ctx.eval('JSON.stringify(JUMAL_ENGINE.summarize(JUMAL_DATA.channels))'))  # nextsast:ignore KR-GOV-KISA-1-02-CODE-001 — QuickJS 샌드박스에서 자체 엔진 함수 실행(사용자 입력 아님)
        self.assertEqual(s['total'], 43)
        self.assertEqual(s['visit'] + s['onlineOnly'], 43)

    def test_engine_is_self_contained(self):
        code = (ROOT / 'engine' / 'jumal.js').read_text(encoding='utf-8')
        for bad in ('fetch(', 'XMLHttpRequest', 'localStorage', 'document.', 'eval('):  # nextsast:ignore KR-GOV-KISA-1-02-CODE-001 — 자체 엔진 JS에 금지 API가 없는지 보는 문자열 목록
            self.assertNotIn(bad, code)

    def test_empty_query_region_only(self):
        self.assertEqual(len(er.search(self.ctx, {'region': 'online'})), 2)
        self.assertEqual(len(er.search(self.ctx, {'region': 'all'})), 43)

    def test_unknown_token_returns_nothing(self):
        self.assertEqual(er.search(self.ctx, {'q': 'zzzz없는말'}), [])


if __name__ == '__main__':
    unittest.main()
