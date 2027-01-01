// ===== ESCORT UI =====
// The walk across the ballroom (sk_escort.js) under a finger: he holds anywhere on the picture, or the left arrow, A or Space, and the two of them go; he lets go, and they stand where they
// are. What is said goes on either way, and a touch does not pass over it. Till he has gone a few steps the page says what to do.
const ESCORT_UI={id:null,keys:new Set()};
function escortOn(){const C=S.ball&&S.ball.court;return C&&C.ask&&S.cut?C:null;}
// (a finger that is down already when the walk begins counts)
const escortNear=()=>!!(S.cut&&S.ball&&S.ball.court&&S.ball.court.gold);
{const own=e=>e.target&&e.target.closest&&e.target.closest('button,a,input,select,.bt-all,.bt-bar'),set=()=>{const C=escortOn();if(C)C.want=ESCORT_UI.id!=null||ESCORT_UI.keys.size>0;},KEYS=['ArrowLeft','a','A',' '];
  window.addEventListener('pointerdown',e=>{if(S.paused||own(e))return;if(!escortOn()){if(escortNear())ESCORT_UI.id=e.pointerId;return;}if(typeof ensureAudio==='function')ensureAudio();ESCORT_UI.id=e.pointerId;set();e.stopImmediatePropagation();e.preventDefault();},{capture:true,passive:false});
  for(const n of['pointerup','pointercancel'])window.addEventListener(n,e=>{if(ESCORT_UI.id==null||e.pointerId!==ESCORT_UI.id)return;ESCORT_UI.id=null;set();},true);
  // (the click that a held finger ends in is no tap on the line that is being said; and a long press opens no menu)
  for(const n of['click','contextmenu'])window.addEventListener(n,e=>{if(!escortOn()||own(e))return;e.stopImmediatePropagation();e.preventDefault();},true);
  window.addEventListener('keydown',e=>{if(!escortOn()||S.paused||!KEYS.includes(e.key))return;ESCORT_UI.keys.add(e.key);set();e.stopImmediatePropagation();e.preventDefault();},true);
  window.addEventListener('keyup',e=>{if(ESCORT_UI.keys.delete(e.key))set();},true);window.addEventListener('blur',()=>{ESCORT_UI.id=null;ESCORT_UI.keys.clear();set();});}
V11UI.tick.push(()=>{const C=escortOn();if(C)C.want=ESCORT_UI.id!=null||ESCORT_UI.keys.size>0;else{ESCORT_UI.a=0;if(!escortNear()){ESCORT_UI.id=null;ESCORT_UI.keys.clear();}}});
// what to do: under the middle of the picture, over what is said; gone when he has walked a little, and there again when he has stood long
V11UI.screen.push(()=>{const C=escortOn();if(!C)return;const now=S.t,go=escWant(C);if(go)C.stood=null;else if(C.stood==null)C.stood=now;const on=!go&&(C.held<1.2?now-C.t1>.5:now-C.stood>4),k=on?1:0;ESCORT_UI.a=(ESCORT_UI.a||0)+(k-(ESCORT_UI.a||0))*.12;const a=ESCORT_UI.a;if(a<.02)return;
  const dpr=cv.width/Math.max(1,cssW),fs=Math.round(clamp(16*dpr,15,38)),text=matchMedia('(pointer:coarse)').matches?'Hold to walk with her.':'Hold, or press Left, to walk with her.',pad=11*dpr;ctx.save();ctx.globalAlpha=a*(.86+.14*Math.sin(now*3));ctx.font=`600 ${fs}px "Barlow Semi Condensed",Arial,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
  const w=ctx.measureText(text).width+pad*2.4,h=fs*1.9,x=cv.width/2,y=cv.height*.66;ctx.fillStyle='rgba(8,7,12,.82)';ctx.strokeStyle='rgba(226,182,90,.6)';ctx.lineWidth=dpr;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x-w/2,y-h/2,w,h,4*dpr);else ctx.rect(x-w/2,y-h/2,w,h);ctx.fill();ctx.stroke();ctx.fillStyle='#efe6cf';ctx.fillText(text,x,y+fs*.05);ctx.restore();});
// ===== ESCORT UI END =====
