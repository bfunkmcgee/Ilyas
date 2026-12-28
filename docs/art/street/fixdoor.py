import cv2,numpy as np
A=cv2.imread('c4b.png');C=cv2.imread('c4.png')
x0,x1=1122-480,1457-480;s=C[960:1033,x0:x1].copy();A[960:1114,x0:x1]=cv2.resize(s,(x1-x0,154),interpolation=cv2.INTER_CUBIC)
cv2.imwrite('c4b.png',A)
