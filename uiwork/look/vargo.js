// Lamplight Street (the vargo stage) from its intro to its outro, shot at its moments on auto: Qadir at his door, the fight on the
// bistro's flags, each shot of the film after it (carry.js), the grenade in his hand, the pin, the blast at
// 0 to 2 s, and the walk in. node uiwork/look/vargo.js <page> <outprefix> <w> <h> <dpr> [marks,comma]   (since V75)
const {chromium}=require('playwright'),path=require('path');const [PAGE,OUT,WW,HH,DPR,ONLY]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+WW,height:+HH},deviceScaleFactor:+DPR,isMobile:+WW<900,hasTouch:+WW<900});const p=await ctx.newPage(),errs=[];
  p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.requestAnimationFrame=cb=>{window.__raf=cb;return 1;};});await p.goto('file://'+path.resolve(PAGE));await p.waitForTimeout(300);
  await p.evaluate(()=>{S.soundOn=false;let a=5;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;
    window.__now=performance.now()+1000;window.step=k=>{for(let i=0;i<k;i++){window.__now+=16.7;const f=window.__raf;window.__raf=null;if(f)f(window.__now);}};
    window.R0=window.render;storyGo('vargo');S.storyAuto=true;S.auto=true;step(2);});
  const shots=[];const snap=async(tag)=>{if(ONLY&&!ONLY.split(',').includes(tag))return;await p.screenshot({path:`${OUT}_${tag}.jpg`,type:'jpeg',quality:84});shots.push(tag);};
  const run=async(fn,max,draw)=>p.evaluate(([fn,max,draw])=>{const f=eval(fn);if(!draw)window.render=()=>{};let ok=false;for(let i=0;i<max;i++){if(f()){ok=true;break;}step(1);if(S.say&&i%20===0)storyAdvance();}window.render=window.R0;step(1);return ok;},[fn.toString(),max,draw]);
  const B=t=>`()=>S.bistroBlast!=null&&S.t-S.bistroBlast>=${t}`;
  const marks=[['intro0',()=>S.t>1.2,400],['intro1',()=>S.F[0]&&!S.F[0].offstage&&S.say,3000],['introQ',()=>S.F[1]&&S.F[1].station>330&&S.say,6000],['fight',()=>S.story&&S.story.step==='fight',8000],
    ['fight2',()=>S.story&&S.story.step==='fight'&&(window.__tf=window.__tf||S.t)&&S.t>window.__tf+5,3000],['outro0',()=>S.story&&S.story.key==='vargo'&&S.story.step==='outro',60000],
    ...['kneel','lift','cross','faces','lay','straight','coat','mouth','petals','word','away'].map(k=>[k,`()=>UFILM.view&&UFILM.view.name==='${k}'&&S.t-UFILM.view.t0>UFILM.view.dur*.6`,900]),['pin',()=>!!hero().nadePin,600],
    ['b00',B(0),600],['b05',B(.05),40],['b12',B(.12),40],['b25',B(.25),40],['b45',B(.45),40],['b80',B(.8),60],['b150',B(1.5),90],['in0',()=>UFILM.view&&UFILM.view.name==='in'&&S.t-UFILM.view.t0>.6,400],['in1',()=>UFILM.view&&UFILM.view.name==='in'&&S.t-UFILM.view.t0>3.2,400]];
  for(const [tag,fn,max] of marks){const ok=await run(fn,max,tag.startsWith('b')||tag==='pin');if(ok)await snap(tag);else console.log("missed",tag);}
  console.log(shots.join(' '),errs.slice(0,3));await b.close();})();
