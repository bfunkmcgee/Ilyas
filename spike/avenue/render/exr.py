"""A render read back as it was made: linear light, colour times alpha, float32, height by width by RGBA."""
import numpy as np
import OpenEXR


def read(path):
    with OpenEXR.File(path) as f:
        c = f.channels(); a = c['RGBA'].pixels if 'RGBA' in c else np.stack([c[k].pixels for k in 'RGBA'], -1)
    return a.astype(np.float32)
