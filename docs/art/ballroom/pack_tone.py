# pack_tone.py: how a render is read and developed
import numpy as np, OpenEXR
EX = 2.35
def rd(f):
    import os
    if not os.path.exists(f): return None
    with OpenEXR.File(f) as e: c = e.channels(); return (c['RGBA'].pixels if 'RGBA' in c else np.stack([c[k].pixels for k in 'RGBA'], -1)).astype('f4')
def tone(x, ex=EX, lift=1.):
    x = np.maximum(x[..., :3] * ex, 0) * np.array([.93, 1.02, 1.30], 'f4'); y = (x @ np.array([.25, .65, .10], 'f4'))[..., None]
    # what lies in shade is opened (a man in black stands before it), what is far over goes to white and not to yellow
    x = x * (1 + lift * .85 * np.exp(-y / .10)); x = x + (y - x) * np.clip((y - 1.1) * .10, 0, .5); a = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); s = np.clip(a, 0, 1) ** (1 / 2.2)
    l = (s @ np.array([.3, .58, .12], 'f4'))[..., None]; s = np.clip(l + (s - l) * .90, 0, 1)   # (the game's own finish warms it again)
    # the game lays a glow over whatever is brighter than about .62 (LOOK, spike/phaser/host.js): what is only lit stays under that, and what burns goes over it
    l = (s @ np.array([.3, .58, .12], 'f4'))[..., None]; t = np.clip((l - .94) / .06, 0, 1); m = np.where(l > .52, .52 + (l - .52) * .36 + .16 * t * t * (3 - 2 * t), l); return np.clip(s * m / np.maximum(l, 1e-4), 0, 1)
