import sys;sys.argv=['x','4','32']
from props import *
s=reset();b=B(s);M=mats()
for i in range(60):
    z=-i*4.3;q=(i%2)*math.pi/2;b.tube([(1.45*math.cos(a)*math.cos(q),1.45*math.cos(a)*math.sin(q),z-2.9+2.95*math.sin(a)) for a in np.linspace(0,2*math.pi,21)[:-1]],.46,M['oldbrass'],res=6,closed=True)
lights(s,b)
for l in [o for o in s.collection.objects if o.type=='LIGHT']:l.data.energy*=1.4
for o in s.collection.objects:
    if o.type=='LIGHT':o.location.z-=120
def nop(b):pass
shot(s,b,'chain',-3,3,-258,2,ppu=4,spp=32,shear=False)
