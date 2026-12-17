// wabbiapp.com short links (/yt, /fb, /ig, /th, /tt, /x, /pin, /snap, /bsky).
// THE ONE PLACE TO EDIT: set PT to the App Store provider token (the pt= value from
// App Store Connect → App Analytics → Campaigns). Set 2026-12-16 (founder).
var WABBI_PT = "128939910";
(function () {
  var s = document.currentScript, ct = s && s.getAttribute("data-ct");
  if (!ct) return;
  var url = "https://apps.apple.com/app/apple-store/id6779349680?" + (WABBI_PT ? "pt=" + encodeURIComponent(WABBI_PT) + "&" : "") + "ct=" + encodeURIComponent(ct) + "&mt=8";
  window.WABBI_GO = url;
  document.addEventListener("DOMContentLoaded", function () { var a = document.getElementById("go"); if (a) a.href = url; });
  location.replace(url);
})();
