// 주말 기록관 지도 — 화면 조작. 데이터와 엔진(engine/jumal.js)만 불러 쓴다(외부 요청 0).
(function () {
  'use strict';
  var DATA = window.JUMAL_DATA;
  var ENG = window.JUMAL_ENGINE;
  if (!DATA || !ENG) return;

  var state = { q: '', region: 'all', topic: 'all' };
  var $ = function (id) { return document.getElementById(id); };

  var elQ = $('q'), elRegion = $('region-chips'), elTopic = $('topic-chips');
  var elCards = $('cards'), elCount = $('result-count'), elEmpty = $('empty');
  var sum = ENG.summarize(DATA.channels);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function makeChip(label, count, pressed, onClick) {
    var b = el('button', 'chip');
    b.type = 'button';
    b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    b.appendChild(document.createTextNode(label));
    if (count != null) b.appendChild(el('span', 'cnt', String(count)));
    b.addEventListener('click', onClick);
    return b;
  }

  function renderChips() {
    elRegion.textContent = '';
    ENG.REGIONS.forEach(function (r) {
      var count = r.code === 'all' ? DATA.channels.length : (sum.byRegion[r.code] || 0);
      elRegion.appendChild(makeChip(r.label, count, state.region === r.code, function () {
        state.region = r.code; render();
      }));
    });
    elTopic.textContent = '';
    var all = makeChip('전체', DATA.channels.length, state.topic === 'all', function () { state.topic = 'all'; render(); });
    elTopic.appendChild(all);
    ENG.TOPICS.forEach(function (t) {
      elTopic.appendChild(makeChip(t, sum.byTopic[t] || 0, state.topic === t, function () { state.topic = t; render(); }));
    });
  }

  function card(ch) {
    var li = el('li', 'card');
    var head = el('div', 'card-head');
    head.appendChild(el('h3', 'card-name', ch.name));
    var where = ch.city + (ch.regionKo && ch.city !== ch.regionKo ? ' · ' + ch.regionKo : '');
    head.appendChild(el('span', 'card-where', where));
    li.appendChild(head);

    var tags = el('div', 'tags');
    tags.appendChild(el('span', 'tag tag-region', ch.countryKo));
    (ch.topics || []).forEach(function (t) { tags.appendChild(el('span', 'tag', t)); });
    li.appendChild(tags);

    var notes = [ch.note, ch.note2].filter(Boolean).join(' ');
    if (notes) li.appendChild(el('p', 'card-note', notes));

    var metaBits = [];
    metaBits.push(ch.ledger > 0 ? '누적 수집 ' + ch.ledger.toLocaleString('ko-KR') + '건' : '원장 수집 0건');
    if (ch.key === 'aks') metaBits.push('고문서 748건 코퍼스 소장처');
    if (ch.gold) metaBits.push('대표 검색어 ‘' + ch.gold + '’');
    li.appendChild(el('p', 'card-meta', metaBits.join(' · ')));

    var badge = ENG.weekendBadge(ch);
    var b = el('span', 'badge ' + (badge.code === 'check' ? 'badge-check' : 'badge-online'), badge.label);
    b.title = badge.detail;
    li.appendChild(b);

    var links = el('div', 'card-links');
    var a1 = el('a', null, '이 기관에서 검색'); a1.href = ch.searchUrl; a1.target = '_blank'; a1.rel = 'noopener noreferrer';
    var a2 = el('a', null, '지도에서 보기'); a2.href = ch.mapUrl; a2.target = '_blank'; a2.rel = 'noopener noreferrer';
    var a3 = el('a', null, '공식 사이트'); a3.href = ch.url; a3.target = '_blank'; a3.rel = 'noopener noreferrer';
    links.appendChild(a1); links.appendChild(a2); links.appendChild(a3);
    li.appendChild(links);
    return li;
  }

  function render() {
    elQ.value = state.q;
    var list = ENG.searchChannels(DATA.channels, state);
    elCards.textContent = '';
    list.forEach(function (ch) { elCards.appendChild(card(ch)); });
    var checkN = 0;
    for (var i = 0; i < list.length; i++) if (list[i].visit) checkN++;
    elCount.textContent = list.length + '곳 표시 중 · 이 중 방문 열람실이 있어 주말 운영을 확인해야 할 곳 ' + checkN + '곳';
    elEmpty.hidden = list.length !== 0;
    renderChips();
  }

  var timer = null;
  elQ.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { state.q = elQ.value; render(); }, 120);
  });
  $('reset').addEventListener('click', function () {
    state = { q: '', region: 'all', topic: 'all' };
    render();
    elQ.focus();
  });
  $('print').addEventListener('click', function () { window.print(); });

  render();
})();
