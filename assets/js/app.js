/* Shared behaviour: brand injection, saved matches, toasts, home rails. */
(function () {
  "use strict";

  var BRAND = window.BRAND;

  /* The brand name and the links configured in brand.js are injected here. */
  document.querySelectorAll("[data-brand]").forEach(function (el) {
    el.textContent = BRAND.name;
  });

  /* links.instagram can be the full address, the address without https://, or @name. The account name is read
     from it and the full address is written back, so the links below always get a complete one. Anything else
     counts as empty, and an empty one hides them. */
  var account = /^\s*(?:(?:https?:\/\/)?(?:www\.)?instagram\.com\/|@)([\w.]+)\/?(?:[?#].*)?\s*$/i.exec(BRAND.links.instagram);
  BRAND.links.instagram = account ? "https://www.instagram.com/" + account[1] + "/" : "";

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

  /* Instagram: the handle sits next to the footer link, the footer's Follow us column goes away with the link,
     and a click is counted. */
  document.querySelectorAll('[data-handle="instagram"]').forEach(function (el) { el.textContent = account ? "@" + account[1] : ""; });
  document.querySelectorAll("[data-social]").forEach(function (el) { el.hidden = !account; });
  document.querySelectorAll('[data-link="instagram"]').forEach(function (el) {
    el.addEventListener("click", function () { window.track("instagram"); });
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

  /* Which part of a piece's main photo to keep when a phone screen is too short for all of it: `focus` in
     data/items.js, from 0 (the top) to 100 (the bottom). site.css reads it as --focus. */
  window.photoFocus = function (item) { return (typeof item.focus === "number" ? item.focus : 50) + "%"; };

  /* ---------- Name and price: the label under every photo of a piece for sale ---------- */

  /* Size and condition, the way the Swipe card writes them. */
  window.metaText = function (piece) { return piece.size + " · " + piece.condition; };

  /* DESIGN.md 「品名和价格」: the piece's name, then its price on the next line in the same size, weight and
   * ink, then, where the visitor decides (the Swipe card, My Matches, the exit screen, the poster answer),
   * size and condition in grey DM Mono. Every place builds its label here, so they all read the same.
   *
   * options:
   *   nameTag    element for the name: "span" (default), "a" (the name is the link), "h2" or "p"
   *   href       the name's link, with nameTag "a"
   *   nameClass  an extra class for the name element
   *   meta       true adds size and condition
   *   inLink     true when the whole label sits inside a link, so it is built from spans only
   */
  window.pieceLabel = function (piece, options) {
    var o = options || {};
    var nameTag = o.nameTag || "span";
    var line = o.inLink ? "span" : "p";
    var nameAttrs = ' class="label-name' + (o.nameClass ? " " + o.nameClass : "") + '"' +
      (nameTag === "a" ? ' href="' + window.esc(o.href) + '"' : "");
    return "<" + nameTag + nameAttrs + ">" + window.esc(piece.name) + "</" + nameTag + ">" +
      "<" + line + ' class="label-price">' + window.formatPrice(piece.price) + "</" + line + ">" +
      (o.meta ? "<" + line + ' class="label-meta">' + window.esc(window.metaText(piece)) + "</" + line + ">" : "");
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

  /* ---------- Piece detail: one renderer, used by Swipe and Stories ---------- */

  /* The blocks of a piece's detail, in this order. To change the order, change this array only:
     Swipe and Stories both read it, so they never drift apart. */
  var DETAIL_ORDER = ["head", "condition", "fit", "story", "photos", "actions"];
  window.DETAIL_ORDER = DETAIL_ORDER;

  /* Draws one piece's detail into `container`.
   *
   * options:
   *   titleLevel   "h2" (Swipe, where the page has its own headline) or "h1" (Stories) for the piece's name
   *   primaryShop  true for a red "Shop this piece" (Stories), false for a secondary one
   *                (Swipe, where the heart is already the one red thing on the screen)
   *   showSave     true adds "Save to My Matches" (Stories); Swipe leaves it out because the heart already saves
   *
   * The options are kept on the container, so calling this again without options redraws with the same settings.
   */
  window.renderPieceDetail = function (container, item, options) {
    var settings = options || container.pieceDetailOptions || {};
    container.pieceDetailOptions = settings;

    var nameTag = settings.titleLevel === "h1" ? "h1" : "h2";
    var photoCount = 0;

    var blocks = {
      /* Name and price, the price right under the name and set like a heading (DESIGN.md 「品名和价格」). */
      head: function () {
        return '<header class="detail-head">' +
          "<" + nameTag + ' class="detail-name">' + window.esc(item.name) + "</" + nameTag + ">" +
          '<p class="detail-price">' + window.formatPrice(item.price) + "</p></header>";
      },

      /* Condition first: the grade, then what the grade means on this piece. */
      condition: function () {
        return '<section class="detail-block">' +
          '<h3 class="detail-title">Condition</h3>' +
          '<p class="detail-grade">' + window.esc(item.condition) + "</p>" +
          '<p class="detail-text">' + window.esc(item.conditionNote) + "</p></section>";
      },

      /* Size, the measurements taken flat, then the fabric and the cut. */
      fit: function () {
        var rows = item.measurements.map(function (m) {
          return "<dt>" + window.esc(m.label) + "</dt><dd>" + window.esc(m.value) + "</dd>";
        }).join("");
        return '<section class="detail-block">' +
          '<h3 class="detail-title">Size and fit</h3>' +
          '<p class="detail-size">' + window.esc(item.size) + "</p>" +
          '<dl class="tag-summary">' + rows + "</dl>" +
          '<p class="detail-small">Measured flat.</p>' +
          '<p class="detail-text">' + window.esc(item.fabric) + ". " + window.esc(item.fit) + "</p></section>";
      },

      /* The story: who wore it first, what they said, what happened, and the timeline. */
      story: function () {
        var body = item.story.body.map(function (para) { return "<p>" + window.esc(para) + "</p>"; }).join("");
        var steps = item.story.timeline.map(function (step) {
          return '<li class="tl-item"><span class="tl-when">' + window.esc(step.when) + "</span>" +
            '<div><h2 class="tl-label">' + window.esc(step.label) + "</h2>" +
            '<p class="tl-text">' + window.esc(step.text) + "</p></div></li>";
        }).join("");
        return '<section class="detail-block">' +
          '<h3 class="detail-title">Its story</h3>' +
          '<p class="story-owner" id="story-owner">Worn first by ' + window.esc(item.story.owner) + ", " + window.esc(item.story.role) + ".</p>" +
          '<blockquote class="story-quote" id="story-quote">“' + window.esc(item.story.quote) + "”</blockquote>" +
          '<div class="detail-story-text">' + body + "</div>" +
          '<ol class="timeline" id="timeline" aria-label="The story of this piece, from first purchase to the rail">' + steps + "</ol></section>";
      },

      /* Only photographs that exist: this piece's own detail shots, then the styling photos it has.
         The detail shots lead because the detail starts from the condition, so the close-up of the
         condition belongs at the top of the block. With none, the block is left out altogether,
         heading included. */
      photos: function () {
        var shots = [];
        (item.gallery || []).forEach(function (photo) {
          if (!photo || !photo.src) return;
          shots.push({ src: photo.src, alt: photo.alt || "", caption: photo.caption || "" });
        });
        (item.ways || []).forEach(function (way) {
          if (!way.image) return;
          shots.push({
            src: way.image,
            alt: item.name + ", styled for " + way.label.toLowerCase() + ": " + way.title.toLowerCase(),
            caption: way.label + ": " + way.title
          });
        });
        photoCount = shots.length;
        if (!shots.length) return "";
        return '<section class="detail-block">' +
          '<h3 class="detail-title">More photos</h3>' +
          '<div class="detail-photos">' + shots.map(function (shot) {
            return '<figure class="detail-photo"><img src="' + window.esc(shot.src) + '" alt="' + window.esc(shot.alt) + '" loading="lazy">' +
              (shot.caption ? "<figcaption>" + window.esc(shot.caption) + "</figcaption>" : "") + "</figure>";
          }).join("") + "</div></section>";
      },

      /* Shop this piece goes to this piece's exit screen; See how to wear it opens Outfit Reveal. */
      actions: function () {
        var shop = '<a class="btn ' + (settings.primaryShop ? "btn-primary" : "btn-secondary") + '" id="btn-shop" href="' +
          window.exitHref("piece", item) + '">Shop this piece</a>';
        var save = settings.showSave
          ? '<button class="btn btn-secondary" id="btn-save" type="button" aria-pressed="false">Save to My Matches</button>'
          : "";
        var wear = '<a class="text-link" href="reveal.html?item=' + encodeURIComponent(item.id) + '">See how to wear it</a>';
        return '<div class="detail-actions">' + shop + save + wear + "</div>";
      }
    };

    container.innerHTML = DETAIL_ORDER.map(function (key) {
      return blocks[key] ? blocks[key]() : "";
    }).join("");

    var saveButton = container.querySelector("#btn-save");
    if (saveButton) window.bindSaveButton(saveButton, item);

    return { photos: photoCount };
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

  /* ---------- Home: the pieces in the hero photo, the rail, the story teaser ---------- */

  /* The hero photograph shows two pieces on the rail; their names and prices sit under it. */
  var shopLook = document.getElementById("shop-look");
  if (shopLook) {
    shopLook.innerHTML = ["blazer", "wide-trousers"].map(function (id) {
      var it = window.itemById(id);
      return '<a href="stories.html?item=' + it.id + '">' + window.pieceLabel(it, { inLink: true }) + "</a>";
    }).join("");
  }

  var featured = document.getElementById("featured");
  if (featured) {
    featured.innerHTML = ["slip-dress", "cardigan", "pleated-skirt", "denim-jacket"].map(function (id) {
      var it = window.itemById(id);
      /* A piece on the rail opens its detail, the same one Swipe shows under the card. */
      return '<a class="piece" href="stories.html?item=' + it.id + '">' +
        '<div class="piece-photo"><img src="' + it.image + '" alt="' + window.esc(it.alt) + '" loading="lazy"></div>' +
        window.pieceLabel(it, { inLink: true }) + "</a>";
    }).join("");
  }

  var teaser = document.getElementById("teaser");
  if (teaser) {
    var coat = window.itemById("trench");
    var teaserLabel = document.getElementById("teaser-label");
    if (teaserLabel) teaserLabel.innerHTML = '<a href="stories.html?item=' + coat.id + '">' + window.pieceLabel(coat, { inLink: true }) + "</a>";
    teaser.innerHTML =
      '<blockquote class="teaser-quote">“' + window.esc(coat.story.quote) + '”</blockquote>' +
      '<p class="teaser-by">' + window.esc(coat.story.owner) + ", on the " + window.esc(coat.name.toLowerCase()) + "</p>" +
      '<a class="text-link" href="stories.html?item=' + coat.id + '">Read Farah\'s story</a>';
  }
})();
