// refs.js : each place's own still picture at 1 and 2.4 px a unit, nothing live, set for the picture maker
const {chromium}=require('/home/claude/ilyas/node_modules/playwright');const fs=require('fs');
const {chromiumPath,pageSetup,stageStart,toMoment}=require('/home/claude/ilyas/uiwork/look/places.js');
const OUT='/home/claude/work/ref';
const PRE={roadblock:`EnvLook.S.roadblock.cars.on=()=>true;EnvLook.S.roadblock.cars.paint=()=>true;`};
(async()=>{const b=await chromium.launch({executablePath:chromiumPath()});const p=await b.newPage({viewport:{width:900,height:700}});
 p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/*',r=>/^file:|^data:/.test(r.request().url())?r.continue():r.abort());
 await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file:///home/claude/ilyas/uiwork/qa_test.html');await p.waitForTimeout(500);await p.evaluate(pageSetup);await p.waitForTimeout(1500);
 for(const a of process.argv.slice(2)){const [id,m]=a.split(':');await p.evaluate(stageStart,[id,false]);await p.evaluate(toMoment,[m,false]);if(PRE[id])await p.evaluate(PRE[id]);
  for(const K of[1,2.4]){const d=await p.evaluate(K=>{const X=EnvLook.S[envKey()],c=document.createElement('canvas');c.width=1280*K;c.height=960*K;const g=c.getContext('2d');
    // (the wedge the floor leaves at the layer's side: the same painter shifted a little, under it)
    g.setTransform(K,0,0,K,(150-60)*K*1.12,90*K);g.setTransform(K*1.12,0,0,K,150*K*1.12-70*K,90*K);X.paint(g);g.setTransform(K,0,0,K,150*K,90*K);X.paint(g);return c.toDataURL('image/png');},K);
   fs.writeFileSync(`${OUT}/${id}_${K===1?1:2}.png`,Buffer.from(d.split(',')[1],'base64'));}
  console.log(id);}
 await b.close();})();
