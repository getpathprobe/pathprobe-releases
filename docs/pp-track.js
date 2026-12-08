/* PathProbe / JackedIN site beacon. Cookieless; no IP, user agent or full URL is sent.
   Sends: event name, product, page path, optional UTM labels, the referring site's hostname
   (never its path or query), and which Buy button was clicked.
   Test traffic: visit any page once with ?pp_internal=1 to flag THIS browser as test traffic
   (kept only in this browser's localStorage; ?pp_internal=0 clears it). Flagged browsers and
   automated browsers (navigator.webdriver) are counted separately by the Worker and never
   in the real totals. */
(function () {
  "use strict";
  var ENDPOINT = "https://site-events.getpathprobe.workers.dev/e";
  var DL_MARK = "site-events.getpathprobe.workers.dev/dl/";
  var FLAG = "pp_internal";
  var script = document.currentScript || document.querySelector('script[src$="pp-track.js"]');
  var product = (script && script.getAttribute("data-product")) ||
    (location.pathname.indexOf("/jackedin") === 0 ? "jackedin" : "pathprobe");
  var sub = !!(script && script.getAttribute("data-sub"));
  var q = new URLSearchParams(location.search);
  var keep = function (v) { return (v || "").toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 64); };

  var test = false;
  var urlFlag = q.get(FLAG);
  var legacy = (q.get("t") || "").toLowerCase() === "internal";
  try {
    if (urlFlag === "0") { localStorage.removeItem(FLAG); }
    else if (urlFlag === "1" || legacy) { localStorage.setItem(FLAG, "1"); }
    test = localStorage.getItem(FLAG) === "1";
  } catch (e) { /* storage blocked: fall back to this page's URL flag */ }
  if (urlFlag !== "0" && (urlFlag === "1" || legacy)) test = true;
  if (navigator.webdriver === true) test = true;
  if (test && window.console && console.info) {
    console.info("PathProbe site tracking: this browser is flagged as test traffic. Visit any page with ?pp_internal=0 to clear.");
  }

  function refLabel() {
    try {
      if (!document.referrer) return "direct";
      var h = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "");
      if (h === "getpathprobe.com" || h === "getjackedin.com" || h === location.hostname.replace(/^www\./, "")) return "self";
      return keep(h);
    } catch (e) { return ""; }
  }
  function fromLabel() {
    var p = location.pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "_");
    return keep(p || "home").slice(0, 40);
  }
  function payload(event) {
    var d = {
      event: event,
      product: product,
      path: location.pathname,
      utm_source: keep(q.get("utm_source")),
      utm_medium: keep(q.get("utm_medium")),
      utm_campaign: keep(q.get("utm_campaign")),
      ref: refLabel()
    };
    if (test) d.t = "internal";
    return d;
  }
  function send(data) {
    try {
      var url = ENDPOINT + "?" + new URLSearchParams(data).toString();
      if (navigator.sendBeacon) { navigator.sendBeacon(url, new Blob([], { type: "text/plain" })); }
      else { fetch(url, { method: "GET", mode: "no-cors", credentials: "omit", keepalive: true }); }
    } catch (e) {}
  }

  send(payload(sub ? "subpage_view" : "page_view"));

  var BUY = "#buy-pro, #buy, #buy-top, #buy-bundle, #buy-hero, #buy-tap, #buy-nav" + (sub ? ', a[href*="price_id="]' : "");
  var KNOWN = { "buy-pro": 1, "buy": 1, "buy-top": 1, "buy-bundle": 1, "buy-hero": 1, "buy-tap": 1, "buy-nav": 1 };
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest && e.target.closest(BUY);
    if (!t) return;
    var data = payload("buy_click");
    data.button = KNOWN[t.id] ? t.id : "price-link";
    send(data);
  }, true);

  // Download links: add where the click came from (and the test flag) so the /dl counter can
  // separate sources and test downloads. Done at click time so OS-detected links are covered.
  function tagDownload(e) {
    try {
      var a = e.target && e.target.closest && e.target.closest("a[href]");
      if (!a || a.href.indexOf(DL_MARK) < 0) return;
      var u = new URL(a.href);
      if (!u.searchParams.has("from")) u.searchParams.set("from", fromLabel());
      if (test) u.searchParams.set("t", "internal");
      a.href = u.toString();
    } catch (err) {}
  }
  document.addEventListener("click", tagDownload, true);
  document.addEventListener("auxclick", tagDownload, true);
})();
