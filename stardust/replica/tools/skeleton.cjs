// Print a shallow tag skeleton (tag#id.class, depth-indented) of <body> of a captured HTML file.
// Usage: node skeleton.cjs <file.html> [maxDepth=5]
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<svg[\s\S]*?<\/svg>/gi, '<svg/>').replace(/<!--[\s\S]*?-->/g, '');
const max = +(process.argv[3] || 5);
const body = html.slice(html.indexOf('<body'));
const VOID = new Set(['img','br','input','meta','link','hr','source','wbr','area','col','embed','param','track','svg']);
let d = 0; const re = /<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g; let m;
while ((m = re.exec(body))) {
  const [, close, tag, attrs, selfc] = m; const t = tag.toLowerCase();
  if (close) { d--; continue; }
  if (d <= max && !['a','span','strong','em','b','i','li','p','br','label','option','path','sly','time','h5'].includes(t)) {
    const id = (attrs.match(/\bid="([^"]*)"/) || [])[1]; const cl = (attrs.match(/\bclass="([^"]*)"/) || [])[1];
    console.log('  '.repeat(d) + t + (id ? '#' + id : '') + (cl ? '.' + cl.trim().split(/\s+/).join('.') : ''));
  }
  if (!VOID.has(t) && !selfc) d++;
}
