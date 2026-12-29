// ===== PUT THROUGH THE FURNITURE (28 Dec; a trial, with spike/duel/duel.js; in the page on the branch claude/combat-phrases only) =====
// When a blow of theirs carries Ilyas into the table, a screen, the glass, the booth wall or a chair. The game settles all of it at the moment
// the blow lands (what he is driven into, whether it breaks, what it costs him, where he ends up, whether he keeps his feet) and used to leave the
// rest to the ragdoll. Here he is seen to go: what sends him (by the weapon, spike/duel/blows.js SEND; or the big blow's own end), the flight,
// the thing itself, which breaks when he gets to it and not before, and what he looks like getting out of it.
//     the booth wall     flat on his back against it, and down it; or through it in a heap of plaster
//     the glass          against the pane; or over the half wall and through it, feet last
//     the paper screen   straight through, and he stops himself on the far side with a hand to the floor
//     the table          bent back over the edge of it, and he pushes himself off; or up on to it, and it goes under him
//     a chair, a stool   it takes his legs from behind, and he sits up out of what is left of it
// One that kills him is still the game's own.
(function(){
'use strict';
const DU=window.DUEL,CH=window.CHOREO;if(!DU||!CH||!CH.big)return;
const {act}=CH.big,{core,after,push}=FEEL.kit;
const CR=window.CRASH={held:null,wait:null,log:null,used:{}};
// what it is that this blow puts him into, or null. (a stove or a fixture is not for this)
function into(res){if(res.wallRes)return null;if(res.table&&S.table)return{k:res.table==='break'?'under':'over',T:S.table};if(res.divRes&&res.div)return{k:res.divRes==='breach'?'through':'wall',w:res.div,mat:res.div.mat};
  const P=res.propDmg&&res.drive&&res.drive.ref;return P&&P.box&&PROP[P.type]&&!PROP[P.type].solid&&!P.fixed&&!hotRef(P)?{k:'prop',P}:null;}
// a blow the sequences can take on: it puts him into nothing, or into something above
CH.big.canCrash=res=>!res.wallRes&&(!(res.table||res.divRes||res.propDmg)||!!into(res));
// where his back meets it, and how long it takes him to get there from x0, leaving t0 after the blow; and where he will be at the end
function way(c,res,x0,v){const s=into(res);if(!s)return null;const fa=c.fa,b=s.T&&tableBox(),face=s.w?(fa>0?divL(s.w):divR(s.w)):b?(fa>0?b.l:b.r):s.P.box.cx-fa*8;
  s.face=face;s.xc=face-fa*(s.w?21:b?15:8);s.v=v||640;s.fl=x=>clamp((s.xc-x)*fa/s.v,.06,.32);s.T=b?s.T:null;s.z=res.drive?res.drive.lane:c.D.lane;const k=c.dx+fa*(res.knock||0),far=s.w?(fa>0?divR(s.w):divL(s.w)):0;
  s.end=s.k==='wall'?face-fa*DIV_M:s.k==='over'?face-fa*22:s.k==='prop'?res.drive.x:s.k==='through'?(fa>0?Math.max(k,far+36):Math.min(k,far-36)):k;s.Tf=s.fl(x0);return s;}
CH.big.way=way;
// (the chair breaks when he gets to it, and not when he is hit)
{const bp=breakProp;breakProp=function(P){if(P&&P===CR.held)return;return bp.apply(this,arguments);};}
// (and where he is to end up is put back with it: a thing that stands is one he cannot be beyond)
function ready(){const q=CR.wait;CR.wait=null;if(q&&(q[0].state==='standing'||q[0].state==='intact')){q[0].state=q[1];if(!q[2].dead)q[2].station=q[3];}}
const thud=(D,x,y,k)=>{dust(x,y,1.1*k,D.dep);dust(x,y-26,.8*k,D.dep);S.shake=Math.max(S.shake,6+4*k);S.freeze=Math.max(S.freeze,.05+.02*k);S.hooks.sound('thud',300+120*k);};
// (what it cost him is said when he hits it. The game says it when a body meets the thing fast enough; if it has not, it is said here)
function say(ex,D,s,q){if(!ex||S.game.ex!==ex)return;if(s.w&&ex.divDmg&&!ex.divShown){ex.divShown=true;popAt(q.x,q.y-20,D.dep,'+'+ex.divDmg+' '+divWord(s.w),'#ffc163',null,18,D);}else if(s.T&&ex.tableDmg&&!ex.tableShown){ex.tableShown=true;popAt(q.x,q.y-20,D.dep,'+'+ex.tableDmg+' table','#ffc163',null,18,D);}}
// He goes, from the moment the blow has landed. pre: what he does till t0, when he leaves the floor. x0: where from
CH.big.crash=function(c,pre,t0,x0){const{D,fa}=c,s=c.slam,X=D.station,z=D.lane,dn=!!D.downed,ex=S.game.ex,Tf=s.fl(x0),Tc=t0+Tf,xc=s.xc,t=q=>Tc+q,P=s.P;c.Tc=Tc;
  const _=CR.see={A:c.A,x:X,dep:z,till:S.t+Tc+.9},K=[...pre],k=(at,b,h,e)=>K.push([at,{z,...b},h,e]),floor=(d)=>()=>({x:D.p[CHE].x-fa*d,y:D.gr(D.p[CHE].x)-4}),back=()=>({x:D.p[CHE].x+fa*14,y:D.p[CHE].y+20});let end;
  // off his feet, backwards
  if(!c.ran){k(t0,{x:x0+fa*5,c:.74,l:-.22,f:.44,b:-.3,th:.5,up:4},{h:[.6,.05],w:.1,o:[.6,-.25],t:.2},eOut);if(Tf>.12)k(t0+Tf*.55,{x:lerp(x0,xc,.6),c:.74,l:-.42,f:.6,b:.05,th:.7,up:s.k==='wall'?10:16},{h:[.66,-.1],w:-.2,o:[.66,-.35],t:.22},null);}
  // (what gives way gives way to this, and not to his leaning on it while the other one is still busy with him)
  const O=s.k==='through'?s.w:s.k==='under'?s.T:null;if(O&&(O.state==='breaching'||O.state==='breaking')){const st=O.state;O.breakBy=S.t+Tc+(s.w?.03:.05);if(t0>.12){O.state=s.w?'standing':'intact';CR.wait=[O,st,D,X];after(t0-.02,ready);}}
  after(Tc,()=>{CR.held=null;if(D.dead)return;const q=core(D)();if(s.k==='wall'){thud(D,s.face,q.y-14,s.mat==='glass'?.8:1.1);if(s.mat==='glass')S.hooks.sound('glass',.6);}if(P&&!P.broken)breakProp(P,fa,720);after(.05,()=>say(ex,D,s,q));});
  if(s.k==='wall'){
    // flat against it, arms out along it, and down it
    k(Tc,{x:xc,c:.86,up:5,l:-.12,f:.42,b:.02,th:.5},{h:[.4,.2],w:.6,o:[.3,-.3],t:.1},eIn);k(t(.1),{x:xc+fa*3,c:.9,up:4,l:-.13,f:.34,b:.04,th:.4},{h:[.12,.72],w:1.3,o:back,t:-.36},eOut);
    if(dn){k(t(.34),{x:xc,c:.4,l:-.12,f:.72,b:.42,th:.3},{h:[.3,.6],w:1.1,o:[.1,.7],t:.3},eIn);end=t(.38);}
    else{k(t(.36),{x:xc,c:.6,l:-.06,f:.56,b:.06,th:.3},{h:[.3,.6],w:1.2,o:back,t:.34});k(t(.62),{x:lerp(xc,X,.6),c:.58,l:.4,f:.44,b:-.36,th:.2},{h:[.36,.62],w:1.35,o:()=>D.p[KNF],t:.3},eOut);k(t(.84),{x:X,c:.68,l:.24,f:.42,b:-.42,th:.2},{h:[.34,.4],w:1,o:()=>D.p[KNF],t:-.22});end=t(1.12);}
  }else if(s.k==='through'){const hi=s.mat==='glass',pl=s.mat==='plaster',far=s.face+fa*s.w.t;
    after(Tc+.02,()=>{if(pl)for(let i=0;i<4;i++)dust(far+fa*(6+i*9),D.gr(far)-20-i*26,1.7,D.dep);});
    // (the glass stands on a half wall: he goes over that and through the rest)
    k(Tc,{x:xc,c:.66,up:hi?34:12,l:hi?-.7:-.34,f:.66,b:hi?.4:.1,th:.8},{h:[.62,-.2],w:-.3,o:[.62,-.45],t:.25},eIn);k(t(.13),{x:far+fa*14,c:.58,up:hi?38:14,l:hi?-1.2:-.66,f:.8,b:hi?.6:.3,th:.9},{h:[.5,-.5],w:-.9,o:[.55,-.6],t:.3},null);
    if(dn){k(t(.24),{x:X,c:.46,up:hi?40:18,l:-1.25,f:.8,b:.6,th:.9},{h:[.4,-.55],w:-1.1,o:[.5,-.6],t:.2},null);k(t(.36),{x:X+fa*14,c:.4,up:hi?16:6,l:-1.3,f:.8,b:.55,th:.8},{h:[.3,-.6],w:-1.2,o:[.4,-.6],t:.1},eIn);end=t(.37);
      // (let go of short of it, he is given what it takes to get there)
      after(end,()=>{push(D,fa*clamp((X+fa*12-D.p[PEL].x)*fa/.26,60,480),60,{[CHE]:1.2,[HEAD]:1.1});dust(X,D.gr(X),1.6,D.dep);S.hooks.sound('thud',420);S.shake=Math.max(S.shake,7);});}
    else{after(t(.3),()=>{if(!D.dead){dust(D.p[FTF].x,D.gr(D.p[FTF].x),1.3,D.dep);S.hooks.sound('thud',260);}});
      k(t(.3),{x:lerp(far,X,.8),c:.42,l:-.1,f:.52,b:-.5,th:.4},{h:[.5,-.2],w:-.6,o:[.6,.1],t:.15},eIn);k(t(.48),{x:X,c:.36,l:.46,f:.5,b:-.62,th:.2},{h:[-.2,.2],w:2.7,o:floor(12),t:.2},eOut);k(t(.8),{x:X,c:.4,l:.4,f:.48,b:-.58,th:.2},{h:[-.1,.3],w:2.4,o:floor(14),t:-.26});k(t(1.02),{x:X,c:.72,l:.12,f:.42,b:-.44},{h:[.3,.1],w:.2,o:[.3,.2],t:.12},eOut);end=t(1.26);}
  }else if(s.k==='over'){const edge=()=>{const b=tableBox(),x=s.face+fa*12;return{x,y:tableTopAt(x)-2};};
    // his back goes over the edge, and his feet come up
    k(Tc,{x:xc,c:.8,up:6,l:-.5,f:.5,b:.16,th:.5},{h:[.5,-.3],w:-.4,o:[.4,-.4],t:.1},eIn);k(t(.09),{x:xc+fa*7,c:.78,up:13,l:-1.08,f:.74,b:.42,th:.8},{h:[.2,-.8],w:-1.5,o:[.1,-.8],t:-.3},eOut);
    if(dn){k(t(.24),{x:xc+fa*4,c:.7,up:8,l:-.9,f:.6,b:.3,th:.6},{h:[.3,-.5],w:-1,o:edge,t:.2});k(t(.44),{x:xc-fa*8,c:.34,l:-.06,f:.62,b:.3,th:.3},{h:[.3,.5],w:1,o:[-.2,-.6],t:.3},eIn);end=t(.46);}
    else{k(t(.32),{x:xc+fa*6,c:.76,up:9,l:-.98,f:.66,b:.3,th:.7},{h:[.34,-.5],w:-1.1,o:edge,t:.05});k(t(.56),{x:lerp(xc,X,.7),c:.74,l:-.24,f:.4,b:-.1,th:.4},{h:[.36,.2],w:.4,o:edge,t:.25},eOut);k(t(.8),{x:X,c:.7,l:.2,f:.42,b:-.36,th:.2},{h:[.34,.42],w:1,o:edge,t:-.22},eOut);end=t(1.08);}
  }else{const tb=s.k==='under';
    // up on to it, and it goes; or it takes his legs, and goes
    k(Tc,{x:xc,c:tb?.7:.66,up:tb?34:10,l:tb?-.9:-.55,f:.66,b:.3,th:.8},{h:[.55,-.4],w:-.6,o:[.5,-.5],t:.2},eIn);if(tb)k(t(.1),{x:lerp(xc,X,.6),c:.6,up:30,l:-1.3,f:.8,b:.5,th:.9},{h:[.3,-.8],w:-1.4,o:[.2,-.9],t:-.25},null);
    const L=t(tb?.26:.17);after(L,()=>{if(D.dead)return;dust(D.p[PEL].x,D.gr(D.p[PEL].x),1.7,D.dep);S.hooks.sound('thud',420);S.shake=Math.max(S.shake,8);});
    if(dn){k(L,{x:X,c:.24,up:2,l:-1.2,f:.8,b:.5,th:.7},{h:[.3,-.6],w:-1.2,o:[.3,-.7],t:.1},eIn);end=L+.02;after(end,()=>push(D,fa*60,120,{[CHE]:1.2,[HEAD]:1.1}));}
    else{k(L,{x:X,c:.2,l:-.6,f:.74,b:.4,th:.4},{h:[.3,.3],w:.6,o:back,t:.2},eIn);k(L+.3,{x:X,c:.22,l:-.34,f:.7,b:.3,th:.4},{h:[.34,.4],w:.8,o:floor(-20),t:-.3});k(L+.56,{x:X-fa*2,c:.42,l:.3,f:.46,b:-.36,th:.2},{h:[.36,.6],w:1.35,o:()=>D.p[KNF],t:.25},eOut);k(L+.8,{x:X-fa*2,c:.68,l:.18,f:.42,b:-.42,th:.2},{h:[.34,.3],w:.7,o:()=>D.p[KNF],t:-.2},eOut);end=L+1.06;}
  }
  CR.log={k:s.k,what:s.mat||(P?P.type:'table'),dn,Tf:+Tf.toFixed(2),Tc:+Tc.toFixed(2),d:Math.round((xc-x0)*fa)};const u=s.k+' '+CR.log.what+(dn?' down':'');CR.used[u]=(CR.used[u]||0)+1;
  // (a man who is down is hardly driven at all. This one is still in the air: he is down when he gets there)
  if(dn){act(D,K,end,true);D.knockUntil=0;D.wasDown=false;after(end-.01,()=>{if(D.dead)return;D.knockUntil=Infinity;D.wasDown=true;});}else act(D,[...K,[end,'guard','guard']],end+.01);};
V11.exchangeEnd.push(()=>{CR.held=null;ready();});
// The picture goes where he is going, and does not wait for him to be out of it. (an upright phone, whose camera keeps to the two of them)
if(typeof updateCamera==='function'){const uc=updateCamera;updateCamera=function(rdt){uc.apply(this,arguments);const q=CR.see;if(!q||S.t>q.till||S.camCut||reduceMotion||!camNarrow())return;
  const a=prjX(q.A.p[PEL].x,q.A.dep),b=prjX(q.x,q.dep),w=Math.abs(a-b)+130,k=camRate(rdt,7);if(cam.viewW<w)cam.viewW+=(w-cam.viewW)*k;const half=cam.viewW/2;cam.x+=(clamp((a+b)/2,half,W-half)-cam.x)*k;};}
})();
