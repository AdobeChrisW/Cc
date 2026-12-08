// Listing archetype: result tabs switch the visible list panel (observed on live: a tab click adds the
// source state classes pageColour_bg + utils_white to the clicked tab link and utils_white to its count;
// the tab's section (#/peopledirectoryN) is shown, the others hidden).
(() => {
  const tabs = document.querySelectorAll('.results__tabs .results__tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('pageColour_bg', on);
        t.classList.toggle('utils_white', on);
        const count = t.querySelector('span');
        if (count) count.classList.toggle('utils_white', on);
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
    });
  });
})();
