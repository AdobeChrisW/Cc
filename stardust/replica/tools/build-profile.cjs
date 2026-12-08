// Assemble the profile archetype prototype (people-and-places-people-lawyers-ae-nader-koudsi-html)
// from the captured rendered page (verbatim text + hrefs only — markup is re-authored here) and the
// gated shared chrome partials (imported unchanged; page-level chrome deltas are noted inline).
// Writes: stardust/prototypes/people-and-places-people-lawyers-ae-nader-koudsi-html-proposed.html
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const P = (p) => path.join(ROOT, p);
const SLUG = 'people-and-places-people-lawyers-ae-nader-koudsi-html';
const src = fs.readFileSync(P(`stardust/current/pages/${SLUG}.html`), 'utf8');
const meta = JSON.parse(fs.readFileSync(P(`stardust/current/pages/${SLUG}.json`), 'utf8'));
const shared = (f) => fs.readFileSync(P(`stardust/prototypes/shared/${f}`), 'utf8').trim();

const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const att = (s) => esc(s).replace(/"/g, '&quot;');
const text = (h) => decode(h.replace(/<br\s*\/?>/gi, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const between = (s, a, b, from = 0) => { const i = s.indexOf(a, from); if (i < 0) throw new Error('missing ' + a); const j = s.indexOf(b, i + a.length); return s.slice(i + a.length, j); };

const main = between(src, 'id="section_main"', 'id="section_tkosp"');
const marquee = between(src, 'id="header_marquee"', '</header>');

// ---- marquee
const name = text(between(marquee, '<h2', '</h2>').replace(/^[^>]*>/, ''));
const role = text(between(marquee, '<h3', '</h3>').replace(/^[^>]*>/, ''));
const photoAlt = decode((marquee.match(/id="img_profile"[^>]*alt="([^"]*)"/) || [])[1] || name);

// ---- main column
const langTitle = text(between(main, 'section_language_title"', '</section>').replace(/^[^>]*>/, ''));
const langNames = text(between(main, 'section_language_names"', '</section>').replace(/^[^>]*>/, ''));
const summary = text(between(main, '<h3>', '</h3>'));
const tabs = [...between(main, 'ul_article_greytabs_generic', '</ul>').matchAll(/<a class="([^"]*)" href="([^"]*)">([\s\S]*?)<\/a>/g)]
  .map((m) => ({ cls: m[1], href: m[2], label: text(m[3]) }));

function results(block) {
  if (!/class="ul_searchlist"/.test(block)) return [];
  return block.split(/<li[\s>]/).slice(1).map((li) => {
    const tags = [...li.matchAll(/<span class="span_tag"[^>]*>([\s\S]*?)<\/span>/g)].map((m) => text(m[1]));
    const href = decode(li.match(/<\/span>\s*<a [^>]*?href="([^"]*)"/)[1]);
    const title = text(li.match(/<strong[^>]*>([\s\S]*?)<\/strong>/)[1]);
    const desc = text(li.match(/<p[^>]*>([\s\S]*?)<\/p>/)[1]);
    const time = text(li.match(/<time[^>]*>([\s\S]*?)<\/time>/)[1]);
    const controls = [...li.matchAll(/<a class="(a_searchresults_[a-z]+)[^"]*" href="([^"]*)">([\s\S]*?)<\/a>/g)].map((m) => ({ kind: m[1].replace('a_searchresults_', ''), href: decode(m[2]), label: text(m[3]) }));
    return { tags, href, title, desc, time, controls };
  });
}
const blocks = [];
const reBlock = /<h3 id="(h3_header[a-z]+)"([^>]*)>([\s\S]*?)<\/h3>\s*<div id="(div_profile_[a-z]+)"[^>]*>([\s\S]*?)<\/div>\s*<a ([^>]*class="arrow_right"[^>]*)>([\s\S]*?)<\/a>/g;
const attr = (a, n) => decode((a.match(new RegExp('\\b' + n + '="([^"]*)"')) || [])[1] || '');
const isHidden = (a) => /display:\s*none/.test(a);
let m;
while ((m = reBlock.exec(main))) blocks.push({ id: m[1], headingHidden: isHidden(m[2]), heading: text(m[3]), list: m[4], items: results(m[5]), moreId: attr(m[6], 'id'), moreHref: attr(m[6], 'href'), moreHidden: isHidden(m[6]), more: text(m[7]) });
const news = blocks.filter((b) => b.id === 'h3_headernews');
const pubs = blocks.filter((b) => b.id !== 'h3_headernews');

// ---- contact card
const card = between(main, 'section_contactandpersonal', '</ul>');
const contactTitle = text(between(card, '<h2>', '</h2>'));
const contacts = [...card.matchAll(/<li([^>]*)>([\s\S]*?)<\/li>/g)].map((mm) => {
  const bg = (mm[1].match(/background-image:\s*url\(([^)]*)\)/) || [])[1] || '';
  const a = mm[2].match(/<a href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/);
  const lead = (mm[2].match(/<span class="utils_black">([\s\S]*?)<\/span>/) || [])[1];
  return { bg, href: a ? decode(a[1]) : null, title: a ? decode((a[2].match(/title="([^"]*)"/) || [])[1] || '') : '', label: text(a ? a[3] : mm[2]), lead: lead ? text(lead) : null };
});
// Live renders the first four rows; the captured "Practice area" row (an unresolved data-sly-test template row) is not in
// the live DOM at gate time (content-diff: no source node) — dropped.
const KINDS = ['office', 'phone', 'email', 'languages', 'practice'];

// ---- render
const tagList = (tags) => `<span class="result__tags" hidden>${tags.map((t) => `<span class="result__tag">${esc(t)}</span>`).join('')}</span>`;
const ctl = (c) => `<a class="result__${c.kind}" href="${att(c.href)}">${esc(c.label)}</a>`;
const item = (r) => `          <li class="result">
            ${tagList(r.tags)}
            <a class="result__link" href="${att(r.href)}">
              <h5 class="result__title"><span>${esc(r.title)}</span></h5>
              <p class="result__desc">${esc(r.desc)}</p>
            </a>
            <time class="result__date">${esc(r.time)}</time>
            <div class="result__controls" hidden>${r.controls.map(ctl).join(' ')}</div>
          </li>`;
const block = (b) => `        <h3 class="profile-panel__heading" id="${b.id}"${b.headingHidden ? ' hidden' : ''}>${esc(b.heading)}</h3>
        <div class="profile-panel__list" id="${b.list}">${b.items.length ? `
          <ul class="results">
${b.items.map(item).join('\n')}
          </ul>
        ` : ''}</div>
        <a class="profile-panel__more" id="${b.moreId}" href="${att(b.moreHref)}"${b.moreHidden ? ' hidden' : ''}>${esc(b.more)}</a>`;

const panelId = (cls) => cls === 'section_relevantexperince' ? 'panel-experience' : 'panel-publications';
const tabsHtml = tabs.map((t, i) => `        <li${i === 0 ? ' class="activeTab"' : ''}><a href="${att(t.href)}" data-panel="${panelId(t.cls)}"${i === 0 ? ' aria-current="true"' : ''}>${esc(t.label)}</a></li>`).join('\n');

const contactHtml = contacts.slice(0, 4).map((c, i) => `            <li class="contact-card__item contact-card__item--${KINDS[i] || 'item'}"${i > 3 ? ' hidden' : ''}>${c.lead ? `<span>${esc(c.lead)}</span> ` : ''}${c.href ? `<a href="${att(c.href)}"${c.title ? ` title="${att(c.title)}"` : ''}>${esc(c.label)}</a>` : esc(c.label)}</li>`).join('\n');
// The contact icons are the page's own inline SVG data URIs — emitted as per-kind CSS custom properties.
const iconVars = contacts.slice(0, 4).map((c, i) => `--icon-${KINDS[i] || 'item'}: url("${c.bg.replace(/"/g, '%22')}");`).join(' ');

// Chrome: the shared, gated header is imported unchanged except the page's own "current section" state
// (live: People & places link carries the section-search href and class="selected"); styled in the page CSS.
const navHref = 'https://www.cliffordchance.com/people_and_places.html?_charset_=UTF-8&amp;fname=&amp;lname=&amp;tags=all&amp;tags=all&amp;office=all&amp;query=&amp;x=0&amp;y=0#partners';
let header = shared('header.html');
const before = header;
header = header.replace('<a class="has-panel" href="https://www.cliffordchance.com/people_and_places.html"', `<a class="has-panel is-current" href="${navHref}"`);
if (header === before) throw new Error('header: People & places anchor not found');
// The shared footer partial carries home's "News" strip (div.footer-news) — home page content, absent from the
// profile template's live footer (footer#footer_main > .page_container only). Dropped for this page; back-port note:
// move div.footer-news out of shared/footer.html into the home prototype.
function dropDiv(html, open) {
  const i = html.indexOf(open); if (i < 0) throw new Error('footer: ' + open + ' not found');
  const re = /<div\b|<\/div>/g; re.lastIndex = i; let d = 0, mm;
  while ((mm = re.exec(html))) { d += mm[0] === '</div>' ? -1 : 1; if (d === 0) return html.slice(0, i) + html.slice(re.lastIndex).replace(/^\s*\n/, ''); }
  throw new Error('footer: unbalanced');
}
const footer = dropDiv(shared('footer.html'), '<div class="footer-news">');
const home = fs.readFileSync(P('stardust/prototypes/home-html-proposed.html'), 'utf8');
const finder = home.slice(home.indexOf('</header>') + '</header>'.length, home.indexOf('<section class="hero"')).trim();

const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${att(meta.description)}">
  <meta property="og:title" content="${att(meta.og.title)}">
  <meta property="og:description" content="${att(meta.og.description)}">
  <meta property="og:image" content="${att(meta.og.image)}">
  <link rel="stylesheet" href="shared/base.css">
  <link rel="stylesheet" href="shared/chrome.css">
  <link rel="stylesheet" href="${SLUG}-proposed.css">
</head>
<body>
${header}
${finder}

<section class="profile-hero" aria-label="${att(name)}">
  <div class="page_container profile-hero__inner">
    <div class="profile-hero__media">
      <img class="profile-hero__photo" src="assets/img/625153-half.png" width="600" height="500" alt="${att(photoAlt)}">
    </div>
    <div class="profile-hero__title">
      <h2>${esc(name)}</h2>
      <h3>${esc(role)}</h3>
    </div>
  </div>
</section>

<main id="section_main" class="page_container profile">
  <a id="startcontent" class="profile__start"></a>
  <div class="profile__container">
  <div class="profile__section section">
  <article class="profile__body">
    <div class="profile__main">
      <p class="profile__lang-title" hidden>${esc(langTitle)}</p>
      <p class="profile__lang-names" hidden>${esc(langNames)}</p>
      <div class="profile__summary"><h3>${esc(summary)}</h3></div>
      <ul class="profile-tabs" role="list">
${tabsHtml}
      </ul>
      <div class="profile-panel" id="panel-experience">
${news.map(block).join('\n')}
      </div>
      <div class="profile-panel" id="panel-publications" hidden>
${pubs.map(block).join('\n')}
      </div>
    </div>
    <aside class="profile__aside">
      <div class="contact-card">
        <h2>${esc(contactTitle)}</h2>
        <ul>
${contactHtml}
        </ul>
      </div>
    </aside>
  </article>
  </div>
  </div>
</main>

${shared('login.html')}

${footer}
<script src="shared/chrome.js" defer></script>
<script src="${SLUG}-proposed.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(P(`stardust/prototypes/${SLUG}-proposed.html`), page);
// Contact icons (the page's own data-URI SVGs) go into the page CSS between generated markers.
const cssPath = P(`stardust/prototypes/${SLUG}-proposed.css`);
if (fs.existsSync(cssPath)) {
  const css = fs.readFileSync(cssPath, 'utf8');
  const gen = `/* @generated contact icons (build-profile.cjs) */\n.contact-card { ${iconVars} }\n/* @end generated */`;
  const re = /\/\* @generated contact icons[\s\S]*?\/\* @end generated \*\//;
  fs.writeFileSync(cssPath, re.test(css) ? css.replace(re, gen) : css + '\n' + gen + '\n');
}
console.log('built', page.length, 'bytes;', news[0]?.items.length, 'news,', pubs.map((b) => b.items.length).join('/'), 'pubs,', contacts.length, 'contacts,', tabs.length, 'tabs');
