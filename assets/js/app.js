/* ZONY SPICES — site behaviour (no edits needed here for products/prices) */
(function () {
  "use strict";

  var S = window.ZONY_SETTINGS, P = window.ZONY_PRODUCTS, C = window.ZONY_CATEGORIES, I18N = window.ZONY_I18N;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var state = {
    lang: "en",
    cat: "all",
    q: "",
    picks: {},          // product id -> selected variant index
    modal: null         // { product, vi, qty }
  };
  try { var saved = localStorage.getItem("zony-lang"); if (saved && I18N[saved]) state.lang = saved; } catch (e) {}

  /* ---------- helpers ---------- */
  function t(key) { var d = I18N[state.lang] || I18N.en; return (d[key] != null ? d[key] : I18N.en[key]) || ""; }
  function loc(obj) { return (obj && (obj[state.lang] || obj.en)) || ""; }
  function lkr(n) { return "LKR " + Number(n).toLocaleString("en-LK"); }
  function waLink(text) { return "https://wa.me/" + S.whatsapp + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function catName(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return loc(C[i].name); return ""; }

  function orderMessage(p, v, qty) {
    return "Hi Zony Spices! I'd like to order:\n\n" +
      "• " + p.name.en + " (" + v.size + ")\n" +
      "• Quantity: " + qty + "\n" +
      "• Price: " + lkr(v.price * qty) + (qty > 1 ? " (" + lkr(v.price) + " each)" : "") + "\n\n" +
      "Name:\nDelivery address:\n\n(Sent from the Zony Spices website)";
  }

  /* ---------- language ---------- */
  function applyLang(animate) {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (v) el.textContent = v; });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    var sw = $(".lang"); sw.setAttribute("data-active", state.lang);
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset.lang === state.lang)); });
    if (animate) { var h = $(".hero__title"); h.classList.remove("swap"); void h.offsetWidth; h.classList.add("swap"); }
    renderChips(); renderGrid(); renderMarquee(); updateStatus();
    if (state.modal) renderModal();
  }
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (state.lang === b.dataset.lang) return;
      state.lang = b.dataset.lang;
      try { localStorage.setItem("zony-lang", state.lang); } catch (e) {}
      applyLang(true);
    });
  });

  /* ---------- shop ---------- */
  function countIn(cat) { return cat === "all" ? P.length : P.filter(function (p) { return p.category === cat; }).length; }
  function renderChips() {
    var list = [{ id: "all", label: t("shop.all") }].concat(C.map(function (c) { return { id: c.id, label: loc(c.name) }; }));
    $("#chips").innerHTML = list.map(function (c) {
      return '<button class="chip" role="tab" data-cat="' + c.id + '" aria-selected="' + (state.cat === c.id) + '">' + esc(c.label) + " <small>" + countIn(c.id) + "</small></button>";
    }).join("");
  }
  $("#chips").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    state.cat = b.dataset.cat; renderChips(); renderGrid();
  });
  $("#search").addEventListener("input", function (e) { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });

  function matches(p) {
    if (state.cat !== "all" && p.category !== state.cat) return false;
    if (!state.q) return true;
    var hay = [p.name.en, p.name.si, p.name.ta, p.desc.en, p.desc.si, p.desc.ta, catName(p.category)]
      .concat(p.variants.map(function (v) { return v.size; })).join(" ").toLowerCase();
    return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }

  function cardHTML(p, i) {
    var vi = state.picks[p.id] || 0, v = p.variants[vi];
    var sizes = p.variants.length > 1 ? '<div class="sizes">' + p.variants.map(function (x, k) {
      return '<button type="button" class="size" data-v="' + k + '" aria-pressed="' + (k === vi) + '">' + esc(x.size) + "</button>";
    }).join("") + "</div>" : '<div class="sizes"><span class="size" aria-pressed="true">' + esc(v.size) + "</span></div>";
    return '<article class="pcard" data-id="' + p.id + '" style="animation-delay:' + Math.min(i * 40, 400) + 'ms">' +
      '<button class="pcard__media" type="button" data-open aria-label="' + esc(t("shop.details") + ": " + loc(p.name)) + '">' +
        '<img src="' + p.image + '" alt="' + esc(p.name.en) + '" loading="lazy" width="800" height="600">' +
        (p.badge ? '<span class="pcard__badge">' + esc(t("badge." + p.badge) || p.badge) + "</span>" : "") +
      "</button>" +
      '<div class="pcard__body">' +
        '<p class="pcard__cat">' + esc(catName(p.category)) + "</p>" +
        '<h3 class="pcard__name">' + esc(loc(p.name)) + "</h3>" +
        '<p class="pcard__desc">' + esc(loc(p.desc)) + "</p>" +
        sizes +
        '<div class="pcard__foot">' +
          '<p class="price">' + lkr(v.price) + "</p>" +
          '<a class="btn btn--green" target="_blank" rel="noopener" data-order href="' + waLink(orderMessage(p, v, 1)) + '">' +
            '<svg class="ic"><use href="#i-wa"/></svg><span>' + esc(t("cta.order")) + "</span></a>" +
        "</div>" +
      "</div></article>";
  }

  function renderGrid() {
    var list = P.filter(matches);
    $("#grid").innerHTML = list.map(cardHTML).join("");
    $("#empty").hidden = list.length > 0;
  }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; }

  $("#grid").addEventListener("click", function (e) {
    var card = e.target.closest(".pcard"); if (!card) return;
    var p = byId(card.dataset.id);
    var sz = e.target.closest("button.size");
    if (sz) {
      var vi = +sz.dataset.v; state.picks[p.id] = vi;
      $$(".size", card).forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.v === vi)); });
      $(".price", card).textContent = lkr(p.variants[vi].price);
      $("[data-order]", card).href = waLink(orderMessage(p, p.variants[vi], 1));
      return;
    }
    if (e.target.closest("[data-open]")) openModal(p);
  });

  /* ---------- product dialog ---------- */
  var dlg = $("#modal");
  function openModal(p) {
    state.modal = { product: p, vi: state.picks[p.id] || 0, qty: 1 };
    renderModal();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  function renderModal() {
    var m = state.modal, p = m.product, v = p.variants[m.vi];
    $("#mImg").src = p.poster || p.image; $("#mImg").alt = p.name.en;
    $("#mCat").textContent = catName(p.category);
    $("#mTitle").textContent = loc(p.name);
    $("#mDesc").textContent = loc(p.desc);
    $("#mSizes").innerHTML = p.variants.map(function (x, k) {
      return '<button type="button" class="size" data-v="' + k + '" aria-pressed="' + (k === m.vi) + '">' + esc(x.size) + " · " + lkr(x.price) + "</button>";
    }).join("");
    $("#mQty").textContent = m.qty;
    $("#mTotal").textContent = lkr(v.price * m.qty);
    $("#mOrder").href = waLink(orderMessage(p, v, m.qty));
  }
  $("#mSizes").addEventListener("click", function (e) {
    var b = e.target.closest(".size"); if (!b) return;
    state.modal.vi = +b.dataset.v; state.picks[state.modal.product.id] = state.modal.vi; renderModal(); renderGrid();
  });
  $("#mMinus").addEventListener("click", function () { if (state.modal.qty > 1) { state.modal.qty--; renderModal(); } });
  $("#mPlus").addEventListener("click", function () { if (state.modal.qty < 99) { state.modal.qty++; renderModal(); } });
  function closeModal() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  $("#mClose").addEventListener("click", closeModal);
  dlg.addEventListener("click", function (e) { if (e.target === dlg) closeModal(); });
  dlg.addEventListener("close", function () { state.modal = null; });

  /* ---------- marquee ---------- */
  function renderMarquee() {
    var names = P.map(function (p) { return "<span>" + esc(loc(p.name)) + "</span>"; }).join("");
    $("#marquee").innerHTML = names + names;
  }

  /* ---------- open / closed (Sri Lanka time) ---------- */
  function slHour() {
    var now = new Date(), utc = now.getTime() + now.getTimezoneOffset() * 60000;
    var sl = new Date(utc + 5.5 * 3600000); return sl.getHours() + sl.getMinutes() / 60;
  }
  function updateStatus() {
    var h = slHour(), open = h >= S.openHour && h < S.closeHour;
    var el = $("#openStatus"); el.textContent = t(open ? "status.open" : "status.closed");
    el.classList.toggle("is-closed", !open);
    $("#statusDot").classList.toggle("is-closed", !open);
  }

  /* ---------- wholesale form -> WhatsApp ---------- */
  $("#bulkForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, ok = true;
    ["business", "name", "phone", "needs"].forEach(function (n) {
      var el = f.elements[n], bad = !el.value.trim(); el.classList.toggle("is-invalid", bad); if (bad) ok = false;
    });
    $("#formError").hidden = ok;
    if (!ok) { f.querySelector(".is-invalid").focus(); return; }
    var g = function (n) { return f.elements[n].value.trim(); };
    var msg = "Hi Zony Spices! WHOLESALE ENQUIRY\n\n" +
      "Business: " + g("business") + "\n" +
      "Type: " + g("type") + "\n" +
      "Contact: " + g("name") + "\n" +
      "Phone: " + g("phone") + "\n" +
      (g("city") ? "City: " + g("city") + "\n" : "") +
      "Frequency: " + g("freq") + "\n\n" +
      "Products & quantities:\n" + g("needs") + "\n\n(Sent from the Zony Spices website)";
    window.open(waLink(msg), "_blank", "noopener");
  });
  $("#bulkForm").addEventListener("input", function (e) { if (e.target.value.trim()) e.target.classList.remove("is-invalid"); });

  /* ---------- generic WhatsApp links ---------- */
  $$("[data-wa]").forEach(function (a) {
    a.href = waLink("Hi Zony Spices! I'd like to know more about your products.");
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- mobile nav ---------- */
  var burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open);
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) { burger.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); } });

  /* ---------- active nav link on scroll ---------- */
  if ("IntersectionObserver" in window) {
    var links = $$(".nav a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["shop", "wholesale", "story", "reviews", "visit"].forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------- settings toggles ---------- */
  if (!S.pricesArePlaceholders) $$("#priceNote, [data-price-note]").forEach(function (el) { el.hidden = true; });
  if (!S.reviewsAreSamples) document.body.classList.add("reviews-real");
  $("#year").textContent = new Date().getFullYear();

  applyLang(false);
  setInterval(updateStatus, 60000);
})();
