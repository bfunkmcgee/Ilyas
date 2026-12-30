// ===== BATTLE UI =====
// (loaded ahead of the main UI script; everything here runs only once the UI is up)
// The dance battle on the page (sk_battle.js): the rings that say when to tap, the tap itself (anywhere on the picture, or Space), what is left of the two warriors, and what stands in for
// the music. A ring closes on its mark, and he taps as they meet. Green: a blade is coming, and it is a dodge. Gold: theirs, and it is a blow.

// ---------- the tap ----------
// (the game's own time of it: the last step's, and what has gone since the last picture)
function tapNow(){const g=typeof last==='number'?(performance.now()-last)/1000:0;return S.t+clamp(g,0,.05);}
window.addEventListener('pointerdown',e=>{if(!TAP.on||S.paused||e.target&&e.target.closest&&e.target.closest('button,a,input,select,.bt-all,.bt-bar'))return;if(typeof ensureAudio==='function')ensureAudio();tapAt(tapNow());},true);
window.addEventListener('keydown',e=>{if(!TAP.on||S.paused||e.repeat||e.ctrlKey||e.metaKey||e.altKey||typingIn(e.target))return;if(e.key===' '||e.key==='Enter'){tapAt(tapNow());e.preventDefault();e.stopImmediatePropagation();}},true);

// ---------- the rings ----------
// (on a sheet of their own over the picture, so its finish does not dull them. PAD: its canvas; draws: what is put on it)
const PAD={cv:null,on:false,draws:[]};
V11UI.init.push(()=>{const c=document.createElement('canvas');c.id='tapPad';c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;pointer-events:none;z-index:6;display:none';cv.parentNode.appendChild(c);PAD.cv=c;});
V11UI.screen.push(()=>{const c=PAD.cv,B=S.ball,on=!!(c&&(TAP.on||B&&B.foes)&&!S.card);if(!c||!on&&!PAD.on)return;if(!on){PAD.on=false;c.style.display='none';return;}
  if(!PAD.on||c.width!==cv.width||c.height!==cv.height||PAD.box!==cv.clientWidth+'x'+cv.clientHeight){PAD.on=true;c.width=cv.width;c.height=cv.height;PAD.box=cv.clientWidth+'x'+cv.clientHeight;c.style.left=cv.offsetLeft+'px';c.style.top=cv.offsetTop+'px';c.style.width=cv.clientWidth+'px';c.style.height=cv.clientHeight+'px';c.style.display='block';}
  const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);for(const f of PAD.draws)f(x);});
const RINGS={lead:2.1,r:23,col:{dodge:'#86f5a0',strike:'#ffcf62',step:'#ffcf62'},hint:{dodge:'Tap as the ring closes to dodge',strike:'Tap as the ring closes to strike',step:'Tap as the ring closes'}};
PAD.draws.push(ctx=>{const T=TAP.on,B=S.ball,D=B&&B.dance;if(!T||!D)return;const now=S.t-DT+(typeof acc==='number'?acc:DT),b=DANCE.beatOf(D.map,now-D.t0),dpr=cv.width/Math.max(1,cssW),W=cv.width,H=cv.height,wide=W>H,y0=H*(wide?.76:.795),span=Math.min(W*.92,470*dpr),R=RINGS.r*dpr*(wide?.9:1);
  ctx.save();ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineCap='round';let told=null;
  for(const n of T.notes){const u=(n.b-b)/RINGS.lead,since=n.at!=null?now-n.at:-1;if(u>1||n.at!=null&&since>.55||n.at==null&&u<-.6)continue;const x=W/2+(n.k-(n.n-1)/2)*span/Math.max(4,n.n)*(n.n===2?1.5:1),col=RINGS.col[n.kind],a=clamp((1-u)*3.2,0,1);
    if(n.st){const k=clamp(since/.5,0,1),ok=n.st==='hit';if(!ok&&T.soft)continue;ctx.globalAlpha=(1-k)*(ok?1:.8);ctx.strokeStyle=ok?col:'#c9c2b2';ctx.lineWidth=(ok?4.5:2)*dpr*(1-k*.7);ctx.beginPath();ctx.arc(x,y0,R*(ok?1+k*1.3*(n.q===1?1.2:.8):1-k*.3),0,TAU);ctx.stroke();if(ok){ctx.globalAlpha=(1-k)**2*.8;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y0,R*.8*(1-k*.4),0,TAU);ctx.fill();}
      if(!T.soft){ctx.globalAlpha=1-k**3;ctx.font=`600 ${Math.round(15*dpr)}px "Barlow Semi Condensed",Arial,sans-serif`;const s=ok?n.q===1?'On the beat':'Close':'Missed',ty=y0-R-(10+16*k)*dpr;ctx.lineWidth=3.5*dpr;ctx.strokeStyle='rgba(6,5,8,.8)';ctx.lineJoin='round';ctx.strokeText(s,x,ty);ctx.fillStyle=ok?n.q===1?'#fff6dc':'#e6d9b8':'#b9b1a0';ctx.fillText(s,x,ty);}continue;}
    // the mark, and what is to be done at it; and the ring coming down on it
    ctx.globalAlpha=a*.82;ctx.fillStyle='rgba(8,7,12,.78)';ctx.beginPath();ctx.arc(x,y0,R,0,TAU);ctx.fill();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=2.4*dpr;ctx.beginPath();ctx.arc(x,y0,R,0,TAU);ctx.stroke();
    const q=R*.46;ctx.lineWidth=3*dpr;ctx.beginPath();if(n.kind==='dodge'){ctx.moveTo(x-q,y0-q*.35);ctx.lineTo(x,y0+q*.55);ctx.lineTo(x+q,y0-q*.35);}else if(n.kind==='strike'){ctx.moveTo(x-q*.85,y0+q*.85);ctx.lineTo(x+q*.85,y0-q*.85);ctx.moveTo(x-q*.75,y0+q*.15);ctx.lineTo(x-q*.15,y0+q*.75);}else{ctx.arc(x,y0,q*.5,0,TAU);}ctx.stroke();
    const v=Math.max(0,u);ctx.globalAlpha=a*(.55+.45*(1-v));ctx.lineWidth=(2+2.2*(1-v))*dpr;ctx.beginPath();ctx.arc(x,y0,R*(1+v*1.7),0,TAU);ctx.stroke();
    if(u<1&&!told)told=n;}
  // (said once for each kind of it, till the first of them has been met)
  if(told&&!T.notes.some(n=>n.kind===told.kind&&n.st==='hit')){const s=RINGS.hint[told.kind],fs=Math.round(17*dpr);ctx.globalAlpha=1;ctx.font=`600 ${fs}px "Barlow Semi Condensed",Arial,sans-serif`;const w=ctx.measureText(s).width+22*dpr,ty=y0-R*3.1-12*dpr;ctx.fillStyle='rgba(8,7,12,.80)';ctx.fillRect(W/2-w/2,ty-fs*1.05,w,fs*1.55);ctx.fillStyle='#efe6cf';ctx.fillText(s,W/2,ty+fs*.08);}
  // a run of them
  if(!T.soft&&T.run>=4&&!(T.over&&S.t>T.over+1.6)){ctx.globalAlpha=1;ctx.font=`700 ${Math.round(19*dpr)}px "Alegreya SC",Georgia,serif`;ctx.lineWidth=3.5*dpr;ctx.strokeStyle='rgba(6,5,8,.8)';ctx.strokeText(`${T.run} in a row`,W/2,H*.155+20*dpr);ctx.fillStyle='#ffdf96';ctx.fillText(`${T.run} in a row`,W/2,H*.155+20*dpr);}
  ctx.restore();});
// what is left of the two of them: a bar each, full at the third they were stopped at; and the edge of the picture red where one of them has been caught
PAD.draws.push(ctx=>{const B=S.ball;if(!B||!B.foes)return;const dpr=cv.width/Math.max(1,cssW),W=cv.width,H=cv.height,w=Math.min(W*.36,190*dpr),h=6*dpr,y=H*.105+13*dpr;ctx.save();
  B.foes.V.forEach((f,i)=>{const k=clamp(f.hp/toyThird(f),0,1),x=W/2+(i?8*dpr:-8*dpr-w);f._bar=f._bar==null||Math.abs(f._bar-k)>1?k:f._bar+(k-f._bar)*.12;ctx.fillStyle='rgba(8,7,12,.8)';ctx.fillRect(x-1.5*dpr,y-1.5*dpr,w+3*dpr,h+3*dpr);const at=(v,c)=>{ctx.fillStyle=c;ctx.fillRect(i?x:x+w*(1-v),y,w*v,h);};at(f._bar,'#e9ffe9');at(Math.min(k,f._bar),'#5fd47c');});
  if(B.hurt!=null&&S.t-B.hurt<.4){const E=PAD.edge||(PAD.edge=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,17,32,32,40);g.addColorStop(0,'rgba(225,38,46,0)');g.addColorStop(1,'rgba(225,38,46,.95)');x.fillStyle=g;x.fillRect(0,0,64,64);return c;})());ctx.globalAlpha=(1-(S.t-B.hurt)/.4)*.8;ctx.drawImage(E,0,0,W,H);}ctx.restore();});

// ---------- the sound of it, for now ----------
// (as the ball's click, sk_ballui.js, with enough of a tune that the two of them are told apart: a music box in three, not quite in tune, and a bass under the drums in four)
const TUNE={box:[[0,2],[2,7],[4,10],[6,7],[8,14],[10,10]],root:[38,43,36,38],bass:[[0,0],[1.5,0],[2,3],[3.5,5],[4,0],[5.5,0],[6,7],[7,5]]},HZ=m=>440*2**((m-69)/12);
function tuneAt(t,q,p){const a=AC,o=(f,d,v,ty,to)=>{const s=a.createOscillator(),g=a.createGain();s.type=ty;s.frequency.setValueAtTime(f,t);if(to)s.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);g.connect(master);s.start(t);s.stop(t+d+.03);},r=TUNE.root[(p.i||0)%4];
  if(p.m===3){const k=TUNE.box.find(e=>e[0]===q*2);if(k){o(HZ(r+36+k[1]),.55,.20,'triangle');o(HZ(r+36+k[1])*2.013,.32,.07,'sine');}if(q%3===0)o(HZ(r+12),.5,.26,'triangle');else if(q%1===0){o(HZ(r+24+3),.16,.10,'triangle');o(HZ(r+24+7),.16,.10,'triangle');}}
  else if(p.kind!=='end'){const k=TUNE.bass.find(e=>e[0]===q);if(k)o(HZ(r+k[1]),.26,.42,'sawtooth',HZ(r+k[1])*.99);}}
{const hb=S.hooks.ball;S.hooks.ball=(k,v)=>{if(k!=='tap')return hb(k,v);if(!S.soundOn||!AC||AC.state!=='running'||S.warming)return;try{const t=AC.currentTime,o=(f,d,g0,ty)=>{const s=AC.createOscillator(),g=AC.createGain();s.type=ty;s.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(g0,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);g.connect(master);s.start(t);s.stop(t+d+.03);},u=v.kind==='dodge'?1180:v.kind==='strike'?880:990;o(u*(v.q===1?1.5:1),.12,.20,'triangle');if(v.q===1)o(u*2.25,.18,.10,'sine');}catch(e){}};}
// ===== BATTLE UI END =====
