/* Shared behaviour: brand injection, saved matches, toasts, home rails. */
(function () {
  "use strict";

  var BRAND = window.BRAND;

  /* The brand name and the links configured in brand.js are injected here. */
  document.querySelectorAll("[data-brand]").forEach(function (el) {
    el.textContent = BRAND.name;
  });

  /* An address inside the site opens in this window, an http(s) address in a new one, an empty one hides the link. */
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var href = BRAND.links[el.getAttribute("data-link")];
    el.hidden = !href;
    if (!href) return;
    el.setAttribute("href", href);
    if (/^https?:/i.test(href)) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.removeAttribute("target");
      el.removeAttribute("rel");
    }
  });

  /* Only reachable once the group has filled in the Facebook address, because the link is hidden until then. */
  document.querySelectorAll('[data-link="facebook"]').forEach(function (el) {
    el.addEventListener("click", function () { window.track("facebook"); });
  });

  document.title = BRAND.name + " | " + document.title;
  var ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", document.title);
  var ogSite = document.querySelector('meta[property="og:site_name"]');
  if (ogSite) ogSite.setAttribute("content", BRAND.name);
  document.querySelectorAll(".wordmark").forEach(function (el) {
    el.setAttribute("aria-label", BRAND.name + ", home");
  });
  var ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute("content", new URL(ogImage.getAttribute("content"), location.href).href);

  /* The footer note is one sentence in each page; the rest is added here so it is written once. */
  var footerNote = document.querySelector(".footer-note p");
  if (footerNote) {
    var noteText = footerNote.textContent.trim();
    if (BRAND.contentNote) noteText += " " + BRAND.contentNote;
    if (BRAND.analytics && BRAND.analytics.goatcounter) noteText += " Visits are counted anonymously.";
    footerNote.textContent = noteText;
  }

  /* ---------- Saved matches (localStorage, this device only) ---------- */

  function known(id) { return !!window.itemById(id); }

  var store = {
    get: function () {
      try {
        var raw = localStorage.getItem(BRAND.keys.matches);
        var list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list.filter(known) : [];
      } catch (e) {
        return [];
      }
    },
    set: function (ids) {
      try { localStorage.setItem(BRAND.keys.matches, JSON.stringify(ids)); } catch (e) { /* storage unavailable */ }
      renderCounts();
    },
    has: function (id) { return this.get().indexOf(id) !== -1; },
    add: function (id) {
      if (!known(id) || this.has(id)) return;
      var ids = this.get();
      ids.push(id);
      this.set(ids);
    },
    remove: function (id) {
      this.set(this.get().filter(function (x) { return x !== id; }));
    },
    toggle: function (id) {
      if (this.has(id)) { this.remove(id); return false; }
      this.add(id);
      return true;
    }
  };

  function renderCounts() {
    var n = store.get().length;
    document.querySelectorAll("[data-match-count]").forEach(function (el) {
      el.textContent = String(n);
      el.setAttribute("aria-label", n + (n === 1 ? " saved piece" : " saved pieces"));
    });
  }
  renderCounts();
  window.addEventListener("storage", function (event) {
    if (event.key === BRAND.keys.matches) renderCounts();
  });
  window.MatchStore = store;

  /* ---------- Helpers shared by the pages ---------- */

  window.esc = function (value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  window.formatPrice = function (amount) { return BRAND.currency + amount; };

  /* The three-line tag summary: size, condition and price. Shared by the poster answer and the exit screen. */
  window.tagSummary = function (piece) {
    return "<dt>Size</dt><dd>" + window.esc(piece.size) + "</dd>" +
      "<dt>Condition</dt><dd>" + window.esc(piece.condition) + "</dd>" +
      "<dt>Price</dt><dd>" + window.formatPrice(piece.price) + "</dd>";
  };

  /* The exit screen lives on My Matches: one address per kind, plus the piece when a single one is being bought. */
  window.exitHref = function (kind, item) {
    return "matches.html?to=" + kind + (kind === "piece" && item ? "&item=" + encodeURIComponent(item.id) : "");
  };

  /* Every purchase button points at the exit screen for its own piece, in this window. */
  window.bindShopLink = function (el, item) {
    el.setAttribute("href", window.exitHref("piece", item));
    el.removeAttribute("target");
    el.removeAttribute("rel");
  };

  /* The save / saved toggle used on Reveal and Stories. */
  window.bindSaveButton = function (button, item) {
    function sync() {
      var saved = store.has(item.id);
      button.setAttribute("aria-pressed", saved ? "true" : "false");
      button.textContent = saved ? "Saved to My Matches" : "Save to My Matches";
    }
    button.addEventListener("click", function () {
      var saved = store.toggle(item.id);
      sync();
      window.track((saved ? "save-" : "unsave-") + item.id);
      window.toast(saved ? "Saved to My Matches" : "Removed from My Matches");
    });
    window.addEventListener("storage", function (event) {
      if (event.key === BRAND.keys.matches) sync();
    });
    sync();
  };

  window.rememberItem = function (id) {
    try { localStorage.setItem(BRAND.keys.lastViewed, id); } catch (e) { /* storage unavailable */ }
  };

  /* Which piece a page should show: URL first, then the last one looked at, then the first on the rail. */
  window.resolveItem = function () {
    var item = window.itemById(new URLSearchParams(location.search).get("item"));
    if (!item) {
      try { item = window.itemById(localStorage.getItem(BRAND.keys.lastViewed)); } catch (e) { /* storage unavailable */ }
    }
    return item || window.ITEMS[0];
  };

  var toastEl = null;
  var toastTimer = null;
  window.toast = function (message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2600);
  };

  /* ---------- Home: pieces on the rail, story teaser ---------- */

  var featured = document.getElementById("featured");
  if (featured) {
    featured.innerHTML = ["slip-dress", "cardigan", "pleated-skirt", "denim-jacket"].map(function (id) {
      var it = window.itemById(id);
      return '<a class="piece" href="reveal.html?item=' + it.id + '">' +
        '<div class="piece-photo"><img src="' + it.image + '" alt="' + window.esc(it.alt) + '" loading="lazy"></div>' +
        '<span class="piece-name">' + window.esc(it.name) + "</span></a>";
    }).join("");
  }

  var teaser = document.getElementById("teaser");
  if (teaser) {
    var coat = window.itemById("trench");
    teaser.innerHTML =
      '<blockquote class="teaser-quote">“' + window.esc(coat.story.quote) + '”</blockquote>' +
      '<p class="teaser-by">' + window.esc(coat.story.owner) + ", on the " + window.esc(coat.name.toLowerCase()) + "</p>" +
      '<a class="text-link" href="stories.html?item=' + coat.id + '">Read Farah\'s story</a>';
  }
})();
