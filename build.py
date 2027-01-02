#!/usr/bin/env python3
"""The one build of Ragdoll Skirmish Lab. Every module is listed once, here, in load order.

  python3 build.py            ragdoll-skirmish-lab.html (the page that is published), sk_full.js (the game's script alone, for the
                              node checks), test_page.html (the same page opening on the lab, for the browser checks) and
                              build_map.json (where each source file starts in sk_full.js, for the static check's messages)
  python3 build.py --qa       the same three into uiwork/ as qa_full.html, qa_full.js and qa_test.html: a copy to take screenshots
                              from while the checks run on test_page.html
  python3 build.py --scenes   rebuild sk_sceneui.js from the scene painters in envx/ and sk_scene_glue.js even if it looks current
                              (it is rebuilt anyway whenever one of them is newer than it)

The page is one classic <script>: every file shares one global scope, so the order below is the order things are defined and run.
"""
import os, sys, json, base64, subprocess

# ---------- the modules ----------
# the rules, the physics and the systems of the game (no DOM: the node checks load these through sk_src.js)
CORE = ['core', 'rules', 'anim', 'brawl', 'fin', 'team', 'env', 'phase', 'arc']
# the features, each with a game part (sk_<f>.js) and a UI part (sk_<f>ui.js) where it has one
FEAT = ['crew', 'chain', 'insure', 'style', 'secret', 'lobby', 'breach', 'office', 'finale', 'ctxmoves', 'fig', 'look', 'cast',
        'scene', 'arms', 'noncado', 'leaf', 'guns', 'story', 'highway', 'ride', 'lantern', 'under', 'gondola', 'beast', 'elf', 'hud', 'light', 'react', 'room', 'rise', 'stances', 'spells', 'stnmotion', 'styles', 'wire', 'order', 'explore', 'pit',
        'pitcast', 'gear', 'pit2', 'pit5', 'lane', 'short', 'pit6', 'pit7', 'pit8', 'pit9', 'pitmenu', 'fallcut', 'save', 'growth', 'dance', 'ballroom', 'sorrel', 'ball', 'ballfight', 'battle', 'peace', 'escort', 'vo', 'sfx', 'flow', 'gore', 'feel']
# the UI parts that come before the features' UI parts, and the main UI script that comes last (its frame loop starts the game)
UI_FIRST = ['envui', 'phaseui', 'arcui']
UI_LAST = 'ui'
# the stylesheets, in cascade order
CSS = ['base', 'extra', 'crew', 'chain', 'insure', 'style', 'secret', 'lobby', 'breach', 'office', 'finale', 'ctxmoves', 'arms', 'story',
       'elf', 'hud', 'light', 'react', 'room', 'stances', 'spells', 'explore', 'pit', 'pit2', 'pit5', 'pit6', 'pit7', 'pit8', 'pit9', 'pitmenu', 'gear', 'growth', 'ball', 'styles', 'flow', 'feel']
# the scene painters (envx/) that make sk_sceneui.js, with the glue that puts them in the game last
SCENES = ['env_look', 'env_pics', 'art_kitchen', 'art_crops', 'art_lobby', 'art_roadblock', 'art_station', 'art_office', 'art_roof', 'art_tunnel', 'art_highway', 'art_gondola', 'art_shaft', 'art_viaduct', 'art_solid', 'art_land', 'art_west', 'art_hall', 'art_ballroom', 'art_ballset', 'art_service', 'art_night', 'art_motion', 'env_motion', 'env_signs', 'env_tex', 'env_props', 'tex_lobby', 'tex_office', 'tex_out_a', 'tex_out_b', 'art_street', 'env_street', 'art_dining', 'env_dining', 'env_kitchen',
          'env_lobby', 'env_office', 'env_ballroom', 'env_service', 'env_field', 'env_hill', 'env_ledge', 'env_wall', 'env_crops', 'env_outskirts', 'env_chase', 'env_highway', 'env_viaduct', 'env_roadblock', 'env_roof',
          'env_fall', 'veh_bike', 'veh_apc', 'veh_truck', 'env_station', 'env_tunnel', 'env_shaft', 'env_gondola', 'veh_heli', 'veh_train', 'fx_guns', 'beasts', 'fx_elven',
          'env_sumproof', 'env_sumpkitchen', 'env_backroom', 'env_yard', 'env_lane', 'env_stairs', 'env_shelf', 'art_sumproof', 'art_sumpkitchen', 'art_backroom', 'art_yard', 'art_yard_m', 'art_yard_n', 'art_spike', 'art_stairs', 'art_stairs_d', 'art_shstair', 'art_shstair_d', 'art_shelf', 'art_lane', 'art_lane_d', 'art_lane_n', 'env_pitpics']
SCENE_GLUE = 'sk_scene_glue.js'
SCENE_HEAD = '''// ===== SCENE UI =====
// (loaded ahead of the main UI script; everything here runs only once the UI is up)
// Every fighting ground drawn in full, in the Noir Gilt look: Lamplight Street, the bistro's dining room and kitchen, the Halloran
// lobby and the office upstairs, the meadow, the hillside, the broken ledge and the ruin wall, and the prologue's own grounds (the crop field outside the city, the avenue at speed, the checkpoint, the family's railway and its stations, the roof and the long fall), with the bikes, the carrier, the train, the helicopter, the guns and the gunfire, and the beasts of the old line. Each scene paints its still parts once
// into a layer and draws what moves over it every frame; the game's own furniture, lamps, tables and dividers are redrawn in its
// materials. The painters below are the ones the mockups were made with; the glue at the end puts them in the game.
'''

HERE = os.path.dirname(os.path.abspath(__file__))
def path(*p): return os.path.join(HERE, *p)
def read(n): return open(path(n), encoding='utf-8').read()

def core_files():
    return ['sk_%s.js' % m for m in CORE] + ['sk_%s.js' % f for f in FEAT if os.path.exists(path('sk_%s.js' % f))]
def ui_files():
    return ['sk_%s.js' % m for m in UI_FIRST] + ['sk_%sui.js' % f for f in FEAT if os.path.exists(path('sk_%sui.js' % f))] + ['sk_%s.js' % UI_LAST]
def css_files():
    return ['sk_css_%s.css' % c for c in CSS if os.path.exists(path('sk_css_%s.css' % c))]
def scene_sources():
    return [path('envx', s + '.js') for s in SCENES] + [path(SCENE_GLUE)]

# ---------- the scene bundle ----------
def build_scenes(force=False):
    out_p = path('sk_sceneui.js')
    if not force and os.path.exists(out_p):
        newest = max(os.path.getmtime(p) for p in scene_sources())
        if newest <= os.path.getmtime(out_p): return False
    out = SCENE_HEAD
    for f in SCENES:
        s = read(os.path.join('envx', f + '.js'))
        if f == 'env_office':
            # (the painter puts the desk in the game itself when it runs alone; in the bundle the glue does it)
            lines = s.split('\n'); k = [i for i, l in enumerate(lines) if l.startswith("if(typeof drawDesk==='function'&&!window.__officeDesk)")]
            assert len(k) == 1; lines[k[0]] = '// (the desk is put in the game by the glue below)'; s = '\n'.join(lines)
        out += s.rstrip('\n') + '\n'
    out += read(SCENE_GLUE).rstrip('\n') + '\n// ===== SCENE UI END =====\n'
    open(out_p, 'w', encoding='utf-8').write(out)
    return True

# ---------- the page ----------
def assemble():
    """The game's script and the page, exactly as the build has always joined them, with where each file starts in the script."""
    parts, starts = [], []
    line = 1
    def add(name, text):
        nonlocal line
        starts.append({'file': name, 'line': line})
        parts.append(text); line += text.count('\n')
    def add_sep(text):
        nonlocal line
        parts.append(text); line += text.count('\n')
    # the game: each part followed by a line break, and one more between the game and its UI
    for f in core_files():
        add(f, read(f)); add_sep('\n')
    add_sep('\n')
    uf = ui_files()
    for i, f in enumerate(uf):
        add(f, read(f))
        # (the first three UI parts and the features' parts are each followed by a line break; the main UI script ends the script)
        if i < len(uf) - 1: add_sep('\n')
    js = ''.join(parts)
    css = ''.join(read(c) for c in css_files())
    html = read('sk_head.txt') + css + '</style>\n\n' + read('sk_body.html') + '\n<script>\n' + js + '</script>\n'
    return js, html, starts

# The page that is published (since V116): the game with the flow test's parts on (FLOW_GAME ahead of its script: sk_flowui.js) and,
# after its script, the drawn figures and the Phaser view (spike/phaser: the skins of Ilyas and of everyone else, and host.js, which
# shows the picture through Phaser with its glow and grade; each has a switch in the Options panel). test_page.html has none of these:
# the browser checks run the game as it was, and the parts are checked in their own pages.
LOOK_PARTS = ('skin_kit.js', 'skin_art_body.js', 'skin_art_head.js', 'skin_art_pit.js', 'skin.js', 'cast_skin.js', 'host.js')
# Since V118 the page carries two more parts after those: the figures drawn in the pose itself (spike/motion/motion.js) and the picture
# handed to Phaser in layers (spike/layers/layers.js: focus, dust, far walls that slide, the lamps as lights), with their rows in the
# Options panel and the easing for a slow device (spike/layers/options.js). The yard's painter is open for the layers in its own
# source (envx/env_yard.js, "THE LAYERS"; one line of sk_lightui.js): without the page's globalThis.__lyp it paints as before.
MOVE_PARTS = (('spike', 'motion', 'motion.js'), ('spike', 'layers', 'layers.js'), ('spike', 'layers', 'options.js'))
# Since V128 the people of the prologue are 3D models inked to look drawn (spike/three): one more part, three.js with them, bundled by
# esbuild from that folder's files into spike/three/out/three.js (build_three below: made again when one of them is newer). It comes
# after the skins and the movement, so it has the last word on who is drawn how, and before options.js, which has its row.
# Not in test_page.html: the browser checks draw the painted figures, and the 3D has its own (sk_three_page.js, on the published page).
THREE_OUT = os.path.join('spike', 'three', 'out', 'three.js')
# (not in the game: the test page's own part, build_three.py)
THREE_NOT = ('show.js', 'show_main.js', 'show_knife.js', 'show_knife_main.js', 'knife_view.js', 'show_ball.js', 'show_ball_main.js', 'show_hunt.js', 'show_hunt_main.js')
def build_three(force=False):
    here = path('spike', 'three'); out = path(THREE_OUT)
    srcs = [os.path.join(here, f) for f in sorted(os.listdir(here)) if f.endswith('.js') and f not in THREE_NOT] + [path('package-lock.json')]
    if not force and os.path.exists(out) and max(os.path.getmtime(p) for p in srcs) <= os.path.getmtime(out): return False
    tool = path('node_modules', '.bin', 'esbuild')
    if not os.path.exists(tool) or not os.path.exists(path('node_modules', 'three')): sys.exit('three.js and esbuild are not here: run npm install once in this clone')
    subprocess.check_call([tool, 'main.js', '--bundle', '--minify', '--format=iife', '--legal-comments=eof', '--define:Math.random=threeDice', '--inject:dice.js',
                           '--outfile=out/three.js', '--log-level=error'], cwd=here)
    if 'Math.random' in open(out, encoding='utf-8').read(): sys.exit('the 3D bundle throws Math.random: its dice are its own (spike/three/dice.js)')
    return True
# Since V139 the Avenue's street is pictures rendered from a 3D model of it (spike/avenue, README.md there): one more part, its pictures as
# text and the few lines that read them. It is in test_page.html too: it is the place as a player sees it, so the look check judges it.
def avenue_part():
    here = os.path.join('spike', 'avenue'); pics = path(here, 'pics')
    img = {f[:-5]: 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(pics, f), 'rb').read()).decode() for f in sorted(os.listdir(pics)) if f.endswith('.webp')}
    return 'globalThis.AVENUE_PICS=' + json.dumps({'img': img, 'bulbs': json.loads(read(os.path.join(here, 'pics', 'lamps.json')))['bulbs']}) + ';\n' + read(os.path.join(here, 'avenue.js'))
# Since V122 the page's scripts stand in it as text, and a loader ahead of them runs them (boot/loader.js): the browser has the
# page's loading card painted (boot/card.html) before the first of them runs, where it used to show nothing until they had (about
# five seconds with the CPU a quarter this machine's speed). A script element of a type the browser does not know is not run; its text is
# the script, to the character. Each part has a name (data-sk-part) that its errors carry, and is followed by a script of one line
# that hands it to the loader; the page ends with the loader's end(). The game's own script comes first and without the line break
# after its tag, so its line numbers are sk_full.js's. Opened as a file the page runs each part as it is read, as it always did:
# the tools and the checks find the game there as soon as the page is.
PART_TYPE = 'text/x-sk-part'
CARD_AT = '<div class="win stage" id="stageWrap">'
def game_page(html):
    i = html.rfind('<script>')
    j = html.rfind('</script>')
    game = html[i + len('<script>'):j]
    if not game.startswith('\n') or html[j:] != '</script>\n': sys.exit('the page does not end in its script as game_page expects')
    build_three()
    # Since V143 the fighting: Ilyas's blows as sequences (spike/phrase), and the dining room's fight rules, its panel and the men's own
    # sequences (spike/duel). They go over the game's planner, so after everything but the switches (docs/how/combat-sequences.md)
    MOVE = MOVE_PARTS[:-1] + (('spike', 'three', 'out', 'three.js'), ('spike', 'phrase', 'phrase.js'), ('spike', 'phrase', 'whip.js'), ('spike', 'phrase', 'kills.js'), ('spike', 'duel', 'duel.js'), ('spike', 'duel', 'duelui.js'), ('spike', 'duel', 'crash.js'), ('spike', 'duel', 'bigblow.js'), ('spike', 'duel', 'blows.js'), ('spike', 'duel', 'hands.js'), ('spike', 'duel', 'ball.js'), ('spike', 'phrase', 'prowl.js')) + MOVE_PARTS[-1:]
    names = ['phaser'] + [n[:-3] for n in LOOK_PARTS] + [n[-1][:-3] for n in MOVE[:-1]] + ['avenue', 'options']
    extra = [read(os.path.join('vendor', 'phaser.min.js'))] + [read(os.path.join('spike', 'phaser', n)) for n in LOOK_PARTS] + [read(os.path.join(*n)) for n in MOVE[:-1]] + [avenue_part(), read(os.path.join(*MOVE[-1]))]
    loader = read(os.path.join('boot', 'loader.js'))
    for s in extra + [game, loader]:
        if '</script' in s: sys.exit('a script for the published page holds a closing script tag')
        # (inside a script element "<!--" followed by "<script" is read as text through the next "</script>": none may hold both)
        if '<!--' in s and '<script' in s.split('<!--', 1)[1]: sys.exit('a script for the published page opens a comment and a script tag in its text')
    part = lambda name, text: '<script type="%s" data-sk-part="%s">%s</script>\n<script>SKB.part()</script>\n' % (PART_TYPE, name, text)
    # (the card goes in where the title menu will: the first thing in the stage's own element, so the page's styles reach its
    # lines by the same path as the menu's and set them alike)
    head = html[:i]
    if head.count(CARD_AT) != 1: sys.exit('the page has no one place for its loading card (%s)' % CARD_AT)
    head = head.replace(CARD_AT, CARD_AT + '\n' + read(os.path.join('boot', 'card.html')))
    return (head + '<script>var FLOW_GAME=1;</script>\n<script>\n' + loader + '</script>\n' + part('game', game[1:])
            + ''.join(part(n, '\n' + s + '\n') for n, s in zip(names, extra)) + '<script>SKB.end()</script>\n')

def build(qa=False, scenes=False):
    regenerated = build_scenes(force=scenes)
    js, html, starts = assemble()
    i = html.rfind('<script>')   # (the game's script stays the page's last: the line widths' check and the flow test find it so)
    test = '<meta charset="utf-8">\n<script>window.SK_TEST=1</script>\n' + html[:i] + '<script>\n' + avenue_part() + '</script>\n' + html[i:]
    html = game_page(html)
    if qa:
        outs = {'uiwork/qa_full.html': html, 'uiwork/qa_full.js': js, 'uiwork/qa_test.html': test}
    else:
        # (file:// pages need the charset the artifact wrapper adds when published; the test copy opens on the lab, not the prologue)
        outs = {'ragdoll-skirmish-lab.html': html, 'sk_full.js': js, 'test_page.html': test,
                'build_map.json': json.dumps(starts, indent=0),
                # (the node checks load the game without its UI from this list: sk_src.js)
                'build_modules.json': json.dumps({'core': core_files(), 'ui': ui_files(), 'css': css_files()}, indent=1)}
    for n, s in outs.items():
        open(path(n), 'w', encoding='utf-8').write(s)
    return regenerated, outs

if __name__ == '__main__':
    args = sys.argv[1:]
    regen, outs = build(qa='--qa' in args, scenes='--scenes' in args)
    print(('scenes rebuilt; ' if regen else '') + 'built ' + ', '.join('%s (%d KB)' % (n, len(s.encode('utf-8')) // 1024) for n, s in outs.items()))
