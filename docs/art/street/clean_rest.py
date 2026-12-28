import cv2,numpy as np
from lama import fillp
B=(480,0);A=cv2.imread('c4.png')
# the flasks hung in the windows and the doors
A=fillp(A,[[(846,790,932,876)],[(1644,790,1732,876)],[(1204,822,1252,868)],[(1306,822,1346,866)]],B)
# the marble steps and their carpet: the piers' feet filled first, then the doors' lower panels drawn down to the game's own steps
A=fillp(A,[[(962,1062,1172,1132)],[(1404,1062,1594,1132)],[(1104,1030,1172,1070)],[(1404,1030,1476,1070)]],B,grow=3)
x0,x1=1165-480,1412-480;src=A[960:1034,x0:x1];n=1112-960;A[960:1112,x0:x1]=cv2.resize(src,(x1-x0,n),interpolation=cv2.INTER_CUBIC)
cv2.imwrite('c4b.png',A)
# the apothecary's house
P=cv2.imread('p2.jpg');B=(120,0);h=P[0:1230,120:760].copy()
h=fillp(h,[[(255,0,316,330)],[(120,370,262,600)],[(246,325,316,680)],[(246,670,316,1045)],[(228,1025,304,1230)],
 [(636,490,712,800)],[(640,790,704,1050)],[(612,1040,725,1215)],[(352,1128,382,1210)],[(534,1128,590,1212)],[(142,1128,170,1210)],[(335,797,602,830)],[(440,562,494,592)]],B)
cv2.imwrite('c2.png',h)
# the club
P=cv2.imread('p1.jpg');B=(1940,340);h=P[340:1230,1940:2576].copy()
h=fillp(h,[[(2048,340,2078,600),(1940,450,2110,612)],[(2088,340,2245,478)],[(2090,696,2146,812)],[(2330,1068,2480,1195)],[(2140,1062,2214,1192)]],B)
cv2.imwrite('c1.png',h)
# the row beyond
P=cv2.imread('p3.jpg');B=(180,380);h=P[380:1180,180:690].copy()
h=fillp(h,[[(180,380,240,860)],[(540,540,618,860)],[(552,850,612,1160)],[(308,728,372,808)],[(205,862,640,890)],[(455,775,485,850)]],B)
cv2.imwrite('c3.png',h)
import numpy as np
H=890
def t(p):
    i=cv2.imread(p);return cv2.resize(i,(int(i.shape[1]*H/i.shape[0]),H),interpolation=cv2.INTER_AREA)
cv2.imwrite('sheet1.png',np.hstack([t('c4b.png'),t('c2.png'),t('c1.png'),t('c3.png')]))
