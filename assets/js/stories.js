/* Stories: one piece's history, from the person who wore it first. */
(function () {
  "use strict";

  var esc = window.esc;
  var BRAND = window.BRAND;
  var item = window.resolveItem();
  window.rememberItem(item.id);

  document.title = BRAND.name + " | " + item.name + ": " + item.story.owner;
  var og = document.querySelector('meta[property="og:title"]');
  if (og) og.setAttribute("content", document.title);

  var photo = document.getElementById("story-photo");
  photo.src = item.image;
  photo.alt = item.alt;

  document.getElementById("story-title").textContent = item.name;
  /* The byline is the owner's name, what they do and where they live: "Priya, marketing manager, Tampines". */
  document.getElementById("story-owner").textContent = "Worn first by " + item.story.owner + ", " + item.story.role + ".";
  document.getElementById("story-quote").textContent = "“" + item.story.quote + "”";
  document.getElementById("story-text").innerHTML = item.story.body.map(function (para) {
    return "<p>" + esc(para) + "</p>";
  }).join("");

  /* Two columns: the date on the left, what happened on the right. */
  document.getElementById("timeline").innerHTML = item.story.timeline.map(function (step) {
    return '<li class="tl-item"><span class="tl-when">' + esc(step.when) + "</span>" +
      '<div><h2 class="tl-label">' + esc(step.label) + "</h2>" +
      '<p class="tl-text">' + esc(step.text) + "</p></div></li>";
  }).join("");

  /* Eight stories, cycling: the one after the last is the first again. */
  var next = window.ITEMS[(window.ITEMS.indexOf(item) + 1) % window.ITEMS.length];
  var nextLink = document.getElementById("next-story");
  nextLink.textContent = "Next story: " + next.name;
  nextLink.setAttribute("href", "stories.html?item=" + encodeURIComponent(next.id));

  window.bindShopLink(document.getElementById("btn-shop"), item);
  window.bindSaveButton(document.getElementById("btn-save"), item);
})();
