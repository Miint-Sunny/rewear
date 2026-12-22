/* Analytics: GoatCounter, on while brand.js carries a site code and silent without one.
   Page views are counted by count.js itself; this file adds the events the pages ask for. */
(function () {
  "use strict";

  var code = window.BRAND.analytics && window.BRAND.analytics.goatcounter;
  var waiting = [];

  /* Always kept, so the check script can read what happened without a site code. */
  window.trackLog = window.trackLog || [];

  function send(name) {
    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      window.goatcounter.count({ path: name, event: true });
    } else {
      /* count.js is still loading: keep the event until it is ready. */
      waiting.push(name);
    }
  }

  window.track = function (name) {
    /* GoatCounter reads an event path without a leading slash. */
    name = String(name).replace(/^\/+/, "");
    window.trackLog.push(name);
    if (code) send(name);
  };

  if (!code) return;

  var script = document.createElement("script");
  script.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
  script.async = true;
  script.src = "//gc.zgo.at/count.js";
  script.addEventListener("load", function () {
    var queued = waiting;
    waiting = [];
    queued.forEach(send);
  });
  document.head.appendChild(script);
})();
