// Compact a measure.mjs --out JSON: one line per selector per width, rect + non-default props.
// Usage: node msum-prof.cjs <meas.json> [urlIndex=0] [width]
const j = require(require('path').resolve(process.argv[2]));
const page = Object.values(j.pages)[+(process.argv[3] || 0)];
const onlyW = process.argv[4];
const DEF = { display: 'block', position: 'static', boxSizing: 'content-box', maxWidth: 'none', margin: '0px', padding: '0px', gap: 'normal', backgroundColor: 'rgba(0, 0, 0, 0)', backgroundImage: 'none', color: 'rgb(128, 127, 131)', fontFamily: 'CliffordChanceVariableVF', fontSize: '16px', fontWeight: '400', lineHeight: '16px', letterSpacing: 'normal', textTransform: 'none', textAlign: 'start', borderRadius: '0px', boxShadow: 'none', opacity: '1', objectFit: 'fill' };
for (const [w, sels] of Object.entries(page)) {
  if (onlyW && w !== onlyW) continue;
  console.log('@' + w);
  for (const [sel, arr] of Object.entries(sels)) {
    const m = Array.isArray(arr) ? arr[0] : arr;
    if (!m || !m.rect) { console.log(`  ${sel} | MISSING`); continue; }
    const r = m.rect; const s = m.props || {};
    const props = Object.entries(s).filter(([k, v]) => k !== 'width' && k !== 'height' && DEF[k] !== v && !(k === 'border' && /^0px none/.test(v))).map(([k, v]) => k + ':' + v).join('; ');
    console.log(`  ${sel} | ${r.x},${r.y} ${r.w}x${r.h}${m.visible === false ? ' HIDDEN' : ''} | ${props}`);
  }
}
