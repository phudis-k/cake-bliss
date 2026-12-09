(function () {
  "use strict";

  var SHOP = window.SHOP;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function baht(n) { return "฿" + n.toLocaleString("en-US"); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function lineChatUrl() { return "https://line.me/R/ti/p/" + encodeURIComponent(SHOP.lineId); }
  function lineMessageUrl(text) {
    return "https://line.me/R/oaMessage/" + encodeURIComponent(SHOP.lineId) + "/?" + encodeURIComponent(text);
  }

  /* ---------- Contact details & LINE links ---------- */
  $$(".js-line").forEach(function (a) {
    a.href = lineChatUrl();
    a.target = "_blank";
    a.rel = "noopener";
  });
  $$(".js-line-id").forEach(function (el) { el.textContent = SHOP.lineId; });
  $$(".js-address").forEach(function (el) { el.textContent = SHOP.address; });
  $$(".js-hours").forEach(function (el) { el.textContent = SHOP.hours; });
  $$(".js-phone").forEach(function (el) {
    el.textContent = SHOP.phone;
    el.href = "tel:" + SHOP.phone.replace(/[^\d+]/g, "");
  });
  $$(".js-ig").forEach(function (el) {
    el.textContent = "@" + SHOP.instagram;
    el.href = "https://instagram.com/" + SHOP.instagram;
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Best sellers grid ---------- */
  var grid = $("#cake-grid");
  grid.innerHTML = SHOP.cakes.map(function (c, i) {
    return (
      '<li class="reveal" style="--d:' + (i % 3) * 70 + 'ms">' +
        '<button type="button" class="cake-card" data-cake="' + esc(c.id) + '" aria-haspopup="dialog">' +
          '<span class="cake-card-media">' +
            '<img src="' + c.image + '-sm.webp" srcset="' + c.image + '-sm.webp 400w, ' + c.image + '.webp 800w" sizes="(max-width: 479px) 92vw, (max-width: 959px) 46vw, 380px" alt="' + esc(c.alt) + '" width="400" height="500" loading="lazy">' +
            '<span class="badge">' + esc(c.badge) + '</span>' +
          '</span>' +
          '<span class="cake-card-body">' +
            '<h3>' + esc(c.name) + '</h3>' +
            '<p class="cake-card-tagline">' + esc(c.tagline) + '</p>' +
            '<span class="cake-card-foot">' +
              '<span class="cake-card-price">from <strong>' + baht(c.prices[0]) + '</strong></span>' +
              '<span class="cake-card-cta">Choose size <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></span>' +
            '</span>' +
          '</span>' +
        '</button>' +
      '</li>'
    );
  }).join("");

  /* ---------- Reviews ---------- */
  var star = '<svg class="icon"><use href="#i-star"/></svg>';
  $("#review-grid").innerHTML = SHOP.reviews.map(function (r, i) {
    return (
      '<li class="reveal" style="--d:' + (i % 3) * 70 + 'ms">' +
        '<figure class="review" style="margin:0;height:100%">' +
          '<span class="stars" role="img" aria-label="5 out of 5 stars">' + star + star + star + star + star + '</span>' +
          '<blockquote><p>' + esc(r.text) + '</p></blockquote>' +
          '<figcaption>' +
            '<span class="avatar" aria-hidden="true">' + esc(r.name.charAt(0)) + '</span>' +
            '<span><span class="review-name">' + esc(r.name) + '</span><span class="review-cake">Ordered ' + esc(r.cake) + '</span></span>' +
          '</figcaption>' +
        '</figure>' +
      '</li>'
    );
  }).join("");

  /* ---------- FAQ (native <details>, with smooth height animation) ---------- */
  var faqList = $("#faq-list");
  faqList.innerHTML = SHOP.faq.map(function (f, i) {
    return (
      '<details class="faq-item reveal" style="--d:' + Math.min(i, 4) * 50 + 'ms">' +
        '<summary>' + esc(f.q) + '<span class="faq-chevron" aria-hidden="true"><svg class="icon"><use href="#i-chevron"/></svg></span></summary>' +
        '<div class="faq-answer"><p>' + esc(f.a) + '</p></div>' +
      '</details>'
    );
  }).join("");

  $$(".faq-item", faqList).forEach(function (d) {
    var summary = $("summary", d);
    var body = $(".faq-answer", d);
    var anim = null;
    summary.addEventListener("click", function (e) {
      if (reduceMotion || !body.animate) return; // native toggle
      e.preventDefault();
      if (anim) anim.cancel();
      if (!d.open) {
        d.open = true;
        var h = body.offsetHeight;
        anim = body.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 280, easing: "cubic-bezier(.22,1,.36,1)" });
        anim.onfinish = function () { anim = null; };
      } else {
        var h2 = body.offsetHeight;
        anim = body.animate([{ height: h2 + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 190, easing: "ease-in" });
        anim.onfinish = function () { d.open = false; anim = null; };
      }
    });
  });

  /* ---------- Header: scrolled state, mobile menu, active link ---------- */
  var header = $(".site-header");
  var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var toggle = $(".nav-toggle");
  var links = $("#nav-links");
  function setMenu(open) {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    $("use", toggle).setAttribute("href", open ? "#i-close" : "#i-menu");
  }
  toggle.addEventListener("click", function () { setMenu(!links.classList.contains("is-open")); });
  $$("a", links).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  if ("IntersectionObserver" in window) {
    var navMap = {};
    $$('.nav-links a[href^="#"]').forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = navMap[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          Object.keys(navMap).forEach(function (k) { navMap[k].classList.remove("is-active"); navMap[k].removeAttribute("aria-current"); });
          a.classList.add("is-active");
          a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(navMap).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

    /* Scroll reveal */
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); revealer.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach(function (el) { revealer.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Cake detail dialog ---------- */
  var dialog = $("#cake-dialog");
  var state = { cake: null, size: 0, qty: 1 };
  var MAX_QTY = 10;

  function cakeById(id) {
    for (var i = 0; i < SHOP.cakes.length; i++) if (SHOP.cakes[i].id === id) return SHOP.cakes[i];
    return null;
  }

  function renderPrice() {
    var c = state.cake;
    var size = SHOP.sizes[state.size];
    var total = c.prices[state.size] * state.qty;
    $("#cd-price").textContent = baht(total);
    $("#qty-val").textContent = state.qty;
    $("#qty-minus").disabled = state.qty <= 1;
    $("#qty-plus").disabled = state.qty >= MAX_QTY;
    $$("#cd-size-table tr").forEach(function (tr, i) { tr.classList.toggle("is-selected", i === state.size); });

    var msg =
      "Hi Cake Bliss! I'd like to order:\n" +
      "• " + c.name + " — " + size.label + " × " + state.qty + "\n" +
      "Total: " + baht(total) + "\n\n" +
      "Date & time needed: \n" +
      "Pick-up or delivery (address): \n" +
      "Message on cake (optional): ";
    $("#cd-order").href = lineMessageUrl(msg);
  }

  function selectTab(tab, focus) {
    $$('#cd-tabs [role="tab"]').forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }

  function fillDialog(c) {
    state.cake = c; state.size = 0; state.qty = 1;
    var img = $("#cd-img");
    img.src = c.image + ".webp";
    img.alt = c.alt;
    $("#cd-badge").textContent = c.badge;
    $("#cd-name").textContent = c.name;
    $("#cd-tagline").textContent = c.tagline;
    $("#cd-desc").textContent = c.description;
    $("#cd-details").innerHTML = c.details.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("");
    $("#cd-storage").innerHTML = c.storage.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("");

    $("#cd-sizes").innerHTML = SHOP.sizes.map(function (s, i) {
      var id = "size-" + s.id;
      return (
        '<div class="size-option">' +
          '<input type="radio" name="cake-size" id="' + id + '" value="' + i + '"' + (i === 0 ? " checked" : "") + '>' +
          '<label for="' + id + '">' +
            '<span class="size-label">' + esc(s.label) + '</span>' +
            '<span class="size-serves">' + esc(s.detail.split("·")[1] ? s.detail.split("·")[1].trim() : s.detail) + '</span>' +
            '<span class="size-price">' + baht(c.prices[i]) + '</span>' +
          '</label>' +
        '</div>'
      );
    }).join("");

    $("#cd-size-table").innerHTML = SHOP.sizes.map(function (s, i) {
      return "<tr><td><strong>" + esc(s.label) + "</strong> <span class=\"size-serves\">" + esc(s.detail.split("·")[0].trim()) + "</span></td><td>" +
        esc((s.detail.split("·")[1] || "").replace("serves", "").trim()) + "</td><td>" + baht(c.prices[i]) + "</td></tr>";
    }).join("");

    selectTab($("#tab-details"), false);
    $(".cd-body", dialog).scrollTop = 0;
    $(".cd-grid", dialog).scrollTop = 0;
    renderPrice();
  }

  var lastTrigger = null;
  function openCake(id, trigger) {
    var c = cakeById(id);
    if (!c) return;
    lastTrigger = trigger || null;
    fillDialog(c);
    document.documentElement.classList.add("has-dialog");
    if (!dialog.open) dialog.showModal();
    $("#cd-name").setAttribute("tabindex", "-1");
    $(".cd-close", dialog).focus();
    if (history.replaceState) history.replaceState(null, "", "#cake-" + id);
  }

  function finishClose() {
    dialog.classList.remove("is-closing");
    dialog.close();
  }
  function closeCake() {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    if (reduceMotion) { finishClose(); return; }
    dialog.classList.add("is-closing");
    setTimeout(finishClose, 180);
  }

  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("has-dialog");
    if (history.replaceState && /^#cake-/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search + "#best-sellers");
    if (lastTrigger) lastTrigger.focus();
  });
  dialog.addEventListener("cancel", function (e) { e.preventDefault(); closeCake(); });
  $(".cd-close-form", dialog).addEventListener("submit", function (e) { e.preventDefault(); closeCake(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) closeCake(); }); // backdrop click

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".cake-card");
    if (btn) openCake(btn.getAttribute("data-cake"), btn);
  });

  $("#cd-sizes").addEventListener("change", function (e) {
    if (e.target.name === "cake-size") { state.size = Number(e.target.value); renderPrice(); }
  });
  $("#qty-minus").addEventListener("click", function () { if (state.qty > 1) { state.qty--; renderPrice(); } });
  $("#qty-plus").addEventListener("click", function () { if (state.qty < MAX_QTY) { state.qty++; renderPrice(); } });

  // Tabs: click + arrow keys (WAI-ARIA tabs pattern)
  var tabs = $$('#cd-tabs [role="tab"]');
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t, false); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") n = tabs[0];
      else if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  // Deep link: index.html#cake-matcha opens that cake directly
  var m = location.hash.match(/^#cake-(.+)$/);
  if (m && cakeById(m[1])) {
    openCake(m[1], $('.cake-card[data-cake="' + m[1] + '"]'));
  }
})();
