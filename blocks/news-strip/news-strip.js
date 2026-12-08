/**
 * news-strip — home-only News strip above the global footer: a 2×2 grid of news links,
 * each one link holding a bold title, a line break and the summary. Not part of
 * blocks/footer (the global footer deliberately excludes it — only the source home page
 * shows it). Prototype section: footer .footer-news. Decode tier: reconstructive.
 *
 * Authoring rows (one per item):
 *   <p><a href="…"><strong>Title</strong><br>Summary</a></p>
 * DA may split a link around its bold run or line break into several anchors with the
 * same href; they are merged back into the first one.
 * The section head (h2 "News" linking to the media centre) is default content before the
 * block, styled in place via .news-strip-container .default-content-wrapper.
 */

/** merge adjacent anchors of one paragraph that share an href (DA split a styled link) */
function mergeSplitLinks(p) {
  const links = [...p.querySelectorAll('a[href]')];
  const first = links[0];
  if (!first) return;
  links.slice(1).forEach((a) => {
    if (a.href !== first.href) return;
    // move everything between the two anchors (the <br>, a bare <strong>) into the first
    let n = first.nextSibling;
    while (n && n !== a && !n.contains?.(a)) {
      const next = n.nextSibling;
      first.append(n);
      n = next;
    }
    if (n && n !== a) {
      // the anchor sits inside a wrapper (<strong><a>…</a></strong>): keep the wrapper
      a.replaceWith(...a.childNodes);
      first.append(n);
    } else {
      first.append(...a.childNodes);
      a.remove();
    }
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .news-strip-list')) return;
  const paras = [...block.querySelectorAll(':scope > div > div > *')];
  if (!paras.length) return;
  const list = document.createElement('ul');
  list.className = 'news-strip-list';
  let li = null;
  paras.forEach((el) => {
    if (el.tagName === 'P') mergeSplitLinks(el);
    // a link (or a paragraph holding one) opens a new item; anything else joins the current one
    if (!li || el.matches('a[href]') || el.querySelector('a[href]')) {
      li = document.createElement('li');
      list.append(li);
    }
    li.append(el);
  });
  block.replaceChildren(list);
}
