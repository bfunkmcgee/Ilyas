// node uiwork/engine/ab.js <page.html> <out.json> [frames] : every frame's picture as a number, to set two builds side by side.
// A build's page is opened plain (no Phaser view, no layers, no drawn movement: the game's own canvas is the whole picture), with a
// fake clock and seeded dice, and played through a list of moments (a lab fight, story stages at a moment each); each drawn frame
// of the game's canvas is read back and hashed. Two runs of one build give the same numbers (run it twice to see: a scene that does
// not is named by compare.py), so two builds that draw the same give the same too, and the first frame that differs is where to look.
// (kept from V122's work on the painters' garbage: nothing drawn changed, and this is what said so)
// env: SCN=lab:street,dining:f5,... to choose the moments; DPR (1); Q: more for the page's address (Q='&vpoison' spoils the
// painters' scratch points as each frame ends: FramePts, sk_figui.js, so a point kept past its frame shows as a frame that differs)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const L=require(path.join(__dirname,'..','look','places.js'));
const PAGE=path.resolve(process.argv[2]),OUT=process.argv[3],N=+(process.argv[4]||150),DPR=+(process.env.DPR||1);
// (VIEW=412x714 and DPR=2 are the look review's phone: a painter draws more at a finer scale, and what it draws only there is
// only seen there. V122's first comparison ran at one pixel a point and missed the coat's piping, which the review then found)
const [VW,VH]=(process.env.VIEW||'390x844').split('x').map(Number),PR=DPR;
const SCN=(process.env.SCN||'lab:street,lab:field,dining:f5,office:f4,lobby:f4,yard1:t12,sh1:f4,toll:f4,gondola:f3,highway:f4,roof:t16,deep:f4').split(',');
(async()=>{const b=await chromium.launch({executablePath:L.chromiumPath()}),res={};
  for(const sc of SCN){const [kind,arg]=sc.split(':');
    const p=await (await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:PR,isMobile:VW<900,hasTouch:VW<900})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
    await p.addInitScript(()=>{window.requestAnimationFrame=cb=>{if(cb.name==='frame')window.__raf=cb;return 1;};});
    await p.goto('file://'+PAGE+'?lab&host=0&layers=0&lamps=0&motion=0'+(process.env.Q||''));await p.waitForTimeout(900);
    await p.evaluate(L.pageSetup);await p.evaluate(()=>{try{storyMenu(false);document.body.classList.remove('story');}catch(e){}});
    let gone=false;
    if(kind==='lab')await p.evaluate(L.labShot,arg);else{await p.evaluate(L.stageStart,[kind,false]);const r=await p.evaluate(L.toMoment,[arg,false]);gone=!!(r&&r.gone);}
    const hs=gone?[]:await p.evaluate(n=>{drawing(true);const out=[];const g=cv.getContext('2d');
      for(let i=0;i<n;i++){step(1);const d=new Uint32Array(g.getImageData(0,0,cv.width,cv.height).data.buffer);let h=2166136261;for(let k=0;k<d.length;k+=3){h^=d[k];h=Math.imul(h,16777619);}out.push(h>>>0);}
      return out;},N);
    res[sc]={frames:hs,errs,gone};console.log(sc,hs.length,'frames',errs.length?'errors '+errs[0]:'',gone?'(stage ended first)':'');await p.close();}
  fs.writeFileSync(OUT,JSON.stringify(res));await b.close();})();
