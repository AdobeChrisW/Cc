/* Profile tabs (state class = the source's own, activeTab — motion-observe trigger): "Relevant experience" / "Publications & insights" switch the panel below
   (live: ul.ul_article_greytabs_generic toggles section_relevantexperince / section_publicationsandinsights). */
(function () {
  var tabs = document.querySelectorAll('.profile-tabs a[data-panel]');
  tabs.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      tabs.forEach(function (t) {
        var on = t === a;
        t.parentElement.classList.toggle('activeTab', on);
        if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
        var panel = document.getElementById(t.getAttribute('data-panel'));
        if (panel) panel.hidden = !on;
      });
    });
  });
})();
