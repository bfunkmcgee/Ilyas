#!/usr/bin/env python3
"""The 3D figures' test page: the built game, 3D figures and all, with the show (show.js: one of them at a time beside his painting,
standing, walking, turning, cutting) handed to its loader as one more part. The figures themselves are the game's own build's (build.py).

    python3 build.py                      (the game, as always)
    python3 spike/three/build_three.py    spike/three/out/three-test.html, and out/index.html wrapped for publishing
    WHO=Tuiolet python3 spike/three/build_three.py    the same, opening on one of them and named for them
    python3 spike/three/build_three.py --knife    the same with the test page of the knife Non Cado in place of the show (show_knife.js)
    python3 spike/three/build_three.py --ball     the same with the masked ball's test page (show_ball.js): a button for each scene, and the two proofs
    python3 spike/three/build_three.py --hunt    the same with the test page of how Steeliea fights (show_hunt.js)
    python3 spike/three/build_three.py --faces    the same with the test page of the faces (show_faces.js); publish vo/ beside it
"""
import base64
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
END = '<script>SKB.end()</script>'
ABOUT = ('A test page for the Ilyas RPG: its people as 3D models inked to look drawn, each beside the painted one, making the same moves '
         '(stand, walk, full turn). Any scene of Act I, the Pit, and any fight of the prologue can be played with either.')


KNIFE = '--knife' in sys.argv[1:]
HUNT = '--hunt' in sys.argv[1:]
FACES = '--faces' in sys.argv[1:]
NAME, ENTRY = ('Ilyas: the knife Non Cado', 'show_knife_main.js') if KNIFE else ('Ilyas: the Pit in 3D', 'show_main.js')
if HUNT:
    NAME, ENTRY = 'Ilyas: how Steeliea fights', 'show_hunt_main.js'
    ABOUT = ('A test page for the Ilyas RPG: the dagger fighting style of Steeliea Razorgrove, an elf. She moves low like a tiger, lunges, somersaults and pounces. Her whole catalog, every move under its weapon, '
             'each one played at full speed or slowed, and a fight beside her or against her.')
if FACES:
    NAME, ENTRY = 'Ilyas: faces, test', 'show_faces_main.js'
    ABOUT = ('A test page for the Ilyas RPG: the faces of its people as they move. Any of the cast close, in any mood, saying their lines with their lips in time, the recorded ones aloud. '
             'And five scenes of the game with it in, the speaker\'s face beside each line.')
if KNIFE:
    ABOUT = ('A test page for the Ilyas RPG: the knife Non Cado, made from photographs of the real one and worn on the thigh by Steeliea, an elf. Turn it over in 3D, '
             'sheathe it, see her stand, walk, draw it, cut with it and put it back, and fight her or beside her.')
if '--ball' in sys.argv[1:]:
    NAME, ENTRY = os.environ.get('NAME', 'Ilyas: the masked ball, test'), 'show_ball_main.js'
    ABOUT = ('A private test page for the Ilyas RPG: the new stretch of the prologue, the masked ball, rough. A button for each scene, the guests from the pictures to look at close, '
             'one couple dancing on the beat map, and the crowd with the frame time on the screen.')


# her catalog's pictures, one to a move, on one sheet: made from the page itself, so the page is built once without a new one's (spike/three/pics/steeliea-moves.json has their order)
def pictures():
    j = os.path.join(HERE, 'pics', 'steeliea-moves.json')
    if not HUNT or not os.path.exists(j):
        return ''
    d = json.load(open(j, encoding='utf-8'))
    d['src'] = 'data:image/jpeg;base64,' + base64.b64encode(open(j[:-4] + 'jpg', 'rb').read()).decode()
    return 'window.HUNTPICS=' + json.dumps(d) + ';\n'


def main():
    subprocess.check_call([os.path.join(ROOT, 'node_modules', '.bin', 'esbuild'), ENTRY, '--bundle', '--minify', '--format=iife', '--outfile=out/show.js',
                           '--log-level=error'], cwd=HERE)
    page = open(os.path.join(ROOT, 'ragdoll-skirmish-lab.html'), encoding='utf-8').read()
    part = pictures() + open(os.path.join(HERE, 'out', 'show.js'), encoding='utf-8').read()
    if '</script' in part or '<!--' in part:
        sys.exit('the bundle holds a script tag or an opening comment: it cannot go in the page as it is')
    if page.count(END) != 1:
        sys.exit('the page does not end in its loader (%s)' % END)
    kind = page.rsplit('data-sk-part=', 1)[0].rsplit('<script type="', 1)[1].split('"', 1)[0]
    page = page.replace(END, '<script type="%s" data-sk-part="show">\n%s\n</script>\n<script>SKB.part()</script>\n%s' % (kind, part, END))
    who = os.environ.get('WHO')
    if who:
        page = page.replace(END, END.replace('SKB.end()', 'window.T3WHO=' + json.dumps(who) + ';SKB.end()'))
    about = ABOUT if not who else ('A test page for the Ilyas RPG: %s as a 3D model inked to look drawn, in the Kitchen. She stands, walks, makes a full turn and two cuts. The rest of the cast can be picked too, and any of the prologue\'s fights played.' % who.replace('The ', 'the ', 1))
    title = '<title>Ragdoll Skirmish Lab</title>'
    if page.count(title) == 1:
        page = page.replace(title, '<title>' + (who + ' in 3D: test' if who else NAME) + '</title>\n<meta name="claude:search" content="' + about + '">')
    p = os.path.join(HERE, 'out', 'three-test.html')
    open(p, 'w', encoding='utf-8').write(page)
    print('built %s (%d KB)' % (os.path.relpath(p, ROOT), len(page.encode('utf-8')) // 1024))
    subprocess.check_call([sys.executable, os.path.join(ROOT, 'tools', 'wrap_page.py'), os.path.join(HERE, 'out', 'index.html'), p])


if __name__ == '__main__':
    main()
