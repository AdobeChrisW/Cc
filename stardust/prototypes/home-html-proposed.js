/* Clifford Chance replica — home modules: hero carousel (auto-advances every 7.5 s, the
   selected-dot progress transition on the source) and the Thought Leadership group pager. */
(function () {
  var hero = document.querySelector('.hero');
  if (hero) {
    var track = hero.querySelector('.hero__track');
    var slides = hero.querySelectorAll('.hero__slide');
    var dots = hero.querySelectorAll('.hero__dots button');
    var current = 0;
    var timer = null;
    var go = function (i) {
      current = (i + slides.length) % slides.length;
      track.style.left = (-100 * current) + '%';
      dots.forEach(function (d, k) {
        d.classList.toggle('selected', k === current);
        d.setAttribute('aria-current', k === current ? 'true' : 'false');
      });
    };
    var restart = function () {
      if (timer) clearInterval(timer);
      timer = setInterval(function () { go(current + 1); }, 7500);
    };
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { go(k); restart(); });
    });
    restart();
  }

  var tl = document.querySelector('.tl');
  if (tl) {
    var tTrack = tl.querySelector('.tl__track');
    var groups = tl.querySelectorAll('.tl__group');
    var pager = tl.querySelectorAll('.tl__pager a');
    var page = 0;
    var show = function (i) {
      page = (i + groups.length) % groups.length;
      tTrack.style.left = (-100 * page) + '%';
      pager.forEach(function (a, k) { a.classList.toggle('selected', k === page); });
    };
    var prev = tl.querySelector('.tl__arrow--prev');
    var next = tl.querySelector('.tl__arrow--next');
    if (prev) prev.addEventListener('click', function (e) { e.preventDefault(); show(page - 1); });
    if (next) next.addEventListener('click', function (e) { e.preventDefault(); show(page + 1); });
    pager.forEach(function (a, k) {
      a.addEventListener('click', function (e) { e.preventDefault(); show(k); });
    });
  }
})();
