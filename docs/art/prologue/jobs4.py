import json
from PIL import Image,ImageOps
import numpy as np
P=json.load(open('spr/props.json'));K=6
def cut(n,crop=None):
    m=Image.open(f'spr/{n}.png').convert('RGBA')
    b=m.getbbox();return m,b
def sheet(name,items,W,H,k,bg=(120,120,120)):
    S=Image.new('RGBA',(W,H),bg+(255,));A=Image.new('L',(W,H),0);R={};x=y=16;rh=0
    for it in items:
        n=it if isinstance(it,str) else it[0];bot=None if isinstance(it,str) else it[1]   # bot: only that many units of its foot
        mul=1 if isinstance(it,str) or len(it)<3 else it[2]
        m=Image.open(f'spr/{n}.png').convert('RGBA');kk=5 if n.startswith('office_desk') else K
        bx=[0,0,m.width,m.height]
        if n.startswith('office_desk'):bx=list(m.getbbox());bx=[bx[0]-10,bx[1]-10,bx[2]+10,bx[3]+10]
        if bot:bx[1]=m.height-int(bot*kk)
        m=m.crop(bx);w,h=int(m.width*k*mul/kk),int(m.height*k*mul/kk);m=m.resize((w,h),Image.LANCZOS)
        if x+w+16>W:x=16;y+=rh+14;rh=0
        assert y+h<=H,(n,y+h,H)
        S.alpha_composite(m,(x,y));A.paste(m.getchannel('A'),(x,y));R[n]=[x,y,w,h,bx[0]/kk,bx[1]/kk,k*mul];x+=w+18;rh=max(rh,h)
    S.convert('RGB').save(f'ref/{name}.png');A.save(f'ref/{name}_a.png');json.dump(R,open(f'ref/{name}.json','w'));print(name,y+rh,H)
sheet('shK',['kitchen_barrel','kitchen_cart','kitchen_crate','kitchen_sack','kitchen_stool','kitchen_table',('kitchen_stove',80),('kitchen_lamp_hood',28,1.5),('kitchen_ware_pot',None,1.6),('kitchen_ware_jar',None,1.6),('kitchen_ware_bowl',None,1.6),('kitchen_ware_plate',None,1.6)],1280,832,4.0)
sheet('shL',['lobby_planter','lobby_plinth','lobby_lounger','lobby_sidetable','lobby_pouf','lobby_sofa',('lobby_lamp_ring',26,1.3),('lobby_ware_orchid',None,1.5),('lobby_ware_orb',None,1.5)],1280,832,4.0)
sheet('shO',['office_floorlamp','office_ficus','office_execchair_l','office_sculpt','office_barcart','office_armchair','office_globe','office_desk0','office_desk1',('office_lamp_linear',22),('office_lamp_pendant',28),('office_ware_bottle',None,1.5),('office_ware_carafe',None,1.5),('office_ware_glass',None,1.5),('office_ware_whisky',None,1.5)],1536,1024,3.4)
def lift(im,g):return Image.fromarray(((np.asarray(im.convert('RGB')).astype('f4')/255)**(1/g)*255).astype('u1'))
def wrap(im,p):
    w=im.width;S=Image.new('RGB',(w+2*p,im.height));S.paste(im.crop((w-p,0,w,im.height)),(0,0));S.paste(im,(p,0));S.paste(im.crop((0,0,p,im.height)),(p+w,0));return S
o=lambda n:Image.open(f'ref/{n}.png')
def flat(im,bg):
    im=im.convert('RGBA');S=Image.new('RGBA',im.size,bg);S.alpha_composite(im);return S.convert('RGB')
lift(wrap(flat(o('tun_WT'),(0,0,0,255)),60),1.4).resize((1536,540),Image.LANCZOS).save('ref/m_WT.png')
lift(flat(o('tun_ST'),(2,2,3,255)),1.25).resize((1536,560),Image.LANCZOS).save('ref/m_ST.png')
lift(flat(o('tun_PS'),(8,14,16,255)),1.3).resize((512,864),Image.LANCZOS).save('ref/m_PS.png')
lift(o('tun_deck').crop((0,370,1280,570)),1.9).resize((1536,240),Image.LANCZOS).save('ref/m_deck.png')
# the highway: the sky; the town; the parapet, the road and the near barrier in one
lift(o('hw_paint').crop((0,0,1280,330)),1.3).resize((1536,396),Image.LANCZOS).save('ref/m_hsky.png')
c=flat(o('hw_city').crop((0,0,1200,190)),(24,20,34,255));lift(wrap(c,40),1.5).resize((1536,228),Image.LANCZOS).save('ref/m_hcity.png')
R=Image.new('RGBA',(1200,286),(20,17,28,255))
for n,y0 in(('far',226),('road',286),('near',452)):R.alpha_composite(o(f'hw_{n}').convert('RGBA'),(0,y0-226))
lift(wrap(R.convert('RGB').crop((0,0,1200,280)),40),1.3).resize((1536,336),Image.LANCZOS).save('ref/m_hroad.png')
lift(flat(o('hw_drop').crop((0,0,1200,510)),(20,16,20,255)),1.6).resize((1200,512),Image.LANCZOS).save('ref/m_hdrop.png')
lift(flat(o('hw_back'),(30,26,38,255)),1.5).resize((1344,480),Image.LANCZOS).save('ref/m_hback.png')
lift(flat(o('hw_front'),(34,30,42,255)),1.35).resize((832,1082),Image.LANCZOS).save('ref/m_hfront.png')
# the cradle's wall and its night; the shaft
lift(o('gon_face').crop((0,0,1020,990)).convert('RGB'),1.35).resize((1024,992),Image.LANCZOS).save('ref/m_gface.png')
lift(o('gon_night').crop((0,200,560,1200)).convert('RGB'),1.3).resize((576,1024),Image.LANCZOS).save('ref/m_gnight.png')
o('gon_cradle').convert('RGB').resize((1536,640),Image.LANCZOS).save('ref/m_gcradle.png')
o('gon_front').convert('RGB').resize((1536,176),Image.LANCZOS).save('ref/m_gfront.png')
lift(o('sh_run').convert('RGB'),1.8).save('ref/m_shrun.png')
C=Image.new('RGB',(1136,1056),(122,122,122));C.paste(o('sh_car').convert('RGB').resize((540,900)),(14,20));C.paste(o('sh_carf').convert('RGB').resize((540,1020)),(580,20));C.save('ref/m_shcar.png')
A="Turn this flat illustration into a photorealistic cinematic film still. Keep the camera, the layout and the position, size and shape of every object exactly the same: ";E=" Real materials, wear, fine detail, deep shadow, cinematic light. No people, no new objects, no new text."
SH="Turn this flat illustration into photorealistic studio photographs of the same film props laid out on the same plain mid grey background. Keep every object exactly where it is, with exactly the same outline, size, angle and proportions, nothing added, no shadows on the background: ";SE=" Real materials with wear, fine texture, soft warm light from above, sharp focus."
J=[('shK',SH+"oak barrel with iron hoops, small wooden and brass serving trolley, wooden crate with a stencil, burlap flour sack, tall bar stool with an oxblood leather seat, heavy butcher block table with iron legs with a copper pan under it, small cast iron stove, green enamel pendant lamp, copper pot, glass jar of honey, white bowl, white plate."+SE),
('shL',SH+"black leather art deco sofa with brass trim, round side table with a black marble top and brass legs, mustard velvet armchair with brass trim, round black leather pouf with a brass band, white marble plinth with a brass cap and base, tall green plant in a black marble pot, brass ring lamp, white orchid in a black pot, glass orb on a brass foot."+SE),
('shO',SH+"high-backed leather office chair with a brass frame, brass and glass drinks trolley with an ice bucket, tan leather club armchair, golden abstract sculpture on a white marble plinth, globe on a wooden tripod, brass floor lamp with a pleated shade, ficus tree in a steel pot, heavy dark walnut desk front with brass inlay and a black walking cane, the desk's top with a green glass banker's lamp, a peaked cap and papers, long brass linear pendant lamp, glass ball pendant lamp, wine bottle, decanter, glass of red wine, glass of whisky."+SE),
('m_WT',A+"the wall of an old brick railway tunnel, iron ribs curving up into the dark, cables and pipes, small caged wall lamps shedding pale teal light on wet stained brick, small dark refuge arches at the foot."+E),
('m_ST',A+"an abandoned underground station seen from a passing train, stained glazed tile walls with arches, faded torn posters, two enamel signs reading LAMPLIGHT STREET, a round clock, old benches, wall lamps, platform of worn stone slabs, damp and dim, greenish light."+E),
('m_PS',A+"an arched brick side tunnel ringed with blue engineering brick, its bore going back in rings into the dark with one small light far down it, wet walls."+E),
('m_deck',A+"the long flat deck of an old railway wagon, riveted black steel tread plates with worn paint, brass seams and grease, in a dark tunnel."+E),
('m_hsky',A+"the night sky over a megacity seen from an elevated highway, sea-green glass towers fluted like organ pipes rising to one tallest shaft, beside them a black glass skyscraper curling outward at its foot like a turned page with gold edges, a glowing gold letter H, gold spires and a floating ring of cyan light, small moon, warm haze on the horizon, thin clouds."+E),
('m_hcity',A+"a flooded plain at night seen from high up, islands crowded with the steep roofs and twin church spires of old towns, tiny warm lamps mirrored in black water, small lit ferries, mist."+E),
('m_hroad',A+"an elevated highway at night seen from the side and above: stained concrete parapet with a steel rail along the back, wet black asphalt with three lanes of worn white dashes and long mirrored streaks of sodium lamp light, a concrete barrier along the front."+E),
('m_hback',A+"a concrete multi-storey car park at night, bare stained concrete floors and columns, small orange lamps in its ceilings, a stair tower with a lit strip of windows, highway columns, lamp posts."+E),
('m_hfront',A+"a curved highway ramp at night coming down from far away toward the camera and turning onto the road, concrete parapets, worn white lane lines, wet asphalt with sodium lamp light."+E),
('m_gface',A+"the glass curtain wall of a skyscraper at night in the rain, bronze mullions, dark glass running with rain that mirrors a far city of sea-green towers fluted like organ pipes and a flooded plain with small lights, a few lit offices behind the glass with desk lamps and blinds."+E),
('m_gnight',A+"night in the rain from very high up: one great tower of round fluted sea-green glass pipes like an organ, stepped, with sparse small warm windows, its foot in mist, and far below old towns with church spires on islands in black water."+E),
('m_gcradle',SH+"a window cleaners' cradle: wet scratched aluminium checker plate deck, steel rail along its back, steel stirrups at both ends."+SE),
('m_gfront',SH+"a steel safety rail with a toe board, a thin gold line along it and a small brass plate."+SE),
('m_shrun',A+"a cutaway of an old lift shaft sunk in the ground at night: blackened wet brick back wall in the middle, the cut brickwork of its two side walls, packed earth and clay with stones and roots on both sides, one concrete floor slab across near the top."+E),
('m_shcar',SH+"on the left the inside of a brushed steel lift car with a handrail, open at the front, lit cold white; on the right the same lift car from outside with two dark glass doors in a brushed steel frame, its roof machinery and steel ropes on top."+SE),
('m_hdrop',A+"looking down at night on the crowded old roofs of a poor district, chimneys, small warm windows, mist between the rows."+E)]
jobs=[]
for n,p in J:
    w,h=Image.open(f'ref/{n}.png').size;jobs.append(dict(out=f'gen/{n}.png',prompt=p,refs=[f'ref/{n}.png'],w=w,h=h,seed=7))
json.dump(jobs,open('gen/j4.json','w'));print(sum(j['w']*j['h'] for j in jobs)/1e6,'MP',len(jobs))
