// 주말 기록관 지도 — 검색·필터 엔진 (순수 함수, 외부 호출 0)
// 브라우저와 시험(QuickJS)에서 같은 코드를 쓴다.
(function (g) {
  'use strict';

  var TOPICS = ['독립운동', '전쟁·6·25', '고문서·왕실', '신문·영상', '문화유산', '근현대·행정', '해외·국제', '자체 도구'];
  var REGIONS = [
    { code: 'all', label: '전체' },
    { code: 'seoul', label: '서울' },
    { code: 'gyeonggi', label: '경기·인천' },
    { code: 'chung', label: '대전·세종·충남' },
    { code: 'overseas', label: '해외 8개국' },
    { code: 'online', label: '온라인' }
  ];

  // 검색어 → 주제/지역 별칭 (사용자가 쓰는 말과 기관 메타데이터 사이를 잇는다)
  var ALIAS = {
    '한국전쟁': ['전쟁·6·25'], '6.25': ['전쟁·6·25'], '6·25': ['전쟁·6·25'], '625': ['전쟁·6·25'], '전쟁': ['전쟁·6·25'],
    '독립': ['독립운동'], '3.1': ['독립운동'], '3·1': ['독립운동'],
    '고문서': ['고문서·왕실'], '왕실': ['고문서·왕실'], '조선': ['고문서·왕실'],
    '신문': ['신문·영상'], '영상': ['신문·영상'], '뉴스': ['신문·영상'], '필름': ['신문·영상'],
    '문화유산': ['문화유산'], '유산': ['문화유산'], '국보': ['문화유산'], '문화재': ['문화유산'],
    '근현대': ['근현대·행정'], '행정': ['근현대·행정'], '정부': ['근현대·행정'],
    '해외': ['해외·국제'], '국제': ['해외·국제']
  };

  function norm(s) { return String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim(); }

  function haystack(ch) {
    return [ch.name, ch.note, ch.note2, ch.gold, ch.city, ch.regionKo, ch.countryKo, (ch.topics || []).join(' ')]
      .join(' ').toLowerCase();
  }

  // 점수: 이름 5 · 대표 검색어 4 · 주제 3 · 그 밖의 설명 2
  function scoreChannel(ch, query) {
    var q = norm(query);
    if (!q) return 1;
    var tokens = q.split(' ');
    var total = 0;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      var best = 0;
      if (norm(ch.name).indexOf(t) >= 0) best = Math.max(best, 5);
      if (norm(ch.gold).indexOf(t) >= 0) best = Math.max(best, 4);
      if (norm((ch.topics || []).join(' ')).indexOf(t) >= 0) best = Math.max(best, 3);
      if (norm(ch.countryKo).indexOf(t) >= 0 || norm(ch.city).indexOf(t) >= 0 || norm(ch.regionKo).indexOf(t) >= 0) best = Math.max(best, 2);
      if (norm(ch.note).indexOf(t) >= 0 || norm(ch.note2).indexOf(t) >= 0) best = Math.max(best, 2);
      var al = ALIAS[t];
      if (al) {
        for (var j = 0; j < al.length; j++) if ((ch.topics || []).indexOf(al[j]) >= 0) best = Math.max(best, 3);
      }
      if (best === 0) return 0; // 토큰 하나라도 안 맞으면 제외
      total += best;
    }
    return total;
  }

  function sortScored(list) {
    return list.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      if (b.ch.ledger !== a.ch.ledger) return b.ch.ledger - a.ch.ledger;
      return a.ch.name < b.ch.name ? -1 : a.ch.name > b.ch.name ? 1 : 0;
    });
  }

  // 앱의 검색: 지역 · 주제 · 검색어를 모두 만족하는 채널을 점수순으로
  function searchChannels(channels, opts) {
    opts = opts || {};
    var region = opts.region && opts.region !== 'all' ? opts.region : '';
    var topic = opts.topic && opts.topic !== 'all' ? opts.topic : '';
    var out = [];
    for (var i = 0; i < channels.length; i++) {
      var ch = channels[i];
      if (region && ch.region !== region) continue;
      if (topic && (ch.topics || []).indexOf(topic) < 0) continue;
      var s = scoreChannel(ch, opts.q);
      if (s > 0) out.push({ ch: ch, score: s });
    }
    return sortScored(out).map(function (x) { return x.ch; });
  }

  // 단순 Baseline: 기관 이름에 검색어·지역명·주제 단어가 그대로 들어 있을 때만 보여 준다.
  // (지역·주제·대표 검색어 메타데이터를 쓰지 않는 흔한 첫 구현)
  function baselineSearch(channels, opts) {
    opts = opts || {};
    var words = [];
    var q = norm(opts.q);
    if (q) words = words.concat(q.split(' '));
    if (opts.region && opts.region !== 'all') {
      var r = REGIONS.filter(function (x) { return x.code === opts.region; })[0];
      if (r) words = words.concat(r.label.split('·'));
    }
    if (opts.topic && opts.topic !== 'all') words = words.concat(String(opts.topic).split('·'));
    words = words.filter(function (w) { return w && w !== '전체'; });
    if (!words.length) return channels.slice();
    return channels.filter(function (ch) {
      var n = norm(ch.name);
      for (var i = 0; i < words.length; i++) if (n.indexOf(words[i]) >= 0) return true;
      return false;
    });
  }

  // '이번 주말 열었나' — 방문 열람실이 있는 기관은 운영시간을 기관 사이트에서 확인해야 한다
  function weekendBadge(ch) {
    if (ch.visit) return { code: 'check', label: '주말 열람실 운영: 확인 필요', detail: '공식 사이트에서 주말·공휴일 운영시간을 확인하세요.' };
    return { code: 'online', label: '온라인 검색: 주말에도 가능', detail: '누리집에서 24시간 검색됩니다. 방문 열람실은 따로 확인이 필요합니다.' };
  }

  function summarize(channels) {
    var byRegion = {}, byTopic = {}, visit = 0, online = 0;
    for (var i = 0; i < channels.length; i++) {
      var ch = channels[i];
      byRegion[ch.region] = (byRegion[ch.region] || 0) + 1;
      (ch.topics || []).forEach(function (t) { byTopic[t] = (byTopic[t] || 0) + 1; });
      if (ch.visit) visit++; else online++;
    }
    return { total: channels.length, byRegion: byRegion, byTopic: byTopic, visit: visit, onlineOnly: online };
  }

  // 시간 모델 (내부 추정): Baseline = 43곳을 한 곳씩 읽으며 판단(곳당 42초), 앱 = 입력·클릭·상위 3건 읽기
  var TIME_MODEL = { baselinePerChannelSec: 42, typeSec: 15, clickSec: 3, readTopN: 3, readEachSec: 8 };

  function estimateSeconds(system, opts, resultCount) {
    if (system === 'baseline') return 43 * TIME_MODEL.baselinePerChannelSec;
    var s = 0;
    if (opts && opts.q) s += TIME_MODEL.typeSec;
    if (opts && opts.region && opts.region !== 'all') s += TIME_MODEL.clickSec;
    if (opts && opts.topic && opts.topic !== 'all') s += TIME_MODEL.clickSec;
    s += Math.min(resultCount || 0, TIME_MODEL.readTopN) * TIME_MODEL.readEachSec;
    return s;
  }

  var ENGINE = {
    TOPICS: TOPICS, REGIONS: REGIONS, ALIAS: ALIAS, TIME_MODEL: TIME_MODEL,
    scoreChannel: scoreChannel, searchChannels: searchChannels, baselineSearch: baselineSearch,
    weekendBadge: weekendBadge, summarize: summarize, estimateSeconds: estimateSeconds
  };
  g.JUMAL_ENGINE = ENGINE;
  if (typeof module !== 'undefined' && module.exports) module.exports = ENGINE;
})(typeof globalThis !== 'undefined' ? globalThis : this);
