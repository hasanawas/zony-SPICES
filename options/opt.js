/* Shared helpers for the design option previews */
(function () {
  var S = window.ZONY_SETTINGS, P = window.ZONY_PRODUCTS, C = window.ZONY_CATEGORIES;
  function lkr(n) { return "LKR " + Number(n).toLocaleString("en-LK"); }
  function wa(text) { return "https://wa.me/" + S.whatsapp + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function order(p, v) { return wa("Hi Zony Spices! I'd like to order:\n• " + p.name.en + " (" + v.size + ")\n• Price: " + lkr(v.price) + "\n\n(Sent from the website)"); }
  function cat(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i].name.en; return ""; }
  function img(p) { return "../" + p.image; }
  function poster(p) { return "../" + p.poster; }
  window.Z = {
    P: P, C: C, S: S, lkr: lkr, wa: wa, order: order, cat: cat, img: img, poster: poster,
    render: function (sel, tpl, list) {
      var el = document.querySelector(sel); if (!el) return;
      el.innerHTML = (list || P).map(tpl).join("");
    },
    filterChips: function (chipSel, gridSel, tpl) {
      var chips = document.querySelector(chipSel); if (!chips) return;
      chips.innerHTML = '<button data-c="all" class="on">All</button>' + C.map(function (c) { return '<button data-c="' + c.id + '">' + c.name.en + "</button>"; }).join("");
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        [].forEach.call(chips.children, function (x) { x.classList.toggle("on", x === b); });
        Z.render(gridSel, tpl, b.dataset.c === "all" ? P : P.filter(function (p) { return p.category === b.dataset.c; }));
      });
    }
  };
  document.addEventListener("DOMContentLoaded", function () {
    [].forEach.call(document.querySelectorAll("[data-wa]"), function (a) { a.href = wa("Hi Zony Spices!"); a.target = "_blank"; a.rel = "noopener"; });
  });
})();
