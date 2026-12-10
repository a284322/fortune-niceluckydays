/* =========================================================
   무료 원카드 타로 – tarot.js
   · 메이저 아르카나 22장, 날짜+주제 시드로 하루 동안 같은 배열
   · 카드 그림: assets/tarot/*.webp (원본 400×600) / assets/tarot/t/*.webp (160×240)
   · 입력값은 서버로 보내지 않습니다.
   ========================================================= */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  /* ---------------- 카드 데이터 ---------------- */
  var CARDS = [
    { num: '0', name: '바보', en: 'The Fool', img: '00-fool', keys: ['시작', '자유', '가능성'],
      up: '아직 아무것도 정해지지 않은 상태입니다. 준비가 덜 됐어도 첫발을 떼는 쪽이 길을 열어요.',
      rev: '가벼운 마음이 빈틈이 되기 쉬운 날입니다. 확인할 것은 확인하고 움직이세요.',
      adv: '계획을 세 줄에서 한 줄로 줄이고, 그 한 줄을 오늘 안에 해 보세요.' },
    { num: 'I', name: '마법사', en: 'The Magician', img: '01-magician', keys: ['의지', '재주', '실행'],
      up: '필요한 도구는 이미 손안에 있습니다. 말과 행동을 한 방향으로 모으면 결과가 따라옵니다.',
      rev: '말만 앞서거나 가진 것을 과신하고 있을 수 있습니다. 하나를 골라 끝까지 해 보세요.',
      adv: '오늘 도움을 청할 사람 한 명에게 먼저 연락해 보세요.' },
    { num: 'II', name: '여사제', en: 'The High Priestess', img: '02-high-priestess', keys: ['직관', '비밀', '관찰'],
      up: '아직 드러나지 않은 정보가 있습니다. 서두르기보다 지켜볼 때 답이 보입니다.',
      rev: '혼자 품은 생각이 오해를 만들 수 있습니다. 중요한 것은 한 번 말로 꺼내세요.',
      adv: '결정 전에 하루만 묵혀 두세요. 밤의 생각이 낮의 판단을 고쳐 줍니다.' },
    { num: 'III', name: '여황제', en: 'The Empress', img: '03-empress', keys: ['풍요', '돌봄', '결실'],
      up: '돌본 만큼 돌아오는 흐름입니다. 몸과 마음, 사람 사이를 넉넉히 챙기면 결실이 따라옵니다.',
      rev: '너무 많이 베풀어 정작 내 몫이 비어 있을 수 있습니다. 받는 것도 연습해 보세요.',
      adv: '오늘 한 끼는 제대로 챙겨 드세요. 컨디션이 결과를 바꿉니다.' },
    { num: 'IV', name: '황제', en: 'The Emperor', img: '04-emperor', keys: ['질서', '책임', '안정'],
      up: '기준을 세우면 일이 빨라집니다. 원칙을 분명히 할수록 주변도 따라옵니다.',
      rev: '고집이 유연함을 밀어낼 수 있습니다. 내 방식이 유일한 답은 아닙니다.',
      adv: '해야 할 일 세 가지를 순서대로 적고, 첫 번째만 끝내세요.' },
    { num: 'V', name: '교황', en: 'The Hierophant', img: '05-hierophant', keys: ['배움', '조언', '전통'],
      up: '경험자의 조언이 지름길이 됩니다. 혼자 고민하기보다 물어보세요.',
      rev: '틀에 박힌 방식이 지금 상황과 맞지 않을 수 있습니다. 예외를 허용해 보세요.',
      adv: '오래된 방법 중 하나를 골라 그대로 따라 해 보세요.' },
    { num: 'VI', name: '연인', en: 'The Lovers', img: '06-lovers', keys: ['선택', '인연', '조화'],
      up: '마음이 향하는 쪽이 분명해지는 날입니다. 관계에서는 솔직함이 가장 좋은 전략입니다.',
      rev: '두 마음이 엇갈리거나 선택을 미루고 있을 수 있습니다. 기준을 하나로 정하세요.',
      adv: '좋아하는 사람에게 짧은 안부 한 줄을 보내 보세요.' },
    { num: 'VII', name: '전차', en: 'The Chariot', img: '07-chariot', keys: ['추진', '승리', '통제'],
      up: '방향만 잡으면 속도가 붙습니다. 밀어붙일 때와 멈출 때를 구분하면 이깁니다.',
      rev: '욕심이 앞서면 균형을 잃습니다. 한 번에 하나만 밀고 나가세요.',
      adv: '오늘 미뤄 둔 연락 한 건을 지금 끝내세요.' },
    { num: 'VIII', name: '힘', en: 'Strength', img: '08-strength', keys: ['용기', '인내', '부드러움'],
      up: '세게 밀기보다 꾸준히 버티는 쪽이 이깁니다. 감정을 다스리면 상황이 풀립니다.',
      rev: '참는 것과 버티는 것은 다릅니다. 힘들면 도움을 요청하세요.',
      adv: '화가 나면 세 번 숨을 고르고 말하세요. 그 한 박자가 결과를 바꿉니다.' },
    { num: 'IX', name: '은둔자', en: 'The Hermit', img: '09-hermit', keys: ['성찰', '거리두기', '지혜'],
      up: '잠깐 물러나 정리하는 시간이 필요합니다. 혼자만의 시간이 답을 줍니다.',
      rev: '너무 오래 숨어 있으면 기회를 놓칩니다. 문을 조금 열어 두세요.',
      adv: '오늘 30분은 알림을 끄고 혼자 걷거나 앉아 있어 보세요.' },
    { num: 'X', name: '운명의 수레바퀴', en: 'Wheel of Fortune', img: '10-wheel', keys: ['전환', '타이밍', '순환'],
      up: '흐름이 바뀌는 지점입니다. 좋아졌다면 이어 가고, 막혔다면 방향을 틀 때입니다.',
      rev: '때를 기다리며 조급해하고 있을 수 있습니다. 내가 바꿀 수 있는 것부터 손대세요.',
      adv: '미뤄 둔 결정 하나에 오늘 기한을 정해 보세요.' },
    { num: 'XI', name: '정의', en: 'Justice', img: '11-justice', keys: ['균형', '계약', '책임'],
      up: '공정하게 따지면 답이 나옵니다. 문서와 조건을 확인할수록 손해가 줄어듭니다.',
      rev: '한쪽으로 기울어진 판단이 있을 수 있습니다. 감정과 사실을 분리해 보세요.',
      adv: '돈이 오가는 약속은 오늘 문자로 남겨 두세요.' },
    { num: 'XII', name: '매달린 사람', en: 'The Hanged Man', img: '12-hanged-man', keys: ['멈춤', '관점', '내려놓기'],
      up: '지금은 움직이지 않는 것이 전략입니다. 시각을 바꾸면 보이지 않던 길이 보입니다.',
      rev: '멈춤이 핑계가 될 수 있습니다. 더 미루면 기회가 사라집니다.',
      adv: '포기할 것 하나를 오늘 정리하면 다음이 가벼워집니다.' },
    { num: 'XIII', name: '죽음', en: 'Death', img: '13-death', keys: ['끝', '전환', '정리'],
      up: '한 장이 끝나고 새 장이 열립니다. 붙잡고 있던 것을 놓을 때 다음이 시작됩니다.',
      rev: '끝을 인정하지 못해 같은 자리를 맴돌 수 있습니다. 미련을 한 번 적어 보세요.',
      adv: '정리하지 못한 서랍 하나, 또는 연락처 하나를 정리하세요.' },
    { num: 'XIV', name: '절제', en: 'Temperance', img: '14-temperance', keys: ['조율', '균형', '회복'],
      up: '섞고 조절하면 더 좋아집니다. 속도와 양을 반으로 줄이면 오히려 성과가 납니다.',
      rev: '과하거나 모자란 상태입니다. 무리한 일정은 오늘 하나 줄이세요.',
      adv: '오늘 커피 한 잔이나 술 한 잔을 줄이는 작은 조절이 잘 맞습니다.' },
    { num: 'XV', name: '악마', en: 'The Devil', img: '15-devil', keys: ['집착', '유혹', '습관'],
      up: '편한 것에 끌리는 마음이 있습니다. 그 편함이 오래 갈 비용을 계산해 보세요.',
      rev: '끊으려던 습관이 다시 손짓합니다. 오늘 하루만 미루면 다시 잡힙니다.',
      adv: '지출 알림을 켜 두세요. 보이면 줄어듭니다.' },
    { num: 'XVI', name: '탑', en: 'The Tower', img: '16-tower', keys: ['급변', '균열', '진실'],
      up: '예상하지 못한 변화가 흐름을 바꿉니다. 무너진 자리에 더 단단한 것이 남습니다.',
      rev: '큰 사고는 피했지만 긴장이 남아 있습니다. 미리 점검하면 피해가 줄어듭니다.',
      adv: '오늘 중요한 결정은 하루 미루고, 대신 준비만 해 두세요.' },
    { num: 'XVII', name: '별', en: 'The Star', img: '17-star', keys: ['희망', '회복', '안내'],
      up: '어둠이 걷히고 방향이 보입니다. 멀리 두었던 목표를 다시 꺼내도 좋은 날입니다.',
      rev: '기대와 현실 사이가 벌어져 있습니다. 작은 목표로 다시 시작하세요.',
      adv: '올해 이루고 싶은 것 하나를 종이에 적어 눈에 보이게 두세요.' },
    { num: 'XVIII', name: '달', en: 'The Moon', img: '18-moon', keys: ['불확실', '감정', '착각'],
      up: '분위기가 흐릿한 날입니다. 확신보다 확인이 필요한 때예요.',
      rev: '오해가 풀릴 실마리가 보입니다. 먼저 물어보면 대부분 해결됩니다.',
      adv: '소문이나 짐작으로 판단하지 말고 당사자에게 직접 확인하세요.' },
    { num: 'XIX', name: '태양', en: 'The Sun', img: '19-sun', keys: ['성취', '기쁨', '명확'],
      up: '가장 밝은 흐름입니다. 숨기지 말고 드러낼수록 좋은 결과가 옵니다.',
      rev: '빛이 조금 가려져 있습니다. 기대를 낮추면 오히려 만족이 커집니다.',
      adv: '오늘 잘된 일 하나를 소리 내어 칭찬해 주세요.' },
    { num: 'XX', name: '심판', en: 'Judgement', img: '20-judgement', keys: ['각성', '재회', '결산'],
      up: '지난 일을 정리하고 다시 부를 때입니다. 미뤄 둔 연락이 좋은 결과로 돌아옵니다.',
      rev: '과거의 실수를 되새기느라 앞으로 못 갈 수 있습니다. 결론을 내고 넘어가세요.',
      adv: '연락을 끊었던 사람이 떠오르면 짧게 안부를 전해 보세요.' },
    { num: 'XXI', name: '세계', en: 'The World', img: '21-world', keys: ['완성', '성취', '통합'],
      up: '한 바퀴가 완성됩니다. 끝까지 마무리하면 다음 단계의 문이 열립니다.',
      rev: '마지막 한 걸음이 남았습니다. 완벽하지 않아도 끝내는 쪽이 낫습니다.',
      adv: '진행 중인 일 하나를 오늘 마무리 상태로 만들어 두세요.' }
  ];

  function artPath(key, thumb) {
    return 'assets/tarot/' + (thumb ? 't/' : '') + key + '.webp';
  }

  var TOPICS = {
    luck: '총운',
    love: '연애·인연',
    money: '금전·재물',
    work: '직장·이직'
  };

  var state = { topic: 'luck', picked: -1, deck: [] };

  /* ---------------- 시드 난수 ---------------- */
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rngFactory(seed) {
    var a = seed;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  /* ---------------- 덱 그리기 ---------------- */
  function buildDeck() {
    var rnd = rngFactory(hashStr(todayKey() + '|' + state.topic));
    var idx = [];
    for (var i = 0; i < CARDS.length; i++) idx.push(i);
    for (var j = idx.length - 1; j > 0; j--) {
      var k = Math.floor(rnd() * (j + 1));
      var tmp = idx[j]; idx[j] = idx[k]; idx[k] = tmp;
    }
    state.deck = [];
    for (var m = 0; m < 5; m++) {
      state.deck.push({ card: idx[m], rev: rnd() < 0.36 });
    }
    state.picked = -1;

    var host = $('deck');
    var html = '';
    for (var n = 0; n < 5; n++) {
      var c = CARDS[idx[n]];
      html += '<button type="button" class="tarot-card" data-pick="' + n + '" aria-label="' + (n + 1) + '번째 카드 뽑기">'
        + '<span class="tc-inner">'
        + '<span class="tc-face tc-back"><span class="tc-no">' + (n + 1) + '</span></span>'
        + '<span class="tc-face tc-front">'
        + '<span class="tc-art"><img src="' + artPath(c.img, true) + '" alt="" width="160" height="240" decoding="async"></span>'
        + '<span class="num">' + c.num + '</span>'
        + '<span class="nm">' + c.name + '</span></span>'
        + '</span></button>';
    }
    host.innerHTML = html;
    $('drawResult').hidden = true;
    $('deckHint').textContent = '마음속으로 질문을 떠올린 뒤, 카드 한 장을 눌러 주세요.';

    var cards = host.querySelectorAll('[data-pick]');
    for (var p = 0; p < cards.length; p++) {
      (function (el) {
        el.addEventListener('click', function () { pick(parseInt(el.getAttribute('data-pick'), 10)); });
      })(cards[p]);
    }
  }

  function pick(i) {
    if (state.picked >= 0) return;
    state.picked = i;
    var deckEls = $('deck').querySelectorAll('[data-pick]');
    for (var d = 0; d < deckEls.length; d++) {
      if (d === i) deckEls[d].classList.add('is-flipped');
      else deckEls[d].style.opacity = '.28';
    }
    renderDraw();
  }

  function renderDraw() {
    var picked = state.deck[state.picked];
    var c = CARDS[picked.card];
    var rev = picked.rev;

    $('drTitle').textContent = c.name;
    $('drEn').textContent = c.en;
    var badge = $('drBadge');
    badge.textContent = rev ? '역방향' : '정방향';
    badge.className = 'dr-badge ' + (rev ? 'rev' : 'up');

    var keysHtml = '';
    for (var i = 0; i < c.keys.length; i++) keysHtml += '<li>' + c.keys[i] + '</li>';
    $('drKeys').innerHTML = keysHtml;

    $('drTopic').textContent = '질문 · ' + TOPICS[state.topic];
    $('drText').textContent = rev ? c.rev : c.up;
    $('drAdvice').innerHTML = '<strong>오늘의 조언 · </strong>' + c.adv;

    var mini = $('drCard');
    mini.innerHTML = '<div class="tarot-card is-flipped is-static">'
      + '<span class="tc-inner">'
      + '<span class="tc-face tc-back"></span>'
      + '<span class="tc-face tc-front' + (rev ? ' is-rev' : '') + '">'
      + '<span class="tc-art"><img src="' + artPath(c.img) + '" alt="' + c.name + ' 카드 그림" width="400" height="600" decoding="async"></span>'
      + '<span class="num">' + c.num + '</span>'
      + '<span class="nm">' + c.name + '</span>'
      + '<span class="en">' + (rev ? 'reversed' : 'upright') + '</span>'
      + '</span></span></div>';

    $('drawResult').hidden = false;
    $('deckHint').textContent = '카드를 눌러 확인했어요. 같은 날 같은 주제는 같은 카드가 나옵니다.';
    if (window.innerWidth <= 760) {
      var el = $('drawResult');
      var top = el.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  var topicBtns = document.querySelectorAll('[data-topic]');
  for (var tb = 0; tb < topicBtns.length; tb++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        state.topic = btn.getAttribute('data-topic');
        for (var i = 0; i < topicBtns.length; i++) {
          topicBtns[i].classList.toggle('is-active', topicBtns[i] === btn);
        }
        buildDeck();
      });
    })(topicBtns[tb]);
  }

  $('drawAgain').addEventListener('click', function () {
    buildDeck();
    var top = $('deck').getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top: top, behavior: 'smooth' });
  });

  buildDeck();
})();
