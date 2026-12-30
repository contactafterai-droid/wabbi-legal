// On a computer, shows a code to scan with an iPhone, because nobody can install Wabbi from there.
// Phones and tablets never see it. Needs /walk/poster/qrcode.js first. No tracking, nothing sent anywhere.
// Guide pages: the code opens the page's own App Store link, with _qr added to its campaign name.
// /invite/: the code opens the same invite, rebuilt only from values that pass that page's own checks.
(function () {
  var ua = navigator.userAgent;
  if (/iPhone|iPad|iPod|Android|Mobile/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return;

  function card(url, words) {
    var q = qrcode(0, 'M'); q.addData(url); q.make();
    var n = q.getModuleCount(), cell = 8, cv = document.createElement('canvas');
    cv.width = cv.height = (n + 8) * cell; // four clear squares on every side
    var c = cv.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.fillStyle = '#3D2E22';
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if (q.isDark(i, j)) c.fillRect((j + 4) * cell, (i + 4) * cell, cell, cell);
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Code to scan with your iPhone');
    cv.style.cssText = 'width:168px;height:168px;border-radius:18px;flex:none';
    var box = document.createElement('div'), p = document.createElement('p');
    box.className = 'scan'; box.style.cssText = 'display:flex;align-items:center;gap:20px;margin-top:22px';
    p.textContent = words; p.style.cssText = 'margin:0;max-width:260px;text-align:left';
    box.appendChild(cv); box.appendChild(p);
    return box;
  }

  addEventListener('load', function () {
    var note = document.getElementById('device');
    if (location.pathname.indexOf('/invite') === 0 && note) {
      var s = new URLSearchParams(location.search), c = (s.get('c') || '').toUpperCase(), u = s.get('u') || '', a = [];
      if (/^[0-9A-HJKMNP-TV-Z]{8}$/.test(c)) a.push('c=' + c);
      if (/^[A-Za-z0-9_]{3,20}$/.test(u)) a.push('u=' + u);
      document.getElementById('device-text').textContent = 'Wabbi is an iPhone app, so open this invite there.';
      note.appendChild(card('https://wabbiapp.com/invite/' + (a.length ? '?' + a.join('&') : ''), 'Point your iPhone’s camera at this code. It opens this same page.'));
      note.hidden = false;
      return;
    }
    var all = [].slice.call(document.querySelectorAll('a.cta[href*="apps.apple.com"]'));
    var get = all.filter(function (e) { return e.offsetParent; })[0] || all[0]; // /walk/ hides one button after Jan 17
    if (!get) return;
    get.insertAdjacentElement('afterend', card(get.href.replace(/([?&]ct=[^&]+)/, '$1_qr'), 'On a computer? Point your iPhone’s camera at this code to get Wabbi.'));
  });
})();
