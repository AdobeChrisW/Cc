/**
 * contact-details — the profile's aside (live section.section_contactandpersonal and the
 * section_careersandqualifications / _awardsandcitations / _professionalbodies cards after it).
 *
 * Authoring: a heading (h2) and a bulleted list — office link, phone number, email link
 * (mailto:), languages line, LinkedIn link, a labelled line ("Sector" then its links), in any
 * order; the kind is read from the item's content. Each further heading (one per row) opens
 * one more card: "Career & qualifications", "Awards and citations", "Professional bodies" —
 * heading + list, verbatim. An awards card with more than one item shows one at a time with a
 * dot pager (live: div.div_awards_container + ul.ul_awardsandcitations, no autoplay).
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function kindOf(li) {
  const a = li.querySelector('a');
  const href = a ? a.getAttribute('href') || '' : '';
  const t = li.textContent.trim();
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('tel:') || /^\+?[\d\s().-]{6,}$/.test(t)) return 'phone';
  if (/linkedin\.com/i.test(href)) return 'linkedin';
  const lead = li.firstChild;
  if (a && lead && lead.nodeType === Node.TEXT_NODE && lead.textContent.trim()) return 'labelled';
  if (a) return 'office';
  return 'languages';
}

/* a labelled item: leading text = label, the rest (links and separators) = value */
function splitLabel(li) {
  const label = document.createElement('span');
  label.className = 'contact-card-label';
  const value = document.createElement('span');
  value.className = 'contact-card-value';
  const nodes = [...li.childNodes];
  const firstEl = nodes.findIndex((n) => n.nodeType === Node.ELEMENT_NODE);
  label.append(...nodes.slice(0, firstEl));
  value.append(...nodes.slice(firstEl));
  const slug = label.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
  if (slug) li.classList.add(`contact-card-item-${slug}`);
  li.append(label, ' ', value);
}

const SECTION_KINDS = [
  ['careers', /career|qualif/i],
  ['awards', /award|citation/i],
  ['bodies', /professional|bodies|membership/i],
];

function sectionKind(heading) {
  const t = heading ? heading.textContent : '';
  const hit = SECTION_KINDS.find(([, re]) => re.test(t));
  return hit ? hit[0] : 'other';
}

async function addIcon(wrapper, kind) {
  if (kind === 'other') return;
  const icon = document.createElement('span');
  icon.className = 'contact-details-icon';
  icon.setAttribute('aria-hidden', 'true');
  wrapper.prepend(icon);
  try {
    const base = (window.hlx && window.hlx.codeBasePath) || '';
    const resp = await fetch(`${base}/blocks/contact-details/icon-${kind}.svg`);
    if (resp.ok) icon.innerHTML = await resp.text();
  } catch (e) {
    // decorative only
  }
}

function addPager(section, listBox) {
  const list = listBox.querySelector('ul, ol');
  const items = list ? [...list.children] : [];
  if (items.length < 2) return;
  listBox.classList.add('contact-details-slides');
  const dots = document.createElement('div');
  dots.className = 'contact-details-dots';
  items.forEach((item, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Award Section List Icons');
    if (!i) dot.classList.add('selected');
    dot.addEventListener('click', () => {
      [...dots.children].forEach((d) => d.classList.toggle('selected', d === dot));
      list.style.setProperty('--slide', i);
    });
    dots.append(dot);
  });
  section.append(dots);
}

function groupNodes(block) {
  const groups = [];
  let cur = null;
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    [...cell.children].forEach((el) => {
      if (el.matches('h1, h2, h3, h4, h5, h6')) {
        if (cur && !cur.heading && !cur.nodes.length) cur.heading = el;
        else {
          cur = { heading: el, nodes: [] };
          groups.push(cur);
        }
        return;
      }
      if (!cur) {
        cur = { heading: null, nodes: [] };
        groups.push(cur);
      }
      cur.nodes.push(el);
    });
  });
  return groups;
}

function buildCard({ heading, nodes }) {
  const card = document.createElement('div');
  card.className = 'contact-card';
  if (heading) card.append(wrapNode(heading, 'contact-details-heading'));
  nodes.forEach((el) => {
    if (el.matches('ul, ol')) {
      el.querySelectorAll(':scope > li').forEach((li) => {
        const kind = kindOf(li);
        li.classList.add(`contact-card-item-${kind}`);
        if (kind === 'labelled') splitLabel(li);
      });
      card.append(wrapNode(el, 'contact-details-list'));
    } else if (el.textContent.trim()) {
      card.append(wrapNode(el, 'contact-details-text'));
    }
  });
  return card;
}

function buildSection({ heading, nodes }) {
  const kind = sectionKind(heading);
  const section = document.createElement('div');
  section.className = `contact-details-section contact-details-section-${kind}`;
  if (heading) {
    const head = wrapNode(heading, 'contact-details-section-heading');
    addIcon(head, kind);
    section.append(head);
  }
  nodes.forEach((el) => {
    if (el.matches('ul, ol')) {
      const box = wrapNode(el, 'contact-details-section-list');
      section.append(box);
      if (kind === 'awards') addPager(section, box);
    } else if (el.textContent.trim()) {
      section.append(wrapNode(el, 'contact-details-text'));
    }
  });
  return section;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .contact-card')) return;
  const [first, ...rest] = groupNodes(block);
  const out = [];
  if (first) out.push(buildCard(first));
  rest.forEach((g) => out.push(buildSection(g)));
  block.replaceChildren(...out);
}
