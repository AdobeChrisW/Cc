// compact summary of measure.mjs --out json: node msum.cjs file.json width [selRegex] [maxPerSel]
const j=require(require('path').resolve(process.argv[2]));const W=process.argv[3];const re=new RegExp(process.argv[4]||'.');const M=+(process.argv[5]||3);
const skip={gap:'normal',maxWidth:'none',boxShadow:'none',opacity:'1',objectFit:'fill',letterSpacing:'normal',textTransform:'none',borderRadius:'0px',backgroundImage:'none',backgroundColor:'rgba(0, 0, 0, 0)',margin:'0px',padding:'0px',position:'static',boxSizing:'content-box'};
for(const [url,byW] of Object.entries(j.pages)){const p=byW[W];if(!p)continue;console.log('##',url,W, JSON.stringify(j.root?.[url]?.[W]||{}));
for(const [sel,arr] of Object.entries(p)){if(!re.test(sel))continue;let n=0;for(const m of arr){if(!m.visible&&n>0)continue;if(n++>=M)break;const r=m.rect;const pr=Object.entries(m.props||{}).filter(([k,v])=>skip[k]!==v&&!(k=='border'&&/^0px none/.test(v))).map(([k,v])=>k+':'+String(v).replace(/url\("?[^)]*\/([^/)"]+)"?\)/,'url($1)').slice(0,60)).join('; ');
console.log(`${sel}[${m.index}/${m.of}] ${r.x},${r.y} ${r.w}x${r.h}${m.visible?'':' HID'} "${(m.text||'').slice(0,30)}" | ${pr}`);}}}
