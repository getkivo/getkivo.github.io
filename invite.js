// Runs on the invite pages. Everything about the invite is after the # in the address, which the
// browser never sends to the website. This page stores nothing and sends nothing anywhere.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function show() {
    var v = {};
    location.hash.slice(1).split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) v[p.slice(0, i)] = p.slice(i + 1); });
    var open = null, big = '';
    if (document.body.dataset.kind === 'join') {
      var c = (v.c || '').toUpperCase().replace(/-/g, '');
      if (/^[A-HJ-NP-Z]{3}[0-9]{4}$/.test(c)) {
        big = c.slice(0, 3) + '-' + c.slice(3);
        if (/^[A-Za-z0-9_-]{22}$/.test(v.k || '')) open = 'kivo://join/' + c + '#k=' + v.k;
      }
    } else if (/^(?!\.)(?!.*\.\.)[A-Za-z0-9.]{3,20}$/.test(v.u || '') && v.u.slice(-1) !== '.') {
      big = '@' + v.u.toLowerCase();
      open = 'kivo://user/' + v.u.toLowerCase();
    }
    // iPads say they are Macs, but Macs have no touch screen.
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    $('big').textContent = big;
    $('card').hidden = !big;
    $('broken').hidden = !!big;
    $('steps').hidden = !big || !ios;
    $('elsewhere').hidden = !big || ios;
    $('open').hidden = !open || !ios;
    if (open) $('open').href = open;
  }
  // Keep a copy of the invite, so "Paste link" in Kivo works after installing.
  $('get').addEventListener('click', function () {
    if (!$('open').hidden && navigator.clipboard) navigator.clipboard.writeText(location.href).catch(function () {});
  });
  window.addEventListener('hashchange', show);
  show();
})();
