/* Clifford Chance replica — shared chrome behaviour (header contract: stardust/chrome/header-contract.json).
   Desktop mega menus open on hover/focus in CSS; this script adds the click toggles:
   search bar, mobile drawer + accordions, client log-in strip. No framework. */
(function () {
  var header = document.querySelector('.site-header');
  if (header) {
    var finder = document.querySelector('.site-finder');
    var toggleSearch = function (e) {
      e.preventDefault();
      if (!finder) return;
      var open = finder.classList.toggle('is-open');
      var input = finder.querySelector('input.finder-query');
      if (open && input) input.focus();
    };
    header.querySelectorAll('.nav-search > a, .nav-show__search').forEach(function (a) {
      a.addEventListener('click', toggleSearch);
    });
    var menu = header.querySelector('.nav-show__menu');
    if (menu) {
      menu.addEventListener('click', function (e) {
        e.preventDefault();
        var open = header.classList.toggle('is-nav-open');
        menu.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    var mobile = window.matchMedia('(max-width: 999px)');
    header.querySelectorAll('.nav-primary > ul > li').forEach(function (li) {
      li.addEventListener('mouseenter', function () {
        if (mobile.matches) return;
        li.classList.add('selectedHover');
      });
      li.addEventListener('mouseleave', function () { li.classList.remove('selectedHover'); });
    });
  }
  var strip = document.querySelector('.login-strip');
  var stripToggle = strip && strip.querySelector('.login-strip__toggle a');
  if (stripToggle) {
    stripToggle.addEventListener('click', function (e) {
      e.preventDefault();
      var open = strip.classList.toggle('is-open');
      stripToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();
