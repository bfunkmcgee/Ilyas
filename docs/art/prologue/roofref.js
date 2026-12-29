const {chromium}=require('/home/claude/ilyas/node_modules/playwright');const fs=require('fs');
const {chromiumPath,pageSetup,stageStart,toMoment}=require('/home/claude/ilyas/uiwork/look/places.js');
(async()=>{const b=await chromium.launch({executablePath:chromiumPath()});const p=await b.newPage({viewport:{width:412,height:714}});
 await p.route('**/*',r=>/^file:|^data:/.test(r.request().url())?r.continue():r.abort());await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file:///home/claude/ilyas/uiwork/qa_test.html');await p.waitForTimeout(500);await p.evaluate(pageSetup);await p.waitForTimeout(1500);await p.evaluate(()=>EnvLook.picsOff(true));
 await p.evaluate(stageStart,['roof',false]);await p.evaluate(toMoment,['t4',false]);
 const d=await p.evaluate(()=>{const X=EnvLook.S.roof,c=document.createElement('canvas');c.width=1280;c.height=512;const g=c.getContext('2d');drawing(true);step(2);g.setTransform(1,0,0,1,150,392);X.paint(g);const im=g.getImageData(640,304,1,1).data;g.fillStyle=`rgb(${im[0]},${im[1]},${im[2]})`;g.fillRect(-150,-392,1280,303);const A=EnvLook.above.roof;if(A)g.drawImage(A,-160,-392,A.width/1.6,A.height/1.6);X.paint&&0;return c.toDataURL();});
 fs.writeFileSync('ref/roof_top_ink.png',Buffer.from(d.split(',')[1],'base64'));await b.close();})();
