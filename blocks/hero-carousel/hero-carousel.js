/**
 * hero-carousel — home header carousel: full-width slides (photo, scrim, headline, lede, CTA),
 * auto-advancing every 7.5 s with a pill-dot progress pager.
 * Schema: stardust/eds-schema/home.json (prototype section .hero, outside #main_content).
 * Decode tier: reconstructive (one slide per heading) + template-slotted slide shell.
 *
 * Authoring rows (one per slide):
 *   cell 1: picture — the slide photo
 *   cell 2: h2 headline, optional lede <p>, CTA <p><strong><a>…</a></strong></p>
 * The overlay title ("Clifford Chance") is default content after the block in the same
 * section, styled in place via .hero-carousel-container .default-content-wrapper.
 *
 * Rotation (restoreAtDelivery): auto-advances every 7.5 s (setInterval); the selected dot
 * grows 8 → 40 px over 7.5 s linear; a dot click selects its slide and restarts the timer.
 */

const INTERVAL = 7500;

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

/** flatten every cell into its authored elements (DA may fold a cell into one <p>) */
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

/** one slide per heading; a picture before a heading belongs to the slide it opens */
function segment(nodes) {
  const slides = [];
  let pendingMedia = null;
  let cur = null;
  nodes.forEach((el) => {
    if (isHeading(el)) {
      cur = {
        media: pendingMedia, heading: el, ledes: [], ctas: [], rest: [],
      };
      pendingMedia = null;
      slides.push(cur);
    } else if (isMedia(el)) {
      if (cur && !cur.media && !cur.heading) cur.media = el;
      else pendingMedia = el;
    } else if (!cur) {
      cur = {
        media: pendingMedia, heading: null, ledes: [], ctas: [], rest: [],
      };
      pendingMedia = null;
      slides.push(cur);
      (isCta(el) ? cur.ctas : cur.ledes).push(el);
    } else if (isCta(el)) cur.ctas.push(el);
    else if (el.tagName === 'P') cur.ledes.push(el);
    else cur.rest.push(el);
  });
  if (pendingMedia && slides.length && !slides[slides.length - 1].media) {
    slides[slides.length - 1].media = pendingMedia;
  }
  return slides;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-carousel-viewport')) return;
  const slides = segment(collectNodes(block));
  if (!slides.length) return;

  const track = wrap('hero-carousel-track');
  slides.forEach((s) => {
    const slide = wrap('hero-carousel-slide');
    if (s.media) slide.append(wrap('hero-carousel-media', s.media));
    const text = wrap('hero-carousel-text');
    if (s.heading) text.append(wrap('hero-carousel-headline', s.heading));
    if (s.ledes.length) text.append(wrap('hero-carousel-lede', ...s.ledes));
    if (s.ctas.length) text.append(wrap('hero-carousel-actions', ...s.ctas));
    if (s.rest.length) text.append(wrap('hero-carousel-rest', ...s.rest));
    slide.append(text);
    track.append(slide);
  });

  const dots = document.createElement('ul');
  dots.className = 'hero-carousel-dots';
  const buttons = slides.map((s, i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Show slide ${i + 1} of ${slides.length}`);
    li.append(b);
    dots.append(li);
    return b;
  });

  const arrows = ['prev', 'next'].map((dir) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `hero-carousel-arrow hero-carousel-arrow-${dir}`;
    b.setAttribute('aria-label', dir === 'prev' ? 'Move carousel left' : 'Move carousel right');
    return b;
  });

  const viewport = wrap('hero-carousel-viewport', track, dots, ...arrows);
  block.replaceChildren(viewport);

  const slideEls = [...track.children];
  let current = 0;
  let timer = null;
  const go = (i) => {
    current = (i + slideEls.length) % slideEls.length;
    track.style.left = `${-100 * current}%`;
    buttons.forEach((b, k) => {
      const on = k === current;
      b.classList.toggle('selected', on);
      b.parentElement.classList.toggle('selected', on);
      b.setAttribute('aria-current', on ? 'true' : 'false');
    });
  };
  const restart = () => {
    if (timer) clearInterval(timer);
    if (slideEls.length > 1) timer = setInterval(() => go(current + 1), INTERVAL);
  };
  buttons.forEach((b, k) => b.addEventListener('click', () => {
    go(k);
    restart();
  }));
  arrows[0].addEventListener('click', () => {
    go(current - 1);
    restart();
  });
  arrows[1].addEventListener('click', () => {
    go(current + 1);
    restart();
  });
  go(0);
  restart();
}
