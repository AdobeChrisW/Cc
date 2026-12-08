// usage: node crop.cjs in.png out.png x y w h [scale]
const {PNG}=require('/app/node_modules/pngjs');const fs=require('fs');
const [,,i,o,x,y,w,h,s]=process.argv;const src=PNG.sync.read(fs.readFileSync(i));
const X=+x,Y=+y,W=Math.min(+w,src.width-X),H=Math.min(+h,src.height-Y),S=+(s||1);
const ow=Math.floor(W/S),oh=Math.floor(H/S);const out=new PNG({width:ow,height:oh});
for(let r=0;r<oh;r++)for(let c=0;c<ow;c++){const si=((Y+Math.floor(r*S))*src.width+X+Math.floor(c*S))*4,di=(r*ow+c)*4;for(let k=0;k<4;k++)out.data[di+k]=src.data[si+k];}
fs.writeFileSync(o,PNG.sync.write(out));console.log(o,ow+'x'+oh);
