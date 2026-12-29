#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""make_screenshots.py — 실제 Chromium(Playwright)으로 화면을 찍고 390px 넘침·콘솔 오류를 잰다.

  LD_LIBRARY_PATH=/workspace/pwlibs python3 scripts/make_screenshots.py [--live URL]
"""
import argparse
import json
import pathlib
import sys

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHOTS = ROOT / 'docs' / 'screenshots'

OG_HTML = """<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#f4efe6;font-family:"Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif;color:#1e2a26;display:flex;flex-direction:column;justify-content:space-between;padding:64px 72px;border-left:24px solid #0b5a45}
.k{font-size:28px;font-weight:600;color:#0b5a45}
h1{font-size:76px;line-height:1.12;letter-spacing:-0.02em;max-width:980px}
.n{font-size:50px;font-weight:700;color:#0b5a45}
.s{font-size:30px;color:#4b5a53}
.u{font-size:26px;color:#4b5a53;border-top:2px solid #d8d1c1;padding-top:20px}
</style></head><body>
<div><p class="k">주말 기록관 지도 · 타산지석 4호</p><h1>내 고향 43개 기록관, 이번 주말 어디부터</h1></div>
<div><p class="n">30.1분 → 0.5분 · 43곳 · 748건</p><p class="s">지역·주제로 고르는 주말 기록관 지도 — 주말 열람실 운영은 확인 필요</p></div>
<p class="u">changgi.github.io/jumal-girokgwan</p>
</body></html>"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', default='')
    args = ap.parse_args()
    base = args.live.rstrip('/') + '/' if args.live else 'file://' + str(ROOT / 'index.html')
    SHOTS.mkdir(parents=True, exist_ok=True)
    res = {'base': base, 'checks': []}

    def note(name, ok, detail):
        res['checks'].append({'name': name, 'ok': bool(ok), 'detail': detail})
        print(('PASS ' if ok else 'FAIL ') + name + ' — ' + str(detail))

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--disable-gpu'])

        # OG 공유 카드 1200×630
        og = b.new_page(viewport={'width': 1200, 'height': 630})
        og.set_content(OG_HTML)
        og.screenshot(path=str(SHOTS / 'og.png'))
        og.close()

        # 데스크톱
        pg = b.new_page(viewport={'width': 1440, 'height': 900})
        errs = []
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(base, wait_until='load')
        pg.wait_for_timeout(400)
        note('desktop console errors 0', len(errs) == 0, errs[:3])
        note('desktop cards 43', pg.locator('#cards .card').count() == 43, pg.locator('#cards .card').count())
        pg.screenshot(path=str(SHOTS / '01-desktop-top.png'))
        pg.screenshot(path=str(SHOTS / '02-desktop-full.png'), full_page=True)

        # 데모: 지역 단추 '대전·세종·충남' + 주제 '독립운동'
        pg.get_by_role('button', name='대전·세종·충남').click()
        pg.wait_for_timeout(150)
        n1 = pg.locator('#cards .card').count()
        note('region chung = 8', n1 == 8, n1)
        pg.get_by_role('button', name='독립운동').click()
        pg.wait_for_timeout(150)
        n2 = pg.locator('#cards .card').count()
        names = pg.locator('#cards .card-name').all_inner_texts()
        note('chung + 독립운동 = 3 (i815, indy, gonghun)', n2 == 3 and '독립기념관 한국독립운동정보시스템' in names, names)
        pg.locator('#demo').scroll_into_view_if_needed()
        pg.wait_for_timeout(200)
        pg.screenshot(path=str(SHOTS / '03-demo-filter.png'))

        # 검색어
        pg.get_by_role('button', name='비우기').click()
        pg.fill('#q', '유관순')
        pg.wait_for_timeout(300)
        n3 = pg.locator('#cards .card').count()
        note('q=유관순 → 1 (독립운동판결문)', n3 == 1, pg.locator('#cards .card-name').all_inner_texts())
        pg.screenshot(path=str(SHOTS / '04-demo-search.png'))

        # 배지: 방문 열람실 기관은 확인 필요
        pg.get_by_role('button', name='비우기').click()
        pg.wait_for_timeout(300)
        check_badges = pg.locator('.badge-check').count()
        online_badges = pg.locator('.badge-online').count()
        note('weekend badges: check 11 / online 32', check_badges == 11 and online_badges == 32, [check_badges, online_badges])
        pg.close()

        # 모바일 390px
        m = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        merrs = []
        m.on('console', lambda x: merrs.append(x.text) if x.type == 'error' else None)
        m.on('pageerror', lambda e: merrs.append(str(e)))
        m.goto(base, wait_until='load')
        m.wait_for_timeout(400)
        sw = m.evaluate('document.documentElement.scrollWidth')
        iw = m.evaluate('window.innerWidth')
        note('390px 가로 넘침 0px', sw <= iw, {'scrollWidth': sw, 'innerWidth': iw})
        note('mobile console errors 0', len(merrs) == 0, merrs[:3])
        small = m.evaluate("""Array.from(document.querySelectorAll('button, a')).filter(function(e){var r=e.getBoundingClientRect(); return r.width>0 && (r.height<44 || r.width<44);}).slice(0,5).map(function(e){return e.textContent.trim().slice(0,20)+':'+Math.round(e.getBoundingClientRect().height);})""")  # nextsast:ignore ULTRA-XPATH-001 — Playwright DOM 터치 타깃 크기 측정(사용자 입력·XPath 아님)
        note('터치 타깃 ≥44px (mobile)', len(small) == 0, small)
        m.screenshot(path=str(SHOTS / '05-mobile-390-top.png'))
        m.screenshot(path=str(SHOTS / '06-mobile-390-full.png'), full_page=True)
        m.get_by_role('button', name='대전·세종·충남').click()
        m.wait_for_timeout(200)
        m.locator('#demo').scroll_into_view_if_needed()
        m.wait_for_timeout(200)
        m.screenshot(path=str(SHOTS / '07-mobile-390-demo.png'))
        m.close()

        # 인쇄 미리보기(A4)
        pr = b.new_page(viewport={'width': 794, 'height': 1123})
        pr.goto(base, wait_until='load')
        pr.wait_for_timeout(300)
        pr.emulate_media(media='print')
        pr.screenshot(path=str(SHOTS / '08-print-a4.png'), full_page=True)
        pr.close()
        b.close()

    ok = all(c['ok'] for c in res['checks'])
    res['ok'] = ok
    (SHOTS / 'e2e-results.json').write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding='utf-8')
    print('E2E', 'PASS' if ok else 'FAIL', len(res['checks']), 'checks')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
