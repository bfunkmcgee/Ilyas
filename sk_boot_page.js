// The published page's loading card and loader (boot/card.html, boot/loader.js, since V122), on the page as it is published.
// Served (the artifact), the page paints its card before the first of its scripts runs, runs them in the page's order, and takes
// the card away once the title menu stands under it, its lines where the card's were to the pixel and saying the same. Opened as
// a file (every tool and check here) it runs its scripts at once, as it always did, in the one go that reads the page's end, and
// the card goes with them. The bar's light does not move for a player who asked for less motion.
// usage: node sk_boot_page.js [outdir]   (a picture of the card and of the menu that follows it go to outdir when one is named)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const OUT=process.argv[2]||null;if(OUT)fs.mkdirSync(OUT,{recursive:true});
const PAGE='file://'+path.join(__dirname,process.env.PAGE||'ragdoll-skirmish-lab.html');
(async()=>{const b=await chromium.launch({executablePath:process.env.SK_CHROMIUM||(fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)}),errs=[],rep=[];
  const expect=(label,cond,info)=>{rep.push((cond?'ok   ':'FAIL ')+label+(info?'  '+info:''));if(!cond)errs.push(label+(info?' ('+info+')':''));};
  const open=async(o)=>{const c=await b.newContext({viewport:{width:o.w||390,height:o.h||844},deviceScaleFactor:o.dpr||1,isMobile:!o.desk,hasTouch:!o.desk,reducedMotion:o.still?'reduce':'no-preference'});const p=await c.newPage(),pe=[];
    if(o.slow){const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:o.slow});}
    p.on('pageerror',e=>pe.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|net::/.test(m.text()))pe.push('console: '+m.text());});
    // (what the page is the first time the browser has painted something, looked at on each frame until then: the card up and on
    // top at the screen's middle and corners, the bar as the player's setting has it, and no game yet)
    await p.addInitScript(([mode,way])=>{if(mode)window.SK_BOOT=mode;if(way)window.SK_BOOT_WAY=way;const raf=window.requestAnimationFrame.bind(window);
      const look=()=>{const c=document.getElementById('bootCard'),i=document.querySelector('.boot-bar i'),r=c&&c.getBoundingClientRect(),W=innerWidth,H=innerHeight;
        return{card:!!c,seen:!!c&&getComputedStyle(c).visibility==='visible'&&getComputedStyle(c.querySelector('.st-kick')).visibility==='visible'&&getComputedStyle(c.querySelector('.st-btn')).visibility==='hidden',covers:!!r&&r.left<=0&&r.top<=0&&r.right>=W&&r.bottom>=H,top:!!c&&[[W/2,H/2],[4,4],[W-4,4],[4,H-4],[W-4,H-4],[60,40]].every(([x,y])=>{const e=document.elementFromPoint(x,y);return!!e&&c.contains(e);}),
          anim:i?getComputedStyle(i).animationName:null,game:typeof window.render,word:c?(c.querySelector('.boot-word')||{}).textContent:null};};
      // (the last look before the game was there is the one kept)
      const tick=()=>{if(typeof window.render==='function'){window.__first=window.__first||look();return;}if(document.body&&document.getElementById('bootCard'))window.__first=look();raf(tick);};raf(tick);},[o.mode||null,o.way||null]);
    await p.goto(PAGE+(o.q||''));
    if(o.way==='none')await p.waitForFunction(()=>window.SK_BOOTED&&window.SK_BOOTED.way==='none',null,{timeout:90000});
    else if(o.way==='eval')await p.waitForFunction(()=>window.SK_BOOTED&&window.SK_BOOTED.gone!=null,null,{timeout:90000});
    else await p.waitForFunction(()=>window.SK_BOOTED&&window.SK_BOOTED.gone!=null&&typeof window.render==='function',null,{timeout:90000});
    // (the card fades for a third of a second and is then taken out: waited for, since a frame is long on a machine without a GPU)
    await p.waitForFunction(()=>!document.getElementById('bootCard'),null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(o.settle||500);
    const r=await p.evaluate(()=>{const B=window.SK_BOOTED,q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return{box:[r.left,r.top,r.width,r.height],text:e.textContent};};
      const paint=performance.getEntriesByType('paint').find(e=>e.name==='first-contentful-paint');
      const pix=(()=>{try{const c=document.querySelector('#stageWrap canvas');return c?c.width*c.height:0;}catch(e){return 0;}})();
      return{B,pix,begin:!!document.getElementById('stBegin'),first:window.__first||null,fcp:paint?paint.startTime:null,card:!!document.getElementById('bootCard'),left:document.querySelectorAll('script[data-sk-part]').length,
        menu:(()=>{const m=document.getElementById('stMenu');return m?!m.hidden:null;})(),lines:['.st-kick','.st-title','.st-sub','.st-btns'].map(s=>q('#stMenu '+s)),
        hero:typeof HERO_NAME==='string'?HERO_NAME:null,game:typeof S==='object'&&!!S.game,render:typeof window.render,word:(document.querySelector('#bootCard .boot-word')||{}).textContent||null,
        barShown:(()=>{const e=document.querySelector('#bootCard .boot-bar');return e?getComputedStyle(e).display!=='none':null;})(),host:typeof PHOST==='object'?PHOST.mode:null,frames:typeof PHOST==='object'?PHOST.frames:null};});
    return{p,c,r,pe};};
  const ORDER=['game','phaser','skin_kit','skin_art_body','skin_art_head','skin_art_pit','skin','cast_skin','host','motion','layers','three','phrase','whip','kills','duel','duelui','crash','bigblow','blows','prowl','avenue','options'];
  const near=(a,b)=>!!a&&!!b&&a.every((v,i)=>Math.abs(v-b[i])<=.5);

  // served: the card first, then the scripts, then the menu in the card's place
  for(const [name,o] of [['a phone held upright',{w:390,h:844,dpr:2}],['a phone on its side',{w:844,h:390}],['a desk screen',{w:1280,h:800,desk:true}]]){
    const {p,c,r,pe}=await open({...o,mode:'defer'}),B=r.B,F=r.first||{};
    expect(name+', served: the card is up when the page is first painted, over the whole screen and everything on it, before any game is there',F.card&&F.seen&&F.covers&&F.top&&F.game==='undefined'&&F.word==='Loading',JSON.stringify(F));
    expect(name+', served: the card is painted before the first script runs',B.mode==='defer'&&B.shown!=null&&B.shown<=B.first&&r.fcp!=null&&r.fcp<B.first,'painted at '+(r.fcp==null?'?':Math.round(r.fcp))+' ms, the first script at '+Math.round(B.first)+' ms, the last done at '+Math.round(B.last)+' ms, the card gone at '+Math.round(B.gone)+' ms');
    expect(name+', served: every script ran, in the page\'s order, and none is left as text',B.way==='scripts'&&JSON.stringify(B.ran)===JSON.stringify(ORDER)&&JSON.stringify(B.parts)===JSON.stringify(ORDER)&&r.left===0,JSON.stringify(B.ran));
    expect(name+', served: the game is up on its title menu, the card gone, nothing thrown',r.game&&r.menu===true&&!r.card&&!pe.length,JSON.stringify({game:r.game,menu:r.menu,card:r.card,host:r.host,errors:pe.slice(0,3)}));
    const L=B.lines||[];
    expect(name+': the card\'s lines stood where the menu\'s stand',L.length===4&&L.every((l,i)=>r.lines[i]&&near(l.box,r.lines[i].box)),L.map((l,i)=>l.q+' '+JSON.stringify(l.box&&l.box.map(v=>+v.toFixed(1)))+' / '+JSON.stringify(r.lines[i]&&r.lines[i].box.map(v=>+v.toFixed(1)))).join('; '));
    expect(name+': the card\'s lines say what the menu\'s say, the hero\'s name with them',L.length===4&&[0,1,2].every(i=>r.lines[i]&&L[i].text===r.lines[i].text)&&L[1].text===r.hero,JSON.stringify(L.slice(0,3).map(l=>l.text))+' / '+r.hero);
    if(name==='a phone held upright'){expect('the bar\'s light runs',F.anim==='boot-run',String(F.anim));if(OUT)await p.screenshot({path:path.join(OUT,'menu.png'),timeout:120000});}
    await c.close();}

  // a slow phone (the CPU a quarter as fast): the card's paint falls while the page is still being read, between two parts, and
  // every part runs all the same (V122's first loader lost the part read at that moment, and the Phaser view with it)
  {const {c,r,pe}=await open({mode:'defer',slow:4,dpr:2});const B=r.B;
    expect('a slow phone, served: the card painted first, then every part in order, none left as text, the Phaser view up',r.fcp!=null&&r.fcp<B.first&&B.way==='scripts'&&JSON.stringify(B.ran)===JSON.stringify(ORDER)&&r.left===0&&r.game&&r.menu===true&&r.host!=null&&!r.card&&!pe.length,
      'painted at '+(r.fcp==null?'?':Math.round(r.fcp))+' ms, the first script at '+Math.round(B.first)+' ms, the last done at '+Math.round(B.last)+' ms; '+JSON.stringify({ran:B.ran.length,left:r.left,host:r.host,errors:pe.slice(0,2)}));await c.close();}

  // a player who asked for less motion: the bar stands still
  {const {c,r,pe}=await open({mode:'defer',still:true});
    expect('less motion asked for: the bar\'s light stands still, and the page loads as ever',r.first&&r.first.anim==='none'&&r.game&&!r.card&&!pe.length,JSON.stringify({anim:r.first&&r.first.anim,errors:pe.slice(0,2)}));await c.close();}

  // a page whose rules refuse a script put in by script: the parts as one text, and the game comes up all the same
  {const {c,r,pe}=await open({mode:'defer',way:'eval'});const B=r.B;
    expect('where a script put in by script cannot run: the parts run as one text, the title menu comes up, the card goes, nothing thrown',B.way==='eval'&&r.menu===true&&r.begin&&r.pix>0&&!r.card&&r.left===0&&!pe.length&&JSON.stringify(B.ran)===JSON.stringify(ORDER),JSON.stringify({way:B.way,menu:r.menu,begin:r.begin,card:r.card,error:B.error||null,errors:pe.slice(0,3)}));await c.close();}
  // and one that refuses that too: the card says so and stops
  {const {c,r,pe}=await open({mode:'defer',way:'none'});const B=r.B;
    expect('where nothing can run: the card stays and says the game could not start, its bar gone',B.way==='none'&&r.card&&r.render==='undefined'&&/could not start/.test(r.word||'')&&r.barShown===false&&!pe.length,JSON.stringify({way:B.way,word:r.word,bar:r.barShown,errors:pe.slice(0,3)}));await c.close();}

  // opened as a file, as the tools open it: at once, no card shown
  {const {c,r,pe}=await open({});const B=r.B,F=r.first||{};
    expect('opened as a file: the scripts run at once, in one go, and the card goes with them',B.mode==='now'&&B.way==='scripts'&&B.shown==null&&B.ready==='loading'&&B.gone!=null&&JSON.stringify(B.ran)===JSON.stringify(ORDER)&&r.left===0,JSON.stringify({mode:B.mode,ready:B.ready,ms:Math.round(B.last-B.first)}));
    expect('opened as a file: the game is up on its title menu, nothing thrown',r.game&&r.menu===true&&!r.card&&!pe.length,JSON.stringify({errors:pe.slice(0,3)}));await c.close();}
  // (and on the lab, as the checks ask for it)
  {const {c,r,pe}=await open({q:'?lab&host=0&layers=0',settle:300});
    expect('opened as a file on the lab: the game is up without its menu, nothing thrown',r.game&&r.menu===false&&!r.card&&!pe.length&&r.B.mode==='now',JSON.stringify({menu:r.menu,errors:pe.slice(0,3)}));await c.close();}

  // the card itself, for the eye: the page up to its first script
  if(OUT){const html=fs.readFileSync(path.join(__dirname,process.env.PAGE||'ragdoll-skirmish-lab.html'),'utf8'),i=html.indexOf('<script>'),f=path.join(OUT,'card_only.html');
    fs.writeFileSync(f,'<meta charset="utf-8">\n'+html.slice(0,i));const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}),p=await c.newPage();
    await p.goto('file://'+path.resolve(f));await p.waitForTimeout(700);await p.screenshot({path:path.join(OUT,'card.png')});await c.close();fs.unlinkSync(f);}

  console.log(rep.join('\n'));
  if(errs.length){console.log('\nFAILED '+errs.length+':\n'+errs.join('\n'));await b.close();process.exit(1);}
  console.log('\nboot page: all '+rep.length+' checks pass');await b.close();})();
