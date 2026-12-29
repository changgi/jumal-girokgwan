# EVIDENCE — 주말 기록관 지도 (jumal-girokgwan)

> 이 저장소의 숫자·데이터·화면이 어디서 왔고 어떻게 확인했는지 남긴다. 2026-12-29.

## 1. 데이터 출처 (공개 근거)

| 데이터 | 값 | 원본 | 확인 방법 |
| --- | ---: | --- | --- |
| 기록관 채널 | 43곳 (국내 20 · 해외 21 · 자체 2) | `changgi/korea-archive-mcp` → `docs/channels-inventory.json` (`total: 43`, `kr: 20`, `intl: 21`, `self: 2`) | `data/channels.js`의 `channels.length === 43` — `tests/test_engine.py::test_43_channels_from_kmcp_inventory` |
| 누적 수집 기록 | 1,975건 | 같은 저장소 `docs/data/stats.json` → `by_source` 합계(42개 원 中 41개 > 0) | `data/channels.js`의 `ledger` 합 — `test_counts_from_sources` |
| 고문서 한 장 코퍼스 | 748건 | `changgi/archive-tools` → `mcp/data/curation.json` → `counts.docs = 748` (원 소장처: 한국학중앙연구원 한국고문서자료관, `source.archive`) | `data/channels.js` `meta.oldDocs` |
| 채널 헬스 스냅샷 | 2026-12-06 11:32 UTC 실측 | `korea-archive-mcp/docs/channels-health-snapshot.json` | 카드에는 쓰지 않고 데이터 생성 근거로만 남김 |

- 소재지·주제·공식 주소·방문 열람실 유무는 공개 안내(기관 홈페이지·공개 검색)를 보고 사람이 큐레이션했다(`work-bulssi46/build_channels.py`의 `CUR` 표 → `data/channels.js`).
- 공식 주소 42곳은 2026-12-29에 HTTP 확인을 시도했다: 200 22곳, 봇 차단(403/429/202) 8곳(존재 확인), 해외 접속 차단으로 응답 없음 5곳 중 2곳은 공개 검색으로 주소를 확인(대한민국역사박물관 `much.go.kr`, 국외소재문화유산재단 `overseaschf.or.kr`), 국사편찬위원회 전자사료관은 `archive.history.go.kr` 로 정정. ‘6·25전쟁 아카이브센터’ 주소는 `korea-archive-mcp` 소스의 `https://www.koreanwar.or.kr`.

## 2. 실측 재현

| 명령 | 결과(2026-12-29) |
| --- | --- |
| `python3 -m unittest discover -s tests` | 11 tests OK |
| `python3 scripts/benchmark.py` | 시나리오 24건 · 채널 43곳 · Baseline F1 0.233(0/24) · 앱 F1 1.000(24/24) · 지역 필터 0.375 → 1.000 · 30.1분 → 0.5분 |
| `python3 scripts/benchmark.py --gate --no-write` | GATE PASS |
| `python3 scripts/verify_doc_sync.py --gate` | DOC SYNC PASS — 14개 숫자 × 3개 문서 |
| `LD_LIBRARY_PATH=/workspace/pwlibs python3 scripts/make_screenshots.py` | E2E PASS 9 checks (Chromium) |
| `ui-craft-harness verify_ui_craft.py --file index.html --strict` | CORE 6/6 · EXT 9/9 · craft_score 100.0 A+ · GATE 3/3 PASS |
| `ui-craft-harness slop_scan.py check --path . --gate` | fail 0 · warn 0 · info 0 |
| `agentic-repo-standard repo_standard.py lint` | PASS 100.0 (RS-1~RS-10) |

## 3. 화면 증빙 (`docs/screenshots/`)

| 파일 | 내용 |
| --- | --- |
| `og.png` | 1200×630 공유 카드 |
| `01-desktop-top.png` | 데스크톱 첫 화면(제목·페르소나·전·후 숫자) |
| `02-desktop-full.png` | 데스크톱 전체 |
| `03-demo-filter.png` | 지역 ‘대전·세종·충남’ + 주제 ‘독립운동’ → 3곳 |
| `04-demo-search.png` | 검색어 ‘유관순’ → 1곳 |
| `05-mobile-390-top.png` · `06-mobile-390-full.png` | 390×844 모바일(가로 넘침 0px) |
| `07-mobile-390-demo.png` | 모바일에서 지역 필터 결과 |
| `08-print-a4.png` | A4 인쇄 미리보기 |
| `e2e-results.json` | Chromium 자동 점검 9항목 결과 |

## 4. 시험·점검 스크립트

- `tests/test_engine.py` — 43채널·지역 분포·카운트·시나리오 24건 정확 일치·Baseline 열세·배지·요약·엔진이 외부 요청을 쓰지 않음.
- `scripts/benchmark.py --gate` — 앱 F1 1.000, 정확 일치 24/24, 미탐 0, 지역 필터 1.000, Baseline 보다 나음.
- CI(`.github/workflows/ci.yml`) — gitleaks, 파이썬 구문 검사, 단위 시험, 벤치마크 게이트, 문서 대조, 로컬 서버 200 확인.

## 5. 배포·CI 확인 (2026-12-29)

- 저장소: https://github.com/changgi/jumal-girokgwan (public, MIT) · 라이브: https://changgi.github.io/jumal-girokgwan/ (GitHub Pages main/root, HTTP 200)
- 라이브 E2E: `python3 scripts/make_screenshots.py --live https://changgi.github.io/jumal-girokgwan/` → PASS (`docs/screenshots/e2e-results.json` 의 base가 라이브 URL)
- 라이브 ui-craft: `verify_ui_craft.py --url https://changgi.github.io/jumal-girokgwan/ --strict` → craft_score 100.0 A+ · GATE 3/3 PASS
- CI: GitHub Actions 「CI」 success (gitleaks · 구문 검사 · 단위 시험 · 벤치마크 게이트 · 문서 대조 · 로컬 서버 200). `.github/workflows/ci.yml` 은 gh 앱에 workflows 권한이 없어 push 가 거부되어 GitHub 웹 UI로 커밋했다.
