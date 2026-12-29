#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_doc_sync.py — reports/benchmark.json 의 숫자가 README·BENCHMARK_REPORT·index.html 과 같은지 대조한다.

  python3 scripts/verify_doc_sync.py [--gate]
"""
import argparse
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
REP = ROOT / 'reports' / 'benchmark.json'


def fmt_s(v):
    return ('%.1f' % v)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--gate', action='store_true')
    args = ap.parse_args()
    rep = json.loads(REP.read_text(encoding='utf-8'))
    b, a = rep['systems']['baseline'], rep['systems']['app']
    mins_b = rep['timeModel']['baselineSeconds'] / 60
    avg_min = a['avgSeconds'] / 60
    expect = [
        '%.3f' % b['precision'], '%.3f' % b['recall'], '%.3f' % b['f1'],
        '%.3f' % a['precision'], '%.3f' % a['f1'],
        '%d/%d' % (b['exactScenarios'], rep['meta']['scenarios']),
        '%d/%d' % (a['exactScenarios'], rep['meta']['scenarios']),
        '%.3f' % b['regionFilter']['precision'], '%.3f' % a['regionFilter']['precision'],
        fmt_s(mins_b) + '분', fmt_s(avg_min) + '분',
        str(rep['meta']['channels']) + '곳', str(rep['meta']['oldDocs']) + '건',
        '{:,}'.format(rep['meta']['ledgerTotal']),
    ]
    docs = {p: (ROOT / p).read_text(encoding='utf-8') for p in ('README.md', 'BENCHMARK_REPORT.md', 'index.html')}
    missing = []
    for path, text in docs.items():
        for e in expect:
            if e not in text:
                missing.append('%s 에 "%s" 없음' % (path, e))
    if missing:
        print('DOC SYNC FAIL')
        for m in missing:
            print(' -', m)
        sys.exit(1 if args.gate else 0)
    print('DOC SYNC PASS — %d개 숫자 × %d개 문서 대조' % (len(expect), len(docs)))
    sys.exit(0)


if __name__ == '__main__':
    main()
