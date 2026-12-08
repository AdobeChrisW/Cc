/**
 * news-cards — the profile's tabbed result lists ("Relevant experience" / "Publications &
 * insights"), each panel a heading, result rows (title link, teaser, date) and a "View all" pill.
 *
 * Authoring: one row per tab.
 *   cell 1: the tab label, a paragraph holding a link (href "#<anchor>")
 *   cell 2: the panel — per list: an h3 heading, then per result an h4 wrapping the result
 *           link, a teaser paragraph and a date paragraph; a paragraph holding a link after
 *           the results is that list's "View all" pill.
 *           Paragraphs and lists ahead of the panel's first heading are the panel's rich text
 *           (live: the tab's authored copy — bullet lists, lead paragraphs).
 * A single-cell row whose only content is a "#" link paragraph is read as a tab label; content
 * before the first label lands in the first panel. The first tab is open at rest.
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const DATE = /^\s*\d{1,2}\s+[A-Za-z]+\s+\d{4}\s*$/;

function isTabLabel(el) {
  if (!el.matches('p')) return false;
  const a = el.querySelector('a');
  return !!a && (a.getAttribute('href') || '').startsWith('#')
    && el.textContent.trim() === a.textContent.trim();
}

function collectNodes(cell) {
  let kids = [...cell.children];
  if (!kids.length && cell.textContent.trim()) {
    // harness-only fallback: bare text in a cell (DA always delivers a <p>)
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    kids = [p];
  }
  return kids;
}

function buildPanel(nodes, id) {
  const panel = document.createElement('div');
  panel.className = 'profile-panel';
  panel.id = id;
  let list = null;
  let result = null;
  let link = null;
  let richtext = null;
  let seenHeading = false;
  const openList = () => {
    if (!list) {
      const box = document.createElement('div');
      box.className = 'profile-panel-list';
      list = document.createElement('ul');
      list.className = 'results';
      box.append(list);
      panel.append(box);
    }
    return list;
  };
  nodes.forEach((el) => {
    if (!seenHeading && el.matches('p, ul, ol')) {
      // authored rich text ahead of the panel's first heading (live .section_language_tab
      // copy: paragraphs and bullet lists) — kept as one wrapper, never read as a pill
      if (!richtext) {
        richtext = document.createElement('div');
        richtext.className = 'profile-panel-richtext';
        if (!panel.children.length) panel.classList.add('profile-panel-lead-richtext');
        panel.append(richtext);
      }
      richtext.append(el);
      return;
    }
    if (el.matches('h1, h2, h3, h4, h5, h6')) seenHeading = true;
    if (el.matches('h1, h2, h3')) {
      list = null;
      result = null;
      panel.append(wrapNode(el, 'profile-panel-heading'));
    } else if (el.matches('h4, h5, h6')) {
      result = document.createElement('li');
      result.className = 'result';
      link = document.createElement('a');
      link.className = 'result-link';
      const inner = el.querySelector('a');
      if (inner) {
        link.href = inner.getAttribute('href');
        inner.replaceWith(...inner.childNodes);
      }
      link.append(wrapNode(el, 'result-title'));
      result.append(link);
      openList().append(result);
    } else if (el.matches('p') && el.querySelector('a') && !el.textContent.trim().match(DATE)) {
      result = null;
      list = null;
      panel.append(wrapNode(el, 'profile-panel-more'));
    } else if (result && el.matches('p') && DATE.test(el.textContent)) {
      result.append(wrapNode(el, 'result-date'));
    } else if (result && el.matches('p') && !result.querySelector('.result-date')) {
      link.append(wrapNode(el, 'result-desc'));
    } else {
      panel.append(el);
    }
  });
  return panel;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .profile-tabs')) return;
  const tabs = [];
  block.querySelectorAll(':scope > div').forEach((row) => {
    const cells = [...row.children];
    const nodes = cells.flatMap(collectNodes);
    const labelIdx = nodes.findIndex(isTabLabel);
    if (labelIdx >= 0) {
      const [label] = nodes.splice(labelIdx, 1);
      tabs.push({ label, nodes });
    } else if (tabs.length) {
      tabs[tabs.length - 1].nodes.push(...nodes);
    } else {
      tabs.push({ label: null, nodes });
    }
  });

  const tabList = document.createElement('ul');
  tabList.className = 'profile-tabs';
  tabList.setAttribute('role', 'list');
  // an authored-empty block (no news for this person) renders nothing, as live does
  const panels = tabs.filter((tab) => tab.label || tab.nodes.length).map((tab, i) => {
    const a = tab.label && tab.label.querySelector('a');
    const anchor = a ? (a.getAttribute('href') || '').slice(1) : '';
    const id = `panel-${anchor || i + 1}`;
    const panel = buildPanel(tab.nodes, id);
    if (tab.label) {
      const li = document.createElement('li');
      li.append(tab.label);
      a.dataset.panel = id;
      tabList.append(li);
    }
    return panel;
  });

  const select = (li) => {
    [...tabList.children].forEach((item) => {
      const on = item === li;
      item.classList.toggle('active-tab', on);
      const a = item.querySelector('a');
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
      const panel = panels.find((p) => p.id === a.dataset.panel);
      if (panel) panel.hidden = !on;
    });
  };
  [...tabList.children].forEach((li) => {
    li.addEventListener('click', (e) => {
      e.preventDefault();
      select(li);
    });
  });

  const out = [];
  if (tabList.children.length) out.push(tabList);
  block.replaceChildren(...out, ...panels);
  if (tabList.firstElementChild) select(tabList.firstElementChild);
}
