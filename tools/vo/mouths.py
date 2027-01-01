#!/usr/bin/env python3
"""When a recorded line's mouth makes each of its shapes: spike/three/voice_data.js, from vo/<id>.mp3 and the line's words (sk_vo.js).

    python3 tools/vo/mouths.py          every voiced line, written to spike/three/voice_data.js

Run it when a line is recorded or cut again (cut.py). The words are read into mouth shapes as the game reads an unvoiced line (speechOf,
spike/three/face.js); each shape is then laid over the sound where the sound is most like it, in order: a vowel where it is loud, an s or an f
where it hisses, an m, a b or a p where it closes, a pause where it is quiet. Wants ffmpeg, numpy and the clone's node_modules (esbuild).
"""
import json
import os
import re
import subprocess
import sys
import tempfile

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HOP = .01
VOWELS = {'oo', 'oh', 'ah', 'ae', 'eh', 'ih', 'ee', 'uh', 'er'}


def shapes(lines):
    with tempfile.TemporaryDirectory() as d:
        src, out = os.path.join(d, 'a.mjs'), os.path.join(d, 'a.cjs')
        open(src, 'w').write("import { speechOf } from %s;\nconst L = JSON.parse(process.argv[2]);\nconst word = w => speechOf(w).Q.slice(1, -1).map(q => [q.v, q.d, q.a]);\nconsole.log(JSON.stringify(L.map(t => t.split(/\\s+/).flatMap((w, i) => [['_', i ? 0 : .03, 1], ...word(w)]).concat([['_', .03, 1]]))));\n" % json.dumps(os.path.join(ROOT, 'spike/three/face.js')))
        subprocess.check_call([os.path.join(ROOT, 'node_modules/.bin/esbuild'), src, '--bundle', '--platform=node', '--format=cjs', '--outfile=' + out, '--log-level=error'])
        return json.loads(subprocess.check_output(['node', out, json.dumps(lines)]))


def sound(path):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'])
    x = np.frombuffer(raw, np.float32)
    n, h = 400, int(16000 * HOP)
    k = max(1, 1 + (len(x) - n) // h)
    w = np.hanning(n)
    F = np.abs(np.fft.rfft(np.stack([x[i * h:i * h + n] * w for i in range(k)]), 512)) ** 2
    f = np.fft.rfftfreq(512, 1 / 16000)
    all_, low, mid, high = F.sum(1), F[:, (f > 80) & (f < 500)].sum(1), F[:, (f > 500) & (f < 3000)].sum(1), F[:, f > 3500].sum(1)
    db = 10 * np.log10(all_ + 1e-9)
    top, floor = np.percentile(db, 95), np.percentile(db, 3)
    loud = np.clip((db - max(floor, top - 45)) / (top - max(floor, top - 45)), 0, 1.1)
    return loud, high / (all_ + 1e-9), mid / (all_ + 1e-9), low / (all_ + 1e-9)


def lay(Q, S):
    """each shape's start and length, in frames: the cheapest way to lay them over the sound in order"""
    loud, hiss, mid, low = S
    T, N = len(loud), len(Q)
    cost = {'_': loud * 2.2, 'v': (1 - loud) * 1.5 + hiss * 1.2, 's': (1 - np.clip(hiss * 1.8, 0, 1)) * 1.1, 'm': np.clip(loud - .35, 0, 1) * 1.1 + hiss * .8 + mid * .5, 'c': np.clip(loud - .55, 0, 1) * .7 + .12, 'r': np.abs(loud - .65) * .6 + hiss * .8}
    kind = lambda v: '_' if v == '_' else 'v' if v in VOWELS else 's' if v in ('s', 'sh', 'f', 'th', 'h') else 'm' if v == 'm' else 'r' if v in ('r', 'w') else 'c'
    cum = {k: np.concatenate([[0], np.cumsum(c)]) for k, c in cost.items()}
    INF = 1e9
    best = np.full((N + 1, T + 1), INF)
    back = np.zeros((N + 1, T + 1), int)
    best[0, 0] = 0
    for i, (v, d0, a) in enumerate(Q):
        k, c = kind(v), cum[kind(v)]
        lo, hi = (0, 160) if v == '_' else (4, 45) if k == 'v' else (2, 22)
        want = max(2., d0 / HOP)
        maybe = v == '_' and not d0      # (between two words with no stop: only where there is a silence to be had)
        for d in range(lo, min(hi, T) + 1):
            if maybe and 0 < d < 7:
                continue
            pen = (0 if not d else .5) if maybe else (.02 * abs(d - want) if d < want else .003 * (d - want)) if v == '_' else .9 * np.log(max(d, 1) / want) ** 2
            q = best[i, :T + 1 - d] + (c[d:] - c[:T + 1 - d]) * .35 + pen
            e = best[i + 1, d:]
            m = q < e
            e[m] = q[m]
            back[i + 1, d:][m] = d
    t, out = T, []
    for i in range(N, 0, -1):
        d = back[i, t]
        out.append((t - d, d))
        t -= d
    return out[::-1]


def main():
    src = open(os.path.join(ROOT, 'sk_vo.js'), encoding='utf-8').read()
    L = [(m[0], m[1].replace("\\'", "'")) for m in re.findall(r"\{id:'(\w+)',stage:'\w+',who:[^,]+,text:'((?:[^'\\]|\\.)*)'", src)]
    L = [q for q in L if os.path.exists(os.path.join(ROOT, 'vo', q[0] + '.mp3'))]
    out = []
    for (id_, text), Q in zip(L, shapes([t for _, t in L])):
        S = sound(os.path.join(ROOT, 'vo', id_ + '.mp3'))
        row = []
        for (v, d0, a), (t, d) in zip(Q, lay(Q, S)):
            if d <= 0:
                continue
            k = 1. if v == '_' else round(float(np.clip(.45 + .75 * S[0][t:t + d].max(), .4, 1.2)), 2)
            row.append([v, round(t * HOP, 2), round(d * HOP, 2), k])
        out.append("  %s: %s," % (id_, json.dumps(row, separators=(',', ':'))))
        print('%-12s %3d shapes, %.2f s  %s' % (id_, len(row), row[-1][1] + row[-1][2], text[:50]))
    p = os.path.join(ROOT, 'spike/three/voice_data.js')
    open(p, 'w', encoding='utf-8').write("// When the mouth makes each shape of a recorded line: [the shape (VIS, face.js), from, for (seconds), how much]. Made by tools/vo/mouths.py from vo/ and the\n// words in sk_vo.js; run it again when a line is recorded again.\nexport const VOICE = {\n" + '\n'.join(out) + '\n};\n')
    print('wrote', os.path.relpath(p, ROOT), os.path.getsize(p) // 1024, 'KB')


if __name__ == '__main__':
    sys.exit(main())
