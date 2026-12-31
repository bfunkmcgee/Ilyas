#!/usr/bin/env python3
"""The built page wrapped as the Artifact tool wraps it, for a publish through the artifacts server's publish_files (which wants
a whole HTML document) when the Artifact tool is not offered:

    python3 tools/wrap_page.py <out.html> [page]      (page: ragdoll-skirmish-lab.html)

The places' pictures (EnvLook.ART and the Avenue's, docs/how/picture-places.md) are taken out of the page into files beside it,
pics/<their own name>.webp in the folder of <out.html>: the live page opens about a quarter smaller and fetches them as it needs
them, as it does its sounds. Publish every file of pics/ with the page. The built page itself keeps them inside: it is what the
checks open. `--whole` leaves them in.

The skeleton is the Artifact tool's own, byte for byte: V87's page wrapped so matched the published index.html's sha256. Publish
the result as index.html; the song and the sounds stay as they are (a publish keeps the files it does not name).
"""
import base64
import hashlib
import os
import re
import sys

HEAD = ('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,'
        'viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);'
        'padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;'
        'padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}'
        '[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n')
TAIL = '\n</body></html>'


PLACES = (b'globalThis.AVENUE_PICS=',) + tuple(b'EnvLook.ART.%s=' % k for k in (
    b'dining', b'street', b'kitchen', b'crops', b'lobby', b'roadblock', b'station', b'office', b'roof', b'tunnel', b'highway', b'gondola', b'shaft', b'viaduct', b'solid', b'land', b'west', b'hall', b'night', b'ballroom', b'ballset', b'service',
    b'sumproof', b'sumpkitchen', b'backroom', b'yard', b'yard_m', b'yard_n', b'lane', b'lane_d', b'lane_n', b'stairs', b'stairs_d', b'shstair', b'shstair_d', b'shelf', b'spike'))


def pictures_out(body, folder):
    """each place's pictures into folder/pics, the page left with their paths (their names are of what is in them)"""
    n = size = 0
    os.makedirs(os.path.join(folder, 'pics'), exist_ok=True)

    def one(m):
        nonlocal n, size
        raw = base64.b64decode(m.group(1))
        name = 'pics/' + hashlib.sha256(raw).hexdigest()[:12] + '.webp'
        open(os.path.join(folder, name), 'wb').write(raw)
        n += 1
        size += len(raw)
        return name.encode()
    for mark in PLACES:
        if body.count(mark) != 1:
            sys.exit('the page has not one %s' % mark.decode())
        a = body.index(mark)
        b = body.index(b';\n', a)
        body = body[:a] + re.sub(rb'data:image/webp;base64,([A-Za-z0-9+/=]+)', one, body[a:b]) + body[b:]
    print('%d pictures, %d KB, beside the page in pics/' % (n, size // 1024))
    return body


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    whole = '--whole' in sys.argv
    sys.argv = [a for a in sys.argv if a != '--whole']
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    page = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, 'ragdoll-skirmish-lab.html')
    body = open(page, 'rb').read()
    if not whole:
        body = pictures_out(body, os.path.dirname(os.path.abspath(sys.argv[1])))
    out = HEAD.encode() + body + TAIL.encode()
    open(sys.argv[1], 'wb').write(out)
    print('%s: %d bytes, sha256 %s' % (sys.argv[1], len(out), hashlib.sha256(out).hexdigest()))


if __name__ == '__main__':
    main()
