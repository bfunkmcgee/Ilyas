#!/usr/bin/env python3
"""The maps that say what of a place's picture moves, and how much (envx/env_motion.js reads them; the README beside this says how).

    python3 maps.py <folder of still layers> <envx/art_motion.js> [folder for looking]

A still layer is <id>.png, the place's whole painted layer (RC: x -150 to 1130, y -90 to 870) at two pixels a unit, taken from the page
(layers.js, beside this). Everything here is in the world's units. Each place has two small maps of three channels, one over the other:

    lean   what bends in the wind, from its root (0) to its tip (1): crops, grass, plants, pans on a rail, a lamp on its chain
    drift  what goes by without end: cloud, fog
    wet    what the water holds: a wet floor's reflections, a puddle, the sea, the tank
    glow   light that breathes: a lamp's halo, a fire's edge, a sign
    star   points of light that twinkle: a city's windows far off, bottles, brass
    cloth  what hangs and stirs on its own: curtains, wires, papers
"""
import base64
import io
import json
import os
import sys

import cv2
import numpy as np
from PIL import Image

X0, Y0, W, H = -150, -90, 1280, 960
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
xx += X0 + .5
yy += Y0 + .5


def poly(pts, blur=0.):
    m = np.zeros((H, W), np.uint8)
    cv2.fillPoly(m, [np.array([[(x - X0) * 16, (y - Y0) * 16] for x, y in pts], np.int32)], 255, cv2.LINE_AA, 4)
    m = m.astype(np.float32) / 255
    return cv2.GaussianBlur(m, (0, 0), blur) if blur else m


def box(x0, y0, x1, y1, blur=0.):
    return poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], blur)


def disc(x, y, rx, ry=None, soft=.5):
    r = np.hypot((xx - x) / rx, (yy - y) / (ry or rx))
    return np.clip((1 - r) / soft, 0, 1) ** 1.0


def line(pts, w, blur=0.):
    m = np.zeros((H, W), np.uint8)
    cv2.polylines(m, [np.array([[(x - X0) * 16, (y - Y0) * 16] for x, y in pts], np.int32)], False, 255, int(max(1, w)), cv2.LINE_AA, 4)
    m = m.astype(np.float32) / 255
    return cv2.GaussianBlur(m, (0, 0), blur) if blur else m


def ss(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def up(root, tip, p=1.4):
    """how far up from its root (a height, or a function of x) toward its tip"""
    return np.clip((root - yy) / np.maximum(1, root - tip), 0, 1) ** p


def curve(pts):
    xs, ys = zip(*pts)
    return np.interp(xx, xs, ys).astype(np.float32)


class Place:
    def __init__(self, folder, name):
        im = Image.open(os.path.join(folder, name + '.png')).convert('RGB')
        self.im = np.asarray(im.resize((W, H), Image.LANCZOS))
        self.f = self.im.astype(np.float32) / 255
        self.lum = cv2.GaussianBlur(self.f @ np.array([.2126, .7152, .0722], np.float32), (0, 0), .8)
        self.max = self.f.max(2)
        self.hsv = cv2.cvtColor(self.im, cv2.COLOR_RGB2HSV)
        # (points of light alone: what an opening four units round takes away. A plain blur in its place took the clear sky beside a
        # window's dark bar for one, and it twinkled in squares)
        self.pt = np.clip((self.max - cv2.morphologyEx(self.max, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))) - .05) / .16, 0, 1)
        z = lambda: np.zeros((H, W), np.float32)
        self.lean, self.drift, self.wet, self.glow, self.star, self.cloth = z(), z(), z(), z(), z(), z()

    def cut(self, sure, maybe, never, it=4):
        """the part of `maybe` that is of a kind with `sure` (grabCut), its edge kept to the picture's"""
        g = np.full((H, W), cv2.GC_BGD, np.uint8)
        g[maybe > .5] = cv2.GC_PR_FGD
        g[sure > .5] = cv2.GC_FGD
        g[never > .5] = cv2.GC_BGD
        cv2.grabCut(cv2.cvtColor(self.im, cv2.COLOR_RGB2BGR), g, None, np.zeros((1, 65)), np.zeros((1, 65)), it, cv2.GC_INIT_WITH_MASK)
        return ((g == 1) | (g == 3)).astype(np.float32)

    def pack(self):
        q = lambda *c: np.dstack([np.clip(v, 0, 1) for v in c])
        a, b = q(self.lean, self.drift, self.wet), q(self.glow, self.star, self.cloth)
        o = np.vstack([cv2.resize(m, (W // 2, H // 2), interpolation=cv2.INTER_AREA) for m in (a, b)])
        return Image.fromarray((o * 255 + .5).astype(np.uint8))


def soft(m, r):
    return cv2.GaussianBlur(m, (0, 0), r)


def shrink(m, r):
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
    return cv2.erode(m, k)


def grow(m, r):
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
    return cv2.dilate(m, k)


def topfade(y=-90, h=50):
    """nothing drifts at the layer's top row: a view above it is filled from that row"""
    return ss(y + 4, y + h, yy)


# ---------- the places ----------
def field(P):
    # the sky, round the towers, the poles and the wires
    corn = curve([(-150, 150), (60, 150), (200, 150), (330, 165), (390, 205), (450, 215), (1130, 215)])
    sure = (yy < 20) & ~((xx > 505) & (xx < 660)) | (yy < 95) & (xx > 700) | (yy < 100) & (xx < 480)
    never = (yy > corn) | (box(436, 180, 580, 230) > .5) | (disc(606, 47, 46, 11, .1) > 0)
    sky = P.cut(sure.astype(np.float32), (yy < corn).astype(np.float32), never.astype(np.float32))
    # (the green towers and the family's, whatever the cut thought of the haze on them)
    h, s = P.hsv[..., 0], P.hsv[..., 1]
    green = ((h > 74) & (h < 98) & (s > 70) & (yy > -10)).astype(np.float32)
    sky *= 1 - grow(green, 2)
    wires = line([(-150, 110), (0, 130), (150, 150), (300, 161), (360, 160), (430, 153), (560, 172), (700, 190), (850, 203), (890, 207)], 3)
    sky *= 1 - grow(wires, 3)
    for px in (386, 429):
        sky *= 1 - box(px - 5, 130, px + 5, 300)
    # (the family's tower whole, its dark side too, and the thin masts on the far ones)
    sky *= 1 - poly([(570, 44), (632, 44), (644, 215), (548, 215)])
    for px in (674, 716, 746, 764, 826, 867, 962, 1048, 1100):
        sky *= 1 - box(px - 5, 84, px + 5, 215)
    sky = soft(shrink(sky, 5), 2)
    P.drift = sky * topfade() * (1 - disc(131, 70, 34, soft=.5)) * (.45 + .55 * (1 - ss(-40, 190, yy)))
    # the crops: the tall green one on the left, the pale one across
    root = np.where(xx < 392, 300, 288)
    left = poly([(-150, 128), (330, 128), (392, 190), (392, 305), (-150, 305)], 5)
    right = poly([(445, 200), (640, 196), (700, 206), (800, 208), (800, 296), (445, 296)], 4)
    rr = poly([(1008, 210), (1130, 210), (1130, 296), (1008, 296)], 4)
    lean = np.maximum(left * up(np.full_like(xx, 268), 150, 1.1), np.maximum(right, rr) * up(np.full_like(xx, 264), 212, 1) * ss(-2, 17, yy - curve([(445, 234), (472, 229), (500, 219), (540, 213), (640, 209), (700, 212), (1130, 212)])))
    # (they bend from the fence's top up: the posts in front of them stand)
    lean *= 1 - np.maximum(box(380, 120, 392, 310, 1.5), box(424, 130, 434, 310, 1.5))
    lean *= 1 - soft(grow(green * (yy < 235), 1), 1.5) * .9
    lean *= 1 - box(440, 170, 566, 214, 3)
    # the palms far off, and the grass on this side of the track
    lean = np.maximum(lean, .45 * box(588, 172, 640, 198, 4) * up(np.full_like(xx, 204), 172, 1))
    lean = np.maximum(lean, .55 * box(340, 170, 380, 205, 5))
    grass = poly([(-150, 398), (-40, 395), (60, 432), (150, 408), (225, 408), (190, 470), (110, 500), (-150, 515)], 9)
    gh = np.clip((500 - yy) / 90, 0, 1)
    lean = np.maximum(lean, .22 * grass * gh)
    lean = np.maximum(lean, .16 * poly([(800, 430), (1000, 400), (1070, 425), (1060, 480), (800, 492)], 9))
    lean = np.maximum(lean, .1 * poly([(-150, 318), (40, 318), (40, 385), (-150, 380)], 8))
    lean *= 1 - .9 * box(108, 262, 366, 392, 3) * (1 - box(128, 262, 246, 300)) * (yy > 268)
    P.lean = lean * (1 - .85 * soft(grow(wires, 3), 2))
    P.cloth = soft(grow(wires, 4), 2) * (1 - box(376, 120, 434, 300, 6)) * ss(-150, -60, xx)
    # the truck's lamps and the light they throw
    P.glow = np.maximum(.8 * disc(762, 288, 90, 50, 1), .55 * poly([(480, 315), (750, 285), (765, 300), (765, 340), (480, 345)], 14))
    P.star = soft(P.pt * ((yy > 60) & (yy < 215) & (xx > 390)) * (1 - box(440, 170, 566, 214)) * (1 - (disc(606, 47, 46, 11, .1) > 0)) * (1 - poly([(570, 44), (632, 44), (644, 215), (548, 215)])), 1)


def roadblock(P):
    road = ss(313, 324, yy) * (1 - .55 * ss(545, 700, yy))
    # (the car, the barriers and the cones stand on it)
    hold = poly([(170, 230), (460, 230), (462, 318), (170, 318)])
    for x0, y0, x1, y1 in [(340, 440, 445, 505), (440, 452, 548, 520), (462, 285, 556, 340), (545, 310, 598, 550), (272, 465, 296, 502), (308, 460, 330, 496), (548, 455, 575, 502),
                           (355, 310, 372, 336), (428, 316, 442, 334), (630, 312, 646, 330), (748, 292, 768, 332), (908, 298, 924, 330), (942, 285, 962, 332), (946, 322, 974, 374), (-108, 304, -88, 332)]:
        hold = np.maximum(hold, box(x0, y0, x1, y1))
    lines = np.maximum(box(-150, 327, 1130, 333), np.maximum(box(-150, 398, 1130, 405), box(-150, 466, 1130, 473)))
    # (what is painted on the road does not swim)
    lines = np.maximum(lines, line([(549, 326), (491, 548)], 13))
    P.wet = soft(road * (1 - hold) * (1 - .85 * lines), 3)
    P.star = soft(P.pt * ((yy > 0) & (yy < 262) & (P.max > .4) & (disc(660, 35, 160, 40, .1) <= 0)), .8) * (1 - box(590, 60, 655, 122))
    P.glow = np.maximum.reduce([.7 * disc(842, 72, 70), .6 * disc(-18, 202, 46), .6 * disc(276, 202, 46), .5 * disc(492, 215, 60), .8 * disc(622, 92, 44, 44, .6)])
    # what cloud there is over the floodlights, and the wet haze between the houses
    P.drift = .8 * soft(box(730, 70, 1130, 215) * (1 - grow(((P.max > .25) & (yy > 120)).astype(np.float32), 3)), 5) * (1 - disc(842, 72, 26, soft=.4)) * (1 - box(834, 60, 850, 290, 2))


def vargo(P):
    sure = ((yy < -45) & (xx > 480) & (xx < 780)) | ((yy < -60) & (xx < 60)) | ((yy < -60) & (xx > 940))
    ridge = curve([(-150, -2), (-96, -2), (-94, -26), (68, -26), (70, -90), (486, -90), (488, -22), (664, -22), (666, 190), (770, 190), (772, -28), (936, -28), (940, -26), (1130, -26)])
    h, s = P.hsv[..., 0], P.hsv[..., 1]
    never = yy > ridge - 2
    sky = (yy < ridge - 3).astype(np.float32)
    green = cv2.GaussianBlur(P.f[..., 1] - P.f[..., 0], (0, 0), 2)
    tower = grow(((green > .115) & (yy < 0)).astype(np.float32), 2)
    sky *= 1 - np.maximum(tower, np.maximum(disc(732, -58, 64, 16, .1) > 0, box(690, -95, 760, 200)))
    P.drift = .8 * soft(shrink(sky, 5), 2) * topfade(-90, 34) * (yy < 10)
    # the wet flags and the street
    road = np.maximum(.55 * ss(292, 300, yy) * (1 - ss(340, 347, yy)), ss(378, 386, yy) * (1 - .4 * ss(560, 760, yy)))
    hold = np.maximum.reduce([box(196, 240, 230, 298), box(326, 240, 360, 298), box(134, 250, 166, 298), box(220, 276, 336, 298)] + [box(x - 10, 280, x + 12, 300) for x in (98, 332, 562, 790, 1020)])
    P.wet = soft(road * (1 - hold), 2)
    # what grows: the bays by the door, the ferns on the balcony, the plants between the columns
    lean = np.maximum.reduce([poly([(200, 232), (226, 232), (230, 262), (198, 262)], 3) * up(np.full_like(xx, 272), 236, 1), poly([(330, 232), (356, 232), (358, 262), (328, 262)], 3) * up(np.full_like(xx, 272), 236, 1),
                              .9 * box(598, 82, 634, 110, 3) * up(np.full_like(xx, 114), 82, .8), .8 * box(634, 96, 666, 118, 3) * up(np.full_like(xx, 122), 96, .8),
                              .8 * poly([(622, 214), (644, 200), (650, 262), (620, 262)], 4) * up(np.full_like(xx, 268), 205, .9), .8 * box(658, 228, 668, 270, 3)])
    P.lean = lean
    # curtains in the lit windows
    cl = [(-72, 34, -44, 122), (-2, 34, 34, 122), (-146, 34, -112, 122), (808, 34, 836, 122), (882, 34, 912, 122)]
    P.cloth = soft(np.maximum.reduce([box(*b) for b in cl]) * .9, 2.5)
    P.cloth = np.maximum(P.cloth, .9 * np.maximum(box(120, 152, 206, 238, 4), box(352, 152, 438, 238, 4)))
    # the lamps on the piers, the candles inside, the shop fronts' bottles
    lamps = [(88, 188), (213, 188), (233, 200), (321, 200), (342, 188), (466, 188), (1010, 196), (1072, 200), (1090, 200), (560, 180), (715, 212)]
    P.glow = np.maximum.reduce([.9 * disc(x, y, 26) for x, y in lamps] + [.35 * box(-146, 160, 60, 238, 6), .35 * box(800, 160, 860, 238, 6), .3 * box(490, 150, 620, 280, 8), .3 * box(1020, 175, 1130, 250, 6)])
    P.star = np.maximum.reduce([P.pt * ((yy > -90) & (yy < -28) & (P.drift < .02)) * (1 - (disc(732, -58, 70, 20, .1) > 0)) * (1 - box(68, -90, 486, -20)), .9 * box(-146, 165, 50, 236) * (P.max > .5), .9 * box(800, 165, 860, 236) * (P.max > .5),
                                box(690, -28, 730, 190) * (P.max > .5) * (1 - box(695, -28, 725, 2))])
    P.star = soft(P.star, .8)


def blown(P):
    """after the grenade: the bistro's front is another picture, with fires of its own; the rest of the street as it was"""
    vargo(P)
    front = 1 - box(60, -92, 490, 292, 4)
    for q in (P.lean, P.glow, P.star, P.cloth):
        q *= front


def dining(P):
    tank = box(602, 62, 843, 280, 3)
    fl = curve([(602, 274), (843, 272)])
    P.wet = tank * .9 * (1 - .75 * poly([(772, 145), (782, 145), (800, 200), (832, 230), (832, 275), (728, 275), (728, 232), (762, 200)], 6))
    weed = np.maximum.reduce([poly([(612, 160), (650, 150), (660, 278), (606, 278)], 6), poly([(664, 180), (725, 130), (765, 110), (752, 200), (740, 262), (664, 262)], 8), .5 * box(800, 180, 838, 262, 6)])
    P.lean = weed * up(np.full_like(xx, 270), 130, 1) * tank
    # the curtains the fire left, stirring in what comes through the broken glass
    cu = np.maximum(box(151, 183, 246, 226), box(301, 183, 394, 226))
    P.cloth = soft(cu, 1.5) * ss(179, 206, yy)
    ember = ((P.f[..., 0] > .55) & (P.f[..., 1] < .42) & (P.f[..., 2] < .25)).astype(np.float32) * cu
    P.glow = np.maximum.reduce([soft(grow(ember, 1), 1.2) * 1., .55 * disc(-53, 146, 60), .55 * disc(272, 146, 60), .55 * disc(424, 146, 60), .7 * poly([(862, 195), (1130, 195), (1130, 330), (862, 330)], 8), .6 * disc(80, 196, 44), .6 * np.maximum(disc(500, 201, 26), disc(533, 201, 26)), .4 * disc(518, 60, 40)])
    P.star = np.maximum(box(870, 60, 1130, 215) * P.pt, .7 * P.pt * np.maximum(box(150, 75, 252, 172), box(300, 75, 402, 172)) * (P.max > .62))
    P.star = soft(P.star.astype(np.float32), .8)


def kitchen(P):
    pans = poly([(212, 20), (386, 20), (386, 69), (212, 69)], 3) * np.clip((yy - 16) / 48, 0, 1)
    P.lean = pans * .9
    tk = [(443, 7), (472, 7), (500, 7), (528, 7), (554, 7), (582, 7), (610, 7), (639, 7), (670, 7)]
    P.cloth = soft(np.maximum.reduce([box(x - w, 132, x + w, 151) for x, w in tk]), 1.) * ss(131, 146, yy)
    # what burns in the ovens, and all it falls on
    P.glow = np.maximum.reduce([.9 * np.maximum.reduce([box(456, 243, 502, 272, 4), box(536, 243, 580, 272, 4), box(610, 243, 654, 272, 4)]),
                                .8 * soft(((P.max > .55) & (yy > 292) & (yy < 520) & (xx > 440) & (xx < 660)).astype(np.float32), 5), .35 * disc(890, 62, 90), .35 * disc(720, 185, 60), .4 * box(420, 48, 690, 110, 14)])
    P.star = .8 * soft(P.pt * ((P.f[..., 0] > P.f[..., 2] * 1.7) & (P.max > .5)) * np.maximum(box(205, 20, 390, 112), box(420, 180, 680, 220)), .8)
    P.wet = .5 * soft(((P.max > .5) & (yy > 292) & (yy < 600)).astype(np.float32), 6) * ss(290, 300, yy)


def station(P, tower):
    # the hanging lamps on their chains, from the vault
    lamps = [175, 475, 783]
    P.lean = np.maximum.reduce([np.maximum(box(x - 4, -90, x + 4, 104), box(x - 11, 98, x + 11, 134)) for x in lamps])
    P.lean = soft(P.lean, 2) * np.clip((yy + 90) / 220, 0, 1)
    # puddles on the platform
    v = P.hsv[..., 2].astype(np.float32) / 255
    pud = [(130, 358, 40, 9), (260, 432, 38, 12), (430, 447, 26, 7), (594, 363, 44, 13), (708, 423, 30, 10), (440, 372, 200, 34), (690, 378, 70, 40), (830, 405, 34, 20), (1080, 362, 86, 22), (330, 400, 100, 26), (185, 380, 40, 26), (560, 440, 90, 14), (930, 415, 50, 26)]
    P.wet = np.maximum.reduce([disc(x, y, a * 1.15, b * 1.2, .4) for x, y, a, b in pud] + [.5 * box(-150, 346, 1130, 446, 6)]) * box(-150, 342, 1130, 449, 2)
    gl = [(18, 122), (398, 112), (598, 112), (1026, 118), (175, 122), (475, 122), (783, 122), (290, 96), (708, 96)]
    P.glow = np.maximum.reduce([.75 * disc(x, y, 46) for x, y in gl] + [.4 * box(-150, 345, 1130, 446, 6) * ss(.3, .6, P.lum)])
    P.star = soft((box(226, 56, 352, 78) + box(648, 56, 772, 78) + disc(511, 78, 30, soft=.1) > .5).astype(np.float32) * (P.max > .5), .8)
    if not tower:
        tun = poly([(238, 290), (238, 150), (262, 116), (290, 106), (318, 116), (342, 150), (342, 290)], 3)
        P.drift = .8 * tun * (1 - .8 * disc(299, 210, 16))
        P.glow = np.maximum(P.glow, .9 * tun)
    P.cloth = .5 * np.maximum(poly([(128, 296), (150, 262), (190, 262), (226, 284), (226, 300), (150, 304)], 4), box(-105, 246, 0, 262, 4)) * up(np.full_like(xx, 302), 262, .8)


def lobby(P):
    win = np.maximum(box(203, 66, 246, 229), box(251, 66, 292, 229))
    P.star = win * P.pt * (yy > 130)
    gold = ((P.f[..., 0] > .62) & (P.f[..., 1] > .48) & (P.f[..., 2] < .5)).astype(np.float32)
    P.star = soft(np.maximum(P.star, .55 * gold * (yy < 290) * (1 - box(630, 118, 740, 292)) * (1 - box(780, 60, 960, 240))), .7).astype(np.float32)
    # the lamps' and the clock's and the windows' images in the marble
    P.wet = .9 * soft(ss(.16, .4, P.max) * ss(312, 336, yy), 5) * (1 - .3 * ss(545, 700, yy)) * (1 - .8 * soft((disc(488, 395, 113, 58, .02) > 0).astype(np.float32) - (disc(490, 395, 96, 50, .02) > 0).astype(np.float32), 2).clip(0, 1))
    P.glow = np.maximum.reduce([.7 * disc(338, 252, 40), .7 * disc(556, 252, 40), .5 * disc(600, 180, 40, 60), .5 * disc(778, 180, 40, 60), .85 * box(310, 276, 578, 316, 3), .5 * box(310, 330, 578, 380, 10), .8 * disc(446, 165, 54), .6 * disc(446, 465, 70, 90),
                                .45 * np.maximum(box(788, 62, 865, 232, 3), box(872, 62, 945, 232, 3)), .45 * box(645, 135, 725, 262, 3)])
    P.lean = .8 * disc(446, 247, 12, 12, .5)


def office(P):
    win = np.maximum.reduce([box(656, 43, 759, 262), box(766, 43, 867, 262), box(873, 43, 972, 262), box(978, 43, 1080, 262), box(1087, 43, 1130, 262)])
    f = P.f
    green = cv2.GaussianBlur(f[..., 1] - f[..., 0], (0, 0), 1.5)
    tower = grow(((green > .10) & (yy > 45) & (yy < 175) & (xx > 700) & (xx < 1050)).astype(np.float32), 2)
    sky = win * (1 - ss(120, 158, yy)) * (1 - box(1018, 92, 1036, 160)) * (1 - box(903, 38, 911, 60)) * (1 - tower) * (1 - disc(1047, 66, 16, soft=.2))
    P.drift = soft(shrink((sky > .3).astype(np.float32), 5), 2) * sky * .75
    # the water between the islands
    isl = np.maximum.reduce([poly([(660, 224), (690, 208), (715, 196), (735, 184), (760, 208), (812, 216), (812, 222)], 2), poly([(845, 232), (870, 218), (945, 184), (980, 206), (1058, 226), (1050, 232)], 2),
                             poly([(656, 260), (656, 236), (700, 226), (770, 230), (790, 184), (808, 214), (868, 246), (868, 256)], 2), poly([(952, 262), (956, 246), (990, 230), (1004, 196), (1024, 190), (1032, 232), (1130, 226), (1130, 262)], 2)])
    # (the steeples and the bars of the window stand still)
    isl = np.maximum(isl, grow((P.lum < .30).astype(np.float32) * (yy > 170) * (yy < 232) * (green < .05), 2))
    P.wet = .85 * soft(shrink(win, 4) * ss(212, 224, yy) * (1 - grow(isl, 2)), 1.5)
    P.wet = np.maximum(P.wet, .8 * ss(294, 304, yy) * poly([(640, 294), (1130, 294), (1130, 620), (640, 620)], 14) * (1 - poly([(556, 318), (968, 318), (935, 446), (520, 446)], 3)))
    P.star = np.maximum(shrink(win, 2) * P.pt * (disc(1047, 66, 16) <= 0) * ((yy < 172) | (yy > 208)), .8 * box(228, 164, 316, 236) * P.pt)
    P.star = soft(P.star.astype(np.float32), .7)
    P.cloth = soft(poly([(162, 130), (196, 134), (194, 262), (162, 264)]), 2) * ss(134, 220, yy)
    P.glow = np.maximum.reduce([.6 * disc(214, 138, 44), .6 * disc(468, 138, 44), .7 * disc(497, 192, 46), .45 * disc(496, 395, 30, 60), .4 * box(505, 100, 612, 195, 10)])


def roof(P):
    base = curve([(-150, 240), (-6, 240), (-4, 178), (146, 178), (148, 240), (166, 240), (168, 206), (194, 206), (196, 176), (204, 60), (228, -30), (240, -95), (400, -95), (404, -30), (412, 156), (432, 148), (436, 126), (468, 122), (472, 86), (482, 46), (502, 44), (504, 76),
                  (522, 74), (526, 38), (536, 26), (556, 12), (562, -20), (582, -28), (588, -95), (676, -95), (680, -14), (700, -22), (736, -14), (740, 26), (774, 16), (780, -95), (812, -95), (816, 124), (868, 126), (874, 184), (914, 208), (918, 36), (942, 36),
                  (946, 180), (958, 236), (1130, 238)])
    sky = (yy < base - 3).astype(np.float32) * (1 - np.maximum(disc(302, 5, 206, 40, .1) > 0, 0))
    wires = np.maximum(line([(778, 60), (740, 130), (700, 190), (648, 262)], 3), line([(812, 60), (840, 130), (870, 200), (905, 262)], 3))
    sky = soft(shrink(sky, 6), 2) * (1 - .8 * soft(grow(wires, 2), 1.5)) * (1 - box(706, 146, 720, 262, 2))
    f = P.f
    green = cv2.GaussianBlur(f[..., 1] - f[..., 0], (0, 0), 1.2)
    P.drift = sky * (1 - disc(122, 60, 30, soft=.5)) * (.5 + .5 * (1 - ss(60, 250, yy)))
    # the wet slates, all but the pad, the parapet's things and what is past the edge
    deck = poly([(-150, 296), (905, 296), (832, 560), (832, 640), (1130, 640), (1130, 870), (-150, 870)]) * (1 - .4 * ss(600, 800, yy))
    P.wet = soft(deck * (1 - (disc(442, 394, 116, 86, .03) > 0)), 3)
    P.star = soft(P.pt * ((xx > 992) & (yy > 234) & (yy < 560) | (xx > 880) & (xx < 912) & (yy > 300) & (yy < 560) | (yy > 232) & (yy < 262) & (xx < 0) | (xx > 420) & (xx < 880) & (yy < 256)), .8) * (disc(302, 5, 212, 44, .05) <= 0) * (1 - box(772, -90, 818, 262))
    P.cloth = soft(np.maximum(line([(778, 60), (740, 130), (700, 190), (648, 262)], 5), line([(812, 60), (840, 130), (870, 200), (905, 262)], 5)), 2.5) * .9 * (1 - box(700, 145, 722, 262, 2))
    P.glow = np.maximum.reduce([.7 * disc(70, 262, 50), .7 * disc(70, 330, 26, 60), .55 * disc(709, 168, 50), .5 * disc(705, 430, 30, 110), .6 * box(208, 186, 398, 214, 3)])


def rooftop(folder):
    """the roof's upper picture (x -150 to 1130, y -392 to -52): its cloud alone, round the crown's blades, the towers and the mast"""
    w, h = 1280, 340
    m = np.full((h, w), 255, np.uint8)
    for pts in ([(222, -52), (238, -100), (255, -160), (276, -262), (280, -262), (292, -150), (304, -110), (311, -222), (318, -120), (326, -200), (337, -352), (342, -352), (352, -190), (358, -110), (376, -222), (388, -90), (392, -52)],
                [(584, -52), (590, -224), (608, -304), (620, -304), (622, -376), (626, -324), (642, -324), (650, -240), (668, -224), (672, -70), (690, -52)], [(784, -52), (786, -128), (792, -180), (796, -180), (802, -128), (806, -52)]):
        cv2.fillPoly(m, [np.array([[x - X0, y + 392] for x, y in pts], np.int32)], 0)
    y = np.arange(h, dtype=np.float32)[:, None] - 392
    d = soft(shrink(m.astype(np.float32) / 255, 6), 2) * ss(-392, -330, y)
    z = np.zeros_like(d)
    o = np.vstack([cv2.resize(q, (w // 2, h // 2), interpolation=cv2.INTER_AREA) for q in (np.dstack([z, d, z]), np.dstack([z, z, z]))])
    return Image.fromarray((o * 255 + .5).astype(np.uint8))


def windows(P):
    """the lit windows of the houses behind the checkpoint, each a box: some go out and come on again"""
    m = ((P.f[..., 0] > .42) & (P.f[..., 0] > P.f[..., 2] * 1.15) & (yy > 72) & (yy < 218)).astype(np.uint8)
    m[:, (xx[0] > 330) & (xx[0] < 800)] = 0
    n, _, st, _ = cv2.connectedComponentsWithStats(m, connectivity=4)
    b = [[int(x + X0), int(y + Y0), int(w), int(h)] for x, y, w, h, a in st[1:] if 3 <= w <= 11 and 3 <= h <= 10 and a > .55 * w * h]
    return b[::max(1, len(b) // 46)]


PLACES = {'crops': ('field', field), 'roadblock': ('roadblock', roadblock), 'street': ('vargo', vargo), 'street_blown': ('vargo', blown), 'dining': ('dining', dining), 'kitchen': ('kitchen', kitchen),
          'station_lantern': ('platform', lambda P: station(P, False)), 'station_tower': ('deep', lambda P: station(P, True)), 'lobby': ('lobby', lobby), 'office': ('office', office), 'roof': ('roof', roof)}


def main():
    src, out = sys.argv[1:3]
    look = sys.argv[3] if len(sys.argv) > 3 else None
    o, size, win = {}, 0, {}
    for k, (name, fn) in list(PLACES.items()) + [('roof_top', (None, None))]:
        P = name and Place(src, name)
        if P:
            fn(P)
            P.star *= P.drift < .06
            if k == 'roadblock':
                win[k] = windows(P)
        im = P.pack() if P else rooftop(src)
        b = io.BytesIO()
        im.save(b, 'WEBP', quality=82, method=6)
        o[k] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
        size += len(b.getvalue())
        print(k, len(b.getvalue()) // 1024, 'KB')
        if look and P:
            v = P.f * .45
            for ch, col in ((P.lean, (0, 1, 0)), (P.drift, (1, 1, 1)), (P.wet, (0, .5, 1)), (P.glow, (1, .5, 0)), (P.star, (1, 1, 0)), (P.cloth, (1, 0, .8))):
                v = v + ch[..., None] * .5 * np.array(col, np.float32)
            Image.fromarray((np.clip(v, 0, 1) * 255).astype(np.uint8)).crop((0, 0, W, 720)).save(os.path.join(look, k + '.jpg'), quality=85)
    open(out, 'w').write('// ===== ART MOTION =====\n// What of each place\'s picture moves, and how much (docs/art/motion/maps.py makes this: never edit it here).\nEnvLook.ART=EnvLook.ART||{};\nEnvLook.ART.motion=' + json.dumps({'src': o, 'win': win}, separators=(',', ':')) + ';\n// ===== ART MOTION END =====\n')
    print('all', size // 1024, 'KB')


main()
