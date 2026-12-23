#!/usr/bin/env python3
"""The loading test: the built game with load.js handed to its loader as one more part. Not part of the game's build.

    python3 build.py                     (the game, as always)
    python3 spike/load/build_load.py     spike/load/out/load-test.html, and out/index.html wrapped for publishing
"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
END = '<script>SKB.end()</script>'
ABOUT = ('A playable test build of the Ilyas RPG, a turn-based melee game with ragdoll figures in black and gold. A small box shows '
         'how long the picture freezes as each place loads, with a button to switch between the new loading and the old.')


def main():
    page = open(os.path.join(ROOT, 'ragdoll-skirmish-lab.html'), encoding='utf-8').read()
    part = open(os.path.join(HERE, 'load.js'), encoding='utf-8').read()
    if page.count(END) != 1 or '</script' in part:
        sys.exit('the part does not fit the page')
    kind = page.rsplit('data-sk-part=', 1)[0].rsplit('<script type="', 1)[1].split('"', 1)[0]
    page = page.replace(END, '<script type="%s" data-sk-part="load">\n%s\n</script>\n<script>SKB.part()</script>\n%s' % (kind, part, END))
    page = page.replace('<title>Ragdoll Skirmish Lab</title>', '<title>Ilyas: loading test</title>\n<meta name="claude:search" content="' + ABOUT + '">', 1)
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    p = os.path.join(HERE, 'out', 'load-test.html')
    open(p, 'w', encoding='utf-8').write(page)
    subprocess.check_call([sys.executable, os.path.join(ROOT, 'tools', 'wrap_page.py'), os.path.join(HERE, 'out', 'index.html'), p])


if __name__ == '__main__':
    main()
