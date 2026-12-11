/* Shared shop rendering for the cart-based design options (A, B, C) */
(function () {
  "use strict";
  var P = window.ZONY_PRODUCTS, C = window.ZONY_CATEGORIES, S = window.ZONY_SETTINGS;
  var BASE = window.ZONY_BASE || "../";
  var st = { cat: "all", q: "", pick: {} };
  function lkr(n) { return "LKR " + Number(n).toLocaleString("en-LK"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function cat(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i].name.en; return ""; }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; }

  var PLUS = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>';
  var TICK = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

  function card(p) {
    var vi = st.pick[p.id] || 0, v = p.variants[vi];
    return '<article class="pc" data-id="' + p.id + '">' +
      '<div class="pc-im"><img src="' + BASE + p.image + '" alt="' + esc(p.name.en) + '" loading="lazy" width="800" height="600">' +
        (p.badge ? '<span class="pc-bd">' + esc(p.badge) + "</span>" : "") + "</div>" +
      '<div class="pc-bo"><p class="pc-cat">' + esc(cat(p.category)) + '</p><h3 class="pc-nm">' + esc(p.name.en) + "</h3>" +
        '<p class="pc-ds">' + esc(p.desc.en) + "</p>" +
        '<div class="pc-sz" role="group" aria-label="Size">' + p.variants.map(function (x, k) {
          return '<button type="button" data-v="' + k + '" aria-pressed="' + (k === vi) + '">' + esc(x.size) + "</button>";
        }).join("") + "</div>" +
        '<div class="pc-ft"><span class="pc-pr">' + lkr(v.price) + '</span><button type="button" class="pc-add" aria-label="Add ' + esc(p.name.en) + ' to cart">' + PLUS + "<span>Add</span></button></div>" +
      "</div></article>";
  }

  function list() {
    return P.filter(function (p) {
      if (st.cat !== "all" && p.category !== st.cat) return false;
      if (!st.q) return true;
      return (p.name.en + " " + p.desc.en + " " + cat(p.category)).toLowerCase().indexOf(st.q) > -1;
    });
  }
  function render() {
    var g = document.getElementById("grid"); if (!g) return;
    var l = list(); g.innerHTML = l.map(card).join("");
    var e = document.getElementById("empty"); if (e) e.hidden = l.length > 0;
  }
  function chips() {
    var el = document.getElementById("chips"); if (!el) return;
    var items = [{ id: "all", n: "All", c: P.length }].concat(C.map(function (c) { return { id: c.id, n: c.name.en, c: P.filter(function (p) { return p.category === c.id; }).length }; }));
    el.innerHTML = items.map(function (c) { return '<button type="button" data-c="' + c.id + '" aria-pressed="' + (st.cat === c.id) + '">' + esc(c.n) + " <small>" + c.c + "</small></button>"; }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    chips(); render();
    var ch = document.getElementById("chips");
    if (ch) ch.addEventListener("click", function (e) {
      var b = e.target.closest("[data-c]"); if (!b) return; st.cat = b.dataset.c; chips(); render();
    });
    [].forEach.call(document.querySelectorAll("[data-search]"), function (inp) {
      inp.addEventListener("input", function () { st.q = inp.value.trim().toLowerCase(); render(); });
    });
    [].forEach.call(document.querySelectorAll("[data-cat-link]"), function (a) {
      a.addEventListener("click", function () { st.cat = a.dataset.catLink; chips(); render(); });
    });
    document.getElementById("grid").addEventListener("click", function (e) {
      var c = e.target.closest(".pc"); if (!c) return; var p = byId(c.dataset.id);
      var sz = e.target.closest(".pc-sz button");
      if (sz) {
        var vi = +sz.dataset.v; st.pick[p.id] = vi;
        [].forEach.call(c.querySelectorAll(".pc-sz button"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.v === vi)); });
        c.querySelector(".pc-pr").textContent = lkr(p.variants[vi].price); return;
      }
      var add = e.target.closest(".pc-add");
      if (add) {
        window.ZonyCart.add(p.id, st.pick[p.id] || 0, 1);
        add.classList.add("done"); add.innerHTML = TICK + "<span>Added</span>";
        setTimeout(function () { add.classList.remove("done"); add.innerHTML = PLUS + "<span>Add</span>"; }, 1400);
      }
    });
    [].forEach.call(document.querySelectorAll("[data-wa]"), function (a) {
      a.href = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(a.dataset.wa || "Hi Zony Spices!"); a.target = "_blank"; a.rel = "noopener";
    });
  });
})();
