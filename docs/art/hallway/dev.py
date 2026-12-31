# dev.py: this place's render developed. The ballroom's way (pack_tone.py), its colour turned toward his pictures' green steel
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ballroom'))
import numpy as np, cv2; from pack_tone import rd
def tone(x, ex=1.4, lift=.75, gain=(1.07, 1.0, .82)):
    x = np.maximum(x[..., :3] * ex, 0) * np.array(gain, 'f4'); y = (x @ np.array([.25, .65, .10], 'f4'))[..., None]
    x = x * (1 + lift * .85 * np.exp(-y / .10)); x = x + (y - x) * np.clip((y - 1.1) * .10, 0, .5); a = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); s = np.clip(a, 0, 1) ** (1 / 2.2)
    # (what is only lit stays under the game's glow, what burns goes over it)
    l = (s @ np.array([.3, .58, .12], 'f4'))[..., None]; t = np.clip((l - .92) / .08, 0, 1); m = np.where(l > .54, .54 + (l - .54) * .40 + .20 * t * t * (3 - 2 * t), l); return np.clip(s * m / np.maximum(l, 1e-4), 0, 1)
if __name__ == '__main__': cv2.imwrite(sys.argv[2], (tone(rd(sys.argv[1]), float(sys.argv[3]) if len(sys.argv) > 3 else 1.4)[..., ::-1] * 255).astype('u1'))
