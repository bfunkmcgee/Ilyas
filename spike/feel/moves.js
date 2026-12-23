// ===== THE FIGHT FEEL TEST, part 6: every blow its versions (Dec 22; spike/feel/README.md). Not part of the game's build. =====
// The game has a set of variants for a cut, a thrust, an overhead and a sweep (ATTACK.variant), and six blows of Ilyas's in ten never
// reach them: his flourishes, his blows at a man on the floor, his recovering and short cuts each have a shape of their own that is
// always the same one. Here each of those gets the variants that suit it and new versions of its own, three or four to a flourish. The one longest
// unseen comes next, so none comes twice running. The timing, the contact, the dice and the balance are the blow's own: a version
// is laid over the plan's keys (as the stances' moves are, sk_stnmotion.js), and the blow still lands on its beat.
(function(){
'use strict';
const FEEL=window.FEEL,var0=(k,n)=>ATTACK.variant[k].find(v=>v.key===n),as=(key,v,o)=>({...v,...o,key});
const cut=n=>var0('slash',n),thr=n=>var0('thrust',n),ovr=n=>var0('overhead',n),swp=n=>var0('sweep',n);

// ---------- laying a version over the plan ----------
function layer(A,D,P){
  const B=P.att.body,R=P.att.arm,arm=A.arm,L=A.leg,fa=P.dir||A.facing,KA=attackTable(A).tilt,Ti=P.Timp,Td=P.Td;
  const wk=R.filter(k=>k.t<Ti-1e-6&&k.v&&typeof k.v!=='function'&&k.v.tilt===KA.wind).pop(),wb=B.filter(k=>k.t<Ti-1e-6).pop(),Tw=wk?wk.t:wb?wb.t:Math.max(0,Ti-.16);
  const sp=A.spin&&A.spin.t0>=S.t-1e-6?{a:A.spin.t0-S.t,b:A.spin.t1-S.t}:null;
  const val=k=>typeof k.v==='function'?k.v():k.v,bodyAt=t=>sample(B,t,(a,b,u)=>blendBody(A,a,b,u)),near=(K,t)=>K.find(k=>Math.abs(k.t-t)<1e-6);
  // body changes: c crouch, l lean, f and b the feet, up off the floor, th, kick, dx added to where he is
  const bod=(v,o)=>{const r={...v};if(o.c!=null)r.crouch=o.c;if(o.l!=null)r.lean=o.l;if(o.dc)r.crouch+=o.dc;if(o.dl)r.lean+=o.dl;if(o.f!=null)r.stF=o.f*L;if(o.b!=null)r.stB=o.b*L;if(o.up!=null)r.lift=o.up;if(o.th!=null)r.th=o.th;if(o.dx)r.px+=fa*o.dx;
    if(o.kick){r.kick=typeof o.kick==='function'?{fn:o.kick}:{pl:[o.kick[0]*L,o.kick[1]*L]};r.kw=o.kw!=null?o.kw:1;}else if(o.kw!=null)r.kw=o.kw;return r;};
  const hnd=(v,o)=>{const r={...v};if(o.h)r.hand=typeof o.h==='function'?{fn:o.h}:{sh:[o.h[0]*arm,o.h[1]*arm]};if(o.w!=null)r.wAng=o.w;if(o.o)r.off=typeof o.o==='function'?{fn:o.o}:{sh:[o.o[0]*arm,o.o[1]*arm]};if(o.t!=null)r.tilt=o.t;return r;};
  const sort=K=>K.sort((a,b)=>a.t-b.t);
  // t0: where the blow's own motion starts, past any lead that he parries first
  const t0=P.combo&&P.combo.span||0;
  const c={A,D,P,B,R,Ti,Td,Tw,sp,fa,arm,L,t0,
    // change the body's key at t (or put one there)
    body(t,o,e){const k=near(B,t);if(k){const v=k.v;k.v=typeof v==='function'?()=>bod(v(),o):bod(v,o);if(e)k.e=e;}else{const v=bodyAt(t);B.push({t,v:bod(v,o),e:e||sstep});sort(B);}},
    all(t0,t1,o){for(const k of B)if(k.t>t0-1e-6&&k.t<t1+1e-6){const v=k.v;k.v=typeof v==='function'?()=>bod(v(),o):bod(v,o);}},
    hand(t,o,e){const k=near(R,t);if(k){const v=k.v;k.v=typeof v==='function'?()=>hnd(v(),o):hnd(v,o);if(e)k.e=e;}else{const v=wk?wk.v:val(R[0]);R.push({t,v:hnd(v,{o:[.3,.1],...o}),e:e||eOut});sort(R);}},
    hands(t0,t1,o){for(const k of R)if(k.t>t0-1e-6&&k.t<t1+1e-6){const v=k.v;k.v=typeof v==='function'?()=>hnd(v(),o):hnd(v,o);}},
    cut(t0,t1){for(let i=R.length-1;i>=0;i--)if(R[i].t>t0+1e-6&&R[i].t<t1-1e-6)R.splice(i,1);},
    // the blade wheeled round once in the hand, from t0 to t1, about a point [forward, down] from the shoulder, the hand on a circle of R arms
    mill(t0,t1,cx,cy,rad,w0,n){n=n||1;const N=8*n;c.cut(t0,t1);for(let i=0;i<=N;i++){const u=i/N,a=TAU*u*n;R.push({t:t0+(t1-t0)*u,v:hnd(wk.v,{h:[cx+Math.sin(a)*rad,cy-Math.cos(a)*rad*.7],w:w0-a,o:[.3,.16],t:0}),e:i?(q=>q):eOut});}
      R.push({t:t1+1e-4,v:hnd(wk.v,{h:[cx,cy-rad*.7],w:w0,o:[.3,.16],t:0})});sort(R);},
    noSpin(){A.spin=null;},
    spin(t0,t1){A.spin={t0:S.t+t0,t1:S.t+t1};},
    // a hop: off the floor from t0, up h at the top, down at t1
    hop(t0,tp,t1,h,o){c.body(t0,{up:0,th:.95,dc:-.1,...(o&&o.g||{})});c.body(tp,{up:h,th:.95,...(o&&o.t||{})},eOut);c.body(t1,{up:0,th:.95,...(o&&o.l||{})},eIn);for(const k of B)if(k.t>t0&&k.t<t1&&k.t!==tp&&typeof k.v!=='function'&&!k.v.lift){const u=k.t<tp?(k.t-t0)/(tp-t0):(t1-k.t)/(t1-tp);k.v={...k.v,lift:h*Math.sin(Math.PI/2*clamp(u,0,1)),th:.95};}
      c.at(t1,()=>{const x=A.p[FTF].x;dust(x,A.gr(x),1,A.dep);S.hooks.sound('thud',200);S.shake=Math.max(S.shake,3);});},
    ghost(t0){A.flair={until:S.t+Ti+.12,ghost:true,next:0,from:S.t+t0};},
    at(t,fn){P.events.push({t,fn});},
    // the blow's follow-through held for d before he comes back to his guard, with body changes o and hand changes h on it
    stay(d,o,h){const end=P.Tend-.05,kb=B.find(k=>k.t>Td+1e-6),kr=R.find(k=>k.t>Td+1e-6);if(!kb||!kr||kb.t>end)return Td;const tf=kb.t,t1=Math.min(tf+d,end-.1);
      for(const K of [B,R])for(const k of K)if(k.t>tf+.02&&k.t<t1+.12&&k.t<end)k.t=Math.min(end,t1+.12);
      const v=kb.v,w=kr.v;kb.v=typeof v==='function'?()=>bod(v(),o||{}):bod(v,o||{});kr.v=typeof w==='function'?()=>hnd(w(),h||{}):hnd(w,h||{});
      B.push({t:t1,v:kb.v,e:sstep});R.push({t:t1,v:kr.v,e:sstep});sort(B);sort(R);return tf;},
    // down on the back knee as it lands, and there until it is done
    kneel(l){const o={c:.46,l,f:.24,b:-.56};c.body(Ti,o);c.body(Td,o);c.stay(.26,o);c.at(Ti,()=>{const x=A.p[KNB].x;dust(x,A.gr(x),.8,A.dep);});},
    floor(){return()=>({x:A.p[PEL].x+fa*A.leg*.3,y:A.gr(A.p[PEL].x+fa*A.leg*.3)-3});},
    drag(t0,t1){for(let t=t0;t<t1;t+=.045)c.at(t,()=>{const q=A.p[FTB];dust(q.x,A.gr(q.x),.5,A.dep);});}};
  return c;}

// ---------- the versions ----------
// n: what it is, for the list; v: the variant it goes by (its windup, its line, its follow-through: the blow's own where it has none);
// o: what is laid over the plan
const plain={n:'As it was'};
const VERS={
  // the Moonwheel: a cut out of a full turn
  whirl:{n:'Moonwheel',kind:'slash',gap:120,L:[
    {k:'wheel',n:'Level turn'},
    {k:'under',n:'Up from the floor',v:()=>as('under',cut('rise')),o(c){const s=c.sp;c.cut(s.a,c.Tw);c.hand(s.a+.03,{h:[-.24,.5],w:2.45,o:[.45,-.05],t:.05});c.hand(s.b,{h:[-.28,.52],w:2.5,o:[.45,-.05],t:.05});c.all(s.a,s.b,{c:.58,l:.24});c.body(c.Tw,{c:.58,l:.22});c.body(c.Ti,{c:.92,l:-.02});c.body(c.Td,{c:.97,l:-.08});}},
    {k:'air',n:'In the air',v:()=>as('air',cut('diag')),o(c){const s=c.sp;c.spin(s.a,c.Tw+.02);c.body(s.a,{c:.62,l:.2});c.hop(s.a+.02,lerp(s.a,c.Tw,.55),c.Ti,46,{t:{c:.94,l:.02,f:.14,b:-.16},l:{c:.6,l:.38,f:.5,b:-.42}});c.body(c.Td,{c:.6,l:.4});c.ghost(s.a);}},
    {k:'mill',n:'The blade wheels, not the man',v:()=>as('mill',cut('draw')),o(c){const s=c.sp;c.noSpin();c.all(s.a-.05,s.b,{c:.86,l:.12,th:.22,f:.32,b:-.32});c.mill(Math.max(c.t0+.02,s.a-.04),s.b,.34,-.34,.2,-.9);c.ghost(s.a);}}]},
  // the Crescent reap: a low cut out of a low turn
  spinsweep:{n:'Crescent reap',kind:'sweep',gap:120,L:[
    {k:'reap',n:'Low turn'},
    {k:'hand',n:'A hand on the floor',v:()=>as('hand',swp('drop')),o(c){const s=c.sp;c.all(s.a,s.b,{c:.46,l:.34,f:.5,b:-.3});c.hands(s.a,c.Tw,{o:c.floor()});c.body(c.Tw,{c:.46,l:.32,f:.56});c.hand(c.Ti,{o:c.floor()});c.body(c.Ti,{c:.44,l:.4,f:.7,b:-.3});c.body(c.Td,{c:.44,l:.42,f:.7,b:-.3});c.at(s.a+.06,()=>{const x=c.A.p[PEL].x;dust(x,c.A.gr(x),1.1,c.A.dep);});}},
    {k:'drop',n:'Down out of the air',v:()=>as('drop',swp('drop')),o(c){const s=c.sp;c.spin(s.a,s.b);c.hop(s.a,lerp(s.a,s.b,.5),c.Tw,40,{t:{c:.94,l:.06,f:.12,b:-.16},l:{c:.44,l:.26}});c.body(c.Ti,{c:.42,l:.42,th:.95});c.ghost(s.a);}},
    {k:'slide',n:'Slid in under, and hooked',v:()=>as('slide',swp('hook')),o(c){const s=c.sp;c.noSpin();c.cut(c.t0+.02,c.Tw);c.all(s.a-.05,s.b,{c:.54,l:.3,f:.62,b:-.5});c.hand(lerp(c.t0,s.b,.5),{h:[-.4,.42],w:2.85,o:[.55,.05],t:-.05});c.hand(s.b,{h:[-.42,.46],w:2.9,o:[.55,.1],t:-.05});c.body(c.Tw,{c:.54,l:.28,f:.62,b:-.5});c.drag(s.a,c.Td);c.ghost(s.a);}}]},
  // the Sweeping crescent: one cut through two men
  cleave:{n:'Sweeping crescent',kind:'slash',gap:130,two:'beside',L:[
    {k:'down',n:'High to low'},
    {k:'level',n:'Level, on a long step',v:()=>as('level',cut('flat')),o(c){c.body(c.Tw,{l:-.14,c:.8});c.body(c.Ti,{f:.62,b:-.5,c:.72});}},
    {k:'rise',n:'Rising',v:()=>as('rise',cut('rise')),o(c){c.body(c.Tw,{c:.66,l:.18});c.body(c.Ti,{dc:.08});}},
    {k:'over',n:'And the blade wheeled round after',v:()=>as('over',cut('draw')),o(c){const a=c.Td+.12,b=Math.min(a+.36,c.P.Tend-.08);c.mill(a,b,.12,-.6,.24,.1);c.body(a+.04,{c:.8,l:-.04});c.body(b,{c:.86,l:-.08});}}]},
  // Falling moon: a leaping overhead
  leap:{n:'Falling moon',kind:'overhead',gap:230,L:[
    {k:'hang',n:'Hung in the air'},
    {k:'turn',n:'Turning in the air',v:()=>as('turn',ovr('slant')),o(c){const T=c.B.filter(k=>k.v.lift>9).pop(),tp=T?T.t:c.Ti*.6;c.spin(tp*.42,Math.max(tp+.04,c.Ti-.1));c.cut(.02,c.Tw);c.hand(tp*.62,{h:[.16,-.12],w:-1.3,o:[.2,0],t:0});c.hand(tp,{h:[.06,-.4],w:-2,o:[.2,.05],t:0});if(T)c.body(tp,{l:.04,f:.12,b:-.14});}},
    {k:'long',n:'Long and flat, the blade behind him',v:()=>as('long',ovr('vert')),o(c){for(const k of c.B)if(k.v.lift)k.v={...k.v,lift:k.v.lift*.45};const T=c.B.filter(k=>k.v.lift>4).pop(),tp=T?T.t:c.Ti*.6;c.cut(.02,c.Tw);c.hand(tp*.6,{h:[-.36,-.1],w:-3.5,o:[.6,-.05],t:-.1});if(T)c.body(tp,{l:.5,f:.5,b:-.6});c.body(c.Ti,{l:.44,c:.62,f:.62,b:-.46});}},
    {k:'bow',n:'Bent back like a bow',v:()=>as('bow',ovr('vert')),o(c){const T=c.B.filter(k=>k.v.lift>9).pop(),tp=T?T.t:c.Ti*.6,y={h:[-.3,-.7],w:-4.1,o:[.62,-.62],t:-.15};c.cut(tp*.4,c.Tw);c.body(tp,{l:-.62,c:.98});c.hand(tp*.7,y);c.hand(lerp(tp,c.Ti,.45),{...y,w:-4.3});c.body(lerp(tp,c.Ti,.45),{l:-.58});c.body(c.Ti,{l:.6,c:.56,f:.6,b:-.5});c.body(c.Td,{l:.66,c:.5});}}]},
  // the Silver dart: a running lunge
  fleche:{n:'Silver dart',kind:'thrust',gap:200,L:[
    {k:'dart',n:'Straight in'},
    {k:'cork',n:'Turned on the run',v:()=>as('cork',thr('line')),o(c){c.spin(c.Tw*.22,Math.max(c.Tw*.22+.2,c.Tw-.02));c.hand(c.Tw*.55,{h:[.08,-.02],w:-.7,o:[.25,.05],t:0});}},
    {k:'under',n:'In under his guard',v:()=>as('under',thr('low')),o(c){c.body(c.Tw*.55,{c:.6,l:.46,f:.5,b:-.5});c.hand(c.Tw*.55,{h:[-.36,.36],w:.2,o:[.5,-.05],t:-.15});c.body(c.Tw,{c:.58,l:.3});c.body(c.Ti,{c:.58,l:.46,f:.7,b:-.54});}},
    {k:'over',n:'Over the top',v:()=>as('over',thr('high')),o(c){c.hop(c.Tw*.4,lerp(c.Tw*.4,c.Ti,.5),c.Ti,38,{t:{c:.92,l:.2,f:.34,b:-.44},l:{c:.66,l:.36,f:.62,b:-.46}});c.ghost(c.Tw*.4);}}]},
  // the Whirlwind: the man in front, then round to the one behind
  whirlwind:{n:'Whirlwind',kind:'slash',gap:60,two:'behind',L:[
    {k:'level',n:'Level all the way round'},
    {k:'low',n:'High, then low',v:()=>as('low',cut('flat')),o(c){const s=c.sp;c.hands(s.a,s.b,{h:[.62,.3],w:.35,o:[-.1,.1]});c.all(s.a+.02,s.b,{c:.58,l:.22});}},
    {k:'air',n:'Off the floor for the second',v:()=>as('air',cut('draw')),o(c){const s=c.sp;c.hop(s.a,lerp(s.a,s.b,.4),s.b,36,{t:{c:.92,l:.06,f:.16,b:-.18},l:{c:.62,l:.2}});}}]},
  // ---- a man on the floor ----
  chopdown:{n:'Chop down',kind:'overhead',gap:90,down:true,L:[
    {k:'chop',n:'Standing over him'},
    {k:'knee',n:'Down on a knee',v:()=>as('knee',ovr('vert')),o(c){c.kneel(.64);}},
    {k:'hop',n:'With his weight off the floor',v:()=>as('hop',ovr('vert')),o(c){c.body(c.Tw,{up:26,c:.92,l:-.06,th:.95},eOut);c.body(c.Ti,{up:0,c:.58,l:.6,th:.95});c.at(c.Ti,()=>{const x=c.A.p[FTF].x;dust(x,c.A.gr(x),1.2,c.A.dep);S.shake=Math.max(S.shake,5);});}},
    {k:'mill',n:'Wheeled round first',v:()=>as('mill',ovr('slant')),o(c){c.mill(Math.max(.02,c.Tw-.28),c.Tw-.02,.12,-.66,.24,-1.4);}}]},
  pin:{n:'Stab down',kind:'thrust',gap:90,down:true,L:[
    {k:'pin',n:'Two hands on the hilt'},
    {k:'knee',n:'Down on a knee',v:()=>as('knee',thr('line')),o(c){c.kneel(.52);}},
    {k:'turn',n:'Out of a turn',v:()=>as('turn',thr('line')),o(c){c.spin(.03,Math.max(.24,c.Tw));c.body(c.Tw,{c:.9,l:0});c.ghost(.02);}},
    {k:'foot',n:'A foot on him, and the blade drawn out',v:()=>as('foot',thr('line')),o(c){const on=()=>{const q=c.P.Cfn();return{x:q.x-c.fa*13,y:q.y-7};},t=c.stay(.26,{c:.9,l:-.1,b:-.2,th:.95,kick:on},{h:[-.1,.1],w:-.05,o:[.5,-.25]});c.body((c.Td+t)/2,{c:.82,l:.3,b:-.24,th:.95,kick:on});c.at(t,()=>S.hooks.sound('thud',160));}}]},
  lowcut:{n:'Low cut',kind:'slash',gap:90,down:true,L:[
    {k:'low',n:'Down and across'},
    {k:'draw',n:'Drawn back through him',v:()=>as('draw',cut('draw')),o(c){c.body(c.Ti,{l:.62});c.body(c.Td,{l:.46});}},
    {k:'back',n:'Back across him',v:()=>as('back',cut('rise')),o(c){c.body(c.Tw,{c:.62,l:.4});}},
    {k:'knee',n:'Down on a knee',v:()=>as('knee',cut('flat')),o(c){c.kneel(.52);}}]},
  stomp:{n:'Stomp',kind:'sweep',gap:70,down:true,L:[
    {k:'stomp',n:'Standing'},
    {k:'jump',n:'With both knees up',o(c){c.body(c.Tw,{up:30,c:.92,l:.04,th:.95},eOut);c.body(c.Ti,{up:0,c:.74,th:.95});c.at(c.Ti,()=>{S.shake=Math.max(S.shake,6);});}}]},
  // ---- off balance, short of room, at a haft ----
  recover:{n:'Recovering cut',kind:'slash',gap:60,off:true,L:[
    {k:'short',n:'Short, downward'},{k:'snap',n:'Off the wrist',v:()=>as('snap',cut('snap'))},{k:'level',n:'Level',v:()=>as('level',cut('flat'))},{k:'rise',n:'Rising',v:()=>as('rise',cut('rise'))}]},
  haftcut:{kind:'slash',L:[{k:'cut'},{k:'level',v:()=>({key:'level',windup:'flat',follow:'flat',end:'mid'})},{k:'snap',v:()=>({key:'snap',windup:'snap',follow:'snap',end:'mid'})}]},
  shortarc:{kind:'slash',L:[{k:'arc'},{k:'snap',v:()=>as('snap',cut('snap'))},{k:'draw',v:()=>as('draw',cut('draw'))},{k:'rise',v:()=>as('rise',cut('rise'))}]},
  chokedover:{kind:'overhead',L:[{k:'over'},{k:'slant',v:()=>as('slant',ovr('slant'))}]},
  rising:{kind:'slash',L:[{k:'rising'},{k:'snap',v:()=>({key:'snap',windup:'rising',follow:'flat',end:'mid'})}]},
  descending:{kind:'slash',L:[{k:'fall'},{k:'draw',v:()=>({key:'draw',follow:'draw',end:'mid'})},{k:'level',v:()=>({key:'level',windup:'flat',follow:'flat',end:'mid'})}]},
  passing:{kind:'thrust',L:[{k:'line'},{k:'low',v:()=>as('low',thr('low'))},{k:'high',v:()=>as('high',thr('high'))}]},
};
FEEL.VERS=VERS;

// ---------- which one ----------
let cur=null;
const seen={},FAM={slash:1,overhead:1,thrust:1,sweep:1};
function pick(A,T,kind,res){const V=VERS[T.key];if(!V||V.kind!==kind)return null;
  if(FEEL.forceVer)return V.L.find(v=>v.k===FEEL.forceVer)||null;
  // the one longest unseen, and of two as old the animation's own dice
  const M=seen[T.key]||(seen[T.key]=[]),r=animDice(res,'version'),age=v=>{const i=M.lastIndexOf(v.k);return i<0?99:M.length-1-i;},top=Math.max(...V.L.map(age)),L=V.L.filter(v=>age(v)===top);
  const v=L[Math.floor(r()*L.length)];M.push(v.k);if(M.length>8)M.shift();return v;}
{const bv=blowVariant;blowVariant=function(A,D,kind,T,res){
  if(!FEEL.moves||S.warming||A!==hero()||!T||!FAM[kind]||!VERS[T.key]||T.lash||T.whip||!(A.wp&&A.wp.edge)||A.wp.off||stnGroup(A,T))return bv.apply(this,arguments);
  const v=pick(A,T,kind,res);if(!v)return bv.apply(this,arguments);cur={A,res,v,key:T.key};return v.v?v.v():null;};}
{const pa=planAttack;planAttack=function(A,D,kind,res,opts){cur=null;const P=pa.apply(this,arguments),c=cur;cur=null;
  if(!c||c.res!==res||!P||!P.att||P.feel)return P;
  if(c.v.o&&(!P.combo||A.spin&&A.spin.t0>=S.t-1e-6)){try{const q=layer(A,D,P);if(q.sp||!/\bsp\b/.test(String(c.v.o)))c.v.o(q);}catch(e){if(!FEEL.quiet)console.error('version',c.key,c.v.k,e);}}
  if(P.anim&&!P.anim.variant)P.anim.variant=c.v.k;if(FEEL.stat)FEEL.stat.vers=(FEEL.stat.vers||0)+1;FEEL.lastVer=c.key+':'+c.v.k;(FEEL.verLog||(FEEL.verLog=[])).push(FEEL.lastVer);if(FEEL.verLog.length>400)FEEL.verLog.shift();
  return P;};}
})();
