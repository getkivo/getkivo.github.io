// The lens follows a finger or the pointer, and wanders by itself until someone touches it.
(function () {
  var h = document.getElementById('hero'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var tx = .66, ty = .42, x = tx, y = ty, own = true, seen = true;
  function put() { h.style.setProperty('--x', x * 100 + '%'); h.style.setProperty('--y', y * 100 + '%'); }
  function go(e) {
    var r = h.getBoundingClientRect(), p = e.touches ? e.touches[0] : e;
    tx = (p.clientX - r.left) / r.width; ty = (p.clientY - r.top) / r.height; own = false;
    if (calm) { x = tx; y = ty; put(); }
  }
  h.addEventListener('pointermove', go); h.addEventListener('pointerdown', go); h.addEventListener('touchmove', go, { passive: true });
  if (calm) return;
  var words = [].slice.call(document.querySelectorAll('section:not(#hero) h2'));
  // Nothing runs while the page is out of sight, so it doesn't warm anyone's phone up.
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !seen) { seen = true; requestAnimationFrame(step); } });
  function step(t) {
    if (document.hidden) { seen = false; return; }
    if (h.getBoundingClientRect().bottom > 0) {
      if (own) { tx = .5 + .24 * Math.cos(t / 2600); ty = .42 + .06 * Math.sin(t / 1700); }
      x += (tx - x) * .09; y += (ty - y) * .09; put();
    }
    words.forEach(function (w) {
      var r = w.parentElement.getBoundingClientRect(), d = (r.top - innerHeight * .55) / innerHeight, far = Math.max(0, Math.min(1, d / .4));
      if (w._far === far) return; w._far = far;
      w.style.filter = far ? 'blur(' + far * 20 + 'px)' : ''; w.style.opacity = 1 - far * .9; w.style.translate = far ? '0 ' + far * 80 + 'px' : '';
    });
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();
