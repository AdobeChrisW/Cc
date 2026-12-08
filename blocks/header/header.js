/*
 * Header — fixed bar, hover mega menus, mobile drawer, site finder (template-slotted).
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const DESKTOP = window.matchMedia('(width >= 1000px)');

const ICON_PATH = {
  chev: 'M5.99987 5.29238L10.5999 0.692383L11.3076 1.40013L5.99987 6.70788L0.692117 1.40013'
    + 'L1.39987 0.692382L5.99987 5.29238Z',
  search: 'M18.6887 19.75L17.1437 18.205C16.1537 17.1888 15.7825 16.3 15.6512 15.655C15.52 '
    + '14.98 15.6588 14.6012 15.6588 14.6012L19.7463 18.6887L18.685 19.75H18.6887ZM8.3125 '
    + '16.375C3.865 16.375 0.25 12.7563 0.25 8.3125C0.25 3.86875 3.865 0.25 8.3125 0.25C12.76 '
    + '0.25 16.375 3.86875 16.375 8.3125C16.375 12.7563 12.76 16.375 8.3125 16.375ZM8.3125 '
    + '1.75C4.69375 1.75 1.75 4.69375 1.75 8.3125C1.75 11.9312 4.69375 14.875 8.3125 '
    + '14.875C11.9312 14.875 14.875 11.9312 14.875 8.3125C14.875 4.69375 11.9312 1.75 8.3125 '
    + '1.75Z',
  arrow: 'M12.0788 7.5H0V6.5H12.0788L6.2865 0.70775L7 0L14 7L7 14L6.2865 13.2923L12.0788 7.5Z',
};

/* Values the source's menu script writes inline: group width per column count, and the
   list height per panel (keyed by the trigger's last path segment). */
const GROUP_WIDTH = {
  1: 172, 2: 350, 3: 537, 4: 700, empty: 206,
};
const PANEL_HEIGHT = {
  people_and_places: 268,
  expertise: 252,
  insights: 284,
  innovation: 236,
  about_us: 213,
  careers: 268,
  'client-portal': 342.875,
};
const ROWS_MAX = 8;

const FINDER_OPTIONS = [
  ['All', 'All'],
  ['/content/cliffordchance/people_and_places/people', 'People'],
  ['/content/cliffordchance/expertise', 'Expertise'],
  ['/content/cliffordchance/briefings', 'Publications'],
  ['/content/cliffordchance/client-portal/alerters', 'Alerters'],
  ['/content/cliffordchance/news/news', 'News'],
  ['/content/cliffordchance/people_and_places/people/offices', 'Offices'],
  ['/content/cliffordchance/insights/thought_leadership', 'Thought Leadership'],
];
const SOURCE = 'https://www.cliffordchance.com';

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (v !== undefined && v !== null) node.setAttribute(k, v);
  });
  node.append(...children);
  return node;
}

function icon(name, size, cls) {
  const ns = 'http://www.w3.org/2000/svg';
  const [w, h, fill] = {
    chev: [12, 7, 'black'], search: [20, 20, 'black'], arrow: [14, 14, '#040100'],
  }[name];
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', size || w);
  svg.setAttribute('height', size || h);
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  if (cls) svg.setAttribute('class', cls);
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', ICON_PATH[name]);
  path.setAttribute('fill', fill);
  svg.append(path);
  return svg;
}

/** the link of a list item, authored `<li><a>` or delivered `<li><p><a>` (#98) */
function itemLink(li) {
  return li.querySelector(':scope > a, :scope > p > a, :scope > strong > a');
}

function lastSegment(href) {
  try {
    const path = new URL(href, window.location).pathname.replace(/\.html$/, '');
    return path.split('/').filter(Boolean).pop() || '';
  } catch {
    return '';
  }
}

function hiddenInput(name, value) {
  return el('input', { type: 'hidden', name, value });
}

function buildSiteSearch() {
  return el(
    'form',
    {
      class: 'site-search', action: `${SOURCE}/search.html`, method: 'GET', role: 'search',
    },
    el('label', { for: 'headersearchformQuery', class: 'visually-hidden' }, 'Search Keywords'),
    el('input', {
      id: 'headersearchformQuery', type: 'text', name: 'query', placeholder: 'Type to search',
    }),
    hiddenInput('_charset_', 'UTF-8'),
    el('input', { type: 'submit', value: 'Search' }),
  );
}

function buildFinder() {
  const select = el('select', { id: 'tags_sector_form', name: 'contenttype' });
  FINDER_OPTIONS.forEach(([value, label]) => select.append(el('option', { value }, label)));
  const form = el(
    'form',
    { action: `${SOURCE}/search-2019.html`, method: 'GET' },
    el(
      'fieldset',
      {},
      el('legend', {}, 'All'),
      el('label', { class: 'finder-sector-label', for: 'tags_sector_form' }, 'Choose a sector'),
      select,
    ),
    el('label', { class: 'finder-label', for: 'query_form' }, 'Keywords'),
    el('input', {
      id: 'query_form',
      class: 'finder-query',
      type: 'text',
      name: 'query',
      placeholder: 'Start typing your keyword search terms',
      autocomplete: 'off',
      required: '',
    }),
    hiddenInput('_charset_', 'UTF-8'),
    el('label', { class: 'finder-label', for: 'input_home_4_submit_form' }, 'Submit search'),
    el('input', {
      id: 'input_home_4_submit_form', type: 'submit', name: 'input_home_4_submit', value: 'Search',
    }),
  );
  return el('div', { class: 'page-container' }, el('div', { class: 'site-finder' }, form));
}

/** intro paragraph that is only a link → the panel's people search form (moves the link text) */
function buildFindForm(link) {
  const label = el('label', { for: 'query_nav' });
  label.append(...link.childNodes);
  const form = el(
    'form',
    { action: link.href, method: 'GET' },
    label,
    el('input', {
      type: 'text',
      id: 'query_nav',
      name: 'query_nav',
      placeholder: 'Enter name',
      autocomplete: 'off',
      required: '',
    }),
    hiddenInput('_charset', 'UTF-8'),
    hiddenInput('isfhp', 'true'),
    el('label', { class: 'mega-find-label-submit', for: 'submit_search_nav' }, 'Submit search'),
    el('input', {
      type: 'submit', id: 'submit_search_nav', name: 'submit_search_nav', value: 'Search',
    }),
  );
  link.parentElement.remove();
  return form;
}

function visitItem(href) {
  return el(
    'li',
    { class: 'nav-visit-item' },
    el('a', { class: 'nav-visit', href }, 'Visit this section'),
  );
}

/** one mega group: heading link + its link list, laid out in columns of at most 8 rows */
function buildGroup(li, index, count) {
  const head = itemLink(li);
  const list = li.querySelector(':scope > ul');
  const group = el('li', { class: 'mega-group' });
  group.style.order = count - index;
  if (head) {
    head.append(icon('chev', null, 'chev'));
    group.append(head);
  }
  const ul = el('ul');
  const items = list ? [...list.children] : [];
  if (!items.length) {
    group.classList.add('mega-group-empty');
    group.style.setProperty('--gw', `${GROUP_WIDTH.empty}px`);
  } else {
    const cols = Math.ceil(items.length / ROWS_MAX);
    const rows = Math.min(ROWS_MAX, Math.ceil((items.length + 1) / cols));
    group.classList.add(`mega-group-${cols}`);
    group.style.setProperty('--cols', cols);
    group.style.setProperty('--gw', `${GROUP_WIDTH[cols] || GROUP_WIDTH[4]}px`);
    items.forEach((item, i) => {
      const link = itemLink(item);
      const row = el('li');
      if (i > 0 && i % rows === 0) row.classList.add('col-break');
      if (link) row.append(link);
      ul.append(row);
    });
  }
  if (head) ul.append(visitItem(head.href));
  group.append(ul);
  return group;
}

/** a panel section: [p intro | p link-only (find form) | p + p + ul (tools)] then the group list */
function buildPanel(wrapper, trigger, triggerHref) {
  const panel = el('ul', { class: 'mega' });
  const lists = wrapper.querySelectorAll(':scope > ul');
  const groupList = lists[lists.length - 1];
  const groups = groupList ? [...groupList.children] : [];
  const introNodes = [...wrapper.children].filter((n) => n !== groupList);

  if (introNodes.length) {
    const intro = el('li', { class: 'mega-intro' });
    if (groups.length === 2) intro.classList.add('mega-intro-3col');
    const first = introNodes[0];
    const onlyLink = first.tagName === 'P' && first.children.length === 1
      && first.firstElementChild.tagName === 'A'
      && first.textContent.trim() === first.firstElementChild.textContent.trim();
    if (onlyLink && introNodes.length === 1) {
      intro.classList.add('mega-find');
      intro.append(buildFindForm(first.firstElementChild));
    } else {
      intro.append(first);
      const rest = introNodes.slice(1);
      if (rest.length) {
        const tools = el('div', { class: 'mega-tools' });
        rest.forEach((node) => {
          node.querySelectorAll(':scope > li > a, :scope > li > p > a').forEach((a) => {
            a.prepend(icon('arrow'), ' ');
          });
          tools.append(node);
        });
        intro.append(tools);
      }
    }
    panel.append(intro);
  }
  groups.forEach((li, i) => panel.append(buildGroup(li, i, groups.length)));
  panel.append(visitItem(triggerHref));
  const key = lastSegment(triggerHref);
  if (PANEL_HEIGHT[key]) panel.style.setProperty('--h', `${PANEL_HEIGHT[key]}px`);
  else panel.dataset.measure = 'true';
  trigger.classList.add('has-panel');
  trigger.setAttribute('aria-haspopup', 'true');
  trigger.append(icon('chev', null, 'chev'));
  return panel;
}

/** panels without a lifted height: the tallest first column (columns break by `col-break`) */
function measurePanel(panel) {
  if (!panel || !panel.dataset.measure) return;
  panel.style.setProperty('--h', '9999px');
  let h = 0;
  panel.querySelectorAll(':scope > .mega-group > ul').forEach((ul) => {
    const items = [...ul.children].filter((li) => !li.classList.contains('nav-visit-item'));
    if (!items.length) return;
    const brk = items.findIndex((li) => li.classList.contains('col-break'));
    const col = brk > 0 ? items.slice(0, brk) : items;
    const { top } = col[0].getBoundingClientRect();
    const height = col[col.length - 1].getBoundingClientRect().bottom - top;
    const multi = ul.parentElement.style.getPropertyValue('--cols') > 1;
    h = Math.max(h, multi ? height : height + 16);
  });
  panel.style.setProperty('--h', `${h}px`);
  delete panel.dataset.measure;
}

function buildBrand(wrapper) {
  const brand = el('div', { class: 'site-header-brand' });
  if (!wrapper) return brand;
  const picture = wrapper.querySelector('picture, img');
  const link = wrapper.querySelector('a') || el('a', { href: '/' });
  if (picture) {
    const name = el('span', { class: 'visually-hidden' });
    name.append(...link.childNodes);
    link.append(picture, name);
    const img = picture.querySelector('img') || picture;
    img.loading = 'eager';
  }
  link.setAttribute('aria-label', 'Site header logo');
  brand.append(link);
  return brand;
}

/** EDS path form of a URL: lowercase, no `.html`, `_` → `-`, no trailing slash */
function edsPath(href) {
  try {
    const { pathname } = new URL(href, window.location);
    return pathname.toLowerCase().replace(/\.html$/, '').replace(/_/g, '-').replace(/\/$/, '');
  } catch {
    return '';
  }
}

/** the current section's top-level item (source: blue at rest) */
function markCurrent(trigger) {
  const here = edsPath(window.location.href);
  const target = edsPath(trigger.href);
  if (target && target !== '/home' && (here === target || here.startsWith(`${target}/`))) {
    trigger.classList.add('is-current');
  }
}

function buildNav(sections) {
  const ul = el('ul');
  sections.forEach((wrapper) => {
    const heading = wrapper.querySelector(':scope > :is(h1, h2, h3, h4, h5, h6)');
    const trigger = heading && heading.querySelector('a');
    if (!trigger) return;
    const li = el('li');
    li.append(trigger);
    heading.remove();
    markCurrent(trigger);
    if (wrapper.children.length) li.append(buildPanel(wrapper, trigger, trigger.href));
    ul.append(li);
  });
  const search = el('a', { href: '#' }, icon('search'), 'Search');
  ul.append(el('li', { class: 'nav-search' }, search));
  return el('nav', { class: 'nav-primary' }, ul);
}

function bindBehaviour(siteHeader, finderHost) {
  const finder = finderHost.querySelector('.site-finder');
  const toggleSearch = (e) => {
    e.preventDefault();
    const open = finder.classList.toggle('is-open');
    finderHost.closest('header')?.classList.toggle('is-finder-open', open);
    const input = finder.querySelector('input.finder-query');
    if (open && input) input.focus();
  };
  siteHeader.querySelectorAll('.nav-search > a, .nav-show-search').forEach((a) => {
    a.addEventListener('click', toggleSearch);
  });
  const menu = siteHeader.querySelector('.nav-show-menu');
  menu.addEventListener('click', (e) => {
    e.preventDefault();
    const open = siteHeader.classList.toggle('is-nav-open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  siteHeader.querySelectorAll('.nav-primary > ul > li').forEach((li) => {
    const panel = li.querySelector(':scope > .mega');
    li.addEventListener('mouseenter', () => {
      if (!DESKTOP.matches) return;
      li.classList.add('selected-hover');
      measurePanel(panel);
    });
    li.addEventListener('mouseleave', () => li.classList.remove('selected-hover'));
    li.addEventListener('focusin', () => measurePanel(panel));
  });
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  const wrappers = fragment
    ? [...fragment.querySelectorAll(':scope > .section > .default-content-wrapper')]
    : [];

  const main = document.querySelector('main');
  if (main && !main.id) main.id = 'startcontent';

  const showSearch = el(
    'a',
    { href: '#', class: 'nav-show-search' },
    icon('search'),
    ' Show Search bar',
  );
  const showMenu = el(
    'a',
    { href: '#', class: 'nav-show-menu', 'aria-expanded': 'false' },
    'Show nav bar',
  );
  const bar = el(
    'div',
    { class: 'site-header-bar' },
    buildSiteSearch(),
    el('a', { class: 'skip-link', href: '#startcontent' }, 'Skip to main content'),
    buildBrand(wrappers[0]),
    buildNav(wrappers.slice(1)),
    el('nav', { class: 'nav-show' }, showSearch, showMenu),
  );
  const siteHeader = el(
    'div',
    { class: 'site-header', id: 'header_main' },
    el('div', { class: 'page-container' }, bar),
  );
  const finderHost = buildFinder();

  block.textContent = '';
  block.append(siteHeader, finderHost);
  bindBehaviour(siteHeader, finderHost);
}
