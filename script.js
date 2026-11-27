(function () {
  'use strict';
  var C = window.SETU || {};
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // Download links and labels come from config.js.
  if (C.installerUrl) $$('a[data-dl]').forEach(function (a) { if (a.classList.contains('btn-lg')) a.href = C.installerUrl; });
  $$('a.btn-sm[data-dl]').forEach(function (a) { a.href = '#download'; });
  if (C.version) {
    $$('[data-ver]').forEach(function (e) { e.textContent = 'Version ' + C.version; });
    $$('[data-ver-num]').forEach(function (e) { e.textContent = C.version; });
  }
  if (C.installerSize) $$('[data-size]').forEach(function (e) { e.textContent = C.installerSize; });
  if (C.installerSha256) $$('[data-sha]').forEach(function (e) { e.textContent = C.installerSha256; });
  if (C.portableZipUrl) {
    $$('[data-zip]').forEach(function (a) { a.href = C.portableZipUrl; });
    $$('[data-zip-wrap]').forEach(function (e) { e.hidden = false; });
  }
  if (C.contactEmail) {
    $$('a[data-mail]').forEach(function (a) { a.href = 'mailto:' + C.contactEmail + '?subject=Setu%20licence'; });
    $$('a[data-mail-text]').forEach(function (a) { a.href = 'mailto:' + C.contactEmail; if (a.textContent.indexOf('@') > 0) a.textContent = C.contactEmail; });
  }
  $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });

  // Light / dark comparison slider.
  $$('.compare').forEach(function (box) {
    var r = box.querySelector('.cmp-range');
    var set = function () { box.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set);
    set();
  });

  // Copy the checksum.
  $$('[data-copy-sha]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = (document.querySelector('[data-sha]') || {}).textContent || '';
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () {});
      else { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (e) {} a.remove(); }
    });
  });

  // Hairline under the header once the page scrolls.
  var top = document.querySelector('.top');
  if (top) {
    var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
