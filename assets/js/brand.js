/* Brand configuration. The brand name is defined here and nowhere else.
   Change `name` below and every page, title, footer and share message follows.
   The logo images in assets/logo/ also spell the name, so a new name needs new logo files
   (docs/tools/make-logo.sh). */
(function () {
  "use strict";

  var BRAND = {
    name: "Rewear",
    campaign: "Rethink Pre-Loved",
    tagline: "Make every wear count.",
    keyMessage: "Pre-loved, not less valuable.",
    currency: "S$",
    links: {
      /* "Shop online" in every footer and the Shop online card on My Matches. */
      shopOnline: "matches.html?to=online",
      /* "Visit a store" in every footer and the Visit a store card on My Matches. */
      visitStore: "matches.html?to=store",
      /* "Sell your pre-loved" in every footer and the Sell card on My Matches. */
      sell: "matches.html?to=sell",
      /* The group's Instagram (user 12-21). "Follow us" in every footer and the series link on Stories.
         Write the full address, instagram.com/name or @name; the handle in the footer is read from it.
         Empty hides both. */
      instagram: "https://www.instagram.com/rewear3001/"
    },
    /* Added to the footer note on every page. Empty leaves the note as it is. */
    contentNote: "Photos are AI-generated and the stories are examples.",
    /* GoatCounter site code: visits are counted at https://rewear3001.goatcounter.com.
       Empty loads no script and sends nothing. */
    analytics: { goatcounter: "rewear3001" }
  };

  function slug(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  BRAND.slug = slug(BRAND.name);
  BRAND.keys = {
    matches: BRAND.slug + ".matches.v1",
    lastViewed: BRAND.slug + ".last-viewed.v1",
    deck: BRAND.slug + ".deck.v1"
  };

  window.BRAND = BRAND;
})();
