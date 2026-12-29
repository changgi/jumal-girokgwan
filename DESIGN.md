# jumal-girokgwan — 디자인 규칙 (DESIGN.md)

> 화면의 색 · 글꼴 · 간격 · 컴포넌트를 이 문서의 토큰만으로 정한다.
> 최종 갱신: 2026-12-29

## 색 (Color)

- 배경 `--bg #f4efe6` (따뜻한 종이), 표면 `--surface #fffdf8`, 본문 `--ink #1e2a26`, 보조 `--muted #4b5a53`, 선 `--line #d8d1c1`.
- 강조 `--accent #0b5a45` (진한 숲색) · 보조 면 `--accent-soft #dcefe6`.
- 상태: 확인 필요 `--check-bg #fbe9c7` / `--check-ink #6e3d00`, 온라인 `--online-bg #dcefe6` / `--online-ink #0b4a3a`.
- 그라데이션·번지는 그림자·유리(blur) 표면을 쓰지 않는다.

## 글꼴 (Font)

- 글꼴 가족: Pretendard → Apple SD Gothic Neo → Noto Sans KR → Malgun Gothic → system-ui 순 시스템 글꼴. 외부 글꼴 요청 0.
- 크기: h1 `clamp(1.9rem, 6.2vw, 3.1rem)`, h2 `clamp(1.3rem, 3.6vw, 1.65rem)`, 본문 17px(모바일 16.5px), 보조 0.88~0.92rem.
- 굵기: 400 · 600 · 700 만 쓴다(800/900 금지).

## 간격 (Spacing)

- 4px 눈금: 4 · 6 · 8 · 12 · 14 · 16 · 20 · 24 · 28 · 40. 카드 안쪽 16px, 카드 사이 12px, 섹션 위아래 28px.
- 최대 폭 1040px, 좌우 여백 20px(480px 이하 16px).

## 컴포넌트 (Component)

- 단추: 최소 높이 44px, 10px 모서리, 2px 강조 테두리, 기본 표면 → hover 밝은 강조 면. 선택 칩은 `aria-pressed="true"` 일 때 강조색 바탕 + 흰 글자.
- 입력: 최소 높이 48px, 2px 테두리, 초점에서 강조 테두리.
- 카드: 표면 + 1px 선 + 14px 모서리, 제목 · 지역/주제 태그 · 설명 · 배지 · 링크 3개 순서.
- 전환은 색·배경·테두리만 0.15s. 레이아웃 속성(width·height·top·left)은 움직이지 않는다.

## 접근성 (Accessibility)

- 본문 대비 4.5:1 이상(본문 #1e2a26 on #fffdf8 ≈ 13:1, 보조 #4b5a53 on #fffdf8 ≈ 7:1).
- `:focus-visible` 3px 강조 외곽선, 건너뛰기 링크, 단일 `<h1>`, `lang="ko"`.
- 터치 타깃 44×44px 이상, `touch-action: manipulation`, 확대 차단 금지.
- `prefers-reduced-motion: reduce` 에서 전환·스크롤 애니메이션을 끈다.
- 인쇄(A4)에서 조작부·안내문을 숨기고 카드만 쪽 나눔을 지켜 출력한다.
