// ===== BALLROOM START =====
// The masked ball's places as the game has them (docs/briefs/ballroom.md, ballroom-contract.md): the plan of the ballroom and of the service wing behind it, the
// state the ballroom is in (S.ball), and who is at the ball and where. Every number of the room is here, once: its painter (envx/env_ballroom.js), the solid
// room it is filmed in (spike/three/ballroom.js), the walking about, the dance and the fight all read BALL. Nothing here is drawn.
// x runs along the back wall, d is the depth (0 is our side), heights are up from the floor; a man is about 145, 86 units are a metre.
//
// The wing and the ball run right to left: he comes in at the ballroom's right end, crosses to the service door at its left end, goes down the hallway to
// the security office, and comes back the same way.
// (near: how far the room goes on toward us. The page looks in from about where he walks, so only the films see that half of it, and who is dancing there)
const BALL={x0:-1250,x1:2150,mid:450,far:400,near:1000,tall:780,
  // at either end the wall steps forward and the ceiling comes down: a door in each
  end:{l:-1030,r:1930,d:206,h:300},
  doors:{lobby:{x:2040,d:206,w:88,h:170},service:{x:-1140,d:206,w:70,h:154}},
  // the grand staircase: its foot, its top at the back wall, twelve steps; the landing goes on past the wall under an arch to the grand door
  stair:{x:450,w:400,flare:26,foot:164,top:404,n:12,rise:15},
  land:{w:560,d0:404,d1:528,h:180,arch:300},grand:{w:132,h:226},
  // the band's stage at the right of the stair: h high, bowed out toward the floor (cx, w: the middle of the bow and half its width; d: how far back its ends are, bow: how far it
  // comes forward from there: pitEdge), a rail along it. The part of its floor that is a lift has a hatch over it, which slides away under the boards first (hatchAt).
  // front: nothing of it is nearer us than this; kit: how deep the drums stand on the lift
  pit:{x0:752,x1:1308,d0:300,d1:394,rail:34,h:24,cx:1030,w:278,d:312,bow:60,front:251,kit:341},lift:{x0:1000,x1:1240,d0:306,d1:390,deep:190,up:38},
  // where the fight is to be, and how far back a man of it goes: the statues stand behind that
  fight:{x0:-60,x1:960,zMax:138},
  statues:[{id:'moon',name:'Asha-Thir',x:-50},{id:'judge',name:'Ith-Serak',x:170},{id:'hand',name:'Meireth',x:730},{id:'lamp',name:'Naruq',x:950}],
  statue:{d:186,r:25,foot:44,h:214},
  // the two big chandeliers, one either side of the stair: each is one of the warriors, hung up by his feet. x, d: where it hangs, and where he comes down; yaw: which way his
  // front is as he hangs (he lands with his back to that). y: how high the middle of it is, r: how far out its branches go
  toys:[{x:200,d:80,yaw:Math.PI},{x:700,d:80,yaw:0}],toy:{y:400,r:112},
  // where he stands at the end of each scene, and where the two of them dance
  at:{enter:[2040,168],masked:[1984,112],center:[486,72],dance:[450,96],her:[674,154],part:[424,84],service:[-1140,176]},
  // how much of the way a step goes is gone in the waltz, and how far along the room it has carried everyone by its end: they begin it that far back
  travel:.72,drift:35};
// the two chandeliers becoming what they are, the first and the second, in seconds from when the first is woken: wake, when each is; open, how long it then takes till it lets go;
// fall, how long it falls; head, when the first one's collar opens for the head to come up out of it; up, when each gets up from where it landed
const TOY={wake:[0,5.25],open:[2.55,3.15],fall:[.62,.66],head:3.74,up:[9.75,10.90]};
// where the edge of the band's stage is, at x; how far its hatch has slid open, with the lift u of the way up
function pitEdge(x){const P=BALL.pit,k=(x-P.cx)/P.w;return P.d-P.bow*Math.sqrt(Math.max(0,1-k*k));}
function hatchAt(u){const k=clamp(u/.14,0,1);return k*k*(3-2*k);}
// how high the floor is at a place: the steps, the landing, the band's stage
function ballH(x,d){const S0=BALL.stair,L=BALL.land,P=BALL.pit,a=Math.abs(x-S0.x);if(x>P.x0&&x<P.x1&&d<L.d0-2&&d>=pitEdge(x))return P.h;if(d>=L.d0-2)return a<=L.w/2?L.h:0;if(d<S0.foot)return 0;
  const k=Math.min(S0.n,Math.floor((d-S0.foot)/((S0.top-S0.foot)/S0.n))+1),w=S0.w/2+S0.flare*Math.pow(1-(k-1)/S0.n,2);return a<=w?k*S0.rise:0;}
storyArena('ballroom',{label:'Ballroom',name:'The ballroom',ground:(x,d)=>GB-ballH(x,d==null?100:d),wall:null,far:400,minX:BALL.x0+40,maxX:BALL.x1-40,wide:[BALL.x0+4,BALL.x1-4]});
// the service wing: the hallway from the ballroom's service door at its right end, and the security office at its left, through a doorway
const WING={x0:-480,x1:900,far:206,h:252,door:{x:826,w:70,h:154},part:{x:-14,w:12},office:{x0:-480,x1:-20},
  desk:{x:-318,d:112,w:128,h:46},chair:{x:-318,d:142},case:{x:-128,d:204,w:92,y:74,h:52},screens:{x0:-440,x1:-226,y:104,h:66},
  // where the cover comes out of the walls: his, and theirs
  cover:[[168,16,96],[372,84,170],[452,14,84],[560,78,168]],
  at:{enter:[812,176],drop:[560,120],case:[-128,170],desk:[-262,78],out:[-44,110],fight:[122,84],star:[760,120],last:[[212,90],[330,90]]}};
// (star: where Tuiolet gives her order; last: where he and the last of the guards stand when both guns are empty)
storyArena('service',{label:'Service wing',name:'The service wing',ground:()=>GB,wall:null,far:206,minX:-450,maxX:850,wide:[-476,896]});

// ---------- the state of the ballroom ----------
// look: 'full' (the ball) or 'dim' (everyone gone); lookK: how far the red has come in over it, 0 to 1. people: where they are: 'mingle', 'lines' (forming
// since t0), 'dance', 'after', 'gone'. dance: what is being danced: {id, D, map, t0}. call: when the flute was played. lift: how far up the pit's lift is.
// toys: the two warriors, hanging or down; wake: when they were woken; up: which of them is on his feet and the game's own (spike/three/toys.js has them till then).
// cracks: where the floor has given, [{x,d,t}]. heard: which talk he has overheard. mask: who has his mask off (the guest he took it from).
S.ball=null;
function ballNew(o={}){return S.ball=Object.assign({look:'full',lookK:0,people:'mingle',t0:S.t,from:null,dance:null,call:null,lift:0,cracks:[],heard:{},talk:null,taken:false,tui:true},o);}
V11.duelStart.push(()=>{S.ball=null;});
// which beat of the dance it is (null: nobody is dancing). before: how it stood before the first beat
function ballBeat(t=S.t){const B=S.ball,D=B&&B.dance;return D?DANCE.beatOf(D.map,t-D.t0):null;}
function ballDance(id,seq,map,o){const D=DANCE.danceNew(seq,Object.assign({m:DANCE.bodyOf(hero()),w:DANCE.HOUSE.w},o));S.ball.dance={id,D,map,t0:S.t};return D;}

// ---------- who is there ----------
// Everyone at the ball but Ilyas, Steeliea and Tuiolet is one of these: h, how tall beside the house's own man or woman; col, what they wear; hair; mask (which, 0 none).
// Nobody wears all white: that is the man in white's. pair: the couple they dance in (its two dance as m and w); late: by how many hundredths of a beat they are behind
// (a crowd in time is never all of one piece).
// COUPLES: where each couple's middle is in the dance: the long set along the front of the floor, with Ilyas and Steeliea in the middle of it, and three more on our side
// of it, which only the films see (a depth under nothing). ROUND: where those who are dancing already when he comes in go round till the flute is played: four behind the
// statues, the rest out on our side of the floor. The first four stand about and talk till then.
const COUPLES=[[150,96],[300,96],[600,96],[750,96],[-150,96],[0,96],[900,96],[1050,96],[-300,96],[1200,96],[-450,96],[1350,96]],ROUND=[null,null,null,null,[-150,268],[-410,262],[1206,262],[1460,268],[-560,-60],[1480,-70],[-760,-250],[1690,-240]];
for(const[d,x0,n]of[[-112,-390,11],[-322,-306,10],[-540,-390,11]])for(let i=0;i<n;i++){const c=[x0+i*168,d];COUPLES.push(c);ROUND.push(c);}
// the groups that stand and talk, by where each is and who is in it: what he overhears as he goes by (TALK, sk_ball.js) is theirs
const GROUPS={door:[1860,158],arms:[1590,166],lantern:[1330,160],guns:[1080,158],gods:[60,158],sareth:[-250,166],ear:[-570,160],lab:[-880,236]};
// What they wear: six guests from his pictures of 30 December (spike/three/guests.js), three men and three women, by fit: 0 the brown coat with a satin collar, 1 the plum one
// buttoned to the neck, 2 the navy one with worked lapels; 0 the slate gown with a vine at the hem, 1 the olive one in pleats, 2 the red velvet with a lace back. The first of each is
// the picture's own colours, and the rest are the same clothes in others: cloth, second (waistcoat, braid), trim (embroidery, buttons, gilding), mask and hair. No violet (Tuiolet's),
// no black with gold leaf (Ilyas's), nobody in all white.
const DRESS={m:[
  [['#33211f','#74402f','#8d857b','#7d5b3c','#6f5a42','#dcae92'],['#2b2f22','#5d5a34','#9a9272','#6a6238','#3a2a1c'],['#23292f','#4a5a62','#9aa0a0','#7b8288','#8b7a5c'],['#3b1f22','#6b4a3a','#a08a6c','#8a6a3e','#1f1815']],
  [['#4a2038','#6b1c3e','#b39a62','#421b31','#8e8f96','#dcc4b4'],['#1c3432','#2c5a54','#b39a62','#1a3330','#c4c0b6'],['#2c2f36','#5a2630','#a9a9ad','#2a2c33','#4a3a2e'],['#43311f','#7a4a22','#c0a05c','#3c2a1a','#a49a88']],
  [['#1a1d3a','#74757a','#7f869c','#666b76','#38281f','#d99a66'],['#3a1c22','#8a7f70','#a07c6c','#8a6a44','#241b18'],['#1f3227','#7c7a68','#8a9a80','#6c7468','#7a5a3a'],['#33291f','#8a8272','#a8946c','#8c7a50','#1c1714']],
  // (the cobra: snakeskin, the hood's lining, the gold in his scales, the mask; the peony: the damask's ground, its pale petals, the damask's figure, its red ones. One of each)
  [['#1a3528','#b3a280','#9a8a3a','#1a3a2d','#8a745c','#e2bda4']],[['#b47b79','#c2737a','#874549','#6c1020','#1e1715','#e0ac88']],
  // (the desert prince: the wrap, his scarf, gold, the visor; the magpie: his coat, the waistcoat, the lace over it)
  [['#b89c70','#7a2818','#b98a3c','#8a4412','#1f1a17','#cf935c']],[['#101a31','#4b627e','#2a3e61','#101a31','#121014','#6c3a22']],
  // (the stag: his velvet, the waistcoat, the twigs, the mask; the pheasant: his silk, brown cloth, the brocade's figure, the mask)
  [['#263e1c','#66402d','#7c4b34','#4a2c1c','#3a2115','#e6cdb8']],[['#7a2e13','#2a1913','#8a4c22','#8a4520','#20140f','#8a4f2e']],
  // (the envoy: his wool, green satin, the sash, the blindfold; the fox: his velvet, the lining and the bow's olive, brass, the mask)
  [['#29332e','#252f2a','#5a3a30','#0e111a','#827c70','#d8bfae']],[['#4e1613','#7c7044','#8e7038','#7c5c2a','#5e2817','#ecd2b8']]],
 w:[
  [['#475c70','#475c70','#a8714a','#475c70','#5a3b26','#dc9a63'],['#3d6153','#3d6153','#b59a5c','#3d6153','#1e1714'],['#7a4650','#7a4650','#c2a27a','#7a4650','#a8926c'],['#8a6a3c','#8a6a3c','#6a3a22','#8a6a3c','#3a2620']],
  [['#85856c','#85856c','#c0a05c','#a08a50','#3a2a22','#d6a583'],['#5f7a80','#5f7a80','#b8bcc0','#9aa0a6','#6a4a30'],['#8e5f4e','#8e5f4e','#c0a05c','#a88848','#1f1815'],['#6d7a56','#6d7a56','#b08a56','#8c6c3c','#9a8258']],
  [['#3f1811','#3f1811','#6e2219','#743026','#aca496','#e4ccb6'],['#17343a','#17343a','#2f6a6c','#23585c','#4a3324'],['#4a3216','#4a3216','#8a5a24','#8a6230','#231a16'],['#24382a','#24382a','#4a7a52','#3a6248','#8a5a36']],
  // (one of each: the viper: her scales, the lace behind them, gold, the mask; the koi: the red of her sleeves' organza, the pale of her skirt's, the wire in its edges, the mask)
  [['#0a2a25','#071f1b','#b98a3c','#143c22','#4e3b29','#e4cbb4']],[['#b04234','#b98e74','#c47e4c','#8a1512','#1c1714','#e0ac8c']],
  // (the orchid: her petals where they have no veins, the coral of their folds, the wire in their edges, the mask; the desert princess: her pleats, the rust of her scarf, gold, amber)
  [['#b0604a','#a03a28','#8a4426','#b23c26','#96602f','#e2a886']],[['#b3986e','#8a3a1a','#c9924a','#b85c16','#7a5c3a','#c98f5e']],
  // (the beetle: the green of her wing cases, the copper of the gauze, bronze, brass; the peacock: her satin, what is under the feathers, copper, enamel)
  [['#234a22','#8a3a1a','#8a6a48','#5c4a32','#14100f','#c98a60']],[['#15494e','#0f3238','#b8683a','#1c6a66','#7e3414','#935738']],
  // (the moth: her satin, the gloves, the bronze thread, the lacquer)
  [['#cfa294','#c98672','#665440','#6a120e','#17100e','#e8bca0']],
  // (Sorrel, who is nobody's guest: the coat and the mantle, the satin under it, the thread it is worked in, the gauze)
  [['#282425','#544a49','#453c3d','#6b6160','#b0adab','#3b2d3d']]]};
// The second twelve of the crowd, from his pictures of 30 December too (gents.js, ladies.js), by fit from 20 on: the gray frock coat, the teal jacket, the moss coat with cords, the brocade robe,
// the slate cape, the brick waistcoat; the jade velvet, the damask lady, the copper jacket, the petrol gown, the rose cloak, the taupe satin. Colors as above, the picture's own first.
Object.assign(DRESS,{m2:[
  [['#7d7e7a','#9a9993','#43454b','#7f7d77','#aeaba5','#c8a082'],['#4a5560','#7c8288','#2c3440','#6f767c','#c2beb4'],['#5a4a3c','#8a7c66','#35291f','#7a6a50','#8f8a82'],['#3f4a40','#7f8474','#242c26','#6c7468','#a39e94']],
  [['#113638','#4c2a15','#a8823a','#0e333e','#171412','#46301f'],['#4a1f26','#3a3020','#a8823a','#3a141b','#1c1512'],['#1f2b42','#5a4a2c','#9aa0a8','#182238','#2a1d14'],['#3e4222','#4a2418','#a8823a','#2e3218','#14100e']],
  [['#46472f','#1b1412','#987438','#5f4f2e','#14100f','#d2a488'],['#343b4a','#16161a','#8d939b','#5a626c','#3a2a1c'],['#4a2620','#1b1412','#a8823e','#6a4a2c','#241a14'],['#4c4238','#1a1614','#7a6a50','#6c5a3e','#6a5a48']],
  [['#5c5148','#2a1f1b','#7c5c4b','#565040','#4c4640','#c4937a'],['#2f4440','#1d2422','#5f8078','#3e5450','#5b534c'],['#4e2e2a','#241a18','#8a5a4a','#6a4634','#3a2e28'],['#3a4256','#1c2029','#6a7690','#555f70','#8f8a82']],
  [['#36475c','#2e3d53','#70767f','#18273e','#6b3b25','#dfb498'],['#4a2e2c','#3e2625','#9a8a6c','#2c1718','#3a2418'],['#2f4238','#283830','#8a9880','#1c2c24','#8a6a48'],['#4c463c','#403a32','#a39a86','#2e2a22','#1c1512']],
  [['#742413','#9c8f82','#2e0c0c','#450c12','#34261b','#dea586'],['#1f4044','#9a9486','#0d2224','#14343a','#241a14'],['#5a4a1f','#8f8a7c','#2a200a','#4a3c18','#5a3a22'],['#2c3350','#a39c90','#12162a','#1f2540','#6a4a30']]],
 w2:[
  [['#46564f','#46564f','#84563a','#2c4a42','#17110f','#ac7350'],['#5a2a30','#5a2a30','#a07c4a','#471f26','#241812'],['#2f3f58','#2f3f58','#8d939b','#243250','#4a3324'],['#5c4a2c','#5c4a2c','#a8823e','#4c3c20','#14100e']],
  [['#6f827e','#6f827e','#3d5862','#7f7a71','#98948a','#d8b090'],['#7f7064','#7f7064','#4c3a32','#8a7c62','#c8c4ba'],['#76806c','#76806c','#434f3c','#8a8a76','#8f8a82'],['#6f7a88','#6f7a88','#3c485a','#868c94','#6f6a64']],
  [['#955b40','#955b40','#c48a5e','#5c2814','#44251a','#d0956c'],['#3d5a58','#3d5a58','#7c9a8e','#284442','#3a2620'],['#84565c','#84565c','#c29a86','#6a3c42','#1c1512'],['#6a6a4c','#6a6a4c','#a8a27a','#4e4e34','#8a6a3e']],
  [['#323f45','#323f45','#a8823e','#243d47','#3c2e26','#dfae88'],['#4a2a2e','#4a2a2e','#a8823e','#3a1e22','#1c1512'],['#3e4a38','#3e4a38','#a8823e','#2e3a2a','#6a4a30'],['#5a4e40','#5a4e40','#b08a4a','#463c30','#a88a5c']],
  [['#6c3840','#38211f','#947076','#6e3731','#14100f','#cfa288'],['#2f4a4e','#1f2a2c','#6e8a88','#2c4a50','#3a2620'],['#5c5232','#2c2618','#968c62','#5a4c28','#1c1512'],['#3c4660','#1f2430','#7a86a0','#38445e','#6a4a30']],
  [['#807461','#3e481f','#6e4020','#465220','#7c5030','#dba67e'],['#6c7a78','#5a2a30','#6e4020','#5a2a30','#3a2a1c'],['#8a6a5c','#2f4a4a','#6e4020','#2f4a4a','#1c1512'],['#74785c','#6a4a24','#6e4020','#6a4a24','#6a2e1c']]]});
// (DRESS ends)
// one of them put into his clothes: fit, and which of its colours
const dressed=(G,fit,way)=>{const W=fit>19?DRESS[G.r+'2'][fit-20]:DRESS[G.r][fit],[col,vest,trim,mask,hair,skin]=W[way%W.length];return Object.assign(G,{fit,look:{col,vest,trim,mask,hair,skin},col,hair},G.r==='w'&&fit===24?{train:58,trail:58}:{});};
const GUESTS=(()=>{const L=[],C=['#3a2036','#1f3a44','#4a2a1c','#22324a','#3e3a22','#44202a','#2c2a44','#1f3b30'],D=['#7a2f4a','#2f6a72','#8a5a2a','#4a5a92','#7a7036','#8e3a3a','#5a4a8c','#3a7a5c'],H=['#1c1714','#3a2a1c','#6a5a48','#a89a84','#2a2228','#5a3a22'];
  // (the first eight stand about in the nearer groups till the flute is played)
  const wait=[['lantern',-1],['lantern',1],['guns',-1],['guns',1],['gods',-1],['gods',1],['sareth',-1],['sareth',1]];let w=0;
  COUPLES.forEach((c,i)=>{for(const r of['m','w']){const g=i<4?wait[w++]:null;L.push({id:r+i,r,pair:i,h:[1.02,.98,1.04,.97,1.0,1.03,.96,1.01][i%8]*(r==='m'?1:.985),col:(r==='m'?C:D)[(i*3+(r==='m'?0:2))%8],hair:H[(i*2+(r==='m'?0:3))%6],mask:1+(i*2+(r==='m'?0:1))%5,late:[3,0,6,2,8,5,10,7][i%8],group:g?g[0]:null,side:g?g[1]:0});}});
  const more=[['door','m',-1],['door','w',1],['arms','w',-1],['arms','m',1],['arms','w',0],['guns','m',0],['sareth','w',0],['ear','w',-1],['ear','m',1],['lab','m',-1],['lab','w',1]];
  more.forEach(([g,r,s],i)=>L.push({id:'g'+i,r,pair:null,h:.97+.02*(i%4),col:(r==='m'?C:D)[(i*5+1)%8],hair:H[(i*3+1)%6],mask:1+(i*3+2)%5,late:0,group:g,side:s}));
  // by the windows on our side, in threes: too far off to be heard, and only the films see them
  [-760,-330,130,620,1090,1560].forEach((x,k)=>[[-26,0,.3],[26,4,Math.PI-.3],[2,30,-Math.PI/2]].forEach(([u,v,turn],i)=>{const r=(k+i)%2?'w':'m';L.push({id:'f'+(k*3+i),r,pair:null,h:.97+.015*((k*2+i)%5),col:(r==='m'?C:D)[(k*3+i*5)%8],hair:H[(k+i*2)%6],mask:1+(k+i*2)%5,late:0,at:[x+u,-880-v],turn:-turn,talks:1});}));
  // the one who is not looking: his mask is the one Ilyas takes
  L.push({id:'mark',r:'m',pair:null,h:1.0,col:'#2a2f3e',hair:'#2a2228',mask:2,late:0,at:[1952,132],turn:2.75});
  // (Nobody beside anybody in the same clothes. NEAR: those he walks past, the first four couples and then the groups in their order, each in a picture's own colours: every one of the twelve there once, and
  // the first six between them. FAR: everyone else, whose fits go round and the colours a step slower. The cape, the robe and the rose cloak are for standing about in: nobody dances in them)
  const NEAR={m:[21,22,20,25,24,2,0,23,1],w:[25,23,20,22,21,0,24,1,2,0]},FAR={m:[1,21,0,22,25,2,20],w:[0,25,20,2,22,1,23,21],ms:[23,0,21,20,1,24,22,2,25],ws:[24,2,23,0,21,25,1,20,22]},near={m:0,w:0},far={m:0,w:0,ms:0,ws:0};
  for(const G of L){if(G.id==='mark'){dressed(G,2,0);continue;}if(G.pair==null?!G.at:G.pair<4){const i=near[G.r]++,f=NEAR[G.r][i];dressed(G,f,G.id==='g3'||G.id==='g10'?1:0);continue;}
    const k=G.r+(G.pair==null?'s':''),i=far[k]++,T=FAR[k],f=T[i%T.length];dressed(G,f,[1,2,0,3][(i+Math.floor(i/T.length)+(G.r==='w'?2:0))%4]);}
  // the ones everyone looks at, each standing alone where Ilyas goes by (pose: how he stands; he is made standing so, spike/three/standouts.js, princes.js, wilds.js, scaled.js, sheer.js, wings.js, lords.js and moth.js; train: how
  // far what is trailed lies out to the left of whoever wears it, trail: to the right)
  L.push(dressed({id:'cobra',r:'m',pair:null,h:1.04,mask:1,late:0,at:[1726,166],turn:Math.PI/2-.42,pose:'cobra'},3,0),dressed({id:'peony',r:'m',pair:null,h:1.02,mask:0,late:0,at:[1206,166],turn:Math.PI/2-.05,pose:'peony'},4,0),
    dressed({id:'magpie',r:'m',pair:null,h:1.03,mask:0,late:0,at:[-148,164],turn:Math.PI/2+.30,pose:'magpie'},6,0),dressed({id:'prince',r:'m',pair:null,h:1.03,mask:1,late:0,at:[-412,166],turn:Math.PI/2-.05,pose:'prince'},5,0),
    dressed({id:'stag',r:'m',pair:null,h:1.03,mask:1,late:0,at:[1450,168],turn:Math.PI/2+.04,pose:'stag',train:68},7,0),dressed({id:'pheasant',r:'m',pair:null,h:1.03,mask:1,late:0,at:[-788,166],turn:Math.PI/2+.36,pose:'pheasant',train:74},8,0),
    dressed({id:'koi',r:'w',pair:null,h:1.02,mask:0,late:0,at:[806,168],turn:Math.PI/2+1.02,pose:'koi',train:62},4,0),dressed({id:'viper',r:'w',pair:null,h:1.03,mask:1,late:0,at:[-1010,166],turn:Math.PI/2+.10,pose:'viper',trail:88},3,0),
    dressed({id:'princess',r:'w',pair:null,h:1.03,mask:0,late:0,at:[-332,166],turn:Math.PI/2,pose:'princess',train:40},6,0),dressed({id:'orchid',r:'w',pair:null,h:1.02,mask:1,late:0,at:[-662,170],turn:Math.PI/2-.90,pose:'orchid',train:48,trail:50},5,0),
    // (and five that stand further back, each in a gap between those before: the wall has no more room)
    dressed({id:'beetle',r:'w',pair:null,h:1.04,mask:1,late:0,at:[1792,246],turn:Math.PI/2,pose:'beetle',train:54,trail:54},7,0),dressed({id:'peacock',r:'w',pair:null,h:1.05,mask:0,late:0,at:[-490,244],turn:Math.PI/2,pose:'peacock',train:60,trail:60},8,0),
    dressed({id:'moth',r:'w',pair:null,h:1.04,mask:1,late:0,at:[1664,250],turn:Math.PI/2,pose:'moth',train:64,trail:64},9,0),dressed({id:'envoy',r:'m',pair:null,h:1.04,mask:1,late:0,at:[-945,248],turn:Math.PI/2,pose:'envoy'},9,0),dressed({id:'fox',r:'m',pair:null,h:1.03,mask:1,late:0,at:[-725,244],turn:Math.PI/2,pose:'fox'},10,0));
  return L;})();
// the ones with work to do: the band leader and his flute, the four who play for the waltz, the five on the lift; the executives round Tuiolet and the two who guard her
const STAFF=[{id:'leader',r:'m',h:1.03,col:'#5a4320',hair:'#c9c2b2',mask:3,at:[840,284],turn:1.9,part:'flute'},
  {id:'viol1',r:'w',h:.98,col:'#26343a',hair:'#3a2a1c',mask:1,at:[796,346],turn:1.5,part:'bow'},{id:'viol2',r:'m',h:1.0,col:'#22282e',hair:'#6a5a48',mask:4,at:[842,352],turn:1.6,part:'bow'},
  {id:'cello',r:'m',h:1.02,col:'#26262e',hair:'#1c1714',mask:5,at:[886,346],turn:1.6,part:'low'},{id:'harp',r:'w',h:.99,col:'#38303e',hair:'#a89a84',mask:2,at:[930,354],turn:1.8,part:'pluck'},
  {id:'drums',r:'m',h:1.0,col:'#3a1c1c',hair:'#1c1714',mask:0,at:[1120,372],turn:1.57,part:'drum',lift:1},{id:'bass',r:'w',h:1.0,col:'#2a1a22',hair:'#6a2a2a',mask:0,at:[1046,340],turn:1.4,part:'strum',lift:1},
  {id:'gtr1',r:'m',h:1.03,col:'#1e2024',hair:'#3a2a1c',mask:0,at:[1086,330],turn:1.5,part:'strum',lift:1},{id:'gtr2',r:'w',h:.98,col:'#3e2416',hair:'#2a2228',mask:0,at:[1160,332],turn:1.7,part:'strum',lift:1},
  {id:'decks',r:'m',h:1.01,col:'#20301e',hair:'#1c1714',mask:0,at:[1206,352],turn:1.8,part:'decks',lift:1},
  {id:'exec1',r:'m',h:1.0,col:'#2c2c34',hair:'#a89a84',mask:4,at:[392,432],turn:.4,part:'fawn',top:1},{id:'exec2',r:'w',h:.98,col:'#6a5a2a',hair:'#3a2a1c',mask:1,at:[418,470],turn:.7,part:'fawn',top:1},
  {id:'exec3',r:'m',h:1.02,col:'#3a2a22',hair:'#6a5a48',mask:5,at:[512,436],turn:2.7,part:'fawn',top:1},{id:'exec4',r:'m',h:.97,col:'#22343a',hair:'#c9c2b2',mask:3,at:[490,474],turn:2.4,part:'fawn',top:1},
  {id:'watch1',r:'m',h:1.16,col:'#16181c',hair:'#1c1714',mask:0,at:[326,450],turn:1.4,part:'guard',top:1},{id:'watch2',r:'m',h:1.14,col:'#16181c',hair:'#2a2228',mask:0,at:[574,450],turn:1.74,part:'guard',top:1}];
const TUI_AT=[450,424];
// Where everyone is now: [{who, x, z (toward us: -depth), y (how high the floor is), yaw, pose, b}], pose one of m, w (dancing at beat b of dance D), stand, talk, walk, bow, flute, play...
// (worked out from S.ball and the clock alone, so it is the same however often it is asked). The two dances have the crowd's own steps, on the house's bodies: DANCED below.
const DANCED={};
// (the waltz begins with the men on our side facing the women, and ends a quarter round, each pair along the room, so far on: BALL.drift)
function crowdDance(id){if(!DANCED[id])DANCED[id]=DANCE.danceNew(id==='waltz'?WALTZ:id==='groove'?[...GROOVE,...CODA]:['box','box','box','box'],{turn:id==='groove'?0:-Math.PI/2,x:id==='waltz'?BALL.drift:0,travel:id==='turn'?.5:BALL.travel});return DANCED[id];}
function crowdAt(t=S.t){const B=S.ball;if(!B||B.people==='gone')return[];const out=[],put=(who,x,d,yaw,pose,o)=>out.push(Object.assign({who,x,z:-d,y:ballH(x,d),yaw,pose,b:0,D:null},o));
  const D=B.dance,bt=D?DANCE.beatOf(D.map,t-D.t0):0,u=B.people==='lines'?clamp((t-B.t0)/2.6,0,1):B.people==='after'?1-clamp((t-B.t0-.4)/3.2,0,1):0;
  for(const G of GUESTS){
    // where each stands when nobody has called them
    let x,d,yaw,pose='talk';if(G.at){[x,d]=G.at;yaw=G.turn;if(!G.talks)pose=G.pose||'stand';}
    else if(G.group){const q=GROUPS[G.group],s=G.side;x=q[0]+s*25;d=q[1]+(s?0:20)+(G.r==='w'?3:0);yaw=s?(s<0?0:Math.PI)+(s<0?.35:-.35):Math.PI/2;}
    if(G.pair!=null){const c=COUPLES[G.pair],back=G.pair>=4;
      if(B.people==='dance'&&D){const late=G.late/100,b=bt-late,Dn=crowdDance(D.id);if(b<D.D.beats){put(G,c[0],c[1],0,G.r,{b:clamp(b,0,D.D.beats),D:Dn,pair:G.pair});continue;}}
      // the four at the back go round and round till the flute (two bars and two bars more, over and over)
      if(back&&(B.people==='mingle'||B.people==='after'&&u<=0)){const L=12*60/96,b=12+(((t-B.t0)/L)%1)*12-G.late/100;put(G,ROUND[G.pair][0],ROUND[G.pair][1],0,G.r,{b,D:crowdDance('turn'),pair:G.pair});continue;}
      // on the way into the lines, and in them: his place and hers, facing
      const Dn=crowdDance('waltz'),h=DANCE.home(Dn,G.r,0),lx=c[0]+h[0],ld=c[1]-h[1];
      if(B.people==='lines'||B.people==='dance'||B.people==='after'){const R=back?ROUND[G.pair]:null,x0=x??R[0]+(G.r==='m'?-20:20),d0=d??R[1],k=sstep(u),far=Math.hypot(lx-x0,ld-d0);const px=lerp(x0,lx,k),pd=lerp(d0,ld,k),on=u>.02&&u<.98&&far>12;
        put(G,px,pd,on?Math.atan2(-(ld-d0),lx-x0)+(B.people==='after'?Math.PI:0):u>=.5?h[2]:yaw??h[2],on?'walk':u>=.98||R===c?'stand':pose,{step:k*far,as:!on&&back?G.r+G.pair%3:null});continue;}}
    put(G,x,d,yaw,pose);}
  for(const G of STAFF){let[x,d]=G.at,y=null;if(G.lift){if(B.lift<=.01)continue;y=lerp(-BALL.lift.deep,BALL.lift.up,sstep(B.lift));}
    put(G,x,d,G.turn,G.part==='flute'&&B.call!=null&&t-B.call<3.2?'flute':G.part==='fawn'||G.part==='guard'?G.part:D||B.people==='mingle'?G.part==='flute'?'stand':G.part:'stand',{b:D?bt:(t-B.t0)*1.6,y:y??ballH(x,d)});}
  return out;}
// ---------- how they stand, talk and play ----------
// A body for whoever is not dancing, in the terms a dance gives one in (danceAt): on his own spot, facing along x, his right toward z. s: whose (so that no two sway together);
// b: the beat for those who play, the distance gone for one who walks
function standPose(B,o){const k=1.02*B.sz,h0=3*k+B.heel,L=B.th+B.sh,P=[o.px||0,h0+L*.985-(o.drop||0),o.pz||0],u=DANCE.nrm([Math.sin(o.lean||0),Math.cos(o.lean||0),o.side||0]),C=DANCE.madd(P,u,B.torso),ts=o.ts||0,fs=[Math.cos(ts),0,-Math.sin(ts)],rs=[Math.sin(ts),0,Math.cos(ts)],head=DANCE.madd(C,u,B.neck),
    A=o.A||[[2,h0,6.2*k],[-2.5,h0,-6.2*k]],sh=[1,-1].map(s=>DANCE.madd(C,u,-4.2*B.sz,rs,s*12.4*B.sz)),H=[o.R,o.L].map((q,i)=>{const s=i?-1:1,p=q?DANCE.madd(C,fs,q[0],rs,s*q[1],u,q[2]):DANCE.madd(sh[i],[0,-1,0],(B.ua+B.fa)*.93,fs,3,rs,s*3),d=DANCE.sub(p,sh[i]),l=DANCE.len(d),m=(B.ua+B.fa)*.985;return l>m?DANCE.madd(sh[i],d,m/l):p;});
  return{B,P,C,u,f:[1,0,0],r:[0,0,1],head,H,A,toe:o.toe||[[.98,0,.18],[.98,0,-.18]],K:[[1,0,.12],[1,0,-.12]],look:o.look||DANCE.madd(head,[1,0,0],60),th:0,ts,sh,yaw:0,held:[false,false]};}
function crowdPose(kind,B,t,s,b){const br=Math.sin(t*1.5+s*1.7),sw=Math.sin(t*.55+s*2.9),e=Math.sin(t*1.9+s*1.3),bt=b-Math.floor(b),hit=Math.exp(-bt*5);
  switch(kind){
  case'talk':return standPose(B,{pz:sw*1.6,drop:1+.5*br,ts:.12*sw,lean:.02,R:[17+3*e,9+3*sw,-15+5*Math.max(0,e)],L:s%2?[9,9,-31]:null});
  // (under a cape: the hand low, and out through its opening)
  case'cape':return standPose(B,{pz:sw*1.6,drop:1+.5*br,ts:.10*sw,lean:.02,R:[17+2.5*e,1.5+1.5*sw,-25+4*Math.max(0,e)]});
  case'fawn':return standPose(B,{drop:2,lean:.22+.03*br,R:[15,2,-20+2*e],L:[15,2,-22+2*e]});
  case'guard':return standPose(B,{drop:0,R:[6,3,-46],L:[6,3,-47],A:[[1,3.06*B.sz+B.heel,11],[1,3.06*B.sz+B.heel,-11]]});
  case'flute':return standPose(B,{drop:1+hit*1.5,lean:-.02+.06*Math.sin(b*2),side:.05*Math.sin(b),R:[12,33,7+hit],L:[14,14,7+hit]});
  case'bow':return standPose(B,{drop:1,lean:.05,ts:.3,R:[15,6+9*Math.sin(b*Math.PI),1],L:[21,8,5]});
  case'low':return standPose(B,{drop:9,lean:.14,R:[17,10+9*Math.sin(b*Math.PI),-26],L:[12,3,0]});
  case'pluck':return standPose(B,{drop:4,lean:.08,R:[22,4+3*Math.sin(b*TAU),-9],L:[22,4-3*Math.sin(b*TAU),-13]});
  case'strum':return standPose(B,{drop:5+2.5*hit,lean:-.02+.10*hit,side:.03*Math.sin(b*Math.PI),R:[12,5,-33+7*Math.sin(b*TAU)],L:[15,27,-19]});
  case'drum':{const a=Math.floor(b*2)%2,q=b*2-Math.floor(b*2),up=Math.max(0,1-q*2.4),dn=q>.55?(q-.55)/.45:0;return standPose(B,{drop:26,lean:.16+.05*hit,R:[23,8,-24+(a?16*dn:0)-4*up],L:[23,8,-24+(a?0:16*dn)-4*up],A:[[16,3*B.sz+B.heel,9],[16,3*B.sz+B.heel,-9]]});}
  case'decks':return standPose(B,{drop:4+2.5*hit,lean:.12+.07*hit,R:[23,8+2*Math.sin(b*TAU),-29],L:s%2&&b%8>4?[2,9,13]:[23,9,-29]});
  case'walk':{const ph=b/21,c=Math.cos(ph),n=Math.sin(ph),h0=3.06*B.sz+B.heel;return standPose(B,{drop:2+1.5*Math.cos(ph*2),lean:.05,R:[-13*c,9,-46],L:[13*c,9,-46],A:[[19*c,h0+Math.max(0,8*n),5.4],[-19*c,h0+Math.max(0,-8*n),-5.4]]});}
  case'rest':return standPose(B,{drop:.6+.3*br});
  // (the four there is one of each of: they are made standing like this, b below nought, and at the ball they breathe and shift a little about it)
  case'cobra':{const h0=3.06*B.sz+B.heel,q=b<0?0:1;return Object.assign(standPose(B,{drop:.8+.35*br*q,pz:.5*sw*q,side:(.022+.006*sw)*q,ts:(.10+.03*sw)*q,A:[[4,h0,5],[-3,h0,-7.5]],toe:[[.98,0,.10],[.52,0,-.85]],R:[1,16,-37],L:[3,18,-54.5]}),{one:'cobra',tilt:.03*q});}
  case'prince':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,e=Math.sin(t*1.1)*q;return Object.assign(standPose(B,{drop:1.4+.35*br*q,pz:.5*sw*q,side:(.05+.006*sw)*q,ts:(.06+.03*sw)*q,A:[[6,h0,-1],[-9,h0+2.4,4]],toe:[[.99,0,.06],[.80,-.30,.52]],R:[17,27+.5*e,-27+.6*e],L:[6.5,16,-38]}),{one:'prince',tilt:.24*q,K:[[1,0,.10],[.55,0,-.84]]});}
  case'magpie':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,e=Math.sin(t*.8+1)*q,P=standPose(B,{drop:1.0+.35*br*q,pz:-.5*sw*q,side:(-.02+.006*sw)*q,ts:(-.05+.02*sw)*q,A:[[2,h0,17],[0,h0,-9]],toe:[[.42,0,.91],[.97,0,-.22]],R:[12,17,-47],L:[11,37+.4*e,-8+.5*e]});return Object.assign(P,{one:'magpie',tilt:.05*q,look:DANCE.madd(P.head,[1,.14*q,-.26*q],60),K:[[.9,0,.42],[1,0,-.1]]});}
  case'stag':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:.9+.35*br*q,pz:.5*sw*q,side:(.02+.006*sw)*q,ts:(.05+.02*sw)*q,A:[[6,h0,3],[-6,h0,-4.5]],toe:[[.97,0,.18],[.50,0,-.86]],R:[10,20,-37],L:[2,17,-54.5]});return Object.assign(P,{one:'stag',tilt:.03*q,look:DANCE.madd(P.head,[1,.06*q,.62*q],60)});}
  case'pheasant':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:2.0+.35*br*q,pz:-.4*sw*q,side:(-.045+.006*sw)*q,lean:-.05*q,ts:(-.05+.02*sw)*q,A:[[-11,h0+2.2,2],[12,h0,-1]],toe:[[.93,-.28,.10],[.92,0,.40]],R:[2,15.4,-41],L:[15.5,9,-23]});return Object.assign(P,{one:'pheasant',neck:2.4,tilt:-.05*q,look:DANCE.madd(P.head,[.20,.15*q,-1.0*q],60),K:[[1,0,.1],[1,0,.12]]});}
  case'viper':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:.6+.35*br*q,pz:-3.2+.4*sw*q,side:.10+.005*sw*q,ts:(-.05+.02*sw)*q,A:[[4,h0,2.0],[-5,h0,-6.5]],toe:[[.96,0,.26],[.90,0,-.42]],R:[5.5,13.2,-35.8],L:[5,17.8,-32]});return Object.assign(P,{one:'viper',tilt:-.02*q,look:DANCE.madd(P.head,[1,-.10*q,.02*q],60)});}
  case'koi':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{px:2.5,drop:1.2+.35*br*q,pz:.4*sw*q,lean:-.17,side:.01*sw*q,ts:(.10+.02*sw)*q,A:[[5,h0,4.5],[-4,h0,-4.5]],toe:[[.98,0,.10],[.94,0,-.30]],R:[17,6,-17.5+.5*br*q],L:[7.5,14,-34.5]});return Object.assign(P,{one:'koi',neck:1.8,tilt:.16*q,look:DANCE.madd(P.head,[1,-.06*q,-.80*q],60)});}
  case'orchid':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(Object.assign({},B,{ua:25.5,fa:22.5}),{px:2,drop:1.0+.35*br*q,pz:.4*sw*q,lean:-.10,side:.01*sw*q,ts:(.02*sw)*q,A:[[4.5,h0,4.2],[-4,h0,-4.4]],toe:[[.98,0,.10],[.94,0,-.30]],R:[17.2,.5,-21.5+.4*br*q],L:[12.9,8,-2.2]});return Object.assign(P,{one:'orchid',pole:[[.35,-1,-.1],[-.1,-1,-.1]],neck:1.6,tilt:-.10*q,look:DANCE.madd(P.head,[1,-.12*q,.62*q],60)});}
  case'beetle':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:.8+.35*br*q,pz:.6+.3*sw*q,ts:(.012*sw)*q,A:[[2,h0,5.6],[-2,h0,-5.6]],R:[4.6,16.6,-39.4],L:[23.4,14.2,-48.6]});return Object.assign(P,{one:'beetle',tilt:0,look:DANCE.madd(P.head,[1,-.02*q,.03*sw*q],60)});}
  case'peacock':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:.8+.35*br*q,pz:3.2+.4*sw*q,side:-.055+.005*sw*q,ts:(.05+.02*sw)*q,A:[[5,h0,-1.6],[-4,h0,3.4]],toe:[[1,0,-.04],[.98,0,.12]],R:[3.5,21.5,-56],L:[2.5,20.5,-56]});return Object.assign(P,{one:'peacock',tilt:.02*q,look:DANCE.madd(P.head,[1,-.03*q,.04*sw*q],60)});}
  case'envoy':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:-.6+.25*br*q,pz:.4*sw*q,side:.006*sw*q,ts:(.015*sw)*q,A:[[5,h0,5.6],[-3,h0,-5.0]],toe:[[.90,0,.44],[.97,0,-.22]],R:[2.5,17.6,-57.0],L:[2.5,16.8,-57.0]});return Object.assign(P,{one:'envoy',tilt:.06*q,look:DANCE.madd(P.head,[1,-.02*q,(-.16+.03*sw)*q],60)});}
  case'fox':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:-.6+.25*br*q,pz:-.4*sw*q,side:.006*sw*q,ts:(.012*sw)*q,A:[[2,h0,4.6],[1,h0,-4.8]],toe:[[.97,0,.22],[.98,0,-.16]],R:[1.5,24.0,-57],L:[3.5,19.4,-57]});return Object.assign(P,{one:'fox',neck:2.2,tilt:.02*q,look:DANCE.madd(P.head,[.60,.02*q,-.80*q],60)});}
  case'moth':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:.8+.35*br*q,pz:.3*sw*q,side:.004*sw*q,ts:(.012*sw)*q,A:[[3,h0,3.6],[-2,h0,-3.6]],toe:[[1,0,.06],[1,0,-.06]],R:[6.0,15.6,-54.6],L:[6.0,14.8,-54.6]});return Object.assign(P,{one:'moth',tilt:.015*q,look:DANCE.madd(P.head,[1,-.02*q,.03*sw*q],60)});}
  // (Sorrel: her hands out to both sides, open and low, as one who bids a room be easy; her left foot forward)
  case'sorrel':{const h0=3.06*B.sz+B.heel-2.6,q=b<0?0:1,e=Math.sin(t*.9)*q;B=Object.assign({},B,{heel:B.heel-2.6});const P=standPose(B,{drop:.6+.3*br*q,pz:.3*sw*q,side:.004*sw*q,ts:(.012*sw)*q,A:[[-2,h0,4.2],[6,h0,-3.8]],toe:[[1,0,.10],[1,0,-.06]],R:[12.5,34.5+.4*e,-41.5+.6*e],L:[12.0,35.5-.4*e,-41.5-.6*e]});return Object.assign(P,{one:'sorrel',tilt:.02*q,look:DANCE.madd(P.head,[1,-.02*q,.04*sw*q],60)});}
  case'princess':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:1.2+.35*br*q,pz:2.6+.3*sw*q,side:-.065+.004*sw*q,ts:(.015*sw)*q,A:[[10,h0,-2.6],[-6,h0,2.6]],toe:[[1,0,.02],[.99,0,.10]],R:[4,38,-43.5],L:[4,38.5,-46]});return Object.assign(P,{one:'princess',tilt:0,look:DANCE.madd(P.head,[1,-.04*q,.03*sw*q],60)});}
  case'peony':{const h0=3.06*B.sz+B.heel,q=b<0?0:1;return Object.assign(standPose(B,{drop:2.2+.35*br*q,pz:.6*sw*q,side:(-.03+.008*sw)*q,ts:(-.08+.03*sw)*q,A:[[1,h0,17],[2,h0,-16]],toe:[[.76,0,.65],[.76,0,-.65]],R:[1,16.5,-41],L:[5,23,-52.5]}),{one:'peony',tilt:-.20*q});}
  default:return standPose(B,{pz:sw*1.3,drop:1+.4*br,R:[8,1,-39],L:[9,1,-38]});}}
// The whole of them for one picture: rows, each a body in its own terms, and list, who is where in which of them: {who, x, y, z, yaw, h, row}. Those who dance the same dance no
// further apart than a few hundredths of a beat share a row: three of them do for sixteen dancers.
const LATE_STEPS=3;
function crowdScene(t=S.t){const L=crowdAt(t),rows=[],keys=new Map(),list=[];
  L.forEach((e,i)=>{const w=e.who;let row,yaw=e.yaw;if(e.D){const q=Math.round(w.late/10*(LATE_STEPS-1))/(LATE_STEPS-1)*.09,b=Math.max(0,e.b+w.late/100-q),k=e.D.moves.length+':'+e.D.turn+':'+q.toFixed(3)+':'+(e.D.x||0);let v=keys.get(k);if(!v){const p=DANCE.danceAt(e.D,Math.min(b,e.D.beats));v={m:rows.push(p.m)-1,w:rows.push(p.w)-1};keys.set(k,v);}row=v[e.pose];yaw=0;}
    else if(e.as&&keys.has(e.as))row=keys.get(e.as);else{row=rows.push(crowdPose(e.pose==='talk'&&w.r==='m'&&w.fit===24?'cape':e.pose,DANCE.HOUSE[w.r],t,i,e.pose==='walk'?e.step:e.b))-1;if(e.as)keys.set(e.as,row);}
    list.push({who:w,x:e.x,y:e.y,z:e.z,yaw,h:w.h,row,play:e.pose});});
  return{rows,list};}
// ===== BALLROOM END =====
