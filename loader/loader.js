/* 時空之門載入器 v0.1：跑在 LunaTalk 聊天頁，只負責開面板與備份角色碼，不讀也不送對話 */
(function () {
  if (window.MUDP) return;
  var PANEL = 'https://yenshijeng.github.io/mud-panel/', ORI = new URL(PANEL).origin, BAK = 'mud.code.v1', UI = 'mud.ui.v1';
  var role = function () { return new URL(location.href).searchParams.get('roleId') || ''; };
  var ROLE = role(), gone = false, ready = false, failT = 0, timer = 0, root, frame;
  function lg(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function ls(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) { } }

  root = document.createElement('div');
  root.id = 'mud-root';
  root.innerHTML = '<style>#mud-root{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:#10151a;font:15px/1.5 sans-serif;color:#e6e1d3}' +
    '#mud-root .hd{display:flex;padding:env(safe-area-inset-top,0px) 8px 0}#mud-root button{background:none;border:0;color:#94a0a4;font:inherit;min-height:40px;padding:0 8px;cursor:pointer}' +
    '#mud-root iframe{flex:1;width:100%;border:0;min-height:0}#mud-root .fab{display:none}' +
    '#mud-root.min{inset:auto 12px 130px auto;background:none}#mud-root.min .hd,#mud-root.min .fail{display:none}' +
    '#mud-root.min iframe{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}' +
    '#mud-root.min .fab{display:block;background:#18212a;border:2px solid #7fc4c9;color:#7fc4c9;border-radius:26px;height:52px;padding:0 16px}' +
    '#mud-root .fail{position:absolute;inset:auto 8% 40%;padding:18px;background:#18212a;border:1px solid #2c3841;border-radius:10px;text-align:center}#mud-root .fail[hidden]{display:none}#mud-root .fail button{color:#7fc4c9}</style>' +
    '<div class="hd"><button class="back">‹ 回聊天</button></div><iframe title="時空之門" allow="clipboard-write"></iframe>' +
    '<div class="fail" hidden>遊戲畫面載入不出來，可能是目前的網路連不到 github.io。<br>可以改用行動網路再試。<br><button class="retry">重試</button></div><button class="fab">時空之門</button>';
  frame = root.querySelector('iframe');
  function ui(open) { root.classList.toggle('min', !open); ls(UI, open ? '' : 'min'); }
  function load() { ready = false; root.querySelector('.fail').hidden = true; frame.src = PANEL + '?_=' + Date.now(); clearTimeout(failT); failT = setTimeout(function () { if (!ready) root.querySelector('.fail').hidden = false; }, 12000); }
  root.querySelector('.back').onclick = function () { ui(false); };
  root.querySelector('.fab').onclick = function () { ui(true); };
  root.querySelector('.retry').onclick = load;

  function onMsg(e) {
    if (e.source !== frame.contentWindow || e.origin !== ORI || !e.data || e.data.src !== 'mud-panel') return;
    if (e.data.t === 'hello') { ready = true; root.querySelector('.fail').hidden = true; frame.contentWindow.postMessage({ src: 'mud-host', t: 'init', code: lg(BAK) }, ORI); }
    else if (e.data.t === 'code' && /^([0-9A-Z]{16})?$/.test(e.data.code || '')) ls(BAK, e.data.code);
  }
  function dispose() { if (gone) return; gone = true; clearInterval(timer); clearTimeout(failT); removeEventListener('message', onMsg); root.remove(); delete window.MUDP; }
  /* 站內換卡時，新卡的啟動碼可能在舊載入器還在時就跑過，補跑一次 */
  function rearm() {
    var n = 0, t = setInterval(function () {
      if (window.MUDP || ++n > 40) return clearInterval(t);
      var im = [].slice.call(document.querySelectorAll('img[onerror*="_LOADER"],img[onerror*="SIM_MODE"]')).filter(function (i) { return i.parentElement && i.parentElement.getClientRects().length; }).pop();
      if (!im) return;
      clearInterval(t); var h = im.getAttribute('onerror'); im.removeAttribute('onerror'); im.setAttribute('onerror', h); im.src = 'data:,' + Date.now();
    }, 500);
  }
  addEventListener('message', onMsg);
  timer = setInterval(function () { var r = role(); if (r === ROLE) { root.style.display = ''; return; } if (!r) { root.style.display = 'none'; return; } dispose(); rearm(); }, 1000);
  document.body.appendChild(root); ui(lg(UI) !== 'min'); load();
  window.MUDP = { ver: '0.1', dispose: dispose };
})();
