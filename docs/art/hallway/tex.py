# tex.py: his own metal and his own gold glass, lifted out of the pictures (docs/art/hallway-2.jpg). python3 tex.py out_dir
import sys, os, numpy as np, cv2
H = os.path.dirname(os.path.abspath(__file__)); O = sys.argv[1]; os.makedirs(O, exist_ok=True)
p2 = cv2.imread(os.path.join(H, '..', 'hallway-2.jpg')).astype('f4') / 255
def flat(im, s): return im / np.maximum(cv2.GaussianBlur(im, (0, 0), s, borderType=cv2.BORDER_REFLECT), .02)   # the light taken out: what is left is grain and wear, round 1
def tile(a): a = np.concatenate([a, a[:, ::-1]], 1); return np.concatenate([a, a[::-1]], 0)
def out(n, a, k=1.):
    a = a.mean(-1, keepdims=True) * .6 + a * .4; a = np.clip(1 + (a - 1) * k, .4, 1.7); a = a / a.mean((0, 1)); cv2.imwrite(os.path.join(O, n + '.png'), (np.clip(tile(a) * .5, 0, 1) * 255).astype('u1'))
out('brush', flat(p2[330:566, 676:908], 26), 1.5); out('worn', flat(p2[352:572, 566:648], 30), 1.25); out('door', flat(p2[535:695, 2186:2280], 26), 1.2)
def warp(q, w, h): return cv2.warpPerspective(p2, cv2.getPerspectiveTransform(np.float32(q), np.float32([[0, 0], [w, 0], [w, h], [0, h]])), (w, h), flags=cv2.INTER_CUBIC)
g = warp([(2397, 262), (2545, 236), (2545, 588), (2395, 578)], 300, 700)[:596, 24:290]; m = np.zeros(g.shape[:2], 'u1'); m[84:128] = 255; m[:, 100:138] = 255
g = cv2.inpaint((np.clip(g, 0, 1) * 255).astype('u1'), m, 7, cv2.INPAINT_TELEA); cv2.imwrite(os.path.join(O, 'glass.png'), cv2.resize(g, (420, 988), interpolation=cv2.INTER_CUBIC))
p = cv2.GaussianBlur(p2[412:505, 2200:2268], (0, 0), 5); cv2.imwrite(os.path.join(O, 'pane.png'), (np.clip(p, 0, 1) * 255).astype('u1'))
b = cv2.imread(os.path.join(H, '..', 'ballroom-4.jpg')); cv2.imwrite(os.path.join(O, 'ball.png'), cv2.GaussianBlur(cv2.resize(b[150:596, 630:970], None, fx=1.5, fy=1.5, interpolation=cv2.INTER_CUBIC), (0, 0), 1.8))
# ---------- the security office (docs/art/office-1.jpg to -4.jpg) ----------
o1 = cv2.imread(os.path.join(H, '..', 'office-1.jpg')).astype('f4') / 255
out('leather', flat(o1[684:778, 604:816], 16), 1.35)
# the guard's coat, cut out of the first picture where it hangs
c = o1[272:806, 222:436]; m = np.full(c.shape[:2], cv2.GC_PR_BGD, 'u1'); h, w = m.shape; m[:6] = m[-4:] = cv2.GC_BGD; m[:, :8] = m[:, -10:] = cv2.GC_BGD; P = np.array([(86, 22), (118, 20), (150, 52), (166, 110), (182, 250), (188, 470), (150, 486), (96, 510), (40, 486), (36, 350), (24, 336), (36, 210), (46, 110), (66, 66)], 'i4')
cv2.fillPoly(m, [P], cv2.GC_PR_FGD); Q = ((P - P.mean(0)) * .80 + P.mean(0)).astype('i4'); cv2.fillPoly(m, [Q], cv2.GC_FGD); big = np.clip(c * 3.2, 0, 1); cv2.grabCut((big * 255).astype('u1'), m, None, np.zeros((1, 65)), np.zeros((1, 65)), 5, cv2.GC_INIT_WITH_MASK)
a = ((m == 1) | (m == 3)).astype('f4'); a = cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((5, 5))); n, L, st, _ = cv2.connectedComponentsWithStats((a > .5).astype('u1')); a = (L == 1 + st[1:, 4].argmax()).astype('f4'); a = cv2.GaussianBlur(a, (0, 0), 1.1)
cv2.imwrite(os.path.join(O, 'coat.png'), (np.concatenate([np.clip(c * 2.6, 0, 1), a[..., None]], -1) * 255).astype('u1'))
# what the three monitors show: the game's own rooms that night, by the eyes in their ceilings. Green glass, lines, a rounded picture, and no words but the lobby's own sign
for k, n in enumerate(('lobbyback', 'ball', 'wing')):
    f = cv2.imread(os.path.join(H, 'feeds', n + '.jpg')).astype('f4') / 255; W, G = 560, 536; hh, ww = f.shape[:2]; s = max(W / ww, G / hh); f = cv2.resize(f, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); y, x = (f.shape[0] - G) // 2, int((f.shape[1] - W) * (1., .5, .60)[k]); f = f[y:y + G, x:x + W]
    l = np.clip((f @ np.array([.12, .58, .30], 'f4')) * (2.1, 1.9, 1.7)[k], 0, 1) ** .85; yy, xx = np.mgrid[:G, :W]; u, v = xx / W * 2 - 1, yy / G * 2 - 1; r2 = u * u * .5 + v * v * .5; l = cv2.remap(l.astype('f4'), ((u * (1 + .05 * r2) + 1) / 2 * W).astype('f4'), ((v * (1 + .05 * r2) + 1) / 2 * G).astype('f4'), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    l *= .86 + .14 * np.sin(yy * np.pi / 2.0); l = l + np.random.default_rng(k).normal(0, .018, l.shape); l *= 1 - .45 * r2 ** 1.5; t = np.stack([.14 * l + .55 * l ** 3, .62 * l + .35 * l ** 3 + .030, .66 * l + .30 * l ** 3 + .040], -1)
    for bx in range(9): t[24:32, 26 + bx * 11:33 + bx * 11] = (.35, .85, .85) if bx not in (2, 5) else t[24:32, 26 + bx * 11:33 + bx * 11]   # (a clock's place, no figures in it)
    cv2.circle(t, (W - 40, 28), 8, (.95, .16, .10), -1, cv2.LINE_AA); cv2.imwrite(os.path.join(O, 'feed%d.png' % k), (np.clip(t, 0, 1)[..., ::-1] * 255).astype('u1'))
