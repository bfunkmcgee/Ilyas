import cv2,numpy as np
from lama import fillp
P=cv2.imread('../lantern-street-4.jpg');B=(480,0);A=P[0:1200,480:2110].copy()
# the pavement first turned to plain dark so that nothing of it leaks up
ops=[
 # rope barriers and their posts
 [(642,985,712,1118)],[(1850,975,1912,1118)],
 # the pans on their hooks
 [(925,940,1000,1118)],[(1560,945,1652,1118)],
 # the tables and stools
 [(742,978,915,1118)],[(1652,975,1842,1118)],
 # plants either side
 [(480,730,600,1130)],[(1962,745,2110,1130)],
 # the letters and the scratches in the black glass
 [(1138,352,1432,396)],[(690,345,975,398)],[(1615,345,1830,398)],
]
A=fillp(A,ops,B)
cv2.imwrite('c4.png',A)
