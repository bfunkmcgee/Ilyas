// A scene filmed as a player sees it, for whoever judges it (the cinematic reviewer, .claude/agents/cinematic-reviewer.md): its shots, its
// cuts, its words and how its people move, from the published page with the 3D, the layers and the bars on, an upright phone by default.
//   node uiwork/film.js <out dir> <stage> [--shots a,b] [--scene intro|outro|<set piece>|none] [--fight secs] [--fps 60|30|12|6] [--size 412x714]
//                       [--join secs] [--reduce] [--list]
//   node uiwork/film.js <out dir> --close 21.33,21.38,21.42 [--box 60,200,360,520] [--wide 412] [--name blade]
// With no more than a stage it films every scene of it (its opening, the set pieces in its fight, its close) at 12 pictures a second and a
// second and a half of what comes after. --list draws nothing and says what shots there are, how long each is up and what is said: seconds.
// --shots films only those shots, a third of a second either side of each; at --fps 60 every picture is drawn, and only then are the motion's
// numbers given. --fight films so many seconds from the fight's first turn as well. Stages: STAGES in sk_story.js, and shaft, lanternup, gondola, officeback.
// --close draws nothing new: it puts pictures already filmed there side by side, enlarged (seconds, or 21.3-21.6 for every one between; the box is in
// the picture's own points; the bars are left off without one), as close-<name>.jpg. The sheets are for finding things, this is for judging them.
// The scenes run at a player's pace (lines held as long as he gets them), the fights on auto.
// Writes: board-N.jpg (each shot's first, middle and last picture), cuts-N.jpg (the last picture before each cut beside the first after it),
//   strip-N.jpg (every picture in order; with --shots or at 30 and over, strip-<shot>-N.jpg), film.mp4 where there is an ffmpeg, frames/ (f_ and the
//   sixtieths of a second from the stage's start: 21.38 s is f_001283.jpg), and shots.json:
//   for each shot when it comes (seconds on the screen from the stage's start), how long it is up, the game's own time in it (less than
//   the screen's: slow motion), what is said over it, how light it is, how far the picture jumps at the cut into it (of 255: under about 12 the
//   two are nearly one picture), and at --fps 60 `motion`. And `lines`: every line said, how long it stands and the characters a second it asks to be read at.
// motion, a lead to look at and never a verdict: `pops`, a picture that changes far more than those either side of it with no cut there;
//   `still`, runs of pictures that do not change at all; `joints`, for each figure in 3D, an elbow, knee, hand, foot or head that goes far in one picture and not
//   in the ones round it, in shares of a limb; `slides`, a foot that is down and travels, in the game's units a picture (not on anything that moves).
// A picture takes a quarter to two fifths of a second to draw here (WebGL in software): 30 seconds of film at 12 a second is two to three minutes, a
// second at 60 is 15 to 25 seconds. No measure here sees one thing go through another: only eyes do. How long a picture takes here says nothing of a phone.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const {chromiumPath}=require('./look/places.js');
const A=process.argv.slice(2),opt={},pos=[];for(let i=0;i<A.length;i++){if(/^--/.test(A[i])){const k=A[i].slice(2);opt[k]=/^(list|reduce)$/.test(k)?true:A[++i];}else pos.push(A[i]);}
const [OUT,STAGE]=pos;if(!OUT||!STAGE&&!opt.close){console.error('usage: node uiwork/film.js <out dir> <stage> [--list] [--shots a,b] [--scene intro] [--fight secs] [--fps 60|30|12|6] [--size 412x714] [--join secs] [--reduce]');process.exit(2);}
const FPS=+(opt.fps||12),EV=Math.max(1,Math.round(60/FPS)),[Wd,Ht]=(opt.size||'412x714').split('x').map(Number),SHOTS=opt.shots?opt.shots.split(','):null,JOIN=Math.round(60*+(opt.join??1.5));
const PAGE=process.env.PAGE||path.join(__dirname,'..','ragdoll-skirmish-lab.html'),FR=path.join(OUT,'frames');
if(!fs.existsSync(PAGE)){console.error('no page: python3 build.py first');process.exit(2);}
if(!opt.close)fs.rmSync(FR,{recursive:true,force:true});fs.mkdirSync(FR,{recursive:true});if(!opt.close)for(const f of fs.readdirSync(OUT))if(/^(board|cuts|strip)-.*\.jpg$|^film\.mp4$|^shots\.json$/.test(f))fs.unlinkSync(path.join(OUT,f));

// (the published page gets its charset from the wrapper it is put up in: a copy with it here, or a curled apostrophe is read as three letters)
const COPY=path.resolve(OUT,'page.html');if(!opt.close)fs.writeFileSync(COPY,'<meta charset="utf-8">\n'+fs.readFileSync(PAGE,'utf8'));

// ---------- in the page ----------
function setup(){S.soundOn=false;const R=window.render;
  // one picture of a sixtieth of a second: the game's own frame, and drawn (Phaser's frame with it) when it is to be seen
  const run=draw=>{window.render=draw?R:()=>{};window.__now+=1000/60;const L=window.__rafs;window.__rafs=[];
    try{for(const f of L){if(draw||f.name==='frame'){try{f(window.__now);}catch(e){window.__err=window.__err||String(e&&e.stack||e).slice(0,300);}}else window.__rafs.push(f);}}finally{window.render=R;}
    if(!draw)ST_LB+=((S.letter?1:0)-ST_LB)*.08;};   // (the bars come and go a step a drawing, sk_storyui.js: here a step a picture, drawn or not)
  // the shot that is up: a filmed one by its name (UFILM, the fall's V.view), else the scene, else the fight
  const view=()=>{const F=typeof FallCut!=='undefined'&&FallCut.V,v=UFILM.view||(F&&S.arenaKey==='fall'?F.view:null);return v?{n:v.name}:F&&S.arenaKey==='fall'&&F.kind?{n:'memory-'+F.kind}:null;};
  const seen=[];let hooked=false;
  const hook=()=>{const f=typeof THREED!=='undefined'&&THREED.fig&&THREED.fig();if(hooked||!f)return;let P=f;while(P&&!Object.prototype.hasOwnProperty.call(P,'pose'))P=Object.getPrototypeOf(P);if(!P)return;hooked=true;
    const pose=P.pose;P.pose=function(){const r=pose.apply(this,arguments);if(this.j3)seen.push(this);return r;};};
  const ids=new Map(),nameOf=f=>{const F=S.F.find(q=>THREED.figOf(q)===f);if(F)ids.set(f,F.name);return ids.get(f)||'someone';};
  const joints=()=>{const out={};for(const f of seen){const j=f.j3,m=f.root.matrix.elements,w=p=>{const q=f.W(p);return[0,1,2].map(i=>+(q[0]*m[i]+q[1]*m[4+i]+q[2]*m[8+i]+m[12+i]).toFixed(2));};
      if(!j.K[0]||!j.K[1])continue;const n=nameOf(f);out[n]={P:w(j.P),C:w(j.C),head:j.head?w(j.head.p):null,S:j.S.map(w),E:j.E.map(w),H:j.H.map(w),hip:j.hip.map(w),K:j.K.map(w),A:j.A.map(w),mount:!!(S.F.find(q=>q.name===n)||{}).mount};}
    seen.length=0;return out;};
  // (on auto, but while a line of a scene is up: on auto it stands for less time than a player gets it, speak in sk_story.js)
  window.filmStep=draw=>{S.auto=S.storyAuto=!(S.cut&&S.say);if(draw)hook();seen.length=0;const a=S.t;run(draw);const V=view(),st=S.story;
    const o={t:+S.t.toFixed(4),dt:+(S.t-a).toFixed(5),stage:st&&st.key,step:st&&st.step,scene:S.cut?S.cut.name.split(':').pop():null,view:V&&V.n,fight:S.game.phase==='input'||S.game.phase==='exchange',ended:!st||!!st.ended,
      say:S.say?(S.say.who+': '+S.say.text):S.thought?'(thought) '+S.thought.text:null,cam:[cam.x,cam.viewW,cam.T||0]};
    if(draw){o.joints=joints();o.err=window.__err||(typeof THREED!=='undefined'&&THREED.err)||null;}return o;};
  // k pictures on with nothing drawn; stops when the story does, or so many pictures into another stage
  window.filmRun=(k,stage,after)=>{const all=[];let on=0;while(k-->0){const o=window.filmStep(false);all.push(o);if(o.stage!==stage)on++;if(o.ended||after!=null&&on>after)break;}return all;};}
// (the sheets are put together, and the pictures compared, on a page of their own)
function sheetPage(){const load=s=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=s;}),C=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  const T=48,small=i=>{const c=C(T,T),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,i.height*.105,i.width,i.height*.79,0,0,T,T);return x.getImageData(0,0,T,T).data;};
  window.keep={};window.read=async(k,s)=>{keep[k]=small(await load(s));};window.light=k=>{const d=keep[k];let s=0;for(let i=0;i<d.length;i+=4)s+=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];return+(s/(d.length/4)).toFixed(0);};
  window.far=(a,b)=>{const p=keep[a],q=keep[b];let s=0;for(let i=0;i<p.length;i++)if(i%4<3)s+=Math.abs(p[i]-q[i]);return+(s/(p.length*.75)).toFixed(2);};
  // rows of cells [{src,label}], each cell w wide; a gap after every `group`
  window.sheet=async(cells,w,cols,group,box)=>{const I=[];for(const c of cells)I.push(c?await load(c.src):null);const r0=I.find(Boolean),[bx,by,bX,bY]=box||[0,0,r0.width,r0.height],h=Math.round(w*(bY-by)/(bX-bx)),L=30,g=6,G=16,rows=Math.ceil(cells.length/cols),gaps=group?Math.ceil(cols/group)-1:0,c=C(cols*(w+g)+gaps*G+g,rows*(h+L+g)+g),x=c.getContext('2d');
    x.fillStyle='#17181b';x.fillRect(0,0,c.width,c.height);x.font='12px sans-serif';x.textBaseline='top';
    cells.forEach((q,i)=>{if(!q)return;const k=i%cols,X=g+k*(w+g)+(group?Math.floor(k/group)*G:0),Y=g+Math.floor(i/cols)*(h+L+g);x.imageSmoothingQuality='high';x.drawImage(I[i],bx,by,bX-bx,bY-by,X,Y+L,w,h);x.fillStyle='#f3ead6';(q.label||'').split('\n').slice(0,2).forEach((s,n)=>{while(s.length>4&&x.measureText(s).width>w)s=s.slice(0,-2);x.fillText(s,X,Y+1+n*14);});});
    return c.toDataURL('image/jpeg',.86);};}

(async()=>{const t00=Date.now(),b=await chromium.launch({executablePath:chromiumPath(),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),errs=[];
  if(opt.close){const have=fs.readdirSync(FR).map(f=>+f.slice(2,8)).sort((a,b)=>a-b),N=[...new Set(opt.close.split(',').flatMap(q=>{const [a,z]=q.split('-').map(v=>Math.round(v*60));return z?have.filter(n=>n>=a&&n<=z):[have.reduce((m,n)=>Math.abs(n-a)<Math.abs(m-a)?n:m,1e9)];}))].filter(n=>have.includes(n)).slice(0,24);
    if(!N.length){console.error('no such pictures in '+FR);process.exit(2);}const q=await(await b.newContext()).newPage();await q.evaluate(sheetPage);const w=+(opt.wide||412),cols=Math.max(1,Math.min(N.length,Math.floor(1600/(w+6)))),f=path.join(OUT,'close-'+(opt.name||N[0])+'.jpg');
    const [sw,sh]=JSON.parse(fs.readFileSync(path.join(OUT,'shots.json'))).size,box=opt.box?opt.box.split(',').map(Number):[0,Math.floor(sh*.105),sw,Math.ceil(sh*.895)];
    const u=await q.evaluate(([c,w,k,x])=>sheet(c,w,k,0,x),[N.map(n=>({src:'data:image/jpeg;base64,'+fs.readFileSync(path.join(FR,'f_'+String(n).padStart(6,'0')+'.jpg')).toString('base64'),label:(n/60).toFixed(2)+'s'})),w,cols,box]);fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));console.log(f+'  '+N.length+' pictures');await b.close();return;}
  const open=async()=>{const p=await(await b.newContext({viewport:{width:Wd,height:Ht},deviceScaleFactor:1,isMobile:Wd<700||Ht<500,hasTouch:true,reducedMotion:opt.reduce?'reduce':'no-preference'})).newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
    await p.route(/^https?:/,r=>r.abort());
    await p.addInitScript(()=>{window.__rafs=[];window.requestAnimationFrame=cb=>{window.__rafs.push(cb);return window.__rafs.length;};
      let a=0x2F6E2B1;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};window.__now=1e6;performance.now=()=>window.__now;Date.now=()=>1.7e12+window.__now;});
    await p.goto('file://'+COPY+'?host=2&scene=none&layers=1&motion=1&lamps=1');await p.waitForTimeout(2000);await p.evaluate(setup);
    if(!await p.evaluate(k=>STAGES.some(s=>s.key===k),STAGE)){console.error('no stage '+STAGE+'. There are: '+await p.evaluate(()=>STAGES.map(s=>s.key).join(' ')));process.exit(2);}
    await p.evaluate(k=>{S.seedNext=41;SimDice.own=true;storyGo(k);},STAGE);return p;};
  // ----- once through with nothing drawn: what shots there are and when -----
  let p=await open();const rows=[null];while(rows.length<60*480){const r=await p.evaluate(([k,s,j])=>filmRun(k,s,j),[600,STAGE,JOIN]);rows.push(...r);if(r.length<600)break;}await p.context().close();
  const shots=[];let cur=null,fight0=null;
  for(let n=1;n<rows.length;n++){const o=rows[n],l=rows[n-1],name=o.view||(o.stage!==STAGE?'next: '+(o.stage||'the end'):o.scene||o.step||'?');o.n=n;if(fight0==null&&o.fight&&o.step==='fight'&&!o.scene)fight0=n;
    // (a cut in the side-on picture: the page's camera somewhere else from one picture to the next)
    const jump=l&&!o.view&&!l.view&&(Math.abs(o.cam[0]-l.cam[0])>.14*l.cam[1]||Math.abs(o.cam[2]-l.cam[2])>.14*l.cam[1]||Math.abs(Math.log(o.cam[1]/l.cam[1]))>.10);
    if(!cur||cur.name!==name||cur.stage!==o.stage||jump){cur={name,stage:o.stage,scene:o.scene,from:n,to:n,game:0,filmed:!!o.view,cut:jump&&cur&&cur.name===name?'the camera':null,words:[],files:[]};shots.push(cur);}
    cur.to=n;cur.game+=o.dt;if(o.say&&cur.words[cur.words.length-1]!==o.say)cur.words.push(o.say);o.shot=cur;}
  // (a shot of one picture is a hand-over's leftover, not a shot: it goes to the one before it)
  for(let i=shots.length-1;i>0;i--){const s=shots[i],a=shots[i-1];if(s.to-s.from<3&&!s.words.length&&s.stage===a.stage){for(let n=s.from;n<=s.to;n++)rows[n].shot=a;a.to=s.to;a.game+=s.game;shots.splice(i,1);}}
  // ----- and again, drawing what is wanted -----
  const want=new Uint8Array(rows.length+1),mark=(a,z,v)=>{for(let n=Math.max(1,a);n<=Math.min(rows.length-1,z);n++)want[n]=Math.max(want[n],v);},hit=[];
  for(const [i,s] of shots.entries()){const o=rows[s.from],ask=SHOTS?SHOTS.includes(s.name):s.scene&&s.stage===STAGE&&(!opt.scene||s.scene===opt.scene);if(ask)hit.push(s);const after=!SHOTS&&i&&hit.includes(shots[i-1])&&!ask;
    if(ask){mark(s.from-(SHOTS?20:0),s.to+(SHOTS?20:0),2);}else if(after)mark(s.from,s.from+JOIN,2);void o;}
  if(opt.fight&&fight0)mark(fight0,fight0+60*opt.fight,2);
  if(SHOTS)for(const k of SHOTS)if(!shots.some(s=>s.name===k)){console.error('no shot '+k+' in '+STAGE+'. There are: '+[...new Set(shots.map(s=>s.name))].join(' '));process.exit(2);}
  // 1: drawn and not kept (what eases in settles), 2: kept
  const keep=new Uint8Array(rows.length+1);if(!opt.list)for(let n=1;n<rows.length;n++)if(want[n]===2&&(n%EV===0||rows[n].shot.from===n||rows[n].shot.to===n||!want[n-1]||want[n-1]<2)){keep[n]=2;}
  if(!opt.list)for(let n=1;n<rows.length;n++)if(keep[n]===2&&want[n-1]!==2)for(let k=Math.max(1,n-12);k<n;k++)if(!keep[k])keep[k]=1;
  const total=keep.reduce((a,v)=>a+(v?1:0),0);let n=0,done=0;
  if(total){console.error('  '+total+' pictures to draw, about '+Math.round(total*.3)+' s');p=await open();let end=rows.length-1;while(end&&!keep[end])end--;
    while(n<end){let k=0;while(n+k+1<=end&&!keep[n+k+1])k++;if(k){const r=await p.evaluate(([k,s])=>filmRun(k,s,null).length,[k,STAGE]);n+=r;if(r<k)break;continue;}
      n++;const o=await p.evaluate(()=>filmStep(true)),l=rows[n];if(Math.abs(o.t-l.t)>.02&&!errs.drift){errs.drift=1;errs.push('the second time through is not the first from '+(n/60).toFixed(2)+' s (a fight can go its own way)');}
      Object.assign(l,{joints:o.joints,err:o.err});if(keep[n]===2){l.file='f_'+String(n).padStart(6,'0')+'.jpg';await p.screenshot({path:path.join(FR,l.file),type:'jpeg',quality:86});l.shot.files.push([n,l.file]);}
      if(++done%100===0)console.error('  '+done+' drawn, '+((Date.now()-t00)/1000).toFixed(0)+' s gone');}}
  rows.shift();
  // (every line said: how long it stands on the screen, and the characters a second it asks of whoever reads it)
  const lines=[];{let L=null;for(const r of rows){if(!L||L.text!==r.say){L=r.say?{text:r.say,at:+(r.n/60).toFixed(2),up:0,over:[]}:null;if(L)lines.push(L);}if(L){L.up++;if(!L.over.includes(r.shot.name))L.over.push(r.shot.name);}}
    for(const q of lines){q.up=+(q.up/60).toFixed(2);q.cps=+(q.text.replace(/^[^:]*: |^\(thought\) /,'').length/q.up).toFixed(1);}}
  // ----- the sheets and the numbers -----
  const S1=await(await b.newContext()).newPage();await S1.evaluate(sheetPage);const src=f=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(FR,f)).toString('base64'),sec=k=>(k/60).toFixed(2)+'s';
  const put=async(name,cells,w,cols,group,per)=>{for(let i=0,k=1;i<cells.length;i+=per,k++){const u=await S1.evaluate(([c,w,cols,g])=>sheet(c,w,cols,g),[cells.slice(i,i+per),w,cols,group]);fs.writeFileSync(path.join(OUT,name+'-'+k+'.jpg'),Buffer.from(u.split(',')[1],'base64'));}};
  const pics=rows.filter(r=>r.file);for(const r of pics)await S1.evaluate(([k,s])=>read(k,s),[r.n,src(r.file)]);
  const wide=Wd>Ht,board=[],cuts=[],out=[];let prev=null;
  for(const s of shots){const F=s.files,e={name:s.name,stage:s.stage,scene:s.scene,at:+(s.from/60).toFixed(2),up:+((s.to-s.from+1)/60).toFixed(2),game:+s.game.toFixed(2),filmed:s.filmed,words:s.words};if(s.cut)e.cut=s.cut;
    if(F.length){const pick=[F[0],F[F.length>>1],F[F.length-1]];pick.forEach(([k,f],i)=>board.push({src:src(f),label:(i?'':s.name+'  ')+sec(k)+'\n'+(i?'':'up '+e.up+'s'+(e.game<e.up*.8?', slow x'+(e.game/e.up).toFixed(2):''))}));
      e.light=await S1.evaluate(k=>light(k),pick[1][0]);if(prev&&s.from-prev.to<=1&&prev.files.length){const a=prev.files[prev.files.length-1],z=F[0];e.jump=await S1.evaluate(([a,z])=>far(a,z),[a[0],z[0]]);cuts.push({src:src(a[1]),label:prev.name+'  '+sec(a[0])+'\nlast'},{src:src(z[1]),label:s.name+'  '+sec(z[0])+'\nfirst, '+e.jump+' of 255 apart'});}}
    if(EV===1&&F.length>4)e.motion=await motion(s);out.push(e);prev=s;}
  async function motion(s){const R=rows.filter(r=>r.file&&r.n>=s.from&&r.n<=s.to),D=[];for(let i=1;i<R.length;i++)D.push([R[i].n,await S1.evaluate(([a,b])=>far(a,b),[R[i-1].n,R[i].n])]);
    const m={pops:[],still:[],joints:[],slides:[]};const med=L=>{const q=L.slice().sort((a,b)=>a-b);return q[q.length>>1]||0;};
    D.forEach(([k,d],i)=>{const near=D.slice(Math.max(0,i-4),i).concat(D.slice(i+1,i+5)).map(q=>q[1]),c=med(near);if(d>3&&d>3.2*c+1)m.pops.push([sec(k),d,c]);});
    let z=0;D.concat([[0,9]]).forEach(([k,d],i)=>{if(d<.02)z++;else{if(z>=3)m.still.push([sec(D[i-z][0]),z]);z=0;}});
    const sub=(a,c)=>a.map((v,i)=>v-c[i]),len=a=>Math.hypot(...a),who=new Set(R.flatMap(r=>Object.keys(r.joints||{})));
    for(const w of who){const J=R.map(r=>r.joints&&r.joints[w]||null),lim=[['elbow','E','S','H'],['knee','K','hip','A'],['hand','H','C',null],['foot','A','P',null],['head','head','C',null]];
      for(const [name,k,a,c] of lim)for(const i of k==='head'?[0]:[0,1]){const at=(j,q)=>q==='head'?j.head:Array.isArray(j[q][0])?j[q][i]:j[q],rel=J.map(j=>{if(!j||!at(j,k))return null;const o=c?at(j,a).map((v,n)=>(v+at(j,c)[n])/2):at(j,a);return sub(at(j,k),o);}),v=rel.map((q,n)=>n&&q&&rel[n-1]?len(sub(q,rel[n-1])):null),L=J.map(j=>j?len(sub(j.K[0],j.hip[0])):0),size=med(L.filter(Boolean))||40;
        v.forEach((d,n)=>{if(d==null)return;const near=v.slice(Math.max(0,n-3),n).concat(v.slice(n+1,n+4)).filter(q=>q!=null),x=Math.max(0,...near);if(d>.16*size&&d>2.6*x)m.joints.push([sec(R[n].n),w,(i?'left ':k==='head'?'':'right ')+name,+(d/size).toFixed(2)]);});}
      for(const i of [0,1]){const y=J.map(j=>j&&!j.mount?j.A[i][1]:null),ok=y.filter(q=>q!=null);if(!ok.length)continue;const low=Math.min(...ok);let run=0,far=0,worst=0,k0=0;const end=n=>{if(run>=5&&far/run>.35)m.slides.push([sec(R[k0].n),w,i?'left foot':'right foot',run+' pictures',+(far/run).toFixed(2)+' a picture',+worst.toFixed(2)+' at most']);run=far=worst=0;};
        for(let n=1;n<J.length;n++){const a=J[n-1],q=J[n];if(a&&q&&!q.mount&&q.A[i][1]<low+1&&Math.abs(q.A[i][1]-a.A[i][1])<.25){const d=Math.hypot(q.A[i][0]-a.A[i][0],q.A[i][2]-a.A[i][2]);if(!run)k0=n;run++;far+=d;worst=Math.max(worst,d);}else end(n);}end(J.length);}}
    m.joints.sort((a,b)=>b[3]-a[3]);m.joints=m.joints.slice(0,14);m.slides=m.slides.slice(0,10);return m;}
  if(board.length)await put('board',board,wide?230:150,wide?3:9,3,wide?18:27);if(cuts.length)await put('cuts',cuts,wide?380:210,wide?4:6,2,wide?12:12);
  if(SHOTS||EV<=2){for(const s of shots)if(s.files.length>3&&(!SHOTS||SHOTS.includes(s.name))){const F=s.files;await put('strip-'+s.name.replace(/\W+/g,'_'),F.map(([k,f])=>({src:src(f),label:sec(k)})),wide?290:150,wide?5:10,0,wide?25:30);}}
  else await put('strip',pics.map((r,i)=>({src:src(r.file),label:(i&&pics[i-1].shot===r.shot?'':r.shot.name+'  ')+sec(r.n)})),wide?290:150,wide?5:10,0,wide?25:30);
  fs.writeFileSync(path.join(OUT,'shots.json'),JSON.stringify({stage:STAGE,fps:FPS,size:[Wd,Ht],shots:out,lines,errors:[...new Set(rows.map(r=>r.err).filter(Boolean).concat(errs))].slice(0,5)},null,1));
  if(pics.length>8)try{const L=path.join(OUT,'frames.txt');fs.writeFileSync(L,pics.map(r=>`file 'frames/${r.file}'\nduration ${(EV/60).toFixed(5)}`).join('\n'));execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-i',L,'-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2','-r',String(FPS),'-pix_fmt','yuv420p','-c:v','libx264','-crf','21',path.join(OUT,'film.mp4')]);fs.unlinkSync(L);}catch(e){console.log('no film.mp4: '+String(e.message).split('\n')[0]);}
  if(opt.list)for(const q of lines)console.log('  line '+(q.at+'s').padStart(8)+(q.up+'s').padStart(7)+'  '+q.cps+' a second  over '+q.over.join(', ')+'  '+q.text);
  for(const e of out)if(opt.list||e.light!=null){const q=e.motion;console.log([(e.at.toFixed(2)+'s').padStart(8),(e.up.toFixed(2)+'s').padStart(7),(e.name+(e.cut?' *':'')).padEnd(18),(e.scene||'-').padEnd(8),e.game<e.up*.8?'slow x'+(e.game/e.up).toFixed(2):'',e.jump!=null?'jump '+e.jump:'',e.light!=null?'light '+e.light:'',e.words.join(' / '),q?`pops ${q.pops.length} still ${q.still.length} joints ${q.joints.length} slides ${q.slides.length}`:''].filter(Boolean).join('  '));}
  const J=JSON.parse(fs.readFileSync(path.join(OUT,'shots.json')));console.log(pics.length+' pictures, '+((Date.now()-t00)/1000).toFixed(0)+' s, errors '+JSON.stringify(J.errors));fs.unlinkSync(COPY);await b.close();})().catch(e=>{console.error(e);process.exit(1);});
