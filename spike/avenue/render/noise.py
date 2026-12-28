"""Cloudy noise for the textures, the sky and the mist: a few layers of random grids, each finer and fainter than the last."""
import cv2
import numpy as np


def fbm(h, w, fx, fy, oct=5, seed=0, g=.5):
    """h by w of values 0 to 1. fx, fy: patches across and down in the coarsest layer. g: how much fainter each finer layer is."""
    r = np.random.RandomState(seed); o = np.zeros((h, w), np.float32); a = 1; t = 0
    for i in range(oct):
        n = r.rand(max(2, int(fy*2**i))+1, max(2, int(fx*2**i))+1).astype(np.float32)
        o += a*cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC); t += a; a *= g
    return o/t


def joined(h, w, fx, fy, oct=5, seed=0, g=.5):
    """The same, its right edge running on into its left: for what repeats along the street."""
    r = np.random.RandomState(seed); o = np.zeros((h, w), np.float32); a = 1; t = 0
    for i in range(oct):
        nx, ny = max(2, int(fx*2**i)), max(2, int(fy*2**i)); n = r.rand(ny+1, nx).astype(np.float32); n = np.concatenate([n[:, -2:], n, n[:, :2]], 1)
        sx = w/nx; im = cv2.resize(n, (int(round(sx*(nx+4))), h), interpolation=cv2.INTER_CUBIC); k = int(round(sx*2))
        o += a*cv2.resize(im[:, k:k+int(round(sx*nx))], (w, h)); t += a; a *= g
    return o/t
