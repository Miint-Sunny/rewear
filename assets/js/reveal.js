/* Reveal: the piece you matched with, or the poster answer (?from=poster). */
(function () {
  "use strict";

  var esc = window.esc;
  var BRAND = window.BRAND;

  function setTitle(title) {
    document.title = BRAND.name + " | " + title;
    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute("content", document.title);
  }

  if (new URLSearchParams(window.location.search).get("from") === "poster") {
    document.getElementById("piece-view").hidden = true;
    document.getElementById("poster-view").hidden = false;
    setTitle("Look B is pre-loved");
    var look = window.LOOKS.b;
    document.getElementById("poster-tag").innerHTML =
      '<p class="summary-name">' + esc(look.name) + "</p>" +
      '<dl class="tag-summary">' + window.tagSummary(look) + "</dl>";
    return;
  }

  var item = window.resolveItem();
  window.rememberItem(item.id);
  setTitle(item.name);
  document.getElementById("piece-title").textContent = item.name;

  var photo = document.getElementById("piece-photo");
  photo.src = item.image;
  photo.alt = item.alt;

  /* ---------- The tag ---------- */

  var rows = '<dt>Size</dt><dd>' + esc(item.size) + "</dd>";
  item.measurements.forEach(function (m) {
    rows += "<dt>" + esc(m.label) + "</dt><dd>" + esc(m.value) + "</dd>";
  });
  rows += "<dt>Condition</dt><dd>" + esc(item.condition) + "</dd>";

  /* The headline already carries the name, so the tag starts at Size. */
  document.getElementById("tag").innerHTML =
    '<dl class="tag-rows">' + rows + "</dl>" +
    '<p class="tag-note">' + esc(item.fabric) + ". " + esc(item.fit) + "</p>" +
    '<div class="tag-price"><span>Price</span><span class="price">' + window.formatPrice(item.price) + "</span></div>";

  /* ---------- Wear it three ways ---------- */

  var tabsEl = document.getElementById("tabs");
  var panelEl = document.getElementById("way-panel");

  tabsEl.innerHTML = item.ways.map(function (way, index) {
    return '<button class="tab" type="button" role="tab" id="tab-' + way.key + '" data-key="' + way.key + '"' +
      ' aria-selected="' + (index === 0 ? "true" : "false") + '" aria-controls="way-panel" tabindex="' + (index === 0 ? "0" : "-1") + '">' +
      esc(way.label) + "</button>";
  }).join("");

  function showWay(key) {
    var way = item.ways.filter(function (w) { return w.key === key; })[0] || item.ways[0];
    var pair = way.pair.map(function (id) {
      var other = window.itemById(id);
      if (!other) return "";
      return '<a href="reveal.html?item=' + other.id + '"><img src="' + other.image + '" alt="" loading="lazy"><span>' + esc(other.name) + "</span></a>";
    }).join("");

    /* A way may carry a photograph of that styling. Without one the notes stand on their own. */
    var photo = "";
    if (way.image) {
      var alt = item.name + ", styled for " + way.label.toLowerCase() + ": " + way.title.toLowerCase();
      photo = '<figure class="way-photo"><img src="' + esc(way.image) + '" alt="' + esc(alt) + '" loading="lazy"></figure>';
    }

    panelEl.className = way.image ? "way-panel has-photo" : "way-panel";
    panelEl.setAttribute("aria-labelledby", "tab-" + way.key);
    panelEl.innerHTML =
      photo +
      '<div class="way-text">' +
      '<h3 class="way-title">' + esc(way.title) + "</h3>" +
      '<p class="way-note">' + esc(way.note) + "</p>" +
      (pair ? '<p class="pair-label">Wear it with</p><div class="pair">' + pair + "</div>" : "") +
      "</div>";

    tabsEl.querySelectorAll(".tab").forEach(function (tab) {
      var active = tab.dataset.key === way.key;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.setAttribute("tabindex", active ? "0" : "-1");
    });
  }

  tabsEl.addEventListener("click", function (event) {
    var tab = event.target.closest(".tab");
    if (tab) showWay(tab.dataset.key);
  });

  tabsEl.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    var tabs = Array.prototype.slice.call(tabsEl.querySelectorAll(".tab"));
    var index = tabs.indexOf(document.activeElement);
    if (index === -1) return;
    event.preventDefault();
    var next = tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    showWay(next.dataset.key);
  });

  showWay(item.ways[0].key);

  /* ---------- Before you buy ---------- */

  var notes = [
    "<strong>Condition.</strong> " + esc(item.condition) + ". " + esc(item.conditionNote),
    "<strong>Fit.</strong> Measurements are taken flat. Compare them with a piece you already own.",
    "<strong>Returns.</strong> Check the store's exchange policy before you buy."
  ];
  document.getElementById("notes").innerHTML = notes.map(function (text) {
    return '<p class="note">' + text + "</p>";
  }).join("");

  /* ---------- Actions ---------- */

  document.getElementById("link-story").href = "stories.html?item=" + encodeURIComponent(item.id);
  window.bindSaveButton(document.getElementById("btn-save"), item);
  window.bindShopLink(document.getElementById("btn-shop"), item);

  /* ---------- Phones: the buy bar fixed to the bottom of the screen ---------- */

  /* The bar only exists in the CSS below 900px; the page leaves room for it and the toast sits above it. */
  var bar = document.getElementById("buy-bar");
  document.getElementById("buy-bar-price").textContent = window.formatPrice(item.price);
  window.bindShopLink(document.getElementById("buy-bar-shop"), item);
  bar.hidden = false;
  document.body.classList.add("has-buy-bar");

  function measureBar() {
    document.documentElement.style.setProperty("--buy-bar-h", bar.offsetHeight + "px");
  }
  measureBar();
  window.addEventListener("resize", measureBar);
})();
