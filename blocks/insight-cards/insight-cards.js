/**
 * insight-cards — Thought Leadership card carousel: pages of three cards (photo, title,
 * teaser, pill CTA), paged by prev/next arrows; stacks into one column on small screens.
 * Schema: stardust/eds-schema/home.json section "tl".
 * Decode tier: reconstructive (cards repeat; one card per heading, any row shape).
 *
 * Authoring rows (one per card):
 *   cell 1: picture
 *   cell 2: h2 title, teaser <p>, CTA <p><strong><a>Find out more</a></strong></p>
 * The section head ("Thought Leadership" h2) is default content before the block, styled in
 * place via .insight-cards-container .default-content-wrapper.
 * A CTA whose link title extends its label ("Find out more about <title>") gets the extension
 * as a display:none span, as on the source (its per-card accessible label).
 * The source's page pager (one link per page, visually hidden) is generated for parity and
 * works like the arrows.
 * @ew-exempt derived — the hidden CTA suffix (from the link title) and the pager page numbers
 */

const PER_PAGE = 3;
const SVG_NS = 'http://www.w3.org/2000/svg';
const CHEVRONS = {
  prev: 'M6.00013 11.3076L0.692383 5.99989L6.00013 0.692139L6.70788 1.39989L2.10788 '
    + '5.99989L6.70788 10.5999L6.00013 11.3076Z',
  next: 'M5.29238 5.99525L0.692383 1.39525L1.40013 0.6875L6.70788 5.99525L1.40013 '
    + '11.303L0.692383 10.5953L5.29238 5.99525Z',
};

function wrap(className, ...nodes) {
  const w = document.createElement('div');
  w.className = className;
  w.append(...nodes);
  return w;
}

const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');
const isHeading = (el) => /^H[1-6]$/.test(el.tagName);
const linkText = (el) => [...el.querySelectorAll('a')].map((a) => a.textContent).join('').trim();
const isCta = (el) => !isHeading(el) && !isMedia(el) && !!el.querySelector('a')
  && el.textContent.trim() === linkText(el);

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].children.length
      && kids[0].querySelector('picture, img') && kids[0].textContent.trim()) {
      kids = [...kids[0].childNodes].map((n) => {
        if (n.nodeType === 1) return n;
        // HARNESS-ONLY fallback: bare text beside an image; DA always wraps text in <p>
        if (n.textContent.trim()) {
          const p = document.createElement('p');
          p.append(n);
          return p;
        }
        return null;
      }).filter(Boolean);
    }
    out.push(...kids);
  });
  return out;
}

/** one card per heading of the most frequent heading tag; a leading picture joins its card */
function segment(nodes) {
  const counts = {};
  nodes.filter(isHeading).forEach((h) => { counts[h.tagName] = (counts[h.tagName] || 0) + 1; });
  const tag = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  const cards = [];
  let pendingMedia = null;
  let cur = null;
  const open = () => {
    cur = {
      media: pendingMedia, heading: null, body: [], ctas: [],
    };
    pendingMedia = null;
    cards.push(cur);
  };
  nodes.forEach((el) => {
    if (tag && el.tagName === tag) {
      open();
      cur.heading = el;
    } else if (isMedia(el)) {
      if (cur && !cur.media && !cur.heading) cur.media = el;
      else pendingMedia = el;
    } else {
      if (!cur) open();
      (isCta(el) ? cur.ctas : cur.body).push(el);
    }
  });
  if (pendingMedia && cards.length && !cards[cards.length - 1].media) {
    cards[cards.length - 1].media = pendingMedia;
  }
  return cards;
}

function chevron(dir) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '7');
  svg.setAttribute('height', '12');
  svg.setAttribute('viewBox', '0 0 7 12');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', CHEVRONS[dir]);
  path.setAttribute('fill', 'black');
  svg.append(path);
  return svg;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .insight-cards-viewport')) return;
  const cards = segment(collectNodes(block));
  if (!cards.length) return;

  const track = wrap('insight-cards-track');
  const pages = Math.ceil(cards.length / PER_PAGE);
  track.style.setProperty('--pages', pages);
  let group = null;
  cards.forEach((c, i) => {
    if (i % PER_PAGE === 0) {
      group = wrap('insight-cards-group');
      track.append(group);
    }
    const card = document.createElement('article');
    card.className = 'insight-cards-card';
    if (c.media) card.append(wrap('insight-cards-media', c.media));
    const text = wrap('insight-cards-text');
    if (c.heading) text.append(wrap('insight-cards-title', c.heading));
    if (c.body.length) text.append(wrap('insight-cards-body', ...c.body));
    if (c.ctas.length) text.append(wrap('insight-cards-actions', ...c.ctas));
    card.append(text);
    group.append(card);
  });

  // hidden CTA suffix restored from the link title (source: span.span_find_out_more)
  track.querySelectorAll('.insight-cards-actions a[title]').forEach((a) => {
    const label = a.textContent.trim();
    if (a.querySelector('.insight-cards-more') || !a.title.startsWith(`${label} `)) return;
    const more = document.createElement('span');
    more.className = 'insight-cards-more';
    more.textContent = a.title.slice(label.length);
    a.append(more);
  });

  const pager = document.createElement('nav');
  pager.className = 'insight-cards-pager';
  const pagerList = document.createElement('ul');
  const pagerLinks = [...Array(pages).keys()].map((i) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#';
    a.setAttribute('aria-label', `Page ${i + 1}`);
    const n = document.createElement('span');
    n.textContent = String(i);
    a.append(n);
    li.append(a);
    pagerList.append(li);
    return a;
  });
  pager.append(pagerList);

  const viewport = wrap('insight-cards-viewport', track);
  const arrows = ['prev', 'next'].map((dir) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `insight-cards-arrow insight-cards-arrow-${dir}`;
    b.setAttribute('aria-label', dir === 'prev' ? 'Previous cards' : 'Next cards');
    b.append(chevron(dir));
    return b;
  });
  block.replaceChildren(pager, viewport, ...(pages > 1 ? arrows : []));

  let page = 0;
  const show = (i) => {
    page = (i + pages) % pages;
    track.style.setProperty('--page', page);
    pagerLinks.forEach((a, k) => a.classList.toggle('selected', k === page));
  };
  pagerLinks.forEach((a, k) => a.addEventListener('click', (e) => {
    e.preventDefault();
    show(k);
  }));
  show(0);
  arrows[0].addEventListener('click', () => show(page - 1));
  arrows[1].addEventListener('click', () => show(page + 1));
}
