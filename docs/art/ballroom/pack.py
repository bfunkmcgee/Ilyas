# pack.py: the renders developed, cut out and written as envx/art_ballroom.js (what the page draws) and envx/art_ballset.js (what only the films need: our side of the room, the stone, the
# light on the floor, the room's faces and the four gods in the round). python3 pack.py pictures_dir room.json gods.json
import sys, os, io, json, base64, numpy as np, cv2
from PIL import Image
D, ROOM, GODS = sys.argv[1:4]; ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); GB = 470
from pack_tone import tone, EX
import pack_tone
rd = lambda n: pack_tone.rd(os.path.join(D, n + '.exr'))
def webp(im, q): b = io.BytesIO(); Image.fromarray(im).save(b, 'WEBP', quality=q, method=6, alpha_quality=90); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode(), len(b.getvalue())
u8 = lambda x: (np.clip(x, 0, 1) * 255 + .5).astype('u1')
def sharp(x, k=.35): return np.clip(x + (x - cv2.GaussianBlur(x, (0, 0), 1.1)) * k, 0, 1)
def cut(x, **k):   # what was rendered over nothing: its colour is over its own cover
    a = np.clip(x[..., 3:], 0, 1); c = x[..., :3] / np.maximum(a, 1e-3); return np.concatenate([sharp(tone(c, **k)), a], -1)
def bleed(im):     # the colour goes on under the clear part, so that no edge comes out dark
    a = im[..., 3:]; c = im[..., :3] * a; w = a.copy()
    for s in (1.5, 4, 12): c2, w2 = cv2.GaussianBlur(c, (0, 0), s), cv2.GaussianBlur(w, (0, 0), s)[..., None]; m = (w < .02); c = np.where(m, c2, c); w = np.where(m, w2, w)
    return np.concatenate([np.clip(c / np.maximum(w, 1e-4), 0, 1), a], -1)
T = [-1260, -405, 450, 1305, 2160]; P, S = {'src': {}, 'at': {}}, {'src': {}, 'at': {}}; size = {}
def add(to, n, im, box, q): 
    if im is None: return
    to['src'][n], size[n] = webp(u8(im), q)
    if box: x0, x1, y0, y1 = box; to['at'][n] = [round(x0, 2), round(GB - y1, 2), round(x1 - x0, 2), round(y1 - y0, 2)]
R = {n: rd(n) for n in ['low%d' % i for i in range(4)]}
for i in range(4):
    x = R['low%d' % i]; add(P, 'low%d' % i, None if x is None else sharp(tone(x)), (T[i], T[i + 1], -150, 600), 84); x = rd('hi%d' % i); add(P, 'hi%d' % i, None if x is None else sharp(tone(x)), (T[i], T[i + 1], 600, 1250), 80)
    x = rd('rail%d' % i); add(P, 'rail%d' % i, None if x is None else bleed(cut(x)), (T[i], T[i + 1], 60, 960), 82)
def low(x0, x1, y0, y1, h, w):   # a piece of the floor as it lies in the pictures already
    out = np.zeros((h, w, 4), 'f4'); X = x0 + (np.arange(w) + .5) / w * (x1 - x0); Y = y1 - (np.arange(h) + .5) / h * (y1 - y0)
    for i in range(4):
        im = R['low%d' % i]
        if im is None: continue
        m = (X >= T[i]) & (X < T[i + 1])
        if m.any(): px = ((X[m] - T[i]) / (T[i + 1] - T[i]) * im.shape[1] - .5).astype('f4'); py = ((600 - Y) / 750 * im.shape[0] - .5).astype('f4'); out[:, m] = cv2.remap(im, *np.meshgrid(px, py), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return out
def change(n, box, q=80, edge=14, gain=9., least=.012):   # only what this one does to the floor: as clear as it changes nothing
    x = rd(n)
    if x is None: return
    b = low(*box, *x.shape[:2]); a, c = tone(x), tone(b); d = np.abs(cv2.GaussianBlur(a, (0, 0), 2.) - cv2.GaussianBlur(c, (0, 0), 2.)).max(-1); m = np.clip((cv2.GaussianBlur(cv2.dilate(d, np.ones((9, 9))), (0, 0), 5) - least) * gain, 0, 1); h, w = m.shape; yy, xx = np.mgrid[:h, :w]; e = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)); m *= np.clip(e / edge, 0, 1); add(P, n, np.concatenate([sharp(a), m[..., None]], -1), box, q)
for i, x in enumerate((-50, 170, 730, 950)):   # (the gods a third darker than they came out: the game's glow makes pale clay pink)
    for t in ('god', 'gone'): im = rd('%s%d' % (t, i)); add(P, '%s%d' % (t, i), None if im is None else bleed(cut(im * np.array([.66, .66, .66, 1.], 'f4'))), (x - 96, x + 170, 90, 440), 86); change('%ssh%d' % (t, i), (x - 96, x + 170, -150, 290), 76, least=.030)
for i, x in enumerate((200, 700)): change('crack%d' % i, (x - 104, x + 136, -30, 160), 84, gain=16.)
for n, b in (('pit', (800, 1400, 205, 415)), ('srail', (800, 1400, 205, 330)), ('hatch', (1058, 1320, 249, 318)), ('chand', (380, 580, 622, 872)), ('lift', (1040, 1340, 247, 447)), ('liftk', (1040, 1340, 247, 447)), ('litter', (374, 854, -90, -30))): x = rd(n); add(P, n, None if x is None else bleed(cut(x)), b, 86)
for n, q, k in (('back', 82, 1.), ('near', 78, .85), ('end', 80, .9), ('ceil', 78, 1.), ('inL', 86, 1.), ('inR', 86, 1.)):
    x = rd(n)
    if x is not None: x = x[:, ::-1] if n in ('near', 'end') else x[::-1] if n == 'ceil' else x; im = sharp(tone(x)); im = im if k == 1 else np.clip(cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_AREA), 0, 1); im = im if n != 'end' else im; add(S, n, im, None, q)
# the passages: the films', and what the page sees of them through its open door
for n in ('wayL', 'wayR'):
    x = rd(n)
    if x is not None: add(S, n, sharp(tone(x * (1.7 if n == 'wayL' else 1.))), None, 80)
for n, x0, w, h in (('pwayL', -1175, 70, 154), ('pwayR', 1996, 88, 170)):
    x = rd(n)
    if x is not None: add(P, n, sharp(tone(x * (1.7 if n == 'pwayL' else 1.))), (x0 + 42, x0 + w + 42, 157.5, 157.5 + h), 82)
x = rd('stone')
if x is not None: im = cv2.resize(np.sqrt(np.clip(x[..., :3], 0, 1)), (1024, 1024), interpolation=cv2.INTER_AREA); add(S, 'stone', im, None, 82)
x = rd('floorlight')
if x is not None: e = cv2.GaussianBlur(x[..., :3], (0, 0), 3) * EX / .5; e = cv2.resize(e, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); print('floor light', np.percentile(e, [5, 50, 95]).round(2)); add(S, 'flight', np.sqrt(np.clip(e / 4, 0, 1)), None, 90)
if os.path.exists(ROOM): S['geo'] = json.load(open(ROOM))
if os.path.exists(GODS): S['gods'] = json.load(open(GODS))
for n, to, what in (('ballroom', P, "The ballroom's pictures (env_ballroom.js; the films take the same ones, spike/three/hall.js)"), ('ballset', S, "The ballroom's other half, its stone, its faces and its gods, for the films (spike/three/hall.js)")):
    f = os.path.join(ROOT, 'envx', 'art_%s.js' % n); open(f, 'w').write('// ===== ART %s =====\n// %s. Made by the scripts in docs/art/ballroom, not by hand.\nEnvLook.ART=EnvLook.ART||{};\nEnvLook.ART.%s=%s;\n// ===== ART %s END =====\n' % (n.upper(), what, n, json.dumps(to, separators=(',', ':')), n.upper())); print(f, os.path.getsize(f) // 1024, 'KB')
print({k: v // 1024 for k, v in size.items()})
