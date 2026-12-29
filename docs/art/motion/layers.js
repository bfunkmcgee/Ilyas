// each still place's painted layer to <out>/<id>.png, two pixels a unit, for maps.py (python3 build.py --qa first):
//   node docs/art/motion/layers.js <out> field:f2 roadblock:f2 vargo:f2 dining:f2 kitchen:f2 platform:t3 deep:f2 lobby:f2 office:f2 roof:t10
const {chromium}=require('../../../node_modules/playwright-core');const L=require('../../../uiwork/look/places.js');
const fs=require('fs');const [,,out,...ids]=process.argv;fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:L.chromiumPath(),args:['--no-sandbox','--allow-file-access-from-files']});
 for(const q of ids){const [id,m]=q.split(':');const p=await b.newPage({viewport:{width:412,height:892},deviceScaleFactor:2});
  p.on('pageerror',e=>console.log(id,'ERR',e.message.slice(0,200)));
  await p.addInitScript(()=>{window.__raf=null;window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
  await p.goto('file://'+require('path').resolve(__dirname,'../../../uiwork/qa_test.html'));await p.waitForFunction(()=>typeof S!=='undefined'&&typeof storyGo==="function",null,{polling:100});
  await p.evaluate(L.pageSetup);const s=L.SHOTS.find(x=>x.id===id);
  await p.evaluate(L.stageStart,[s?s.stage:id,false]);await p.waitForTimeout(1500);await p.evaluate(L.toMoment,[m,false]);await p.waitForTimeout(2500);await p.evaluate(()=>{drawing(true);step(20);});
  const r=await p.evaluate(()=>{const g=SCENE_LY;if(!g)return{no:envKey()};const c=document.createElement('canvas');c.width=2560;c.height=Math.round(2560*g.cv.height/g.cv.width);c.getContext('2d').drawImage(g.cv,0,0,c.width,c.height);
    return{k:g.k,v:g.v,sc:g.sc,lh:g.lh,RC,foot:g.foot,url:c.toDataURL('image/png')};});
  if(r.url){fs.writeFileSync(`${out}/${id}.png`,Buffer.from(r.url.split(',')[1],'base64'));delete r.url;}console.log(id,JSON.stringify(r));await p.close();}
 await b.close();})();
