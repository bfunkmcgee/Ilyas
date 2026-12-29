const {chromium}=require('/home/claude/ilyas/node_modules/playwright');const fs=require('fs');
const {chromiumPath,pageSetup,stageStart,toMoment}=require('/home/claude/ilyas/uiwork/look/places.js');
(async()=>{const b=await chromium.launch({executablePath:chromiumPath()});const p=await b.newPage({viewport:{width:900,height:700}});
 p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/*',r=>/^file:|^data:/.test(r.request().url())?r.continue():r.abort());
 await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file:///home/claude/work/qa_inst.html');await p.waitForTimeout(500);await p.evaluate(pageSetup);await p.waitForTimeout(1500);
 await p.evaluate(stageStart,['shaft',false]);await p.evaluate(toMoment,['t2',false]);
 const o=await p.evaluate(()=>{const X=EnvLook.S.shaft,box=(x0,y0,w,h,K,fn,bg)=>{const c=document.createElement('canvas');c.width=w*K;c.height=h*K;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);}g.setTransform(K,0,0,K,-x0*K,-y0*K);fn(g);return c.toDataURL();};
  const s=S.shaft,y=s.y,o={};s.y=930;o.sh_run=box(-150,-90,1280,640,1,g=>{X.backWall(g);X.leftWall(g);X.section(g);});s.y=260;o.sh_land=box(-150,-90,1280,640,1,g=>{X.backWall(g);X.leftWall(g);X.section(g);});s.y=y;return o;});
 for(const k in o)fs.writeFileSync(`ref/${k}.png`,Buffer.from(o[k].split(',')[1],'base64'));
 // the office's desk, its back and its front
 await p.evaluate(stageStart,['office',false]);await p.evaluate(toMoment,['f1',false]);
 const d=await p.evaluate(()=>{const PR=CanvasRenderingContext2D.prototype;for(const f of['fill','stroke','fillRect','drawImage']){const o=PR[f];PR[f]=function(...a){if(this.globalCompositeOperation==='lighter')return;return o.apply(this,a);};}
  const q=S.props.find(q=>q.type==='desk');if(!q)return null;const r={pts:q.pts.map(z=>{const w=P(z.x,z.y,q.dep);return[w.x,w.y];}),dep:q.dep};const K=5,x0=690,y0=250,w=210,h=180;for(const b of[0,1]){const c=document.createElement('canvas');c.width=w*K;c.height=h*K;const g=c.getContext('2d');g.setTransform(K,0,0,K,-x0*K,-y0*K);const C0=ctx;ctx=g;try{drawDesk(q,!!b);}finally{ctx=C0;}r['d'+b]=c.toDataURL();}return r;});
 if(d){for(const b of[0,1])fs.writeFileSync(`spr/office_desk${b}.png`,Buffer.from(d['d'+b].split(',')[1],'base64'));console.log(JSON.stringify(d.pts),d.dep);}
 await b.close();})();
