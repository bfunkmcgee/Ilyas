// The test's page: the Kitchen with today's Ilyas and the 3D one side by side, both moved by the one body, going through a stand, a walk
// there and back, a slow turn on the spot, his guard and a cut; and the Kitchen's own fight, played with either. Not part of the game.
import { cl, ease, TAU } from './shape.js';
/* global kitWear, readyAction, rollUpAction, S, STAGES, stageIx, hero, KaelLook, V11, V11UI, V11FX, wait, goTo, camTo, letter, standEasy, stowBlade, easyBody, easyArm, storyGo, pickTechnique, resolveForced, planAttack, prjX, prjY, cam, camTop, cv, camNarrow */
const T3 = window.THREED, VW = { view: 'both', scene: null, who: 'Tamm', fight: 'yard1' }, GAP = 128, Z = 112, X0 = 284, X1 = 366;
let HC = null, twin = null, prox = null, act = null;   // the pose the 3D one was last drawn in, and the man who shows it painted
const spin = { on: false, t0: 0, dur: 1 };
const spinAt = () => { if (!spin.on) return 0; const u = cl((S.t - spin.t0) / spin.dur, 0, 1); return TAU * (u - Math.sin(TAU * u) * .07); };
// his feet under a slow turn: each stays where it is until he has gone past it, then steps round
const pivot = th => { if (!th) return null; const s = 1.15, end = ease(Math.min(th, TAU - th) / .5); return [0, 1].map(i => { const off = i * s / 2 + .1, q = (th + off) / s, n = Math.floor(q), f = cl((q - n - .5) / .5, 0, 1), af = s * (n + ease(f)) - off + s * .28; return { d: (af - th) * end, lift: Math.sin(f * Math.PI) * 4.5 * end }; }); };
const el3 = (name, weapon, seed, more) => ({ name, seed, weapon, skill: 3, temper: 'plain', ...more }), gob = (seed, temper, weapon) => el3('Goblin', weapon, seed, { beast: 'goblin', temper }), man = (ward, seed, weapon, more) => el3('Man', weapon, seed, { human: true, ward, ...more });
const CAST = { Orrin: el3('Orrin', 'sword', 7201), Hesk: el3('Hesk', 'sword', 7233), Odile: el3('Odile', 'dagger', 7261), Sable: el3('Sable', 'sword', 9001), Qadir: el3('Qadir', 'axe', 7301), Iyla: el3('Iyla', 'spear', 7311), Brask: el3('Brask', 'dagger', 7321), Doran: el3('Doran', 'spear', 7331), Kessa: el3('Kessa', 'dagger', 7341), Kade: el3('Kade', 'sword', 7351), Hallowell: el3('Mr. Hallowell', 'fists', 7361), Amri: el3('Amri', 'sword', 7371), Tuiolet: el3('Tuiolet', 'dagger', 7381), 'Steeliea': el3('Steeliea', 'dagger', 7391),
  'A guard': man('lobby', 9061, 'baton', { style: 'order' }), 'Another guard': man('lobby', 9097, 'baton', { style: 'order' }), 'A waiter': man('dining', 122, 'club'), 'A cook': man('kitchen', 159, 'dagger'), 'A street hand': man('street', 122, 'axe'),
  'A field hand': man('field', 4101, 'axe'), 'A lookout': man('field', 4231, 'spear'), 'A biker': man('bikers', 5103, 'club'), 'Another biker': man('bikers', 5227, 'dagger'), 'A policeman': man('police', 6113, 'baton'), 'Another policeman': man('police', 6151, 'baton'),
  'A goblin': gob(8533, 'plain', 'hook'), 'A goblin runt': gob(8101, 'rusher', 'shiv'), 'A goblin brute': gob(8133, 'brute', 'boneclub'), 'A hooded goblin': gob(8561, 'rusher', 'boneclub'),
  Ixet: el3('Ixet', 'glaive', 8501, { beast: 'lizard', temper: 'brute' }) };
// the people of the Pit (Act I): each by his name in the painter's cast, those who vary three times over
const pit = (cast, seed, weapon = 'fists') => ({ name: cast, cast, seed, weapon, skill: 3, temper: 'plain', human: true, hp: 90 }), PIT = { Tamm: pit('Tamm', 7311, 'dagger'), Dob: pit('Dob', 7333), Nim: pit('Nim', 7351), 'The collector': pit('Collector', 7411, 'club'), 'The big collector': pit('Big collector', 7433), 'The old man': pit('Old man', 7477), 'The oil seller': pit('Oil seller', 7501), 'The grocer': pit('Grocer', 7523), 'The linen seller': pit('Linen seller', 7541), 'The grinder': pit('Grinder', 7561) };
for (const [n, c, s] of [['A beggar', 'Beggar', 7451], ['A townsman', 'Townsfolk', 7601], ['A child', 'Child', 7621]]) for (let i = 0; i < 3; i++) PIT[n + ' ' + (i + 1)] = pit(c, s + i * 17);
Object.assign(CAST, PIT);
const WHO = ['Ilyas', ...Object.keys(PIT), ...Object.keys(CAST).filter(k => !PIT[k])];
// the story's fights, played with the 3D figures
const FIGHTS = { roof1: 'Pit 1: Off the roof', kitchen1: 'Pit 1: The table', backroom: 'Pit 2: The back room', lostprop: 'Pit 3: Lost property', yard1: 'Pit 4: The yard', list: 'Pit 5: Tamm\'s list', lane1: 'Pit 5: Outside the Sump', stairsup: 'Pit 5: The Lane stair', shelfstair: 'Pit 5: The Shelf stair', shelf: 'Pit 5: The Shelf', stairsdown: 'Pit 5: The beggars at dusk', toll: 'Pit 6: The toll', tamm: 'Pit 7: Tamm', night: 'Pit 8: The yard at night', sh1: 'Pit 9: Short Hand', sh6: 'Pit 9: The last bout', gondola: 'The platform breaks', lobby: 'The Lobby', sundown: 'The road at sundown', field: 'The Field', chase: 'The Avenue', highway: 'The Tower Road', roadblock: 'The Checkpoint', platform: 'The Platform', line: 'The Line', deep: 'The Deep Station', kitchen: 'The Kitchen', dining: 'The Dining Room', vargo: 'Lamplight Street', office: 'The Office', roof: 'The Roof and the fall', fall: 'The Fall' };
// (the one shown is S.F's first man for Ilyas; for Orrin it is an enemy, and Ilyas waits out of sight)
STAGES.push({ key: 'three', num: '', title: '', sub: '', arena: 'restaurant', room: 'kitchen', table: true, next: null, cardDur: 0, spawn: [[X0, Z], [X0 - GAP, Z, 1], [900, 40, 1], [900, 60, 1]],
  get foes() { const w = VW.who; return [CAST[w] || CAST.Orrin, w === 'Hesk' ? CAST.Orrin : CAST.Hesk, w === 'Odile' ? CAST.Orrin : CAST.Odile]; },
  setup() { VW.lash = 0; VW.up = 0; const K = hero(), O = S.F[1], A = S.F[2], D = S.F[3], il = VW.who === 'Ilyas'; act = il ? K : O; S.fade = 0; if (il) { stowBlade(K, true); K.stance = 'bound'; K.scab = null; dressed(K); } else { K.hidden = true; K.station = 900; K.build(); }
    if (VW.who === 'Amri') for (const F of [O, A]) { F.ally = true; F.team = 0; }
    { const c = CAST[VW.who]; if (!il && c && c.cast) { O.pitCast = c.cast; O.setup(c.seed, c.weapon, 3, X0, Z); } } A.pitCast = act.pitCast; A.human = act.human; A.hench = act.hench; A.ward = act.ward; A.seed = act.seed; A._cspec = null; A.beast = act.beast; A._bspec = null; if (VW.who === 'Amri') { O.name = 'Amri'; O.setup(O.seed, 'sword', 3, X0, Z); }
    standEasy(act); act.facing = 1; act.station = X0; act.lane = act.dep = act.stepDep = Z; act.build(); S.F = il ? [K, A] : [K, O, A]; D.station = X0 + 300;
    twin = A; A.twin = true; A.name = act.name; A.body = act.body; A.scab = null; A.weaponKey = act.weaponKey; A.wdes = act.wdes; act.scab = null; prox = Object.create(act); prox._coat = null; prox._turn = null; this.air = D; HC = null; spin.on = false; },
  *intro(st) { letter(0); shot(0); const D = st.air, K = act;
    const cut = function* (kind, far) { standEasy(K, false); yield* wait(.9); D.station = K.station + (far || 118); D.lane = D.dep = Z; D.facing = -1; D.build(); const F0 = S.F; S.F = [K, D]; const T = pickTechnique(K, D, kind), res = resolveForced(K, D, kind, false, T, 'miss'), p = planAttack(K, D, kind, res, {}); S.F = F0; K.action = p.att; const t = S.t + p.Tend; while (S.t < t) yield; yield* wait(.7); };
    for (;;) {
      say('Standing'); yield* wait(2.0);
      say('Walk'); yield* goTo(K, X1, Z, 78, { direct: true }); yield* wait(.7); yield* goTo(K, X0, Z, 78, { direct: true }); K.facing = 1; yield* wait(1.1);
      say('Full turn'); spin.on = true; spin.t0 = S.t; spin.dur = 4.4; while (S.t < spin.t0 + spin.dur) yield; spin.on = false; yield* wait(.5);
      if (K === hero() && VW.coat === 'Shield') {
        // the coat swept round in front of him, held, turned round with, and let fall (the lobby's guns, sk_story.js)
        const a = K.arm, A = { hand: { sh: [.62 * a, -.18 * a] }, wAng: -1.2, off: { sh: [.5 * a, .36 * a] }, tilt: .3 }, bend = () => ({ ...easyBody(K), crouch: .84, lean: .28 });
        say('The coat held up as a shield'); K.action = { t0: S.t, end: 9, body: [{ t: 0, v: () => easyBody(K) }, { t: .3, v: bend }, { t: 9, v: bend }], arm: [{ t: 0, v: easyArm(K) }, { t: .3, v: A }, { t: 9, v: A }] };
        let t0 = S.t; while (S.t < t0 + 2.6) { VW.up = ease((S.t - t0) / .32); yield; } VW.up = 1; spin.on = true; spin.t0 = S.t; spin.dur = 4.4; while (S.t < spin.t0 + spin.dur) yield; spin.on = false; yield* wait(.4);
        t0 = S.t; while (S.t < t0 + .4) { VW.up = 1 - ease((S.t - t0) / .4); yield; } VW.up = 0; K.action = null; standEasy(K, true); yield* wait(.8);
      } else if (K === hero() && (VW.coat === 'Arm gone' || K.oneArm) || K !== hero() && K.pitCast && !['Tamm', 'Collector', 'Big collector'].includes(K.pitCast)) { yield* wait(.4);
      } else if (K === hero()) {
        // the blade's own round: off his belt rolled up, unrolled, locked, two cuts; let loose, two lashes; hauled in, rolled up, back on his belt
        say('The blade unrolls and locks'); standEasy(K, false); K.stow = false; { const ev = [], end = S.t + readyAction(K, S.t, ev); while (S.t < end) { for (const e of ev) if (!e.done && S.t >= e.t) { e.done = true; e.fn(); } yield; } stowBlade(K, false); } yield* wait(.5);
        say('A sword'); yield* cut('slash'); yield* cut('overhead');
        say('A whip'); K.stance = 'unbound'; VW.lash = 1; shot(2); yield* wait(1.0); yield* cut('slash', 168); yield* cut('overhead', 168); K.stance = 'bound'; VW.lash = 0; shot(2); yield* wait(.6);
        say('Rolled up again'); yield* act2(K, rollUpAction(K, S.t)); stowBlade(K, true); standEasy(K, true); yield* wait(1.2);
      } else if (VW.who === 'Hallowell') { yield* wait(.4);
      } else { say('Guard, then a cut'); yield* cut('slash'); say('A second cut'); yield* cut('overhead'); }
      say('Walk'); yield* goTo(K, X0, Z, 78, { direct: true }); K.facing = 1; standEasy(K, true); yield* wait(1);
    } } });
const act2 = function* (K, A) { K.action = A && A.end ? A : K.action; const t = K.action ? K.action.t0 + K.action.end : S.t; while (S.t < t) yield; };
// the coat and the arm, a state at a time: what the game's own marks on him would be
// what he wears in the Pit, an outfit at a time
const OUTFITS = { 'Pit: bandaged': null, 'Pit: oilcloth': {}, 'Pit: canvas, cap': { coat: 'canvas', head: 'cap', feet: 'dockboots', hands: 'glove' }, 'Pit: undershirt': { body: 'under', coat: 'nocoat', belt: 'rope', feet: 'sandals' }, 'Pit: jersey': { body: 'jersey', coat: 'scarf', hands: 'wrap' }, 'Pit: jerkin': { coat: 'nocoat', armour: 'jerkin', belt: 'rope' }, 'Pit: tyre plates': { body: 'jersey', coat: 'nocoat', armour: 'tyres', legs: 'shins', head: 'helmet', hands: 'gauntlet', feet: 'dockboots' }, 'Pit: stab vest': { armour: 'stabvest', head: 'helmet' } };
const COATS = [...Object.keys(OUTFITS), 'Whole', 'Torn', 'Shot up', 'Shield', 'Off', 'Shoulder going', 'Arm gone'], RIPS = [['torso', 0, 1, .72, -5.2, 0, 0, 1.2], ['torso', 0, 1, .46, -3.4, 0, 0, .5], ['armN', 1, 3, .55, .4, 0, 0, 1.0], ['armN', 3, 4, .45, -.6, 0, 0, .3], ['skirt', 0, 0, 0, 0, .42, .30, 1.1], ['skirt', 0, 0, 0, 0, .66, .58, .7], ['legN', 0, 1, .7, .2, 0, 0, 1.2]].map(([g, a, b, u, off, t, v, ang], i) => ({ g, a, b, u, off, t, v, ang, L: 1, stab: i === 1, r: 2.4, len: 10 + i % 3 * 2, wid: 2.6, seed: 71 + i * 13 }));
const dressed = K => { const pw = OUTFITS[VW.coat]; K.oneArm = pw !== undefined; if (K.wkey3 !== VW.coat) { K.wkey3 = VW.coat; K.wear = pw === undefined ? null : pw ? kitWear(pw) : { top: 'bare', bandage: true, feet: 'bare' }; } if (pw !== undefined) { K.coatOff = K.armOff = false; K.coatShred = K.coatShield = K.armTear = 0; K.rips = []; K.hemTears = []; K.charge = null; K.drain = 1; K.stow = false; if (K.weaponKey !== 'fists') K.setWeapon('fists'); return; } if (K.weaponKey === 'fists') K.setWeapon('elven'); const c = VW.coat || 'Whole', off = c === 'Off' || c === 'Shoulder going' || c === 'Arm gone'; K.rips = c === 'Torn' ? RIPS.slice() : []; K.hemTears = c === 'Torn' ? [{ t: .45, d: 9, w: 3.6 }, { t: .72, d: 7, w: 3 }] : []; K.coatOff = off; K.coatShred = c === 'Shot up' ? .75 : c === 'Shield' ? .3 : 0; K.coatShield = c === 'Shield' ? VW.up || 0 : 0; K.armTear = c === 'Shoulder going' ? .7 : 0; K.armOff = c === 'Arm gone'; K.charge = off ? 'belt' : null; K.drain = c === 'Arm gone' ? 1 : 0; };
let word = ''; const say = w => { word = w; };
const shot = k => { const b = VW.view === 'both', l = VW.lash ? 1 : 0, x = (X0 + X1) / 2 - (b ? GAP / 2 : 0) + l * (b ? 40 : 62); S.camCut = { x, w: b ? 640 : 520, wn: b ? 336 + 130 * l : 236 + 150 * l, k: k ?? 3, snap: k === 0 || undefined }; };

// ---------- the drawing ----------
{ const lo = lookOn; lookOn = function (f) { return !!(f && f.twin && VW.who === 'Ilyas') || lo.apply(this, arguments); }; }   // eslint-disable-line no-global-assign, no-undef
// (nothing in the room is broken by the show: the lamps over him swing and stay lit)
if (typeof lampHit === 'function') { const lh = lampHit; lampHit = function (L, vn, f) { if (VW.scene === 'show') return; return lh.apply(this, arguments); }; }   // eslint-disable-line no-global-assign, no-undef
// what is drawn of the two of them: true when it has been done here. paint: the game's own painter for this man
const both = (c, F, o, paint) => {
  if (VW.scene !== 'show') return false;
  if (F.twin) { if (!HC || VW.view === '3d') return true; const dx = -GAP; prox.p = HC.p.map(q => ({ x: q.x + dx, y: q.y, px: q.px + dx, py: q.py })); prox.facing = HC.fa; prox.dep = F.dep; if (act.scarf) prox.scarf = act.scarf.map(q => Object.assign({}, q, { x: q.x + dx, px: (q.px ?? q.x) + dx })); const ph = HC.o.phys, off = q => ({ x: q.x + dx, y: q.y, px: (q.px ?? q.x) + dx, py: q.py ?? q.y }); paint(prox, Object.assign({}, HC.o, { now: o.now }, HC.o.arcSt && HC.o.arcSt.pts ? { arcSt: Object.assign({}, HC.o.arcSt, { pts: HC.o.arcSt.pts.map(q => ({ x: q.x + dx, y: q.y })) }) } : {}, ph ? { phys: Object.assign({}, ph, { p: ph.p.map(off), cx: ph.cx + dx }) } : {})); return true; }
  if (F !== act) return false;
  const th = spinAt(); if (th) { o.yaw = (o.yaw || 0) - th; o.headYaw = o.yaw; o.spin = null; o.pivot = pivot(th); }
  HC = { p: F.p.map(q => ({ x: q.x, y: q.y, px: q.px ?? q.x, py: q.py ?? q.y })), fa: F.facing, o: Object.assign({}, o) };
  T3.on = VW.view !== 'today'; return false; };
T3.pre = (c, F, o) => both(c, F, o, (P, q) => T3.painted(c, P, q));
T3.preBeast = (c, F, o) => both(c, F, o, (P, q) => T3.beastPainted(c, P, q));
T3.preCast = (c, F, sp, o) => both(c, F, o, (P, q) => T3.castPainted(c, P, sp, q));
V11.step.push(() => { if (!twin || !S.F.includes(twin)) return; const K = act; if (K === hero()) dressed(K); twin.facing = K.facing; twin.dep = twin.lane = twin.stepDep = K.dep; twin.station = K.station - GAP; twin.action = null; K.p.forEach((q, i) => { const t = twin.p[i]; t.x = q.x - GAP; t.px = q.px - GAP; t.y = q.y; t.py = q.py; }); });

// ---------- the page's buttons ----------
if (typeof saveWrite === 'function') saveWrite = function () { return false; };   // eslint-disable-line no-global-assign, no-undef
const css = document.createElement('style'); css.textContent = `
#t3{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 62px);z-index:2147483000;display:flex;gap:6px;font:600 13px/1.1 system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;user-select:none;touch-action:manipulation}
#t3 button{appearance:none;-webkit-appearance:none;border:1px solid rgba(201,176,128,.55);background:rgba(12,10,12,.84);color:#eadfc6;border-radius:9px;min-width:56px;min-height:44px;padding:0 9px;font:inherit;white-space:nowrap;cursor:pointer}
#t3 button[aria-pressed=true]{background:#d8b566;color:#17130c;border-color:#d8b566}#t3 button:focus-visible{outline:2px solid #fff;outline-offset:2px}#t3 hr{width:0;margin:6px 3px;border:0;border-left:1px solid rgba(201,176,128,.4)}#t3 [hidden]{display:none}#t3 select{appearance:none;-webkit-appearance:none;border:1px solid rgba(201,176,128,.55);background:rgba(12,10,12,.84) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23d8b566' stroke-width='1.6'/%3E%3C/svg%3E") no-repeat right 10px center;color:#eadfc6;border-radius:9px;min-height:44px;padding:0 28px 0 10px;font:inherit;font-size:16px;max-width:160px}#t3 select:focus-visible{outline:2px solid #fff;outline-offset:2px}#t3 i{display:none}body.t3show #t3 button:last-child{order:0}
#t3{flex-wrap:nowrap}@media (max-width:560px){body.t3show #t3{flex-wrap:wrap;justify-content:center;width:min(100vw,372px)}body.t3show #t3 button:nth-of-type(4){order:3}}
.t3n{position:fixed;z-index:2147482999;transform:translate(-50%,0);font:600 14px/1 system-ui,-apple-system,"Segoe UI",sans-serif;color:#f3ead6;background:rgba(8,7,10,.72);border-radius:7px;padding:6px 10px;pointer-events:none;white-space:nowrap}
#t3w{left:50%;top:max(14%,calc(env(safe-area-inset-top,0px) + 172px));color:#e9c46e}
body:not(.t3show) #t3{top:calc(env(safe-area-inset-top,0px) + 134px)}
@media (max-height:480px){#t3{top:8px}body:not(.t3show) #t3{top:auto;bottom:34%;left:auto;right:8px;transform:none;flex-direction:column}body:not(.t3show) #t3 hr{display:none}#t3 button{min-height:36px}#t3w{top:auto;bottom:10px}body.t3show #t3{left:auto;right:8px;transform:none;flex-direction:column}body.t3show #t3 hr{display:none}}
body.t3show #storySkip,body.t3show .storySkip{display:none!important}`; document.head.appendChild(css);
const el = (t, p) => Object.assign(document.createElement(t), p), bar = el('div', { id: 't3' }), B = {}, tag = { today: el('div', { className: 't3n', textContent: 'Today' }), d3: el('div', { className: 't3n', textContent: '3D' }), word: el('div', { className: 't3n', id: 't3w' }) };
const pick = (k, t, L, fn) => { const b = B[k] = el('select', {}); b.setAttribute('aria-label', t); for (const [v, n] of L) b.appendChild(el('option', { value: v, textContent: n })); b.addEventListener('change', () => { b.blur(); fn(b.value); }); bar.appendChild(b); };
const btn = (k, t, fn) => { const b = B[k] = el('button', { type: 'button', textContent: t }); b.addEventListener('click', fn); bar.appendChild(b); };
btn('today', 'Today', () => view('today')); btn('both', 'Both', () => view('both')); btn('3d', '3D', () => view('3d')); bar.appendChild(el('hr')); pick('who', 'Who to show', WHO.map(w => [w, w]), w => { VW.who = w; go('show'); }); pick('where', 'Which fight', Object.entries(FIGHTS), w => { VW.fight = w; go('fight'); }); VW.coat = 'Pit: oilcloth'; { const row = bar; row.appendChild(el('i', {})); } btn('coat', 'Coat', () => { VW.coat = COATS[(COATS.indexOf(VW.coat || 'Whole') + 1) % COATS.length]; go('show'); }); btn('fight', 'Play', () => go(VW.scene === 'fight' ? 'show' : 'fight'));
function view(v) { VW.view = v; if (VW.scene === 'fight') T3.on = v !== 'today'; else shot(2.4); paint(); }
function paint() { const F = VW.scene === 'fight'; B.both.hidden = B.who.hidden = F; B.coat.hidden = F || VW.who !== 'Ilyas'; B.coat.textContent = 'Coat: ' + (VW.coat || 'Whole').toLowerCase() + ' \u203a'; B.who.value = VW.who; B.where.value = VW.fight; B.where.hidden = !F; for (const k of ['today', 'both', '3d']) B[k].setAttribute('aria-pressed', String(F ? (k === '3d' ? T3.on : k === 'today' && !T3.on) : VW.view === k)); B.fight.textContent = F ? 'People' : 'Play'; document.body.classList.toggle('t3show', !F); }
function go(s) { VW.scene = s; if (s === 'fight') { twin = null; { const k = VW.coat; VW.coat = 'Whole'; dressed(hero()); VW.coat = k; } T3.on = VW.view !== 'today'; storyGo(VW.fight); } else { S.auto = false; storyGo('three'); } paint(); }
T3.go = go; T3.view = view; T3.VW = VW;
V11UI.tick.push(() => { const on = VW.scene === 'show' && S.story && S.story.key === 'three', r = on && cv.getBoundingClientRect(); for (const k in tag) tag[k].hidden = !on || (k === 'today' ? VW.view === '3d' : k === 'd3' ? VW.view === 'today' : !word); if (!on) return; S.callouts = []; S.popups = []; tag.word.textContent = word;
  const K = act, s = r.width / cam.viewW, L = cam.x - cam.viewW / 2, T = camTop(), put = (e, x) => { e.style.left = (r.left + (prjX(x, K.dep) - L) * s) + 'px'; e.style.top = (r.top + (prjY(K.gr(x), K.dep) - T) * s + 14) + 'px'; }; put(tag.today, K.p[0].x - (VW.view === 'both' ? GAP : 0)); put(tag.d3, K.p[0].x); });
V11.step.push(() => { if (VW.scene === 'fight' && S.story && (S.story.key === 'kitchen' || S.story.key === 'dining' || S.story.key === 'vargo')) { const K = hero(); if (K) K.coatOff = false; } });
// the platform's fight is short here: Kade comes to it nearly beaten, so the rope parts at the first chance
let soon = null; V11.step.push(() => { const v = S.story; if (VW.scene === 'fight' && v && v.key === 'gondola' && v.step === 'fight' && soon !== v) { soon = v; v.gTurns = 3; const K = S.F[1]; if (K) K.hp = Math.min(K.hp, Math.ceil(K.maxHp * .3)); } });
export function start() { for (const k in tag) document.body.appendChild(tag[k]); document.body.appendChild(bar); if (WHO.includes(window.T3WHO)) { VW.who = window.T3WHO; VW.view = '3d'; if (VW.who === 'Ilyas') { VW.coat = 'Whole'; VW.fight = 'dining'; } } go('show'); }   // (T3WHO: the page opens on that one, build_three.py)
