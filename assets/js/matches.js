/* My Matches: the pieces saved in this browser, the exit screen (matches.html?to=…) and sending the list to yourself. */
(function () {
  "use strict";

  var esc = window.esc;
  var BRAND = window.BRAND;
  var view = document.getElementById("matches-view");
  var exitView = document.getElementById("exit-view");
  var grid = document.getElementById("matches");
  var empty = document.getElementById("empty");
  var shareBtn = document.getElementById("btn-share");
  var onExit = false;

  /* ---------- The exit screen: one state of this page, not a page of its own ---------- */

  var EXITS = {
    piece: { title: "Shop this piece", line: "In a real campaign, this would open the piece in the " + BRAND.name + " online shop." },
    online: { title: "Shop online", line: "In a real campaign, this would open the " + BRAND.name + " online shop." },
    store: { title: "Visit a store", line: "In a real campaign, this would list the " + BRAND.name + " stores and their opening hours." },
    sell: { title: "Sell your pre-loved", line: "In a real campaign, this would show how to hand in clothes you no longer wear." }
  };

  function showExit(kind) {
    var exit = EXITS[kind];
    onExit = true;
    document.getElementById("exit-title").textContent = exit.title;
    document.getElementById("exit-line").textContent = exit.line;
    document.title = BRAND.name + " | " + exit.title;
    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute("content", document.title);

    /* A piece that is not on the rail still gets the screen, just without the piece. */
    if (kind === "piece") {
      var item = window.itemById(new URLSearchParams(window.location.search).get("item"));
      if (item) {
        var photo = document.getElementById("exit-photo");
        photo.src = item.image;
        photo.alt = item.alt;
        document.getElementById("exit-name").textContent = item.name;
        document.getElementById("exit-summary").innerHTML = window.tagSummary(item);
        document.getElementById("exit-piece").hidden = false;
      }
    }

    view.hidden = true;
    exitView.hidden = false;
  }

  /* ---------- Saved pieces ---------- */

  function render() {
    var ids = window.MatchStore.get();
    shareBtn.hidden = !ids.length;
    if (!ids.length) {
      grid.innerHTML = "";
      grid.hidden = true;
      empty.hidden = false;
      return;
    }
    grid.hidden = false;
    empty.hidden = true;
    grid.innerHTML = ids.map(function (id) {
      var it = window.itemById(id);
      return '<article class="match">' +
        '<button class="match-remove" type="button" data-remove="' + it.id + '" aria-label="Remove ' + esc(it.name) + ' from My Matches">' +
        '<svg data-icon="x" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg></button>' +
        '<a class="match-photo" href="stories.html?item=' + it.id + '"><img src="' + it.image + '" alt="' + esc(it.alt) + '" loading="lazy"></a>' +
        '<a class="match-name" href="stories.html?item=' + it.id + '">' + esc(it.name) + "</a>" +
        '<p class="match-sub">' + esc(it.size) + " · " +
        '<span class="match-price">' + window.formatPrice(it.price) + "</span></p>" +
        '<a class="match-shop" href="' + window.exitHref("piece", it) + '">Shop</a></article>';
    }).join("");
  }

  grid.addEventListener("click", function (event) {
    var button = event.target.closest("[data-remove]");
    if (!button) return;
    window.MatchStore.remove(button.getAttribute("data-remove"));
    render();
    window.toast("Removed from My Matches");
  });

  window.addEventListener("storage", function (event) {
    if (event.key === BRAND.keys.matches && !onExit) render();
  });

  /* ---------- Send this list to yourself ---------- */

  function legacyCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    var copied = false;
    try { copied = document.execCommand("copy"); } catch (e) { copied = false; }
    document.body.removeChild(field);
    window.toast(copied ? "Link copied" : text);
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { window.toast("Link copied"); }, function () { legacyCopy(text); });
    } else {
      legacyCopy(text);
    }
  }

  shareBtn.addEventListener("click", function () {
    var ids = window.MatchStore.get();
    if (!ids.length) return;
    window.track("send-list");

    /* Built from this page, so the link keeps working when the site sits in a sub-folder. */
    var url = new URL("matches.html", window.location.href);
    url.search = "?saved=" + ids.map(encodeURIComponent).join(",");
    var names = ids.map(function (id) { return window.itemById(id).name; }).join(", ");
    var text = "My matches on " + BRAND.name + ": " + names + ".";

    if (navigator.share) {
      navigator.share({ title: BRAND.name + " | My Matches", text: text, url: url.href }).catch(function (error) {
        if (!error || error.name !== "AbortError") copy(url.href);
      });
    } else {
      copy(url.href);
    }
  });

  /* A link opened on another device carries the saved ids: add the ones missing here, then drop the parameter. */
  function takeSentList() {
    var params = new URLSearchParams(window.location.search);
    var raw = params.get("saved");
    if (raw === null) return;
    window.track("open-sent-list");

    var ids = window.MatchStore.get();
    var added = 0;
    raw.split(",").forEach(function (id) {
      if (!window.itemById(id) || ids.indexOf(id) !== -1) return;
      ids.push(id);
      added += 1;
    });
    if (added) {
      window.MatchStore.set(ids);
      window.toast("Added " + added + (added === 1 ? " piece" : " pieces") + " from your link");
    }

    params.delete("saved");
    var query = params.toString();
    window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
  }

  /* ---------- Which of the two this page shows ---------- */

  takeSentList();

  var to = new URLSearchParams(window.location.search).get("to");
  if (to && EXITS[to]) {
    showExit(to);
    return;
  }

  render();
})();
