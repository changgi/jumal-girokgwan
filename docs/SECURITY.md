# jumal-girokgwan — 위협 모델 (SECURITY.md)

> 위험을 재는 기준. 기능을 더할 때 **신뢰 경계**를 먼저 본다.
> 최종 갱신: 2026-12-29

## 자산 (Assets)

- 사용자의 검색어 — 브라우저 안에서만 쓰고 어디에도 저장·전송하지 않는다.
- 공개 데이터의 무결성: 43개 채널 목록·원장 카운트·공식 주소(`data/channels.js`).
- 저장소 자체의 정적 자산(HTML/CSS/JS)과 GitHub Pages 배포.

## 행위자 (Actors)

- 방문자(브라우저), 저장소에 기여하는 사람·에이전트, 외부 링크 대상 기관 사이트, 악의적 링크 조작자.

## 신뢰 경계 (Trust boundaries)

- 검색 입력창과 URL 해시(브라우저 안, 서버 없음).
- `data/channels.js` 안의 외부 URL(공식 사이트·지도 검색) — 누르면 다른 출처로 나간다.
- GitHub Actions 가 받아 오는 외부 행동(체크아웃·gitleaks).

## 위협 (Threats · STRIDE)

- **스푸핑/탐색(Tampering)**: 채널 목록의 공식 주소가 바뀌어 사용자가 악성 사이트로 간다 → `https://` 만 허용하고 시험에서 스킴을 검사한다. 외부 링크는 `rel="noopener noreferrer"` + `target="_blank"`.
- **정보 노출(Information disclosure)**: 검색어가 어딘가로 전송된다 → 네트워크 요청 0(엔진은 `fetch`·`XMLHttpRequest`·`localStorage` 미사용, 시험이 막는다).
- **스크립트 주입(스크립팅)**: 데이터에 HTML 이 섞여 주입된다 → 화면은 전부 `textContent` 로만 그린다(innerHTML 0).
- **가용성(DoS)**: 없는 데이터·빈 검색 → 빈 상태 문구, 예외 0.

## 비밀 관리 (Secrets)

- 저장소에 키·토큰·비밀을 두지 않는다(외부 API 0). CI 의 `GITHUB_TOKEN` 만 기본 제공 값을 읽기 전용으로 쓴다.
- 공개 기관 주소·공개 수치만 담는다(개인정보 0, 실명 0 — 페르소나는 '가상'이라 표시).

## 취약점 신고 (Reporting)

- GitHub 저장소의 비공개 보안 이슈(Report a vulnerability) 또는 이슈로 알린다. 7일 안에 확인하고 재현 → 수정 → 공개 순서로 처리한다.
