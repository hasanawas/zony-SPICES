/* ZONY SPICES — site behaviour: language, shop, wholesale form, status.
   Products/prices live in products.js, words in i18n.js. No edits needed here. */
(function () {
  "use strict";
  var S = window.ZONY_SETTINGS, P = window.ZONY_PRODUCTS, C = window.ZONY_CATEGORIES, I18N = window.ZONY_I18N;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var st = { lang: "en", cat: "all", q: "", pick: {} };
  try { var sv = localStorage.getItem("zony-lang"); if (sv && I18N[sv]) st.lang = sv; } catch (e) {}

  function t(k) { var d = I18N[st.lang] || I18N.en; return (d[k] != null ? d[k] : I18N.en[k]) || ""; }
  function loc(o) { return (o && (o[st.lang] || o.en)) || ""; }
  function lkr(n) { return "LKR " + Number(n).toLocaleString("en-LK"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function catName(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return loc(C[i].name); return ""; }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; }
  function wa(text) { return "https://wa.me/" + S.whatsapp + (text ? "?text=" + encodeURIComponent(text) : ""); }

  var PLUS = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>';
  var TICK = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

  /* ---------- shop ---------- */
  function card(p, i) {
    var vi = st.pick[p.id] || 0, v = p.variants[vi];
    return '<article class="pc" data-id="' + p.id + '" style="animation-delay:' + Math.min(i * 35, 350) + 'ms">' +
      '<div class="pc-im"><img src="' + p.image + '" alt="' + esc(p.name.en) + '" loading="lazy" width="800" height="600">' +
        (p.badge ? '<span class="pc-bd">' + esc(t("badge." + p.badge) || p.badge) + "</span>" : "") + "</div>" +
      '<div class="pc-bo"><p class="pc-cat">' + esc(catName(p.category)) + '</p><h3 class="pc-nm">' + esc(loc(p.name)) + "</h3>" +
        '<p class="pc-ds">' + esc(loc(p.desc)) + "</p>" +
        '<div class="pc-sz" role="group" aria-label="' + esc(t("modal.size")) + '">' + p.variants.map(function (x, k) {
          return '<button type="button" data-v="' + k + '" aria-pressed="' + (k === vi) + '">' + esc(x.size) + "</button>";
        }).join("") + "</div>" +
        '<div class="pc-ft"><span class="pc-pr">' + lkr(v.price) + '</span><button type="button" class="pc-add" aria-label="' + esc(t("card.add") + ": " + loc(p.name)) + '">' + PLUS + "<span>" + esc(t("card.add")) + "</span></button></div>" +
      "</div></article>";
  }
  function matches(p) {
    if (st.cat !== "all" && p.category !== st.cat) return false;
    if (!st.q) return true;
    var hay = [p.name.en, p.name.si, p.name.ta, p.desc.en, catName(p.category)].join(" ").toLowerCase();
    return st.q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }
  function renderGrid() {
    var l = P.filter(matches);
    $("#grid").innerHTML = l.map(card).join("");
    $("#empty").hidden = l.length > 0;
  }
  function renderChips() {
    var items = [{ id: "all", n: t("shop.all"), c: P.length }].concat(C.map(function (c) { return { id: c.id, n: loc(c.name), c: P.filter(function (p) { return p.category === c.id; }).length }; }));
    $("#chips").innerHTML = items.map(function (c) { return '<button type="button" data-c="' + c.id + '" aria-pressed="' + (st.cat === c.id) + '">' + esc(c.n) + " <small>" + c.c + "</small></button>"; }).join("");
  }
  $("#chips").addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (!b) return; st.cat = b.dataset.c; renderChips(); renderGrid(); });
  $$("[data-search]").forEach(function (inp) { inp.addEventListener("input", function () { st.q = inp.value.trim().toLowerCase(); renderGrid(); }); });
  $$("[data-cat-link]").forEach(function (a) { a.addEventListener("click", function () { st.cat = a.dataset.catLink; renderChips(); renderGrid(); }); });
  $("#grid").addEventListener("click", function (e) {
    var c = e.target.closest(".pc"); if (!c) return; var p = byId(c.dataset.id);
    var sz = e.target.closest(".pc-sz button");
    if (sz) {
      var vi = +sz.dataset.v; st.pick[p.id] = vi;
      $$(".pc-sz button", c).forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.v === vi)); });
      $(".pc-pr", c).textContent = lkr(p.variants[vi].price); return;
    }
    var add = e.target.closest(".pc-add");
    if (add) {
      window.ZonyCart.add(p.id, st.pick[p.id] || 0, 1);
      add.classList.add("done"); add.innerHTML = TICK + "<span>" + esc(t("card.added")) + "</span>";
      setTimeout(function () { add.classList.remove("done"); add.innerHTML = PLUS + "<span>" + esc(t("card.add")) + "</span>"; }, 1400);
    }
  });

  /* ---------- language ---------- */
  function applyLang(anim) {
    document.documentElement.lang = st.lang;
    $$("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (v) el.textContent = v; });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    $(".lang").setAttribute("data-active", st.lang);
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset.lang === st.lang)); });
    if (anim) { var h = $("h1"); h.classList.remove("swap"); void h.offsetWidth; h.classList.add("swap"); }
    renderChips(); renderGrid(); status();
    if (window.ZonyCart && window.ZonyCart.refresh) window.ZonyCart.refresh();
  }
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (st.lang === b.dataset.lang) return;
      st.lang = b.dataset.lang; try { localStorage.setItem("zony-lang", st.lang); } catch (e) {}
      applyLang(true);
    });
  });

  /* ---------- open / closed in Sri Lanka time ---------- */
  function status() {
    var now = new Date(), sl = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 5.5 * 3600000);
    var h = sl.getHours() + sl.getMinutes() / 60, open = h >= S.openHour && h < S.closeHour;
    $$("[data-status]").forEach(function (el) { el.textContent = t(open ? "status.open" : "status.closed"); el.classList.toggle("closed", !open); });
  }

  /* ---------- wholesale form ---------- */
  $("#bulkForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, ok = true;
    ["business", "name", "phone", "needs"].forEach(function (n) { var el = f.elements[n], bad = !el.value.trim(); el.classList.toggle("bad", bad); if (bad) ok = false; });
    $("#formError").hidden = ok;
    if (!ok) { $(".bad", f).focus(); return; }
    var g = function (n) { return f.elements[n].value.trim(); };
    window.open(wa("Hi Zony Spices! WHOLESALE ENQUIRY\n\nBusiness: " + g("business") + "\nContact: " + g("name") + "\nPhone: " + g("phone") +
      (g("city") ? "\nCity: " + g("city") : "") + "\n\nProducts & quantities:\n" + g("needs") + "\n\n(Sent from the Zony Spices website)"), "_blank", "noopener");
  });
  $("#bulkForm").addEventListener("input", function (e) { if (e.target.value.trim()) e.target.classList.remove("bad"); });

  /* ---------- misc ---------- */
  $$("[data-wa]").forEach(function (a) { a.href = wa(a.dataset.wa || "Hi Zony Spices!"); a.target = "_blank"; a.rel = "noopener"; });
  var hdr = $("#hdr"); function sc() { hdr.classList.toggle("solid", window.scrollY > 40); } window.addEventListener("scroll", sc, { passive: true }); sc();
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(function (el) { io.observe(el); });
  } else $$(".rv").forEach(function (el) { el.classList.add("in"); });
  if (!S.pricesArePlaceholders) $$("[data-price-note]").forEach(function (el) { el.hidden = true; });
  if (!S.reviewsAreSamples) document.body.classList.add("reviews-real");
  $("#year").textContent = new Date().getFullYear();

  applyLang(false);
  setInterval(status, 60000);
})();

/* light / dark toggle */
(function(){
  var root=document.documentElement;
  document.querySelectorAll("[data-theme-toggle]").forEach(function(b){
    b.addEventListener("click",function(){
      var light=root.dataset.theme!=="light";
      if(light) root.dataset.theme="light"; else delete root.dataset.theme;
      try{localStorage.setItem("zony-theme",light?"light":"dark")}catch(e){}
    });
  });
})();
