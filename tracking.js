(function (window, document) {
  if (window.__angolaTrackingLoaded) return;
  window.__angolaTrackingLoaded = true;

  window.pixelId = "6b0c3a365949e75f1ad71a6e";

  var utmScript = document.createElement("script");
  utmScript.src = "https://cdn.utmify.com.br/scripts/utms/latest.js";
  utmScript.async = true;
  utmScript.defer = true;
  utmScript.setAttribute("data-utmify-prevent-xcod-sck", "");
  utmScript.setAttribute("data-utmify-prevent-subids", "");
  (document.head || document.documentElement).appendChild(utmScript);

  var utmPixelScript = document.createElement("script");
  utmPixelScript.src = "https://cdn.utmify.com.br/scripts/pixel/pixel.js";
  utmPixelScript.async = true;
  utmPixelScript.defer = true;
  (document.head || document.documentElement).appendChild(utmPixelScript);

  (function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

  window.fbq("init", "2050907369179303");
  window.fbq("track", "PageView");
})(window, document);
