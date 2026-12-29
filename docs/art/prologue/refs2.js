const {chromium}=require('/home/claude/ilyas/node_modules/playwright');const fs=require('fs');
const {chromiumPath,pageSetup,stageStart,toMoment}=require('/home/claude/ilyas/uiwork/look/places.js');
const OUT='/home/claude/work/ref';
(async()=>{const b=await chromium.launch({executablePath:chromiumPath()});const p=await b.newPage({viewport:{width:900,height:700}});
 p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/*',r=>/^file:|^data:/.test(r.request().url())?r.continue():r.abort());
 await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
 await p.goto('file:///home/claude/work/qa_inst.html');await p.waitForTimeout(500);await p.evaluate(pageSetup);await p.waitForTimeout(1500);
 const save=(o)=>{for(const k in o)if(o[k])fs.writeFileSync(`${OUT}/${k}.png`,Buffer.from(o[k].split(',')[1],'base64'));};
 await p.evaluate(()=>{window.box=(x0,y0,w,h,K,fn,bg)=>{const c=document.createElement('canvas');c.width=w*K;c.height=h*K;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);}g.setTransform(K,0,0,K,-x0*K,-y0*K);fn(g);return c.toDataURL();};});
 for(const a of process.argv.slice(2)){const [id,m]=a.split(':');await p.evaluate(stageStart,[id,false]);await p.evaluate(toMoment,[m,false]);
  const o=await p.evaluate(id=>{const X=EnvLook.S[envKey()],o={},K=2;
    if(id==='line'){const M=X.made();for(const k in M)if(M[k]){o['tun_'+k]=M[k].cv.toDataURL();o['info']=(o.info||'')+k+':'+['sc','x0','y0','w','h'].map(q=>q+'='+(M[k][q]&&(+M[k][q]).toFixed(1))).join(',')+' '+M[k].cv.width+'x'+M[k].cv.height+'; ';}
      o.tun_deck=box(-150,-90,1280,960,1,g=>X.paint(g));}
    if(id==='highway'){const B=X.BAND;for(const [k,f] of [['sky','paintSky'],['city','paintCity'],['far','paintFar'],['road','paintRoad'],['near','paintNear'],['drop','paintDrop']]){const b=B[k];o['hw_'+k]=box(0,b.y0,b.P,b.y1-b.y0,1,g=>X[f](g,b.P));}
      o.info=JSON.stringify([B,X.GAR,X.SP]);const S2=X.SP;for(const [k,f] of [['back','paintGarage'],['front','paintRamp'],['fly','paintFly']]){const q=S2[k];o['hw_'+k]=box(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0,1,g=>X[f](g));}
      o.hw_paint=box(-150,-90,1280,960,1,g=>X.paint(g));}
    if(id==='gondola'){o.gon_face=box(-150,-190,1280,990,1,g=>X.face(g,-150,1130,S.t));o.gon_night=box(860,-400,560,1200,1,g=>X.night(g,1420,S.t));o.gon_cradle=box(100,165,760,320,2,g=>{X.cradleBack(g,S.t);},'#7a7a7a');o.gon_front=box(100,410,760,90,2,g=>{X.cradleFront(g);},'#7a7a7a');}
    if(id==='shaft'){o.sh_all=box(-150,-90,1280,960,1,g=>{const c=ctx;ctx=g;try{X.live();}finally{ctx=c;}});o.sh_sec=box(-150,-90,1280,960,1,g=>X.section(g));o.sh_back=box(300,-90,340,960,1,g=>X.backWall(g));o.sh_car=box(380,220,180,300,3,g=>{X.carBody(g,S.t);},'#7a7a7a');o.sh_carf=box(380,180,180,340,3,g=>{X.carFront(g);},'#7a7a7a');}
    return o;},id);
  console.log(id,o.info||'');delete o.info;save(o);}
 await b.close();})();
