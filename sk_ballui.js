// ===== BALL UI =====
// (loaded ahead of the main UI script; everything here runs only once the UI is up)
// The masked ball on the page (sk_ball.js, sk_ballroom.js, sk_dance.js): the people at it in the side-on picture, what he overhears, the click the dances go to for now, the
// flute's call, the song under the prologue stepping out for it. The room and the wing are painted in envx/env_ballroom.js and envx/env_service.js; the filmed scenes are
// spike/three/ball.js's, and the crowd in 3D spike/three/crowd.js's (T3.crowd), which draws them here too where it can. Without it they are plain figures (ballBody).

// Steeliea at his side is herself, not Amri; the two of them at the ball by their own names
{const cs=castSpec;castSpec=function(f){return f&&f.ally&&S.story&&CastLook.CAST[f.name]||cs(f);};}

// ---------- the people ----------
// the whole of them, worked out once a picture
const BALL_UI={rf:-1,sc:null,n:0,ms:0};
function ballCrowd(){if(BALL_UI.rf!==S._rf||!BALL_UI.sc){BALL_UI.rf=S._rf;BALL_UI.sc=crowdScene(S.t);}return BALL_UI.sc;}
// A figure in grey-box: his joints (DANCE.joints) as limbs, a gown or a coat's tails, a head with its hair and half a mask. q: the body in its own terms; e: where he is
function ballBody(c,q,e){const J=DANCE.joints(q),h=e.h,cy=Math.cos(e.yaw),sy=Math.sin(e.yaw),at=p=>{const x=p[0]*h,z=p[2]*h,X=x*cy-z*sy,Z=x*sy+z*cy;return[prjX(e.x+X,-(e.z+Z)),prjY(GB-e.y-p[1]*h,-e.z)-Z*.2,Z];},w0=e.who,fem=w0.r==='w',L=[],rk=S.ball?S.ball.lookK:0,red=h=>{if(!(rk>0))return h;const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),l=(v[0]+v[1]+v[2])/3,m=[l*1.25+16,l*.22,l*.30];return`rgb(${v.map((q,i)=>Math.round(clamp(lerp(q,m[i],rk),0,255))).join(',')})`;},w={col:red(w0.col),hair:red(w0.hair)},skin=red('#b98d6d');
  const bar=(a,b,r,col)=>{const A=at(a),B=at(b);L.push([(A[2]+B[2])/2,()=>{c.strokeStyle=col;c.lineWidth=r*h;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();}]);};
  const dark=red('#17151c');for(const i of[0,1]){if(!fem){bar(J.hip[i],J.K[i],10.5,dark);bar(J.K[i],q.A[i],7.5,dark);}else bar(J.K[i],q.A[i],5.2,skin);const t=q.toe[i],a=q.A[i];bar([a[0]-t[0]*3,a[1]-2.6-t[1]*3,a[2]-t[2]*3],[a[0]+t[0]*10,a[1]-2.6+t[1]*10,a[2]+t[2]*10],4.6,'#0c0b10');
    bar(q.sh[i],J.E[i],6.6,fem?skin:w.col);bar(J.E[i],q.H[i],5.4,fem?skin:w.col);const g=q.H[i];bar(g,[g[0],g[1]-1,g[2]],6,fem?w.col:red('#d8d2c4'));}
  bar(q.P,q.C,fem?16:20,w.col);bar(q.sh[0],q.sh[1],9,w.col);
  // the skirt of a gown, or the tails
  {const m=DANCE.mix(q.A[0],q.A[1],.5),P=at(q.P),M=at([m[0],Math.max(5,m[1]-2),m[2]]),k=h*(fem?1:.62),W0=(fem?9:10)*k,W1=(fem?25:12)*k,F=fem?1:.52,B=[lerp(P[0],M[0],F),lerp(P[1],M[1],F)],nx=-(B[1]-P[1]),ny=B[0]-P[0],n=Math.hypot(nx,ny)||1;L.push([fem?1:-6,()=>{c.fillStyle=w.col;c.beginPath();c.moveTo(P[0]+nx/n*W0,P[1]+ny/n*W0);c.lineTo(B[0]+nx/n*W1,B[1]+ny/n*W1);c.lineTo(B[0]-nx/n*W1,B[1]-ny/n*W1);c.lineTo(P[0]-nx/n*W0,P[1]-ny/n*W0);c.fill();}]);}
  const H=at(q.head),d=DANCE.nrm(DANCE.sub(q.look,q.head)),D=at(DANCE.madd(q.head,d,10)),r=10.6*h;L.push([H[2]+4,()=>{c.fillStyle=skin;c.beginPath();c.arc(H[0],H[1],r*.92,0,TAU);c.fill();c.fillStyle=w.hair;c.beginPath();c.arc(H[0]-(D[0]-H[0])*.32,H[1]-3*h,r,0,TAU);c.fill();c.fillStyle=skin;c.beginPath();c.arc(H[0]+(D[0]-H[0])*.36,H[1]+1.6*h,r*.70,0,TAU);c.fill();
    if(w0.mask&&!(w0.id==='mark'&&S.ball&&S.ball.taken)){c.fillStyle=red(['#c9a24a','#b9c0cc','#3b2f5a','#7a2f3a','#2f6a5a'][w0.mask-1]);const mx=H[0]+(D[0]-H[0])*.52,my=H[1]+(D[1]-H[1])*.3-1;c.beginPath();c.ellipse(mx,my,r*.66,r*.34,0,0,TAU);c.fill();}}]);
  L.sort((a,b)=>a[0]-b[0]);c.save();c.lineCap='round';for(const l of L)l[1]();c.restore();}
// they stand among the others by depth: a run of them with nobody of the game's own between is one item
{const ei=envItems;envItems=function(items){ei(items);if(S.arenaKey!=='ballroom'||!S.ball)return;
  // (the band's own: its drums before the drummer, its rail before all of them)
  const Q=BALL.pit,own=typeof EnvLook!=='undefined'&&EnvLook.picsReady&&EnvLook.picsReady('ballroom');if(own){if(S.ball.lift>.01)items.push({d:Q.kit,band:'kit'});items.push({d:Q.front,band:'pit'});}
  if(S.ball.people==='gone')return;const Sc=ballCrowd(),cut=[...own?[Q.kit,Q.front]:[],...S.F.filter(f=>!f.gone&&!f.hidden).map(f=>f.dep),...S.props.map(p=>p.dep)].sort((a,b)=>b-a),L=Sc.list.filter(e=>e.z<0&&!(e.who.lift&&S.ball.lift<.97)).sort((a,b)=>a.z-b.z);   // (not those on our side of him: the page would have them before him)
  const half=cam.viewW/2+60;let i=0,run=[],D=1e9;const put=()=>{if(run.length)items.push({d:-(run[0].z+run[run.length-1].z)/2,crowd:run,Sc});run=[];};
  for(const e of L){const sx=prjX(e.x,-e.z);if(Math.abs(sx-cam.x)>half)continue;const d=-e.z;while(i<cut.length&&cut[i]>d){if(run.length)put();i++;}D=d;run.push(e);}put();void D;};}
{const de=drawEnvItem;drawEnvItem=function(it){if(it.band){EnvLook.S.ballroom.band(it.band);return true;}if(it.crowd){const t0=performance.now();if(!(typeof THREED!=='undefined'&&THREED.crowd&&THREED.crowd(ctx,it.crowd,it.Sc)))for(const e of it.crowd)ballBody(ctx,it.Sc.rows[e.row],e);BALL_UI.ms+=(performance.now()-t0-BALL_UI.ms)*.05;BALL_UI.n=it.crowd.length;return true;}return de(it);};}

// the service wing's own pieces among the people: the desk he sleeps at, the mask on the floor (envx/env_service.js)
{const ei=envItems;envItems=function(items){ei(items);if(S.arenaKey!=='service'||!S.wing)return;const X=EnvLook.S.service;items.push({d:WING.desk.d,wing:()=>X.desk(ctx)});if(S.wing.mask)items.push({d:S.wing.mask[1]+.5,wing:()=>X.mask(ctx,S.wing.mask)});};
  const de=drawEnvItem;drawEnvItem=function(it){if(it.wing){it.wing();return true;}return de(it);};}
// the doorway at the lobby's far left (LOBBY_WAY, S.lobbyWay how far it stands open), over the lobby's picture till that has one of its own
function lobbyWayDraw(){const D=LOBBY_WAY,f=LOBBY.far,b=(x0,x1,h0,h1,d,col)=>{const a=P(x0,GB-h0,d),e=P(x1,GB-h1,d);ctx.fillStyle=col;ctx.fillRect(a.x,e.y,e.x-a.x,a.y-e.y);},x0=D.x-D.w/2,x1=D.x+D.w/2,o=clamp(S.lobbyWay||0,0,1);
  b(x0-10,x1+10,0,D.h+12,f,'#17130f');b(x0-6,x1+6,0,D.h+7,f,'#8a6a34');b(x0-3,x1+3,0,D.h+4,f,'#17130f');b(x0,x1,0,D.h,f,'#040305');if(o<1){const w=D.w/2*(1-o*.86);for(const[u,v]of[[x0,x0+w],[x1-w,x1]]){b(u,v,0,D.h,f,'#2c2119');b(u+4,v-4,12,68,f,'#3a2c20');b(u+4,v-4,78,D.h-8,f,'#3a2c20');}b(D.x-3,D.x-1,72,92,f,'#c9a24a');b(D.x+1,D.x+3,72,92,f,'#c9a24a');}}

// ---------- the team throw on the panel ----------
// (it takes no roll: what it says is what it does)
V11UI.init.push(()=>{const ci=cmdInfo0;cmdInfo0=function(A,D,k){if(k!=='teamthrow')return ci(A,D,k);const I=teamThrowInfo(A);return{tq:I?'Into the statue':'Not in reach',h:`sure \u00b7 ${actionCost(A,k,0)} tempo`,ok:!!I,mark:'team'};};
  const rt=roleTextBase;roleTextBase=function(A,D,k){if(k!=='teamthrow')return rt(A,D,k);const I=teamThrowInfo(A);return I?`You and ${I.P.name} throw ${I.D.name} through the statue beside him. No roll. He takes 34 to 42 and is on the floor.`:'';};});

// ---------- what he overhears ----------
// The line that is being said, on a dark plate over whoever says it, with a point down to them; it stays inside the picture
V11UI.screen.push(()=>{const B=S.ball,T=B&&B.talk;if(!T||S.card)return;const text=BALLSAYS.talk[T.k||T.g][T.i],u=S.t-T.t0,d=HEAR.line(text),a=clamp(Math.min(u/.14,(d-u)/.18),0,1);if(!(a>0)||!GROUPS[T.g])return;
  const[gx,gd]=GROUPS[T.g],s=cv.width/cam.viewW,dpr=cv.width/Math.max(1,cssW),side=[-1,1,0][T.i%3],q=P(gx+side*25,GB-162,gd),sx=(q.x-(cam.x-cam.viewW/2))*s,sy=(q.y-camTop())*s,fs=Math.round(clamp(15*dpr,14,34)),mw=Math.min(cv.width*.74,300*dpr),pad=9*dpr;
  ctx.save();ctx.globalAlpha=a;ctx.font=`500 ${fs}px "Barlow Semi Condensed",Arial,sans-serif`;ctx.textBaseline='alphabetic';ctx.textAlign='left';const L=[];let ln='';for(const w of text.split(' ')){const t2=ln?ln+' '+w:w;if(ctx.measureText(t2).width>mw&&ln){L.push(ln);ln=w;}else ln=t2;}L.push(ln);
  const lh=fs*1.24,w=Math.max(...L.map(l=>ctx.measureText(l).width))+pad*2,h=L.length*lh+pad*1.5,x=clamp(sx-w/2,8*dpr,cv.width-w-8*dpr),y=clamp(sy-h-10*dpr,64*dpr,cv.height*.72),tx=clamp(sx,x+14*dpr,x+w-14*dpr);
  ctx.fillStyle='rgba(8,7,12,.86)';ctx.strokeStyle='rgba(226,182,90,.55)';ctx.lineWidth=dpr;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h);ctx.lineTo(tx+7*dpr,y+h);ctx.lineTo(tx,y+h+9*dpr);ctx.lineTo(tx-7*dpr,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#efe6cf';L.forEach((l,i)=>ctx.fillText(l,x+pad,y+pad*.6+fs+i*lh));ctx.restore();});

// ---------- the sound of it, for now ----------
// A click, not music: a block for the waltz (low on one, high on two and three), a kick, a clap and a hat for the groove. Each is set going on the audio clock a little ahead of
// its beat, from the beat map and the game's own clock, so it is in time with the dancers whatever the picture is doing, and again after a pause.
const CLICK={on:null,next:0,D:null};
function clickAt(t,kind){const a=AC,o=(f0,f1,d,v,ty)=>{const s=a.createOscillator(),g=a.createGain();s.type=ty||'sine';s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);g.connect(master);s.start(t);s.stop(t+d+.03);},
  n=(ty,f,d,v)=>{const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();s.buffer=noiseBuf;q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q);q.connect(g);g.connect(master);s.start(t);s.stop(t+d+.03);};
  if(kind==='low')o(620,520,.09,.5,'triangle');else if(kind==='high')o(1180,1080,.05,.22,'triangle');else if(kind==='kick'){o(130,44,.16,.95);}else if(kind==='clap'){n('bandpass',1900,.13,.6);}else if(kind==='hat')n('highpass',7600,.035,.18);else if(kind==='bass')o(98,92,.24,.35,'triangle');}
V11UI.tick.push(()=>{const B=S.ball,D=B&&B.dance;if(!CLICK.on||!D||!S.soundOn||!AC||AC.state!=='running'){CLICK.D=null;return;}
  if(CLICK.D!==D){CLICK.D=D;CLICK.next=Math.max(0,Math.ceil(DANCE.beatOf(D.map,S.t-D.t0)*2-.01));}
  const slow=S.slowT>0||S.freeze>0;for(let k=0;k<8;k++){const half=CLICK.next,b=half/2;if(b>=D.D.beats)break;const dt=DANCE.timeOf(D.map,b)-(S.t-D.t0);if(dt>.16)break;CLICK.next++;if(dt<-.03||slow)continue;const t=AC.currentTime+Math.max(0,dt),on=half%2===0,Pt=D.map.part?D.map.part(b):null,q=Pt?Pt.b:b;if(Pt)tuneAt(t,q,Pt.p);
    if((Pt?Pt.m:D.map.meter)===3){if(on)clickAt(t,q%3===0?'low':'high');}else{if(on)clickAt(t,q%4===1||q%4===3?'clap':'kick');clickAt(t,'hat');if(on&&q%4===0||!on&&q%4===2.5)clickAt(t,'bass');}}});
// the flute: a run of notes up, a turn at the top, and one held
const CALL_NOTES=[[0,587],[.16,698],[.32,880],[.48,1175],[.70,1047],[.84,1175],[.98,1319],[1.14,1175],[1.42,880],[1.58,1047],[1.74,1175]];
// (the Aria Duet is drawn as the pistol the game has, till the pair has its own)
if(typeof GunLook!=='undefined'&&GunLook.D&&!GunLook.D.duet){GunLook.D.duet=GunLook.D.pistol;const gd=GunLook.draw;GunLook.draw=(c,key,...a)=>gd(c,key==='duet'?'pistol':key,...a);}   // (painted, where the 3D cannot be had, he has the one in his hand)
// what the log says of a man thrown into a statue: by the two of you, or him by one of them
V11UI.init.push(()=>{const lg=S.hooks.log;S.hooks.log=e=>{if(e.type!=='ball')return lg(e);const li=newEntry(false);li.innerHTML=`<div class="lg-l">${who(e.A)}${e.P?'<span>and</span>'+who(e.P)+'<span>throw</span>':'<span>throws</span>'}${who(e.D)}<span>through a statue</span><span class="out out-crit">Statue broken</span></div>`;pushEntry(li);};});
S.hooks.ball=(k,v)=>{if(k==='music'){CLICK.on=v;return;}if(!S.soundOn||!AC||AC.state!=='running'||S.warming)return;
  try{if(k==='flute'){const a=AC,t0=a.currentTime+.05;CALL_NOTES.forEach(([t,f],i)=>{const d=i===CALL_NOTES.length-1?.75:.2,s=a.createOscillator(),s2=a.createOscillator(),g=a.createGain();s.type='sine';s2.type='triangle';s.frequency.value=f;s2.frequency.value=f*2;const g2=a.createGain();g2.gain.value=.12;s2.connect(g2);g2.connect(g);g.gain.setValueAtTime(.0001,t0+t);g.gain.linearRampToValueAtTime(.42,t0+t+.03);g.gain.setValueAtTime(.36,t0+t+d*.6);g.gain.exponentialRampToValueAtTime(.0001,t0+t+d);s.connect(g);g.connect(master);for(const q of[s,s2]){q.start(t0+t);q.stop(t0+t+d+.03);}});}
    else if(k==='lift')nz(2.4,'lowpass',160,240,.8,.35);
    // the two chandeliers: a chain taking weight; the flames coming up. The first: each branch as it goes round, the hand of them shut, the slats running shut down his legs, his
    // hand on the grip, a plate home; the edge of a blade catching; the claws let go; the lid of his collar, his horns, his eyes. The second: the scale over his face; all of them at once; a run of them going home; the
    // ring over him burning, and gone
    else if(k==='toy'){const s=(q,g,o)=>S.hooks.sound(q,g,o||{}),T={creak:[['creak',1.1]],wake:[['eye_light',1],['creak',.6]],branch:[['arc_lock',.9],['clang_light',.6],['casing',.8]],fan:[['cage_gate',1],['clang',.8],['debris_rattle',.5]],slats:[['arc_unroll',1],['clang_light',.7]],grip:[['arc_lock',1],['clang_light',.6]],lid:[['cage_gate',.9],['arc_lock',.8]],horns:[['clang',.9],['shing',.7]],eyes:[['eye_light',1.2],['arc_lock',.6]],plates:[['clang_light',1],['thud_metal',.8]],catch:[['hex_charge',1],['fizzle',.6]],drop:[['clang',.7],['swoosh',2.6]],peep:[['arc_lock',1],['creak',.4]],burst:[['arc_unroll',1.2],['clang',.9],['debris_rattle',.9]],climb:[['arc_lock',.8],['clang_light',.9],['casing',.7]],burn:[['sizzle',1.2]],snap:[['cable_snap',1],['swoosh',2.6]]}[v];if(T)for(const[q,g]of T)s(q,g);
      // (a machine's own noises, made here: the fire in him drawing, a motor turning over, the head coming up on its rams, and what he says when it is up. held: a note that comes
      // up, stays and is let go, where tone() is struck and dies away)
      const held=(d,type,F,vol,out)=>{const a=AC,t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type;F.forEach((f,i)=>i?o.frequency.exponentialRampToValueAtTime(f,t+d*i/(F.length-1)):o.frequency.setValueAtTime(f,t));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+d*.14);g.gain.setValueAtTime(vol,t+d*.64);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out||master);o.start(t);o.stop(t+d+.03);};
      if(v==='stoke'){held(1,'sawtooth',[36,58,90],.12);nz(.6,'lowpass',180,620,1,.22);}else if(v==='servo'){held(.36,'sawtooth',[170,430,360],.07);held(.36,'square',[345,870,725],.022);nz(.26,'bandpass',900,1700,5,.07);}
      else if(v==='rise'){held(.44,'sawtooth',[110,300,340],.09);held(.44,'square',[221,604,684],.026);nz(.42,'highpass',2600,5200,1,.12);}
      else if(v==='roar'){const a=AC,t=a.currentTime,am=a.createGain(),l=a.createOscillator(),lg=a.createGain();am.gain.value=.62;l.type='square';l.frequency.setValueAtTime(34,t);l.frequency.exponentialRampToValueAtTime(23,t+.8);lg.gain.value=.38;l.connect(lg);lg.connect(am.gain);am.connect(master);l.start(t);l.stop(t+.84);
        held(.78,'sawtooth',[96,150,62],.52,am);held(.78,'sawtooth',[97.5,153,63],.46,am);held(.74,'square',[290,452,186],.15,am);nz(.6,'bandpass',760,240,1.1,.8);}}}catch(e){}};
// the song under the prologue is not heard at the ball: it goes out as he opens the door to it, and comes up again in the hallway
// (on an upright phone the goal of a walk stands under the two buttons at the top: sk_css_ball.css)
V11UI.tick.push(()=>{const on=!!(S.ex&&S.ex.on&&S.story&&['lobby','ball','wing','duet','lobbyback'].includes(S.story.key)),c=document.body&&document.body.classList;if(c&&on!==c.contains('ball-walk'))c.toggle('ball-walk',on);});
MUSIC.out=1;
V11UI.tick.push(()=>{const k=S.story&&S.story.key,off=k==='ball'||k==='duet'||k==='lobby'&&S.lobbyWay>0,to=off?0:1;if(MUSIC.out!==to){const d=to>MUSIC.out?.012:-.02;MUSIC.out=clamp(MUSIC.out+d,0,1);if(Math.abs(MUSIC.out-to)<.02)MUSIC.out=to;}});
// ===== BALL UI END =====
