# pack.py: the renders developed, cut out and written as envx/art_service.js. python3 pack.py pictures_dir
import sys, os, io, json, base64, numpy as np, cv2
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H, os.path.join(H, '..', 'ballroom')]; D = sys.argv[1]; ROOT = os.path.abspath(os.path.join(H, '..', '..', '..')); GB = 470
from pack_tone import rd as rd0; from dev import tone
import ast; src = open(os.path.join(H, 'shots.py')).read(); BOX = ast.literal_eval(src.split('BOX = ', 1)[1].split('\n', 1)[0]); COVER = [(168, 16, 96), (372, 84, 170), (452, 14, 84), (560, 78, 168)]
for i, (x, a, c) in enumerate(COVER): BOX['slab%d' % i] = (x - 20 + .2 * a, x + 21 + .2 * c, .75 * a - 4, 84 + .75 * c + 4, 3.)
# (what was not rendered again stays as it is; `hall` is wanted for `cover` and `open`)
f = os.path.join(ROOT, 'envx', 'art_service.js'); P = json.loads(open(f).read().split('EnvLook.ART.service=', 1)[1].split(';\n', 1)[0]) if os.path.exists(f) else {'src': {}, 'at': {}}; size = {}; rd = lambda n: rd0(os.path.join(D, n + '.exr')); there = lambda n: os.path.exists(os.path.join(D, n + '.exr')); u8 = lambda x: (np.clip(x, 0, 1) * 255 + .5).astype('u1')
def sharp(x, k=.35): return np.clip(x + (x - cv2.GaussianBlur(x, (0, 0), 1.1)) * k, 0, 1)
def add(n, im, q):
    b = io.BytesIO(); Image.fromarray(u8(im)).save(b, 'WEBP', quality=q, method=6, alpha_quality=90); P['src'][n] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode(); size[n] = len(b.getvalue()) // 1024; x0, x1, y0, y1, _ = BOX[n]; P['at'][n] = [round(x0, 2), round(GB - y1, 2), round(x1 - x0, 2), round(y1 - y0, 2)]
def dark(im, n):   # over the ceiling it goes into the dark
    x0, x1, y0, y1, _ = BOX[n]; h = im.shape[0]; y = y1 - (np.arange(h) + .5) / h * (y1 - y0); k = np.clip((632 - y) / 190, 0, 1)[:, None, None] ** 1.3; return im * k + np.array([.030, .031, .036]) * (1 - k)
base = rd('hall')
add('hall', dark(sharp(tone(rd('hall'))), 'hall'), 84)
def office():   # laid over the hallway's: it stops along the wall between the two, at the foot of it, up the end of it and back over its top
    im = dark(sharp(tone(rd('office'))), 'office'); h, w = im.shape[:2]; x0, x1, y0, y1, _ = BOX['office']; yy, xx = np.mgrid[:h, :w]; X = x0 + (xx + .5) / w * (x1 - x0); Y = y1 - (yy + .5) / h * (y1 - y0); e = np.interp(Y[:, 0], [y0, 90.7, 90.8, 343, 406, y1], [-8 + .2667 * y0, 16.2, 10, 10, 27, 27])[:, None]; soft = np.interp(Y[:, 0], [88, 92], [1.6, 5])[:, None]; m = np.clip((e - X) / soft + .5, 0, 1); add('office', np.concatenate([im, m[..., None]], -1), 84)
if there('office'): office()
def close(n, q, soft=5):   # a finer picture of one part of it, for when the page is close: its edges let into the one behind
    im = sharp(tone(rd(n))); h, w = im.shape[:2]; p = BOX[n][4]; yy, xx = np.mgrid[:h, :w]; e = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)) / (w / (BOX[n][1] - BOX[n][0])); add(n, np.concatenate([im, np.clip(e / soft, 0, 1)[..., None]], -1), q)
if there('case'): close('case', 82)
def change(n, q, least=.014, gain=9., edge=12):   # only what is different from the hallway as it was: as clear as it changes nothing
    x = rd(n); h, w = x.shape[:2]; x0, x1, y0, y1, _ = BOX[n]; X0, X1, Y0, Y1, _ = BOX['hall']; X = x0 + (np.arange(w) + .5) / w * (x1 - x0); Y = y1 - (np.arange(h) + .5) / h * (y1 - y0); px = ((X - X0) / (X1 - X0) * base.shape[1] - .5).astype('f4'); py = ((Y1 - Y) / (Y1 - Y0) * base.shape[0] - .5).astype('f4')
    b = cv2.remap(base, *np.meshgrid(px, py), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); a, c = tone(x), tone(b); d = np.abs(cv2.GaussianBlur(a, (0, 0), 2.) - cv2.GaussianBlur(c, (0, 0), 2.)).max(-1); m = np.clip((cv2.GaussianBlur(cv2.dilate(d, np.ones((9, 9))), (0, 0), 5) - least) * gain, 0, 1); yy, xx = np.mgrid[:h, :w]; e = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)); m *= np.clip(e / edge, 0, 1); add(n, np.concatenate([sharp(a), m[..., None]], -1), q)
if there('cover'): change('cover', 84)
if there('open'): change('open', 82)
for n in ('slab0', 'slab1', 'slab2', 'slab3', 'desk', 'charge'):
    if not there(n): continue
    x = rd(n); a = np.clip(x[..., 3:], 0, 1); c = sharp(tone(x[..., :3] / np.maximum(a, 1e-3))); p = c * a; w = a.copy()
    for s in (1.5, 4, 12): p2, w2 = cv2.GaussianBlur(p, (0, 0), s), cv2.GaussianBlur(w, (0, 0), s)[..., None]; k = w < .02; p = np.where(k, p2, p); w = np.where(k, w2, w)
    add(n, np.concatenate([np.clip(p / np.maximum(w, 1e-4), 0, 1), a], -1), 86)
open(f, 'w').write("// ===== ART SERVICE =====\n// The service hallway's pictures (env_service.js), and the security office's. Made by the scripts in docs/art/hallway, not by hand.\nEnvLook.ART=EnvLook.ART||{};\nEnvLook.ART.service=%s;\n// ===== ART SERVICE END =====\n" % json.dumps(P, separators=(',', ':'))); print(f, os.path.getsize(f) // 1024, 'KB', size)
