// props.js : every loose thing of the kitchen, the lobby, the office, the checkpoint and the stations, drawn alone at rest by the game, at K px a unit
const {chromium}=require('/home/claude/ilyas/node_modules/playwright');const fs=require('fs');
const {chromiumPath,pageSetup,stageStart,toMoment}=require('/home/claude/ilyas/uiwork/look/places.js');
const K=6;
(async()=>{const b=await chromium.launch({executablePath:chromiumPath()});const p=await b.newPage({viewport:{width:900,height:700}});
 p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/*',r=>/^file:|^data:/.test(r.request().url())?r.continue():r.abort());
 await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file:///home/claude/work/qa_inst.html');await p.waitForTimeout(500);await p.evaluate(pageSetup);await p.waitForTimeout(1500);
 const all={};
 for(const a of process.argv.slice(2)){const [id,m]=a.split(':');await p.evaluate(stageStart,[id,false]);await p.evaluate(toMoment,[m,false]);
  const o=await p.evaluate(([K])=>{const k=envKey(),X=EnvLook.S[k],out=[];
    const grab=(fn)=>{const W2=1300,H2=620,c=document.createElement('canvas');c.width=W2*2;c.height=H2*2;const g=c.getContext('2d',{willReadFrequently:true});const PR=CanvasRenderingContext2D.prototype,MU=['fill','stroke','fillRect','drawImage','fillText'];if(!window.__mu){window.__mu=1;for(const f of MU){const o=PR[f];PR[f]=function(...a){if(window.__noL&&(this.globalCompositeOperation==='lighter'))return;return o.apply(this,a);};}}const run=(c,g,K,x0,y0)=>{const C0=ctx;window.__noL=true;g.setTransform(K,0,0,K,-x0*K,-y0*K);ctx=g;let r;try{r=fn();}finally{ctx=C0;window.__noL=false;}return r;};
      const r=run(c,g,2,-170,-60);if(r===false)return null;const d=g.getImageData(0,0,c.width,c.height).data;let x0=1e9,x1=-1,y0=1e9,y1=-1;
      for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>150){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
      if(x1<0)return null;x0=x0/2-170-3;x1=x1/2-170+3;y0=y0/2-60-3;y1=y1/2-60+3;const c2=document.createElement('canvas');c2.width=Math.ceil((x1-x0)*K);c2.height=Math.ceil((y1-y0)*K);run(c2,c2.getContext('2d'),K,x0,y0);
      return{x0,y0,w:c2.width/K,h:c2.height/K,png:c2.toDataURL()};};
    const pt=(q,d)=>{const z=P(q.x,q.y,d);return[+z.x.toFixed(2),+z.y.toFixed(2)];};
    S.cleaver={state:'hand'};const seen={};for(const q of S.props||[]){if(q.broken)continue;const key=k+'_'+q.type+(q.s<0?'_l':'')+(seen[q.type+(q.s<0)+Math.round(q.w||0)]?'x':'');if(seen[key])continue;seen[key]=1;const G=grab(()=>drawProp(q));if(!G){out.push({key,type:q.type,none:1});continue;}
      out.push({key,type:q.type,s:q.s,dep:q.dep,dz:q.dz,pts:q.pts.slice(0,4).map(z=>pt(z,q.dep)),...G});}
    if(S.table&&S.table.on&&X.table){const T=S.table,G=grab(()=>X.table());if(G)out.push({key:k+'_table',type:'table',dep:T.dep,pts:T.pts.slice(0,4).map(z=>pt(z,T.dep)),...G});}
    const ls={};for(const L of S.lamps||[]){if(ls[L.kind])continue;ls[L.kind]=1;const G=grab(()=>drawLamp(L));if(G)out.push({key:k+'_lamp_'+L.kind,type:'lamp',pts:[pt(L.p,L.dep),pt({x:L.x,y:L.ay},L.dep)],...G});}
    for(const w of S.divs||[]){out.push({key:k+'_div_'+w.mat,type:'div',none:1,info:[w.x,w.d0,w.d1,w.h,w.mat]});}
    const ws={};for(const w of (S.wares||[])){if(ws[w.kind]||w.sil)continue;ws[w.kind]=1;const G=grab(()=>drawWare(w));const z=P(w.x,w.y,w.dep);if(G)out.push({key:k+'_ware_'+w.kind,type:'ware',pts:[[z.x,z.y]],...G});}
    return out;},[K]);
  for(const q of o||[]){if(q.png)fs.writeFileSync(`spr/${q.key}.png`,Buffer.from(q.png.split(',')[1],'base64'));delete q.png;if(!all[q.key])all[q.key]=q;}
  console.log(id,(o||[]).map(q=>q.key+(q.none?'(-'+(q.info||'')+')':` ${q.w.toFixed(0)}x${q.h.toFixed(0)}`)).join(' | '));}
 fs.writeFileSync('spr/props.json',JSON.stringify(all,null,1));await b.close();})();
