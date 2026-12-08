/**
 * people-finder — the People directory (listing template): section marquee, the find-a-person
 * aside and the tabbed result lists with their pagers. Reconstructive decode: every row is
 * classified by content, never by index —
 *   h1                → finder (title | field labels + option lists | A–Z)
 *   h2 + h3           → hidden directory intro
 *   h2 + picture      → marquee
 *   h2                → result tab (label + count, results line | pager list)
 *   h3                → person (linked picture | name link + role, detail paragraphs)
 * Authored nodes are MOVED into the layout (EW1); unknown elements fall through a leftovers pass.
 * The result lists are the authored default (clean-cache) directory state; searching and
 * paging submit to the source's people search (dynamic feature row 4, decision D2 interim).
 *
 * @ew-exempt <option> finder selects — rebuilt from the authored option lists, which stay in the
 *   DOM (hidden) as the editable source
 * @ew-exempt <a> "See my full profile" — derived affordance, href from the person's name link
 * @ew-exempt <select> "N results per page" — derived form control
 */

const SIZES = [10, 20, 50];

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v === true ? '' : v);
  });
  children.forEach((c) => c && node.append(c));
  return node;
}

function wrap(node, className, tag = 'div') {
  const box = el(tag, { class: className });
  if (node) box.append(node);
  return box;
}

function classify(row) {
  if (row.querySelector('h1')) return 'finder';
  const h2 = row.querySelector('h2');
  if (h2 && row.querySelector('h3')) return 'intro';
  if (h2 && row.querySelector('picture, img')) return 'marquee';
  if (h2) return 'tab';
  if (row.querySelector('h3')) return 'person';
  return 'other';
}

/** all authored elements of a row, cell by cell, in order */
function items(row) {
  return [...row.children].flatMap((cell) => [...cell.children]);
}

function buildMarquee(row) {
  const picture = row.querySelector('picture') || row.querySelector('img');
  const img = picture?.matches('img') ? picture : picture?.querySelector('img');
  if (img) {
    img.setAttribute('loading', 'eager');
    img.setAttribute('fetchpriority', 'high');
  }
  const media = wrap(picture, 'marquee-media');
  const title = wrap(row.querySelector('h2'), 'marquee-title');
  return el('div', { class: 'marquee' }, el('div', { class: 'page-container' }, media, title));
}

function buildIntro(row) {
  const intro = el('article', { class: 'people-dir-intro', hidden: true });
  intro.append(...row.querySelectorAll('h2, h3'));
  return intro;
}

function optionQuery(a) {
  try {
    const [[name, value]] = [...new URL(a.href).searchParams.entries()];
    return {
      name, value, action: new URL(a.href).pathname, origin: new URL(a.href).origin,
    };
  } catch {
    return null;
  }
}

function buildFinder(row) {
  const aside = el('aside', { class: 'finder', id: 'aside_main' });
  const heading = row.querySelector('h1');
  aside.append(wrap(heading, 'finder-title'));
  const form = el('form', { id: 'peoplesearchform', method: 'GET' });
  form.append(el('input', { type: 'hidden', name: '_charset_', value: 'UTF-8' }));
  const textNames = ['fname', 'lname'];
  const atoz = el('div', { class: 'atoz' });
  const leftovers = [];
  const list = items(row).filter((n) => n !== heading);
  let action = null;
  let textIndex = 0;
  let sawSelect = false;
  let submitDone = false;
  for (let i = 0; i < list.length; i += 1) {
    const node = list[i];
    const next = list[i + 1];
    const azList = node.matches('p') && next?.matches('ul')
      && [...next.querySelectorAll('a')].every((a) => /^[A-Z]$/.test(a.textContent.trim()));
    if (azList) {
      atoz.append(node, next);
      i += 1;
    } else if (node.matches('p') && next?.matches('ul')) {
      const links = [...next.querySelectorAll('a')];
      const q = links.map(optionQuery).find(Boolean);
      const id = q ? `pf-${q.name}` : `pf-select-${i}`;
      if (q && !action) action = `${q.origin}${q.action}`;
      const select = el('select', { id, name: q?.name });
      links.forEach((a) => {
        const opt = optionQuery(a);
        select.append(el('option', { value: opt?.value ?? '' }, a.textContent));
      });
      next.hidden = true;
      form.append(el('label', { for: id }, node), select, next);
      sawSelect = true;
      i += 1;
    } else if (node.matches('p') && sawSelect && !submitDone) {
      // the label after the option lists: the submit button's accessible name
      submitDone = true;
      const submit = el('input', {
        class: 'finder-submit',
        id: 'pf-submit',
        type: 'image',
        width: 125,
        height: 25,
        src: `${window.hlx?.codeBasePath || ''}/blocks/people-finder/search-submit-briefings.png`,
        alt: node.textContent,
      });
      form.append(el('label', { for: 'pf-submit', class: 'visually-hidden' }, node), submit);
    } else if (node.matches('p')) {
      const name = textNames[textIndex] || `field${textIndex}`;
      textIndex += 1;
      form.append(
        el('label', { for: name }, node),
        el('input', {
          type: 'text', name, id: name, autocomplete: 'off',
        }),
      );
    } else {
      leftovers.push(node);
    }
  }
  if (!action) {
    const az = atoz.querySelector('a');
    if (az) [action] = az.href.split('?');
  }
  if (action) form.setAttribute('action', action);
  form.append(atoz, ...leftovers);
  aside.append(form);
  return aside;
}

function sizeSelect(index) {
  const id = `pf-size-${index}`;
  const select = el('select', { id, name: 'pageitems' });
  SIZES.forEach((n) => select.append(el('option', { value: `?_charset_=UTF-8&pageitems=${n}` }, `${n} results per page`)));
  return [el('label', { class: 'results-size-label', for: id }, 'Search results per page'), select];
}

function buildPager(ul) {
  const nav = el('nav', { class: 'pager', 'aria-label': 'Results pages' });
  if (!ul) return nav;
  ul.querySelectorAll('a').forEach((a) => {
    const text = a.textContent.trim();
    let page = null;
    try {
      page = new URL(a.href).searchParams.get('page');
    } catch { /* keep null */ }
    if (/^\d+$/.test(text) && page === '1') a.setAttribute('aria-current', 'page');
    else if (!/^\d+$/.test(text)) {
      a.setAttribute('rel', 'next');
      // "Next page of partners": the words after "Next" are screen-reader text, as on the
      // source; the authored text node is split in place (same characters, nothing rebuilt)
      const node = a.firstChild;
      const cut = node?.nodeType === 3 ? node.textContent.indexOf(' ') : -1;
      if (cut > 0 && !a.querySelector('.pager-sr')) {
        const tail = node.splitText(cut);
        const sr = el('span', { class: 'pager-sr', hidden: true });
        tail.replaceWith(sr);
        sr.append(tail);
      }
    }
  });
  nav.append(ul);
  return nav;
}

function buildTab(row, index) {
  const h2 = row.querySelector('h2');
  const n = index + 1;
  const panelId = `pf-panel-${n}`;
  const tab = el('a', {
    class: `results-tab results-tab-${n}`,
    href: `#/peopledirectory${n}`,
    id: `pf-tab-${n}`,
    'aria-controls': panelId,
  }, h2);
  const head = el('div', { class: 'results-head' });
  const rest = items(row).filter((node) => node !== h2);
  const pagerList = rest.find((node) => node.matches('ul'));
  rest.filter((node) => node !== pagerList).forEach((node) => head.append(node));
  head.append(...sizeSelect(n));
  const list = el('div', { class: 'results-list', id: `peopledirectory${n}` }, head);
  const panel = el('section', { class: 'results-panel', id: panelId }, list);
  return {
    tab, panel, list, pager: buildPager(pagerList),
  };
}

function buildPerson(row) {
  const article = el('article', { class: 'person' });
  const picture = row.querySelector('picture') || row.querySelector('img');
  const h3 = row.querySelector('h3');
  const nameLink = h3.querySelector('a');
  const photoLink = picture?.closest('a');
  const href = photoLink?.getAttribute('href') || nameLink?.getAttribute('href');
  const photo = el('a', { class: 'person-photo', href, title: photoLink?.getAttribute('title') });
  if (picture) {
    if (photoLink) photoLink.replaceWith(...photoLink.childNodes);
    photo.append(picture);
  }
  article.append(photo, wrap(h3, 'person-name'));
  if (href) {
    const profile = el('a', { href }, 'See my full profile');
    article.append(el('div', { class: 'person-profile' }, profile));
  }
  const details = el('div', { class: 'person-details' });
  const tags = el('div', { class: 'person-tags', hidden: true });
  items(row).forEach((node) => {
    if (node === h3 || node.contains(h3) || node.contains(picture) || node === picture) return;
    const plain = node.matches('p') && !node.querySelector('a, strong');
    (plain ? tags : details).append(node);
  });
  article.append(details);
  if (tags.children.length) article.append(tags);
  return article;
}

function activate(tabs, active) {
  tabs.forEach(({ tab, panel }) => {
    const on = tab === active;
    tab.classList.toggle('is-active', on);
    tab.setAttribute('aria-selected', on ? 'true' : 'false');
    panel.hidden = !on;
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .people')) return; // re-entrant (EW9)
  const rows = [...block.children];
  const people = el('div', { class: 'people page-container' }, el('div', { class: 'people-lead' }));
  const dir = el('div', { class: 'people-dir' });
  const results = el('section', { class: 'results', id: 'section_results' });
  const tabList = el('ul', { class: 'results-tabs', role: 'tablist' });
  const tabs = [];
  let marquee = null;
  let intro = null;
  let finder = null;
  let current = null;
  const leftovers = [];

  rows.forEach((row) => {
    const kind = classify(row);
    if (kind === 'marquee' && !marquee) marquee = buildMarquee(row);
    else if (kind === 'intro' && !intro) intro = buildIntro(row);
    else if (kind === 'finder' && !finder) finder = buildFinder(row);
    else if (kind === 'tab') {
      current = buildTab(row, tabs.length);
      tabs.push(current);
    } else if (kind === 'person' && current) current.list.append(buildPerson(row));
    else leftovers.push(...items(row));
  });

  tabs.forEach(({
    tab, panel, list, pager,
  }) => {
    tab.setAttribute('role', 'tab');
    tabList.append(el('li', { role: 'presentation' }, tab));
    list.append(pager);
    results.append(panel);
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      activate(tabs, tab);
    });
  });
  if (tabs.length) {
    results.prepend(tabList);
    activate(tabs, tabs[0].tab);
  }
  results.append(el('div', { class: 'pager pager-trailer' }));

  dir.append(...[intro, finder, results].filter(Boolean));
  if (leftovers.length) dir.append(el('div', { class: 'people-extra' }, ...leftovers));
  people.append(dir);
  block.replaceChildren(...[marquee, people].filter(Boolean));
}
