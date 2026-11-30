// Pack ten new running cels per magician; preserve the 36 existing action cels.
// Draft source stays local. Run from the repository root after choosing the source.
import { readFileSync, writeFileSync } from 'node:fs';
import { PNG } from 'pngjs';
const source=PNG.sync.read(readFileSync('assets/animation-production/moses/magician-runs-source.png'));
if(source.width%6 || source.height%6) throw Error('Expected a 6 by 6 source grid');
const cw=source.width/6,ch=source.height/6;
for(const [actor,skin] of ['mage-fire','mage-shadow','mage-lightning'].entries()){
 const path=`assets/runtime/story/${skin}.png`,old=PNG.sync.read(readFileSync(path));
 const out=new PNG({width:3072,height:2048});out.data.fill(0);
 PNG.bitblt(old,out,0,0,3072,1536,0,0);
 // The first and last drawings are start/stop stances. Exclude them from the loop.
 for(let n=0;n<10;n++){
  const cell=actor*12+n+1,sx=cell%6*cw,sy=Math.floor(cell/6)*ch;
  let bottom=0;
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)if(source.data[((sy+y)*source.width+sx+x)*4+3]>128)bottom=y;
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){
   const from=((sy+y)*source.width+sx+x)*4;
   if(source.data[from+3]<=12)continue;
   const dx=256+x-Math.floor(cw/2),dy=246+y-bottom;
   if(dx<1||dx>510||dy<1||dy>254)throw Error('Sprite exceeds cell');
   const frame=36+n,to=((Math.floor(frame/6)*256+dy)*out.width+frame%6*512+dx)*4;
   source.data.copy(out.data,to,from,from+4);
  }
 }
 writeFileSync(path,PNG.sync.write(out));
 console.log(`${skin}: 46 cels, including ten-frame run`);
}
