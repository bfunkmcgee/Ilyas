// What the model borrows from the game's own drawing: node lift.js <work folder>   (render.py builds the page first)
//   art0.png, art1.png, art2.png   each block's painted fronts (1560 units by the first 250 rows, 6 pixels a unit), its lamps left out:
//                                  the shop windows, the signs, the posters and the cinema's screen are cut from them (blocks.py, `art`)
//   hallowell.png                  the house's name in its own letters (EnvSigns, docs/art/signs.md)
//   near.json                      where our own pavement's things stand, from the same dice as the painted street
// The page is changed only in memory, and each change below has to be found once or the script stops: a street rewritten in
// envx/env_chase.js is noticed here, not in a picture that came out wrong.
const path = require('path'), fs = require('fs'), R = path.join(__dirname, '..', '..', '..') + '/', OUT = path.resolve(process.argv[2]) + '/';
const {chromium} = require(R + 'node_modules/playwright'), H = require(R + 'uiwork/look/places.js'), PX = 6;
let page = fs.readFileSync(R + 'test_page.html', 'utf8');
const swap = (from, to, n = 1) => { const k = page.split(from).length - 1; if (k !== n) throw Error(`expected ${n} of ${k}: ${from}`); page = page.split(from).join(to); };
const at = page.indexOf('let LX=[130,390,910,1170,1430]'); if (at < 0) throw Error('no lamps in the street');
page = page.replace('let LX=[130,390,910,1170,1430]', 'let LX=[]');                                         // the lamps are the model's
for (const row of ['ROW', 'ROW_B', 'ROW_C']) page = page.replace(new RegExp(`\\{row:${row},lx:\\[[\\d,]+\\]`), m => m.replace(/lx:.*/, 'lx:[]'));
swap('const seqAt=k=>SEQ[', 'const seqAt=k=>window.__blk!=null?window.__blk:SEQ[');                         // one block, over and over
swap('clamp(w/(cw<640?560:W),1,2.4)', `clamp(w/640,1,${PX})`, page.split('clamp(w/(cw<640?560:W),1,2.4)').length - 1);   // painted at full size
swap('const PIX_BUDGET=2.6e6;', 'const PIX_BUDGET=9e6;');
(async () => {
  fs.mkdirSync(OUT, {recursive: true}); fs.writeFileSync(OUT + 'lift.html', page);
  const b = await chromium.launch({executablePath: process.env.SK_CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined)});
  const p = await (await b.newContext({viewport: {width: 640 * PX, height: 250 * PX}, deviceScaleFactor: 1})).newPage();
  p.on('pageerror', e => { throw e; }); await p.route(/^https?:/, r => r.abort());
  await p.addInitScript(() => { window.requestAnimationFrame = cb => { window.__raf = cb; return 1; }; });
  await p.goto('file://' + OUT + 'lift.html?street=painted'); await p.waitForTimeout(400); await p.evaluate(H.pageSetup);
  await p.evaluate(H.stageStart, ['chase', false]); await p.evaluate(H.toMoment, ['x0.2', false]);
  const put = (name, d) => fs.writeFileSync(OUT + name, Buffer.from(d.split(',')[1], 'base64'));
  for (const k of [0, 1, 2]) put(`art${k}.png`, await p.evaluate(([k, PX]) => {                              // three views along it, joined
    window.__blk = k; const all = document.createElement('canvas'); all.width = 1560 * PX; all.height = 250 * PX; const a = all.getContext('2d'), none = () => {};
    envItems = drawFx = drawHeadBars = drawLabels = drawWipe = drawEnvShadows = drawShadows = drawStains = drawRestingShards = EnvLook.finish = none; EnvLook.S.chase.set = null;
    for (const s of [0, 460, 920]) {
      for (const n of ['F', 'debris', 'rubble', 'items', 'ghosts', 'trails', 'flashes']) S[n] = [];
      S.table = null; S.shake = 0; S.camKick = null; S.scrollV = 0; S.scroll = s; S.fade = 0; V11UI.world.length = 0; V11UI.screen.length = 0;
      cam.x = 320; cam.viewW = 640; cam.T = 40; window.R0(); a.drawImage(cv, s * PX, 0);
    }
    return all.toDataURL('image/png');
  }, [k, PX]));
  put('hallowell.png', await p.evaluate(PX => {
    const cn = document.createElement('canvas'); cn.width = 200 * PX; cn.height = 40 * PX; const c = cn.getContext('2d'); c.setTransform(PX, 0, 0, PX, 0, 0);
    const ts = EnvSigns.fit('HALLOWELL', 16, 178, {hand: 'hall'}); EnvSigns.cast(c, 'HALLOWELL', 100, 30, ts.size, {hand: 'hall', x: ts.x, line: .05, off: 0, deep: .08});
    return cn.toDataURL('image/png');
  }, PX));
  fs.writeFileSync(OUT + 'near.json', await p.evaluate(() => {                                              // the dice of `strips()`, near row
    const r = EnvLook.rng(19), P = 3510, o = []; let x = 56;
    while (x < P - 70) {
      const u = r();
      if (u < .34) { const n = r() < .4 ? 3 : 2; for (let i = 0; i < n; i++) o.push(['bollard', x + i * 48]); x += n * 48 + 70 + r() * 130; }
      else if (u < .48) { o.push(['box', x]); x += 90 + r() * 140; } else if (u < .7) { o.push(['lamp', x]); x += 120 + r() * 170; }
      else if (u < .85) { o.push(['bench', x + 18]); x += 130 + r() * 120; } else { o.push(['hydrant', x]); x += 80 + r() * 120; }
    }
    return JSON.stringify(o);
  }));
  await b.close(); fs.unlinkSync(OUT + 'lift.html');
})();
