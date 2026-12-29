// 43개 기록관 채널 — korea-archive-mcp 인벤토리(43채널) + 원장 카운트(stats.json, 2026-12-24) + archive-tools 고문서 한 장 코퍼스 748건
// 소재지·주제·공식 주소는 공개 안내 기준 큐레이션. 주말 열람실 운영은 기관마다 달라 '확인 필요'로 표시한다.
(function(g){
  var DATA = {
 "meta": {
  "generatedAt": "2026-12-06T11:29:34.497Z",
  "total": 43,
  "kr": 20,
  "intl": 17,
  "self": 2,
  "ledgerTotal": 1975,
  "oldDocs": 748,
  "sources": [
   "korea-archive-mcp docs/channels-inventory.json (42/43 원장 카운트)",
   "docs/data/stats.json by_source",
   "archive-tools mcp/data/curation.json counts.docs=748"
  ]
 },
 "channels": [
  {
   "key": "archives",
   "name": "국가기록원",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "필수",
   "note": "",
   "gold": "한국전쟁",
   "region": "chung",
   "regionKo": "대전·세종·충남",
   "city": "대전",
   "topics": [
    "근현대·행정",
    "전쟁·6·25"
   ],
   "url": "https://www.archives.go.kr",
   "visit": true,
   "note2": "본원 대전 · 서울기록관(성남) · 역사기록관(부산)",
   "ledger": 40,
   "health": {
    "status": "red",
    "ms": 937,
    "count": null
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%ED%95%9C%EA%B5%AD%EC%A0%84%EC%9F%81&ch=archives",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EA%B0%80%EA%B8%B0%EB%A1%9D%EC%9B%90"
  },
  {
   "key": "nlk",
   "name": "국립중앙도서관",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "필수",
   "note": "",
   "gold": "한국전쟁",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울 서초",
   "topics": [
    "근현대·행정",
    "신문·영상"
   ],
   "url": "https://www.nl.go.kr",
   "visit": true,
   "note2": "",
   "ledger": 71,
   "health": {
    "status": "green",
    "ms": 1233,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%ED%95%9C%EA%B5%AD%EC%A0%84%EC%9F%81&ch=nlk",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EB%A6%BD%EC%A4%91%EC%95%99%EB%8F%84%EC%84%9C%EA%B4%80"
  },
  {
   "key": "nedb",
   "name": "국가기록원 개방데이터",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "조건부",
   "note": "설정 시 색인, 없으면 한국사DB 라이브 폴백",
   "gold": "한강",
   "region": "chung",
   "regionKo": "대전·세종·충남",
   "city": "대전",
   "topics": [
    "근현대·행정"
   ],
   "url": "https://www.archives.go.kr",
   "visit": false,
   "note2": "",
   "ledger": 60,
   "health": {
    "status": "green",
    "ms": 12129,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%ED%95%9C%EA%B0%95&ch=nedb",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EA%B0%80%EA%B8%B0%EB%A1%9D%EC%9B%90%20%EA%B0%9C%EB%B0%A9%EB%8D%B0%EC%9D%B4%ED%84%B0"
  },
  {
   "key": "koreanwar",
   "name": "KOREAN WAR ARCHIVES 6·25전쟁 아카이브센터",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "조건부",
   "note": "토큰 승인 시 OpenAPI 메타·KOGL 채널 추가",
   "gold": "장진호",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울 용산",
   "topics": [
    "전쟁·6·25"
   ],
   "url": "https://www.koreanwar.or.kr",
   "visit": true,
   "note2": "전쟁기념관 2층 6·25전쟁 아카이브센터",
   "ledger": 106,
   "health": {
    "status": "green",
    "ms": 2219,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%9E%A5%EC%A7%84%ED%98%B8&ch=koreanwar",
   "mapUrl": "https://map.naver.com/p/search/KOREAN%20WAR%20ARCHIVES%206%C2%B725%EC%A0%84%EC%9F%81%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C%EC%84%BC%ED%84%B0"
  },
  {
   "key": "earchive",
   "name": "국사편찬위원회 전자사료관",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "",
   "gold": "제주도",
   "region": "gyeonggi",
   "regionKo": "경기·인천",
   "city": "과천",
   "topics": [
    "고문서·왕실",
    "독립운동"
   ],
   "url": "https://archive.history.go.kr",
   "visit": true,
   "note2": "",
   "ledger": 71,
   "health": {
    "status": "green",
    "ms": 2093,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%A0%9C%EC%A3%BC%EB%8F%84&ch=earchive",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EC%82%AC%ED%8E%B8%EC%B0%AC%EC%9C%84%EC%9B%90%ED%9A%8C%20%EC%A0%84%EC%9E%90%EC%82%AC%EB%A3%8C%EA%B4%80"
  },
  {
   "key": "i815",
   "name": "독립기념관 한국독립운동정보시스템",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "",
   "gold": "안중근",
   "region": "chung",
   "regionKo": "대전·세종·충남",
   "city": "충남 천안",
   "topics": [
    "독립운동"
   ],
   "url": "https://search.i815.or.kr",
   "visit": true,
   "note2": "",
   "ledger": 43,
   "health": {
    "status": "green",
    "ms": 3724,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%95%88%EC%A4%91%EA%B7%BC&ch=i815",
   "mapUrl": "https://map.naver.com/p/search/%EB%8F%85%EB%A6%BD%EA%B8%B0%EB%85%90%EA%B4%80%20%ED%95%9C%EA%B5%AD%EB%8F%85%EB%A6%BD%EC%9A%B4%EB%8F%99%EC%A0%95%EB%B3%B4%EC%8B%9C%EC%8A%A4%ED%85%9C"
  },
  {
   "key": "gonghun",
   "name": "국가보훈부 공훈전자사료관",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "",
   "gold": "안중근",
   "region": "chung",
   "regionKo": "대전·세종·충남",
   "city": "세종",
   "topics": [
    "독립운동"
   ],
   "url": "https://e-gonghun.mpva.go.kr",
   "visit": false,
   "note2": "",
   "ledger": 3,
   "health": {
    "status": "green",
    "ms": 1203,
    "count": 1
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%95%88%EC%A4%91%EA%B7%BC&ch=gonghun",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EA%B0%80%EB%B3%B4%ED%9B%88%EB%B6%80%20%EA%B3%B5%ED%9B%88%EC%A0%84%EC%9E%90%EC%82%AC%EB%A3%8C%EA%B4%80"
  },
  {
   "key": "ktv",
   "name": "KTV e영상역사관",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "",
   "gold": "대한뉴스",
   "region": "chung",
   "regionKo": "대전·세종·충남",
   "city": "세종",
   "topics": [
    "신문·영상"
   ],
   "url": "https://www.ehistory.go.kr",
   "visit": false,
   "note2": "한국정책방송원 e영상역사관(대한뉴스)",
   "ledger": 104,
   "health": {
    "status": "green",
    "ms": 1819,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EB%8C%80%ED%95%9C%EB%89%B4%EC%8A%A4&ch=ktv",
   "mapUrl": "https://map.naver.com/p/search/KTV%20e%EC%98%81%EC%83%81%EC%97%AD%EC%82%AC%EA%B4%80"
  },
  {
   "key": "oldnews",
   "name": "국립중앙도서관 대한민국 신문 아카이브",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "신문 1883~1960 — nlk와 같은 기관의 다른 창구",
   "gold": "의병",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울 서초",
   "topics": [
    "신문·영상"
   ],
   "url": "https://nl.go.kr/newspaper/",
   "visit": true,
   "note2": "신문 1883~1960 · 국립중앙도서관의 다른 창구",
   "ledger": 137,
   "health": {
    "status": "green",
    "ms": 2172,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%9D%98%EB%B3%91&ch=oldnews",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EB%A6%BD%EC%A4%91%EC%95%99%EB%8F%84%EC%84%9C%EA%B4%80%20%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD%20%EC%8B%A0%EB%AC%B8%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C"
  },
  {
   "key": "much",
   "name": "대한민국역사박물관",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "e뮤지엄 계열 소장품·공공누리 표기",
   "gold": "판문점",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울 종로",
   "topics": [
    "근현대·행정",
    "문화유산"
   ],
   "url": "https://www.much.go.kr",
   "visit": true,
   "note2": "",
   "ledger": 14,
   "health": {
    "status": "green",
    "ms": 2157,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%ED%8C%90%EB%AC%B8%EC%A0%90&ch=much",
   "mapUrl": "https://map.naver.com/p/search/%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD%EC%97%AD%EC%82%AC%EB%B0%95%EB%AC%BC%EA%B4%80"
  },
  {
   "key": "indy",
   "name": "국가기록원 독립운동판결문",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "본체 점검 시 부분 대체 테마관",
   "gold": "유관순",
   "region": "chung",
   "regionKo": "대전·세종·충남",
   "city": "대전",
   "topics": [
    "독립운동"
   ],
   "url": "https://www.archives.go.kr",
   "visit": false,
   "note2": "국가기록원 독립운동판결문 테마관",
   "ledger": 12,
   "health": {
    "status": "green",
    "ms": 1067,
    "count": 2
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%9C%A0%EA%B4%80%EC%88%9C&ch=indy",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EA%B0%80%EA%B8%B0%EB%A1%9D%EC%9B%90%20%EB%8F%85%EB%A6%BD%EC%9A%B4%EB%8F%99%ED%8C%90%EA%B2%B0%EB%AC%B8"
  },
  {
   "key": "heritage",
   "name": "국가유산청 국가유산포털",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "국보·보물·사적",
   "gold": "숭례문",
   "region": "chung",
   "regionKo": "대전·세종·충남",
   "city": "대전",
   "topics": [
    "문화유산"
   ],
   "url": "https://www.heritage.go.kr",
   "visit": false,
   "note2": "국보·보물·사적",
   "ledger": 9,
   "health": {
    "status": "green",
    "ms": 1644,
    "count": 2
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%88%AD%EB%A1%80%EB%AC%B8&ch=heritage",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EA%B0%80%EC%9C%A0%EC%82%B0%EC%B2%AD%20%EA%B5%AD%EA%B0%80%EC%9C%A0%EC%82%B0%ED%8F%AC%ED%84%B8"
  },
  {
   "key": "kyudb",
   "name": "서울대 규장각한국학연구원",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "",
   "gold": "절목",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울 관악",
   "topics": [
    "고문서·왕실"
   ],
   "url": "https://kyudb.snu.ac.kr",
   "visit": true,
   "note2": "",
   "ledger": 39,
   "health": {
    "status": "green",
    "ms": 23,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%A0%88%EB%AA%A9&ch=kyudb",
   "mapUrl": "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%EB%8C%80%20%EA%B7%9C%EC%9E%A5%EA%B0%81%ED%95%9C%EA%B5%AD%ED%95%99%EC%97%B0%EA%B5%AC%EC%9B%90"
  },
  {
   "key": "jsg",
   "name": "한국학중앙연구원 장서각",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "",
   "gold": "의궤",
   "region": "gyeonggi",
   "regionKo": "경기·인천",
   "city": "경기 성남",
   "topics": [
    "고문서·왕실"
   ],
   "url": "https://jsg.aks.ac.kr",
   "visit": true,
   "note2": "",
   "ledger": 38,
   "health": {
    "status": "green",
    "ms": 3715,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%9D%98%EA%B6%A4&ch=jsg",
   "mapUrl": "https://map.naver.com/p/search/%ED%95%9C%EA%B5%AD%ED%95%99%EC%A4%91%EC%95%99%EC%97%B0%EA%B5%AC%EC%9B%90%20%EC%9E%A5%EC%84%9C%EA%B0%81"
  },
  {
   "key": "itkc",
   "name": "한국고전번역원 한국고전종합DB",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "",
   "gold": "임진왜란",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울",
   "topics": [
    "고문서·왕실"
   ],
   "url": "https://db.itkc.or.kr",
   "visit": false,
   "note2": "문집·실록·승정원일기·일성록",
   "ledger": 26,
   "health": {
    "status": "green",
    "ms": 516,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%9E%84%EC%A7%84%EC%99%9C%EB%9E%80&ch=itkc",
   "mapUrl": "https://map.naver.com/p/search/%ED%95%9C%EA%B5%AD%EA%B3%A0%EC%A0%84%EB%B2%88%EC%97%AD%EC%9B%90%20%ED%95%9C%EA%B5%AD%EA%B3%A0%EC%A0%84%EC%A2%85%ED%95%A9DB"
  },
  {
   "key": "seoul",
   "name": "서울기록원",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "국가기록원 점검 시 부분 대체 경로",
   "gold": "한강",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울 은평",
   "topics": [
    "근현대·행정"
   ],
   "url": "https://archives.seoul.go.kr",
   "visit": true,
   "note2": "",
   "ledger": 31,
   "health": {
    "status": "green",
    "ms": 2672,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%ED%95%9C%EA%B0%95&ch=seoul",
   "mapUrl": "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%EA%B8%B0%EB%A1%9D%EC%9B%90"
  },
  {
   "key": "foia",
   "name": "정보공개포털·서울소통광장",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "본문 열람은 브라우저 전용",
   "gold": "회의",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울",
   "topics": [
    "근현대·행정"
   ],
   "url": "https://www.open.go.kr",
   "visit": false,
   "note2": "정보공개포털·서울소통광장(본문 열람은 브라우저 전용)",
   "ledger": 23,
   "health": {
    "status": "green",
    "ms": 2333,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%ED%9A%8C%EC%9D%98&ch=foia",
   "mapUrl": "https://map.naver.com/p/search/%EC%A0%95%EB%B3%B4%EA%B3%B5%EA%B0%9C%ED%8F%AC%ED%84%B8%C2%B7%EC%84%9C%EC%9A%B8%EC%86%8C%ED%86%B5%EA%B4%91%EC%9E%A5"
  },
  {
   "key": "aks",
   "name": "한국학중앙연구원 한국고문서자료관",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "문중·서원 고문서 172곳",
   "gold": "문중",
   "region": "gyeonggi",
   "regionKo": "경기·인천",
   "city": "경기 성남",
   "topics": [
    "고문서·왕실"
   ],
   "url": "https://archive.aks.ac.kr",
   "visit": true,
   "note2": "문중·서원 고문서 172곳 · 고문서 한 장 코퍼스 748건의 원 소장처",
   "ledger": 103,
   "health": {
    "status": "green",
    "ms": 6,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EB%AC%B8%EC%A4%91&ch=aks",
   "mapUrl": "https://map.naver.com/p/search/%ED%95%9C%EA%B5%AD%ED%95%99%EC%A4%91%EC%95%99%EC%97%B0%EA%B5%AC%EC%9B%90%20%ED%95%9C%EA%B5%AD%EA%B3%A0%EB%AC%B8%EC%84%9C%EC%9E%90%EB%A3%8C%EA%B4%80"
  },
  {
   "key": "okchf",
   "name": "국외소재문화유산재단 대국민 아카이브",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "조사보고서·발간자료",
   "gold": "불화",
   "region": "seoul",
   "regionKo": "서울",
   "city": "서울 마포",
   "topics": [
    "문화유산",
    "해외·국제"
   ],
   "url": "https://overseaschf.or.kr/",
   "visit": false,
   "note2": "조사보고서·발간자료",
   "ledger": 35,
   "health": {
    "status": "green",
    "ms": 2065,
    "count": 4
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EB%B6%88%ED%99%94&ch=okchf",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EC%99%B8%EC%86%8C%EC%9E%AC%EB%AC%B8%ED%99%94%EC%9C%A0%EC%82%B0%EC%9E%AC%EB%8B%A8%20%EB%8C%80%EA%B5%AD%EB%AF%BC%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C"
  },
  {
   "key": "nrich",
   "name": "국립문화유산연구원 국가유산 지식이음",
   "country": "KR",
   "countryKo": "대한민국",
   "kind": "domestic",
   "keyMode": "무키",
   "note": "연구DB 정적 색인 포함",
   "gold": "미륵사",
   "region": "chung",
   "regionKo": "대전·세종·충남",
   "city": "대전",
   "topics": [
    "문화유산"
   ],
   "url": "https://portal.nrich.go.kr",
   "visit": false,
   "note2": "연구DB 정적 색인 포함",
   "ledger": 46,
   "health": {
    "status": "green",
    "ms": 2933,
    "count": 5
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EB%AF%B8%EB%A5%B5%EC%82%AC&ch=nrich",
   "mapUrl": "https://map.naver.com/p/search/%EA%B5%AD%EB%A6%BD%EB%AC%B8%ED%99%94%EC%9C%A0%EC%82%B0%EC%97%B0%EA%B5%AC%EC%9B%90%20%EA%B5%AD%EA%B0%80%EC%9C%A0%EC%82%B0%20%EC%A7%80%EC%8B%9D%EC%9D%B4%EC%9D%8C"
  },
  {
   "key": "nara",
   "name": "U.S. National Archives (NARA)",
   "country": "US",
   "countryKo": "미국",
   "kind": "intl",
   "keyMode": "필수",
   "note": "",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "미국",
   "topics": [
    "전쟁·6·25",
    "근현대·행정",
    "해외·국제"
   ],
   "url": "https://www.archives.gov",
   "visit": false,
   "note2": "",
   "ledger": 200,
   "health": {
    "status": "green",
    "ms": 2661,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=nara",
   "mapUrl": "https://map.naver.com/p/search/U.S.%20National%20Archives%20%28NARA%29"
  },
  {
   "key": "smithsonian",
   "name": "스미스소니언 협회(Open Access)",
   "country": "US",
   "countryKo": "미국",
   "kind": "intl",
   "keyMode": "필수",
   "note": "",
   "gold": "Korean War",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "미국",
   "topics": [
    "문화유산",
    "전쟁·6·25",
    "해외·국제"
   ],
   "url": "https://www.si.edu",
   "visit": false,
   "note2": "",
   "ledger": 5,
   "health": {
    "status": "green",
    "ms": 705,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korean%20War&ch=smithsonian",
   "mapUrl": "https://map.naver.com/p/search/%EC%8A%A4%EB%AF%B8%EC%8A%A4%EC%86%8C%EB%8B%88%EC%96%B8%20%ED%98%91%ED%9A%8C%28Open%20Access%29"
  },
  {
   "key": "dpla",
   "name": "미국 디지털공공도서관(DPLA)",
   "country": "US",
   "countryKo": "미국",
   "kind": "intl",
   "keyMode": "필수",
   "note": "미국 도서관·박물관·기록관 집계 — 원 소장처는 provider",
   "gold": "Korean War",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "미국",
   "topics": [
    "근현대·행정",
    "해외·국제"
   ],
   "url": "https://dp.la",
   "visit": false,
   "note2": "미국 도서관·박물관·기록관 집계",
   "ledger": 39,
   "health": {
    "status": "green",
    "ms": 796,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korean%20War&ch=dpla",
   "mapUrl": "https://map.naver.com/p/search/%EB%AF%B8%EA%B5%AD%20%EB%94%94%EC%A7%80%ED%84%B8%EA%B3%B5%EA%B3%B5%EB%8F%84%EC%84%9C%EA%B4%80%28DPLA%29"
  },
  {
   "key": "artmus",
   "name": "미국 미술관 3곳(메트로폴리탄·시카고·클리블랜드)",
   "country": "US",
   "countryKo": "미국",
   "kind": "intl",
   "keyMode": "무키",
   "note": "메트로폴리탄·시카고·클리블랜드 3곳(한국 관련만)",
   "gold": "Korea Joseon",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "미국",
   "topics": [
    "문화유산",
    "해외·국제"
   ],
   "url": "https://www.metmuseum.org",
   "visit": false,
   "note2": "메트로폴리탄·시카고·클리블랜드 3곳(한국 관련만)",
   "ledger": 12,
   "health": {
    "status": "green",
    "ms": 2524,
    "count": 2
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea%20Joseon&ch=artmus",
   "mapUrl": "https://map.naver.com/p/search/%EB%AF%B8%EA%B5%AD%20%EB%AF%B8%EC%88%A0%EA%B4%80%203%EA%B3%B3%28%EB%A9%94%ED%8A%B8%EB%A1%9C%ED%8F%B4%EB%A6%AC%ED%83%84%C2%B7%EC%8B%9C%EC%B9%B4%EA%B3%A0%C2%B7%ED%81%B4%EB%A6%AC%EB%B8%94%EB%9E%9C%EB%93%9C%29"
  },
  {
   "key": "frus",
   "name": "미 국무부 외교문서(FRUS)",
   "country": "US",
   "countryKo": "미국",
   "kind": "intl",
   "keyMode": "무키",
   "note": "미 국무부 외교문서 정본 시리즈",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "미국",
   "topics": [
    "전쟁·6·25",
    "해외·국제"
   ],
   "url": "https://history.state.gov",
   "visit": false,
   "note2": "미 국무부 외교문서 정본 시리즈",
   "ledger": 7,
   "health": {
    "status": "green",
    "ms": 1161,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=frus",
   "mapUrl": "https://map.naver.com/p/search/%EB%AF%B8%20%EA%B5%AD%EB%AC%B4%EB%B6%80%20%EC%99%B8%EA%B5%90%EB%AC%B8%EC%84%9C%28FRUS%29"
  },
  {
   "key": "loc",
   "name": "미국 의회도서관 사진·판화(LoC P&P)",
   "country": "US",
   "countryKo": "미국",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Korea War",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "미국",
   "topics": [
    "전쟁·6·25",
    "신문·영상",
    "해외·국제"
   ],
   "url": "https://www.loc.gov/pictures/",
   "visit": false,
   "note2": "사진·판화(LoC P&P)",
   "ledger": 0,
   "health": {
    "status": "blocked",
    "ms": 2030,
    "count": null
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea%20War&ch=loc",
   "mapUrl": "https://map.naver.com/p/search/%EB%AF%B8%EA%B5%AD%20%EC%9D%98%ED%9A%8C%EB%8F%84%EC%84%9C%EA%B4%80%20%EC%82%AC%EC%A7%84%C2%B7%ED%8C%90%ED%99%94%28LoC%20P%26P%29"
  },
  {
   "key": "tna",
   "name": "The National Archives (영국 국립기록관)",
   "country": "GB",
   "countryKo": "영국",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "영국",
   "topics": [
    "전쟁·6·25",
    "해외·국제"
   ],
   "url": "https://www.nationalarchives.gov.uk",
   "visit": false,
   "note2": "",
   "ledger": 65,
   "health": {
    "status": "green",
    "ms": 1436,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=tna",
   "mapUrl": "https://map.naver.com/p/search/The%20National%20Archives%20%28%EC%98%81%EA%B5%AD%20%EA%B5%AD%EB%A6%BD%EA%B8%B0%EB%A1%9D%EA%B4%80%29"
  },
  {
   "key": "wellcome",
   "name": "웰컴 컬렉션(Wellcome Collection, 영국)",
   "country": "GB",
   "countryKo": "영국",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "영국",
   "topics": [
    "근현대·행정",
    "해외·국제"
   ],
   "url": "https://wellcomecollection.org",
   "visit": false,
   "note2": "",
   "ledger": 5,
   "health": {
    "status": "green",
    "ms": 1438,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=wellcome",
   "mapUrl": "https://map.naver.com/p/search/%EC%9B%B0%EC%BB%B4%20%EC%BB%AC%EB%A0%89%EC%85%98%28Wellcome%20Collection%2C%20%EC%98%81%EA%B5%AD%29"
  },
  {
   "key": "gallica",
   "name": "Gallica (프랑스 국립도서관 BnF)",
   "country": "FR",
   "countryKo": "프랑스",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Corée",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "프랑스",
   "topics": [
    "고문서·왕실",
    "신문·영상",
    "해외·국제"
   ],
   "url": "https://gallica.bnf.fr",
   "visit": false,
   "note2": "프랑스 국립도서관 BnF",
   "ledger": 15,
   "health": {
    "status": "green",
    "ms": 2968,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Cor%C3%A9e&ch=gallica",
   "mapUrl": "https://map.naver.com/p/search/Gallica%20%28%ED%94%84%EB%9E%91%EC%8A%A4%20%EA%B5%AD%EB%A6%BD%EB%8F%84%EC%84%9C%EA%B4%80%20BnF%29"
  },
  {
   "key": "delpher",
   "name": "네덜란드 왕립도서관 Delpher(신문·ANP)",
   "country": "NL",
   "countryKo": "네덜란드",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "네덜란드",
   "topics": [
    "신문·영상",
    "해외·국제"
   ],
   "url": "https://www.delpher.nl",
   "visit": false,
   "note2": "왕립도서관 신문·ANP",
   "ledger": 42,
   "health": {
    "status": "green",
    "ms": 1469,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=delpher",
   "mapUrl": "https://map.naver.com/p/search/%EB%84%A4%EB%8D%9C%EB%9E%80%EB%93%9C%20%EC%99%95%EB%A6%BD%EB%8F%84%EC%84%9C%EA%B4%80%20Delpher%28%EC%8B%A0%EB%AC%B8%C2%B7ANP%29"
  },
  {
   "key": "nlna",
   "name": "Nationaal Archief (네덜란드)",
   "country": "NL",
   "countryKo": "네덜란드",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "네덜란드",
   "topics": [
    "전쟁·6·25",
    "해외·국제"
   ],
   "url": "https://www.nationaalarchief.nl",
   "visit": false,
   "note2": "",
   "ledger": 7,
   "health": {
    "status": "green",
    "ms": 2950,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=nlna",
   "mapUrl": "https://map.naver.com/p/search/Nationaal%20Archief%20%28%EB%84%A4%EB%8D%9C%EB%9E%80%EB%93%9C%29"
  },
  {
   "key": "jacar",
   "name": "아시아역사자료센터 JACAR",
   "country": "JP",
   "countryKo": "일본",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Chosen",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "일본",
   "topics": [
    "근현대·행정",
    "해외·국제"
   ],
   "url": "https://www.jacar.archives.go.jp",
   "visit": false,
   "note2": "아시아역사자료센터",
   "ledger": 65,
   "health": {
    "status": "green",
    "ms": 1996,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Chosen&ch=jacar",
   "mapUrl": "https://map.naver.com/p/search/%EC%95%84%EC%8B%9C%EC%95%84%EC%97%AD%EC%82%AC%EC%9E%90%EB%A3%8C%EC%84%BC%ED%84%B0%20JACAR"
  },
  {
   "key": "naj",
   "name": "일본 국립공문서관(NAJ) 디지털아카이브",
   "country": "JP",
   "countryKo": "일본",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "朝鮮総督府",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "일본",
   "topics": [
    "근현대·행정",
    "해외·국제"
   ],
   "url": "https://www.digital.archives.go.jp",
   "visit": false,
   "note2": "일본 국립공문서관",
   "ledger": 19,
   "health": {
    "status": "green",
    "ms": 887,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%E6%9C%9D%E9%AE%AE%E7%B7%8F%E7%9D%A3%E5%BA%9C&ch=naj",
   "mapUrl": "https://map.naver.com/p/search/%EC%9D%BC%EB%B3%B8%20%EA%B5%AD%EB%A6%BD%EA%B3%B5%EB%AC%B8%EC%84%9C%EA%B4%80%28NAJ%29%20%EB%94%94%EC%A7%80%ED%84%B8%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C"
  },
  {
   "key": "ndl",
   "name": "일본 국립국회도서관 NDL",
   "country": "JP",
   "countryKo": "일본",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "조선총독부",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "일본",
   "topics": [
    "근현대·행정",
    "신문·영상",
    "해외·국제"
   ],
   "url": "https://www.ndl.go.jp",
   "visit": false,
   "note2": "일본 국립국회도서관",
   "ledger": 37,
   "health": {
    "status": "green",
    "ms": 5589,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%EC%A1%B0%EC%84%A0%EC%B4%9D%EB%8F%85%EB%B6%80&ch=ndl",
   "mapUrl": "https://map.naver.com/p/search/%EC%9D%BC%EB%B3%B8%20%EA%B5%AD%EB%A6%BD%EA%B5%AD%ED%9A%8C%EB%8F%84%EC%84%9C%EA%B4%80%20NDL"
  },
  {
   "key": "awm",
   "name": "Australian War Memorial",
   "country": "AU",
   "countryKo": "호주",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Kapyong",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "호주",
   "topics": [
    "전쟁·6·25",
    "해외·국제"
   ],
   "url": "https://www.awm.gov.au",
   "visit": false,
   "note2": "",
   "ledger": 82,
   "health": {
    "status": "green",
    "ms": 2637,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Kapyong&ch=awm",
   "mapUrl": "https://map.naver.com/p/search/Australian%20War%20Memorial"
  },
  {
   "key": "dnz",
   "name": "DigitalNZ (뉴질랜드 집계)",
   "country": "NZ",
   "countryKo": "뉴질랜드",
   "kind": "intl",
   "keyMode": "조건부",
   "note": "뉴질랜드 집계(30여 기관)",
   "gold": "Korean War",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "뉴질랜드",
   "topics": [
    "전쟁·6·25",
    "해외·국제"
   ],
   "url": "https://digitalnz.org",
   "visit": false,
   "note2": "뉴질랜드 30여 기관 집계",
   "ledger": 29,
   "health": {
    "status": "green",
    "ms": 2091,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korean%20War&ch=dnz",
   "mapUrl": "https://map.naver.com/p/search/DigitalNZ%20%28%EB%89%B4%EC%A7%88%EB%9E%9C%EB%93%9C%20%EC%A7%91%EA%B3%84%29"
  },
  {
   "key": "nzarch",
   "name": "Archives New Zealand Te Rua Mahara",
   "country": "NZ",
   "countryKo": "뉴질랜드",
   "kind": "intl",
   "keyMode": "무키",
   "note": "",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "뉴질랜드",
   "topics": [
    "전쟁·6·25",
    "근현대·행정",
    "해외·국제"
   ],
   "url": "https://www.archives.govt.nz",
   "visit": false,
   "note2": "",
   "ledger": 6,
   "health": {
    "status": "green",
    "ms": 2352,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=nzarch",
   "mapUrl": "https://map.naver.com/p/search/Archives%20New%20Zealand%20Te%20Rua%20Mahara"
  },
  {
   "key": "europeana",
   "name": "Europeana",
   "country": "EU",
   "countryKo": "유럽연합 집계",
   "kind": "aggregator",
   "keyMode": "조건부",
   "note": "유럽 40여 개국 집계 — 원 소장처는 dataProvider",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "유럽연합",
   "topics": [
    "문화유산",
    "해외·국제"
   ],
   "url": "https://www.europeana.eu",
   "visit": false,
   "note2": "유럽 40여 개국 집계",
   "ledger": 46,
   "health": {
    "status": "green",
    "ms": 1114,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=europeana",
   "mapUrl": "https://map.naver.com/p/search/Europeana"
  },
  {
   "key": "ia",
   "name": "Internet Archive",
   "country": "INT",
   "countryKo": "국제기구",
   "kind": "intlOrg",
   "keyMode": "무키",
   "note": "NARA 재게시본(gov.archives.arc.NAID)은 원본과 병합",
   "gold": "Korea",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "국제",
   "topics": [
    "신문·영상",
    "해외·국제"
   ],
   "url": "https://archive.org",
   "visit": false,
   "note2": "NARA 재게시본은 원본과 병합",
   "ledger": 166,
   "health": {
    "status": "green",
    "ms": 1356,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea&ch=ia",
   "mapUrl": "https://map.naver.com/p/search/Internet%20Archive"
  },
  {
   "key": "commons",
   "name": "Wikimedia Commons",
   "country": "INT",
   "countryKo": "국제기구",
   "kind": "intlOrg",
   "keyMode": "무키",
   "note": "PD 중심 — 재이용 조건은 파일별 라이선스",
   "gold": "Seoul 1950",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "국제",
   "topics": [
    "신문·영상",
    "문화유산",
    "해외·국제"
   ],
   "url": "https://commons.wikimedia.org",
   "visit": false,
   "note2": "PD 중심 — 재이용 조건은 파일별 라이선스",
   "ledger": 87,
   "health": {
    "status": "green",
    "ms": 2444,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Seoul%201950&ch=commons",
   "mapUrl": "https://map.naver.com/p/search/Wikimedia%20Commons"
  },
  {
   "key": "un",
   "name": "UN Digital Library",
   "country": "INT",
   "countryKo": "국제기구",
   "kind": "intlOrg",
   "keyMode": "무키",
   "note": "",
   "gold": "Korea armistice",
   "region": "overseas",
   "regionKo": "해외 8개국",
   "city": "국제",
   "topics": [
    "전쟁·6·25",
    "근현대·행정",
    "해외·국제"
   ],
   "url": "https://digitallibrary.un.org",
   "visit": false,
   "note2": "",
   "ledger": 24,
   "health": {
    "status": "green",
    "ms": 3124,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=Korea%20armistice&ch=un",
   "mapUrl": "https://map.naver.com/p/search/UN%20Digital%20Library"
  },
  {
   "key": "gallery",
   "name": "KOREA ARCHIVE IIIF 갤러리(30곳 탐방·100선 실물 기록)",
   "country": "SELF",
   "countryKo": "자체 자산",
   "kind": "self",
   "keyMode": "무키",
   "note": "자체 IIIF 갤러리(30곳 탐방·100선)",
   "gold": "흥남",
   "region": "online",
   "regionKo": "온라인",
   "city": "온라인",
   "topics": [
    "자체 도구"
   ],
   "url": "https://korea.archives.ai.kr/channels",
   "visit": false,
   "note2": "KOREA ARCHIVE IIIF 갤러리(30곳 탐방·100선)",
   "ledger": 6,
   "health": {
    "status": "green",
    "ms": 2417,
    "count": 3
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=%ED%9D%A5%EB%82%A8&ch=gallery",
   "mapUrl": "https://map.naver.com/p/search/KOREA%20ARCHIVE%20IIIF%20%EA%B0%A4%EB%9F%AC%EB%A6%AC%2830%EA%B3%B3%20%ED%83%90%EB%B0%A9%C2%B7100%EC%84%A0%20%EC%8B%A4%EB%AC%BC%20%EA%B8%B0%EB%A1%9D%29"
  },
  {
   "key": "ledger",
   "name": "KOREA ARCHIVE 발견 누적 원장(사용자 발굴 기록)",
   "country": "SELF",
   "countryKo": "자체 자산",
   "kind": "self",
   "keyMode": "조건부",
   "note": "자체 발견 누적 원장(사용자 발굴 기록)",
   "gold": null,
   "region": "online",
   "regionKo": "온라인",
   "city": "온라인",
   "topics": [
    "자체 도구"
   ],
   "url": "https://korea.archives.ai.kr/channels",
   "visit": false,
   "note2": "KOREA ARCHIVE 발견 누적 원장(사용자 발굴 기록)",
   "ledger": 0,
   "health": {
    "status": "unmeasured",
    "ms": null,
    "count": null
   },
   "searchUrl": "https://korea.archives.ai.kr/channels?q=&ch=ledger",
   "mapUrl": "https://map.naver.com/p/search/KOREA%20ARCHIVE%20%EB%B0%9C%EA%B2%AC%20%EB%88%84%EC%A0%81%20%EC%9B%90%EC%9E%A5%28%EC%82%AC%EC%9A%A9%EC%9E%90%20%EB%B0%9C%EA%B5%B4%20%EA%B8%B0%EB%A1%9D%29"
  }
 ]
};
  g.JUMAL_DATA = DATA;
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
