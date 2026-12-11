/* =====================================================================
   ZONY SPICES — CART (static, no server)
   - Items are kept in the browser (localStorage) so the cart survives reloads.
   - Checkout sends ONE WhatsApp message with the full order.
   - Theme it with CSS variables on :root:
       --cart-bg, --cart-fg, --cart-mute, --cart-line, --cart-accent,
       --cart-accent-fg, --cart-radius, --cart-font, --cart-surface
   ===================================================================== */
(function () {
  "use strict";
  var S = window.ZONY_SETTINGS, P = window.ZONY_PRODUCTS;
  var KEY = "zony-cart-v1";
  var BASE = window.ZONY_BASE != null ? window.ZONY_BASE : "";
  function T(k, fb) { var I = window.ZONY_I18N, l = document.documentElement.lang || "en"; return (I && I[l] && I[l][k]) || (I && I.en && I.en[k]) || fb; }
  var lines = [];
  try { lines = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { lines = []; }

  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; }
  function lkr(n) { return "LKR " + Number(n).toLocaleString("en-LK"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function valid(l) { var p = byId(l.id); return p && p.variants[l.vi]; }
  lines = lines.filter(valid);

  function save() { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) {} sync(); }
  function count() { return lines.reduce(function (a, l) { return a + l.qty; }, 0); }
  function total() { return lines.reduce(function (a, l) { return a + byId(l.id).variants[l.vi].price * l.qty; }, 0); }

  /* ---------- styles ---------- */
  var css = "" +
    ".zc-ov{position:fixed;inset:0;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .25s;z-index:900}" +
    ".zc-ov.on{opacity:1;pointer-events:auto}" +
    ".zc{position:fixed;top:0;right:0;bottom:0;width:min(440px,100%);background:var(--cart-bg,#fff);color:var(--cart-fg,#111);font-family:var(--cart-font,inherit);z-index:901;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .32s cubic-bezier(.2,.8,.2,1),visibility .32s;visibility:hidden}" +
    ".zc.on{transform:none;visibility:visible;box-shadow:-20px 0 60px rgba(0,0,0,.25)}" +
    ".zc-h{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid var(--cart-line,#e5e5e5)}" +
    ".zc-h h2{margin:0;font-size:1.25rem;font-weight:800;font-family:inherit}" +
    ".zc-x{width:44px;height:44px;border-radius:50%;border:1px solid var(--cart-line,#e5e5e5);background:none;color:inherit;cursor:pointer;display:grid;place-items:center}" +
    ".zc-b{flex:1;overflow:auto;padding:8px 20px 20px}" +
    ".zc-e{text-align:center;padding:60px 10px;color:var(--cart-mute,#666)}" +
    ".zc-e svg{width:56px;height:56px;margin:0 auto 12px;display:block;opacity:.5}" +
    ".zc-l{display:grid;grid-template-columns:64px 1fr auto;gap:12px;align-items:center;padding:14px 0;border-bottom:1px solid var(--cart-line,#eee)}" +
    ".zc-l img{width:64px;height:64px;border-radius:12px;object-fit:cover}" +
    ".zc-l b{display:block;font-size:.95rem;line-height:1.25}" +
    ".zc-l small{display:block;color:var(--cart-mute,#666);font-size:.8rem}" +
    ".zc-l .pr{font-weight:800;font-size:.95rem;text-align:right;white-space:nowrap}" +
    ".zc-st{display:inline-flex;align-items:center;border:1px solid var(--cart-line,#ddd);border-radius:999px;margin-top:6px}" +
    ".zc-st button{width:36px;height:36px;border:0;background:none;color:inherit;font-size:1.1rem;cursor:pointer;border-radius:50%}" +
    ".zc-st span{min-width:24px;text-align:center;font-weight:800;font-size:.9rem}" +
    ".zc-rm{display:block;margin:6px 0 0 auto;background:none;border:0;color:var(--cart-mute,#666);font-size:.78rem;text-decoration:underline;cursor:pointer;padding:4px 0;font-family:inherit}" +
    ".zc-f{border-top:1px solid var(--cart-line,#e5e5e5);padding:16px 20px calc(16px + env(safe-area-inset-bottom));background:var(--cart-surface,var(--cart-bg,#fff))}" +
    ".zc-row{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px}" +
    ".zc-row strong{font-size:1.3rem}" +
    ".zc-note{font-size:.8rem;color:var(--cart-mute,#666);margin:0 0 12px}" +
    ".zc-fm{display:grid;gap:8px;margin-bottom:12px}" +
    ".zc-fm label{display:grid;gap:4px;font-size:.78rem;font-weight:700}" +
    ".zc-fm input,.zc-fm textarea{font:inherit;font-size:16px;padding:10px 12px;border-radius:10px;border:1px solid var(--cart-line,#ddd);background:var(--cart-bg,#fff);color:inherit;width:100%;box-sizing:border-box}" +
    ".zc-fm input:focus,.zc-fm textarea:focus{outline:2px solid var(--cart-accent,#1f9a2e);outline-offset:1px}" +
    ".zc-fm .bad{border-color:#d63a1e}" +
    ".zc-err{color:#d63a1e;font-size:.75rem;font-weight:700;margin:0}" +
    ".zc-seg{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--cart-line,#ddd);border-radius:10px;overflow:hidden}" +
    ".zc-seg button{min-height:44px;border:0;background:none;color:inherit;font:inherit;font-weight:700;font-size:.85rem;cursor:pointer}" +
    ".zc-seg button[aria-pressed=true]{background:var(--cart-accent,#1f9a2e);color:var(--cart-accent-fg,#fff)}" +
    ".zc-go{width:100%;min-height:52px;border:0;border-radius:var(--cart-radius,999px);background:var(--cart-accent,#1f9a2e);color:var(--cart-accent-fg,#fff);font:inherit;font-weight:800;font-size:1rem;cursor:pointer;display:flex;gap:10px;align-items:center;justify-content:center}" +
    ".zc-go svg{width:20px;height:20px}" +
    ".zc-go:disabled{opacity:.45;cursor:not-allowed}" +
    ".zc-toast{position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translate(-50%,20px);opacity:0;background:#111;color:#fff;padding:12px 18px;border-radius:999px;font-weight:700;font-size:.9rem;z-index:950;transition:all .25s;pointer-events:none;display:flex;gap:8px;align-items:center;white-space:nowrap}" +
    ".zc-toast.on{opacity:1;transform:translate(-50%,0)}" +
    "[data-cart-count]:empty{display:none}" +
    ".zc-bump{animation:zcb .4s}@keyframes zcb{40%{transform:scale(1.35)}}" +
    "@media (prefers-reduced-motion:reduce){.zc,.zc-ov,.zc-toast{transition:none}.zc-bump{animation:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm4.5 11.96c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31 2.74 2.74 0 0 0-.86 2.04c0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.19 3.7 1.6.69 2.2.75 2.94.63.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29Z"/></svg>';
  var BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M5 8h14l-1 12H6L5 8Z"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';

  /* ---------- markup ---------- */
  var mode = "Delivery", lastFocus = null;
  var ov = document.createElement("div"); ov.className = "zc-ov";
  var dr = document.createElement("aside"); dr.className = "zc"; dr.setAttribute("role", "dialog"); dr.setAttribute("aria-modal", "true"); dr.setAttribute("aria-label", "Your cart");
  function shell() {
    var keep = {}; ["zcName", "zcPhone", "zcAddr"].forEach(function (id) { var el = dr.querySelector("#" + id); if (el) keep[id] = el.value; });
    dr.setAttribute("aria-label", T("cart.title", "Your cart"));
    dr.innerHTML =
    '<div class="zc-h"><h2>' + T("cart.title", "Your cart") + '</h2><button class="zc-x" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
    '<div class="zc-b" id="zcBody"></div>' +
    '<div class="zc-f" id="zcFoot">' +
      '<div class="zc-row"><span>' + T("cart.subtotal", "Subtotal") + '</span><strong id="zcTotal">LKR 0</strong></div>' +
      '<p class="zc-note" id="zcNote"></p>' +
      '<div class="zc-fm">' +
        '<div class="zc-seg" role="group"><button type="button" data-m="Delivery" aria-pressed="' + (mode === "Delivery") + '">' + T("cart.delivery", "Delivery") + '</button><button type="button" data-m="Pickup from store" aria-pressed="' + (mode !== "Delivery") + '">' + T("cart.pickup", "Pickup from store") + '</button></div>' +
        '<label>' + T("form.name", "Your name") + '<input id="zcName" autocomplete="name"></label>' +
        '<label>' + T("form.phone", "Phone") + '<input id="zcPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="07X XXX XXXX"></label>' +
        '<label id="zcAddrL"' + (mode === "Delivery" ? "" : " hidden") + '>' + T("cart.address", "Delivery address") + '<textarea id="zcAddr" rows="2" autocomplete="street-address"></textarea></label>' +
        '<p class="zc-err" id="zcErr" hidden>' + T("form.required", "Please fill in the highlighted fields.") + '</p>' +
      '</div>' +
      '<button class="zc-go" id="zcGo">' + WA + '<span>' + T("cart.send", "Send order on WhatsApp") + '</span></button>' +
    '</div>';
    Object.keys(keep).forEach(function (id) { dr.querySelector("#" + id).value = keep[id]; });
  }
  var toast = document.createElement("div"); toast.className = "zc-toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.addEventListener("DOMContentLoaded", function () { shell(); document.body.appendChild(ov); document.body.appendChild(dr); document.body.appendChild(toast); sync(); });

  function q(id) { return dr.querySelector("#" + id); }

  function render() {
    var body = q("zcBody");
    if (!lines.length) {
      body.innerHTML = '<div class="zc-e">' + BAG + '<p><b>' + T("cart.empty", "Your cart is empty") + '</b><br>' + T("cart.emptySub", "Add some spices to get started.") + '</p></div>';
      q("zcFoot").style.display = "none"; return;
    }
    q("zcFoot").style.display = "";
    body.innerHTML = lines.map(function (l, i) {
      var p = byId(l.id), v = p.variants[l.vi];
      var L = document.documentElement.lang || "en";
      return '<div class="zc-l"><img src="' + BASE + p.image + '" alt=""><div><b>' + esc(p.name[L] || p.name.en) + '</b><small>' + esc(v.size) + " · " + lkr(v.price) + '</small>' +
        '<div class="zc-st"><button data-a="dec" data-i="' + i + '" aria-label="Decrease quantity">−</button><span>' + l.qty + '</span><button data-a="inc" data-i="' + i + '" aria-label="Increase quantity">+</button></div></div>' +
        '<div><div class="pr">' + lkr(v.price * l.qty) + '</div><button class="zc-rm" data-a="rm" data-i="' + i + '">' + T("cart.remove", "Remove") + '</button></div></div>';
    }).join("");
    q("zcTotal").textContent = lkr(total());
    q("zcNote").textContent = (mode === "Delivery" ? T("cart.noteDelivery", "") : T("cart.notePickup", "")) +
      (S.pricesArePlaceholders ? " " + T("cart.sample", "") : "");
  }

  function sync() {
    var c = count();
    [].forEach.call(document.querySelectorAll("[data-cart-count]"), function (el) {
      var before = el.textContent; el.textContent = c ? c : "";
      if (before !== el.textContent && c) { el.classList.remove("zc-bump"); void el.offsetWidth; el.classList.add("zc-bump"); }
    });
    [].forEach.call(document.querySelectorAll("[data-cart-total]"), function (el) { el.textContent = lkr(total()); });
    [].forEach.call(document.querySelectorAll("[data-cart-bar]"), function (el) { el.hidden = !c; });
    if (dr.isConnected) render();
  }

  function open() { lastFocus = document.activeElement; render(); ov.classList.add("on"); dr.classList.add("on"); document.body.style.overflow = "hidden"; setTimeout(function () { dr.querySelector(".zc-x").focus(); }, 50); }
  function close() { ov.classList.remove("on"); dr.classList.remove("on"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }

  ov.addEventListener("click", close);
  dr.addEventListener("click", function (e) {
    if (e.target.closest(".zc-x")) return close();
    var b = e.target.closest("[data-a]");
    if (b) {
      var i = +b.dataset.i;
      if (b.dataset.a === "inc") lines[i].qty = Math.min(99, lines[i].qty + 1);
      if (b.dataset.a === "dec") { lines[i].qty--; if (lines[i].qty < 1) lines.splice(i, 1); }
      if (b.dataset.a === "rm") lines.splice(i, 1);
      save(); return;
    }
    var m = e.target.closest("[data-m]");
    if (m) {
      mode = m.dataset.m;
      [].forEach.call(dr.querySelectorAll("[data-m]"), function (x) { x.setAttribute("aria-pressed", String(x === m)); });
      q("zcAddrL").hidden = mode !== "Delivery"; render(); return;
    }
    if (e.target.closest("#zcGo")) checkout();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dr.classList.contains("on")) close(); });
  dr.addEventListener("input", function (e) { if (e.target.value.trim()) e.target.classList.remove("bad"); });

  function checkout() {
    var need = ["zcName", "zcPhone"].concat(mode === "Delivery" ? ["zcAddr"] : []), ok = true;
    need.forEach(function (id) { var el = q(id), bad = !el.value.trim(); el.classList.toggle("bad", bad); if (bad) ok = false; });
    q("zcErr").hidden = ok;
    if (!ok) { dr.querySelector(".bad").focus(); return; }
    var msg = "Hi Zony Spices! I'd like to place an order:\n\n" +
      lines.map(function (l, i) { var p = byId(l.id), v = p.variants[l.vi]; return (i + 1) + ". " + p.name.en + " (" + v.size + ") × " + l.qty + " = " + lkr(v.price * l.qty); }).join("\n") +
      "\n\nSubtotal: " + lkr(total()) +
      "\n" + mode + (mode === "Delivery" ? " (please confirm the delivery charge)" : "") +
      "\n\nName: " + q("zcName").value.trim() +
      "\nPhone: " + q("zcPhone").value.trim() +
      (mode === "Delivery" ? "\nAddress: " + q("zcAddr").value.trim() : "") +
      "\n\n(Sent from the Zony Spices website)";
    window.open("https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  }

  var tt;
  function add(id, vi, qty) {
    var p = byId(id); if (!p) return; vi = vi || 0; qty = qty || 1;
    var found = null; lines.forEach(function (l) { if (l.id === id && l.vi === vi) found = l; });
    if (found) found.qty = Math.min(99, found.qty + qty); else lines.push({ id: id, vi: vi, qty: qty });
    save();
    toast.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>' + esc((p.name[document.documentElement.lang] || p.name.en) + " · " + p.variants[vi].size) + " " + T("cart.added", "added");
    toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("on"); }, 1800);
  }

  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-cart-open]"); if (o) { e.preventDefault(); open(); }
  });

  window.ZonyCart = { add: add, open: open, close: close, count: count, total: total, lkr: lkr, refresh: function () { shell(); sync(); } };
})();
