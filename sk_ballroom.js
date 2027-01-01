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
// The great door at the head of the stair. S.ball.gate {t, shut, lit}: when it is opened as it should be (its lock turns, its short rays draw back from it, light gets out round it, it gives,
// and it swings in, heavy), when it is shut again, how light it is behind it. S.ball.grand: when somebody only runs out through it. gateAt: turn and draw, 0 to 1; open, 0 to 1 of the whole
// way; leak, the light between the leaves before they part; spill, what falls out over the landing and the stair; lit, how light it is in there
const GREAT={turn:[.40,1.10],draw:[1.00,1.60],give:[1.85,2.45],swing:[2.60,6.40],shut:3.0,all:6.4};
function gateAt(t){const B=S.ball,g=B&&B.gate,k=(s,a)=>sstep((s-a[0])/(a[1]-a[0])),N={turn:0,draw:0,open:0,leak:0,spill:0,lit:0};if(!B)return N;
  if(g&&t>=g.t){const s=t-g.t,L=g.lit??1,u=clamp((s-GREAT.swing[0])/(GREAT.swing[1]-GREAT.swing[0]),0,1),w=u*u*u*(u*(u*6-15)+10);let open=.022*k(s,GREAT.give)+.978*Math.pow(w,.92),turn=k(s,GREAT.turn),draw=k(s,GREAT.draw),leak=.30*turn*clamp(s*2,0,1)+.45*draw+.55*k(s,GREAT.give);
    if(g.shut!=null&&t>=g.shut){const q=(t-g.shut)/GREAT.shut,c=1-sstep(q);open*=c;draw*=1-sstep((q-1)*3);turn*=1-sstep((q-1.1)*3);leak=(1-sstep((q-.9)*4))*1.1*(1-sstep((open-.02)/.10));}
    else leak*=1-sstep((open-.03)/.12);
    return{turn,draw,open,leak:leak*L,spill:L*sstep(open/.55)*.85+L*.15*sstep(open/.05),lit:L*(open>0?1:0)};}
  if(B.grand!=null&&t>=B.grand){const o=sstep((t-B.grand)/.5);return{turn:0,draw:0,open:o,leak:0,spill:.22*o,lit:.42};}return N;}
// how high the floor is at a place: the steps, the landing, the band's stage
function ballH(x,d){const S0=BALL.stair,L=BALL.land,P=BALL.pit,a=Math.abs(x-S0.x);if(x>P.x0&&x<P.x1&&d<L.d0-2&&d>=pitEdge(x))return P.h;if(d>=L.d0-2)return a<=L.w/2?L.h:0;if(d<S0.foot)return 0;
  const k=Math.min(S0.n,Math.floor((d-S0.foot)/((S0.top-S0.foot)/S0.n))+1),w=S0.w/2+S0.flare*Math.pow(1-(k-1)/S0.n,2);return a<=w?k*S0.rise:0;}
storyArena('ballroom',{label:'Ballroom',name:'The ballroom',ground:(x,d)=>GB-ballH(x,d==null?100:d),wall:null,far:400,minX:BALL.x0+40,maxX:BALL.x1-40,wide:[BALL.x0+4,BALL.x1-4]});
// the service wing: the hallway from the ballroom's service door at its right end, and the security office at its left, through a doorway
const WING={x0:-480,x1:900,far:206,h:252,door:{x:826,w:70,h:154},part:{x:-14,w:12},office:{x0:-480,x1:-20},
  desk:{x:-318,d:112,w:128,h:46},chair:{x:-318,d:130},case:{x:-128,d:204,w:92,y:74,h:52},screens:{x0:-440,x1:-226,y:104,h:66},
  // where the cover comes out of the walls: his, and theirs
  cover:[[168,16,96],[372,84,170],[452,14,84],[560,78,168]],
  at:{enter:[812,176],drop:[560,120],case:[-168,164],desk:[-216,84],out:[-44,110],fight:[122,84],star:[760,120],last:[[212,90],[330,90]]}};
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
// of it, which only the films see (a depth under nothing). GOROUND: where those who are dancing already when he comes in go round till the flute is played: four behind the
// statues, the rest out on our side of the floor. The first four stand about and talk till then.
const COUPLES=[[150,96],[300,96],[600,96],[750,96],[-150,96],[0,96],[900,96],[1050,96],[-300,96],[1200,96],[-450,96],[1350,96]],GOROUND=[null,null,null,null,[-150,268],[-410,262],[1206,262],[1460,268],[-560,-60],[1480,-70],[-760,-250],[1690,-240]];
for(const[d,x0,n]of[[-112,-390,11],[-322,-306,10],[-540,-390,11]])for(let i=0;i<n;i++){const c=[x0+i*168,d];COUPLES.push(c);GOROUND.push(c);}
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
  [['#29332e','#252f2a','#5a3a30','#0e111a','#827c70','#d8bfae']],[['#4e1613','#7c7044','#8e7038','#7c5c2a','#5e2817','#ecd2b8']],
  // (the land baron: his brocade, the neckcloth, the wheat on his mask, the mask; the climber: his velvet, his boots, steel, the glass over his eyes)
  [['#6a3428','#464f22','#8c6c38','#33351f','#6a4e34','#e0a48a']],[['#5c622c','#454b22','#b8bcc0','#265012','#866848','#e6c2a8']],
  // (the band: its leader, his silk, the velvet, gold, the wire of his mask; the second violin, his wool, the waistcoat, gold, the mask)
  [['#b0a494','#4e3022','#785a2a','#70522a','#aaa49a','#c98a64']],[['#22381e','#5a3c28','#b4935a','#22382a','#7e5c3e','#f0c6a6']],
  // (the cellist, playing and on his feet: his wool, the waistcoat, gold thread, the mask; his hair, and his skin)
  [['#50633b','#4a2a18','#a8823e','#22402c','#7a756c','#cf9266']],[['#50633b','#4a2a18','#a8823e','#22402c','#7a756c','#cf9266']],
  // (her two bodyguards, watch.js: the broad one, his coat, the ash of its collar, her violet along its edges, steel, no hair; the lean one the same, and his hair)
  [['#454d56','#8d948f','#594a7c','#9aa4ae','#14121a','#2a2530']],[['#666764','#2c3132','#4c2f78','#9aa4ae','#3a3029','#d3a68d']]],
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
  [['#282425','#544a49','#453c3d','#6b6160','#b0adab','#3b2d3d']],
  // (the saleswoman of Hallowell Arms: her silk, the strap, the buttons, the brass over her eyes)
  [['#93692a','#4a2616','#86683a','#927a3c','#5c3018','#e6c0a4']],
  // (the first violin: her wool, the cords of the mask, gold, the mask)
  [['#263a22','#1a2c1a','#b4935a','#22382a','#33211a','#eec4aa']],
  // (the harpist, playing and on her feet: her crepe, the sash, gold thread, the ribbon of the mask)
  [['#3f4b3e','#452b22','#b08a4c','#29402f','#776d64','#f6d6be']],[['#3f4b3e','#452b22','#b08a4c','#29402f','#776d64','#f6d6be']]]};
// The groove band, by fit from 30 on (groove.js), all of them with Ilyas's skin. Theirs is a list of its own, so that a new guest never takes a place of theirs.
DRESS.groove={
  // (the drummer: his hide, linen, the welts, his boots; the lead guitarist: his jacket, the net, the sash, his trousers; the DJ: ochre silk, rust linen, the scarf, his slippers)
  m:[[['#5a2822','#f2e2c2','#9c5230','#5e2c22','#8a2e28','#3b2d3d']],[['#6e4634','#c2b08e','#96432e','#b8986a','#3a2c26','#3b2d3d']],[['#d6944e','#963a28','#bcab84','#b9713a','#141014','#3b2d3d']]],
  // (the bassist: ochre, her leather, copper, her boots; the rhythm guitarist: linen, her sash, the thread of her border, her boots)
  w:[[['#b97d30','#d05a22','#a5663e','#ac3c1e','#601d15','#3b2d3d']],[['#d6c6ac','#a84628','#6a5642','#6e5a46','#94491f','#3b2d3d']]]};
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
// Those nobody sent a picture of: a line each (spike/three/made.js: read). Who it is, a man or a woman; what they have on, their hair, their ears; the face; the mask, and what is painted on it; the
// patterns of their three cloths and what those are made of; the neck and hem of a gown; the colors: cloth, second cloth, trimming, what goes over it, mask, hair, skin, stones, metal, eyes, trousers,
// shoes, gloves; and how the face differs from the one it is made on.
DRESS.made=[
  ['m4','m','t.breeches c.short v.double s.plain l.shawl n.jewel h:knot e:a:cuffs','m14','domino+beads 31','scales silk bloom','0 4 4','','#4b4022 #192a24 #7d613b #673527 #182821 #1f1812 #4e2e1d #2a7a80 #a26335 #5a4424 #5b5248 #3a2418 #372a25','-.034 .011 -.004 -.322 -.052 .425 -.013 .052'],
  ['w4','w','body s.gloves k.mermaid f.low b.leaves j.pearls h:twin e:a:drops','w14','leaf+crown 22','silk lattice spray','2 4 2','vee fan 10','#25303d #5a564f #60666c #512428 #85604d #582f1a #d0a78a #2a7a80 #75746d #5a4424 #4c4537 #1a1412 #352a24','.043 -.056 .035 -.407 -.156 -.17 -.049 .015'],
  ['m5','m','t.narrow c.tunic s.cuffed l.stand n.bow o.ribbon h:slick e:a:studs','m0','low 20','scales moire moire','0 1 4','','#391d23 #545448 #715e3b #5c452f #4b4a40 #3f2617 #905b3c #1f7a5a #bd9c4d #3a2a1c #5c5d50 #3a2418 #905b3c','.032 .069 -.025 .122 .204 -.067 -.047 .1'],
  ['w5','w','body s.long k.pleats f.cowl o.flower b.chains j.choker h:straight e:c:cuffs','w1','low+metal+gem 8','plain scroll scales','2 1 2','scoop beads 10','#682b2c #1a222f #716b5b #5e5541 #1b202e #140f0d #8c5a3b #2a5a9a #c2ac7a #6a7a80 #412d25 #2a1c14 #aaa392','-.001 .048 -.042 -.086 -.113 -.146 .018 .056'],
  ['m6','m','t.straight c.double s.plain l.wing n.chain o.epaulettes h:crop e:e:studs','m11','slit+plume 4','plain crush spray','2 1 2','','#3e5251 #5c6d66 #7d704f #573a30 #405f56 #803e1e #d7a884 #a05020 #b79b6f #38261a #2c373c #1a1412 #929087','-.002 -.064 .086 .282 -.041 .362 .036 .022'],
  ['w6','w','body s.gloves k.petals o.watteau b.belt h:pixie e:d:hoops x:flower','w11','domino+fringe 24','bone dots sprig','1 1 4','straps lace 8','#705f44 #37291d #665430 #28392f #2a3e31 #1f1611 #c68c6f #8a1c24 #b8a05d #3a2a1c #4b4439 #1a1412 #605e5a','.043 .055 -.071 .238 -.285 .206 .008 .031'],
  ['m7','m','t.straight c.frock v.double s.cuffed l.hood n.stock h:bald e:a','m5','brow+edge 23','crush dots trellis','1 1 4','','#1c252d #133b2e #7c663e #71543c #21494c #514c46 #4c2e1d #8a1c24 #a66339 #4a6a7a #242e28 #2a1c14 #5a5855','.027 .031 .018 .406 -.232 .34 .016 .033'],
  ['w7','w','body s.puff k.bustle f.scales o.fan b.cord h:loops e:c:cuffs x:pearls','w7','band+metal 12','silk plain plain','4 1 2','halter fan 17','#533019 #222d2e #876b45 #223232 #715a30 #1d1611 #75462a #a8b0b8 #b7934a #5a4424 #453d32 #20242a #aaa293','-.01 -.065 -.044 -.151 .269 -.239 .033 -.034'],
  ['m8','m','t.breeches c.long s.puffed l.wing n.chain o.flower h:parted e:e:drops','m15','brow+edge 1','pin moire chevron','0 1 0','','#725d1d #202d31 #88703a #401b18 #344127 #b7b2a4 #daa981 #a05020 #b99e47 #7a6a3a #424244 #1a1412 #7f7b70','.016 .063 -.046 -.281 -.191 .187 .021 -.051'],
  ['w8','w','body s.cap k.aline o.fan b.cord j.bib h:high e:a:hoops x:pearls','w7','beak+gem 6','crush damask chevron','4 0 2','square beads 8','#394a5c #7d6a4f #5e676e #53462e #555659 #392617 #47291d #2a7a80 #8b6a42 #4c6a48 #402f24 #20242a #888478','-.018 .048 -.013 .361 .116 .033 -.029 .066'],
  ['m9','m','t.breeches c.sleeveless v.low s.full l.stand n.bow o.feathers h:bald e:b:cuffs','m3','half+crown 18','pin leaves scroll','1 1 4','','#6b5e4d #44392f #876d45 #3a453e #71492b #76726e #d6a684 #2a5a9a #a29f94 #3a2a1c #62594e #20242a #3f322c','-.042 -.006 -.064 .309 .073 .119 -.029 .068'],
  ['w9','w','body s.jacket k.bustle f.buttons o.stole b.cord j.pearls h:ringlet e:f:chains','w5','low+edge+ties 15','plain sprig moire','4 4 4','square lace 17','#3b151c #5f5742 #816644 #2e3732 #59533d #32221a #d7a684 #5a7a2a #925032 #2c4a5a #322f2b #2a1c14 #54524e','-.004 -.014 .012 .16 -.308 -.121 -.026 -.066'],
  ['m10','m','t.narrow c.long s.wide l.wing n.jabot h:wave e:a','m1','low+plume+gem 17','crush moire suns','4 1 0','','#62251b #82634a #2d1412 #23282f #631a18 #2f1e15 #c98f6d #1f7a5a #b69549 #5a4424 #2d2d34 #2a1c14 #a79475','.048 .04 .013 -.356 -.035 .322 0 -.022'],
  ['w10','w','body s.jacket k.column f.bow o.watteau h:bun e:d:hoops x:pearls','w14','leaf+tear 27','leaves crush scroll','1 4 0','vee vine 8','#362015 #6e4831 #8e693e #1b2a29 #3b2115 #8b6f49 #925f3e #a8b0b8 #76746e #2c4a5a #2a3630 #3a2418 #868178','-.022 .064 -.011 .093 .241 .005 -.042 .049'],
  ['m11','m','t.boots c.tails v.high s.puffed l.fur n.chain h:long e:f','m11','crest+metal+gem 11','moire plain harlequin','0 1 0','','#556771 #2f3f4b #646865 #5f4338 #52676f #804c2a #d09d80 #2a5a9a #c6ac83 #2c4a5a #334550 #2a1c14 #908c84','.026 -.039 .057 -.25 -.114 -.282 -.006 .043'],
  ['w11','w','body s.jacket k.tiers f.sun o.capelet b.chains h:pony e:d:hoops x:flower','w5','slit+metal+gem 29','bloom wool stripe','0 4 0','boat key 20','#183438 #705231 #816f40 #543122 #193436 #402b19 #4b2e1e #1f7a5a #9b5532 #4a6a7a #504a40 #1a1412 #605d59','-.026 .051 .003 -.28 .243 -.419 -.039 .093'],
  ['m12','m','t.straight c.wrap s.puffed l.stand n.chain h:curls e:a:cuffs','m12','beak+beads 19','sprig spray dots','2 4 2','','#684444 #382121 #836449 #3c4646 #8c826b #aeaba2 #d3a688 #c8b8a0 #906c40 #4a6a7a #3c2d24 #20242a #a6987a','.034 .02 -.066 -.06 -.176 .443 .004 -.061'],
  ['w12','w','body s.jacket k.split b.leaves h:rolls e:b:drops','w3','crest+gem 5','crush moire scroll','4 4 0','vee lace 12','#644d25 #271f17 #91703b #1b2e31 #634b28 #412b18 #70432a #2a7a80 #7f7e77 #5a4424 #33302c #3a2418 #9f8866','-.032 -.028 .011 .163 -.32 .341 -.021 -.093'],
  ['m13','m','t.breeches c.frock v.low s.cuffed l.shawl n.jewel o.flower h:tail e:e','m8','round+edge+ties 26','silk silk damask','2 4 4','','#505a4c #2e372f #7b6f50 #5a3e2f #90806c #75716c #4e2d1e #a05020 #b49e56 #6a7a80 #554e45 #1a1412 #b3ac9f','-.009 .047 .062 -.006 -.198 -.325 .017 -.001'],
  ['w13','w','body s.drop k.pleats f.cowl o.fan j.bib h:bob e:c:chains x:plume','w2','half+gem 30','moire moire moire','4 1 0','off wave 12','#3d191b #675f47 #856e40 #2b332d #57585b #8f734c #92603c #a8b0b8 #975e35 #4c6a48 #554c42 #3a2418 #87837a','.048 .045 .057 -.265 -.348 .395 .044 .08'],
  ['m14','m','t.straight c.frock v.high s.plain l.notch n.jewel h:braid e:a','m2','leaf+beads+edge 7','pin wool silk','0 1 4','','#7b7051 #5a412f #715b39 #2f3f42 #1f4542 #987750 #d7a584 #5a7a2a #75736d #7a6a3a #262e33 #20242a #a69274','-.007 -.034 .052 -.301 .075 -.124 .026 .096'],
  ['w14','w','body s.bell k.swags f.cowl b.cord j.choker h:braids e:a:studs x:flower','w15','heart 21','eyes crush harlequin','4 0 0','queen vine 20','#204544 #7b5e40 #6b6c60 #452220 #364f47 #6e6a66 #d0a58a #1f7a5a #946d42 #4c6a48 #242e29 #20242a #615e5b','.004 .062 .008 .123 .299 .012 -.049 -.055'],
  ['m15','m','t.wide c.short v.double s.cuffed l.wing n.tie o.flower h:crop e:f:cuffs','m4','half+horns 27','bloom plain damask','4 4 2','','#70372a #253537 #8e633e #3a4c3f #314c45 #1d1510 #d5a586 #8a1c24 #afaba1 #7a6a3a #4f4f51 #1a1412 #827f74','-.043 -.044 .081 -.345 -.239 .371 -.021 -.09'],
  ['w15','w','body s.wing k.points f.buttons b.chains j.choker h:bun e:d:hoops x:comb','w0','heart+leaves 28','wool silk scales','4 1 4','boat lace 14','#587361 #36493e #806c4c #5f4535 #6e3922 #140f0d #c4906e #c8b8a0 #baa05a #7a6a3a #32302b #1a1412 #40322b','-.017 -.027 .02 .005 -.026 .134 .022 -.003'],
  ['m16','m','t.narrow c.long s.plain l.stand n.tie o.feathers h:crop e:e','m10','beak+rays 3','fans wool stripe','0 0 2','','#222f25 #623727 #7e603b #675b3b #765d46 #16110f #75462f #5a7a2a #a66338 #5a4424 #4f4739 #1a1412 #62615c','.018 -.01 -.037 .262 -.345 -.092 .011 -.009'],
  ['w16','w','body s.bare k.swags o.feather b.sash h:tower e:a:cuffs','w4','leaf+leaves 16','moire crush scroll','4 1 4','net vine 17','#764839 #2f3c38 #8b6741 #525e4c #6a231d #80562f #ab7251 #1f7a5a #bda46c #2c4a5a #48484a #2a1c14 #89857b','.007 .019 -.007 -.075 -.255 .384 .054 .059'],
  ['m17','m','t.narrow c.long s.wide l.wing n.bow o.ribbon h:curls e:f:studs','m9','slit 18','moire spray suns','0 1 4','','#4b4224 #1e261c #948238 #42231b #43251b #723821 #88593a #5a7a2a #915b36 #7a6a3a #222a1f #20242a #88593a','.011 -.005 -.037 -.413 -.027 .089 -.05 .021'],
  ['w17','w','body s.bishop k.split f.low o.flower b.chains h:curls e:e:cuffs x:pearls','w10','beak+gem 2','stripe wool silk','0 1 2','deep - 8','#515255 #252c32 #686864 #512829 #20403d #74706c #9e6c4c #5a7a2a #aca9a0 #6a7a80 #525255 #3a2418 #a49076','.043 .012 -.067 -.087 .084 .302 .011 -.073'],
  ['m18','m','t.straight c.tunic s.puffed l.stand n.jabot b.belt h:mop e:c:studs','m7','brow+beads+edge 14','chevron leaves spray','4 4 4','','#315245 #626e56 #816b4a #54291a #2b2725 #140f0d #885739 #a05020 #b09649 #5a4424 #392720 #20242a #aaa292','.048 .015 -.016 -.4 -.031 .136 .033 .061'],
  ['w18','w','body s.bell k.petals f.scales o.fan b.chains h:bun e:f:cuffs','w4','brow 13','moire wool crush','1 0 0','queen lace 10','#181f31 #6a2e25 #716a5b #635b44 #39574d #5c3920 #c88e6f #a8b0b8 #b39643 #38261a #474749 #1a1412 #9e8b6e','-.035 -.031 .021 .426 .102 -.044 -.007 -.08'],
  ['m19','m','t.breeches c.sleeveless v.high s.full l.wing n.jewel o.flower h:wave e:a','m7','leaf+beads+edge 10','plain wool lattice','2 1 0','','#242527 #572923 #5f6367 #434b42 #495148 #2c1c13 #392317 #2a5a9a #8d5935 #6a7a80 #504a41 #3a2418 #3c2f2a','-.041 .029 .036 .079 -.316 -.053 .049 .024'],
  ['w19','w','body s.bare k.tiers o.sash h:twin e:c:studs x:comb','w5','half+crown 0','wool stripe spray','2 1 4','heart scallop 12','#735742 #513b2e #886044 #334547 #684c39 #97734b #d4a987 #c8b8a0 #955c37 #5a4424 #303036 #2a1c14 #a69376','.022 -.026 -.006 .072 -.236 .402 .04 -.075'],
  ['m20','m','t.breeches c.double s.wide l.stand n.chain h:tail e:f','m6','low+metal+gem 25','moire plain spray','4 0 2','','#75654d #1d4752 #80744c #693725 #1b4955 #b6a481 #cf987c #5a7a2a #947348 #4c6a48 #1d4a5b #2a1c14 #64625e','.008 .03 .005 .203 -.006 .373 .054 -.024'],
  ['w20','w','body s.flutter k.mermaid b.belt j.choker h:side e:d:hoops','w6','beak+edge+ties 9','pin moire silk','0 0 4','scoop vine 8','#50281e #202929 #8a6d42 #223131 #515355 #8d6130 #c08962 #c8b8a0 #c09c55 #4c6a48 #252f29 #20242a #3c312a','.053 .064 .002 -.162 -.282 -.439 .05 .005'],
  ['m21','m','t.breeches c.tails v.low s.plain l.notch n.jabot o.epaulettes h:curls e:f','m10','leaf+horns 30','wool crush spray','1 1 2','','#5c6e64 #394e4d #81734b #52372b #425a58 #9e8353 #d3a288 #2a5a9a #73716c #5a4424 #434345 #20242a #ada595','-.009 -.045 -.044 -.217 .147 -.119 -.004 -.077'],
  ['w21','w','body s.bell k.aline f.wrap o.feather b.chains h:twin e:f:drops x:tiara','w8','band+edge+ties 29','feathers wool feathers','4 1 2','vee wave 10','#393c26 #543022 #787144 #634d34 #5f4d30 #2e221b #c48e6e #2a5a9a #89653f #3a2a1c #412f24 #1a1412 #938e85','.055 .036 -.055 .386 .221 -.062 -.006 .023'],
  ['m22','m','t.straight c.wrap s.cuffed l.wing n.chain h:knot e:c','m13','domino+beads+edge 17','dots dots bloom','2 4 0','','#1a3538 #6f4731 #8b7141 #603e28 #3e5f51 #5d3e23 #d19b7c #1f7a5a #917044 #4c6a48 #6d472e #1a1412 #d19b7c','-.008 .012 .017 -.341 .292 .269 -.048 -.071'],
  ['w22','w','body s.flutter k.column o.bolero b.belt j.bib h:pony e:a:chains x:plume','w8','round+gem 24','crush moire chevron','2 1 4','scoop beads 20','#516858 #394c40 #856e47 #6b4d39 #576e60 #864e2a #d6a885 #2a5a9a #bc9d4f #3a2a1c #383530 #1a1412 #b7b2a4','-.04 -.009 .08 .212 .072 .096 .047 -.041'],
  ['m23','m','t.boots c.tunic s.full l.stand n.torc o.epaulettes h:brush e:c','m0','crest+plume 1','scales plain chevron','2 0 4','','#6f523d #513b2e #875f45 #35444a #827461 #a78850 #d5a785 #a8b0b8 #8b6c40 #38261a #2b363c #3a2418 #64625d','.023 .019 .077 .169 -.106 .328 -.034 -.091'],
  ['w23','w','body s.puffs k.tiers b.leaves j.pearls h:twin e:d:studs x:wreath','w12','slit+beads 22','stripe crush trellis','4 4 0','vback - 20','#61231a #7e6846 #2a110f #222a2f #8e774f #1e1711 #cd9a7e #b8862a #945531 #38261a #525154 #1a1412 #b0a99b','.055 -.024 -.078 .299 -.057 .199 .024 -.032'],
  ['m24','m','t.breeches c.short v.high s.puffed l.hood n.torc h:swept e:e','m6','slit+rays 15','plain plain moire','1 0 0','','#7b6b51 #564532 #786744 #324244 #824d2b #3e2b1a #b98058 #a05020 #a4a195 #4a6a7a #2c2b31 #1a1412 #9e8a68','-.009 -.027 -.017 .412 .17 -.315 -.049 .04'],
  ['w24','w','body s.flutter k.points f.wrap o.flower j.pearls h:loops e:a:studs x:pearls','w2','slit+ties 31','pin wool bloom','0 1 2','halter - 10','#6f5c1e #222c33 #936c38 #441d1b #214446 #b1a07f #c88867 #8a1c24 #935c33 #5a4424 #2e393f #2a1c14 #53514e','.047 -.03 .055 -.24 -.215 -.087 .053 -.029'],
  ['m25','m','t.narrow c.tails v.double s.puffed l.notch n.jewel h:braid e:f','m1','beak+rays 16','feathers wool crush','0 1 2','','#333522 #5e3429 #7c7847 #614c32 #635134 #2c1e14 #5c3623 #8a1c24 #9e633a #4c6a48 #494035 #3a2418 #5c3623','-.008 -.066 .077 .157 -.002 .435 -.052 .008'],
  ['w25','w','body s.gloves k.petals o.bolero b.chains h:loops e:e:cuffs x:ribbon','w1','heart+edge+gem 26','pin wool damask','1 1 0','heart wave 14','#1a4d4f #71644b #7e704e #653e20 #19504d #402b18 #885735 #b8862a #935636 #5a4424 #53493c #20242a #3a2e28','-.052 .059 -.072 -.222 -.138 .414 .039 -.063'],
  ['m26','m','t.wide c.frock v.double s.cuffed l.notch n.jewel o.ribbon h:parted e:d:cuffs','m4','crest+edge 23','stripe crush leaves','0 4 0','','#6f4b33 #391f16 #8d663f #1a2b2c #223145 #31221a #bd8a69 #5a7a2a #aba89e #38261a #4a4136 #2a1c14 #a28a6a','.016 .064 -.081 .386 .261 -.232 -.039 -.032'],
  ['w26','w','body s.bishop k.column f.bow b.sash h:bob e:b:chains x:plume','w12','slit+gem 0','crush moire scales','2 1 0','scoop key 14','#3c4f67 #7e6c4e #5e676e #624d36 #7a674e #2f2017 #72432b #2a5a9a #9c988e #3a2a1c #48484a #3a2418 #a49074','.044 .009 .021 -.288 -.304 -.187 .016 .09'],
  ['m27','m','t.boots c.sleeveless v.double s.full l.fur n.jabot h:wave e:f','m15','round+rays 5','bone crush suns','2 4 0','','#352319 #725d41 #66542e #22332b #7b644a #aba69e #d6a985 #b8862a #8c6943 #7a6a3a #4a4136 #1a1412 #362924','.009 -.02 .048 .366 -.153 .019 .03 .055'],
  ['w27','w','body s.bell k.tiers f.sun o.watteau b.belt j.bib h:high e:e:studs','w15','cat+crown 12','sprig bone damask','1 4 4','deep key 17','#783328 #223435 #8d6a3f #334139 #84392a #c2b399 #89573b #1f7a5a #7c7a75 #4a6a7a #2b363c #1a1412 #362b25','-.033 .035 -.031 .218 .064 -.259 .037 .031'],
  ['m28','m','t.boots c.short v.sash s.cuffed l.notch n.jabot o.ribbon h:swept e:b:cuffs','m10','leaf+ties 6','moire crush harlequin','1 0 0','','#576e75 #334551 #656864 #674b3f #272322 #93754a #d6a785 #8a1c24 #af9648 #4a6a7a #2a352f #3a2418 #7d796f','.011 .008 -.068 .151 -.046 .44 -.012 .07'],
  ['w28','w','body s.flutter k.split o.fan b.leaves h:tower e:c:drops x:wreath','w3','heart 28','wool damask suns','0 4 4','square wave 14','#183d31 #1c272e #8b763e #6c5535 #694e32 #7d522f #d8a983 #8a1c24 #b0aba2 #2c4a5a #313137 #20242a #3e322a','-.028 .056 -.031 .088 -.217 -.367 .036 .096'],
  ['m29','m','t.narrow c.tails v.high s.cuffed l.fur n.tie h:knot e:d:studs','m12','heart+edge 20','leaves crush harlequin','1 0 0','','#391d22 #505045 #7d6442 #614d2e #52232d #64605d #47291c #b8862a #83817a #2c4a5a #35271f #20242a #565450','-.039 .036 .069 -.373 -.176 -.012 -.022 -.087'],
  ['w29','w','body s.bell k.points o.capelet b.belt j.choker h:pixie e:f:studs','w10','half+plume+gem 22','wool stripe damask','4 4 2','high key 17','#4a3d22 #1a2e24 #7f603d #6e3124 #39472c #a19d94 #cd9f7f #b8862a #ba9e4a #4c6a48 #2a353b #20242a #605e5a','0 .052 .03 -.176 -.26 -.218 -.009 -.053'],
  ['m30','m','t.narrow c.short v.high s.puffed l.stand n.stock o.flower h:long e:e:drops','m3','cat+edge+ties 10','plain moire chevron','2 4 2','','#19222e #662526 #71685b #5e5844 #1c2735 #a07e54 #d4a687 #a8b0b8 #baa259 #3a2a1c #2e3941 #1a1412 #d4a687','.046 .064 .02 -.219 .155 -.445 -.023 -.089'],
  ['w30','w','body s.jacket k.bustle o.capelet b.cord h:tower e:c:studs','w9','cat+gem 13','bone plain fans','1 1 4','boat - 12','#664445 #3b2528 #846948 #353e3c #324c41 #140f0d #76482b #c8b8a0 #be9c58 #3a2a1c #52493c #20242a #b3ad9f','.037 -.07 -.056 .166 .034 -.417 -.032 .064'],
  ['m31','m','t.narrow c.sleeveless v.high s.full l.shawl n.stock h:braid e:b:drops','m9','cat+rays 19','leaves plain dots','1 0 4','','#5d6852 #2e4f42 #836f45 #502719 #4c291a #724b28 #d2a889 #a8b0b8 #c2af82 #3a2a1c #544c3e #2a1c14 #b7b1a4','.04 .068 -.068 -.357 .22 .263 .033 .086'],
  ['w31','w','body s.jacket k.aline f.sun o.stole h:gibson e:e:chains x:wreath','w0','beak+tear 21','lattice silk trellis','0 0 2','deep wave 10','#555028 #232a21 #937639 #44281d #23201f #16100e #905f3b #2a5a9a #75736e #2c4a5a #2e2e34 #1a1412 #a49376','.017 .048 -.076 -.131 -.349 .309 -0 -.07'],
  ['m32','m','t.boots c.wrap s.cuffed l.wing n.stock h:tail e:f:studs','m14','crest+fringe 11','lattice moire moire','4 4 4','','#8c7240 #1f4949 #6c6d5f #3b1d1c #391f1c #14100e #71452d #2a7a80 #7b7974 #4a6a7a #5b5349 #20242a #afa898','.032 .033 .088 .141 .011 .113 -.044 .024'],
  ['w32','w','body s.hanging k.aline o.watteau b.leaves j.pearls h:gibson e:b:drops','w11','low+edge 5','chevron scroll feathers','1 1 2','boat fan 17','#515255 #272b32 #686864 #4a2321 #2c3758 #bead8f #cd9372 #8a1c24 #b2afa7 #6a7a80 #27272c #2a1c14 #8c897f','.018 .046 -.046 -.337 .092 .285 0 .095'],
  ['m33','m','t.narrow c.double s.wide l.wing n.stock o.epaulettes h:bald e:e:studs','m8','half+edge 25','moire sprig fans','1 0 4','','#291e18 #614626 #8f7c3d #1a2f33 #1a3033 #686461 #d6a684 #a8b0b8 #85837d #5a4424 #684e27 #1a1412 #63615d','.045 -.039 -.045 -.184 -.291 .037 .043 -.093'],
  ['w33','w','body s.gloves k.points o.stole b.chains h:pony e:e:studs x:pins','w6','half+fringe 8','lattice plain stripe','0 0 0','key fan 17','#794c3c #303c3a #896743 #4d5746 #6c231e #1f1812 #ce9a78 #1f7a5a #99593a #7a6a3a #342720 #3a2418 #b7afa1','.007 .039 .065 -.266 .147 -.01 .044 -.067'],
  ['m34','m','t.narrow c.frock v.shirt s.plain l.shawl n.chain h:crop e:a','m5','low+rays 9','feathers crush scales','1 1 2','','#1c414b #75684c #7d734f #663f25 #5b3f20 #291c14 #462a1c #2a5a9a #856c44 #6a7a80 #70654a #2a1c14 #362b25','-.035 .045 .026 .356 .334 .272 -.033 .014'],
  ['w34','w','body s.puff k.points b.belt j.pendant h:pony e:e:studs','w9','half+gem 7','silk spray fans','1 1 4','vback fan 17','#202d24 #603b27 #815d3d #6a5b3e #252c46 #302116 #48291c #5a7a2a #a86038 #7a6a3a #4a4336 #20242a #a9a494','-.037 .007 -.045 .066 .226 -.236 -.028 .081'],
  ['m35','m','t.breeches c.tails v.double s.cuffed l.shawl n.bow h:mop e:c:studs','m11','round+beads 4','feathers silk dots','0 0 4','','#736952 #433b30 #876d45 #354038 #39322a #5b2f1a #d2a988 #a8b0b8 #bfa45d #4c6a48 #61594e #20242a #65625e','-.042 -.002 -.021 .225 .157 -.194 .017 .078'],
  ['w35','w','body s.bare k.split f.peplum j.ruff h:braids e:b:cuffs x:pins','w13','half+metal 19','silk crush crush','1 1 2','high vine 14','#57585a #282e34 #686864 #502a25 #2b3555 #17110f #8e5939 #c8b8a0 #966d43 #2c4a5a #2d2d33 #2a1c14 #352a25','.023 -.016 .078 .036 -.215 .154 -.024 .031'],
  ['m36','m','t.wide c.double s.puffed l.wing n.bow h:swept e:e:drops','m13','brow+beads+edge 11','bloom wool suns','0 0 2','','#47171d #625842 #866441 #2c362f #783d29 #37271e #d3a888 #c8b8a0 #b3afa7 #38261a #414143 #20242a #d3a888','.05 .034 .046 -.351 .098 .235 -.042 .013'],
  ['w36','w','body s.puffs k.pleats j.choker h:high e:f:cuffs','w13','slit+crown 2','eyes leaves plain','4 0 4','boat lace 8','#734c3a #313c3a #886d44 #525e4b #7d3b27 #412c1a #8e5939 #5a7a2a #c5b188 #7a6a3a #2c2c31 #2a1c14 #40322b','-.013 -.013 .051 -.253 .334 -.324 -.009 .002'],
  ['m37','m','t.narrow c.sleeveless v.low s.full l.hood n.jabot h:bald e:e:hoops','m2','half+plume+gem 3','moire scroll silk','2 1 4','','#27333e #66625a #5f656d #442120 #611f1e #271b13 #bf8866 #a8b0b8 #b59948 #5a4424 #635950 #1a1412 #362b25','.011 -.054 .034 -.098 .122 -.237 -.013 -.064'],
  ['w37','w','body s.hanging k.bustle f.low b.cord j.ruff h:bob e:a:studs x:pins','w6','brow+edge 6','trellis wool suns','0 1 4','queen wave 20','#6e2e23 #233436 #936c39 #3c4e40 #23201f #a38355 #b88361 #a05020 #c4b087 #6a7a80 #332f2b #2a1c14 #aca696','-.019 .043 .077 -.446 .231 .142 -.027 -.086'],
  ['m38','m','t.boots c.long s.cuffed l.stand n.jewel h:crop e:f:studs','m0','half+leaves 16','bloom crush spray','0 1 2','','#536671 #2b3844 #636963 #5f4235 #563930 #33231c #d4a886 #2a7a80 #797872 #6a7a80 #2b373d #1a1412 #ada898','.03 .017 -.078 -.403 .019 -.436 .047 -.026'],
  ['w38','w','body s.drop k.pleats f.wrap j.choker h:waves e:c:hoops','w4','cat+edge 7','suns crush bloom','1 4 2','off - 20','#35483a #556d5e #81734b #5e4134 #3c5342 #b49f75 #d1a489 #b8862a #ba9f61 #6a7a80 #2c363c #1a1412 #b7b1a4','-.037 .003 .012 .203 -.009 -.389 .005 -.012'],
  ['m39','m','t.narrow c.tunic s.full l.wing n.bow h:slick e:a','m4','leaf+crown 31','leaves silk feathers','4 4 0','','#644543 #3b2426 #865e46 #3b4442 #42292d #2e1f15 #aa754f #c8b8a0 #bda154 #2c4a5a #3d2d23 #1a1412 #a7947b','-.011 .054 .075 -.256 .064 .224 .013 -.056'],
  ['w39','w','body s.wing k.column f.sun b.sash h:curls e:e:drops x:pins','w14','brow+gem 8','suns plain wool','4 4 0','scoop scallop 12','#776321 #243038 #957237 #3d1d1c #426159 #794827 #d0a184 #a05020 #bda451 #38261a #34261f #1a1412 #5f5d59','-.012 -.068 -.072 -.301 -.295 .122 .05 -.049'],
  ['m40','m','t.wide c.double s.plain l.stand n.jabot o.flower h:brush e:d','m15','half+metal+gem 1','dots pin moire','4 0 0','','#67231d #80694a #301511 #20252c #7c6048 #b8aa8d #cb9978 #5a7a2a #9f5f3b #7a6a3a #29343b #1a1412 #cb9978','.026 -.04 -.09 .315 -.258 .232 -.02 -.095'],
  ['w40','w','body s.jacket k.swags f.buttons b.chains j.choker h:ringlet e:f:chains x:pearls','w9','leaf+gem 21','harlequin moire leaves','0 4 0','laced scallop 14','#776751 #543e2d #795e44 #2f3f40 #354647 #1f1712 #3e2418 #2a5a9a #906e46 #38261a #29352d #3a2418 #ac9b7a','.024 .051 -.033 -.156 .018 .321 .011 .069'],
  ['m41','m','t.breeches c.wrap s.plain l.stand n.chain h:long e:e:hoops','m12','half+leaves 25','wool plain spray','1 1 2','','#404f66 #7c6950 #5f656d #5c4937 #404d2f #adaaa2 #3a2417 #1f7a5a #c2aa7b #6a7a80 #544c3e #2a1c14 #3a2417','.009 -.06 -.073 -.157 .19 .296 .004 .047'],
  ['w41','w','body s.puff k.points f.cowl b.sash j.pearls h:side e:e:drops x:wreath','w13','round+fringe 2','sprig damask wool','1 1 4','halter - 12','#35564b #5f6854 #806748 #5b2c1d #325347 #794e2a #d8a983 #a05020 #b0944b #7a6a3a #3f2e25 #1a1412 #957f62','.012 .038 .029 -.071 -.329 .305 -.015 -.087'],
  ['m42','m','t.narrow c.wrap s.wide l.stand n.bow h:tail e:f','m13','low+ties 26','spray crush harlequin','1 0 2','','#34261a #6b5a40 #6e5e3a #213229 #3b2b1c #31251c #dba580 #a05020 #825e3b #4c6a48 #544c3d #1a1412 #dba580','.044 .05 -.083 -.296 .098 -.36 .051 .095'],
  ['w42','w','body s.puff k.petals f.corset o.watteau j.bib h:tower e:d:drops','w7','slit+plume 18','crush pin crush','1 0 2','deep leaf 20','#14382c #182228 #79663e #6c573d #133024 #c1b395 #4d2d1d #2a7a80 #83817a #2c4a5a #313037 #2a1c14 #5d5b57','.04 -.055 .079 -.025 -.175 .25 -.001 -.099'],
  ['m43','m','t.narrow c.wrap s.wide l.wing n.jewel h:swept e:e','m9','round+edge 23','harlequin silk eyes','4 4 2','','#734e3c #4d3529 #896243 #2d3c40 #263049 #b0986a #ab7551 #b8862a #a76338 #4c6a48 #523a2b #1a1412 #ab7551','-.001 -.033 .031 .411 .203 -.001 .041 -.07'],
  ['w43','w','body s.puffs k.bustle f.petals b.chains j.collar h:pixie e:b:cuffs','w0','crest+plume 20','moire wool plain','4 4 4','queen fan 10','#2c2d30 #592a26 #62676a #444c43 #2f3033 #6a311f #d4a987 #5a7a2a #7d7a75 #4c6a48 #293339 #3a2418 #b6b0a4','.038 -.067 -.022 -.075 .346 -.312 -.012 -.076'],
  ['f0','m','t.breeches c.robe v.high s.puffed l.shawl n.stock h:curls e:d','m2','beak+horns 24','silk sprig chevron','0 0 0','','#1b3b3b #7c6340 #6c6d5f #421f1d #1c3839 #83562c #d5a786 #2a5a9a #925c36 #7a6a3a #3f2d25 #20242a #9c8969','-.042 -.004 -.039 .217 .191 .4 .014 -.02'],
  ['f1','w','body s.long k.petals b.leaves j.collar h:tower e:e:cuffs','w2','band+plume+gem 15','dots bone feathers','4 1 0','square key 20','#586862 #374a4a #7c7350 #573b2e #2f3f3e #85522c #9e6d4c #c8b8a0 #bda05c #38261a #2e2e33 #2a1c14 #565450','-.011 -.061 -.087 .213 .098 -.025 .014 .014'],
  ['f2','m','t.straight c.robe v.high s.plain l.hood n.bow h:knot e:e:cuffs','m1','domino 0','eyes sprig dots','0 1 0','','#353923 #573228 #7b7648 #5b482d #543325 #8f6130 #d2a488 #1f7a5a #bda56b #38261a #4c4c4e #2a1c14 #382c25','-.019 -.049 -.002 -.376 -.118 .235 .012 -.055'],
  ['f3','w','body s.long k.tiers o.wings b.leaves j.pearls h:ringlet e:c:studs x:ribbon','w15','slit+leaves 13','bloom dots stripe','0 4 4','laced leaf 10','#544d2c #20271c #8c753e #40201b #242c1f #b7b1a4 #8b5a3b #a05020 #c4ab76 #4a6a7a #424244 #3a2418 #968465','-.033 .012 .041 -.383 -.226 -.38 .003 -.024'],
  ['f4','m','t.boots c.tails v.high s.puffed l.shawl n.jabot h:crop e:b:hoops','m7','band+beads+edge 3','crush crush leaves','1 1 4','','#5f2323 #28292c #62666a #475047 #292a2d #140f0d #6f412a #c8b8a0 #c5ab7c #2c4a5a #474749 #20242a #64625e','-.02 -.036 .067 -.198 -.061 -.323 .054 .014'],
  ['f5','w','body s.long k.swags o.flower j.pendant h:bob e:a:drops x:wreath','w10','round+metal+gem 4','chevron plain crush','0 1 0','laced leaf 12','#182c21 #4d3f25 #886d41 #673628 #91806b #79736f #cea084 #8a1c24 #a05837 #4c6a48 #554e44 #1a1412 #a8a193','-.009 -.018 .057 .335 -.216 .293 .053 -.084'],
  ['f6','m','t.boots c.robe v.low s.plain l.shawl n.stock h:tail e:e:hoops','m12','slit+edge 30','scroll silk suns','2 0 2','','#6c5422 #271d17 #90703c #17282a #23201e #65615e #cb987c #a8b0b8 #c0ad7e #4a6a7a #2e2b27 #3a2418 #a69e8e','.044 -.024 -.066 .445 .01 .081 -.034 -.071'],
  ['f7','w','body s.bare k.ball f.wrap o.stole b.belt h:rolls e:c:cuffs x:pearls','w12','domino+gem 16','silk crush lattice','4 1 4','heart scallop 17','#202c22 #62422d #74533c #6c5b3c #6c1e20 #b1976c #d3a988 #a8b0b8 #c2b082 #5a4424 #4d4d4f #2a1c14 #8a867b','-.036 .068 .076 -.174 -.007 .317 .042 .091'],
  ['f8','m','t.straight c.robe v.low s.cuffed l.notch n.jabot h:parted e:b','m14','half+beads 28','stripe spray wool','1 0 2','','#525b4d #2c382e #7e6d4e #58422c #464e41 #221813 #492b1e #a8b0b8 #af914a #7a6a3a #242e28 #1a1412 #492b1e','-.034 .047 .042 .065 -.328 -.365 -.011 .025'],
  ['f9','w','body s.bare k.train f.petals o.wings b.belt j.bib h:side e:f:hoops','w3','beak+plume+gem 14','fans stripe dots','0 0 4','vee fan 10','#152d2f #744e36 #897541 #573a27 #542534 #211812 #c39473 #a8b0b8 #905736 #4c6a48 #28342c #3a2418 #8a867b','.051 -.059 -.084 -.024 -.131 -.441 -.029 -.066'],
  ['f10','m','t.wide c.short v.high s.cuffed l.shawl n.stock o.half h:loose e:f:drops','m3','slit 22','lattice scales spray','1 1 0','','#311a1e #4e4f45 #755f41 #664c34 #303e25 #af9369 #a8724e #1f7a5a #bca173 #3a2a1c #28322c #1a1412 #a8724e','-.003 -.043 -.057 -.264 -.236 -.342 .005 .073'],
  ['f11','w','body s.jacket k.mermaid o.fan h:high e:d:chains x:plume','w1','low+metal 17','dots leaves stripe','0 1 2','vback wave 12','#70634f #3f372c #896d43 #343f38 #765e46 #b4a27e #cc9576 #a05020 #afaba1 #4a6a7a #392a22 #1a1412 #918c83','.018 -.067 -.062 -.004 .007 .381 -.028 .049'],
  ['f12','m','t.wide c.robe v.high s.wide l.stand n.bow o.half h:knot e:a:cuffs','m8','slit+ties 14','plain stripe leaves','1 1 4','','#28333d #595650 #60656c #4b2323 #4b4943 #706c68 #8e5d38 #5a7a2a #9a5a38 #2c4a5a #283036 #2a1c14 #362a24','-.037 .04 .052 -.365 .018 .202 -.046 -.002'],
  ['f13','w','body s.gloves k.tiers o.shawl b.belt j.choker h:straight e:a:chains','w11','low+beads+edge 17','wool wool sprig','0 0 0','deep key 8','#43191c #605841 #816743 #333c34 #784726 #9f8053 #bd825d #2a7a80 #bfa65d #5a4424 #463e35 #20242a #817e74','-.044 .066 -.06 -.115 -.15 .442 .05 .036'],
  ['f14','m','t.boots c.frock v.double s.plain l.notch n.jewel o.cloak h:mop e:e','m0','crest+edge 12','plain moire bloom','0 1 0','','#202a2a #5d3022 #836940 #273837 #243433 #823b1d #3e2518 #a8b0b8 #c2a572 #4c6a48 #4f4f51 #20242a #3e2518','.001 .059 .016 -.446 .347 .413 -.043 .011'],
  ['f15','w','body s.long k.aline o.coat h:high e:a:chains','w3','half+metal+gem 13','moire wool dots','2 1 0','deep beads 17','#3b2215 #6b4c30 #8d623f #1c2b2b #6d5930 #7d562c #d4a887 #a05020 #85837d #4a6a7a #444446 #2a1c14 #a4916c','.029 .001 .087 -.037 .165 .131 -.017 .047'],
  ['f16','m','t.straight c.tunic s.full l.stand n.bow o.cape h:wave e:f','m5','heart+ties 7','trellis scales feathers','0 1 4','','#572b1f #856947 #311812 #242b32 #272e35 #201813 #4d2e1f #2a7a80 #c3ae86 #5a4424 #2a352e #1a1412 #88847b','-.019 -.066 -.024 -.332 .291 .168 .038 -.002'],
  ['f17','w','body s.gloves k.train b.cord j.choker h:waves e:b:studs x:plume','w1','beak+metal+gem 23','wool moire chevron','4 1 2','deep scallop 14','#182031 #662425 #716c5b #5e5342 #272322 #14100e #cfa485 #a8b0b8 #a6a297 #3a2a1c #574e46 #3a2418 #908d84','.053 -.063 .069 .448 .198 .005 -.048 -.093'],
  ['g3','m','t.boots c.sleeveless v.high s.full l.shawl n.torc o.feathers h:brush e:f','m2','crest+beads+edge 26','dots crush scroll','0 1 0','','#222d24 #593e28 #88603d #695d40 #3f5e50 #84532b #d6a985 #8a1c24 #b79969 #4c6a48 #474035 #2a1c14 #948f86','-.031 .034 .037 -.31 .107 -.402 -.043 .049'],
  ['g10','w','body s.bishop k.mermaid o.flower b.chains j.pearls h:waves e:e:hoops x:plume','w5','beak+edge+ties 27','pin plain lattice','2 1 2','laced lace 20','#1d484f #7b6c4f #7e754e #5d3922 #726249 #1d1711 #bb8764 #5a7a2a #81603d #38261a #242e28 #2a1c14 #3e302a','-.005 .042 -.013 -.227 .126 -.24 .004 .098'],
  ['exec1','m','t.narrow c.tails v.shirt s.puffed l.hood n.torc h:bald e:b:cuffs','m6','half+leaves 29','wool bone trellis','2 0 2','','#546a59 #35483e #806b4c #5f4035 #4f392e #6e6b67 #b87d58 #a05020 #a5a196 #3a2a1c #414143 #2a1c14 #998667','.033 .008 .02 -.328 -.161 -.189 -.025 -.066']];
// (DRESS ends)
// one of them put into his clothes: fit, and which of its colours
const dressed=(G,fit,way)=>{const W=fit>29?DRESS.groove[G.r][fit-30]:fit>19?DRESS[G.r+'2'][fit-20]:DRESS[G.r][fit],[col,vest,trim,mask,hair,skin]=W[way%W.length];return Object.assign(G,{fit,look:{col,vest,trim,mask,hair,skin},col,hair},G.r==='w'&&fit===24?{train:58,trail:58}:{});};
// one of them put into the clothes that were made up for him or her
const MADE=new Map(DRESS.made.map((d,i)=>[d[0],i])),made=G=>{const i=MADE.get(G.id);if(i==null)return G;const c=DRESS.made[i][8].split(' ');return Object.assign(G,{fit:40+i,look:{},col:c[0],hair:c[5]});};
const BALL_TALL=.95;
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
  // (Everybody in clothes nobody else has. NEAR: those he walks past, the first four couples and then the groups in their order: each of the eighteen who have a picture is there once, in the picture's
  // own colours, and the navy coat is the one whose mask he takes. All the others are DRESS.made, a line for each of them by name)
  const NEAR={m:[21,22,20,25,24,-1,0,23,1],w:[25,23,20,22,21,0,24,1,2,-1]},near={m:0,w:0};
  for(const G of L){if(G.id==='mark')dressed(G,2,0);else{const f=(G.pair==null?!G.at:G.pair<4)?NEAR[G.r][near[G.r]++]:-1;if(f<0)made(G);else dressed(G,f,0);}}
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
  // (the house's own man is four inches taller than Ilyas, who is 183 cm: nobody meant him to be the shortest man in the room, and everyone is brought down to about his height. His question, 1 January 2027)
  for(const G of L)G.h*=BALL_TALL;return L;})();
// the ones with work to do: the band leader and his flute, the four who play for the waltz, the five on the lift; the executives round Tuiolet and the two who guard her
const STAFF=[dressed({id:'leader',r:'m',h:1.03,mask:1,at:[840,284],turn:1.9,part:'flute',own:'maestro'},13,0),
  dressed({id:'viol1',r:'w',h:.98,mask:1,at:[786,344],turn:1.52,part:'bow',own:'violin'},12,0),dressed({id:'viol2',r:'m',h:1.0,mask:1,at:[835,353],turn:1.6,part:'bow',own:'fiddler'},14,0),
  // (these two sit: he has room for the bow on his right; she is at the harp that is in the picture of the stage, facing it: HARP)
  dressed({id:'cello',r:'m',h:1.0,mask:1,at:[881,378],turn:1.72,part:'low',own:'cellist'},15,0),dressed({id:'harp',r:'w',h:1.0,mask:1,at:[979,331],turn:Math.PI,part:'pluck',own:'harpist'},13,0),
  // (the groove band, from his pictures: groove.js. Each has a pose of his own; band: drawn with what he plays in his hands. The front three stand so that their necks go by one another, the bass's behind the lead guitarist)
  dressed({id:'drums',r:'m',h:1.0,mask:0,at:[1120,383],turn:1.5708,part:'drum',pose:'bdrum',band:1,lift:1},30,0),dressed({id:'bass',r:'w',h:1.03,mask:0,at:[1026,341],turn:1.30,part:'strum',pose:'bbass',band:1,lift:1},30,0),
  dressed({id:'gtr1',r:'m',h:1.02,mask:0,at:[1080,312],turn:1.74,part:'strum',pose:'blead',band:1,lift:1},31,0),dressed({id:'gtr2',r:'w',h:.96,mask:0,at:[1160,315],turn:1.70,part:'strum',pose:'brhy',band:1,lift:1},31,0),
  dressed({id:'decks',r:'m',h:1.0,mask:0,at:[1207,357],turn:1.5708,part:'decks',pose:'bdj',band:1,lift:1},32,0),
  {id:'exec1',r:'m',h:1.0,col:'#2c2c34',hair:'#a89a84',mask:4,at:[418,470],turn:.7,part:'fawn',top:1},dressed({id:'exec2',r:'w',h:1.0,mask:1,at:[392,432],turn:.4,part:'fawn',top:1,pose:'seller'},11,0),
  dressed({id:'exec3',r:'m',h:1.08,mask:1,at:[512,436],turn:2.7,part:'fawn',top:1,pose:'baron'},11,0),dressed({id:'exec4',r:'m',h:.97,mask:1,at:[490,474],turn:2.4,part:'fawn',top:1,pose:'climber'},12,0),
  dressed({id:'watch1',r:'m',h:1.16,mask:0,at:[326,450],turn:1.4,part:'guard',top:1,pose:'broad'},17,0),dressed({id:'watch2',r:'m',h:1.14,mask:0,at:[574,450],turn:1.74,part:'guard',top:1,pose:'lean'},18,0)];
for(const G of STAFF)if(/^(leader|viol1|viol2|exec1|exec2|exec4)$/.test(G.id))G.h*=BALL_TALL;   // (those who stand. Who sits, or is up on the lift, is set to what he plays; the two guards are big men, and the old one is short)
for(const G of STAFF)if(G.fit==null)made(G);   // (the executives are guests as much as anyone)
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
      if(back&&(B.people==='mingle'||B.people==='after'&&u<=0)){const L=12*60/96,b=12+(((t-B.t0)/L)%1)*12-G.late/100;put(G,GOROUND[G.pair][0],GOROUND[G.pair][1],0,G.r,{b,D:crowdDance('turn'),pair:G.pair});continue;}
      // on the way into the lines, and in them: his place and hers, facing
      const Dn=crowdDance('waltz'),h=DANCE.home(Dn,G.r,0),lx=c[0]+h[0],ld=c[1]-h[1];
      if(B.people==='lines'||B.people==='dance'||B.people==='after'){const R=back?GOROUND[G.pair]:null,x0=x??R[0]+(G.r==='m'?-20:20),d0=d??R[1],k=sstep(u),far=Math.hypot(lx-x0,ld-d0);const px=lerp(x0,lx,k),pd=lerp(d0,ld,k),on=u>.02&&u<.98&&far>12;
        put(G,px,pd,on?Math.atan2(-(ld-d0),lx-x0)+(B.people==='after'?Math.PI:0):u>=.5?h[2]:yaw??h[2],on?'walk':u>=.98||R===c?'stand':pose,{step:k*far,as:!on&&back?G.r+G.pair%3:null});continue;}}
    put(G,x,d,yaw,pose);}
  for(const G of STAFF){let[x,d]=G.at,y=null;if(G.lift){if(B.lift<=.01)continue;y=lerp(-BALL.lift.deep,BALL.lift.up,sstep(B.lift));}
    put(G,x,d,G.turn,G.band?G.pose:G.own?G.own+(G.part==='flute'?B.call!=null&&t-B.call<3.2?':plays':D||B.people==='mingle'?':leads':':rests':D||B.people==='mingle'?':plays':':rests'):G.part==='flute'&&B.call!=null&&t-B.call<3.2?'flute':G.part==='fawn'||G.part==='guard'?G.pose||G.part:D||B.people==='mingle'?G.part==='flute'?'stand':G.part:'stand',{b:G.band?D?Math.max(0,bt):B.people==='mingle'?(t-B.t0)*1.6:0:D?bt:(t-B.t0)*1.6,y:y??ballH(x,d)});}
  return out;}
// ---------- how they stand, talk and play ----------
// A body for whoever is not dancing, in the terms a dance gives one in (danceAt): on his own spot, facing along x, his right toward z. s: whose (so that no two sway together);
// b: the beat for those who play, the distance gone for one who walks
function standPose(B,o){const k=1.02*B.sz,h0=3*k+B.heel,L=B.th+B.sh,P=[o.px||0,h0+L*.985-(o.drop||0),o.pz||0],u=DANCE.nrm([Math.sin(o.lean||0),Math.cos(o.lean||0),o.side||0]),C=DANCE.madd(P,u,B.torso),ts=o.ts||0,fs=[Math.cos(ts),0,-Math.sin(ts)],rs=[Math.sin(ts),0,Math.cos(ts)],head=DANCE.madd(C,u,B.neck),
    A=o.A||[[2,h0,6.2*k],[-2.5,h0,-6.2*k]],sh=[1,-1].map(s=>DANCE.madd(C,u,-4.2*B.sz,rs,s*12.4*B.sz)),H=[o.R,o.L].map((q,i)=>{const s=i?-1:1,p=q?DANCE.madd(C,fs,q[0],rs,s*q[1],u,q[2]):DANCE.madd(sh[i],[0,-1,0],(B.ua+B.fa)*.93,fs,3,rs,s*3),d=DANCE.sub(p,sh[i]),l=DANCE.len(d),m=(B.ua+B.fa)*.985;return l>m?DANCE.madd(sh[i],d,m/l):p;});
  return{B,P,C,u,f:[1,0,0],r:[0,0,1],head,H,A,toe:o.toe||[[.98,0,.18],[.98,0,-.18]],K:[[1,0,.12],[1,0,-.12]],look:o.look||DANCE.madd(head,[1,0,0],60),th:0,ts,sh,yaw:0,held:[false,false]};}
// ---------- the groove band ----------
// (spike/three/groove.js.) How each holds what he plays, in his own chest's terms from his hips (forward, up, to his right): O its bridge, N up its neck, F the way its face is, top how far that is off its
// back. The table on the lift is lower than his knee, so the DJ's decks stand on it in a case of their own: from f0 to f1 before him, r to each side, h0 to h1 up. Where the drums are:
// docs/art/ballroom/extras.py, lift
const HELDBY={bass:{O:[13,1,13],N:[.10,.68,-.72],F:[1,.02,.12],top:3.2},lead:{O:[14.5,4,11],N:[.22,.40,-.89],F:[1,.02,.16],top:2.6},rhy:{O:[17,3,10],N:[.18,.33,-.93],F:[1,.04,.12],top:2.8}},BANDSET={f0:15,f1:38,r:25,h0:50,h1:84};
function heldPlace(k,s,w,d){const H=HELDBY[k],N=DANCE.nrm(H.N),F=DANCE.nrm(DANCE.madd(H.F,N,-DANCE.dot(H.F,N))),W=DANCE.cross(N,F);return DANCE.madd(H.O,N,s,W,w,F,H.top+d);}
// his wrists to where they are on what he holds; at: or to a place on the floor's own terms before him (forward, up, right)
function wrists(q,V,at){const u=q.u,f=[Math.cos(q.ts||0),0,-Math.sin(q.ts||0)],X=DANCE.nrm(DANCE.madd(f,u,-DANCE.dot(f,u))),Z=DANCE.cross(X,u),m=(q.B.ua+q.B.fa)*.985;q.H=V.map((v,i)=>{const p=at?v:DANCE.madd(q.P,X,v[0],u,v[1],Z,v[2]),d=DANCE.sub(p,q.sh[i]),l=DANCE.len(d);return l>m?DANCE.madd(q.sh[i],d,m/l):p;});return q;}
// what goes from one place to the next every so many beats, and moves there in the last fifth of them
function stepping(S,b,per){const v=Math.max(0,b)/per,i=Math.floor(v),n=S.length;return lerp(S[i%n],S[(i+1)%n],sstep((v-i-.8)/.2));}
// b: the beat; at nought he is ready and still, and he comes into it over the first two. Below nought: as he stands in his picture
// (hit: down on the beat, into it over the last fifth of the one before)
function bandPose(kind,B,t,s,b){const k=b>0?sstep(b/2):0,fr=b-Math.floor(b),hit=Math.max(Math.exp(-fr*4.2),sstep((fr-.78)/.22))*k,sway=Math.sin(b*Math.PI/2)*k,rock=Math.sin(b*Math.PI)*k,br=Math.sin(t*1.5+s*1.7)*(1-k),one={one:kind},look=(P,y,z)=>DANCE.madd(P.head,[1,y,z],60),bar=(Math.max(0,b)/4)|0;
  if(kind==='bdrum'){const h0=3.06*B.sz;if(b<0)return Object.assign(standPose(B,{drop:1.8,A:[[0,h0,13],[0,h0,-13]],toe:[[.93,0,.36],[.93,0,-.36]],R:[3,36,-49],L:[3,36,-49]}),one);
    // (eighths on the hat at his right; the drum at his left on two and four; at the end of every other bar both hands go round the ones before him)
    const q=b%8,fill=k*sstep((q-6.55)/.45)*(1-sstep((q-7.55)/.45)),e8=b*2-Math.floor(b*2),up8=e8<.66?sstep(e8/.66):1-sstep((e8-.66)/.34),bk=((b+3)%2),upb=bk<.16?0:bk<.5?(bk-.16)/.34*.35:bk<1.5?.35+.65*sstep((bk-.5)/1):sstep(1-(bk-1.5)/.5)**1.4,roll=q=>4.5-4.5*Math.cos(b*Math.PI*4+q);
    const P=standPose(B,{px:-1,drop:36,lean:.10+.05*hit+.05*fill,side:.03*sway,ts:.06*sway-.10*fill,A:[[23,h0,9.5],[22,h0+(b>0?1.6*Math.max(0,Math.sin(b*Math.PI*2)):0),-8]],toe:[[.95,0,.30],[.95,0,-.30]]});
    const R=[12.4-3*up8*k,69+7*up8*k,24.2],L=[5.5-3*upb*k,59+17*upb*k,-22.5],fR=[19,62+roll(0),12-10*Math.sin(b*3)],fL=[19,62+roll(Math.PI),-9-7*Math.sin(b*3)];P.pole=[[-.35,-.75,.6],[-.35,-.75,-.6]];wrists(P,[DANCE.mix(R,fR,fill),DANCE.mix(L,fL,fill)],true);
    return Object.assign(P,one,{tilt:.10*rock,look:look(P,-.04-.16*hit,.30*Math.sin(b*Math.PI/8)*k-.35*fill)});}
  if(kind==='bbass'){const h0=3.06*B.sz+B.heel;if(b<0)return Object.assign(standPose(B,{drop:1.6,pz:1.5,A:[[3,h0,12],[-1,h0,-7]],toe:[[.90,0,.42],[.97,0,-.22]],R:[3,25,-60],L:[3,24,-60]}),one);
    const P=standPose(B,{drop:4.5+2.2*hit,pz:2.4*sway,lean:-.04+.05*hit,side:.05*sway,ts:.10+.10*sway,A:[[7,h0,9.5],[-6,h0,-8.5]],toe:[[.93,0,.36],[.93,0,-.36]],K:[[1,0,.2],[1,0,-.25]]}),L=heldPlace('bass',stepping([66,58,71,62],b,2),6.2,2.2),R=heldPlace('bass',13+.8*Math.sin(b*Math.PI*4)*k,-6.4+1.2*Math.sin(b*Math.PI*2)*k,3.4);P.pole=[[-.6,-.35,.75],[.15,-1,-.45]];wrists(P,[R,L]);return Object.assign(P,one,{tilt:.10+.10*sway,look:look(P,-.10-.16*hit,.26+.22*sway)});}
  if(kind==='blead'){const h0=3.06*B.sz;if(b<0)return Object.assign(standPose(B,{drop:3.6,A:[[1,h0,17],[0,h0,-17]],toe:[[.92,0,.40],[.90,0,-.44]],R:[5,34,-52],L:[5,34,-52]}),one);
    // (four beats of chords, and four of a line up the neck, leaning back from it)
    const q=b%8,solo=k*sstep((q-3.8)/.7)*(1-sstep((q-7.4)/.6)),P=standPose(B,{px:-2*solo,drop:6+2.4*hit*(1-solo)+3*solo,pz:1.6*sway,lean:.05+.08*hit*(1-solo)-.24*solo,side:.03*sway,ts:.12+.12*sway*(1-solo)+.16*solo,A:[[13,h0,11],[-9,h0,-12]],toe:[[.95,0,.32],[.86,0,-.50]],K:[[1,0,.22],[.95,0,-.35]]}),L=heldPlace('lead',lerp(stepping([50,44,52,47],b,1),stepping([32,28,25,29,23,27],b,.5),solo)+.35*Math.sin(b*38)*solo,6.2,2.2),R=heldPlace('lead',9.5,-6.2+lerp(3.6*Math.sin(b*Math.PI*2),.9*Math.sin(b*Math.PI*8),solo)*k,3.2);
    P.pole=[[-.6,-.30,.75],[.10,-1,-.40]];wrists(P,[R,L]);return Object.assign(P,one,{tilt:lerp(.14+.06*rock,-.16,solo),look:look(P,lerp(-.04-.14*hit,.30,solo),lerp(.42+.16*sway,-.30,solo))});}
  if(kind==='brhy'){B=Object.assign({},B,{heel:.8});const h0=3.06*B.sz+B.heel;if(b<0)return Object.assign(standPose(B,{drop:2.4,A:[[1,h0,14],[0,h0,-14]],toe:[[.90,0,.42],[.90,0,-.42]],R:[4,24,-55],L:[4,24,-55]}),one);
    const P=standPose(B,{drop:9+4.2*hit,pz:1.4*sway,lean:.12+.17*hit,side:.02*rock,ts:.06+.08*rock,A:[[8,h0,14.5],[-8,h0,-15]],toe:[[.90,0,.42],[.84,0,-.54]],K:[[1,0,.35],[1,0,-.42]]}),L=heldPlace('rhy',stepping([54,54,46,50],b,2),6.2,2.2),R=heldPlace('rhy',10,-6.0+4.4*Math.sin(b*Math.PI*2)*k,3.2);P.pole=[[-.6,-.25,.8],[.10,-1,-.40]];wrists(P,[R,L]);return Object.assign(P,one,{tilt:.05+.16*rock,look:look(P,.04-.62*hit,.10+.14*sway)});}
  const h0=3.06*B.sz;if(b<0)return Object.assign(standPose(B,{drop:2.0,A:[[1,h0,14],[0,h0,-14]],toe:[[.84,0,.54],[.84,0,-.54]],R:[4,42,-58],L:[4,42,-58]}),{one:'bdj'});
  // (one hand on each record; every other bar the right one works its record back and forth; in the last bar of four his left is in the air)
  const scr=k*(bar%2)*Math.sin(b*Math.PI*4)*2.4,air=bar%4===3?sstep((b%4)/.9)*(1-sstep(((b%4)-3.0)/1))*k:0,P=standPose(B,{drop:4+2.4*hit,lean:.20+.06*hit-.10*air,side:.03*sway,ts:.10*sway+.10*air,A:[[3,h0,10],[-5,h0,-10]],toe:[[.94,0,.34],[.94,0,-.34]]});wrists(P,[[14.5+scr,92.5-1.2*hit,14+.7*sway],DANCE.madd(DANCE.mix([14.5,92.5,-13],[13+3*hit,158-5*hit,-24],air),[15,0,-16],Math.sin(Math.PI*air))],true);P.pole=[[-.35,-.8,.5],[-.35+.2*air,-.8+.7*air,-.5-.6*air]];
  return Object.assign(P,{one:'bdj'},{tilt:.10*rock,look:look(P,-.22-.16*hit+.24*air,.20*sway)});}
function crowdPose(kind,B,t,s,b){const br=Math.sin(t*1.5+s*1.7),sw=Math.sin(t*.55+s*2.9),e=Math.sin(t*1.9+s*1.3),bt=b-Math.floor(b),hit=Math.exp(-bt*5),own=(kind||'').split(':');
  if(/^b(drum|bass|lead|rhy|dj)$/.test(kind))return bandPose(kind,B,t,s,b);if(PLAYERS[own[0]])return PLAYERS[own[0]](B,b<0?'':own[1]||'rests',{br,sw,e,b,t});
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
  // (three of the executives round Tuiolet: made standing straight, their arms a little away from them, and at the ball each paying court to her in a way of his own)
  case'baron':{B=Object.assign({},B,{th:21.6,sh:22.6,torso:41.3,neck:16.2,ua:20.5,fa:18,sz:1.4,heel:0});const h0=3.06*B.sz;if(b<0)return Object.assign(standPose(B,{drop:.8,A:[[0,h0,8.4],[0,h0,-8.4]],toe:[[.94,0,.34],[.94,0,-.34]],R:[3,31.4,-34.6],L:[3,31.4,-34.6]}),{one:'baron'});
    const P=standPose(B,{drop:.9+.2*br,pz:.5*sw,lean:.10+.012*br,ts:.03*sw,A:[[3,h0,9.0],[-2,h0,-8.4]],toe:[[.94,0,.34],[.94,0,-.34]],R:[25+1.2*e,13.5+.8*sw,-20+1.6*e],L:[24.5-1.0*e,14,-21+1.4*Math.max(0,-e)]});return Object.assign(P,{one:'baron',tilt:-.05+.03*sw,look:DANCE.madd(P.head,[1,.10,.04*sw],60)});}
  // her two bodyguards, on bodies of their own lengths: the broad one with the steel hand over the other before him, who does not move; the lean one with his arms at his sides, who looks from one side of the room to the other
  case'broad':{B=Object.assign({},B,{th:39.3,sh:41.9,torso:53.5,neck:12.6,ua:27.8,fa:24.6,sz:1.5,heel:0});const h0=3.06*B.sz;if(b<0)return Object.assign(standPose(B,{drop:-1,A:[[0,h0,10.6],[0,h0,-10.6]],toe:[[.97,0,.24],[.97,0,-.24]],R:[2,37,-52.8],L:[2,37,-52.8]}),{one:'broad'});
    const P=standPose(B,{drop:-.95+.10*br,pz:.25*sw,lean:.015+.008*br,A:[[0,h0,11.4],[0,h0,-11.4]],toe:[[.95,0,.30],[.95,0,-.30]],R:[21.5,1.6,-43.6+.3*br],L:[18.6,-1.2,-45.6+.3*br]});return Object.assign(P,{one:'broad',look:DANCE.madd(P.head,[1,-.10,.10*sw],60)});}
  case'lean':{B=Object.assign({},B,{th:38.6,sh:41.2,torso:50,neck:17.2,ua:27.6,fa:23.9,sz:1.35,heel:0});const h0=3.06*B.sz;if(b<0)return Object.assign(standPose(B,{drop:-1,A:[[0,h0,12.4],[0,h0,-12.4]],toe:[[.95,0,.30],[.95,0,-.30]],R:[2,35.9,-52.2],L:[2,35.9,-52.2]}),{one:'lean'});
    const P=standPose(B,{drop:-.9+.14*br,pz:.4*sw,lean:.02+.008*br,A:[[1,h0,9.4],[-1,h0,-9.4]],toe:[[.97,0,.22],[.97,0,-.22]],R:[4.5+.3*e,23.2,-54.5],L:[4.5,23.2,-54.5]}),n=.62*Math.tanh(2.6*Math.sin(t*.46+s));return Object.assign(P,{one:'lean',look:DANCE.madd(P.head,[Math.cos(n),-.05,Math.sin(n)],60)});}
  case'climber':{const h0=3.06*B.sz+B.heel;if(b<0)return Object.assign(standPose(B,{drop:1.2,A:[[2,h0,5.6],[0,h0,-13.5]],toe:[[.86,0,.50],[.80,0,-.60]],R:[3,24.0,-55],L:[3,27,-54]}),{one:'climber'});
    const P=standPose(B,{drop:1.8+.3*br,pz:.5*sw,lean:.27+.02*br,ts:.04*sw,A:[[4,h0,4.6],[-4,h0,-5.2]],toe:[[.95,0,.30],[.95,0,-.30]],R:[17.5,.8,-12.5+.4*br],L:[16.5,1.4,-13.6+.4*br]});return Object.assign(P,{one:'climber',tilt:.10+.03*sw,look:DANCE.madd(P.head,[1,.02,.03*sw],60)});}
  case'seller':{B=Object.assign({},B,{neck:17.0});const h0=3.06*B.sz+B.heel;if(b<0)return Object.assign(standPose(B,{drop:.6,A:[[1,h0,4.4],[-1,h0,-4.4]],toe:[[1,0,.08],[1,0,-.08]],R:[3,35.5,-49],L:[3,35.5,-49]}),{one:'seller'});
    const P=standPose(B,{drop:.8+.35*br,pz:1.2+.5*sw,side:-.03,lean:.10+.012*br,ts:.10+.03*sw,A:[[3,h0,3.6],[-3,h0,-4.2]],toe:[[1,0,.08],[.96,0,-.26]],R:[21+1.5*e,13+1.5*sw,-21+2.5*Math.max(0,e)],L:[11.5,3.5,-13.5+.5*e]});return Object.assign(P,{one:'seller',tilt:.12,look:DANCE.madd(P.head,[1,-.02,.03*sw],60)});}
  // (Sorrel: her hands out to both sides, open and low, as one who bids a room be easy; her left foot forward)
  case'sorrel':{const h0=3.06*B.sz+B.heel-2.6,q=b<0?0:1,e=Math.sin(t*.9)*q;B=Object.assign({},B,{heel:B.heel-2.6});const P=standPose(B,{drop:.6+.3*br*q,pz:.3*sw*q,side:.004*sw*q,ts:(.012*sw)*q,A:[[-2,h0,4.2],[6,h0,-3.8]],toe:[[1,0,.10],[1,0,-.06]],R:[12.5,34.5+.4*e,-41.5+.6*e],L:[12.0,35.5-.4*e,-41.5-.6*e]});return Object.assign(P,{one:'sorrel',tilt:.02*q,look:DANCE.madd(P.head,[1,-.02*q,.04*sw*q],60)});}
  case'princess':{const h0=3.06*B.sz+B.heel,q=b<0?0:1,P=standPose(B,{drop:1.2+.35*br*q,pz:2.6+.3*sw*q,side:-.065+.004*sw*q,ts:(.015*sw)*q,A:[[10,h0,-2.6],[-6,h0,2.6]],toe:[[1,0,.02],[.99,0,.10]],R:[4,38,-43.5],L:[4,38.5,-46]});return Object.assign(P,{one:'princess',tilt:0,look:DANCE.madd(P.head,[1,-.04*q,.03*sw*q],60)});}
  case'peony':{const h0=3.06*B.sz+B.heel,q=b<0?0:1;return Object.assign(standPose(B,{drop:2.2+.35*br*q,pz:.6*sw*q,side:(-.03+.008*sw)*q,ts:(-.08+.03*sw)*q,A:[[1,h0,17],[2,h0,-16]],toe:[[.76,0,.65],[.76,0,-.65]],R:[1,16.5,-41],L:[5,23,-52.5]}),{one:'peony',tilt:-.20*q});}
  default:return standPose(B,{pz:sw*1.3,drop:1+.4*br,R:[8,1,-39],L:[9,1,-38]});}}
// ---------- the band ----------
// Those who play what is made for them (spike/three/band.js): the leader and the two violins. how: '' as they were made, standing with nothing in their hands; 'plays'; 'rests', what they play in
// their hands; for the leader 'leads' too, the beat given with his flute. Besides the body: tool and hold, the flute or the bow, and the violin, each as [its own x, y, z, where it starts], and grip,
// which way each hand goes on it. All of it is set out from the chest: x forward, y up, z to the right.
const PLAYERS=(()=>{const{madd,nrm,cross}=DANCE,O=[0,0,0],HERE=[[1,0,0],[0,1,0],[0,0,1],O],V=(...r)=>madd(O,...r),frame=(o,x,y)=>{const X=nrm(x),Z=nrm(cross(X,y));return[X,cross(Z,X),Z,o];};
  const body=(B,id,o,R,L,g)=>{const P=standPose(B,Object.assign(o,{R:[R.H[0],R.H[2],R.H[1]],L:[L.H[0],-L.H[2],L.H[1]]})),c=Math.cos(o.ts||0),s=Math.sin(o.ts||0),fs=[c,0,-s],rs=[s,0,c],d=v=>V(fs,v[0],P.u,v[1],rs,v[2]),p=v=>madd(P.C,fs,v[0],P.u,v[1],rs,v[2]),F=f=>f&&[d(f[0]),d(f[1]),d(f[2]),p(f[3])],G=h=>Object.assign({},h,{H:p(h.H),d:d(h.d),x:d(h.x),in:d(h.in)});
    return Object.assign(P,{one:id,tool:F(g.tool),hold:F(g.hold),grip:[G(R),G(L)],look:madd(P.head,d(nrm(g.look)),60),tilt:g.tilt||0},g.pole?{pole:g.pole}:{});};
  // a violin under the chin, the bow across it: one long stroke to a bar, back on the other two beats
  const fiddle=(B,id,how,q)=>{const{br,sw,b}=q,h0=3.06*B.sz+B.heel,k=B.sz;
    if(how==='plays'){const X=nrm([.70,.05+.02*sw,-.70]),Z=nrm(cross(X,[.20,.95,.22])),Y=cross(Z,X),o=[6.6*k,3.7,-1.2],u=((b%3)+3)%3/3,st=u<.36?sstep(u/.36):1-sstep((u-.36)/.64),Zb=nrm(madd(Z,Y,.05+.09*Math.sin(b*2.1))),at=madd(o,X,15.6,Y,3.9),frog=madd(at,Zb,14+25*st),dR=nrm(V(X,.93,Zb,-.16,Y,-.12)),nk=madd(o,X,36.2,Y,-.6),dL=nrm(V(Y,.93,X,.10,Z,-.05));
      return body(B,id,{drop:1+.4*br,lean:.045+.03*Math.sin(b*Math.PI/3),side:.03*Math.sin(b*Math.PI/3+.6),ts:.16+.05*Math.sin(b*Math.PI/3),A:[[2,h0,5.2],[-2.5,h0,-5.6]]},{H:madd(frog,Zb,-2.6,Y,3.1,dR,-7.3),d:dR,x:Zb.map(v=>-v),in:Y.map(v=>-v)},{H:madd(nk,Z,1.9,dL,-7.0),d:dL,x:X,in:Z.map(v=>-v)},{tool:frame(frog,Zb.map(v=>-v),Y),hold:frame(o,X,Y),look:[.84,-.13,-.40],tilt:-.17,pole:[[-.25,-.50,.80],[.1,-1,.05]]});}
    // the violin upright at the left side, held by its neck, the bow hanging from the right hand
    const X=nrm([.16,.96,.13]),n=nrm([.95,-.16,-.12]),H=[17,-31+.3*br,-17.5],d=nrm([.90,-.10,.12]),nk=madd(H,d,5.4,[0,0,1],1.9),Hr=[6.5,-45+.3*br,18],dr=nrm([.34,-.92,.02]),gr=madd(Hr,dr,6.6,[0,0,-1],1.4);
    return body(B,id,{drop:1+.4*br,pz:.8*sw,lean:.01,ts:.02*sw,A:[[2,h0,5.0],[-2,h0,-5.4]]},{H:Hr,d:dr,x:[.92,.34,0],in:[0,0,-1]},{H,d,x:X,in:[0,0,1]},{tool:frame(gr,[.60,-.79,.05],[.79,.60,0]),hold:frame(madd(nk,X,-36.6,n,.6),X,n),look:[1,-.02,.05*sw]});};
  return{
    maestro(B,how,q){const{br,sw,e,b}=q,h0=3.06*B.sz+B.heel;if(!how)return Object.assign(standPose(B,{drop:1.2,A:[[3,h0,5.8],[2,h0,-13.5]],toe:[[.92,0,.40],[.97,0,-.24]],R:[3,29,-57],L:[3,30,-57]}),{one:'maestro',tool:HERE});
      if(how==='plays'){const w=Math.sin(b*2.2),X=nrm([.16,-.13+.05*w,.98]),o=[10.0,10.7,-.4],Y=[.35,.94,0],a=madd(o,X,13.2),c=madd(o,X,26.5),dL=nrm([-.02,.86,.44]),dR=nrm([.06,.94,-.20]);
        return body(B,'maestro',{drop:1.2+.8*Math.max(0,w),lean:.02+.05*w,side:.035*Math.sin(b*1.1),ts:.10+.06*Math.sin(b*1.1),A:[[4.5,h0,6],[-3,h0,-5.6]],toe:[[.95,0,.3],[.95,0,-.3]]},{H:madd(c,[-1,0,0],1.7,dR,-7.0),d:dR,x:X.map(v=>-v),in:[1,0,0]},{H:madd(a,[1,0,0],1.7,dL,-7.0),d:dL,x:X.map(v=>-v),in:[-1,0,0]},{tool:frame(o,X,Y),look:[1,-.05,.10],tilt:.08});}
      // (gives: his right arm goes out to the side with the flute in its fist, and the other hand is open to the room)
      if(how==='gives'){const T=nrm([.34,.20+.02*e,.92]),I=nrm(madd([.90,-.02,-.36],T,-DANCE.dot([.90,-.02,-.36],T))),d=T,H=[17,-3.5+.8*e,46],X0=[-.06,-.97,-.10],X=nrm(madd(X0,T,-DANCE.dot(X0,T)*.6)),g=madd(H,d,5.4,I,1.7),Hl=[19,-17+.6*e,-21],dl=nrm([.72,.24,-.54]);
        return body(B,'maestro',{drop:.8+.3*br,pz:1.2+.5*sw,lean:-.015,side:.03,ts:-.20+.02*sw,A:[[4.5,h0,6.6],[-3.5,h0,-5.8]],toe:[[.90,0,.42],[.95,0,-.3]]},{H,d,x:cross(d,I),in:I},{H:Hl,d:dl,x:[.30,.42,.80],in:[.10,.90,-.35]},{tool:frame(madd(g,X,-25),X,cross(X,T)),look:[1,.05,.30+.06*sw],tilt:.05});}
      // his flute upright in his right hand, the other hand open to the room; leading, both go with the beat
      const L=how==='leads'?1:0,u=((b%3)+3)%3,f=u-Math.floor(u),W3=[-1,.9,.2,-1],n=Math.floor(u),hit=L*Math.exp(-((Math.min(f,1-f)/.17)**2)),wd=L*lerp(W3[n],W3[n+1],sstep((f-.15)/.75)),up=L*4.5*(.5-.5*Math.cos(2*Math.PI*f**.85)),H=[20+1.2*L*hit,-13.5+up+.8*e,15.5+3.2*wd+.6*sw],d=nrm([.93,.12,-.18]),X=nrm([-.30,-.93,.06+.10*wd]),g=madd(H,d,5.4,[0,0,-1],1.7),Hl=[17,-13+.7*up+.6*e,-23-2.4*wd],dl=nrm([.66,.34,-.52]);
      return body(B,'maestro',{drop:1+.4*br+.8*hit,pz:.8*sw,lean:.03+.02*hit,side:.02*wd,ts:.03*sw+.04*wd,A:[[4.5,h0,6],[-3,h0,-5.8]],toe:[[.95,0,.3],[.95,0,-.3]]},{H,d,x:[.12,.98,0],in:[0,0,-1]},{H:Hl,d:dl,x:[.30,.42,.80],in:[.10,.90,-.35]},{tool:frame(madd(g,X,-25),X,[.93,-.30,0]),look:[1,.02,-.10+.05*sw],tilt:.05*wd+.03*sw});},
    violin(B,how,q){const h0=3.06*B.sz+B.heel;return how?fiddle(B,'violin',how,q):Object.assign(standPose(B,{drop:.6,A:[[1,h0,4.8],[-1,h0,-4.8]],toe:[[1,0,.08],[1,0,-.08]],R:[3,37,-47],L:[3,37,-47]}),{one:'violin',tool:HERE,hold:HERE});},
    fiddler(B,how,q){const h0=3.06*B.sz+B.heel;return how?fiddle(B,'fiddler',how,q):Object.assign(standPose(B,{drop:.8,A:[[1,h0,5.8],[-1,h0,-5.8]],toe:[[.97,0,.22],[.97,0,-.22]],R:[4,25,-55],L:[4,25,-55]}),{one:'fiddler',tool:HERE,hold:HERE});}};})();
// ---------- the two of the band who sit to play ----------
// (from his pictures of 31 December: spike/three/players.js, harpist.js.) Seated: his hips are where P is, whatever his legs do; H: his hands, in his own places
function sitPose(B,o){const u=DANCE.nrm([Math.sin(o.lean||0),Math.cos(o.lean||0),o.side||0]),P=o.P,C=DANCE.madd(P,u,B.torso),ts=o.ts||0,rs=[Math.sin(ts),0,Math.cos(ts)],head=DANCE.madd(C,u,B.neck),sh=[1,-1].map(s=>DANCE.madd(C,u,-4.2*B.sz,rs,s*12.4*B.sz)),H=o.H.map((p,i)=>{const d=DANCE.sub(p,sh[i]),l=DANCE.len(d),m=(B.ua+B.fa)*.985;return l>m?DANCE.madd(sh[i],d,m/l):p;});
  return{B,P,C,u,f:[1,0,0],r:[0,0,1],head,H,A:o.A,toe:o.toe,K:o.K,look:o.look||DANCE.madd(head,[1,0,0],60),th:0,ts,sh,yaw:0,held:[false,false],pole:o.pole};}
// The cello as he holds it: its spike on the floor before him, its neck by his left ear. O the foot of the spike, a up along the strings, s to his right across it, n out of its front. at(v, w, d): a place on it,
// v up from the bottom of its body, w across, d out from its middle; `mid` where the bow meets the strings
const CELLO=(()=>{const O=[53,0,7],a=DANCE.nrm([-39,124,-34]),e=[.985,0,.17],k=DANCE.dot(e,a),n=DANCE.nrm(DANCE.madd(e,a,-k)),s=DANCE.cross(n,a),pin=22,at=(v,w,d)=>DANCE.madd(O,a,pin+v,s,w,n,d);return{O,a,s,n,pin,at,bow:[39,0,12.6]};})();
// The bow at a beat: one stroke to a bar of three, down and up again, slow where it turns. {G where he holds it, x toward its tip, y from the hair to the stick}. The hand goes with it (its bone: B.tool; the cello's: B.hold)
function celloBow(b,still){const w=b/3,i=Math.floor(w),q=clamp((w-i)*1.04,0,1),e=q*q*(3-2*q)*.6+q*.4,u=still?24:lerp(i%2?46:13,i%2?13:46,e),tip=.07*(u-28)/28,C=CELLO,x=DANCE.nrm(DANCE.madd(DANCE.madd([0,0,0],C.s,-1),C.a,.05+tip*.4,C.n,-.03)),y=DANCE.nrm(DANCE.madd(C.n,x,-DANCE.dot(C.n,x))),m=C.at(...C.bow);return{G:DANCE.madd(m,x,-u,y,2.6),x,y,u};}
// where the harp of the band's stage is, from where she sits (docs/art/ballroom/room.py, harp: x 936, d 326), and where the fingers of each of her hands find its strings
const HARP={at:[979,331],yaw:Math.PI,R:[25.0,87.5,11.6],L:[28.5,79.5,-9.8]};
{const HERE=[[1,0,0],[0,1,0],[0,0,1],[0,0,0]];Object.assign(PLAYERS,{
  // (each twice: as in his picture, on his feet, and seated: 'plays' or 'rests')
  cellist0(B){B=Object.assign({},B,{th:33,sh:35,torso:58,neck:15.5,ua:30,fa:26,sz:1.2,heel:0});const h0=3.06*B.sz;return Object.assign(standPose(B,{drop:.6,A:[[1,h0,11.2],[1,h0,-11.2]],toe:[[.90,0,.42],[.90,0,-.42]],R:[4,37.0,-51.5],L:[4,37.0,-51.5]}),{one:'cellist0',tool:HERE,hold:HERE});},
  cellist(B,how,{br,sw,t,b}){const o_still=how!=='plays';B=Object.assign({},B,{th:33,sh:35,torso:58,neck:15.5,ua:30,fa:26,sz:1.2,heel:0});const h0=3.06*B.sz,q=how?1:0,C=CELLO,bar=Math.sin(b*TAU/6),w=celloBow(how?b:0,!!how&&o_still),N=C.at(80+(q?3.2*Math.sin(b*TAU/12+.6):0),0,2),vib=q&&!o_still?.32*Math.sin(t*31):0;
    const P=sitPose(B,{P:[0,41,0],lean:(.075+.020*bar+.006*br)*q,side:(.014*Math.sin(b*TAU/6+1))*q,ts:(.05-.06*bar)*q,H:[DANCE.madd(w.G,[-.30,.90,.10],9.4),DANCE.madd(N,C.s,-5.6,C.n,-4.6,C.a,-2.2+vib)],A:[[29,h0,25],[29,h0,-29]],toe:[[.86,0,.50],[.86,0,-.50]],K:[[1,.6,.42],[1,.6,-.50]],pole:[[-.35,-.35,1],[.10,-.72,-1]]});
    return Object.assign(P,{one:'cellist',bow:w,tool:[w.x,w.y,DANCE.cross(w.x,w.y),w.G],hold:HERE,tilt:(-.05+.03*bar)*q,look:DANCE.madd(P.head,[1,(-.20+.05*bar)*q,(-.14+.10*Math.sin(b*TAU/12))*q],60)});},
  harpist0(B){B=Object.assign({},B,{neck:16.6,sz:.97,heel:.5,ua:27.6,fa:24.2});const h0=3.06*B.sz+B.heel;return Object.assign(standPose(B,{drop:.6,A:[[2,h0,5.2],[1,h0,-5.2]],toe:[[1,0,.10],[1,0,-.10]],R:[2.8,16.0,-54.6],L:[2.8,16.0,-54.6]}),{one:'harpist0',tool:HERE,hold:HERE});},
  harpist(B,how,{br,sw,b}){const o_still=how!=='plays';B=Object.assign({},B,{neck:16.6,sz:.97,heel:.5,ua:27.6,fa:24.2});const h0=3.06*B.sz+B.heel,q=how?1:0,on=q&&!o_still,pl=(p,f)=>{const v=((b-p)%f+f)%f;return on?Math.sin(Math.PI*clamp(v/.85,0,1))**2*(1-.35*clamp(v/.85,0,1)):0;},r1=Math.max(pl(1,3),pl(2,3)),l1=Math.max(pl(0,3),.6*pl(2.5,3)),up=on?Math.sin(b*TAU/6):0,H=HARP;
    const P=sitPose(B,{P:[0,47,0],lean:(.05+.012*br+.02*up)*q,side:(.008*sw)*q,ts:(.02*up)*q,H:[DANCE.madd(H.R,[-1,.35,.55],3.6*r1,[-.2,1,.1],3.4*up),DANCE.madd(H.L,[-1,.35,-.55],3.6*l1,[-.2,1,0],-2.6*up)],A:[[39,h0,17],[41,h0,-13]],toe:[[1,0,.14],[1,0,-.10]],K:[[1,.4,.16],[1,.4,-.12]],pole:[[-.35,-.42,1],[-.35,-.42,-1]]});
    return Object.assign(P,{one:'harpist',tool:HERE,hold:HERE,tilt:(.05+.02*sw)*q,neck:1.5,look:DANCE.madd(P.head,[1,(-.06+.03*up)*q,(-.62+.10*sw)*q],60)});}});}
// The whole of them for one picture: rows, each a body in its own terms, and list, who is where in which of them: {who, x, y, z, yaw, h, row}. Those who dance the same dance no
// further apart than a few hundredths of a beat share a row: three of them do for sixteen dancers.
const LATE_STEPS=3;
function crowdScene(t=S.t){if(S.ball&&S.ball.court)return S.ball.court.scene?S.ball.court.scene(t):courtScene(t);const L=crowdAt(t),rows=[],keys=new Map(),list=[];
  L.forEach((e,i)=>{const w=e.who;let row,yaw=e.yaw;if(e.D){const q=Math.round(w.late/10*(LATE_STEPS-1))/(LATE_STEPS-1)*.09,b=Math.max(0,e.b+w.late/100-q),k=e.D.moves.length+':'+e.D.turn+':'+q.toFixed(3)+':'+(e.D.x||0);let v=keys.get(k);if(!v){const p=DANCE.danceAt(e.D,Math.min(b,e.D.beats));v={m:rows.push(p.m)-1,w:rows.push(p.w)-1};keys.set(k,v);}row=v[e.pose];yaw=0;}
    else if(e.as&&keys.has(e.as))row=keys.get(e.as);else{row=rows.push(crowdPose(e.pose==='talk'&&w.r==='m'&&w.fit===24?'cape':e.pose,DANCE.HOUSE[w.r],t,i,e.pose==='walk'?e.step:e.b))-1;if(e.as)keys.set(e.as,row);}
    list.push({who:w,x:e.x,y:e.y,z:e.z,yaw,h:w.h,row,play:e.pose});});
  // (the Peacemaker and those round her, when she has been: sk_escort.js)
  return S.ball&&S.ball.round?S.ball.round(t,{rows,list}):{rows,list};}
// ===== BALLROOM END =====
