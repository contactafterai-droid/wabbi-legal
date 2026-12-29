// Counts App Store button taps, and page opens where the tag says data-view. Saves only the link's name, this page's
// path and the time: no cookies, nothing stored on the phone, no ID, never a username. The database drops the rest
// (table link_clicks). If counting fails, nothing on the page changes. go.js has the same send() for the short links.
//   ?from=pin1 on a link we post names it: 'view:pin1' when the page opens, '<campaign>:pin1' when the button is tapped.
(function () {
  var view = document.currentScript && document.currentScript.hasAttribute('data-view');
  function send(link) {
    try {
      if (navigator.webdriver || !/^(www\.)?wabbiapp\.com$/.test(location.hostname)) return;
      var to = 'https://yyvwmroysoqjqkgevcxb.supabase.co/rest/v1/rpc/log_link_click?apikey=sb_publishable_u42UOzi1ELx72zi5-8o4gQ_-O8seiG-';
      var body = new URLSearchParams({ p_link: link, p_page: location.pathname });
      if (!(navigator.sendBeacon && navigator.sendBeacon(to, body))) fetch(to, { method: 'POST', body: body, keepalive: true, mode: 'no-cors', credentials: 'omit' }).catch(function () {});
    } catch (e) {}
  }
  try {
    var q = new URLSearchParams(location.search), from = (q.get('from') || '').toLowerCase(), tag = /^[a-z0-9_-]{1,24}$/.test(from) ? from : '';
    if (view) {
      var label = tag;
      if (location.pathname.indexOf('/invite') === 0) { // a club's code, or just "friend": the username is never sent
        var c = (q.get('c') || '').toLowerCase();
        if (/^[0-9a-hjkmnp-tv-z]{8}$/.test(c)) label = 'club-' + c; else if (q.get('u')) label = 'friend';
      }
      var open = function () { send('view' + (label ? ':' + label : '')); };
      if (document.prerendering) document.addEventListener('prerenderingchange', open, { once: true }); else open();
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="id6779349680"]');
      if (!a) return;
      var ct = (/[?&]ct=([^&]+)/.exec(a.href) || [])[1] || 'app_store';
      if (tag && ct.slice(-tag.length - 1) !== '_' + tag) ct += ':' + tag; // the January guide already adds it to ct
      send(ct);
    }, true);
  } catch (e) {}
})();
