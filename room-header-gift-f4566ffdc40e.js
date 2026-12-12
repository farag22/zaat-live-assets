// Zaat Live: gift activity in its own spotlight pill (chat keeps a compact gift row), and a room background
// that covers the whole screen. Loaded after the room bundles; it only wraps playGift and replaces zlBg.
(function () {
  var SPOT = null;
  function spotHide() { var s = SPOT; if (!s) return; SPOT = null; clearTimeout(s.t); if (s.el && s.el.isConnected) s.el.remove(); }
  function spotGift(m) {
    var fx = document.getElementById('fx'); if (!fx) return;
    var key = m.gift + '|' + (m.fromId || m.from) + '|' + (m.toId || m.to);
    if (SPOT && SPOT.el && SPOT.el.isConnected && SPOT.k === key) {
      SPOT.n += (m.qty || 1);
      var q = SPOT.el.querySelector('.spq'); if (q) q.textContent = SPOT.n > 1 ? ' ×' + SPOT.n : '';
      clearTimeout(SPOT.t); SPOT.t = setTimeout(spotHide, 3300); return;
    }
    spotHide();
    var h = document.querySelector('.rhead');
    var top = Math.round((h ? h.getBoundingClientRect().bottom : 98) + 6);
    var d = document.createElement('div');
    d.className = 'spot';
    d.style.setProperty('--spottop', top + 'px');
    d.innerHTML = (typeof uav === 'function' ? uav(m.fromId, 34, { fr: m.fr }) : '') +
      '<div class="sp2"><b>' + esc(m.from) + ' ' + (m.vip > 0 && typeof vipB === 'function' ? vipB(m.vip) : '') + '</b>' +
      '<span>أهدى ' + esc(m.to || '') + ' <i>' + (giftArt(m.gift) || gsvg('box')) + '</i> ' + esc(m.name) +
      '<b class="spq">' + ((m.qty || 1) > 1 ? ' ×' + m.qty : '') + '</b></span></div>';
    fx.appendChild(d);
    SPOT = { el: d, k: key, n: (m.qty || 1), t: setTimeout(spotHide, 3300) };
  }
  var og = window.playGift;
  if (typeof og === 'function') window.playGift = function (m) { var r = og.apply(this, arguments); try { spotGift(m) } catch (e) {} return r; };

  // The background is one fixed layer behind everything (body::before in the CSS file): cover on a 100lvh
  // layer, so it fills the whole screen top to bottom on any phone and never rescales when the keyboard opens.
  window.zlBg = function (m) {
    var b = document.body;
    var up = (m && m.bgv > 0 && typeof rid !== 'undefined' && rid) ? ('/api/rooms/' + rid + '/bg?v=' + m.bgv) : null;
    var ph = (m && /^(palace|dunes|sakura|crystal|sky|coral|neon|mystic)$/.test(String(m.theme || ''))) ? ('https://farag22.github.io/zaat-live-assets/art/bg/' + m.theme + '.webp') : null;
    var u = up || ph;
    if (!u) {
      b.style.removeProperty('--zlbg'); b.style.removeProperty('--zlbg-base');
      b.style.removeProperty('--zlbg-scrim'); window.__zlbg = null; return;
    }
    b.style.setProperty('--zlbg', 'url("' + u + '")');
    b.style.setProperty('--zlbg-base', '#0b0620');
    b.style.setProperty('--zlbg-scrim', 'linear-gradient(180deg,rgba(8,4,24,.52) 0%,rgba(8,4,24,.34) 30%,rgba(8,4,24,.58) 62%,rgba(8,4,24,.86) 100%)');
    window.__zlbg = { u: u };
  };
})();
