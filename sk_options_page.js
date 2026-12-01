// The Options panel as a dialog (sk_flowui.js, since V123), on the page as it is published, with real key presses and taps.
// A review of V122 found that focus stayed on the button outside the panel, Shift+Tab went behind it, Escape opened the pause
// drawer over it, and a second Escape set the fight going with the panel still up. Checked here: opened, focus is inside it and
// Tab goes round inside it; everything else in the page is inert; a fight key does nothing and the fight stays paused; Escape
// closes it and nothing else, focus back on the Options button; the pause drawer works as ever afterwards; the same on the
// title screen and by touch.
// usage: node sk_options_page.js
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const PAGE='file://'+path.join(__dirname,process.env.PAGE||'ragdoll-skirmish-lab.html');
(async()=>{const b=await chromium.launch({executablePath:process.env.SK_CHROMIUM||(fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)}),errs=[],rep=[];
  const expect=(label,cond,info)=>{rep.push((cond?'ok   ':'FAIL ')+label+(info?'  '+info:''));if(!cond)errs.push(label+(info?' ('+info+')':''));};
  const open=async o=>{const c=await b.newContext({viewport:{width:o.w,height:o.h},deviceScaleFactor:1,isMobile:!!o.touch,hasTouch:!!o.touch}),p=await c.newPage(),pe=[];
    p.on('pageerror',e=>pe.push(e.message.slice(0,160)));await p.goto(PAGE);
    await p.waitForFunction(()=>typeof FLOW==='object'&&!!FLOW.btn&&typeof HUD==='object'&&!!document.getElementById('stMenu'),null,{timeout:90000});await p.waitForTimeout(400);return{p,c,pe};};
  const st=p=>p.evaluate(()=>{const a=document.activeElement,P=FLOW.panel,D=P.querySelector('.fw-in'),ine=q=>{const e=document.querySelector(q);return e?!!e.closest('[inert]'):null;};
    return{open:!P.hidden,inside:!!a&&P.contains(a),at:a?(a.id||(a.dataset&&a.dataset.k)||(a.dataset&&a.dataset.a)||a.tagName):null,role:D.getAttribute('role'),modal:D.getAttribute('aria-modal'),
      exp:FLOW.btn.getAttribute('aria-expanded'),menu:!!HUD.menu,paused:!!S.paused,phase:S.game&&S.game.phase,ex:!!(S.game&&S.game.ex),turn:S.game&&S.game.turnNo,t:S.t,
      inert:{menuBtn:ine('#menuBtn'),commands:ine('#commands'),title:ine('#stMenu'),btn:ine('#flowBtn'),panel:ine('#flowPanel')},inertN:document.querySelectorAll('[inert]').length,quick:FLOW.quick,
      titleUp:!document.getElementById('stMenu').hidden};});
  const J=o=>JSON.stringify(o);
  // (a part that cannot go on, a click that nothing answers, is a failure with its reason, not a hang)
  const part=async(name,fn)=>{try{await fn();}catch(e){expect(name+': the steps ran to their end',false,String(e&&e.message||e).split('\n')[0].slice(0,200));}};

  // 1. a lab fight, a laptop's screen, the keyboard
  await part('in a fight',async()=>{const {p,c,pe}=await open({w:1366,h:768});p.setDefaultTimeout(20000);
    await p.click('#stLab');await p.waitForFunction(()=>S.game&&S.game.phase==='input'&&!S.opening&&document.getElementById('stMenu').hidden,null,{timeout:60000});await p.waitForTimeout(300);
    const s0=await st(p);
    await p.click('#flowBtn');await p.waitForTimeout(150);let s=await st(p);
    expect('opened in a fight: the panel is a dialog, focus is inside it on its first switch, the fight paused',s.open&&s.inside&&s.at==='quick'&&s.role==='dialog'&&s.modal==='true'&&s.exp==='true'&&s.paused&&!s.menu,J({at:s.at,role:s.role,modal:s.modal,exp:s.exp,paused:s.paused}));
    expect('everything else in the page is inert: the menu button, the commands, the Options button itself; the panel is not',s.inert.menuBtn===true&&s.inert.commands===true&&s.inert.btn===true&&s.inert.panel===false,J(s.inert));
    await p.keyboard.press('Shift+Tab');await p.waitForTimeout(60);const sB=await st(p);
    await p.keyboard.press('Tab');await p.waitForTimeout(60);const sF=await st(p);
    const seen=new Set();let all=true;for(let i=0;i<14;i++){await p.keyboard.press('Tab');const q=await st(p);all=all&&q.inside;seen.add(q.at);}
    expect('Shift+Tab from the first control goes to the last in the panel, Tab from there back to the first, and fourteen more Tabs stay inside it',sB.inside&&sB.at==='close'&&sF.inside&&sF.at==='quick'&&all&&seen.size>=4,J({back:sB.at,fwd:sF.at,all,stops:seen.size}));
    // the switch under the keyboard, and a fight key
    await p.evaluate(()=>{FLOW.panel.querySelector('input[data-k="quick"]').focus();});
    await p.keyboard.press('Space');await p.waitForTimeout(60);const q1=(await st(p)).quick;await p.keyboard.press('Space');await p.waitForTimeout(60);const q2=(await st(p)).quick;
    expect('the space bar works a switch in it',q1===!s.quick&&q2===s.quick,J({was:s.quick,then:q1,back:q2}));
    const sK=await st(p);for(const k of ['1','2','a','d','Enter'])await p.keyboard.press(k);await p.waitForTimeout(400);s=await st(p);
    expect('a fight\'s keys do nothing while it is open: no move made, the clock stood still, the panel still up',s.open&&s.phase==='input'&&!s.ex&&s.turn===sK.turn&&s.t===sK.t&&s.paused,J({phase:s.phase,ex:s.ex,turn:[sK.turn,s.turn],t:[sK.t,s.t]}));
    await p.keyboard.press('Escape');await p.waitForTimeout(200);s=await st(p);
    expect('Escape closes it and nothing else: no pause drawer, focus back on the Options button, the fight going again, nothing left inert that was not',!s.open&&!s.menu&&s.at==='flowBtn'&&!s.paused&&s.exp==='false'&&s.inertN===s0.inertN&&s.inert.commands===false,J({open:s.open,menu:s.menu,at:s.at,paused:s.paused,inert:[s0.inertN,s.inertN]}));
    await p.keyboard.press('Escape');await p.waitForTimeout(200);const sM=await st(p);await p.keyboard.press('Escape');await p.waitForTimeout(200);const sN=await st(p);
    expect('Escape then opens the pause drawer as ever, and again shuts it',sM.menu&&sM.paused&&!sM.open&&!sN.menu&&!sN.paused,J({drawer:sM.menu,paused:sM.paused,shut:!sN.menu,going:!sN.paused}));
    // the mouse on something outside it; and its own button
    await p.click('#flowBtn');await p.waitForTimeout(150);const r=await p.evaluate(()=>{const e=document.getElementById('menuBtn').getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2];});
    await p.mouse.click(r[0],r[1]);await p.waitForTimeout(200);s=await st(p);
    expect('a click on the menu button while it is open does not open the drawer',!s.menu,J({open:s.open,menu:s.menu}));
    if(!s.open){await p.click('#flowBtn');await p.waitForTimeout(150);}
    await p.click('#flowPanel button[data-a="close"]');await p.waitForTimeout(150);s=await st(p);
    expect('its own button closes it, focus back on the Options button',!s.open&&s.at==='flowBtn'&&!s.paused,J({open:s.open,at:s.at}));
    // the pause is held through whatever else opens and shuts
    const h=await p.evaluate(()=>{flowPanel(true);hudMenu(true);hudMenu(false);const a=S.paused;flowPanel(false);return[a,S.paused];});
    expect('the fight stays paused while it is open, the drawer opened and shut behind it or not',h[0]===true&&h[1]===false,J(h));
    expect('nothing thrown in the fight',!pe.length,J(pe.slice(0,3)));await c.close();});

  // 2. the title screen
  await part('on the title',async()=>{const {p,c,pe}=await open({w:1366,h:768});p.setDefaultTimeout(20000);const s0=await st(p);
    await p.click('#flowBtn');await p.waitForTimeout(150);let s=await st(p);
    const a=s.open&&s.inside&&s.inert.title===true&&s.titleUp;
    await p.keyboard.press('Shift+Tab');await p.waitForTimeout(60);const sB=await st(p);
    await p.keyboard.press('Escape');await p.waitForTimeout(200);s=await st(p);
    expect('on the title screen: focus inside it, the title\'s buttons inert behind it, Shift+Tab stays in, Escape closes it and leaves the title as it was',a&&sB.inside&&!s.open&&s.titleUp&&s.inert.title===false&&s.at==='flowBtn'&&!s.menu&&s.inertN===s0.inertN,J({opened:a,back:sB.at,open:s.open,title:s.titleUp,at:s.at,menu:s.menu}));
    await p.keyboard.press('Shift+Tab');const t=await p.evaluate(()=>{const a=document.activeElement;return a?a.id||a.tagName:null;});
    expect('and Shift+Tab goes on from the Options button to the title\'s own buttons',/^st[A-Z]/.test(String(t)),String(t));
    expect('nothing thrown on the title',!pe.length,J(pe.slice(0,3)));await c.close();});

  // 3. a phone, by touch
  await part('on a phone',async()=>{const {p,c,pe}=await open({w:390,h:844,touch:true});p.setDefaultTimeout(20000);
    await p.tap('#stLab');await p.waitForFunction(()=>S.game&&S.game.phase==='input'&&!S.opening&&document.getElementById('stMenu').hidden,null,{timeout:60000});await p.waitForTimeout(300);const s0=await st(p);
    await p.tap('#flowBtn');await p.waitForTimeout(200);let s=await st(p);const a=s.open&&s.paused&&s.inert.commands===true;
    // (a tap on the dark round the panel)
    await p.touchscreen.tap(6,420);await p.waitForTimeout(200);s=await st(p);
    expect('by touch: a tap opens it over the fight, paused; a tap on the dark round it closes it, and the commands answer again',a&&!s.open&&!s.paused&&!s.menu&&s.inert.commands===false&&s.inertN===s0.inertN,J({opened:a,open:s.open,paused:s.paused,inert:[s0.inertN,s.inertN]}));
    expect('nothing thrown on the phone',!pe.length,J(pe.slice(0,3)));await c.close();});

  console.log(rep.join('\n'));
  if(errs.length){console.log('\nFAILED '+errs.length+':\n'+errs.join('\n'));await b.close();process.exit(1);}
  console.log('\noptions page: all '+rep.length+' checks pass');await b.close();})();
