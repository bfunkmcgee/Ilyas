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
