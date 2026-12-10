/* =========================================================
   무료 2027 정미년 궁합 – compat.js
   · 두 사람의 생년으로 띠(지지)·오행(천간)을 구하고
     상생상극 + 2027 정미년(정미·화·토) 기운으로 궁합 점수를 냅니다.
   · 입력값은 서버로 보내지 않습니다.
   ========================================================= */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  var ZODIAC = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  var JI = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var ELEM = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'];
  var STEM = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var SAENG = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };
  var GEUK = { 목: '토', 토: '수', 수: '화', 화: '금', 금: '목' };
  var YEAR_LINE = [
    '새로운 인연이 들어오는 해입니다. 사람을 가리지 말고 만나 보세요.',
    '2027년 기운과 부딪히는 자리(충)라 급한 결정은 피하는 게 좋습니다.',
    '움직이면 성과가 나는 해입니다. 미뤄 둔 계획을 꺼내세요.',
    '실속이 쌓이는 해입니다. 큰 지출보다 작은 저축이 유리합니다.',
    '시야가 넓어지는 해입니다. 배움과 이동이 도움이 됩니다.',
    '관계가 정리되는 해입니다. 오래된 인연이 힘이 됩니다.',
    '속도보다 방향이 중요한 해입니다. 건강 관리도 함께 하세요.',
    '2027년의 주인공입니다. 중요한 제안이 들어오는 해예요.',
    '재주가 빛나는 해입니다. 부업이나 새 기술이 잘 맞습니다.',
    '마무리에 강한 해입니다. 정리 정돈이 곧 돈이 됩니다.',
    '사람 사이 신뢰가 커지는 해입니다. 약속을 지키면 크게 돌아옵니다.',
    '삼합으로 힘을 받는 해입니다. 재물과 인연이 함께 움직입니다.'
  ];

  var cmp = { a: null, b: null };

  function parseDate(v) {
    if (!v) return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
    if (!m) return null;
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    if (y < 1900 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return { y: y, m: mo, d: d };
  }

  function personOf(dateStr, lunar) {
    var dt = parseDate(dateStr);
    if (!dt) return null;
    var year = dt.y;
    var shifted = false;
    if (!lunar && (dt.m === 1 || (dt.m === 2 && dt.d <= 4))) {
      year -= 1;                 // 설날(입춘) 이전 출생은 이전 해 띠로 본다
      shifted = true;
    }
    var z = ((year - 4) % 12 + 12) % 12;
    var s = ((year - 4) % 10 + 10) % 10;
    return {
      year: year, month: dt.m, day: dt.d, lunar: !!lunar,
      z: z, zodiac: ZODIAC[z], ji: JI[z],
      stem: STEM[s], elem: ELEM[s], shifted: shifted
    };
  }

  function relation(e1, e2) {
    if (e1 === e2) return { key: 'same', label: '같은 오행(' + e1 + '·' + e2 + ')' };
    if (SAENG[e1] === e2 || SAENG[e2] === e1) return { key: 'saeng', label: '상생(' + e1 + '→' + e2 + ')' };
    if (GEUK[e1] === e2 || GEUK[e2] === e1) return { key: 'geuk', label: '상극(' + e1 + '·' + e2 + ')' };
    return { key: 'same', label: '무난한 조합(' + e1 + '·' + e2 + ')' };
  }

  function scoreOf(a, b) {
    var rel = relation(a.elem, b.elem);
    var s = 62;
    if (rel.key === 'saeng') s += 18;
    else if (rel.key === 'geuk') s -= 10;
    else s += 8;

    var SAMHAP = [11, 3, 7];           // 해·묘·미
    var samA = SAMHAP.indexOf(a.z) >= 0;
    var samB = SAMHAP.indexOf(b.z) >= 0;
    if (samA) s += 8;
    if (samB) s += 8;
    if (a.z === b.z) s += 6;
    if (a.z === 1 || b.z === 1) s -= 10;   // 축미충
    if (a.z === 7 || b.z === 7) s += 4;    // 2027년 띠
    return { score: clamp(Math.round(s), 32, 97), rel: rel };
  }

  function conflictMonth(z) {
    var c = (z + 6) % 12;
    return c === 0 ? 12 : c;
  }

  function renderCmp() {
    var a = cmp.a, b = cmp.b;
    if (!a || !b) return;
    var r = scoreOf(a, b);
    var sc = r.score;

    $('scoreNum').innerHTML = sc + '<small>점</small>';
    $('scoreRing').style.setProperty('--pct', sc);

    var headline = sc >= 85 ? '서로의 기운이 잘 통하는 사이'
      : (sc >= 70 ? '노력하면 더 좋아지는 사이'
        : (sc >= 55 ? '무난하지만 속도 조절이 필요한 사이' : '서로 다른 점을 이해해야 하는 사이'));
    $('cmpHeadline').textContent = headline;
    $('cmpLead').textContent = a.zodiac + '띠(' + a.ji + '·' + a.elem + ')와 ' + b.zodiac + '띠(' + b.ji + '·' + b.elem + ')의 조합을 2027 정미년(丁未·화·토) 기운에 비춰 봤습니다.';

    $('cmpPair').innerHTML =
      '<span>' + (a.name || '나') + ' · ' + a.zodiac + '띠 · ' + a.elem + '·' + a.stem + '</span>'
      + '<span>' + (b.name || '상대') + ' · ' + b.zodiac + '띠 · ' + b.elem + '·' + b.stem + '</span>'
      + '<span>오행 ' + r.rel.label + '</span>';

    /* 잘 맞는 점 */
    var good = [];
    if (r.rel.key === 'saeng') good.push('두 사람의 오행이 ' + r.rel.label + '으로 이어집니다. 한쪽이 기울면 다른 쪽이 자연스럽게 받쳐 주는 관계예요.');
    else if (r.rel.key === 'geuk') good.push('오행은 ' + r.rel.label + '이지만, 서로의 부족한 점을 정확히 짚어 주는 사이입니다. 피드백을 고맙게 받으면 크게 성장합니다.');
    else good.push('오행이 ' + r.rel.label + '이라 설명이 필요 없는 편안함이 있습니다. 취향과 생활 리듬이 비슷해 함께 있는 시간이 편해요.');

    if (a.z === b.z) good.push('같은 ' + a.zodiac + '띠라 고민의 결이 비슷합니다. 말하지 않아도 알아주는 부분이 있어요.');
    var SAMHAP = [11, 3, 7];
    if (SAMHAP.indexOf(a.z) >= 0 && SAMHAP.indexOf(b.z) >= 0) good.push('두 사람 모두 2027년과 삼합(亥卯未)을 이루는 띠라, 올해 함께하는 일이 잘 풀립니다.');
    else if (SAMHAP.indexOf(a.z) >= 0 || SAMHAP.indexOf(b.z) >= 0) good.push('한 사람이 2027년과 삼합을 이루는 띠라, 올해의 기운을 상대에게 나눠 줄 수 있습니다.');

    if (a.elem === '화' || b.elem === '화') good.push('2027년은 화(火)의 해입니다. 두 사람 중 화의 기운이 있는 쪽이 분위기를 밝히고 추진력을 만듭니다.');
    if (a.elem === '토' || b.elem === '토') good.push('토(土)의 기운이 있어 올해의 중심을 잡아 줍니다. 돈과 생활에서 안정감을 만들어요.');

    var goodHtml = '';
    for (var i = 0; i < good.length; i++) goodHtml += '<li>' + good[i] + '</li>';
    $('cmpGood').innerHTML = goodHtml;

    /* 조심할 시기 */
    var m1 = conflictMonth(a.z), m2 = conflictMonth(b.z);
    var warn = [];
    warn.push('<strong>2027년 ' + m1 + '월</strong>은 ' + (a.name || '나') + '의 띠(' + a.zodiac + ')와 부딪히는 달입니다. 큰 결정이나 말다툼을 피하세요.');
    if (m2 !== m1) warn.push('<strong>2027년 ' + m2 + '월</strong>은 상대의 띠(' + b.zodiac + ')와 부딪히는 달이라, 상대가 예민해지기 쉽습니다. 말을 아끼는 게 좋아요.');
    warn.push('<strong>2027년 7월(미월)</strong>은 정미년의 기운이 한곳에 몰리는 달입니다. 두 사람 모두 감정이 앞서기 쉬우니, 중요한 이야기는 8월로 미루는 편이 좋습니다.');
    var warnHtml = '';
    for (var w = 0; w < warn.length; w++) warnHtml += '<li>' + warn[w] + '</li>';
    $('cmpWarn').innerHTML = warnHtml;

    /* 각자의 2027년 */
    $('cmpYearA').innerHTML = '<strong>' + (a.name || '나') + ' · ' + a.zodiac + '띠</strong> — ' + YEAR_LINE[a.z];
    $('cmpYearB').innerHTML = '<strong>' + (b.name || '상대') + ' · ' + b.zodiac + '띠</strong> — ' + YEAR_LINE[b.z];

    var shiftNote = '';
    if (a.shifted || b.shifted) shiftNote = ' 양력 1~2월 초 출생은 설날 이전이라 이전 해 띠로 계산했습니다.';
    $('cmpFoot').textContent = '띠와 오행은 생년(음력 기준)으로 계산합니다.' + shiftNote + ' 재미로 보는 풀이이며, 두 사람의 관계를 정하는 기준은 아닙니다.';

    $('cmpResult').hidden = false;

    // 공유 URL 갱신
    var params = new URLSearchParams();
    params.set('a', $('birthA').value);
    params.set('b', $('birthB').value);
    params.set('ac', cmp.a.lunar ? 'l' : 's');
    params.set('bc', cmp.b.lunar ? 'l' : 's');
    if ($('nameA').value) params.set('an', $('nameA').value);
    if ($('nameB').value) params.set('bn', $('nameB').value);
    history.replaceState(null, '', location.pathname + '?' + params.toString() + '#cmp');
  }

  $('cmpForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var a = personOf($('birthA').value, $('calA').value === 'l');
    var b = personOf($('birthB').value, $('calB').value === 'l');
    if (!a || !b) {
      $('cmpError').hidden = false;
      $('cmpError').textContent = '두 사람의 생년월일을 모두 입력해 주세요.';
      return;
    }
    $('cmpError').hidden = true;
    cmp.a = a; cmp.b = b;
    renderCmp();
    if (window.innerWidth <= 1000) {
      var el = $('cmpResult');
      var top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });

  var calBtns = document.querySelectorAll('[data-cal]');
  for (var cb = 0; cb < calBtns.length; cb++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.getAttribute('data-cal-for');
        var val = btn.getAttribute('data-cal');
        var target = $(group === 'a' ? 'calA' : 'calB');
        target.value = val;
        var sibs = document.querySelectorAll('[data-cal-for="' + group + '"]');
        for (var i = 0; i < sibs.length; i++) sibs[i].classList.toggle('is-active', sibs[i] === btn);
      });
    })(calBtns[cb]);
  }

  /* 공유 */
  function toast(msg) {
    var el = $('shareToast');
    el.textContent = msg;
    el.classList.add('is-on');
    setTimeout(function () { el.classList.remove('is-on'); }, 2400);
  }

  $('shareBtn').addEventListener('click', function () {
    var url = location.href;
    var title = '2027 정미년 궁합';
    var text = ($('nameA').value || '나') + '와 ' + ($('nameB').value || '상대') + '의 2027년 궁합: ' + $('scoreNum').textContent;
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('링크를 복사했어요. 붙여넣기로 공유하세요.'); },
        function () { toast('주소창의 링크를 복사해 공유해 주세요.'); });
    } else {
      toast('주소창의 링크를 복사해 공유해 주세요.');
    }
  });

  /* ---------------- 시작: 공유 링크로 들어온 경우 ---------------- */
  var q = new URLSearchParams(location.search);
  if (q.get('a') && q.get('b')) {
    $('birthA').value = q.get('a');
    $('birthB').value = q.get('b');
    $('calA').value = q.get('ac') === 'l' ? 'l' : 's';
    $('calB').value = q.get('bc') === 'l' ? 'l' : 's';
    if (q.get('an')) $('nameA').value = q.get('an');
    if (q.get('bn')) $('nameB').value = q.get('bn');
    var a0 = personOf(q.get('a'), q.get('ac') === 'l');
    var b0 = personOf(q.get('b'), q.get('bc') === 'l');
    if (a0 && b0) {
      cmp.a = a0; cmp.b = b0;
      renderCmp();
      var sA = document.querySelector('[data-cal-for="a"][data-cal="' + ($('calA').value === 'l' ? 'l' : 's') + '"]');
      var sB = document.querySelector('[data-cal-for="b"][data-cal="' + ($('calB').value === 'l' ? 'l' : 's') + '"]');
      if (sA) sA.classList.add('is-active');
      if (sB) sB.classList.add('is-active');
    }
  }
})();
