const { chromium } = require('/app/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:8791/home-html-proposed.html', { waitUntil: 'networkidle' });
  for (const [i, name] of [[1, '001-People-places'], [2, '002-Expertise'], [3, '003-Insights'], [5, '004-Innovation'], [6, '005-About-us'], [7, '006-Careers'], [8, '007-Client-Portal']]) {
    await p.mouse.move(5, 500);
    await p.hover(`.nav-primary > ul > li:nth-child(${i}) > a`);
    await p.waitForTimeout(300);
    const box = await p.$eval(`.nav-primary > ul > li:nth-child(${i}) > .mega`, (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; });
    await p.screenshot({ path: `/workspace/1b59072c/stardust/.work/shots/hover-${name}.png`, clip: box });
    console.log(name, JSON.stringify(box));
  }
  await b.close();
})();
