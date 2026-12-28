"""The Avenue's pictures made from nothing: python3 render.py <work folder> [--out <folder>] [--parts 0,1,2,near,mid,sky] [--draft]

    python3 -m pip install bpy OpenEXR opencv-python-headless cairocffi numpy      # Blender comes as bpy, Python 3.13; no graphics card
    python3 spike/avenue/render/render.py /tmp/avenue --draft                      # small and grainy, about 5 minutes: to look at a change
    python3 spike/avenue/render/render.py /tmp/avenue --out spike/avenue/pics      # the game's own, about an hour on two cores

lift.js (what is borrowed from the painted street), textures.py, model.py part by part, sky.py, strips.py, in that order. What is in the
work folder already is kept, so a run cut short goes on; to make a part again, take its files out (renders/1_facade.exr, say) or give a
new folder. A draft and a full run want folders of their own. ../README.md has the method and what each part is for.
"""
import argparse
import os
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
a.add_argument('work'); a.add_argument('--out'); a.add_argument('--parts', default='0,1,2,near,mid,sky'); a.add_argument('--draft', action='store_true')
A = a.parse_args(); D = os.path.abspath(A.work); OUT = os.path.abspath(A.out or os.path.join(D, 'pics')); parts = A.parts.split(',')
PX = .6 if A.draft else 2.4                                     # pixels a game unit: a phone at the fight's distance shows about 2.2
SPP = dict(facade=56, ground=56, posts=48, flags=48, kerb=48, near=64)    # light paths a pixel, cleaned afterwards; more only takes longer


def run(name, made, *cmd):
    if made and all(os.path.exists(os.path.join(D, m)) for m in made): return print(f'{name}: there already')
    t = time.time(); r = subprocess.run(cmd, cwd=REPO, capture_output=True, text=True)
    if r.returncode or (made and not all(os.path.exists(os.path.join(D, m)) for m in made)): sys.exit(f'{name} failed\n{r.stdout[-1500:]}\n{r.stderr[-3000:]}')
    print(f'{name}: {time.time()-t:.0f} s', flush=True)
    return r.stdout


os.makedirs(D, exist_ok=True); os.makedirs(OUT, exist_ok=True); py = lambda f: (sys.executable, os.path.join(HERE, f))
if not os.path.exists(D+'/near.json'): run('the page', None, sys.executable, 'build.py')
run('lifted from the game', ['art0.png', 'art1.png', 'art2.png', 'hallowell.png', 'near.json'], 'node', os.path.join(HERE, 'lift.js'), D)
run('textures', ['win2.png']+[f'g{b}_{k}.png' for b in range(4) for k in ('col', 'h', 'wet')], *py('textures.py'), D)
jobs = [(b, w) for b in (0, 1, 2) if str(b) in parts or 'mid' in parts for w in (('facade', 'ground', 'posts', 'flags') if str(b) in parts else ('facade',))]
jobs += [(3, 'kerb'), (3, 'near')] if 'near' in parts else []
for b, w in jobs: run(f'block {b}, {w}' if b < 3 else w, [f'renders/{b}_{w}.exr'], *py('model.py'), str(b), w, str(PX), str(SPP[w] if not A.draft else 12), D)
if 'sky' in parts: run('the sky', ['sky.npy', 'skyhi.npy'], *py('sky.py'), str(PX), D)
print(run('the pictures', None, *py('strips.py'), str(PX), D, OUT, A.parts), 'in', OUT)
