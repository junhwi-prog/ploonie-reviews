/* 12월 마이해빗 산타 — 몰 전체(스킨 공통 하단에 이 파일을 부르는 script 한 줄)
 * 2026-11-25 딸깍이. 쿠폰 창 모양은 11/19 확정 시안(08_oneoff/2026-11/2026-11-18_12월_어워즈_페이지_시안/산타_홈페이지_시안.html) 그대로.
 * - 산타는 화면 위를 가끔 가로질러 날아간다. 누르면 그때만 서버(/api/santa)를 부른다(페이지마다 서버를 부르지 않음).
 * - 회원 하루 1번. 보상·지급은 서버가 정한다(화면은 결과만 보여 줌). 비회원은 로그인 안내.
 * - 장바구니·주문서(/order/)·회원 화면(/member/)에는 안 뜬다. 12/1~12/25(한국 시각)에만 뜬다.
 * - 시험: 주소에 ?santatest=1 을 붙이면 기간·오늘 잡음 기록과 상관없이 뜬다(서버는 시험 회원만 기간 밖 지급).
 */
(function () {
  if (window.__mhSanta) return; window.__mhSanta = 1;

  var API = window.MH_SANTA_API || 'https://myhabit-bf-lottery.netlify.app/api/santa';
  var C24_CLIENT_ID = 'c5vDwIhQJhsvOAjEClIyIB';            // 카페24 앱 BF_LOTTO(복권과 같은 앱 — 토큰 공유)
  var IMG = (window.MH_SANTA_IMG || 'https://cdn.jsdelivr.net/gh/junhwi-prog/ploonie-reviews@6c52076/myhabit-awards2026/');  // 배포 때 커밋 고정
  var VOTE_URL = window.MH_VOTE_URL || '/awards2026.html#mha-vote';    // 투표 페이지 주소(몰에 올릴 때 정함)
  var LOGIN_URL = '/member/login.html', COUPON_URL = '/myshop/coupon/coupon.html', MILEAGE_URL = '/myshop/mileage/historyList.html';
  var START = '2026-12-01', END = '2026-12-25';

  var test = /[?&]santatest=1/.test(location.search);
  if (test) try { sessionStorage.setItem('mh_santa_test', '1'); } catch (e) {}
  try { if (sessionStorage.getItem('mh_santa_test') === '1') test = true; } catch (e) {}

  var path = location.pathname;
  if (/^\/(order|member)\//.test(path) || /\/(basket|orderform|order_result)/.test(path)) return;
  var today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  if (!test && (today < START || today > END)) return;
  var DONE_KEY = 'mh_santa_done';
  function done() { try { return localStorage.getItem(DONE_KEY) === today; } catch (e) { return false; } }
  function markDone() { try { localStorage.setItem(DONE_KEY, today); } catch (e) {} }
  if (!test && done()) return;

  // ── 모양(확정 시안 CSS, 이름만 mhs- 로 바꿔 몰 스킨과 안 섞이게) ──
  var css = ''
    + '@font-face{font-family:"MhsPretendard";font-weight:900;src:url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/static/woff2-subset/Pretendard-Black.subset.woff2") format("woff2")}' // 쿠폰 금액·SANTA COUPON(몰에 Pretendard 가 없어도 같게)
    + '@font-face{font-family:"MhsPretendard";font-weight:800;src:url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/static/woff2-subset/Pretendard-ExtraBold.subset.woff2") format("woff2")}'
    + '@font-face{font-family:"MhsGmarket";font-weight:700;src:url("https://fastly.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansBold.woff") format("woff")}'
    + '#mhs-sky{position:fixed;inset:0;pointer-events:none;z-index:99990;overflow:hidden}'
    + '#mhs-fl{position:absolute;left:0;top:0;width:80px;pointer-events:auto;cursor:pointer;will-change:transform;visibility:hidden;-webkit-tap-highlight-color:transparent}'
    + '#mhs-fl img{width:100%;display:block;filter:drop-shadow(0 5px 6px rgba(0,0,0,.25))}'
    + '.mhs-dust{position:absolute;pointer-events:none;color:#FFD84A;line-height:1;text-shadow:0 0 6px #FFF3A0;animation:mhsDust 1.4s ease-out forwards}'
    + '@keyframes mhsDust{0%{opacity:1;transform:translate(0,0) scale(1) rotate(0)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3) rotate(180deg)}}'
    + '#mhs-gift{position:fixed;inset:0;background:rgba(20,6,8,.62);display:none;flex-direction:column;align-items:center;justify-content:center;z-index:99995;font-family:Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased}'
    + '#mhs-gift *{box-sizing:border-box;margin:0;padding:0}'
    + '#mhs-gift.on{display:flex}'
    + '#mhs-gift .card{position:relative;width:310px;max-width:calc(100vw - 40px);background:#8C181B url(' + IMG + 'vote_bg.jpg) 0 0/400px auto;border-radius:22px;padding:28px 18px 18px;text-align:center;box-shadow:0 24px 50px rgba(0,0,0,.4)}'
    + '#mhs-gift .card::before{content:"";position:absolute;inset:0;border-radius:22px;pointer-events:none;opacity:.5;background-image:radial-gradient(circle,#fff 1.2px,transparent 1.6px),radial-gradient(circle,#fff 1px,transparent 1.4px);background-size:46px 46px,29px 29px;background-position:0 0,13px 17px;-webkit-mask:linear-gradient(#000,transparent 45%);mask:linear-gradient(#000,transparent 45%)}'
    + '#mhs-gift.on .card{animation:mhsIn .45s cubic-bezier(.2,1.25,.4,1) both}'
    + '@keyframes mhsIn{0%{opacity:0;transform:scale(.7) translateY(30px)}100%{opacity:1;transform:none}}'
    + '#mhs-gift .x{position:absolute;top:10px;right:12px;width:28px;height:28px;color:rgba(255,255,255,.85);font-size:26px;line-height:28px;cursor:pointer;z-index:2}'
    + '#mhs-gift .logo{height:14px;display:block;margin:0 auto 8px;position:relative}'
    + '#mhs-gift .hash{position:relative;color:#fff;font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:26px;font-weight:700;letter-spacing:-.01em;line-height:1.1}'
    + '#mhs-gift .gdate{position:relative;color:#FFE14A;font-size:21px;font-weight:900;letter-spacing:-.03em;margin:4px 0 16px;font-family:MhsGmarket,Pretendard,sans-serif}'
    + '#mhs-gift .wcard{position:relative;background:#fff;border-radius:14px;filter:drop-shadow(0 8px 14px rgba(80,0,10,.25))}'
    + '#mhs-gift .ctop{padding:20px 14px 16px;position:relative}'
    + '#mhs-gift .ctop::after{content:"";position:absolute;left:14px;right:14px;bottom:0;border-bottom:2px dashed #F1C9CD}'
    + '#mhs-gift .notch{position:absolute;bottom:-11px;width:22px;height:22px;border-radius:50%;background:#8C181B}'
    + '#mhs-gift .notch.l{left:-11px}#mhs-gift .notch.r{right:-11px}'
    + '#mhs-gift .kind{font-size:12px;font-weight:800;color:#8C181B;letter-spacing:.3em;font-family:MhsPretendard,Pretendard,sans-serif}' // 11/27 글씨체 4안: 시안 가격 글씨(Pretendard)
    + '#mhs-gift .ttl{color:#8C181B;font-size:48px;font-weight:900;line-height:1;letter-spacing:-.05em;margin:8px 0 4px;font-family:MhsPretendard,Pretendard,"Apple SD Gothic Neo",sans-serif}'
    + '#mhs-gift .ttl small{font-size:22px;font-weight:800;margin-left:2px}'
    + '#mhs-gift .ttl.msg{font-size:24px;line-height:1.3;letter-spacing:-.03em;margin:6px 0 6px}'
    + '#mhs-gift .ttl.pop{animation:mhsPop .5s .15s cubic-bezier(.2,1.6,.4,1) both}'
    + '@keyframes mhsPop{0%{transform:scale(.4);opacity:0}100%{transform:none;opacity:1}}'
    + '#mhs-gift .sub{font-size:16px;font-weight:800;color:#222;letter-spacing:-.02em}'
    + '#mhs-gift .cbot{position:relative;padding:11px 14px 12px;display:flex;align-items:center;justify-content:center}'
    + '#mhs-gift .desc{color:#999;font-size:10.5px;font-weight:500;letter-spacing:-.02em;line-height:1.5}'
    + '#mhs-gift .ok{position:relative;display:flex;width:100%;align-items:center;justify-content:center;gap:6px;margin-top:14px;background:#610B0E;color:#fff;font-family:inherit;font-size:16px;font-weight:700;letter-spacing:-.02em;border:0;border-radius:12px;padding:15px 0;cursor:pointer}'
    + '#mhs-gift .ok[disabled]{opacity:.6;cursor:default}'
    + '#mhs-gift .ok svg{width:15px;height:15px}'
    + '#mhs-gift .tmr{position:relative;margin-top:14px;color:#FFE9A8;font-size:15px;font-weight:700;letter-spacing:-.02em}'
    + '#mhs-gift .tmr b{display:inline-block;background:#FFE9A8;color:#8C181B;font-weight:900;border-radius:6px;padding:2px 8px;margin-right:4px}' // 하루 1회 강조(11/27 사용자)
    + '#mhs-gift .vote{position:relative;display:inline-block;margin-top:6px;color:#fff;font-size:12px;font-weight:600;opacity:.85;text-decoration:underline;text-underline-offset:3px;cursor:pointer}'
    + '#mhs-gift .dec{position:absolute;pointer-events:none;line-height:1;color:#fff;opacity:.9}'
    + '#mhs-gift .dec.g{color:#FFD86B}'
    + '.mhs-cf{position:fixed;width:8px;height:12px;border-radius:2px;pointer-events:none;z-index:99996;animation:mhsCf 1.3s cubic-bezier(.2,.7,.4,1) forwards}'
    + '@keyframes mhsCf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--r))}}';
  var DEC = [['l:20;t:16', 18], ['l:46;t:50', 12, 'g'], ['r:52;t:58', 13], ['r:20;t:44', 14, 'g'], ['l:18;t:100', 11], ['l:30;t:78', 9, 'g'], ['r:58;t:14', 10],
    ['r:12;t:72', 15], ['l:76;t:22', 10, 'g'], ['r:78;t:34', 9], ['l:8;b:120', 13], ['r:10;b:96', 12, 'g'], ['l:20;b:30', 10], ['r:24;b:40', 14]];
  function decHtml() {
    return DEC.map(function (d) {
      var pos = d[0].split(';').map(function (p) { var kv = p.split(':'); return { l: 'left', r: 'right', t: 'top', b: 'bottom' }[kv[0]] + ':' + kv[1] + 'px'; }).join(';');
      return '<span class="dec' + (d[2] ? ' g' : '') + '" style="' + pos + ';font-size:' + d[1] + 'px">' + (d[2] ? '&#10022;' : '&#10052;') + '</span>';
    }).join('');
  }

  var sky, fl, im, gift, $ = function (id) { return document.getElementById(id); };
  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    sky = document.createElement('div'); sky.id = 'mhs-sky';
    sky.innerHTML = '<div id="mhs-fl" role="button" aria-label="산타 잡기"><img src="' + IMG + 'santa_hf.png" alt="산타"></div>';
    document.body.appendChild(sky);
    fl = $('mhs-fl'); im = fl.querySelector('img');
    gift = document.createElement('div'); gift.id = 'mhs-gift';
    gift.innerHTML = '<div class="card"><span class="x" id="mhs-x">&times;</span>' + decHtml()
      + '<img class="logo" src="' + IMG + 'logo_white.png" alt="My Habit">'
      + '<div class="hash">Merry Christmas</div><div class="gdate" id="mhs-chip"></div>'
      + '<div class="wcard"><div class="ctop"><div class="kind" id="mhs-kind"></div><div class="ttl" id="mhs-ttl"></div><div class="sub" id="mhs-sub"></div>'
      + '<span class="notch l"></span><span class="notch r"></span></div><div class="cbot"><span class="desc" id="mhs-desc"></span></div></div>'
      + '<button class="ok" id="mhs-ok"><span id="mhs-oklbl"></span><svg id="mhs-oksvg" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11"/></svg></button>'
      + '<div class="tmr" id="mhs-tmr"><b>산타는 하루 한 번!</b> 내일 또 잡아 보세요!</div>'
      + '<a class="vote" id="mhs-vote" href="' + VOTE_URL + '">올해의 마이해빗 투표하러 가기 &rsaquo;</a></div>';
    document.body.appendChild(gift);
    $('mhs-x').onclick = close;
    gift.addEventListener('click', function (e) { if (e.target === gift) close(); });
    $('mhs-ok').onclick = function () { if (okAct) okAct(); };
    fl.addEventListener('click', catchSanta);
  }

  // ── 날기: 화면을 한 번 가로지르고, 잠깐 쉬었다가 다시. 처음엔 4~9초 뒤, 그다음엔 12~25초 쉼 ──
  var SW = 80, x, y0, y, t0, dur, amp, per, dir, lastY, flying = false, gone = false, caught = false, timer;
  function later(ms) { clearTimeout(timer); timer = setTimeout(launch, ms); }
  function launch() {
    if (gone || caught || document.hidden) { if (!gone && !caught) later(3000); return; }
    var W = window.innerWidth, H = window.innerHeight;
    SW = W < 600 ? 70 : 92; fl.style.width = SW + 'px'; // 11/30 A안: 84→70, 110→92
    dir = Math.random() < .5 ? -1 : 1; im.style.transform = dir > 0 ? 'scaleX(-1)' : 'none';
    y0 = H * (.18 + Math.random() * .5); amp = 8 + Math.random() * 10; per = 1100 + Math.random() * 700;
    dur = Math.max(4000, Math.min(8000, W * 6.5)); t0 = 0; lastY = y0; flying = true; // 11/30 A안: 휴대폰 5.5→4초, PC 11→8초
    fl.style.visibility = 'visible'; requestAnimationFrame(step);
  }
  var lastDust = 0;
  function step(now) {
    if (!flying) return;
    if (!t0) t0 = now;
    var k = (now - t0) / dur, W = window.innerWidth;
    var from = dir < 0 ? W + 20 : -SW - 20, to = dir < 0 ? -SW - 40 : W + 40;
    x = from + (to - from) * k;
    y = y0 + Math.sin((now - t0) / per * 2 * Math.PI) * amp;
    var tilt = Math.max(-5, Math.min(5, dir * (y - lastY) * 3)); lastY = y;
    fl.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + tilt + 'deg)';
    if (now - lastDust > 50 && x > -SW && x < W) { lastDust = now; dust(); }
    if (k >= 1) { flying = false; fl.style.visibility = 'hidden'; if (!gone && !caught) later(W < 600 ? 6000 + Math.random() * 6000 : 12000 + Math.random() * 13000); return; } // 11/30 휴대폰만 쉬는 시간 6~12초
    requestAnimationFrame(step);
  }
  function dust() {
    var e = document.createElement('span'); e.className = 'mhs-dust'; e.textContent = Math.random() < .6 ? '★' : '✦';
    e.style.left = (x + SW * (dir < 0 ? .86 : .14) + (Math.random() * 10 - 5)) + 'px'; e.style.top = (y + SW * .5 + (Math.random() * 14 - 7)) + 'px';
    e.style.fontSize = (4 + Math.random() * 7) + 'px'; e.style.setProperty('--dx', (-dir) * (8 + Math.random() * 22) + 'px'); e.style.setProperty('--dy', (8 + Math.random() * 26) + 'px');
    sky.appendChild(e); setTimeout(function () { e.remove(); }, 1500);
  }
  function flyAway() { // 닫으면 산타가 빠르게 날아가 버리고 그날은 다시 안 온다(확정 시안)
    gone = true; clearTimeout(timer);
    if (!fl || fl.style.visibility === 'hidden') return;
    flying = false;
    var sx = x, sy = y, s0 = 0, d = dir || -1;
    (function f(now) { if (!s0) s0 = now; var k = (now - s0) / 600; fl.style.transform = 'translate(' + (sx + d * 900 * k) + 'px,' + (sy - 120 * k) + 'px)'; if (k < 1) requestAnimationFrame(f); else fl.style.visibility = 'hidden'; })(performance.now());
  }

  // ── 회원 토큰(블프 복권 블록과 같은 방식: SDK 가 늦게 준비돼도 기다렸다가 부른다) ──
  var cafe = null;
  function memberToken(cb) {
    var tries = 0, answered = false;
    (function go() {
      if (!window.CAFE24API || !window.CAPP_ASYNC_METHODS) { if (tries++ < 30) return setTimeout(go, 300); return cb(null, 'nosdk'); }
      var to = setTimeout(function () { if (!answered) { answered = true; cb(null, 'timeout'); } }, 8000);
      try {
        cafe = cafe || CAFE24API.init({ client_id: C24_CLIENT_ID, version: '2026-09-01' });
        cafe.getEncryptedMemberId(C24_CLIENT_ID, function (err, res) {
          if (answered) return; answered = true; clearTimeout(to);
          // 비회원이면 카페24가 err 403 + "Only available when log in" 을 준다(12/1 실몰 확인) -> 로그인 안내로
          var e403 = res && res.error && (res.error.code === 403 || /log ?in/i.test(res.error.message || ''));
          if (!e403 && err) e403 = String(err) === '403';
          cb(!err && res && res.member_id ? res.member_id : null, (e403 || (!err && !(res && res.member_id))) ? 'guest' : 'err');
        });
      } catch (e) { clearTimeout(to); if (tries++ < 30) return setTimeout(go, 300); answered = true; cb(null, 'err'); }
    })();
  }
  function post(token) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ token: token }) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }, function () { return { s: r.status, j: {} }; }); });
  }

  // ── 창 채우기 ──
  var okAct = null;
  function fill(o) {
    $('mhs-chip').textContent = o.chip; $('mhs-kind').textContent = o.kind || '';
    var tt = $('mhs-ttl'); tt.className = 'ttl' + (o.msg ? ' msg' : ''); tt.innerHTML = o.ttl;
    $('mhs-sub').textContent = o.sub || ''; $('mhs-desc').textContent = o.desc || '';
    $('mhs-desc').parentNode.style.display = o.desc ? '' : 'none';
    $('mhs-oklbl').textContent = o.btn; $('mhs-oksvg').style.display = o.svg ? '' : 'none';
    $('mhs-ok').disabled = !!o.wait; okAct = o.act || close;
    $('mhs-tmr').style.display = o.tmr ? '' : 'none';
    $('mhs-vote').style.display = o.vote ? '' : 'none';
    if (o.pop) { tt.classList.remove('pop'); void tt.offsetWidth; tt.classList.add('pop'); }
  }
  function open() { gift.classList.remove('on'); void gift.offsetWidth; gift.classList.add('on'); }
  function close() { gift.classList.remove('on'); if (caught) flyAway(); else { fl.style.visibility = 'hidden'; flying = false; later(8000); } }
  var won = function (n) { return n.toLocaleString('ko-KR'); };
  function showPrize(j) {
    caught = true; markDone();
    var pt = j.kind === 'mileage', jack = j.prize === 'c20000';
    fill({
      chip: j.already ? '오늘 선물은 이미 받으셨어요. 내일 또 만나요!' : (jack ? '오늘의 대박 선물!' : '산타 선물이 도착했어요!'), // 11/27 사용자 문구
      kind: pt ? 'SANTA POINT' : (jack ? 'SANTA JACKPOT' : 'SANTA COUPON'),
      ttl: won(j.amount) + '<small>원</small>', sub: pt ? '적립금' : (jack ? '대박 쿠폰' : '할인 쿠폰'),
      desc: pt ? '*적립금에 바로 지급되었어요' : '*' + (j.min / 10000) + '만원 이상 구매시 사용 가능 · 받은 때부터 24시간',
      btn: pt ? '적립금 사용하기' : '쿠폰받기', svg: !pt, tmr: true, vote: true, pop: !j.already,
      act: function () { close(); }
    });
    if (!j.already) confetti();
  }
  function showMsg(chip, ttl, btn, act, desc) { fill({ chip: chip, kind: 'SANTA GIFT', ttl: ttl, msg: true, desc: desc || '', btn: btn, act: act, vote: true }); }

  var busy = false;
  function catchSanta() {
    if (busy) return; busy = true;
    flying = false; clearTimeout(timer); fl.style.visibility = 'hidden';
    fill({ chip: '산타를 잡았어요!', kind: 'SANTA GIFT', ttl: '선물을 꺼내는 중…', msg: true, btn: '잠시만요', wait: true });
    open();
    memberToken(function (token, why) {
      if (!token) {
        busy = false;
        if (why === 'guest') return showMsg('산타를 잡았어요!', '로그인하면<br>선물을 드려요', '로그인하고 선물 받기',
          function () { location.href = LOGIN_URL + '?returnUrl=' + encodeURIComponent(location.pathname + location.search); }, '*회원은 하루 한 번 쿠폰이나 적립금을 받아요');
        return showMsg('앗, 놓쳤어요', '잠시 후<br>다시 잡아 주세요', '닫기', close);
      }
      post(token).then(function (o) {
        busy = false;
        if (o.s === 200 && o.j.caught) return showPrize(o.j);
        if (o.s === 403 && o.j.error === 'closed') {
          gone = true;
          if (o.j.start && today < o.j.start) return showMsg('조금 일찍 왔어요', '12월 1일부터<br>산타가 찾아와요', '닫기', close);
          markDone(); return showMsg('산타가 떠났어요', '이번 크리스마스<br>산타는 끝났어요', '닫기', close);
        }
        if (o.s === 503) return showMsg('산타가 잠깐 쉬는 중', '조금 뒤에<br>다시 찾아올게요', '닫기', close);
        if (o.s === 401) return showMsg('산타를 잡았어요!', '로그인하면<br>선물을 드려요', '로그인하고 선물 받기',
          function () { location.href = LOGIN_URL + '?returnUrl=' + encodeURIComponent(location.pathname + location.search); });
        showMsg('앗, 연결이 잠깐 끊겼어요', '한 번 더<br>눌러 주세요', '다시 받기', function () { busy = false; retry(token); }); // 실패하면 서버가 그날 몫을 되돌려 둔다
      }).catch(function () { busy = false; showMsg('앗, 연결이 잠깐 끊겼어요', '한 번 더<br>눌러 주세요', '다시 받기', function () { retry(token); }); });
    });
  }
  function retry() { busy = false; catchSanta(); }

  function confetti() {
    var C = ['#FFE14A', '#fff', '#2BB673', '#FF8FB1', '#5BC0FF'], cx = window.innerWidth / 2, cy = window.innerHeight * .45;
    for (var i = 0; i < 46; i++) {
      var e = document.createElement('i'); e.className = 'mhs-cf'; e.style.left = cx + 'px'; e.style.top = cy + 'px'; e.style.background = C[i % C.length];
      var a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 130;
      e.style.setProperty('--dx', Math.cos(a) * d + 'px'); e.style.setProperty('--dy', (Math.sin(a) * d + 60) + 'px'); e.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      e.style.animationDelay = (Math.random() * .15 + .1) + 's'; document.body.appendChild(e);
      (function (el) { setTimeout(function () { el.remove(); }, 1700); })(e);
    }
  }

  function start() { build(); later(test ? 1500 : 4000 + Math.random() * 5000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !flying && !gone && !caught) later(3000); });
})();
