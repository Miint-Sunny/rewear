/* Swipe deck: pointer drag, buttons and keyboard.
   Each card shows its size, condition and price. A like is just a like: the piece is saved
   and the next card comes up, with nothing in between. */
(function () {
  "use strict";

  var BRAND = window.BRAND;
  var ITEMS = window.ITEMS;
  var esc = window.esc;

  var deckEl = document.getElementById("deck");
  var endEl = document.getElementById("deck-end");
  var actionsEl = document.getElementById("actions");
  var counterEl = document.getElementById("counter");
  var liveEl = document.getElementById("deck-live");
  var btnUndo = document.getElementById("btn-undo");
  var btnPass = document.getElementById("btn-pass");
  var btnLike = document.getElementById("btn-like");
  var btnRestart = document.getElementById("btn-restart");

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var busy = false;
  var card = null;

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
    el.innerHTML =
      '<img src="' + item.image + '" alt="' + esc(item.alt) + '" draggable="false">' +
      '<div class="card-info"><h2 class="card-name">' + esc(item.name) + "</h2>" +
      '<p class="card-facts">' + esc(item.size) + " · " + esc(item.condition) + " · " + window.formatPrice(item.price) + "</p></div>" +
      '<span class="stamp stamp--like" aria-hidden="true">I\'d wear it</span>' +
      '<span class="stamp stamp--pass" aria-hidden="true">Not for me</span>';
    return el;
  }

  /* One card at a time: the counter says how many are left, so nothing is stacked behind it. */
  function render() {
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

      // Not far enough: ease back to the centre, without overshoot (DESIGN.md: no bounce curves).
      el.style.transition = calm ? "none" : "transform 0.3s cubic-bezier(0.22, 0.8, 0.3, 1)";
      el.style.transform = "none";
      likeStamp.style.opacity = "0";
      passStamp.style.opacity = "0";
    }

    el.addEventListener("pointerup", release);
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

    window.setTimeout(function () {
      busy = false;
      render();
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
    if (event.persisted) { busy = false; render(); }
  });

  render();
  if (state.index < ITEMS.length) {
    announce(ITEMS[state.index].name + ". Piece 1 of " + ITEMS.length + ".");
  }
})();
