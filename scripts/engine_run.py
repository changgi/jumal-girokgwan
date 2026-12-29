#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""engine_run.py — 브라우저의 engine/jumal.js 를 QuickJS 에서 그대로 실행하는 시험용 다리.

같은 JS 코드를 시험·벤치마크가 eval 하므로, Python 에 규칙을 다시 적지 않는다(드리프트 0).
"""
import json
import pathlib

import quickjs

ROOT = pathlib.Path(__file__).resolve().parent.parent


def load():
    ctx = quickjs.Context()
    for rel in ('data/channels.js', 'data/scenarios.js', 'engine/jumal.js'):
        ctx.eval((ROOT / rel).read_text(encoding='utf-8'))  # nextsast:ignore KR-GOV-KISA-1-02-CODE-001 — QuickJS 샌드박스에서 저장소 자체 엔진 JS만 실행(사용자 입력·동적 코드 0)
    return ctx


def _json(ctx, expr):
    return json.loads(ctx.eval('JSON.stringify(' + expr + ')'))  # nextsast:ignore KR-GOV-KISA-1-02-CODE-001 — QuickJS 샌드박스 내부 시험 질의(저장소 상수 expr만)


def channels(ctx):
    return _json(ctx, 'JUMAL_DATA.channels')


def meta(ctx):
    return _json(ctx, 'JUMAL_DATA.meta')


def scenarios(ctx):
    return _json(ctx, 'JUMAL_SCENARIOS')


def search(ctx, opts):
    o = json.dumps({'q': opts.get('q', ''), 'region': opts.get('region', 'all'), 'topic': opts.get('topic', 'all')}, ensure_ascii=False)
    return _json(ctx, 'JUMAL_ENGINE.searchChannels(JUMAL_DATA.channels, %s).map(function(c){return c.key})' % o)


def baseline(ctx, opts):
    o = json.dumps({'q': opts.get('q', ''), 'region': opts.get('region', 'all'), 'topic': opts.get('topic', 'all')}, ensure_ascii=False)
    return _json(ctx, 'JUMAL_ENGINE.baselineSearch(JUMAL_DATA.channels, %s).map(function(c){return c.key})' % o)


def answer(ctx, scenario):
    """화면이 하는 일 그대로: 검색 결과와 '주말 상태' 배지를 함께 계산한다."""
    keys = search(ctx, scenario)
    badges = _json(ctx, 'JUMAL_ENGINE.searchChannels(JUMAL_DATA.channels, %s).map(function(c){return JUMAL_ENGINE.weekendBadge(c).code})'
                   % json.dumps({'q': scenario.get('q', ''), 'region': scenario.get('region', 'all'), 'topic': scenario.get('topic', 'all')}, ensure_ascii=False))
    return keys, badges


def estimate_seconds(ctx, system, scenario, result_count):
    o = json.dumps({'q': scenario.get('q', ''), 'region': scenario.get('region', 'all'), 'topic': scenario.get('topic', 'all')}, ensure_ascii=False)
    return ctx.eval('JUMAL_ENGINE.estimateSeconds(%s, %s, %d)' % (json.dumps(system), o, result_count))  # nextsast:ignore KR-GOV-KISA-1-02-CODE-001 — QuickJS 샌드박스의 자체 함수 호출(시험 입력 시나리오, 외부 코드 0)
