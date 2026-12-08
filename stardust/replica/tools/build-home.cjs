// Assemble the home prototype + shared chrome partials from the verbatim content model
// (stardust/.work/content.json, extracted from stardust/current/pages/home-html.html).
// Writes: stardust/prototypes/shared/{header,login,footer}.html, stardust/prototypes/home-html-proposed.html
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const P = (p) => path.join(ROOT, p);
const c = JSON.parse(fs.readFileSync(P('stardust/.work/content.json'), 'utf8'));
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const att = (s) => esc(s).replace(/"/g, '&quot;');
const img = (src) => 'assets/img/' + path.basename(decodeURIComponent(src)).replace(/ /g, '_');

const SVG = {
  chev: '<svg class="chev" xmlns="http://www.w3.org/2000/svg" width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden="true"><path d="M5.99987 5.29238L10.5999 0.692383L11.3076 1.40013L5.99987 6.70788L0.692117 1.40013L1.39987 0.692382L5.99987 5.29238Z" fill="black"/></svg>',
  search: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M18.6887 19.75L17.1437 18.205C16.1537 17.1888 15.7825 16.3 15.6512 15.655C15.52 14.98 15.6588 14.6012 15.6588 14.6012L19.7463 18.6887L18.685 19.75H18.6887ZM8.3125 16.375C3.865 16.375 0.25 12.7563 0.25 8.3125C0.25 3.86875 3.865 0.25 8.3125 0.25C12.76 0.25 16.375 3.86875 16.375 8.3125C16.375 12.7563 12.76 16.375 8.3125 16.375ZM8.3125 1.75C4.69375 1.75 1.75 4.69375 1.75 8.3125C1.75 11.9312 4.69375 14.875 8.3125 14.875C11.9312 14.875 14.875 11.9312 14.875 8.3125C14.875 4.69375 11.9312 1.75 8.3125 1.75Z" fill="black"/></svg>',
  more: '<svg xmlns="http://www.w3.org/2000/svg" width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true"><path d="M5.29238 5.99525L0.692383 1.39525L1.40013 0.6875L6.70788 5.99525L1.40013 11.303L0.692383 10.5953L5.29238 5.99525Z" fill="#4053FC"/></svg>',
  prev: '<svg xmlns="http://www.w3.org/2000/svg" width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true"><path d="M6.00013 11.3076L0.692383 5.99989L6.00013 0.692139L6.70788 1.39989L2.10788 5.99989L6.70788 10.5999L6.00013 11.3076Z" fill="black"/></svg>',
  next: '<svg xmlns="http://www.w3.org/2000/svg" width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true"><path d="M5.29238 5.99525L0.692383 1.39525L1.40013 0.6875L6.70788 5.99525L1.40013 11.303L0.692383 10.5953L5.29238 5.99525Z" fill="black"/></svg>',
  cc: '<svg class="footer-legal__logo" xmlns="http://www.w3.org/2000/svg" width="67" height="50" viewBox="0 0 67 50" fill="none" aria-hidden="true"><path d="M0.369199 25.4004C0.369199 10.1611 11.4043 0 25.3139 0C30.9958 0 35.8799 1.80482 40.0259 4.47768V11.2965C36.0786 8.22028 31.4649 5.81635 25.3797 5.81635C15.4173 5.81635 7.18955 13.1671 7.18955 25.3332C7.18955 36.2308 14.4775 44.4511 26.5809 44.4511C31.5307 44.4511 36.1443 43.2499 39.7539 40.1064C38.6185 37.5665 38.0149 34.7592 38.0149 31.7486C38.0149 20.7838 45.7063 13.433 55.8016 13.433C59.2125 13.433 62.6892 14.1696 66.3003 16.2404V22.0567C62.6234 19.6498 59.6786 18.6473 56.2005 18.6473C48.9797 18.6473 44.5663 23.8615 44.5663 31.7486C44.5663 39.6357 48.9797 44.7843 56.2005 44.7843C59.6771 44.7843 62.6189 43.9147 66.3003 41.7782V46.9925C62.7564 49.2664 59.2125 49.9985 55.8016 49.9985C51.055 49.9985 46.7088 48.3267 43.631 45.5208V40.2408H42.8944C40.0199 45.9915 33.3982 50 24.9703 50C10.732 50 0.366211 40.2408 0.366211 25.4019L0.369199 25.4004Z" fill="white"/></svg>',
  tkArrow: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M12.0788 7.5H0V6.5H12.0788L6.2865 0.70775L7 0L14 7L7 14L6.2865 13.2923L12.0788 7.5Z" fill="#040100"/></svg>',
};

// ── header partial ──
const GW = { 1: 172, 2: 350, 3: 537, 4: 700 };
const megaItem = (it, ctx) => {
  if (it.type === 'intro') {
    if (it.form) {
      return `<li class="mega__intro mega__intro--3col mega__find"><form action="https://www.cliffordchance.com/people_and_places/people.html" method="GET"><label for="query_nav">Search people</label><input type="text" id="query_nav" name="query_nav" placeholder="Enter name" autocomplete="off" required><input type="hidden" name="_charset" value="UTF-8"><input type="hidden" name="isfhp" value="true"><label class="mega__find-label-submit" for="submit_search_nav" style="display:none">Submit search</label><input type="submit" id="submit_search_nav" name="submit_search_nav" value="Search"></form></li>`;
    }
    const extra = it.p ? `<div class="mega__tools"><p>${esc(it.p)}</p><ul>${(it.links || []).map((l) => `<li><a href="${att(l.href)}">${SVG.tkArrow} ${esc(l.text)}</a></li>`).join('')}</ul></div>` : '';
    return `<li class="mega__intro${/3col/.test(it.cls || '') ? ' mega__intro--3col' : ''}">${esc(it.text)}${extra}</li>`;
  }
  if (it.type === 'group') {
    const vis = it.items.filter((x) => !x.visit);
    if (!vis.length) {
      // A label-less group with no child links (live: client-portal/unsubscribe-form, added after the home gate):
      // an empty column at desktop (0-height link, 0-height list, 16px rule), drawer entry + "Visit this section" on mobile.
      const visit = it.items.map((x) => `<li class="nav-visit-item"><a class="nav-visit" href="${att(x.href)}">${esc(x.text)}</a></li>`).join('');
      return `<li class="mega__group mega__group--empty" style="order: ${ctx.order(it)}; --gw: 206px"><a href="${att(it.href)}">${esc(it.text)}${SVG.chev}</a><ul>${visit}</ul></li>`;
    }
    const cols = Math.max(1, Math.ceil(vis.length / 8));
    const kids = vis.map((x, i) => `<li${i > 0 && i % ctx.rows === 0 ? ' class="col-break"' : ''}><a href="${att(x.href)}">${esc(x.text)}</a></li>`).join('');
    const visit = it.items.filter((x) => x.visit).map((x) => `<li class="nav-visit-item"><a class="nav-visit" href="${att(x.href)}">${esc(x.text)}</a></li>`).join('');
    return `<li class="mega__group mega__group--${cols}" style="order: ${ctx.order(it)}; --cols: ${cols}; --gw: ${GW[cols] || 175 * cols}px"><a href="${att(it.href)}">${esc(it.text)}${SVG.chev}</a><ul>${kids}${visit}</ul></li>`;
  }
  if (it.type === 'visit') return `<li class="nav-visit-item"><a class="nav-visit" href="${att(it.href)}">${esc(it.text)}</a></li>`;
  return '';
};
// Live header drift since the home gate (2026-12-07 re-sync): the site's header now carries a fourth Client Portal
// group — an unlabelled link to /client-portal/unsubscribe-form.html with a chevron and a single "Visit this section"
// child — first in document order (li_show_children_1, inline order:4 → rightmost column). Captured from the live
// header at 360 + 1440 (stardust/.work/hdrfix/); merged here so the content model stays the home extract.
const CP_UNSUB = 'https://www.cliffordchance.com/client-portal/unsubscribe-form.html';
const cp = c.nav.find((n) => n.text === 'Client Portal');
if (!cp || !cp.l2) throw new Error('Client Portal nav item not found');
if (!cp.l2.items.some((x) => x.href === CP_UNSUB)) {
  const at = cp.l2.items.findIndex((x) => x.type === 'group');
  cp.l2.items.splice(at, 0, { type: 'group', cls: 'li_show_children li_show_children_1', text: '', href: CP_UNSUB, items: [{ text: 'Visit this section', href: CP_UNSUB, visit: true, cls: 'nav1' }] });
}
const navItems = c.nav.map((n) => {
  if (n.text === 'Search') {
    return `<li class="nav-search"><a href="#">${SVG.search}Search</a></li>`;
  }
  if (!n.l2) return `<li><a href="${att(n.href)}">${esc(n.text)}</a></li>`;
  const groups = n.l2.items.filter((x) => x.type === 'group');
  const ctx = { rows: 0, order: (g) => groups.length - groups.indexOf(g) };
  ctx.rows = Math.max(1, ...n.l2.items.filter((x) => x.type === 'group').map((g) => { const k = g.items.filter((x) => !x.visit).length; return k ? Math.ceil(k / Math.ceil(k / 8)) : 1; }));
  return `<li><a class="has-panel" href="${att(n.href)}" aria-haspopup="true">${esc(n.text)}${SVG.chev}</a><ul class="mega" style="--h: ${n.l2.h}px">${n.l2.items.map((it) => megaItem(it, ctx)).join('')}</ul></li>`;
}).join('\n          ');

const header = `<header class="site-header" id="header_main">
  <div class="page_container">
    <div class="site-header__bar">
      <form class="site-search" action="https://www.cliffordchance.com/search.html" method="GET" role="search">
        <label for="headersearchformQuery" class="visually-hidden">Search Keywords</label>
        <input id="headersearchformQuery" type="text" name="query" placeholder="Type to search">
        <input type="hidden" name="_charset_" value="UTF-8">
        <input type="submit" value="Search">
      </form>
      <a class="skip-link" href="#startcontent">Skip to main content</a>
      <h1 class="site-header__brand"><a href="https://www.cliffordchance.com" aria-label="Site header logo"><img src="assets/img/CC_Logo_Main.png" alt="Clifford Chance" width="2846" height="345"></a></h1>
      <nav class="nav-primary">
        <ul>
          ${navItems}
        </ul>
      </nav>
      <nav class="nav-show">
        <a href="#" class="nav-show__search">${SVG.search} Show Search bar</a>
        <a href="#" class="nav-show__menu" aria-expanded="false">Show nav bar</a>
      </nav>
    </div>
  </div>
</header>`;

// ── log-in strip partial ──
const login = `<section class="login-strip" aria-label="Client log in">
  <div class="page_container">
    <h2 class="login-strip__toggle"><a href="#" aria-expanded="false"><span>Log in</span></a></h2>
    <ul class="login-strip__tools">
${c.tk.map((t) => `      <li><a href="${att(t.href)}"><strong>${esc(t.strong)}</strong><br>${esc(t.rest)} ${SVG.tkArrow}</a></li>`).join('\n')}
    </ul>
    <div class="login-strip__signin">
      <form action="https://www.cliffordchance.com/client-portal.html" method="GET">
        <label for="cp-username">Username&nbsp;</label><input id="cp-username" type="text" name="username">
        <label for="cp-password">Password&nbsp;</label><input id="cp-password" type="password" name="password">
        <label><input type="checkbox" name="remember"> Remember me</label>
        <input type="submit" value="Sign In">
      </form>
    </div>
  </div>
</section>`;

// ── footer partial ──
const footer = `<footer class="site-footer" id="footer_main">
  <div class="footer-news">
    <div class="page_container">
      <h2><a href="https://www.cliffordchance.com/about_us/media_centre.html">News</a></h2>
      <ul class="footer-news__list">
${c.news.map((n) => `        <li><a href="${att(n.href)}"><span class="footer-news__title">${esc(n.title)}</span><br> ${esc(n.body)}</a></li>`).join('\n')}
      </ul>
    </div>
  </div>
  <div class="page_container footer-legal">
    ${SVG.cc}
    <ul class="footer-legal__links">
${c.footer.map((f) => `      <li><a href="${att(f.href)}">${esc(f.text)}</a></li>`).join('\n')}
    </ul>
    <p class="footer-legal__copy">© 2026 Clifford Chance</p>
    <ul class="footer-legal__social">
${c.social.map((s) => `      <li><a href="${att(s.href)}">${esc(s.text)}</a></li>`).join('\n')}
    </ul>
  </div>
</footer>`;

const finder = `<div class="page_container">
  <div class="site-finder">
    <form action="https://www.cliffordchance.com/search-2019.html" method="GET">
      <fieldset>
        <legend>All</legend>
        <label class="finder-sector-label" for="tags_sector_form">Choose a sector</label>
        <select id="tags_sector_form" name="contenttype">
          <option value="All">All</option>
          <option value="/content/cliffordchance/people_and_places/people">People</option>
          <option value="/content/cliffordchance/expertise">Expertise</option>
          <option value="/content/cliffordchance/briefings">Publications</option>
          <option value="/content/cliffordchance/client-portal/alerters">Alerters</option>
          <option value="/content/cliffordchance/news/news">News</option>
          <option value="/content/cliffordchance/people_and_places/people/offices">Offices</option>
          <option value="/content/cliffordchance/insights/thought_leadership">Thought Leadership</option>
        </select>
      </fieldset>
      <label class="finder-label" for="query_form">Keywords</label>
      <input id="query_form" class="finder-query" type="text" name="query" placeholder="Start typing your keyword search terms" autocomplete="off" required>
      <input type="hidden" name="_charset_" value="UTF-8">
      <label class="finder-label" for="input_home_4_submit_form">Submit search</label>
      <input id="input_home_4_submit_form" type="submit" name="input_home_4_submit" value="Search">
    </form>
  </div>
</div>`;
fs.writeFileSync(P('stardust/prototypes/shared/header.html'), header + '\n' + finder + '\n');
fs.writeFileSync(P('stardust/prototypes/shared/login.html'), login + '\n');
fs.writeFileSync(P('stardust/prototypes/shared/footer.html'), footer + '\n');

// ── home page ──
const heroSlides = c.hero.map((h, i) => `        <article class="hero__slide"${i ? ' aria-hidden="false"' : ''}>
          <img src="${img(h.img)}" alt="${att(h.alt)}"${i ? ' loading="eager"' : ''}>
          <div class="hero__text">
            <h2>${esc(h.h2)}</h2>
            ${h.p ? `<p>${esc(h.p)}</p>` : ''}
            <a class="btn-pill" href="${att(h.href)}">Find out more</a>
          </div>
        </article>`).join('\n');
const heroDots = c.hero.map((h, i) => `<li><button type="button"${i === 0 ? ' class="selected" aria-current="true"' : ''} aria-label="Header Carousel List Icons">${i}</button></li>`).join('');

const card = (t) => `          <article class="tl-card">
            <img src="${img(t.img)}" alt="${att(t.alt)}" width="534" height="282">
            <div class="tl-card__text">
              <h2><span>${esc(t.h2)}</span></h2>
              <p>${esc(t.p)}</p>
              <a class="btn-pill" href="${att(t.href)}" title="${att(t.title)}">Find out more${t.more ? `<span class="more-hidden" style="display:none"> ${esc(t.more)}</span>` : ''}</a>
            </div>
          </article>`;
const groups = [c.tl.slice(0, 3), c.tl.slice(3, 6)].map((g) => `        <div class="tl__group">\n${g.map(card).join('\n')}\n        </div>`).join('\n');

const page = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clifford Chance | Global Law Firm</title>
  <meta name="description" content="${att(c.meta.desc)}">
  <meta property="og:title" content="Clifford Chance | Global Law Firm">
  <link rel="stylesheet" href="shared/base.css">
  <link rel="stylesheet" href="shared/chrome.css">
  <link rel="stylesheet" href="home-html-proposed.css">
</head>
<body>
${header}
${finder}

<section class="hero" aria-label="Featured">
  <div class="page_container">
    <div class="hero__viewport">
      <div class="hero__track">
${heroSlides}
      </div>
      <ul class="hero__dots">${heroDots}</ul>
      <button type="button" class="hero__arrow hero__arrow--prev" aria-label="Move carousel left"></button>
      <button type="button" class="hero__arrow hero__arrow--next" aria-label="Move carousel right"></button>
    </div>
    <div class="hero__title"><h2>Clifford Chance</h2></div>
  </div>
</section>

<main id="main_content">
  <div class="main-gap"></div>
  <section class="intro">
    <div class="intro__inner">
      <div class="intro__block"><h1>Creating advantage for your business drives everything we do</h1></div>
      <div class="intro__block"><h2 class="intro__lede">We combine deep legal and commercial intelligence to grow, transform, protect and defend your business across every critical moment.</h2></div>
      <div class="intro__more"><a href="https://www.cliffordchance.com/about_us.html">Find out more</a> ${SVG.more}</div>
    </div>
  </section>

  <section class="tl" aria-labelledby="tl-title">
    <h2 id="tl-title">Thought Leadership</h2>
    <nav class="tl__pager"><ul><li><a class="selected" href="#" aria-label=""><span style="display:none">0</span></a></li><li><a href="#" aria-label=""><span style="display:none">1</span></a></li></ul><img src="assets/img/arrow_up.png" width="37" height="17" alt=""></nav>
    <div class="tl__viewport">
      <div class="tl__track" style="--pages: 2">
${groups}
      </div>
    </div>
    <a class="tl__arrow tl__arrow--prev" href="#">${SVG.prev}</a>
    <a class="tl__arrow tl__arrow--next" href="#">${SVG.next}</a>
  </section>
  <div class="share" style="display:none">
    <ul>
      <li><a href="https://twitter.com/intent/tweet?text=Clifford%20Chance&amp;url=http%3A%2F%2Fwww.cliffordchance.com%2Fhome.html" target="_blank"><img src="assets/img/Logo-X_Corp.png" width="40" height="40" alt="Share on Twitter"></a></li>
      <li><a href="http://www.linkedin.com/shareArticle?mini=true&amp;url=http%3A%2F%2Fwww.cliffordchance.com%2Fhome.html" target="_blank"><img src="assets/img/hublinkedin.png" width="40" height="40" alt="Share on LinkedIn"></a></li>
      <li><a href="mailto:%20?subject=Clifford%20Chance&amp;body=http%3A%2F%2Fwww.cliffordchance.com%2Fhome.html"><img src="assets/img/hubemail.png" width="40" height="40" alt="Share via email"></a></li>
    </ul>
    <a href="#" title="back to top"><img src="assets/img/hubbacktotop.png" width="40" height="40" alt="Back to top"></a>
  </div>
</main>

${login}

${footer}
<script src="shared/chrome.js" defer></script>
<script src="home-html-proposed.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(P('stardust/prototypes/home-html-proposed.html'), page);
console.log('built', page.length, 'bytes');
