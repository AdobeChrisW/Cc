/*
 * Footer — client log-in strip (fixed, slides down) + black legal footer (template-slotted).
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const SOURCE = 'https://www.cliffordchance.com';
const SVG_NS = 'http://www.w3.org/2000/svg';
const ARROW = 'M12.0788 7.5H0V6.5H12.0788L6.2865 0.70775L7 0L14 7L7 14L6.2865 13.2923L12.0788 7.5Z';
const LOGO = 'M0.369199 25.4004C0.369199 10.1611 11.4043 0 25.3139 0C30.9958 0 35.8799 1.80482 '
  + '40.0259 4.47768V11.2965C36.0786 8.22028 31.4649 5.81635 25.3797 5.81635C15.4173 5.81635 '
  + '7.18955 13.1671 7.18955 25.3332C7.18955 36.2308 14.4775 44.4511 26.5809 44.4511C31.5307 '
  + '44.4511 36.1443 43.2499 39.7539 40.1064C38.6185 37.5665 38.0149 34.7592 38.0149 '
  + '31.7486C38.0149 20.7838 45.7063 13.433 55.8016 13.433C59.2125 13.433 62.6892 14.1696 '
  + '66.3003 16.2404V22.0567C62.6234 19.6498 59.6786 18.6473 56.2005 18.6473C48.9797 18.6473 '
  + '44.5663 23.8615 44.5663 31.7486C44.5663 39.6357 48.9797 44.7843 56.2005 44.7843C59.6771 '
  + '44.7843 62.6189 43.9147 66.3003 41.7782V46.9925C62.7564 49.2664 59.2125 49.9985 55.8016 '
  + '49.9985C51.055 49.9985 46.7088 48.3267 43.631 45.5208V40.2408H42.8944C40.0199 45.9915 '
  + '33.3982 50 24.9703 50C10.732 50 0.366211 40.2408 0.366211 25.4019L0.369199 25.4004Z';

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

function svg(w, h, d, fill, cls) {
  const node = document.createElementNS(SVG_NS, 'svg');
  node.setAttribute('width', w);
  node.setAttribute('height', h);
  node.setAttribute('viewBox', `0 0 ${w} ${h}`);
  node.setAttribute('fill', 'none');
  node.setAttribute('aria-hidden', 'true');
  if (cls) node.setAttribute('class', cls);
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', fill);
  node.append(path);
  return node;
}

/** tool cards: `<strong>Title</strong> rest` → title, line break, rest, arrow */
function decorateTools(list) {
  list.classList.add('login-strip-tools');
  list.querySelectorAll(':scope > li').forEach((li) => {
    const p = li.querySelector(':scope > p');
    if (p) p.replaceWith(...p.childNodes);
    const links = li.querySelectorAll('a');
    const a = links[0];
    if (!a) return;
    // a link split around its bold run is merged back into one anchor
    [...links].slice(1).forEach((extra) => {
      a.append(...extra.childNodes);
      extra.remove();
    });
    let strong = li.querySelector('strong');
    if (strong && strong.contains(a)) {
      // a fully bold title is delivered as <strong><a>…</a></strong>: move the bold inside
      strong.replaceWith(a);
      strong.append(...a.childNodes);
      a.append(strong);
    } else if (strong && !a.contains(strong)) a.prepend(strong);
    strong = a.querySelector('strong');
    if (strong) strong.after(document.createElement('br'));
    a.append(' ', svg(14, 14, ARROW, '#040100'));
    li.replaceChildren(a);
  });
}

function buildSignIn() {
  const action = `${SOURCE}/client-portal.html`;
  const remember = el('label', {}, el('input', { type: 'checkbox', name: 'remember' }));
  remember.append(' Remember me');
  return el(
    'div',
    { class: 'login-strip-signin' },
    el(
      'form',
      { action, method: 'GET' },
      el('label', { for: 'cp-username' }, 'Username\u00a0'),
      el('input', { id: 'cp-username', type: 'text', name: 'username' }),
      el('label', { for: 'cp-password' }, 'Password\u00a0'),
      el('input', { id: 'cp-password', type: 'password', name: 'password' }),
      remember,
      el('input', { type: 'submit', value: 'Sign In' }),
    ),
  );
}

function buildLoginStrip(wrapper) {
  const strip = el('section', { class: 'login-strip', 'aria-label': 'Client log in' });
  const inner = el('div', { class: 'page-container' });
  strip.append(inner);
  if (!wrapper) return strip;
  const heading = wrapper.querySelector(':is(h1, h2, h3, h4, h5, h6)');
  if (heading) {
    const toggle = el('a', { href: '#', 'aria-expanded': 'false' });
    const label = el('span');
    label.append(...heading.childNodes);
    toggle.append(label);
    heading.append(toggle);
    heading.classList.add('login-strip-toggle');
    inner.append(heading);
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const open = strip.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  const list = wrapper.querySelector('ul');
  if (list) {
    decorateTools(list);
    inner.append(list);
  }
  inner.append(buildSignIn());
  return strip;
}

function buildLegal(wrapper) {
  const legal = el('div', { class: 'page-container footer-legal' });
  legal.append(svg(67, 50, LOGO, 'white', 'footer-legal-logo'));
  if (wrapper) {
    const lists = wrapper.querySelectorAll(':scope > ul');
    const copy = wrapper.querySelector(':scope > p');
    if (lists[0]) {
      lists[0].classList.add('footer-legal-links');
      legal.append(lists[0]);
    }
    if (copy) {
      copy.classList.add('footer-legal-copy');
      legal.append(copy);
    }
    if (lists[1]) {
      lists[1].classList.add('footer-legal-social');
      legal.append(lists[1]);
    }
  }
  return el('div', { class: 'site-footer', id: 'footer_main' }, legal);
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  const wrappers = fragment
    ? [...fragment.querySelectorAll(':scope > .section > .default-content-wrapper')]
    : [];
  const strip = buildLoginStrip(wrappers[0]);
  const legal = buildLegal(wrappers[1]);
  block.textContent = '';
  block.append(strip, legal);
}
