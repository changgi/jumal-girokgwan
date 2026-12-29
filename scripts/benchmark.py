#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""benchmark.py — 주말 기록관 지도: 단순 Baseline vs 앱 로직 실측 (내부 시나리오 24건).

  python3 scripts/benchmark.py            # reports/benchmark.json 기록 + 표 출력
  python3 scripts/benchmark.py --gate --no-write   # 게이트(문서 숫자 대조용, 쓰기 없음)

숫자는 이 스크립트의 출력에서만 나온다. 내부 시나리오 실측이며 실사용자 수가 아니다.
"""
import argparse
import json
import pathlib
import statistics
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import engine_run as er  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'reports' / 'benchmark.json'
REPEATS = 7


def prf(tp, fp, fn):
    p = tp / (tp + fp) if (tp + fp) else 0.0
    r = tp / (tp + fn) if (tp + fn) else 0.0
    f = 2 * p * r / (p + r) if (p + r) else 0.0
    return p, r, f


def run():
    ctx = er.load()
    chs = er.channels(ctx)
    meta = er.meta(ctx)
    scs = er.scenarios(ctx)
    total_channels = len(chs)
    if total_channels != 43:
        raise AssertionError(total_channels)

    per = []
    for sc in scs:
        expect = set(sc['expect'])
        b = er.baseline(ctx, sc)
        a, badges = er.answer(ctx, sc)
        for name, res in (('baseline', b), ('app', a)):
            rset = set(res)
            tp = len(rset & expect); fp = len(rset - expect); fn = len(expect - rset)
            per.append({'id': sc['id'], 'kind': sc['kind'], 'system': name, 'returned': len(res),
                        'tp': tp, 'fp': fp, 'fn': fn, 'exact': rset == expect})
        per[-1]['badges'] = badges

    out = {'meta': {'generatedAt': '2026-12-29', 'scenarios': len(scs), 'channels': total_channels,
                    'oldDocs': meta['oldDocs'], 'ledgerTotal': meta['ledgerTotal'], 'repeats': REPEATS,
                    'note': '내부 시나리오 실측 · 실사용자 수 아님'},
           'systems': {}, 'scenarios': []}

    for system in ('baseline', 'app'):
        rows = [r for r in per if r['system'] == system]
        tp = sum(r['tp'] for r in rows); fp = sum(r['fp'] for r in rows); fn = sum(r['fn'] for r in rows)
        p, r_, f = prf(tp, fp, fn)
        times = []
        for sc in scs:
            # 7회 반복: 결정적이므로 결과는 같고 시간 모델 값만 같은 값으로 반복 측정
            for _ in range(REPEATS):
                n = len(er.search(ctx, sc)) if system == 'app' else len(er.baseline(ctx, sc))
                times.append(float(er.estimate_seconds(ctx, system, sc, n)))
        out['systems'][system] = {
            'tp': tp, 'fp': fp, 'fn': fn, 'precision': round(p, 3), 'recall': round(r_, 3), 'f1': round(f, 3),
            'exactScenarios': sum(1 for r in rows if r['exact']),
            'avgSeconds': round(statistics.mean(times), 1), 'medianSeconds': round(statistics.median(times), 1),
            'maxSeconds': round(max(times), 1), 'minSeconds': round(min(times), 1),
        }
        # 지역 필터가 걸린 시나리오만 따로: 정밀도(=필터 정확도)
        rt = [r for r in rows if r['kind'] == 'region+topic']
        rtp = sum(x['tp'] for x in rt); rfp = sum(x['fp'] for x in rt); rfn = sum(x['fn'] for x in rt)
        rp, rr, rf = prf(rtp, rfp, rfn)
        out['systems'][system]['regionFilter'] = {'scenarios': len(rt), 'precision': round(rp, 3), 'recall': round(rr, 3), 'f1': round(rf, 3), 'tp': rtp, 'fp': rfp, 'fn': rfn}

    out['scenarios'] = [{'id': r['id'], 'kind': r['kind'], 'system': r['system'], 'returned': r['returned'],
                         'tp': r['tp'], 'fp': r['fp'], 'fn': r['fn'], 'exact': r['exact']} for r in per]
    out['timeModel'] = {'baselinePerChannelSec': 42, 'typeSec': 15, 'clickSec': 3, 'readTopN': 3, 'readEachSec': 8,
                        'baselineSeconds': 43 * 42, 'note': '화면 조작 횟수 × 항목당 가정 시간으로 환산한 내부 모델값(실측 체감 시간 아님)'}
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--gate', action='store_true')
    ap.add_argument('--no-write', action='store_true')
    args = ap.parse_args()
    rep = run()
    b, a = rep['systems']['baseline'], rep['systems']['app']
    print('시나리오 %d건 · 채널 %d곳' % (rep['meta']['scenarios'], rep['meta']['channels']))
    for k in ('baseline', 'app'):
        s = rep['systems'][k]
        print('%-8s P %.3f R %.3f F1 %.3f  exact %d/%d  평균 %.1fs  최대 %.1fs  지역필터 P %.3f' % (
            k, s['precision'], s['recall'], s['f1'], s['exactScenarios'], rep['meta']['scenarios'], s['avgSeconds'], s['maxSeconds'], s['regionFilter']['precision']))
    print('시간 모델: baseline %.1f분 → app 평균 %.2f분 (최대 %.2f분)' % (
        rep['timeModel']['baselineSeconds'] / 60, a['avgSeconds'] / 60, a['maxSeconds'] / 60))
    if not args.no_write:
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(rep, ensure_ascii=False, indent=1), encoding='utf-8')
        print('wrote', OUT)
    if args.gate:
        ok = (a['f1'] == 1.0 and a['exactScenarios'] == rep['meta']['scenarios'] and a['fn'] == 0
              and b['f1'] < a['f1'] and a['regionFilter']['precision'] == 1.0)
        print('GATE', 'PASS' if ok else 'FAIL')
        sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
