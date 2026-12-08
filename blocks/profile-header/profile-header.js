/**
 * profile-header — the people-profile marquee: blurred background, portrait, name + role.
 *
 * Authoring (any row order, classified by content):
 *   - picture with an EMPTY alt: the blurred marquee background (editorial, per profile)
 *   - picture with alt text: the portrait
 *   - h1: the person's name (the page's single <h1>); next heading or paragraph: the role
 * A lone picture with alt text and no empty-alt picture is the portrait.
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .profile-header-inner')) return;
  const pics = [...block.querySelectorAll('picture, img')]
    .map((el) => (el.matches('img') && el.closest('picture')) || el)
    .filter((el, i, all) => all.indexOf(el) === i);
  const imgOf = (el) => (el.matches('img') ? el : el.querySelector('img'));
  const bg = pics.find((p) => !(imgOf(p)?.getAttribute('alt') || '').trim());
  const photo = pics.find((p) => p !== bg);
  const texts = [...block.querySelectorAll('h1, h2, h3, h4, h5, h6, p')]
    .filter((el) => !el.querySelector('picture, img') && el.textContent.trim());

  const inner = document.createElement('div');
  inner.className = 'profile-header-inner';
  const mediaBox = document.createElement('div');
  mediaBox.className = 'profile-header-media';
  if (bg) mediaBox.append(wrapNode(bg, 'profile-header-bg'));
  if (photo) {
    const img = imgOf(photo);
    if (img) img.loading = 'eager';
    mediaBox.append(wrapNode(photo, 'profile-header-photo'));
  }
  const title = document.createElement('div');
  title.className = 'profile-header-title';
  texts.forEach((el) => {
    const isName = el.matches('h1') || (!title.children.length && !block.querySelector('h1'));
    title.append(wrapNode(el, isName ? 'profile-header-name' : 'profile-header-role'));
  });
  inner.append(mediaBox, title);
  block.replaceChildren(inner);
}
