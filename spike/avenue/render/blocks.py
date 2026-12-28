# The Avenue's three blocks, at the game's own measurements (ROW, ROW_B, ROW_C and VARS in envx/env_chase.js: each house's x0, x1, top
# and floors are that table's), and (3) our own kerb and what stands on it. Run by model.py, whose tools it uses: not a script of its own.
GRP = 'facade'; cb = random.Random(5)
LAMPX = [[130, 390, 910, 1170, 1430], [130, 390, 650, 1040, 1300], [130, 610, 780, 1170, 1430], []][BLK]
def H(**k): house(k); return k
def bulbs(pts, r=.75):
    for p in pts: ball('bulb', *p, r)
def edge(x0, x1, z0, z1, y, s=4.0):
    n = round((x1-x0)/s); m = round((z1-z0)/s); P = [(x0+(x1-x0)*i/n, y, z) for i in range(n+1) for z in (z0, z1)]; P += [(x, y, z0+(z1-z0)*i/m) for i in range(1, m) for x in (x0, x1)]; return P
def sconce(x, z, y=-3, p=9):
    box('gold', x-2.2, x+2.2, y, 0, z-1, z+10); pane('glowp', x-1.7, x+1.7, y-.2, z, z+9); lamp(x, y-5, z+4, p, AMB, 1.5)
def alley(x0, x1, top):
    box('brickD', x0, x1, 40, 44, 0, 280-top+20); box('dark', x0, x1, 30, 40, -3, 3); lamp(x0+11, 28, 44, 7, AMB, 2); box('glowp', x0+9.6, x0+12.4, 38, 39.5, 46, 50); cyl('iron', x0+6, 8, 0, 12, 4, n=10); cyl('iron', x0+15, 14, 0, 12, 4, n=10)
    for i in range(4): tube('iron', [(x0, 24, 60+i*26), (x1, 24, 60+i*26)], .7, 5); box('iron', x0, x1, 22, 30, 72+i*26, 73)
def cafe(x0, x1, paint, awn=None, h=64):
    # an elven house's front: its name burning in cyan glass, two big lights full of people, a door between
    gz = h; sy = BASE-gz; cx = (x0+x1)/2; box(paint, x0, x1, -1, 0, 0, gz); art('signC', x0+6, x1-6, sy+.2, sy+13.6, -4.8); box(paint, x0+6, x1-6, -4.6, 0, gz-14, gz)
    for a in (x0, x1-6): box(paint, a, a+6, -4, 0, 0, gz-1); box('trim', a-.5, a+6.5, -4.8, 0, 0, 4); box('gold', a, a+6, -4.3, -3.9, gz-8, gz-6.8)
    box('gold', x0+6, x1-6, -5.2, -4.4, gz-14.4, gz-13.6); box('gold', x0+6, x1-6, -5.2, -4.4, gz-.7, gz)
    for a, c in ((x0+7, cx-11), (cx+11, x1-7)):
        art('shopw', a, c, sy+17, 271, -1.2); box(paint, a-1, c+1, -3.4, 0, 0, 9); box('gold', a-1, c+1, -3.6, -2.8, 8.8, 9.4); area((a+c)/2, -2.2, 26, c-a, 30, 40*(c-a)/58, WARM, 76)
        for i in range(4): q = a+(c-a)*i/3; box(paint, q-.7, q+.7, -2.6, -.8, 8, gz-17)
        for i in range(3): box(paint, a+(c-a)*(i+.1)/3, a+(c-a)*(i+.9)/3, -3.9, -3, 1.6, 7)
    art('shopw', cx-8, cx+8, sy+16, 262, -1.1); box(paint, cx-8, cx+8, -1.7, -.6, 0, 18); box('gold', cx-7, cx+7, -2, -1.5, 1, 3.4); box('trim', cx-11, cx+11, -6, 0, 0, 1.6)
    if awn: awning(x0+7, x1-7, gz-15, awn)
    lamp(cx, -16, gz-7, 24, CYAN, 6)
def cinema(x0, top_=92):
    # a picture house: side bays of windows, a stepped middle with its name in lamps over a tall window, and the marquee
    x1 = x0+244; cx = x0+122; top = BASE-top_; o = x0-340; B0, B1 = cx-44, cx+44; holes = []; r = random.Random(8+x0).random
    for a, c in ((x0+10, B0-9), (B1+9, x1-10)):
        for i in range(2):
            for j in range(2): holes.append((a+(j+.5)*(c-a)/2-6.5, top-18-i*46-26, 13, 26))
    big = (cx-20, 86, 40, 54); wall('stuccoR', x0, x1, 60, top, holes+[big])
    for h in holes: window(*h, r() < .6, gild=True)
    pane('stuccoR', x0, x1, .3, 0, 62); pane('stucco', B0, B1, 0, top, top+10); pane('stucco', B0+15, B1-15, 0, top+10, top+21)
    # the middle bay stands a little forward: fluted pylons with gilt fins, a frieze of sunbursts along the head of the sides
    for a, c, z in ((x0-2, B0+2, top), (B1-2, x1+2, top), (B0-2, B0+17, top+10), (B1-17, B1+2, top+10), (B0+13, B1-13, top+21)): box('trim', a, c, -4, 14, z, z+3); box('gold', a, c, -4.4, -3.6, z-.6, z+.2); box('trimD', a+1, c-1, -2.6, 0, z-2.6, z-.6)
    for px in (x0, B0-8, B1, x1-8):
        box('trim', px, px+8, -4, 0, 60, top)
        for f in (1.6, 4, 6.4): cyl('trim', px+f, -4, 62, top-2, 1.0, n=8)
        for z in (72, top-14): box('gold', px-.4, px+8.4, -5.2, -4, z, z+1.2)
        t = top+3; quad('gold', ((px+1)*U, -.4, t*U), ((px+7)*U, -.4, t*U), ((px+4)*U, -.2, (t+17)*U), ((px+4)*U, -.2, (t+17)*U)); quad('gold', ((px+4)*U, -.7, t*U), ((px+7)*U, -.4, t*U), ((px+4)*U, -.2, (t+17)*U), ((px+4)*U, -.2, (t+17)*U))
    for a, c in ((x0+9, B0-9), (B1+9, x1-9)):
        box('trim', a, c, -1.6, .2, top-13, top-11.4); box('trim', a, c, -1.6, .2, 88, 90); n = 6
        for i in range(n):
            q = a+(i+.5)*(c-a)/n
            for k in range(5): t = math.pi*(k+.5)/5; tube('gold', [(q, -.9, top-10), (q+math.cos(t)*4.4, -.9, top-10+math.sin(t)*6)], .42, 4)
    for a in (x0, x1): quad('stucco', (a*U, 0, 0), (a*U, 6, 0), (a*U, 6, top*U), (a*U, 0, top*U))
    art('shopw', cx-20, cx+20, 140, 194, 3); box('trim', cx-24, cx+24, -3, 0, 83, 86); area(cx, 0, 112, 36, 48, 8, WARM)
    for i in range(14):
        a, c = math.pi*i/14, math.pi*(i+1)/14; P = [(cx+20*math.cos(t), 120+20*math.sin(t)) for t in (a, c)]; m = [(cx+22*math.cos(t), 120+22*math.sin(t)) for t in (a, c)]
        quad('stucco', (P[0][0]*U, -.01, P[0][1]*U), (P[1][0]*U, -.01, P[1][1]*U), (P[1][0]*U, -.01, 14.0), (P[0][0]*U, -.01, 14.0)); tube('trim', [(m[0][0], -1.4, m[0][1]), (m[1][0], -1.4, m[1][1])], 2.1, 6); tube('gold', [(m[0][0]*1+(m[0][0]-cx)*.13, -1.6, m[0][1]+(m[0][1]-120)*.13), (m[1][0]+(m[1][0]-cx)*.13, -1.6, m[1][1]+(m[1][1]-120)*.13)], .5, 5)
    for s in (-1, 1): box('trim', cx+s*22-2.2, cx+s*22+2.2, -3.4, 0, 86, 120)
    box('black', cx-39, cx+39, -6, 0, 150, 182); art('signL', cx-38.6, cx+38.6, 98.2, 129.8, -6.2); bulbs(edge(cx-40.4, cx+40.4, 148.6, 183.4, -5.6)); area(cx, -10, 166, 74, 30, 34, (1, .72, .4))
    mx0, mx1 = x0+24, x0+220; box('black', mx0, mx1, -30, 0, 52, 69); art('board', mx0+4.2, mx1-9.8, 214.1, 225, -30.2, big=(mx0+5, mx1-5, 54.6, 66.4)); box('gold', mx0-.6, mx1+.6, -30.8, -29.6, 68.4, 69.8); box('gold', mx0-.6, mx1+.6, -30.8, -29.6, 51.4, 52.6)
    for q in (cx-70, cx+70): tube('gold', [(q, -28, 69), (q, -1, 96)], .5, 5)
    bulbs([(mx0+2+(mx1-mx0-4)*i/50, -30.8, z) for i in range(51) for z in (53.4, 67.6)]); bulbs([(mx0+8+i*12, y, 51.6) for i in range(16) for y in (-26, -18, -10)], .9)
    area(cx, -31.5, 60, 180, 12, 110, (1, .80, .52), 90); area(cx, -15, 51, 186, 26, 120, (1, .72, .40), 0)
    art('shopw', x0+28, x0+216, 229, 279.4, -.8, big=(x0+28, x0+216, 0, 52)); box('trim', x0+26, x0+218, -9, 0, 0, 1.8); box('trim', x0, x0+24, -1.4, .4, 0, 7); box('trim', x1-24, x1, -1.4, .4, 0, 7)
    for px in (x0+28, x0+72, x0+172, x0+216): box('gold', px-1, px+1, -2.6, 0, 1.8, 52)
    sconce(x0+12, 25); sconce(x1-12, 25)
def tree(x, y, h, seed, m='leafT', n=11000, spread=1.0, lean=0):
    q = random.Random(seed); tips = []
    def grow(p, d, L, r, k):
        P = [p]
        for i in range(4):
            d = [d[0]+q.gauss(0, .13), d[1]+q.gauss(0, .13), d[2]+q.gauss(.02, .08)]; s = math.sqrt(sum(a*a for a in d)); d = [a/s for a in d]; P.append(tuple(a+b*L/4 for a, b in zip(P[-1], d)))
        for i in range(4): tube('bark', P[i:i+2], r*(1-.09*i), 7 if k < 3 else 4)
        if k >= 3: tips.extend(P[1:])
        if k < 6:
            for i in range(3 if k < 3 else 2):
                a = q.random()*math.tau; t = q.uniform(.45, .95)*spread; e = [d[0]+math.cos(a)*t, d[1]+math.sin(a)*t, d[2]*.8+.12]; grow(P[-1] if i else P[3], e, L*q.uniform(.62, .82), r*.62, k+1)
    grow((x, y, 0), [lean, 0, 1], h*.34, h*.026, 0)
    for i in range(n): t = q.choice(tips); leaf(m if q.random() < .8 else m+'2', *[a+q.gauss(0, h*.022) for a in t], q.uniform(1.2, 2.3))
def rails(x0, x1, gate=None):
    x = x0+1
    while x < x1:
        if not gate or abs(x-gate) > 12: cyl('iron', x, -1, 0, 21, .45, n=5); cyl('gold', x, -1, 21, 24.4, .8, .05, 5)
        x += 4
    for a, c in (((x0, x1),) if not gate else ((x0, gate-12), (gate+12, x1))): box('iron', a, c, -1.5, -.5, 17, 18); box('iron', a, c, -1.5, -.5, 3, 4)
def pier(x): box('trim', x-3, x+3, -4, 2, 0, 25); box('trim', x-4, x+4, -5, 3, 25, 27); ball('trim', x, -1, 29.5, 3, 10)
def flower(x, y, z, n=40, w=4, h=9):
    for i in range(n): leaf('leafG' if i % 3 == 0 else cb.choice(('bloom', 'bloomY', 'bloomW')), x+cb.gauss(0, w*.55), y+cb.gauss(0, 1.8), z+cb.random()*h, 1.3)

GC, NC = ('clothG', 'clothC'), ('clothP', 'clothC')
if BLK == 0:
    b = H(x0=0, x1=156, top=126, seed=3, mat='brick', roof='mansard', rh=28, lit=.42, boxes=True, chim=(6, 136)); shop(b, 'navy', (128, 14))
    b = H(x0=156, x1=318, top=118, seed=5, mat='stone', roof='flat', balus=True, lit=.5, arch=True, shopH=64, balcony=0, order=True); cafe(161, 313, 'green', GC)
    alley(318, 340, 120); cinema(340)
    b = H(x0=584, x1=712, top=140, seed=13, mat='brickD2', roof='flat', lit=.34, chim=(596,), shut='black'); shop(b, 'black', None, shut=True)
    for dx, dz in ((-4, 0), (4, 0), (0, -6)): ball('gold', 605+dx, -9, 72+dz, 2.6, 10)
    tube('gold', [(594, 0, 66), (594, -2, 78), (605, -9, 78)], .5)
    rails(712, 834); pier(714); pier(832); art('plate', 737.5, 819, 233, 249.5, -3); box('lawn', 712, 834, 2, 90, -1, .5); tree(738, 22, 128, 4); tree(806, 30, 136, 9); tree(772, 66, 120, 15, n=8000)
    cyl('iron', 777, 14, 0, 60, .8, .6, 8); ball('elven', 777, 14, 62.4, 2.4, 10); lamp(777, 14, 62, 20, CYAN, 2.4)
    b = H(x0=834, x1=1000, top=124, seed=17, mat='stone2', roof='mansard', rh=26, lit=.42, gild=True, boxes=True, chim=(840, 976)); shop(b, 'green', (846, 14), awn=GC)
    b = H(x0=1000, x1=1166, top=102, seed=21, mat='brickR', roof='flat', floors=3, lit=.4, chim=(1010,), shut='green'); shop(b, 'navy', (1138, 15)); lamp(1145, -10, 72, 6, (1, .2, .25), 2)
    for k in range(-3, 4): tube('neon', [(1145, -6, 67), (1145+k*1.6, -6, 73-abs(k)*.5)], .4, 5)
    alley(1166, 1188, 104)
    # the Hotel Argent: a rusticated ground floor, tall arched lights, a canopy on gilt rods, its banners
    b = H(x0=1188, x1=1404, top=82, seed=29, mat='stone', roof='mansard', rh=32, floors=3, lit=.55, dorm=34, shopH=70, gild=True, chim=(1196, 1380), cols=6); cx = 1296
    pane('stoneR', 1188, 1404, -.25, 0, 73)
    for ax in (1200, 1232, 1338, 1370):
        art('shopw', ax, ax+22, 221, 270, -.4); box('trim', ax-2.4, ax+24.4, -3.4, 0, 7.6, 10); area(ax+11, -1.4, 34, 20, 44, 14, WARM, 82)
        for q in (ax-2, ax+21.6): box('trim', q, q+2.4, -2.6, 0, 10, 48)
        for i in range(10): t0, t1 = math.pi*i/10, math.pi*(i+1)/10; tube('trim', [(ax+11+12*math.cos(t0), -1.4, 48+12*math.sin(t0)), (ax+11+12*math.cos(t1), -1.4, 48+12*math.sin(t1))], 1.5, 6)
    art('shopw', cx-20, cx+20, 221, 279.4, -.6); box('gold', cx-21.4, cx-20, -2.4, 0, 0, 58); box('gold', cx+20, cx+21.4, -2.4, 0, 0, 58); box('trim', cx-30, cx+30, -9, 0, 0, 1.8)
    box('black', cx-56, cx+56, -26, 0, 42, 56); art('sign', cx-60, cx+52, 226.4, 240.4, -26.3, big=(cx-55, cx+55, 42.6, 55.6)); box('gold', cx-56.6, cx+56.6, -26.8, -25.6, 55.6, 56.8); box('gold', cx-56.6, cx+56.6, -26.8, -25.6, 41.2, 42.4); bulbs([(cx-53+i*5.05, -25, 41.4) for i in range(22)]); area(cx, -13, 40.8, 104, 22, 60, WARM, 0)
    for s in (-1, 1): tube('gold', [(cx+s*42, -24, 56), (cx+s*42, -1, 84)], .6, 5)
    for bx in (1258, 1326): art('flat2', bx, bx+8, 96, 156, -4); box('gold', bx-1, bx+9, -4.6, -3.6, 184, 185.2)
    for q in (cx-34, cx+34): cyl('timber', q, -8, 0, 7, 3.2, 4, 10); [leaf('leafG', q+cb.gauss(0, 2.4), -8+cb.gauss(0, 2.4), 13+cb.gauss(0, 3), 1.2) for i in range(260)]
    b = H(x0=1404, x1=1560, top=134, seed=31, mat='brickR', roof='gable', lit=.4); shop(b, 'navy', (1418, 14)); art('shopw', 1441, 1447, 237, 265, -6); cyl('gold', 1444, -4, 42, 45, 3.2, n=10); cyl('gold', 1444, -4, 13, 15.6, 3.2, n=10)
    FL = [('table', 190), ('table', 284), ('board', 236)]
elif BLK == 1:
    b = H(x0=0, x1=150, top=120, seed=41, mat='brickR', roof='flat', lit=.36, boxes=True, shut='green'); shop(b, 'green', (122, 14), awn=GC)
    b = H(x0=150, x1=330, top=96, seed=43, mat='stone2', roof='mansard', rh=30, floors=3, lit=.44, gild=True, chim=(156, 310)); shop(b, 'navy', (162, 14))
    tube('gold', [(322, 0, 62), (322, -7, 74), (312, -7, 74)], .5); cyl('gold', 312, -7, 64, 71, 2.4, 5, 12); tube('gold', [(313, -7, 69), (317, -7, 77)], .8, 6)
    alley(330, 350, 100)
    # the Bank of the Towers: a portico of four fluted columns under a pediment
    x0, x1, cx, top = 350, 560, 455, 182; pane('stoneR', x0, x1, 0, 0, top)
    for a in (x0, x1): quad('stoneR', (a*U, 0, 0), (a*U, 6, 0), (a*U, 6, top*U), (a*U, 0, top*U))
    for i in range(4):
        px = x0+18+i*58; cyl('trim', px, -13, 14, top-32, 6.4, 5.5, 20); [cyl('trimD', px+6.3*math.cos(t), -13+6.3*math.sin(t), 17, top-35, .55, .5, 5) for t in [k/14*math.tau for k in range(14)]]; box('trim', px-8.6, px+8.6, -21.6, -4.4, 8, 14); box('trim', px-8.6, px+8.6, -21.6, -4.4, top-32, top-28); cyl('trim', px, -13, top-36, top-32, 6, 8, 16)
        box('trim', px-7, px+7, -2, .4, 8, top-28)
    box('trim', x0-4, x1+4, -22, 4, top-28, top-6); art('signS', x0, x1, 105, 121, -22.3); box('trim', x0-7, x1+7, -26, 4, top-6, top); [box('trim', x0-4+k*6, x0-1+k*6, -24.6, -22, top-9, top-6) for k in range(36)]
    quad('stoneR', ((x0-4)*U, -2.0, top*U), ((x1+4)*U, -2.0, top*U), (cx*U, -2.0, (top+26)*U), (cx*U, -2.0, (top+26)*U))
    for s in (x0-8, x1+8): 
        for zz, th, yy in ((0, 3.4, -2.6), (3.4, 2, -2.9)): quad('trim', (s*U, yy, (top+zz)*U), (cx*U, yy, (top+28+zz)*U), (cx*U, yy, (top+28+zz+th)*U), (s*U, yy, (top+zz+th)*U)); quad('trim', (s*U, yy, (top+zz+th)*U), (cx*U, yy, (top+28+zz+th)*U), (cx*U, .4, (top+28+zz+th)*U), (s*U, .4, (top+zz+th)*U))
    tube('gold', [(cx+7*math.cos(t), -21, top+10+7*math.sin(t)) for t in [k*math.tau/20 for k in range(21)]], .7, 6); box('gold', cx-3, cx-1.6, -21, -20, top+5, top+15); box('gold', cx+1.6, cx+3, -21, -20, top+5, top+15); box('gold', cx-3, cx+3, -21, -20, top+9.4, top+10.8)
    art('flat', cx-13, cx+13, 224, 270, -.6, big=(cx-14, cx+14, 6, 56)); box('trim', cx-19, cx-14, -3, 0, 6, 60); box('trim', cx+14, cx+19, -3, 0, 6, 60); box('trim', cx-21, cx+21, -4, 0, 58, 64)
    for q in (cx-23, cx+23): sconce(q, 40, y=-4, p=26)
    for i in range(3): box('trim', x0+6-i*4, x1-6+i*4, -24-i*5, 0, 5.4-i*2.6, 8-i*2.6)
    area(cx, -12, top-30, 190, 16, 46, AMB, 0)
    b = H(x0=560, x1=700, top=132, seed=47, mat='brickR', roof='gable', lit=.4, shut='oxblood'); shop(b, 'oxblood', (572, 14))
    # Kestrel Gardens
    x0, x1, cx = 700, 846, 773; box('lawn', x0, x1, 2, 90, -1, .5); box('hedge', x0, x1, 26, 34, 0, 60)
    for i in range(9000): leaf('leafG' if cb.random() < .8 else 'leafT', x0+cb.random()*(x1-x0), 26-cb.random()*2.4, cb.random()**.8*63, 1.5)
    rails(x0, x1, cx); pier(cx-12); pier(cx+12); art('plate', cx-56.5, cx+56.5, 225, 238, -3); box('iron', cx-58, cx+58, -2.8, -1.8, 41, 56); cyl('iron', cx-50, -2, 0, 42, .8, n=6); cyl('iron', cx+50, -2, 0, 42, .8, n=6)
    tree(724, 20, 124, 23); tree(774, 46, 146, 27); tree(824, 22, 126, 31, n=9000); cyl('iron', 806, 12, 0, 40, .9, .7, 8); cyl('flame', 806, 12, 41, 49, 2.0, 3.0, 6); cyl('iron', 806, 12, 49, 52, 3.6, .5, 6); LIGHTS.append(('P', 806, 8, 45, 60, AMB, 2)); box('timber', 734, 752, 10, 14, 5, 6.4); box('timber', 734, 752, 14, 15, 7, 11)
    b = H(x0=846, x1=1010, top=110, seed=49, mat='stone', roof='flat', balus=True, lit=.42, arch=True, order=True); shop(b, 'black', (982, 14)); tube('gold', [(854, 0, 62), (854, -6, 74), (864, -6, 74)], .5); cyl('gold', 868, -7, 67.6, 68, 0.1, n=3)
    for r_, m_ in ((6.4, 'gold'), (5, 'glowp')):
        for i in range(20): t0, t1 = i/20*math.tau, (i+1)/20*math.tau; y = -.70 if m_ == 'gold' else -.74; quad(m_, (86.8, y, 7.4), (86.8+r_*U*math.cos(t0), y, 7.4+r_*U*math.sin(t0)), (86.8+r_*U*math.cos(t1), y, 7.4+r_*U*math.sin(t1)), (86.8, y, 7.4))
    b = H(x0=1010, x1=1180, top=118, seed=51, mat='brickD2', roof='mansard', rh=28, lit=.45, boxes=True, chim=(1016, 1160)); cafe(1015, 1175, 'navy', None, 58)
    alley(1180, 1200, 112)
    b = H(x0=1200, x1=1400, top=100, seed=53, mat='stone2', roof='flat', floors=3, lit=.4, gild=True, chim=(1210, 1380), cols=5); shop(b, 'black', (1212, 14))
    b = H(x0=1400, x1=1560, top=130, seed=55, mat='brick', roof='gable', lit=.36, shut='navy'); shop(b, 'timber', None, shut=True)
    FL = [('bucket', 26), ('bucket', 50), ('bucket', 74), ('bucket', 118), ('board', 1096)]
elif BLK == 2:
    b = H(x0=0, x1=170, top=116, seed=61, mat='stone', roof='mansard', rh=28, lit=.45, chim=(6, 150)); shop(b, 'oxblood', (142, 15)); lamp(72, -12, 34, 10, (1, .55, .12), 6)
    b = H(x0=170, x1=300, top=128, seed=63, mat='brickD2', roof='flat', lit=.4, chim=(180,), shut='black'); shop(b, 'navy', (182, 14))
    # the building site: a hoarding thick with bills, the scaffold standing up behind it
    x0, x1 = 300, 430; art('flat2', x0, x1, 208, 279.6, -.6); box('timber', x0, x1, -1.6, 0, 71, 73.4); box('timber', x0, x1, -.4, 2, 0, 71)
    for y in (12, 30):
        for i in range(6): cyl('iron', x0+8+i*23, y, 0, 158, .9, n=6)
        for k in range(4): tube('iron', [(x0+2, y, 84+k*24), (x1-2, y, 84+k*24)], .7, 5)
    for k in range(3): box('timber', x0+4, x1-6, 12, 30, 85+k*24, 86.6+k*24)
    tube('iron', [(x0+8, 11, 84), (x0+54, 11, 156)], .6, 5); tube('iron', [(x0+123, 11, 84), (x0+77, 11, 156)], .6, 5)
    for i in range(12):
        a, c = x0+34+i*4.6, x0+38.6+i*4.6; f = lambda x: 10.4+1.6*math.sin(x*.55); quad('tarp', (a*U, f(a)*U, (80+2*math.sin(a*.3))*U), (c*U, f(c)*U, (80+2*math.sin(c*.3))*U), (c*U, f(c)*U, 13.2), (a*U, f(a)*U, 13.2))
    ball('red', 422, -3, 77, 1.8, 8); lamp(422, -7, 78, 14, (1, .12, .06), 2); box('glowp', 330, 334, 26, 28, 126, 130); lamp(332, 20, 126, 30, AMB, 2)
    # the chapel of the Lamp: buttressed grey stone, its rose lit from within
    x0, x1, cx, top = 430, 640, 535, 176; pane('stoneG', x0, x1, 0, 0, top); quad('stoneG', (x0*U, 0, top*U), (x1*U, 0, top*U), (cx*U, 0, (top+40)*U), (cx*U, 0, (top+40)*U))
    for a in (x0, x1): quad('stoneG', (a*U, 0, 0), (a*U, 6, 0), (a*U, 6, top*U), (a*U, 0, top*U)); quad('slate', (a*U, -.4, (top-2)*U), (cx*U, -.4, (top+42)*U), (cx*U, 7, (top+42)*U), (a*U, 7, (top-2)*U)); s = 1 if a == x0 else -1; tube('trim', [(a-s*3, -3, top-2), (cx, -3, top+42)], 2.4, 6)
    for q in (x0, x1-12): box('stoneG', q, q+12, -12, 0, 0, 96); box('trim', q-1, q+13, -13, 0, 96, 99); box('stoneG', q+1, q+11, -7, 0, 99, 150); box('trim', q, q+12, -8, 0, 150, 153); cyl('trim', q+6, -3, 153, 178, 3.4, .3, 8)
    for q in (x0+32, x1-32):                          # a lancet either side
        box('trim', q-9, q-6.6, -2.4, 0, 60, 118); box('trim', q+6.6, q+9, -2.4, 0, 60, 118); box('trim', q-10, q+10, -3, 0, 57, 60); pane('lancet', q-6.6, q+6.6, -.5, 60, 126)
        for i in range(8): t0, t1 = math.pi*i/8, math.pi*(i+1)/8; P = [(q+8*math.cos(t), 118+13*math.sin(t)) for t in (t0, t1)]; tube('trim', [(P[0][0], -1.4, P[0][1]), (P[1][0], -1.4, P[1][1])], 1.3, 6); quad('stoneG', (P[0][0]*U, -.08, P[0][1]*U), (P[1][0]*U, -.08, P[1][1]*U), (P[1][0]*U, -.08, 13.4), (P[0][0]*U, -.08, 13.4))
        for z in (76, 92, 108): box('iron', q-6.6, q+6.6, -.9, -.5, z, z+.8)
        box('iron', q-.4, q+.4, -.9, -.5, 60, 126); area(q, -3, 92, 12, 56, 6, (1, .62, .34))
    n = 48
    for i in range(n):
        t0, t1 = i/n*math.tau, (i+1)/n*math.tau; f = lambda r, t: ((cx+r*math.cos(t))*U, -.30, (136+r*math.sin(t))*U); g = lambda r, t: ((cx+r*math.cos(t))/1560, 1-((144-r*math.sin(t))-40)/250); c0 = ((cx)*U, -.30, 13.6); quad('rose', c0, f(30, t0), f(30, t1), c0, [(cx/1560, 1-104/250), g(30, t0), g(30, t1), (cx/1560, 1-104/250)])
    for r_, w_, y in ((33.4, 2.8, -3), (37.6, 1.6, -2)): tube('trim', [(cx+r_*math.cos(t), y, 136+r_*math.sin(t)) for t in [i/40*math.tau for i in range(41)]], w_, 7)
    area(cx, -6, 136, 44, 44, 40, (1, .56, .42)); art('flat', cx-18, cx+18, 214, 279.6, -.8, big=(cx-20, cx+20, 0, 68))
    for r_ in (0, 4, 8): 
        P = [(cx-20-r_*.7, -2-r_*.4, 0), (cx-20-r_*.7, -2-r_*.4, 40)]+[(cx+(-20-r_*.7)*math.cos(t), -2-r_*.4, 40+(30+r_*.8)*math.sin(t)) for t in [i/10*math.pi for i in range(11)]]+[(cx+20+r_*.7, -2-r_*.4, 0)]; tube('trim', P, 1.7, 6)
    sconce(cx, 80, p=20); [box('trim', cx-26-i*5, cx+26+i*5, -8-i*5, 0, 4-i*2, 6-i*2) for i in range(3)]; box('gold', cx-.9, cx+.9, -1, .6, top+42, top+60); box('gold', cx-5.4, cx+5.4, -1, .6, top+51, top+52.8)
    b = H(x0=640, x1=790, top=104, seed=67, mat='brickR', roof='flat', floors=3, lit=.42, chim=(770,), boxes=True); shop(b, 'black', (762, 14), awn=NC)
    alley(790, 812, 108); cinema(812)
    b = H(x0=1056, x1=1220, top=122, seed=71, mat='stone2', roof='mansard', rh=26, lit=.4, boxes=True, chim=(1062, 1200), shut='green'); shop(b, 'green', None, shut=True)
    b = H(x0=1220, x1=1400, top=96, seed=73, mat='stone', roof='flat', balus=True, lit=.52, arch=True, balcony=0, order=True, cols=5); shop(b, 'oxblood', (1234, 15), awn=('clothR', 'clothR2'))
    b = H(x0=1400, x1=1560, top=134, seed=75, mat='brick', roof='gable', lit=.36); shop(b, 'timber', (1412, 14))
    FL = [('table', 1262), ('table', 1356), ('board', 1310)]
if BLK < 3:
    for a, c in ((-140, -.5), (1560.5, 1700)):      # (something to stand beside the ends, for the light and the road)
        pane('brick', a, c, 0, 0, 150); [pane('winL', a+12+i*44, a+36+i*44, -.6, 12, 44, [(i/8+.003, .753), ((i+1)/8-.003, .753), ((i+1)/8-.003, .997), (i/8+.003, .997)]) for i in range(3)]
    # what stands out on the flags
    GRP = 'flags'
    for k, x in FL:
        y = -15
        if k == 'table':
            cyl('trim', x, y, 14, 15, 8, n=16); cyl('iron', x, y, 0, 14, .9, n=6); cyl('iron', x, y, 0, 1, 4.6, n=10); ball('elven', x, y, 17, .9, 6)
            for s in (-1, 1):
                q = x+s*14; box('iron', q-4, q+4, y-4, y+4, 8.6, 9.6); [cyl('iron', q+a*3.4, y+c*3.4, 0, 9, .5, n=5) for a in (-1, 1) for c in (-1, 1)]; tube('iron', [(q+s*3.6, y-3.4, 9), (q+s*4.4, y-3.4, 20), (q+s*4.4, y+3.4, 20), (q+s*3.6, y+3.4, 9)], .55, 5); box('iron', q+s*4-.5, q+s*4+.5, y-3, y+3, 15, 17)
        elif k == 'board': box('timber', x-6.4, x+6.4, y-1, y, 0, 19); art('flat2', x-5.4, x+5.4, 271.6, 288, y-1.2, big=(x-5.4, x+5.4, 2, 18))
        else: cyl('lead', x, y, 0, 8.6, 3.2, 4.4, 12); flower(x, y, 9, 90, 5, 9)
    # the lamps: iron posts wound with the gold vine
    GRP = 'posts'
    for lx in [-130]+LAMPX+[1690]:
        y = -28; box('iron', lx-5.5, lx+5.5, y-5.5, y+5.5, 0, 3); cyl('iron', lx, y, 3, 14, 4.6, 3.4, 10); cyl('gold', lx, y, 13.4, 14.4, 4.2, n=10); cyl('iron', lx, y, 14, 16, 4, n=10); cyl('iron', lx, y, 16, 142, 2.1, 1.5, 10); cyl('gold', lx, y, 60, 62, 2.7, n=10); ball('iron', lx, y, 145, 2.4, 8); cyl('gold', lx, y, 147, 151, 1, .1, 6)
        A = [(lx+16*t, y, 141+9*math.sin(t*math.pi*.62)) for t in [i/10 for i in range(11)]]; tube('iron', A, 1.0, 7)
        S = [(lx+5+4*math.cos(t)*(1-t/9), y, 136+4*math.sin(t)*(1-t/9)) for t in [i*.35 for i in range(18)]]; tube('gold', S, .5, 5)
        for a0, w0, st, th in ((.21, 3.3, .52, .62), (-.13, 3.1, .5, .46)): tube('gold', [(lx+(w0-.6*i/236)*math.cos(i*a0), y+(w0-.6*i/236)*math.sin(i*a0), 14+i*st) for i in range(236)], th, 5)
        q = random.Random(lx)
        for i in range(170): t = q.random()*122; a = q.random()*math.tau; leaf('gold', lx+3.9*math.cos(a), y+3.9*math.sin(a), 15+t, q.uniform(1.3, 2.4))
        hx, hz = lx+16, 134; cyl('iron', hx, y, hz+8.6, hz+13.5, 6.2, .8, 6); cyl('gold', hx, y, hz+13.5, hz+17, .8, .1, 6); cyl('iron', hx, y, hz-7, hz-4.8, 3.6, 4, 6); cyl('flame', hx, y, hz-4.6, hz+8.4, 3.5, 5.2, 6)
        for i in range(6): a = i/6*math.tau; tube('iron', [(hx+3.8*math.cos(a), y+3.8*math.sin(a), hz-4.8), (hx+5.6*math.cos(a), y+5.6*math.sin(a), hz+8.6)], .35, 4)
        LIGHTS.append(('P', hx, y, hz, 820, AMB, 4))
    for lx in range(-60, 1700, 260): LIGHTS.append(('P', lx, -290, 150, 3000, (1, .66, .34), 6))
    GRP = 'ground'
    def gnd(y0, y1, z):
        X0, X1, DD = -14., 170., 37.; quad('ground', (X0, y0, z), (X1, y0, z), (X1, y1, z), (X0, y1, z), [(X0/156, 1+y0/DD), (X1/156, 1+y0/DD), (X1/156, 1+y1/DD), (X0/156, 1+y1/DD)])
    gnd(-3.8, .4, 0); gnd(-26, -3.8, -.7); gnd(-37, -26, 0); box('kerb', -140, 1700, -38.6, -36.4, -7, .25); box('kerb', -140, 1700, -261.6, -258, -7, .3)
else:
    # our own pavement, lit only from across the road, and the things along its edge, each on its own
    GRP = 'kerb'
    quad('ground', (-20, -52, 0), (137, -52, 0), (137, -26, 0), (-20, -26, 0), [(-20/117, 0), (137/117, 0), (137/117, 1), (-20/117, 1)]); box('kerb', -200, 1370, -261.6, -258.4, -7, .3); quad('dark', (-20, -26, -.7), (137, -26, -.7), (137, -3, -.7), (-20, -3, -.7))
    for i in range(-1, 7): LIGHTS.append(('P', i*234+60, -28, 134, 1500, AMB, 4))
    if WHAT == 'near':
        GRP = 'near'; y = -272
        x = 40; cyl('iron', x, y, 0, 24, 4.4, 3.4, 16); cyl('gold', x, y, 20, 21.6, 3.9, n=16); cyl('gold', x, y, 5, 6.4, 4.6, n=16); cyl('iron', x, y, 0, 3, 5.4, n=16); tube('gold', [(x+3*math.cos(t), y, 24+7*math.sin(t)) for t in [i*math.pi/12 for i in range(13)]], .8, 6)
        x = 120; cyl('pillar', x, y, 3, 33, 7.4, n=24); cyl('iron', x, y, 0, 3, 8.6, n=24); cyl('pillar', x, y, 33, 38, 8.6, 3, 24); cyl('gold', x, y, 32.4, 33.8, 8.7, n=24); ball('gold', x, y, 39.4, 1.7, 10); box('dark', x-4.4, x+4.4, y-7.6, y-6, 27, 28.6); box('trim', x-3, x+3, y-7.6, y-7, 11, 15); tube('gold', [(x+2*math.cos(t), y-7.5, 20+2*math.sin(t)) for t in [i*math.tau/12 for i in range(13)]], .5, 5)
        x = 200; box('iron', x-5, x+5, y-5, y+5, 0, 6); cyl('iron', x, y, 6, 12, 3.4, 2, 10); cyl('iron', x, y, 12, 35, 1.8, n=8); tube('gold', [(x+2.6*math.cos(i*.4), y+2.6*math.sin(i*.4), 12+i*.3) for i in range(74)], .5, 5); [leaf('gold', x+3*math.cos(i*2.4), y+3*math.sin(i*2.4), 13+i*.42, 1.3) for i in range(48)]
        cyl('iron', x, y, 33, 35, 4.4, n=6); cyl('flame', x, y, 35, 44, 3.6, 4.4, 6); cyl('iron', x, y, 44, 48.6, 5.8, .6, 6); cyl('gold', x, y, 48.6, 51.6, .7, .1, 6); LIGHTS.append(('P', x, y, 40, 130, AMB, 3))
        x = 290
        for q in (x-15, x+13): box('iron', q, q+2.4, y-5, y+5, 0, 11); box('iron', q, q+2.2, y-6, y-5, 11, 22)
        for a, c, z in ((-6, -4, 11), (-3, -1, 11), (0, 2, 11), (3, 5, 11)): box('bench', x-18, x+18, y+a, y+c, z, z+1.4)
        for z in (14, 17.6, 21): box('bench', x-17, x+17, y-6.6, y-5.6, z, z+2.4)
        x = 380; cyl('pillar', x, y, 2, 15, 3.4, n=14); box('pillar', x-5.4, x+5.4, y-2, y+2, 7, 10); cyl('gold', x, y, 15, 19.6, 4, 1.2, 14); cyl('iron', x, y, 0, 2, 5, n=14)
        LIGHTS.append(('A', 220, -330, 60, 900, (1, .7, .45), (420, 60, 80)))
