#!/usr/bin/env python3
"""The fight feel test: the built game with panel.js and watch.js handed to its loader as one more part, after all the others. Not part of
the game's build (what it tries is, since V124: sk_feel.js, sk_feelui.js).

    python3 build.py                     (the game, as always)
    python3 spike/feel/build_feel.py     spike/feel/out/feel-test.html, and out/index.html wrapped for publishing
"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
END = '<script>SKB.end()</script>'
ABOUT = ('A playable test fight for the Ilyas RPG, a turn-based melee game with ragdoll figures in black and gold. Pick a fight, choose '
         'blows and answers, and switch six changes on or off: a closer camera, clearer impacts, Flow without stops, no repeated flourishes, every blow in several versions, and special kills, '
         'which can also be watched one by one.')


def main():
    page = open(os.path.join(ROOT, 'ragdoll-skirmish-lab.html'), encoding='utf-8').read()
    part = '\n'.join(open(os.path.join(HERE, n), encoding='utf-8').read() for n in ('panel.js', 'watch.js'))
    if '</script' in part:
        sys.exit('one of the parts holds a closing script tag: it cannot go in the page as it is')
    if page.count(END) != 1:
        sys.exit('the page does not end in its loader (%s)' % END)
    kind = page.rsplit('data-sk-part=', 1)[0].rsplit('<script type="', 1)[1].split('"', 1)[0]
    page = page.replace(END, '<script type="%s" data-sk-part="feel">\n%s\n</script>\n<script>SKB.part()</script>\n%s' % (kind, part, END))
    title = '<title>Ragdoll Skirmish Lab</title>'
    if page.count(title) == 1:
        page = page.replace(title, '<title>Ilyas: fight feel test</title>\n<meta name="claude:search" content="' + ABOUT + '">')
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    p = os.path.join(HERE, 'out', 'feel-test.html')
    open(p, 'w', encoding='utf-8').write(page)
    print('built %s (%d KB)' % (os.path.relpath(p, ROOT), len(page.encode('utf-8')) // 1024))
    subprocess.check_call([sys.executable, os.path.join(ROOT, 'tools', 'wrap_page.py'), os.path.join(HERE, 'out', 'index.html'), p])


if __name__ == '__main__':
    main()
