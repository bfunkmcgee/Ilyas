// The test page of Steeliea's way of fighting (build_three.py --hunt; spike/phrase/prowl.js): each of her moves by itself, one after another or the one that is
// tapped, at full speed or slowed; and a fight beside her or against her. Not part of the game.
/* global S, knockDown, makeClinch, HUNT, hero, storyQuit, storyMenu, rosterBuild, restart, updateStatus, footMaxOf, command, resolveAttack, aiReact, reactChoices, pickTechnique, computeMods, outcomeOf, considerOpening, considerFlow, considerGang, styleRoll, castSpec, CastLook, V11, V11UI, warm, frame, resyncSides, clampStage */
const T3 = window.THREED, HER = 'Steeliea', VW = { tab: 'moves', at: 0, all: true, slow: false, fight: 'two' };
if (typeof saveWrite === 'function') saveWrite = function () { return false; };   // eslint-disable-line no-global-assign, no-undef
// (whoever fights beside him is drawn as Amri: here it is her)
{ const cs = castSpec; castSpec = f => f && f.ally && f.name === HER ? CastLook.CAST[HER] : cs(f); }   // eslint-disable-line no-global-assign
// ---------- the moves ----------
// [what it is called, what it is, the blow the rules have for it, how it comes out, the parts of the sequence, how far off he is, where she starts, his answer; his: the blow is his, how: what she does about it]
const M = [
  ['Waiting', 'Her weight shifts from side to side, and her head does not move', null, null, {}, 150],
  ['The wire: off his feet', 'Both ankles, and along the stone to her', 'sweep', 'kill', { in: '', mid: '', cut: 'haul', after: 'perch' }, 170, 330],
  ['The wire: down it to him', 'It takes his sword arm, and it takes her there', 'thrust', 'hit', { in: '', mid: '', cut: 'reelin', out: 'spring' }, 200, 220],
  ['The wire: over him', 'Round his neck on the way, and she does not stop', 'overhead', 'hit', { in: '', mid: '', cut: 'gallow', out: 'slink' }, 150, 200],
  ['The wire: round and round him', 'Then she stops, and he does not', 'slash', 'kill', { in: '', mid: '', cut: 'windup', after: 'turnback' }, 150, 200],
  ['The wire, and the heel', 'His foot comes out from under him', 'slash', 'kill', { in: '', mid: 'lasso', cut: 'wheel', after: 'perch' }, 165, 250],
  ['He blocks: the wire has his blade', 'She has the end of it for as long as she likes', 'thrust', 'block', { in: '', ans: 'snag', out: 'slink' }, 165, 250, 'parry'],
  ['Her legs round his neck, and over', 'He goes over the top of her, and down on his back', 'overhead', 'hit', { in: '', mid: '', cut: 'rana', out: 'slink' }, 150, 330],
  ['Up on his shoulders', 'Both points go down behind his collar bones', 'overhead', 'kill', { in: '', mid: '', cut: 'python', after: 'perch' }, 150],
  ['Scissored', 'One leg across him, one behind his knees, and they close', 'sweep', 'kill', { in: '', mid: '', cut: 'scissor', after: 'perch' }, 155],
  ['Down on her back with him', 'The tendon, then her legs and both blades', 'slash', 'kill', { in: '', mid: 'tendon', cut: 'boa', after: 'turnback' }, 140],
  ['His ankle, and across his neck', 'Her feet take his leg, and he is on his knee', 'slash', 'hit', { in: '', mid: 'snare', cut: 'cross', out: 'slink' }, 150],
  ['He blocks: his arm', 'Her legs close on it, and he goes down with her', 'thrust', 'block', { in: '', ans: 'armlock', out: 'slink' }, 150, 0, 'parry'],
  ['She takes hold of him', 'Forehead, heel, and the butt of the knife', 'grab', 'ok', {}, 105, 0, null, { then: ['headbutt', 'knee', 'elbow'] }],
  ['Hold and throw: by the neck', 'From his waist to his shoulders, and over', 'grab', 'ok', {}, 105, 330, null, { then: ['throw'], as: 'hip' }],
  ['Hold and throw: ridden down', 'She takes him down under her', 'grab', 'ok', {}, 105, 0, null, { then: ['throw'], as: 'slam' }],
  ['Hold and throw: from behind him', 'On his back, both blades at his throat, and over', 'grab', 'ok', {}, 105, 330, null, { then: ['throw'], as: 'hip', back: true }],
  ['He has her from behind', 'Down on her hands, her heels round his neck', 'throw', 'ok', {}, 50, 330, null, { held: true, as: 'shoulder' }],
  ['Up him, blade over blade', 'Thigh, ribs, shoulder, and at the top of him his neck', 'thrust', 'kill', { in: '', mid: '', cut: 'climb', after: 'perch' }, 160],
  ['Over him, twice round', 'A blade out of either end of the ball', 'slash', 'hit', { in: '', mid: '', cut: 'saw', out: 'slink' }, 160, 180],
  ['Both, across his neck', 'The heel brings him down, and a blade goes to either side', 'slash', 'kill', { in: '', mid: 'hook', cut: 'cross', after: 'perch' }, 160],
  ['One keeps his blade', 'The left holds it down, the right opens his arm', 'thrust', 'hit', { in: '', mid: 'trap', cut: 'climb', out: 'spring' }, 155],
  ['He comes down on her: between the two', 'Caught where the blades cross, and thrown aside', 'overhead', 'block', {}, 120, 0, 'parry', { his: true, how: 'cross' }],
  ['The creep and the pounce', 'Both points go in, and she rides him down', 'thrust', 'kill', { in: 'creep', mid: '', cut: 'pounce', after: 'perch' }, 250],
  ['Once over, and down', 'A somersault, and both points come down with her', 'overhead', 'hit', { in: '', mid: '', cut: 'somer', out: 'spring' }, 150],
  ['The heel over her own head', 'Down on her hands, and it comes over like a scorpion\u2019s sting', 'overhead', 'hit', { in: '', mid: '', cut: 'scorp', out: 'spring' }, 160],
  ['Both heels, from under him', 'Over on to her shoulders, and up under his ribs', 'thrust', 'hit', { in: '', mid: '', cut: 'both', out: 'slink' }, 165],
  ['Round his ankle, round to his neck', 'Off both hands with her back to him, low and then high', 'sweep', 'kill', { in: '', mid: 'hook', cut: 'wheel', after: 'perch' }, 160],
  ['Through his foot', 'She pins it, he looks down, and she comes up', 'thrust', 'kill', { in: 'creep', mid: 'nail', cut: 'risen', after: 'perch' }, 230],
  ['The sting, and the point', 'The heel brings him down to where she is', 'slash', 'hit', { in: '', mid: 'sting', cut: 'low', out: 'spring' }, 165],
  ['He is down: both heels', 'Over once in the air, and she lands on him', 'thrust', 'hit', {}, 165, 210, null, { down: true, how: 'heels' }],
  ['He cuts: under it', 'Flat on the floor, and it goes over', 'slash', 'dodge', {}, 120, 0, null, { his: true, how: 'flat' }],
  ['He thrusts: over backward', 'Off her hands, her heels past his face', 'thrust', 'dodge', {}, 125, 330, null, { his: true, how: 'over' }],
  ['He comes down on her: round it', 'Half a turn on her hands, to one side of it', 'overhead', 'dodge', {}, 120, 0, 'slip', { his: true, how: 'round' }],
  ['He cuts: her heel stops it', 'Back on one hand, and the steel of her shoe takes the blade', 'slash', 'block', {}, 125, 0, 'parry', { his: true, how: 'heel' }],
  ['She is hit, and lands on her feet', 'Over once, and down as she stood', 'slash', 'crit', {}, 125, 330, null, { his: true }],
  ['Two bounds, and past his leg', 'The tendon behind the knee, and then from behind him', 'sweep', 'kill', { in: 'bounds', mid: 'tendon', cut: 'nape', after: 'perch' }, 240],
  ['Under his swing', 'A roll inside his guard, and up from the floor', 'sweep', 'kill', { in: 'dive', mid: '', cut: 'risen', after: 'perch' }, 150],
  ['Two rakes, and across him', 'One for each hand, and she goes through where he is', 'slash', 'hit', { in: '', mid: 'rake', cut: 'by', out: 'slink' }, 130, 190],
  ['Off his back', 'The tendon, his shoulder, and away', 'sweep', 'hit', { in: '', mid: 'tendon', cut: 'nape', out: 'leap' }, 130, 210],
  ['He blocks', 'Both heels on him, and off over backward', 'thrust', 'block', { in: '', ans: 'off', out: 'slink' }, 150, 0, 'parry'],
  ['He steps aside', 'Past him, a roll, and she is behind him', 'thrust', 'dodge', { in: '', ans: 'past', out: 'slink' }, 150, 190, 'slip'],
  ['Once over, to kill', 'The same somersault, and it is the last thing he sees', 'overhead', 'kill', { in: 'bounds', mid: '', cut: 'somer', after: 'perch' }, 240]];
// the outcome and his answer made what the move wants; nobody takes anything off it, and there is no turn after it
const ST = { on: false, force: null, react: null, A: null };
{ const ra = resolveAttack; resolveAttack = function (A, D, kind, op, T) { const want = ST.force; if (!ST.on || !want || A !== ST.A) return ra.apply(this, arguments); ST.force = null; T = T || pickTechnique(A, D, kind); const c = computeMods(A, D, kind, op, T); let pick = null; for (let v = 2; v <= 19; v++) if (outcomeOf(v, v + c.bonus, c.def) === want) { pick = v; break; } if (pick == null) pick = want === 'crit' ? 20 : want === 'hit' ? 18 : 3; const r0 = S.rng; let first = true; S.rng = () => { if (first) { first = false; return (pick - .5) / 20; } return r0(); }; try { return ra.call(this, A, D, kind, op, T); } finally { S.rng = r0; } }; }   // eslint-disable-line no-global-assign
{ const ar = aiReact; aiReact = function (D, A, kind, T, op) { if (ST.on && ST.react && reactChoices(D, A).includes(ST.react)) return ST.react; return ST.on ? null : ar.apply(this, arguments); }; }   // eslint-disable-line no-global-assign
{ const sr = styleRoll; styleRoll = function (A) { return ST.on && A === ST.A ? 1 : sr.apply(this, arguments); }; }   // eslint-disable-line no-global-assign
{ const co = considerOpening; considerOpening = function () { return ST.on ? undefined : co.apply(this, arguments); }; }   // eslint-disable-line no-global-assign
{ const cf = considerFlow; considerFlow = function () { return ST.on ? undefined : cf.apply(this, arguments); }; }   // eslint-disable-line no-global-assign
{ const cg = considerGang; considerGang = function () { return ST.on ? undefined : cg.apply(this, arguments); }; }   // eslint-disable-line no-global-assign
// (and nothing is knocked out of a hand)
{ const td = tryDisarm; tryDisarm = function () { return ST.on ? null : td.apply(this, arguments); }; }   // eslint-disable-line no-global-assign, no-undef
{ const so = startOpening; startOpening = function () { return ST.on ? undefined : so.apply(this, arguments); }; }   // eslint-disable-line no-global-assign, no-undef
// (a grab and a throw come off, and he is thrown the way the move shows)
{ const rg = resolveGrab; resolveGrab = function () { const r = rg.apply(this, arguments); if (ST.on) { r.ok = ST.ok !== false; r.crush = false; } return r; }; const rt = resolveThrow; resolveThrow = function () { const r = rt.apply(this, arguments); if (ST.on) { r.ok = ST.ok !== false; r.dmg = r.ok ? 7 : 0; } return r; }; }   // eslint-disable-line no-global-assign, no-undef
{ const rb = resolveBreak; resolveBreak = function () { const r = rb.apply(this, arguments); if (ST.on) r.ok = ST.ok !== false; return r; }; }   // eslint-disable-line no-global-assign, no-undef
{ const ti = throwInfo; throwInfo = function (A) { const as = ST.on && ST.as && A.clinch && (A.clinch.a === A ? A.clinch.b : A.clinch.a); if (!as) return ti.apply(this, arguments); const d = Math.sign(as.station - A.station) || A.facing; return { how: ST.as, x: ST.as === 'slam' ? as.station + d * 44 : A.station - d * 72, hazard: null }; }; }   // eslint-disable-line no-global-assign, no-undef
V11.turnStart.push(() => { if (ST.on) for (const f of S.F) if (f !== ST.A) f.ready = 1e6; });
const run = { A: null, D: null, t: 0, went: false, done: 0, n: 0 };
function lay(q) { const [, , , how, , gap, x0] = q; storyMenu(false); if (S.story) storyQuit(); document.body.classList.remove('story'); ST.on = true; ST.force = ST.react = null; Object.assign(S.cfg.hero, { weapon: 'elven', skill: 5 }); S.cfg.n = 1; S.cfg.crew = false; S.cfg.ally.on = true; Object.assign(S.cfg.ally, { seed: 7391, weapon: 'dagger', skill: 5 }); Object.assign(S.cfg.foes[0], { seed: 7201, weapon: 'sword', skill: 3, temper: 'plain' });
  S.backroom = S.deep = false; S.introOn = false; S.auto = S.storyAuto = false; S.tableOn = false; S.divOn = false; S.arenaKey = 'street'; S.F = []; rosterBuild(); const F0 = S.F.find(f => f.ally); F0.name = HER; F0.color = '#c3ccd8'; restart(); updateStatus();
  const I = hero(), A = S.F.find(f => f.ally), D = S.F.find(f => f.team === 1), put = (f, x, z, fa) => { f.station = x; f.lane = f.dep = f.stepDep = z; f.vdep = 0; f.facing = fa; f.build(); }; for (const f of [A, D]) { f.maxHp = f.hp = 999; f.foot = footMaxOf(f); f.ready = 1e6; } if (how === 'kill') D.hp = 1; I.hidden = I.gone = true; I.ready = 1e6; const x = x0 || 290; put(I, 40, 20, 1); put(A, x, 100, 1); put(D, x + gap, 100, (q[8] || {}).back ? 1 : -1); A.stow = false; A.tgt = D.idx; D.tgt = A.idx;
  if ((q[8] || {}).down) knockDown(D); ST.as = (q[8] || {}).as || null; ST.ok = (q[8] || {}).ok; run.step = 0; if ((q[8] || {}).held) { A.facing = -1; makeClinch(D, A, true); } const g = S.game; g.phase = 'cut'; g.active = -1; g.ex = null; S.opening = null; run.A = A; run.D = D; run.t = S.t; run.went = false; run.done = run.gap = 0; run.n++; warm(40); }
function throwIt(q) { const [, , kind, how, force, , , ans, o = {}] = q, A = o.his ? run.D : run.A; HUNT.force = o.his ? null : force; HUNT.how = o.how || null; ST.A = A; ST.force = how === 'kill' ? 'hit' : how; ST.react = ans || null; const g = S.game; A.ready = 0; g.phase = 'input'; g.active = A.idx; g.aiAt = null; run.D.foot = footMaxOf(run.D); run.A.foot = footMaxOf(run.A); command(A.idx, kind); }
// what she does with a man she has hold of, one thing after another ('!' after it: it fails; '<' before it: it is his)
function andThen(q) { const L = (q[8] || {}).then || [], k = L[run.step || 0]; if (!k) return false; run.step++; ST.ok = !k.endsWith('!'); throwIt([q[0], q[1], k.replace(/[<!]/g, ''), 'hit', q[4], q[5], q[6], null, { ...q[8], his: k[0] === '<' }]); return true; }
// ---------- a fight ----------
const FIGHTS = { two: ['Beside her', 'Ilyas and Steeliea on the street, against Qadir and Iyla. She picks her own blows'], her: ['Against her', 'Ilyas and Steeliea in the Lantern: his arc-blade, her knife'] };
function fight() { ST.on = false; HUNT.force = HUNT.how = null; const two = VW.fight === 'two', her2 = { seed: 7391, weapon: 'dagger', skill: 5 }; if (S.story) storyQuit(); document.body.classList.remove('story'); S.camCut = null; Object.assign(S.cfg.hero, { weapon: 'elven', skill: 5 }); S.cfg.n = two ? 2 : 1; S.cfg.crew = false; S.cfg.ally.on = two; if (two) { Object.assign(S.cfg.ally, her2); Object.assign(S.cfg.foes[0], { seed: 5113, weapon: 'axe', skill: 3 }); Object.assign(S.cfg.foes[1], { seed: 7741, weapon: 'spear', skill: 3 }); } else Object.assign(S.cfg.foes[0], her2, { temper: 'plain' }); S.backroom = S.deep = false; S.introOn = true; S.auto = S.storyAuto = false; S.arenaKey = two ? 'street' : 'restaurant'; S.F = []; rosterBuild(); const F = two ? S.F.find(f => f.ally) : S.F[1]; F.name = HER; F.color = '#c3ccd8'; restart(); updateStatus(); }
// ---------- the page ----------
const el = (t, p, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; }, css = document.createElement('style'); css.textContent = `
.hub{appearance:none;-webkit-appearance:none;border:1px solid rgba(201,176,128,.55);background:rgba(12,10,12,.86);color:#eadfc6;border-radius:9px;min-height:44px;padding:0 13px;font:600 15px/1.15 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;white-space:nowrap}
.hub[aria-pressed=true]{background:#d8b566;color:#17130c;border-color:#d8b566}.hub:focus-visible{outline:2px solid #fff;outline-offset:2px}
#hut{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 10px);z-index:2147483000;display:flex;gap:6px}
#huw{position:fixed;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 68px);z-index:2147482900;text-align:center;pointer-events:none;color:#efe3c8;text-shadow:0 1px 3px #000,0 0 14px rgba(0,0,0,.8);padding:0 16px;font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif}
#huw b{display:block;font-weight:500;font-size:23px;line-height:1.15}#huw span{display:block;margin-top:4px;font-size:15px;line-height:1.3;color:#cdbf9f;font-style:italic}
#hub{position:fixed;left:0;right:0;bottom:0;z-index:2147482900;padding:26px 10px calc(env(safe-area-inset-bottom,0px) + 12px);background:linear-gradient(rgba(8,7,10,0),rgba(8,7,10,.88) 34%)}
#hub>div{display:flex;gap:7px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:3px 2px}#hub>div::-webkit-scrollbar{display:none}#hub .hub{flex:none}#hux{justify-content:center}
#huc{position:fixed;inset:0;z-index:2147482500;background:rgba(10,8,13,.94);display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;padding:0 18px}#huc>button{appearance:none;-webkit-appearance:none;width:min(100%,350px);text-align:left;border:1px solid rgba(201,176,128,.55);background:rgba(20,16,20,.9);color:#eadfc6;border-radius:11px;padding:13px 15px;cursor:pointer;font:600 17px/1.25 system-ui,-apple-system,"Segoe UI",sans-serif}#huc>button span{display:block;font-weight:400;font-size:14.5px;color:#b9a988;margin-top:3px}
#hul{position:fixed;z-index:2147482400;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 98px)}[hidden]{display:none!important}
body.humoves #hudTop,body.humoves #flowBtn,body.humoves #storySkip,body.humoves #stQuit,body.humoves #bill,body.humoves #commands,body.humoves #opening,body.humoves #over,body.humoves #banner,body.humoves #menuBtn{visibility:hidden!important}
@media (max-height:480px){#huw{top:12px;left:14px;right:auto;text-align:left;max-width:46%}#hut{left:auto;right:12px;transform:none}#hub{padding-top:14px}}`; document.head.appendChild(css);
const B = {}, tabs = el('div', { id: 'hut' }), words = el('div', { id: 'huw' }, el('b', {}), el('span', {})), row = el('div', {}), row2 = el('div', { id: 'hux' }), bar = el('div', { id: 'hub' }, row, row2), pick = el('div', { id: 'huc', hidden: true }), back = el('div', { id: 'hul', hidden: true });
const btn = (at, k, t, fn) => { const b = B[k] = el('button', { type: 'button', textContent: t, className: 'hub' }); b.addEventListener('click', fn); at.appendChild(b); return b; };
btn(tabs, 'moves', 'Her moves', () => go('moves')); btn(tabs, 'fight', 'A fight', () => go('fight'));
M.forEach((q, i) => btn(row, 'm' + i, q[0], () => { VW.all = false; show(i); })); btn(row2, 'again', 'Again', () => { show(VW.at); }); btn(row2, 'all', 'One after another', () => { VW.all = !VW.all; marks(); }); btn(row2, 'slow', 'Slow', () => { VW.slow = !VW.slow; marks(); });
for (const [k, [n, s]] of Object.entries(FIGHTS)) { const b = el('button', { type: 'button' }, n, el('span', { textContent: s })); b.addEventListener('click', () => { VW.fight = k; pick.hidden = tabs.hidden = true; back.hidden = false; fight(); }); pick.appendChild(b); } btn(back, 'back', '\u2039 Leave', () => go('fight'));
function marks() { M.forEach((q, i) => B['m' + i].setAttribute('aria-pressed', String(i === VW.at))); B.all.setAttribute('aria-pressed', String(VW.all)); B.slow.setAttribute('aria-pressed', String(VW.slow)); const b = B['m' + VW.at]; if (b.offsetParent) row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); words.children[0].textContent = M[VW.at][0]; words.children[1].textContent = M[VW.at][1]; }
function show(i) { VW.at = (i + M.length) % M.length; marks(); lay(M[VW.at]); }
function go(t) { VW.tab = t; for (const k of ['moves', 'fight']) B[k].setAttribute('aria-pressed', String(k === t)); document.body.classList.toggle('humoves', t === 'moves'); words.hidden = bar.hidden = t !== 'moves'; pick.hidden = t !== 'fight'; back.hidden = true; tabs.hidden = false; if (t === 'moves') show(VW.at); else { ST.on = false; HUNT.force = null; } }
// each move: a breath, the move, and a breath
V11UI.tick.push(() => { if (VW.tab !== 'moves' || !run.A) return; const q = M[VW.at], since = S.t - run.t, g = S.game; if (!q[2]) { if (since > 3.4 && VW.all) show(VW.at + 1); return; }
  if (!run.went) { if (since > ((q[8] || {}).down ? 1.3 : .55)) { run.went = true; throwIt(q); } return; } if (g.phase !== 'exchange' && !run.done && ((q[8] || {}).then || []).length > (run.step || 0)) { if (!run.gap) { run.gap = S.t; g.phase = 'cut'; g.active = -1; } else if (S.t - run.gap > .55) { run.gap = 0; andThen(q); } return; }
  if (g.phase !== 'exchange' && !run.done) { run.done = S.t; g.phase = 'cut'; g.active = -1; } if (run.done) { g.phase = 'cut'; if (S.t - run.done > .9) { if (VW.all) show(VW.at + 1); else if (S.t - run.done > 1.3) show(VW.at); } } });
// the camera on the two of them all the way, and nothing over their heads
const eye = { x: 0 }; { const hb = drawHeadBars; drawHeadBars = function () { if (VW.tab !== 'moves') hb.apply(this, arguments); }; }   // eslint-disable-line no-global-assign, no-undef
V11UI.tick.push(() => { if (VW.tab !== 'moves' || !run.A) return; S.popups = []; S.callouts = []; const a = run.A.p[0].x, d = run.D.p[0].x, x = (a + d) / 2 + 8, w = Math.max(286, Math.abs(a - d) + 178), first = eye.n !== run.n; eye.n = run.n; S.camCut = { x, w: w * 1.7, wn: w, k: first ? 0 : 5, snap: first || undefined }; });
// (slowed: the whole of it at a third of its speed)
V11UI.tick.push(() => { S.userSlow = VW.tab === 'moves' && VW.slow; });
T3.HUNT = { VW, M, run, show, go, fight };
export function start() { document.body.append(tabs, words, bar, pick, back); go('moves'); }
void frame; void resyncSides; void clampStage;
