// spikeref.js : the view across the Pit to the spike, as the game draws it, at an upright phone's shape
const {chromium}=require('/home/claude/ilyas/node_modules/playwright');const fs=require('fs');
const {chromiumPath,pageSetup,stageStart,toMoment}=require('/home/claude/ilyas/uiwork/look/places.js');
(async()=>{const b=await chromium.launch({executablePath:chromiumPath()});const p=await b.newPage({viewport:{width:900,height:700}});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});await p.goto('file:///home/claude/work/qa_pit.html');await p.waitForTimeout(500);await p.evaluate(pageSetup);await p.waitForTimeout(1500);
 await p.evaluate(stageStart,['stairsup',false]);await p.evaluate(toMoment,['t5',false]);
 const d=await p.evaluate(()=>{S.gore='off';S.act1.dusk=S.act1.night=S.act1.morning=false;return EnvLook.S.stairs.made.spikePaint(900,1948,EnvLook.pitKit.pal()).cv.toDataURL();});fs.writeFileSync('ref/spike.png',Buffer.from(d.split(',')[1],'base64'));await b.close();})();
