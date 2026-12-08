// Assemble the listing archetype prototype (people directory) from a verbatim content model.
// Content source: stardust/.work/listing/people-default.html (clean-cache server HTML of the inventory URL
// people_and_places/people/lawyers.html -> 301 people.html, fetched 2026-12-07; the extract-time
// capture held a cache-poisoned tab state). Visible hrefs the live page script rewrites (pager,
// page-size options, the current nav item) come from the source-spec capture
// (stardust/replica/spec/people-and-places-people-lawyers-html-1440.json), never from the
// server echo of a foreign query string.
// Shared chrome (header+finder, login strip, footer) is imported verbatim from stardust/prototypes/shared/.
// Writes: stardust/prototypes/people-and-places-people-lawyers-html-proposed.html
const fs = require('fs');
const path = require('path');
const cheerio = require('/app/node_modules/cheerio');
const ROOT = path.resolve(__dirname, '../../..');
const P = (p) => path.join(ROOT, p);
const $ = cheerio.load(fs.readFileSync(P('stardust/.work/listing/people-default.html'), 'utf8'));
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const att = (s) => esc(s).replace(/"/g, '&quot;');
const ws = (s) => String(s ?? '').replace(/[ \t\n\r\f]+/g, ' ').trim();
const SITE = 'https://www.cliffordchance.com';
const abs = (u) => (/^https?:/.test(u) ? u : SITE + u);

// ── finder aside ──
const opts = (sel) => $(sel).find('option').map((i, o) => `<option value="${att($(o).attr('value'))}">${esc(ws($(o).text()))}</option>`).get().join('');
const az = $('ul.browse-people li a').map((i, a) => `<li><a href="${att($(a).attr('href'))}" title="${att(ws($(a).text()))}">${esc(ws($(a).text()))}</a></li>`).get().join('');
const valid = $('#fname');
const pattern = att(valid.attr('pattern'));
const vtitle = att(valid.attr('data-thistitle'));
const aside = `<aside class="finder" id="aside_main">
      <h1 class="finder__title">${esc(ws($('#h1_peoplesearch').text()))}</h1>
      <form id="peoplesearchform" action="${att($('#peoplesearchform').attr('action'))}" method="GET">
        <input type="hidden" name="_charset_" value="UTF-8">
        <label for="fname">First name</label>
        <input type="text" name="fname" id="fname" autocomplete="off" pattern="${pattern}" data-thistitle="${vtitle}">
        <label for="lname">Surname</label>
        <input type="text" name="lname" id="lname" autocomplete="off" pattern="${pattern}" data-thistitle="${vtitle}">
        <label for="industry">Sectors</label>
        <select id="industry" name="tags">${opts('#industry')}</select>
        <label for="location">Offices</label>
        <select id="location" name="office">${opts('#location')}</select>
        <input class="finder__submit" type="image" width="125" height="25" src="assets/img/search_submit_briefings.png" alt="Search">
        <div class="atoz">
          <p>${esc(ws($('.atozheading p').text()))}</p>
          <ul>${az}</ul>
        </div>
      </form>
    </aside>`;

// ── result tabs + panels ──
const VIEW = { partnerscontent: 'partnersview', counselscontent: 'counselsview', lawyerscontent: 'lawyersview', otherscontent: 'othersview' };
const ACTIVE = 'partnerscontent'; // the tab the live page shows on load (source-spec 1440/360)
const q = (view, page) => `?_charset_=UTF-8&amp;${view}=true&amp;page=${page}`;
const tabs = $('#menu > li > a').map((i, a) => {
  const $a = $(a);
  const panel = ['partnerscontent', 'counselscontent', 'lawyerscontent', 'otherscontent'][i];
  const label = ws($a.clone().children().remove().end().text());
  const count = ws($a.find('span').text());
  const on = panel === ACTIVE;
  return `<li><a class="results__tab results__tab--${i + 1}${on ? ' pageColour_bg utils_white' : ''}" href="${att($a.attr('href'))}" id="${att($a.attr('id'))}" aria-controls="${panel}">${esc(label)} <span${on ? ' class="utils_white"' : ''}>${esc(count)}</span></a></li>`;
}).get().join('\n        ');

const person = ($art, local) => {
  const $img = $art.children('a').first().find('img');
  const href = $art.children('a').first().attr('href');
  const ttl = $art.children('a').first().attr('title');
  const src = $img.attr('src');
  const id = (/profiles\/\d+\/([^/]+)\//.exec(src) || [])[1];
  const imgSrc = local && id ? `assets/img/people/${id}` : abs(src);
  const $h = $art.find('h1 a');
  const role = ws($h.find('span').text());
  const name = ws($h.clone().children().remove().end().text());
  const detail = ws($art.find('p.detail').text());
  const profile = $art.find('p.p_contact_link a');
  const ps = $art.children('p').not('.detail').not('.p_contact_link');
  const rows = ps.map((i, p) => {
    const $p = $(p);
    if (($p.attr('style') || '').includes('display: none')) return `<p class="person__tags" hidden>${esc(ws($p.text()))}</p>`;
    const a = $p.children('a').first();
    if (a.length && a.attr('href').startsWith('mailto:')) return `<p><a href="${att(a.attr('href'))}">${esc(ws(a.text()))}</a></p>`;
    if (a.length) {
      const lab = ws(a.find('span').text());
      const txt = ws(a.clone().children().remove().end().text());
      return `<p><a href="${att(a.attr('href'))}" title="${att(a.attr('title'))}"><span class="person__label">${esc(lab)} </span>${esc(txt)}</a></p>`;
    }
    const lab = ws($p.find('span').text());
    const txt = ws($p.clone().children().remove().end().text());
    if (!lab && !txt) return '';
    return `<p><span class="person__label">${esc(lab)} </span>${esc(txt)}</p>`;
  }).get().filter(Boolean).join('\n            ');
  return `<article class="person">
            <a class="person__photo" href="${att(href)}" title="${att(ttl)}"><img src="${att(imgSrc)}" alt="${att($img.attr('alt'))}" width="168" height="140"${local ? '' : ' loading="lazy"'}></a>
            <h1 class="person__name"><a href="${att(href)}" title="${att($h.attr('title'))}">${esc(name)} <span>${esc(role)}</span></a></h1>
            <p class="person__detail">${esc(detail)}</p>
            <p class="person__profile"><a href="${att(profile.attr('href'))}">${esc(ws(profile.text()))}</a></p>
            ${rows}
          </article>`;
};

const pager = ($foot, view) => {
  const items = $foot.find('ul > li').map((i, li) => {
    const $li = $(li);
    const a = $li.children('a').first();
    if (!a.length) return `<li class="pager__gap">${esc(ws($li.text()))}</li>`;
    const label = ws(a.clone().children().remove().end().text());
    const hidden = ws(a.find('span').text());
    const page = (/page=(\d+)/.exec(a.attr('href') || '') || [])[1];
    const href = a.attr('href') === '#' || !page ? '#' : q(view, page);
    if (a.hasClass('a_previous_next')) return `<li><a class="pager__step" href="${href}">${esc(label)} <span hidden>${esc(hidden)}</span></a></li>`;
    return `<li${$li.hasClass('activeTab') ? ' class="is-active"' : ''}><a href="${href}">${esc(label)}</a></li>`;
  }).get().join('');
  return `<nav class="pager"><ul>${items}</ul></nav>`;
};

const panels = Object.keys(VIEW).map((id) => {
  const $s = $('#' + id);
  const on = id === ACTIVE;
  const $hp = $s.find('header.header_results p').first();
  const spans = $hp.find('span').map((i, s) => ws($(s).text())).get();
  const selId = $s.find('header.header_results select').attr('id');
  const sizes = $s.find('header.header_results select option').map((i, o) => {
    const n = (/pageitems=(\d+)/.exec($(o).attr('value')) || [])[1];
    return `<option value="?_charset_=UTF-8&amp;pageitems=${n}">${esc(ws($(o).text()))}</option>`;
  }).get().join('');
  const people = $s.find('article.article_result').map((i, a) => person($(a), on)).get().join('\n          ');
  return `<section class="results__panel" id="${id}"${on ? '' : ' hidden'}>
        <div class="results__list" id="${att($s.find('.tabContent').attr('id'))}">
          <header class="results__head">
            <p>Results <span>${esc(spans[0])}</span> of <span>${esc(spans[1])}</span></p>
            <label class="results__size-label" for="${att(selId)}">Search results per page</label>
            <select id="${att(selId)}" name="pageitems">${sizes}</select>
          </header>
          ${people}
          ${pager($s.find('.resultListFooter').first(), VIEW[id])}
        </div>
      </section>`;
}).join('\n      ');

const main = `<main id="section_main" class="page_container people">
  <div class="people__lead"></div>
  <div class="people-dir section">
    <article class="people-dir__intro" hidden>
      <h2>${esc(ws($('#article_main h2').text()))}</h2>
      <h3>${esc(ws($('#article_main h3').text()))}</h3>
    </article>
    ${aside}
    <section class="results" id="section_results">
      <ul class="results__tabs" id="menu">
        ${tabs}
      </ul>
      ${panels}
      <div class="pager pager--trailer"></div>
    </section>
  </div>
</main>`;

const marquee = `<header class="marquee" id="header_marquee">
  <div class="page_container">
    <div class="marquee__media"><img id="img_main" src="assets/img/people-and-places-2520x680.jpg" alt="People &amp; places" width="2520" height="680"></div>
    <div class="marquee__title" id="header_h2_h3"><h2>${esc(ws($('#header_h2_h3 h2').text()))}</h2></div>
  </div>
</header>`;

// ── shared chrome, verbatim; the page's current nav item carries the live state (blue, rewritten href) ──
const header = fs.readFileSync(P('stardust/prototypes/shared/header.html'), 'utf8').trim();
const NAV_FROM = '<a class="has-panel" href="https://www.cliffordchance.com/people_and_places.html" aria-haspopup="true">';
const NAV_TO = '<a class="has-panel is-current" href="https://www.cliffordchance.com/people_and_places.html?_charset_=UTF-8&amp;fname=&amp;lname=&amp;tags=all&amp;tags=all&amp;office=all&amp;query=&amp;x=0&amp;y=0#partners" aria-haspopup="true">';
if (!header.includes(NAV_FROM)) throw new Error('nav anchor not found in shared header');
const headerPage = header.replace(NAV_FROM, NAV_TO);
const login = fs.readFileSync(P('stardust/prototypes/shared/login.html'), 'utf8').trim();
// The live footer's news band is authored per page: home fills it, the people directory leaves it
// empty (live footer = legal bar only, 344px at 1440). Drop the home news block, keep the rest verbatim.
const footerShared = fs.readFileSync(P('stardust/prototypes/shared/footer.html'), 'utf8').trim();
const NEWS_A = footerShared.indexOf('  <div class="footer-news">');
const NEWS_B = footerShared.indexOf('  <div class="page_container footer-legal">');
if (NEWS_A < 0 || NEWS_B < NEWS_A) throw new Error('footer news block not found');
const footer = footerShared.slice(0, NEWS_A) + footerShared.slice(NEWS_B);

const page = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc($('title').text().trim())}</title>
  <meta name="description" content="${att($('meta[name=description]').attr('content'))}">
  <meta property="og:title" content="${att($('meta[property="og:title"]').attr('content') || $('title').text().trim())}">
  <link rel="stylesheet" href="shared/base.css">
  <link rel="stylesheet" href="shared/chrome.css">
  <link rel="stylesheet" href="people-and-places-people-lawyers-html-proposed.css">
</head>
<body>
${headerPage}

${marquee}

${main}

${login}

${footer}
<script src="shared/chrome.js" defer></script>
<script src="people-and-places-people-lawyers-html-proposed.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(P('stardust/prototypes/people-and-places-people-lawyers-html-proposed.html'), page);
console.log('built', page.length, 'bytes');
