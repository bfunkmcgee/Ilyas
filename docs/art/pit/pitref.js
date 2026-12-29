// pitref.js name ... : a place of the Pit as the game draws it, nobody in it, everything that stands in it: the whole column, sky to foot
const {chromium}=require('/home/claude/ilyas/node_modules/playwright');const fs=require('fs');
const {chromiumPath,pageSetup,stageStart,toMoment}=require('/home/claude/ilyas/uiwork/look/places.js');
const OUT='/home/claude/work/ref';
// name: stage, moment, the top and the foot of the column, what to set
const N='S.act1.night=true;S.act1.dusk=S.act1.morning=false;',D='S.act1.night=S.act1.dusk=S.act1.morning=false;',U='S.act1.dusk=true;S.act1.night=S.act1.morning=false;',M='S.act1.morning=true;S.act1.night=S.act1.dusk=false;';
const J={yard:['yardroam','t2',-730,1254,D],yardn:['yardroam','t2',-730,1254,N],yardm:['yardroam','t2',-730,1254,M],yardd:['yardroam','t2',-730,1254,U],
 lane:['lane1','t2',-730,1254,D],lanen:['lane1','t2',-730,1254,N],laned:['lane1','t2',-730,1254,U],lanem:['lane1','t2',-730,1254,M],
 stairs:['stairsup','t5',-730,870,D+'S.act1.spikeView=0;'],stairsd:['toll','t3',-730,870,U+'S.act1.spikeView=0;'],shstair:['shelfstair','t5',-730,870,D],shstaird:['stairsdown','t5',-730,870,U],
 shelf:['shelf','t5',-730,870,D],roof:['roof1','t3',-90,870,''],kitchen:['kitchen1','t3',-90,870,''],backroom:['backroom','t4',-90,870,''],backroom2:['lostprop','t4',-90,870,'']};
(async()=>{const b=await chromium.launch({executablePath:chromiumPath()});const p=await b.newPage({viewport:{width:900,height:700}});
 p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/*',r=>/^file:|^data:/.test(r.request().url())?r.continue():r.abort());
 await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file:///home/claude/work/qa_pit.html');await p.waitForTimeout(500);await p.evaluate(pageSetup);await p.waitForTimeout(1500);
 const names=process.argv.slice(2);
 for(const id of names){const [st,m,y0,y1,pre]=J[id];await p.evaluate(stageStart,[st,false]);await p.evaluate(toMoment,[m,false]);
  for(const K of[1,2.4]){const d=await p.evaluate(([K,y0,y1,pre])=>{if(pre)eval(pre);SCENE_LY=null;const X=EnvLook.S[envKey()],c=document.createElement('canvas');c.width=1280*K;c.height=(y1-y0)*K;const g=c.getContext('2d'),KT=EnvLook.pitKit;
    const T=(k=1)=>g.setTransform(K*k,0,0,K,k>1?150*K*1.12-70*K:150*K,-y0*K);
    const PR=CanvasRenderingContext2D.prototype,MU=['fill','stroke','fillRect','drawImage','fillText'];if(!window.__mu){window.__mu=1;for(const f of MU){const o=PR[f];PR[f]=function(...a){if(window.__noL&&this.globalCompositeOperation==='lighter')return;return o.apply(this,a);};}}
    // the still layer (the wedge at its sides from the same painter shifted a little, under it); then the picture above it
    if(y0<-90){let up=null;const u0=KT.upper;KT.upper=(k,t,fn)=>{up=[t,fn];};const C0=ctx,cv0=document.createElement('canvas');cv0.width=cv0.height=8;ctx=cv0.getContext('2d');T();X.paint(g);try{X.live();}finally{ctx=C0;KT.upper=u0;}
      T();g.clearRect(-400,y0-10,2000,y1-y0+20);if(up){g.save();g.beginPath();g.rect(-200,y0-2,1400,-90+3-y0);g.clip();up[1](g,-150,1130,Math.min(up[0],y0),-87);g.restore();}
      const lc=document.createElement('canvas');lc.width=c.width;lc.height=(y1+90)*K;const lg=lc.getContext('2d');lg.setTransform(K*1.12,0,0,K,150*K*1.12-70*K,90*K);X.paint(lg);lg.setTransform(K,0,0,K,150*K,90*K);X.paint(lg);g.setTransform(1,0,0,1,0,0);g.drawImage(lc,0,(-90-y0)*K);}
    else{T(1.12);X.paint(g);T();X.paint(g);}
    T();window.__noL=true;const C0=ctx,sm=KT.smoke;KT.smoke=()=>{};ctx=g;try{const Md=X.made;if(Md&&Md.strung){const P=KT.pal();Md.strung(g,P,Md.G(),2,true,1,true);Md.washing(g,P,Md.G(),2,true);}if(Md&&Md.hung)Md.hung(g,KT.pal(),2);if(Md&&Md.plants){const P=KT.pal();Md.plants(g,P,Md.grow().live,null);Md.clothsLive(g,2,P);Md.southLive(g,2,P,true);for(const b2 of Md.FLOCK)b2.s0=b2.s0||b2.s,b2.s=0;}
      const dp=KT.drawPiece;const pc=X.pieces?X.pieces():[];pc.sort((a,b)=>b.d-a.d);
      for(const q of pc){let n=0;if(/gate/i.test(q.draw.name)||/Gate/.test(String(q.draw)))continue;if(q.draw.toString().includes('SCENE_LY')||q.over)continue;g.save();try{q.draw(g);}catch(e){}g.restore();}
      if(X.fore){g.save();X.fore(g);g.restore();}
      if(Md&&Md.FLOCK)for(const b2 of Md.FLOCK)b2.s=b2.s0;}finally{ctx=C0;window.__noL=false;KT.smoke=sm;}
    return c.toDataURL('image/png');},[K,y0,y1,pre]);
   fs.writeFileSync(`${OUT}/${id}_${K===1?1:2}.png`,Buffer.from(d.split(',')[1],'base64'));}
  console.log(id);}
 await b.close();})();
