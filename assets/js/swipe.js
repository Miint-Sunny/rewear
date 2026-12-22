/* Swipe deck: pointer drag, buttons and keyboard.
   Each card shows the piece's name, its price on the next line, then size and condition. A like is just a like: the piece is saved
   and the next card comes up, with nothing in between. Under the card is the current piece's
   detail: a tap on the card, or scrolling down, takes you there. */
(function () {
  "use strict";

  var BRAND = window.BRAND;
  var ITEMS = window.ITEMS;
  var esc = window.esc;

  var deckEl = document.getElementById("deck");
  var stageEl = document.querySelector(".deck-stage");
  var endEl = document.getElementById("deck-end");
  var actionsEl = document.getElementById("actions");
  var detailEl = document.getElementById("detail");
  var counterEl = document.getElementById("counter");
  var liveEl = document.getElementById("deck-live");
  var btnUndo = document.getElementById("btn-undo");
  var btnPass = document.getElementById("btn-pass");
  var btnLike = document.getElementById("btn-like");
  var btnRestart = document.getElementById("btn-restart");

  /* Swipe's detail: the name is an h2, Shop this piece is a secondary button because the heart is already
     the one red thing on the screen, and there is no Save because the heart is the save. */
  var DETAIL_OPTIONS = { titleLevel: "h2", primaryShop: false, showSave: false };

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var busy = false;
  var card = null;
  var barFixed = false;
  var seenDetails = {};

  /* Deck position is kept for this tab only, so "back to swiping" continues where you left off. */
  var state = loadState();

  function loadState() {
    try {
      var saved = JSON.parse(sessionStorage.getItem(BRAND.keys.deck));
      if (saved && typeof saved.index === "number" && Array.isArray(saved.history)) {
        var index = Math.max(0, Math.min(ITEMS.length, Math.floor(saved.index)));
        var history = saved.history.filter(function (entry) {
          return entry && window.itemById(entry.id) && (entry.dir === "like" || entry.dir === "pass");
        });
        return { index: index, history: history };
      }
    } catch (e) { /* start a fresh deck */ }
    return { index: 0, history: [] };
  }

  function saveState() {
    try { sessionStorage.setItem(BRAND.keys.deck, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
  }

  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }

  function buildCard(item) {
    var el = document.createElement("article");
    el.className = "card";
    el.dataset.id = item.id;
    /* The card can be focused and opened from the keyboard, the same as tapping it. Its name for screen readers
       has the price too: the two always go together. */
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", item.name + ", " + window.formatPrice(item.price) + ", details");
    el.innerHTML =
      '<img src="' + item.image + '" alt="' + esc(item.alt) + '" draggable="false" style="--focus: ' + window.photoFocus(item) + '">' +
      '<div class="card-info">' + window.pieceLabel(item, { nameTag: "h2", nameClass: "card-name", meta: true }) + "</div>" +
      '<span class="stamp stamp--like" aria-hidden="true">I\'d wear it</span>' +
      '<span class="stamp stamp--pass" aria-hidden="true">Not for me</span>';
    el.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openDetail();
    });
    return el;
  }

  /* ---------- The detail under the card ---------- */

  /* The detail always belongs to the card on top. When the deck is finished there is nothing to show. */
  function renderDetail() {
    var ended = state.index >= ITEMS.length;
    detailEl.hidden = ended;
    if (ended) {
      detailEl.innerHTML = "";
      return;
    }
    window.renderPieceDetail(detailEl, ITEMS[state.index], DETAIL_OPTIONS);
  }

  /* True once the detail has started to come into the screen; false on the first screen, where the
     buttons still sit under the card. */
  function inDetail() {
    if (detailEl.hidden) return false;
    return detailEl.getBoundingClientRect().top < window.innerHeight;
  }

  function openDetail() {
    if (state.index >= ITEMS.length) return;
    var header = document.querySelector(".site-header");
    var top = detailEl.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0) - 8;
    window.scrollTo({ top: Math.max(0, top), behavior: calm ? "auto" : "smooth" });
  }

  /* After a swipe the new card is what matters, so a page that was reading the detail goes back up. */
  function backToTop() {
    if (!inDetail()) return;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  }

  /* ---------- Phones: the three buttons stay at the bottom while the detail is on screen ---------- */

  function syncBar() {
    var ended = state.index >= ITEMS.length;
    var phone = window.innerWidth < 900;
    var fixed = !ended && phone && inDetail();

    if (fixed && !barFixed) {
      /* The stage keeps the height the buttons give up, so the detail does not move under the reader. */
      var held = actionsEl.offsetHeight + parseFloat(getComputedStyle(actionsEl).marginTop);
      actionsEl.classList.add("is-fixed");
      stageEl.style.paddingBottom = held + "px";
      document.documentElement.style.setProperty("--swipe-bar-h", actionsEl.offsetHeight + "px");
    } else if (!fixed && barFixed) {
      actionsEl.classList.remove("is-fixed");
      stageEl.style.paddingBottom = "";
    }
    barFixed = fixed;
    document.body.classList.toggle("has-swipe-bar", !ended && phone);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      syncBar();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* Counted once per piece, the first time the detail has been seen.
   *
   * "Seen" means the part of #detail that is on screen reaches 40% of the screen height; when the
   * detail is shorter than the screen, it means 40% of the detail's own height. The reason is that
   * intersectionRatio divides by the detail's own height: with the More photos block the detail is
   * about 2800px tall at 390 wide, so on an 844px screen it can never show more than 30% of itself
   * and a ratio of 0.4 would never be reached. The ratio is therefore not used; the visible height
   * is compared with the height of the screen instead, and the observer is given a fine set of
   * thresholds so the callback runs often enough to catch the moment it crosses 40%. */
  if ("IntersectionObserver" in window) {
    var seenThresholds = [];
    for (var step = 0; step <= 20; step++) seenThresholds.push(step * 0.05);
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var screenHeight = entry.rootBounds ? entry.rootBounds.height : window.innerHeight;
        var needed = Math.min(screenHeight, entry.boundingClientRect.height) * 0.4;
        if (entry.intersectionRect.height < needed) return;
        var item = ITEMS[state.index];
        if (!item || seenDetails[item.id]) return;
        seenDetails[item.id] = true;
        window.track("detail-" + item.id);
      });
    }, { threshold: seenThresholds }).observe(detailEl);
  }

  /* ---------- Rendering ---------- */

  /* One card at a time: the counter says how many are left, so nothing is stacked behind it. */
  function render(opts) {
    opts = opts || {};
    deckEl.innerHTML = "";
    card = null;
    var ended = state.index >= ITEMS.length;
    showEnd(ended);
    if (!ended) {
      card = buildCard(ITEMS[state.index]);
      deckEl.appendChild(card);
      bindDrag(card);
    }
    updateUi();
    renderDetail();
    syncBar();
    if (!opts.keepScroll) backToTop();
  }

  function updateUi() {
    var ended = state.index >= ITEMS.length;
    var shown = Math.min(state.index + 1, ITEMS.length);
    counterEl.textContent = shown + " / " + ITEMS.length;
    btnUndo.disabled = state.history.length === 0;
    btnPass.disabled = ended;
    btnLike.disabled = ended;
  }

  function showEnd(on) {
    endEl.hidden = !on;
    deckEl.hidden = on;
    actionsEl.hidden = on;
  }

  function announce(message) { liveEl.textContent = message; }

  /* ---------- Dragging ---------- */

  function bindDrag(el) {
    var startX = 0, startY = 0, dx = 0, dy = 0, startTime = 0, pointerId = null, dragging = false;
    var likeStamp = el.querySelector(".stamp--like");
    var passStamp = el.querySelector(".stamp--pass");

    el.addEventListener("pointerdown", function (event) {
      if (busy || event.button > 0) return;
      dragging = true;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      dx = 0;
      dy = 0;
      startTime = performance.now();
      el.style.transition = "none";
      el.classList.add("is-dragging");
      try { el.setPointerCapture(pointerId); } catch (e) { /* capture is a nicety */ }
    });

    el.addEventListener("pointermove", function (event) {
      if (!dragging || event.pointerId !== pointerId) return;
      dx = event.clientX - startX;
      dy = event.clientY - startY;
      el.style.transform = "translate(" + dx + "px, " + dy * 0.3 + "px) rotate(" + dx * 0.05 + "deg)";
      likeStamp.style.opacity = String(clamp(dx / 100, 0, 1));
      passStamp.style.opacity = String(clamp(-dx / 100, 0, 1));
    });

    /* Not far enough: ease back to the centre, without overshoot (DESIGN.md: no bounce curves). */
    function settle() {
      el.style.transition = calm ? "none" : "transform 0.3s cubic-bezier(0.22, 0.8, 0.3, 1)";
      el.style.transform = "none";
      likeStamp.style.opacity = "0";
      passStamp.style.opacity = "0";
    }

    function release(event) {
      if (!dragging || (event && event.pointerId !== pointerId)) return;
      dragging = false;
      el.classList.remove("is-dragging");
      try { el.releasePointerCapture(pointerId); } catch (e) { /* already released */ }

      var elapsed = Math.max(1, performance.now() - startTime);
      var speed = Math.abs(dx) / elapsed;
      var limit = Math.min(110, deckEl.clientWidth * 0.28);

      if (dx > limit || (dx > 30 && speed > 0.5)) { commit("like"); return; }
      if (dx < -limit || (dx < -30 && speed > 0.5)) { commit("pass"); return; }

      settle();
    }

    /* A press that never moved is a tap: it opens the detail. Anything that moved is a swipe, even a short one. */
    el.addEventListener("pointerup", function (event) {
      if (!dragging || event.pointerId !== pointerId) return;
      var tapped = Math.abs(dx) <= 8 && Math.abs(dy) <= 8;
      release(event);
      if (tapped) openDetail();
    });
    /* The browser took the gesture over, as it does when a touch scrolls the page: that is not a tap. */
    el.addEventListener("pointercancel", release);
  }

  /* ---------- Swiping ---------- */

  function commit(dir) {
    if (busy || state.index >= ITEMS.length || !card) return;
    busy = true;

    var top = card;
    var item = ITEMS[state.index];
    var sign = dir === "like" ? 1 : -1;

    top.querySelector(dir === "like" ? ".stamp--like" : ".stamp--pass").style.opacity = "1";
    top.style.transition = calm ? "none" : "transform 0.36s cubic-bezier(0.3, 0.1, 0.2, 1), opacity 0.36s ease-in";
    top.style.transform = "translate(" + sign * deckEl.clientWidth * 1.6 + "px, -30px) rotate(" + sign * 20 + "deg)";
    top.style.opacity = "0";

    state.history.push({ id: item.id, dir: dir });
    state.index += 1;
    saveState();
    window.track(dir + "-" + item.id);
    if (dir === "like") {
      window.MatchStore.add(item.id);
      window.rememberItem(item.id);
    }
    updateUi();
    announce(dir === "like" ? item.name + " saved to My Matches." : "Passed on " + item.name + ".");

    /* The detail follows the deck at once, and a page that was reading it goes back up to the new card. */
    renderDetail();
    syncBar();
    backToTop();

    window.setTimeout(function () {
      busy = false;
      render({ keepScroll: true });
    }, calm ? 0 : 380);
  }

  function undo() {
    if (busy || !state.history.length) return;
    busy = true;

    var last = state.history.pop();
    state.index -= 1;
    saveState();
    if (last.dir === "like") window.MatchStore.remove(last.id);

    render();
    var top = card;
    if (top) {
      var sign = last.dir === "like" ? 1 : -1;
      top.style.transition = "none";
      top.style.transform = "translate(" + sign * deckEl.clientWidth * 1.2 + "px, -20px) rotate(" + sign * 14 + "deg)";
      void top.offsetWidth;
      top.style.transition = calm ? "none" : "transform 0.4s cubic-bezier(0.22, 0.8, 0.3, 1)";
      top.style.transform = "none";
    }
    announce("Brought back " + ITEMS[state.index].name + ".");

    window.setTimeout(function () { busy = false; }, calm ? 0 : 400);
  }

  /* ---------- Controls ---------- */

  btnPass.addEventListener("click", function () { commit("pass"); });
  btnLike.addEventListener("click", function () { commit("like"); });
  btnUndo.addEventListener("click", undo);
  btnRestart.addEventListener("click", function () {
    state = { index: 0, history: [] };
    saveState();
    render();
  });

  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    var tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (event.key === "ArrowLeft") { event.preventDefault(); commit("pass"); }
    else if (event.key === "ArrowRight") { event.preventDefault(); commit("like"); }
    else if (event.key === "z" || event.key === "Z" || event.key === "u" || event.key === "U") { undo(); }
  });

  // Coming back from the reveal with the browser's back button: show the deck as it is now.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) { busy = false; render({ keepScroll: true }); }
  });

  render({ keepScroll: true });
  if (state.index < ITEMS.length) {
    announce(ITEMS[state.index].name + ". Piece " + (state.index + 1) + " of " + ITEMS.length + ".");
  }
})();
