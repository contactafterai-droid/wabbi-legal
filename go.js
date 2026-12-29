// wabbiapp.com short links (/threads, /yt, /fb, /ig, /th, /tt, /x, /pin, /snap, /bsky).
// THE ONE PLACE TO EDIT: set PT to the App Store provider token (the pt= value from
// App Store Connect → App Analytics → Campaigns). Set 2026-12-16 (founder).
var WABBI_PT = "128939910";
(function () {
  var s = document.currentScript, ct = s && s.getAttribute("data-ct");
  if (!ct) return;
  var ppid = s.getAttribute("data-ppid"); // our own App Store page for this platform (custom product page), if it has one
  var url = "https://apps.apple.com/app/apple-store/id6779349680?" + (WABBI_PT ? "pt=" + encodeURIComponent(WABBI_PT) + "&" : "") + "ct=" + encodeURIComponent(ct) + "&mt=8" + (ppid ? "&ppid=" + encodeURIComponent(ppid) : "");
  window.WABBI_GO = url;
  // Count the tap: the link's name, this page and the time, nothing about the person (see count.js). It is handed to the
  // browser and never waited for, so the App Store opens just as fast, and still opens if counting fails.
  try {
    if (!navigator.webdriver && !document.prerendering && /^(www\.)?wabbiapp\.com$/.test(location.hostname)) {
      var from = (new URLSearchParams(location.search).get("from") || "").toLowerCase();
      var to = "https://yyvwmroysoqjqkgevcxb.supabase.co/rest/v1/rpc/log_link_click?apikey=sb_publishable_u42UOzi1ELx72zi5-8o4gQ_-O8seiG-";
      var body = new URLSearchParams({ p_link: ct + (/^[a-z0-9_-]{1,24}$/.test(from) ? ":" + from : ""), p_page: location.pathname });
      if (!(navigator.sendBeacon && navigator.sendBeacon(to, body))) fetch(to, { method: "POST", body: body, keepalive: true, mode: "no-cors", credentials: "omit" }).catch(function () {});
    }
  } catch (e) {}
  document.addEventListener("DOMContentLoaded", function () { var a = document.getElementById("go"); if (a) a.href = url; });
  // On a computer nobody can install Wabbi, and the App Store page there has no way to pass it to a phone. So send computers to
  // our home page, whose code to scan opens this same short link on the iPhone (/?from=bsky -> /bsky/?from=qr). Phones and tablets go on as before.
  var ua = navigator.userAgent, slug = location.pathname.split("/")[1];
  var computer = !/iPhone|iPad|iPod|Android|Mobile/.test(ua) && !(/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  location.replace(computer && /^[a-z]{1,10}$/.test(slug) ? "/?from=" + slug : url);
})();
