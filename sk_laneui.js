// ===== THE PIT MAP, DRAWN AGAIN =====
// The Pit as a bowl, seen from over its far side looking at the wall the Sump stands under (as the yard, the stair-streets and the
// Shelf are seen): its floor with everything on it, the benches going up behind with the streets on them, the Rim, the city; the far
// side's edge along the foot, with the spike and the tower's corner. Drawn at a phone's own size, so its words are read.
// The route he can walk is gold; what is shut to him is there and dim. PIT2.you: where each place puts him.
const PIT2={w:420,h:600,cx:210,cy:404,
  you:{yard:[196,396],lane:[150,346],court:[150,326],lanest:[176,308],shelfst:[180,262],shelf:[262,236]}};
const PIT2_AT={list:'yard',yard1:'yard',yardroam:'yard',lane1:'lane',stairsup:'lanest',shelfstair:'shelfst',shelf:'shelf',stairsdown:'shelfst',toll:'lanest',tamm:'lanest'};
Object.assign(PITMAP_AT,{lane1:'lane',yardroam:'yard'});
function pit2Ring(i,x){const u=clamp((x-PIT2.cx)/(150+9*i),-1,1);return Math.sqrt(1-u*u);}
const pit2Top=(i,x)=>PIT2.cy-(92+26*i)*pit2Ring(i,x),pit2Foot=(i,x)=>PIT2.cy+(112+8*i)*pit2Ring(i,x);
function pit2Path(i){const rx=150+9*i,L=PIT2.cx-rx,R=PIT2.cx+rx;return`M${L} ${PIT2.cy} A${rx} ${92+26*i} 0 0 1 ${R} ${PIT2.cy} A${rx} ${112+8*i} 0 0 1 ${L} ${PIT2.cy} Z`;}
let PIT2_ART=null;
function pit2Art(){if(PIT2_ART)return PIT2_ART;const r=mulberry32(9107),f=v=>v.toFixed(1),o=[];
  // the city past the Rim: the pipes, and the light behind them
  o.push('<defs><linearGradient id="p2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1c26"/><stop offset="1" stop-color="#5a463c"/></linearGradient><radialGradient id="p2fl" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#57493a"/><stop offset="1" stop-color="#2b2521"/></radialGradient><linearGradient id="p2v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0a0d" stop-opacity="0"/><stop offset="1" stop-color="#0b0a0d" stop-opacity=".78"/></linearGradient></defs><rect width="420" height="600" fill="url(#p2sky)"/>');
  for(let i=0;i<34;i++){const x=r()*420,w=7+r()*9,h=16+r()*62*Math.exp(-Math.pow((x-290)/110,2))+r()*22;o.push(`<rect x="${f(x)}" y="${f(168-h)}" width="${f(w)}" height="${f(h+60)}" fill="${['#27433b','#2f5046','#22372f'][i%3]}"/><rect x="${f(x+w*.6)}" y="${f(168-h)}" width="${f(w*.22)}" height="${f(h+60)}" fill="#6f8f7c" opacity=".5"/>`);}
  // the ground at the Rim's level, then each bench down to the floor
  o.push('<linearGradient id="p2g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b3f38"/><stop offset=".3" stop-color="#2a2523"/><stop offset="1" stop-color="#141214"/></linearGradient><rect y="206" width="420" height="394" fill="url(#p2g)"/>');
  for(let k=0;k<190;k++){const y=212+Math.pow(r(),1.4)*250,x=r()*430-6,w=6+r()*9,h=3+r()*4,q=1-(y-212)/330;o.push(`<path d="M${f(x)} ${f(y)}h${f(w)}v${f(-h)}h${f(-w)}z" fill="#564840" opacity="${f(q*.8)}"/><path d="M${f(x)} ${f(y-h)}h${f(w)}" stroke="#93806c" stroke-width="1.2" opacity="${f(q*.7)}"/>`);}
  const face=['#3a312a','#443a31','#3b322b','#4a3f35','#40372f','#51463b','#5a4e42'],edge=['#7a6650','#857058','#7d6852','#90795f','#86705a','#9a8367','#b39a78'];
  for(let i=6;i>=0;i--){o.push(`<path d="${pit2Path(i)}" fill="${i?face[i]:'url(#p2fl)'}" stroke="${edge[i]}" stroke-width="${i===3?1.6:1.1}"/>`);
    if(i<1)continue;
    // the face under this bench's edge: dark at its foot, gullies; the shacks along it
    for(let k=0;k<46;k++){const x=PIT2.cx+(r()*2-1)*(146+9*i),y=pit2Top(i,x),h=6+r()*14;o.push(`<path d="M${f(x)} ${f(y+1)} l${f((r()-.5)*4)} ${f(h)}" stroke="#17120f" stroke-opacity="${f(.2+r()*.3)}" stroke-width="1.6" fill="none"/>`);}
    for(let x=PIT2.cx-142-9*i;x<PIT2.cx+142+9*i;){const w=4+r()*8,h=4+r()*5.4,y=pit2Top(i,x+w/2);if(r()<.76&&!(i===3&&x>226&&x<352)){const c=['#6a5a4a','#5a4c40','#776552','#4e443c','#6d5140'][(r()*5)|0];o.push(`<path d="M${f(x)} ${f(y+.6)}v${f(-h)}h${f(w)}v${f(h)}z" fill="${c}"/><path d="M${f(x-.8)} ${f(y-h+.4)}h${f(w+1.6)}" stroke="#a78e6e" stroke-width="1.3"/>`);if(r()<.36)o.push(`<rect x="${f(x+w*.35)}" y="${f(y-h*.6)}" width="1.9" height="1.9" fill="#ffc070"/>`);}x+=w+r()*3;}}
  // the floor's own roofs, away from what is named on it
  const free=(x,y)=>[[158,350,66,42],[196,402,56,30],[112,448,56,34],[312,386,48,34],[256,452,44,22],[214,330,150,12]].every(([a,b,c,d])=>Math.abs(x-a)>c||Math.abs(y-b)>d);
  for(let k=0;k<210;k++){const a=r()*TAU,q=Math.sqrt(r())*.93,x=PIT2.cx+Math.cos(a)*148*q,y=PIT2.cy+Math.sin(a)*(Math.sin(a)<0?90:110)*q;if(!free(x,y))continue;const w=6+r()*8,h=3.6+r()*3.4;o.push(`<path d="M${f(x)} ${f(y)}h${f(w)}v${f(-h)}h${f(-w)}z" fill="${['#4a3f36','#54473b','#3f3630','#5c4a3c'][k%4]}"/><path d="M${f(x-1)} ${f(y-h)}l${f(w*.5+1)} ${f(-2.6)}l${f(w*.5+1)} 2.6z" fill="${['#7a6752','#6a5846','#86705a'][k%3]}"/>`);if(r()<.24)o.push(`<rect x="${f(x+w*.4)}" y="${f(y-h*.7)}" width="1.8" height="1.8" fill="#ffc070"/>`);}
  // the last cut, flooded
  o.push('<path d="M218 456 q14 -13 40 -11 q34 1 40 9 q-6 14 -40 15 q-36 0 -40 -13z" fill="#26323a" stroke="#14100e" stroke-width="1.4"/><path d="M232 455h30M250 460h32" stroke="#8a9aa0" stroke-opacity=".5" stroke-width="1.3"/>');
  // the tower's corner at the foot, its shadow across the bowl
  o.push('<path d="M40 600 L64 470 L118 330 L170 322 L122 470 L112 600z" fill="#0b0d14" opacity=".34"/><path d="M14 600 L20 536 L98 526 L104 600z" fill="#2c2b32" stroke="#4a4854" stroke-width="1.2"/><path d="M38 600V533M52 600V532M78 600V529" stroke="#17161c" stroke-width="3"/><path d="M58 600V531M72 600V530M58 588H72M58 574H72M58 560H72M58 546H72" stroke="#8a7244" stroke-width="1.3"/>');
  o.push('<rect y="520" width="420" height="80" fill="url(#p2v)"/>');
  return PIT2_ART=o.join('');}
a1MapSvg=function(atK){const st=S.story&&S.story.key,at=PIT2_AT[st]||(atK==='stairs'?'lanest':atK==='shelfst'||atK==='shelf'?atK:'yard'),A=S.act1,E=A&&A.errand,plan=globalThis.__pitPlan,o=[pit2Art()];
  const T=(x,y,t,c,a,s)=>`<text x="${x}" y="${y}" text-anchor="${a||'start'}" class="p2-t ${c||''}" ${s?`style="font-size:${s}px"`:''}>${t}</text>`;
  const curve=(i,x0,x1,n=14,dy=0)=>{let d='';for(let k=0;k<=n;k++){const x=lerp(x0,x1,k/n);d+=(k?'L':'M')+x.toFixed(1)+' '+(pit2Top(i,x)+dy).toFixed(1);}return d;};
  const climb=(i0,x0,i1,x1,n=12)=>{let d='';for(let k=0;k<=n;k++){const u=k/n,x=lerp(x0,x1,u);d+=(k?'L':'M')+x.toFixed(1)+' '+pit2Top(lerp(i0,i1,u),x).toFixed(1);}return d;};
  // the Digger
  o.push('<g stroke="#8a5636" fill="none" stroke-width="2.4" stroke-linecap="round"><path d="M82 458h40M92 458l6 -10h20l5 10" stroke-width="4"/><path d="M100 448v-12h16v12z" fill="#5a3826"/><path d="M108 436v-22M108 414L72 434M108 414L156 424M100 440L66 434M116 440L158 424M116 446L158 430"/></g><circle cx="164" cy="425" r="9" fill="none" stroke="#a4683f" stroke-width="3"/><circle cx="164" cy="425" r="2.4" fill="#a4683f"/><g fill="#ffc070"><rect x="104" y="440" width="2.4" height="2.4"/><rect x="80" y="434" width="2.4" height="2.4"/><rect x="132" y="431" width="2.4" height="2.4"/></g>');
  // Tarr's pumphouse and its mains
  o.push('<path d="M288 398v-22h44v22z" fill="#2f4a5c" stroke="#13202a" stroke-width="1.4"/><path d="M284 377l26 -9l26 9z" fill="#5a7f96"/><path d="M322 368v-15h7v17z" fill="#2a3a44"/><path d="M288 392H232q-22 0 -30 -44M332 390h22" stroke="#4a86ac" stroke-width="3" fill="none"/><rect x="298" y="383" width="6" height="7" fill="#ffc070"/>');
  // the court, the lane, the Sump, the yard
  o.push('<rect x="118" y="321" width="58" height="13" rx="2" fill="#5d6468" stroke="#23262a"/><rect x="146" y="323.4" width="20" height="8" fill="#3f6a56"/><path d="M104 341h100" stroke="#b09672" stroke-width="7" stroke-linecap="round"/><path d="M104 340h100M104 343h100" stroke="#4a3a2c" stroke-width="1"/>');
  o.push('<path d="M136 376v-22h50v22z" fill="#6b4f38" stroke="#1c130d" stroke-width="1.4"/><path d="M131 356l6 -11h48l6 11z" fill="#9a7f62" stroke="#1c130d" stroke-width="1"/><path d="M166 345q8 -8 16 0z" fill="#d9b65a"/><rect x="142" y="359" width="38" height="8" fill="#17100e"/><path d="M147 363h22" stroke="#ffb04a" stroke-width="2.6"/><circle cx="174" cy="363" r="1.8" fill="#ff5ad8"/><rect x="186" y="352" width="14" height="15" fill="#806a52" stroke="#1c130d"/>');
  o.push('<path d="M140 380h92v25h-84z" fill="#6e5c48" stroke="#2a1f16" stroke-width="1.2"/><path d="M232 380v25" stroke="#c0a27c" stroke-width="2"/><circle cx="168" cy="392" r="3.6" fill="#4c7a44"/><rect x="204" y="386" width="9" height="7" fill="#3a2e26"/><circle cx="156" cy="401" r="4.6" fill="#0a0908" stroke="#8a7a66"/>');
  // the stair-streets and the Shelf
  const stair=(d,on)=>`<path d="${d}" stroke="#17110d" stroke-width="7.4" fill="none"/><path d="${d}" stroke="${on?'#c9ae86':'#8d7860'}" stroke-width="5" fill="none"/><path d="${d}" stroke="#4a3a2c" stroke-width="5" stroke-dasharray="1.2 3" fill="none"/>`;
  o.push(stair('M104 341L112 '+(pit2Top(0,112)+2).toFixed(1)+climb(0,114,1.45,250).replace('M','L'),1)+stair(climb(1.5,118,2.9,238),1));
  o.push(`<path d="M250 ${pit2Top(1.45,250).toFixed(1)} C262 280 128 298 118 ${pit2Top(1.5,118).toFixed(1)}M238 ${pit2Top(2.9,238).toFixed(1)} q8 -6 10 -10" stroke="#e2b65a" stroke-width="1.6" stroke-dasharray="3 3" fill="none" opacity=".8"/>`);
  o.push(`<path d="${curve(3,232,350)}" stroke="#17110d" stroke-width="9" fill="none"/><path d="${curve(3,232,350)}" stroke="#c9ae86" stroke-width="6" fill="none"/>`);
  const sx={oil:246,grain:266,linen:286,nim:306,grind:326},cl={oil:'#8a5a34',grain:'#4a6a5a',linen:'#6a5a7a',nim:'#4a5a6a',grind:'#7a3a2c'};
  for(const id in sx){const x=sx[id],y=pit2Top(3,x)-3,need=typeof STALLS!=='undefined'&&STALLS[id].goods.some(g=>GOODS[g.id].list&&!(E&&E.got[GOODS[g.id].list]));o.push(`<path d="M${x-8} ${y-9}h16l2 5h-20z" fill="${cl[id]}"/><rect x="${x-7}" y="${y-4}" width="14" height="6" fill="#3a2a1e"/>${need&&E&&!plan?`<circle cx="${x}" cy="${y-15}" r="3.4" fill="#e2b65a" stroke="#17110d"/>`:''}`);}
  // the toll, the choirhouse, the Mendery, the row
  o.push(`<path d="M236 ${(pit2Top(1.4,236)-2).toFixed(1)}v-13h13v13z" fill="#2f5c7c"/><path d="M146 ${(pit2Top(.45,146)-3).toFixed(1)}v-11l5 -6l5 6v11z" fill="#7a6a58"/><path d="M186 ${(pit2Top(.85,186)-3).toFixed(1)}v-12h13v12z" fill="#6d6f72"/><path d="M192.5 ${(pit2Top(.85,186)-12).toFixed(1)}v6m-3 -3h6" stroke="#e6e0d2" stroke-width="1.6"/>`);
  for(let k=0;k<6;k++){const x=172+k*7,y=pit2Top(lerp(1.5,2.9,(x-118)/120),x)-5;o.push(`<circle cx="${x}" cy="${y.toFixed(1)}" r="2.1" fill="#b9a68a"/>`);}
  // the ladders, shut; the incline; the spike
  for(const [x,i0,i1] of [[336,0,3],[300,3,6]])o.push(`<path d="M${x} ${pit2Top(i0,x).toFixed(1)}V${(pit2Top(i1,x)).toFixed(1)}" stroke="#c4683c" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${x}" cy="${((pit2Top(i0,x)+pit2Top(i1,x))/2).toFixed(1)}" r="6" fill="#1a1210" stroke="#c4683c" stroke-width="1.6"/><path d="M${x-3} ${((pit2Top(i0,x)+pit2Top(i1,x))/2-3).toFixed(1)}l6 6" stroke="#c4683c" stroke-width="1.6"/>`);
  o.push(`<path d="M52 ${pit2Top(6,52).toFixed(1)}L82 428" stroke="#17110d" stroke-width="4"/><path d="M52 ${pit2Top(6,52).toFixed(1)}L82 428" stroke="#a08c72" stroke-width="1.8"/><rect x="62" y="330" width="9" height="7" fill="#d8b27a" stroke="#17110d"/>`);
  o.push('<path d="M262 531l26 -9" stroke="#b06a48" stroke-width="3.4" stroke-linecap="round"/><path d="M280 524l3 9l3 -10z" fill="#0d0c10"/>');
  // the names
  if(!plan){o.push(T(16,200,'The Rim','p2-tier')+T(352,228,'The Shelf','p2-n')+T(258,296,'Water toll','p2-s')+T(170,232,'Shelf stair','p2-s','end')+T(186,321,'Lane stair','p2-s')+
      T(210,345,'The lane','p2-n')+T(206,366,'The Sump','p2-n')+T(186,419,'The yard','p2-n','middle')+T(113,330,'Court','p2-s','end')+T(312,413,'Tarr’s pumphouse','p2-s','middle')+T(112,475,'The Digger','p2-s','middle')+T(258,481,'The last cut','p2-s','middle')+T(294,524,'The spike','p2-s')+T(112,562,'Hallowell Tower','p2-s')+T(346,200,'Two hands','p2-l'));
    const y=PIT2.you[at]||PIT2.you.yard;o.push(`<circle cx="${y[0]}" cy="${y[1]}" r="9" fill="none" stroke="#fff0c6" stroke-width="1.6" opacity=".7"><animate attributeName="r" values="7;12;7" dur="2.2s" repeatCount="indefinite"/></circle><circle cx="${y[0]}" cy="${y[1]}" r="4.6" fill="#fff0c6" stroke="#17110d" stroke-width="1.6"/>`);}
  else o.push(plan(T));
  return`<style>.p2-t{font-family:"Barlow Semi Condensed","Inter",Arial,sans-serif;font-size:12.5px;fill:#f0e2c4;paint-order:stroke;stroke:#0d0a08;stroke-width:3.4px;stroke-linejoin:round}.p2-n{font-weight:700;fill:#ffe9b8}.p2-s{font-size:11.5px;fill:#cbbca2}.p2-tier{letter-spacing:.1em;text-transform:uppercase;font-size:10.5px;fill:#b99a64}.p2-l{font-size:11px;fill:#e08a5c;font-style:italic}.p2-h{letter-spacing:.3em;font-size:15px;font-weight:700;fill:#e2b65a}</style><svg class="a1m-svg p2" viewBox="0 66 420 534" role="img" aria-label="The Pit: the Floor with the Sump, its yard and its lane, the stair-streets, the Shelf market and the Rim">${o.join('')}</svg>`;};
// ===== THE PIT MAP END =====
