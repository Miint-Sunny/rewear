/* Stories: one piece's detail, from the person who wore it first. */
(function () {
  "use strict";

  var BRAND = window.BRAND;
  var item = window.resolveItem();
  window.rememberItem(item.id);

  document.title = BRAND.name + " | " + item.name + ": " + item.story.owner;
  var og = document.querySelector('meta[property="og:title"]');
  if (og) og.setAttribute("content", document.title);

  var photo = document.getElementById("story-photo");
  photo.src = item.image;
  photo.alt = item.alt;
  photo.style.setProperty("--focus", window.photoFocus(item));

  /* The same detail Swipe shows under its card, with the piece's name as this page's headline. */
  window.renderPieceDetail(document.getElementById("detail"), item, { titleLevel: "h1", primaryShop: true, showSave: true });

  /* Eight stories, cycling: the one after the last is the first again. */
  var next = window.ITEMS[(window.ITEMS.indexOf(item) + 1) % window.ITEMS.length];
  var nextLink = document.getElementById("next-story");
  nextLink.textContent = "Next story: " + next.name;
  nextLink.setAttribute("href", "stories.html?item=" + encodeURIComponent(next.id));
})();
