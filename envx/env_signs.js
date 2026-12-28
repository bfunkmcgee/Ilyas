// ===== ENV SIGNS =====
// The world's signs, made the way the world makes them. No typeface: every letter is a skeleton of strokes drawn here, and a hand (HAND)
// is how someone's tool goes over it: a signwriter's flat brush, the Lantern's own lettering, Hallowell's cut brass, the Constabulary's
// stencil plate and the clean letters cut for its cars, the desert elves' reed pen. What it is made of is the second half: gold leaf on painted glass (leaf), a bent glass tube
// (tube), elven light in the glass (elven), metal letters on pins (cast), a cut in brass (cut), a stencil and a spray (stencil), sheet cut and laid on (vinyl), glass
// tesserae (mosaic), chalk (chalk), ink on paper (ink). A sign is painted into a place's still layer, so what it costs is paid once.
// Letters are laid from their baseline (y) and set about x unless o.align is 'left'. size is the height of a capital, in world units.
const EnvSigns=(()=>{const E=EnvLook,{TAU,lerp,clamp,rng,C,lin,rad,rgba,mix,glow}=E;
// ---------- the capitals: skeletons ----------
// Strokes on a capital one unit high, y up from the baseline, h the height of the waist (where the bars and the bowls meet: high is
// elven and old, low is Hallowell's). L goes straight, K turns a corner (its control point, then where it ends): a hand rounds the
// corner or cuts it off. A stroke that starts with < has no flare where it begins, > none where it ends, - neither (it runs into
// another stroke there).
const f2=v=>v.toFixed(3);
const CAPS={
  A:h=>{const a=h*.66;return[.8,'M0 0 L.4 1','M.4 1 L.8 0',`-M${f2(.4*a)} ${f2(a)} L${f2(.8-.4*a)} ${f2(a)}`];},
  B:h=>[.68,'M0 0 L0 1',`-M0 1 L.3 1 K.6 1 .6 ${f2((1+h)/2)} K.6 ${f2(h)} .3 ${f2(h)} L0 ${f2(h)}`,`-M.28 ${f2(h)} L.34 ${f2(h)} K.68 ${f2(h)} .68 ${f2(h/2)} K.68 0 .34 0 L0 0`],
  C:()=>[.72,'M.7 .8 K.68 1 .4 1 K0 1 0 .5 K0 0 .4 0 K.68 0 .72 .2'],
  D:()=>[.78,'M0 0 L0 1','-M0 1 L.3 1 K.78 1 .78 .5 K.78 0 .3 0 L0 0'],
  E:h=>[.54,'M0 0 L0 1','<M0 1 L.52 1',`<M0 ${f2(h)} L.42 ${f2(h)}`,'<M0 0 L.55 0'],
  F:h=>[.52,'M0 0 L0 1','<M0 1 L.53 1',`<M0 ${f2(h)} L.42 ${f2(h)}`],
  G:h=>[.78,'>M.7 .8 K.68 1 .4 1 K0 1 0 .5 K0 0 .4 0 K.72 0 .74 .14 L.74 '+f2(Math.min(.48,h*.8)),`<M.76 ${f2(Math.min(.48,h*.8))} L.44 ${f2(Math.min(.48,h*.8))}`],
  H:h=>[.74,'M0 0 L0 1','M.74 0 L.74 1',`-M0 ${f2(h)} L.74 ${f2(h)}`],
  I:()=>[0,'M0 0 L0 1'],
  J:()=>[.38,'M.38 1 L.38 .26 K.38 0 .16 0 K-.02 0 -.04 .16'],
  K:h=>[.68,'M0 0 L0 1',`>M.62 1 L.02 ${f2(h-.12)}`,`<M.2 ${f2(h+.06)} L.7 0`],
  L:()=>[.5,'M0 0 L0 1','<M0 0 L.52 0'],
  M:()=>[.92,'>M.04 0 L.1 1','<M.1 1 L.46 .16','-M.46 .16 L.82 1','<M.82 1 L.88 0'],
  N:()=>[.74,'M0 0 L0 1','-M0 1 L.74 0','M.74 0 L.74 1'],
  O:()=>[.86,'-M.43 1 K0 1 0 .5 K0 0 .43 0 K.86 0 .86 .5 K.86 1 .43 1'],
  P:h=>{const b=f2(h-.06),m=f2((1+h-.06)/2);return[.6,'M0 0 L0 1',`-M0 1 L.3 1 K.62 1 .62 ${m} K.62 ${b} .3 ${b} L0 ${b}`];},
  Q:()=>[.86,'-M.43 1 K0 1 0 .5 K0 0 .43 0 K.86 0 .86 .5 K.86 1 .43 1','<M.5 .22 L.88 -.12'],
  R:h=>{const b=f2(h-.03),m=f2((1+h-.03)/2);return[.68,'M0 0 L0 1',`-M0 1 L.3 1 K.62 1 .62 ${m} K.62 ${b} .3 ${b} L0 ${b}`,`<M.27 ${b} L.7 0`];},
  S:h=>[.6,`M.57 .82 K.56 1 .31 1 K.03 1 .03 ${f2((1+h)/2)} K.03 ${f2(h)} .3 ${f2(h)} K.6 ${f2(h)} .6 ${f2(h/2)} K.6 0 .3 0 K.02 0 0 .2`],
  T:()=>[.7,'M0 1 L.7 1','<M.35 1 L.35 0'],
  U:()=>[.72,'M0 1 L0 .38 K0 0 .36 0 K.72 0 .72 .38 L.72 1'],
  V:()=>[.76,'M0 1 L.38 0','M.38 0 L.76 1'],
  W:h=>[1.06,'M0 1 L.28 0',`>M.28 0 L.53 ${f2(h+.3)}`,`<M.53 ${f2(h+.3)} L.78 0`,'M.78 0 L1.06 1'],
  X:()=>[.7,'M.02 1 L.7 0','M.68 1 L0 0'],
  Y:h=>[.7,`>M0 1 L.35 ${f2(h-.06)}`,`>M.7 1 L.35 ${f2(h-.06)}`,`<M.35 ${f2(h-.04)} L.35 0`],
  Z:()=>[.64,'>M.04 1 L.62 1','-M.62 1 L.02 0','<M.02 0 L.66 0'],
  0:()=>[.62,'-M.31 1 K0 1 0 .5 K0 0 .31 0 K.62 0 .62 .5 K.62 1 .31 1'],
  1:()=>[.24,'>M0 .78 L.2 1','M.2 1 L.2 0'],
  2:()=>[.58,'>M.02 .76 K.02 1 .29 1 K.56 1 .56 .72 K.56 .52 .3 .3 L.02 0','<M.02 0 L.6 0'],
  3:()=>[.56,'M.02 .82 K.04 1 .28 1 K.52 1 .52 .77 K.52 .55 .24 .55','<M.24 .55 K.57 .55 .57 .28 K.57 0 .27 0 K.02 0 0 .18'],
  4:()=>[.64,'-M.48 1 L0 .28','<M0 .28 L.66 .28','M.48 1 L.48 0'],
  5:()=>[.56,'<M.08 1 L.52 1','-M.08 1 L.05 .58','<M.05 .58 K.16 .64 .28 .64 K.57 .64 .57 .32 K.57 0 .27 0 K.02 0 0 .18'],
  6:()=>[.6,'>M.5 .96 K0 .74 0 .32 K0 0 .3 0 K.6 0 .6 .3 K.6 .6 .3 .6 K.06 .6 .01 .36'],
  7:()=>[.58,'>M0 1 L.57 1','<M.57 1 L.18 0'],
  8:()=>[.6,'-M.3 1 K.04 1 .04 .77 K.04 .55 .3 .55 K.56 .55 .56 .77 K.56 1 .3 1','-M.3 .55 K0 .55 0 .27 K0 0 .3 0 K.6 0 .6 .27 K.6 .55 .3 .55'],
  9:()=>[.6,'>M.1 .04 K.6 .26 .6 .68 K.6 1 .3 1 K0 1 0 .7 K0 .4 .3 .4 K.54 .4 .59 .64'],
  '&':()=>[.78,'M.76 .42 K.66 0 .3 0 K0 0 0 .26 K0 .46 .28 .6 K.5 .7 .5 .83 K.5 1 .33 1 K.16 1 .16 .83 K.16 .7 .3 .52 L.76 0'],
  '-':()=>[.3,'M0 .44 L.3 .44'],"'":()=>[0,'>M.02 1 L-.02 .78'],'’':()=>[0,'>M.02 1 L-.03 .78'],
};
// the Lantern's own capitals (and the elven houses'): the A an arch, the E and the M round-shouldered, long feet on the L and the R
const LANT={
  A:()=>[.74,'M0 0 L0 .62 K0 1 .37 1 K.74 1 .74 .62 L.74 0','-M0 .56 L.74 .56'],
  E:()=>[.6,'M.58 .86 K.52 1 .36 1 K0 1 0 .5 K0 0 .36 0 K.54 0 .6 .14','<M0 .58 L.44 .58'],
  N:()=>[.72,'M0 0 L0 1','<M0 .7 K.02 1 .38 1 K.72 1 .72 .64 L.72 0'],
  M:()=>[1.04,'M0 0 L0 1','<M0 .7 K.02 1 .28 1 K.52 1 .52 .68 L.52 .06','<M.52 .7 K.54 1 .8 1 K1.04 1 1.04 .66 L1.04 0'],
  L:()=>[.56,'M0 .02 L0 1','<M0 .02 K.3 -.02 .5 0 K.66 .02 .64 .16'],
  R:()=>[.7,'M0 0 L0 1','-M0 1 L.3 1 K.62 1 .62 .78 K.62 .56 .3 .56 L0 .56','<M.28 .56 K.44 .1 .6 -.02 K.74 -.1 .82 .02'],
  T:()=>[.74,'M0 .86 K.02 1 .16 1 L.58 1 K.72 1 .74 .86','<M.37 1 L.37 0'],
  B:()=>[.68,'M0 0 L0 1','-M0 1 L.28 1 K.56 1 .56 .81 K.56 .62 .28 .62 L0 .62','-M.28 .62 L.32 .62 K.68 .62 .68 .31 K.68 0 .32 0 L0 0'],
  O:()=>[.8,'-M.4 1 K0 1 0 .5 K0 0 .4 0 K.8 0 .8 .5 K.8 1 .4 1'],
};
// the desert elves' capitals, as the reed pen makes them: arches that come to a point (an ogee), the O a pointed leaf
const REED={
  A:()=>[.76,'M0 0 L0 .5 K.02 .78 .38 1','M.38 1 K.74 .78 .76 .5 L.76 0','-M0 .42 L.76 .42'],
  O:()=>[.8,'-M.4 1.02 K.04 .82 0 .5 K.02 .14 .4 -.02 K.78 .14 .8 .5 K.76 .82 .4 1.02'],
  N:()=>[.72,'M0 0 L0 1','<M0 .66 K.1 .92 .38 1 K.7 .86 .72 .5 L.72 0'],
  M:()=>[1.04,'M0 0 L0 1','<M0 .64 K.08 .9 .28 1 K.5 .86 .52 .54 L.52 .06','<M.52 .64 K.6 .9 .8 1 K1.02 .86 1.04 .5 L1.04 0'],
  E:()=>[.58,'M.58 .9 K.4 1.04 .3 .98 K0 .84 0 .5 K0 .14 .3 .02 K.42 -.04 .6 .12','<M0 .54 L.46 .54'],
  D:()=>[.76,'M0 0 L0 1','<M0 .98 K.62 .96 .76 .5 K.62 .04 0 .02'],
  T:()=>[.76,'M0 .84 K.06 1 .2 .98 L.56 .98 K.7 1 .76 .84','<M.38 .98 L.38 0'],
  V:()=>[.76,'M0 1 K.04 .5 .38 0','M.38 0 K.72 .5 .76 1'],
};
// the letters on the Constabulary's cars, as a coachworks cuts them from sheet by machine: a heavy narrow sans, every upright the one
// weight and every bar a sixth lighter. Drawn to their outsides: a bar's middle stands half its own thickness in from the line (.08),
// so corners come out square and tops level, and a round letter goes a hair over
// (KERN: the pairs closed up or let out by eye, so the light between the letters of the words it carries is even)
const KERN={CO:-.015,ST:.055,TA:.085,LA:.085,UL:.015,RY:.01,AR:-.005,TO:.05,OW:.03,WE:.03,TR:.02,CT:.05,RI:.01,'14':.03,'21':.01};
const LIVERY={
  A:()=>[.6,'M.01 0 L.3 1','M.3 1 L.59 0','-M.1 .25 L.5 .25'],
  B:()=>[.52,'M0 0 L0 1','-M0 .92 L.25 .92 K.49 .92 .49 .72 K.49 .52 .25 .52 L0 .52','-M.2 .52 L.27 .52 K.52 .52 .52 .3 K.52 .08 .27 .08 L0 .08'],
  C:()=>[.5,'M.5 .67 K.5 .93 .25 .93 K0 .93 0 .66 L0 .34 K0 .07 .25 .07 K.5 .07 .5 .33'],
  D:()=>[.52,'M0 0 L0 1','-M0 .92 L.22 .92 K.52 .92 .52 .64 L.52 .36 K.52 .08 .22 .08 L0 .08'],
  E:()=>[.42,'M0 0 L0 1','<M0 .92 L.43 .92','<M0 .52 L.38 .52','<M0 .08 L.44 .08'],
  F:()=>[.42,'M0 0 L0 1','<M0 .92 L.43 .92','<M0 .5 L.38 .5'],
  G:()=>[.51,'M.5 .68 K.5 .93 .25 .93 K0 .93 0 .66 L0 .34 K0 .07 .25 .07 K.51 .07 .51 .32 L.51 .5','<M.6 .47 L.3 .47'],
  H:()=>[.53,'M0 0 L0 1','M.53 0 L.53 1','-M0 .52 L.53 .52'],
  I:()=>[0,'M0 0 L0 1'],
  J:()=>[.38,'M.38 1 L.38 .32 K.38 .07 .18 .07 K-.02 .07 -.02 .3'],
  K:()=>[.54,'M0 0 L0 1','>M.52 1 L.04 .4','<M.18 .56 L.55 0'],
  L:()=>[.41,'M0 0 L0 1','<M0 .08 L.43 .08'],
  M:()=>[.72,'M0 0 L0 1','-M.02 1 L.36 .22','-M.36 .22 L.7 1','M.72 0 L.72 1'],
  N:()=>[.54,'M0 0 L0 1','-M.013 1 L.527 0','M.54 0 L.54 1'],
  O:()=>[.52,'-M.26 .93 K0 .93 0 .66 L0 .34 K0 .07 .26 .07 K.52 .07 .52 .34 L.52 .66 K.52 .93 .26 .93'],
  P:()=>[.51,'M0 0 L0 1','-M0 .92 L.26 .92 K.51 .92 .51 .69 K.51 .46 .26 .46 L0 .46'],
  Q:()=>[.52,'-M.26 .93 K0 .93 0 .66 L0 .34 K0 .07 .26 .07 K.52 .07 .52 .34 L.52 .66 K.52 .93 .26 .93','<M.3 .19 L.57 .08'],
  R:()=>[.53,'M0 0 L0 1','-M0 .92 L.26 .92 K.51 .92 .51 .7 K.51 .48 .26 .48 L0 .48','<M.29 .48 L.535 0'],
  S:()=>[.49,'M.47 .69 K.47 .93 .24 .93 K.01 .93 .01 .73 K.01 .6 .15 .555 L.34 .465 K.49 .4 .49 .27 K.49 .07 .245 .07 K0 .07 0 .31'],
  T:()=>[.52,'M-.02 .92 L.54 .92','<M.26 .92 L.26 0'],
  U:()=>[.52,'M0 1 L0 .34 K0 .07 .26 .07 K.52 .07 .52 .34 L.52 1'],
  V:()=>[.58,'M0 1 L.29 0','M.29 0 L.58 1'],
  W:()=>[.84,'M0 1 L.21 0','M.21 0 L.42 .94','M.42 .94 L.63 0','M.63 0 L.84 1'],
  X:()=>[.56,'M0 1 L.56 0','M.55 1 L.01 0'],
  Y:()=>[.58,'M0 1 L.29 .42 L.29 0','M.58 1 L.29 .42 L.29 0'],
  Z:()=>[.48,'M0 .92 L.5 .92','-M.385 .9 L.095 .1','M-.02 .08 L.5 .08'],
  0:()=>[.49,'-M.245 .93 K0 .93 0 .66 L0 .34 K0 .07 .245 .07 K.49 .07 .49 .34 L.49 .66 K.49 .93 .245 .93'],
  1:()=>[.26,'<M.26 .89 L.02 .8','M.24 0 L.24 1'],
  2:()=>[.49,'M0 .67 K0 .93 .24 .93 K.48 .93 .48 .7 K.48 .55 .36 .42 L.1 .13','-M-.03 .08 L.52 .08'],
  3:()=>[.49,'M.01 .7 K.01 .93 .24 .93 K.47 .93 .47 .73 K.47 .52 .2 .52','<M.18 .52 K.49 .52 .49 .29 K.49 .07 .24 .07 K0 .07 0 .31'],
  4:()=>[.55,'-M.34 1 L.05 .3','-M-.06 .27 L.57 .27','M.41 0 L.41 1'],
  5:()=>[.49,'<M.05 .92 L.46 .92','-M.05 1 L.03 .5','<M.03 .5 K.08 .6 .25 .6 K.49 .6 .49 .34 K.49 .07 .24 .07 K0 .07 0 .3'],
  6:()=>[.49,'M.47 .7 K.47 .93 .25 .93 K0 .93 0 .66 L0 .32 K0 .07 .245 .07 K.49 .07 .49 .31 K.49 .55 .25 .55 K.03 .55 .02 .36'],
  7:()=>[.48,'M-.03 .92 L.49 .92','<M.385 .9 L.15 0'],
  8:()=>[.5,'-M.25 .93 K.02 .93 .02 .725 K.02 .52 .25 .52 K.48 .52 .48 .725 K.48 .93 .25 .93','-M.25 .52 K0 .52 0 .295 K0 .07 .25 .07 K.5 .07 .5 .295 K.5 .52 .25 .52'],
  9:()=>[.49,'M.02 .3 K.02 .07 .24 .07 K.49 .07 .49 .34 L.49 .68 K.49 .93 .245 .93 K0 .93 0 .69 K0 .45 .24 .45 K.46 .45 .485 .6'],
};
// ---------- the running hand: skeletons for a tube or a brush that never leaves the word ----------
// A small letter is 1 high, a tall one 2.1, a tail goes to -.9. Each starts low on the left (0, .3) and ends reaching for the next (w, .3).
const RUN={
  a:[1.32,[0,.3,.4,.84,.84,.9,.5,1.02,.1,.5,.42,0,.82,.5,.88,.98,.86,.3,1.02,.02,1.32,.3]],
  b:[1.16,[0,.3,.42,1.3,.4,2.0,.22,2.0,.16,1.2,.18,.25,.5,.0,.84,.45,.62,.98,.74,.8,1.16,.8]],
  c:[1.06,[0,.3,.4,.88,.72,.98,.78,.82,.5,1.0,.12,.5,.44,.0,.78,.1,1.06,.3]],
  d:[1.36,[0,.3,.4,.84,.8,.9,.5,1.02,.1,.5,.42,0,.8,.5,.96,2.05,.88,.3,1.04,.02,1.36,.3]],
  e:[1.02,[0,.3,.5,.6,.68,.86,.46,1.02,.16,.62,.22,.12,.52,.0,.8,.1,1.02,.3]],
  f:[.98,[0,.3,.42,1.3,.5,2.05,.3,2.0,.22,1.0,.14,-.85,.3,-.7,.4,.1,.98,.3]],
  g:[1.3,[0,.3,.4,.84,.84,.9,.5,1.02,.1,.5,.42,0,.82,.5,.88,.98,.8,-.5,.5,-.9,.3,-.6,.8,-.05,1.3,.3]],
  h:[1.24,[0,.3,.42,1.3,.42,2.02,.22,1.98,.14,1.0,.1,.0,.24,.7,.56,1.02,.78,.8,.76,.2,.92,.02,1.24,.3]],
  i:[.66,[0,.3,.28,.98,.24,.25,.38,.02,.66,.3]],
  k:[1.2,[0,.3,.42,1.3,.42,2.02,.22,1.98,.14,1.0,.1,.0,.26,.7,.6,1.02,.66,.7,.3,.5,.7,.1,.86,.02,1.2,.3]],
  l:[.74,[0,.3,.42,1.3,.44,2.05,.22,2.0,.16,1.0,.2,.2,.42,.0,.74,.3]],
  m:[1.72,[0,.3,.2,.96,.18,.0,.3,.7,.58,1.0,.7,.7,.66,.0,.8,.7,1.08,1.0,1.24,.76,1.22,.2,1.4,.02,1.72,.3]],
  n:[1.26,[0,.3,.2,.96,.18,.0,.32,.7,.62,1.02,.82,.76,.78,.2,.94,.02,1.26,.3]],
  o:[1.16,[0,.3,.36,.86,.52,1.02,.12,.55,.42,.0,.8,.5,.54,1.0,.6,.76,1.16,.74]],
  p:[1.2,[0,.3,.22,.98,.16,.0,.1,-.88,.2,.4,.5,1.02,.82,.6,.56,.0,.3,.1,.8,.02,1.2,.3]],
  r:[.96,[0,.3,.26,1.12,.4,.88,.62,.92,.6,.25,.7,.02,.96,.3]],
  s:[.9,[0,.3,.36,1.14,.42,.8,.62,.36,.4,.0,.14,.12,.5,.06,.9,.3]],
  t:[.78,[0,.3,.34,1.2,.36,1.75,.26,.4,.4,.0,.78,.3]],
  u:[1.28,[0,.3,.22,.96,.18,.3,.4,.0,.72,.4,.82,.98,.78,.25,.94,.02,1.28,.3]],
  v:[1.12,[0,.3,.2,.98,.26,.4,.44,.0,.74,.6,.66,1.0,.76,.8,1.12,.8]],
  w:[1.5,[0,.3,.2,.98,.22,.3,.42,.0,.66,.5,.7,.9,.7,.3,.9,.0,1.16,.6,1.06,1.0,1.16,.8,1.5,.8]],
  y:[1.26,[0,.3,.22,.96,.2,.3,.42,.0,.74,.4,.84,.98,.74,-.5,.46,-.9,.26,-.62,.76,-.05,1.26,.3]],
};
const RUNX={I:[[-.02,2.02,1.0,2.16],[-.14,-.06,.74,.04]],i:[[.3,1.42,.31,1.5]],t:[[.02,1.22,.66,1.3]],f:[[.1,.98,.66,1.04]]};
// the running hand's capitals (2.2 high), each ending where the next letter begins (a third entry: it stands apart from the next)
const RUNC={
  V:[1.36,[-.25,1.9,.0,2.2,.24,2.0,.42,.9,.56,.0,.96,1.2,1.3,2.2,1.6,2.1]],
  I:[.92,[.5,2.12,.42,1.2,.34,.0],1],
  L:[1.4,[-.1,1.6,.3,1.5,.76,1.9,.62,2.22,.38,1.9,.4,.7,.1,.04,-.1,.2,.2,.32,.8,.0,1.4,.3]],
  B:[1.5,[.0,1.5,.3,2.1,.4,1.2,.24,.0,.4,1.6,.9,2.2,1.14,1.75,.7,1.2,1.22,.85,1.1,.1,.6,.0,.46,.3,1.0,.16,1.5,.3]],
  O:[1.7,[.86,2.16,.12,1.7,.06,.6,.66,.0,1.32,.6,1.36,1.6,.86,2.16,.76,1.8,1.3,1.7,1.7,1.2]],
  N:[1.66,[-.14,.1,.1,.0,.3,.8,.34,2.1,.6,1.4,1.06,.05,1.14,1.2,1.4,2.2,1.66,2.05]],
  S:[1.2,[1.0,1.9,.76,2.2,.3,1.8,.6,1.2,.9,.6,.5,.0,.06,.2,.3,.44,.8,.1,1.2,.3]],
  T:[1.2,[-.1,1.8,.2,2.16,1.16,2.1,.7,2.04,.6,1.0,.44,.1,.1,.0,.0,.26,.5,.1,1.2,.3]],
};
// ---------- the hands ----------
// w the pen's width (of a capital's height), thin how thin it draws along its own edge, pen the angle it is held at, waist the height
// of the bars, flare and fl how far a stroke's end spreads and over what length, kap how a corner is turned (.55 a circle's, more is
// squarer, 0 cut straight across), x the letters' width, tr the space between them, jit how far a hand wanders, face its own letters
const LINE=1.5;   // the least a line is drawn, in world units (drawing rule 2); 1 for a light on an edge
const HAND={
  trade:{w:.15,thin:.34,pen:.32,waist:.54,flare:.85,fl:.16,kap:.56,x:.94,tr:.33,jit:.012},       // a signwriter's roman, a flat brush
  block:{w:.17,thin:.78,pen:.3,waist:.52,flare:.3,fl:.14,kap:.66,x:.84,tr:.31,jit:.012},          // his plain block
  wedge:{w:.19,thin:.26,pen:.1,waist:.46,flare:1.15,fl:.2,kap:.6,x:.86,tr:.36,jit:.01},           // his fat letter with wedge ends
  lamp:{w:.135,thin:.3,pen:.42,waist:.6,flare:.75,fl:.2,kap:.6,x:1,tr:.36,jit:.006,face:LANT},    // the Lantern's
  hall:{w:.165,thin:1,pen:0,waist:.3,flare:0,fl:.1,kap:.5523,x:1.02,tr:.4,jit:0},                 // Hallowell's: cut by a machine
  works:{w:.18,thin:.94,pen:0,waist:.5,flare:0,fl:.1,kap:0,x:.8,tr:.3,jit:.003},                 // a stencil plate's
  livery:{w:.19,thin:.84,pen:0,waist:.52,flare:0,fl:.1,kap:.66,x:1,tr:.355,kern:KERN,jit:0,face:LIVERY},      // the Constabulary's cars: cut by machine, no hand in it
  reed:{w:.15,thin:.24,pen:.7,waist:.58,flare:.5,fl:.2,kap:.62,x:.96,tr:.34,jit:.01,face:REED},   // the desert elves' reed pen
  bill:{w:.2,thin:.5,pen:.05,waist:.5,flare:.7,fl:.12,kap:.72,x:.66,tr:.29,jit:.008},             // wood type, for bills
  pen:{w:.1,thin:.5,pen:.6,waist:.5,flare:.2,fl:.1,kap:.58,x:.86,tr:.25,jit:.03},                  // chalk, a quick hand
};
// ---------- from a skeleton to a stroke's points ----------
function parse(s){let a=true,b=true;if(s[0]==='-'){a=b=false;s=s.slice(1);}else if(s[0]==='<'){a=false;s=s.slice(1);}else if(s[0]==='>'){b=false;s=s.slice(1);}
  const T=s.match(/[MLK]|-?\d*\.?\d+/g),ops=[];let i=0,cmd='';while(i<T.length){if(/[MLK]/.test(T[i]))cmd=T[i++];const n=cmd==='K'?4:2,v=T.slice(i,i+n).map(Number);i+=n;ops.push([cmd,v]);}return{ops,a,b};}
const SKEL=new Map();
function skel(ch,hand){const H=HAND[hand],key=hand+ch;let g=SKEL.get(key);if(g)return g;const f=(H.face&&H.face[ch])||CAPS[ch];if(!f)return null;const d=f(H.waist);g={w:d[0],S:d.slice(1).map(parse)};SKEL.set(key,g);return g;}
// the points of a stroke, close enough together for its width to change along it; X takes a point of the skeleton to the sign
function walk(st,kap,X){const P=[];let p=null;const put=q=>{const l=P[P.length-1];if(!l||Math.hypot(q[0]-l[0],q[1]-l[1])>1e-4)P.push(q);};
  for(const [k,v] of st.ops){if(k==='M'){p=X(v[0],v[1]);put(p);}
    else if(k==='L'){const q=X(v[0],v[1]);for(let i=1;i<=8;i++)put([lerp(p[0],q[0],i/8),lerp(p[1],q[1],i/8)]);p=q;}
    else{const k1=X(v[0],v[1]),q=X(v[2],v[3]);if(!kap){put([lerp(p[0],k1[0],.52),lerp(p[1],k1[1],.52)]);put([lerp(q[0],k1[0],.52),lerp(q[1],k1[1],.52)]);put(q);}
      else{const a=[lerp(p[0],k1[0],kap),lerp(p[1],k1[1],kap)],b=[lerp(q[0],k1[0],kap),lerp(q[1],k1[1],kap)];
        for(let i=1;i<=10;i++){const t=i/10,u=1-t;put([u*u*u*p[0]+3*u*u*t*a[0]+3*u*t*t*b[0]+t*t*t*q[0],u*u*u*p[1]+3*u*u*t*a[1]+3*u*t*t*b[1]+t*t*t*q[1]]);}}
      p=q;}}
  return P;}
// a stroke with a width along it as a closed outline: W(direction, share of the way) gives half the width; flat ends lie level when the
// stroke comes down to them (cut)
function ribbon(P,W,cut){const n=P.length,L=[],R=[],D=[0];for(let i=1;i<n;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=D[n-1]||1,shut=n>3&&Math.hypot(P[0][0]-P[n-1][0],P[0][1]-P[n-1][1])<1e-3;
  for(let i=0;i<n;i++){const a=P[i?i-1:shut?n-2:0],b=P[i<n-1?i+1:shut?1:n-1],p=P[i];let d1=[p[0]-a[0],p[1]-a[1]],d2=[b[0]-p[0],b[1]-p[1]];const l1=Math.hypot(...d1),l2=Math.hypot(...d2);if(!l1)d1=d2;if(!l2)d2=d1;
    const u1=[d1[0]/(Math.hypot(...d1)||1),d1[1]/(Math.hypot(...d1)||1)],u2=[d2[0]/(Math.hypot(...d2)||1),d2[1]/(Math.hypot(...d2)||1)];let tx=u1[0]+u2[0],ty=u1[1]+u2[1];const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
    const m=1/Math.max(.55,tx*u1[0]+ty*u1[1]),hw=W(Math.atan2(ty,tx),D[i],T)*m,nx=-ty,ny=tx;let l=[p[0]+nx*hw,p[1]+ny*hw],r=[p[0]-nx*hw,p[1]-ny*hw];
    if(cut&&!shut&&(i===0||i===n-1)&&Math.abs(ty)>.4){const s=ny*hw/ty;l=[l[0]-tx*s,l[1]-ty*s];r=[r[0]+tx*s,r[1]+ty*s];}
    L.push(l);R.push(r);}
  const Q=L.concat(R.reverse());let A=0;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];A+=a[0]*b[1]-b[0]*a[1];}return A<0?Q.reverse():Q;}
// a smooth line through points (the running hand's)
function smooth(P,k){const O=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t,f=n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t2+(3*b[n]-a[n]-3*c[n]+d[n])*t3);O.push([f(0),f(1)]);}}O.push(P[P.length-1]);return O;}
// how much a letter's own shape already leaves open on its left and its right (a round or a slanting side stands closer to the next),
// and the pairs a painter tucks together
const SIDE={A:[.09,.09],B:[0,.04],C:[.05,.05],D:[0,.05],E:[0,.05],F:[0,.09],G:[.05,.02],J:[.07,0],K:[0,.07],L:[0,.08],O:[.05,.05],P:[0,.07],Q:[.05,.03],R:[0,.05],S:[.05,.05],T:[.08,.08],U:[.01,.01],V:[.09,.09],W:[.08,.08],X:[.06,.06],Y:[.1,.1],Z:[.04,.04],'&':[.03,.03]};
const TUCK=/^(AT|TA|AV|VA|AW|WA|AY|YA|LT|LY|LV|PA|FA|TO|RT|RY|AC|KO|OK|LO|EY|TC)$/;
// ---------- a word, set ----------
// {p: its outline (a Path2D from (0, 0), y down as the screen has it), w: how wide, lines: its strokes' middles, at: where each letter
// stands}. Kept by what it is, so a word painted again is not worked out again.
const SET=new Map();
function set(text,size,o){o=o||{};const hand=o.hand||'trade',H=HAND[hand],seed=o.seed||1,sp=o.space||0,nar=o.x||1,key=[text,size,hand,seed,sp,nar,o.arc||0,o.bold||1,o.part||0].join('|');let g=SET.get(key);if(g)return g;
  const r=rng(seed*97+text.length*13),polys=[],lines=[],at=[];let x=0;const up=text.toUpperCase();
  for(let i=0;i<up.length;i++){const ch=up[i];if(ch===' '){x+=.3*nar+sp;continue;}
    if(ch==='·'){x-=.1*nar;const cx=x+.1,s=.085,cy=.44;polys.push([[cx,cy+s*1.3],[cx+s,cy],[cx,cy-s*1.3],[cx-s,cy]].map(q=>[q[0]*size,-q[1]*size]));lines.push([[(cx-.02)*size,-cy*size],[(cx+.02)*size,-cy*size]]);x+=.2+(H.tr+sp);continue;}
    const G=skel(ch,hand);if(!G)continue;const kx=H.x*nar*(1+(r()-.5)*H.jit*4),dy=(r()-.5)*H.jit*2,rot=(r()-.5)*H.jit*2.4,sb=SIDE[ch]||[0,0],lx=x-=(i&&up[i-1]!==' '?sb[0]*.7:0)*nar,X=(px,py)=>{const a=px*kx,b=py+dy;return[lx+a-b*rot,b+a*rot];};at.push({x:lx*size,w:G.w*kx*size,ch});
    for(const st of G.S){const P=walk(st,H.kap,X),wob=1+(r()-.5)*H.jit*5,hw=H.w/2*wob*(o.bold||1);
      polys.push(ribbon(P,(th,s,T)=>{let k=H.thin+(1-H.thin)*Math.abs(Math.sin(th-H.pen));if(H.flare){if(st.a&&s<H.fl)k*=1+H.flare*(1-s/H.fl)**2;if(st.b&&T-s<H.fl)k*=1+H.flare*(1-(T-s)/H.fl)**2;}return hw*k;},true).map(q=>[q[0]*size,-q[1]*size]));
      lines.push(P.map(q=>[q[0]*size,-q[1]*size]));}
    x+=G.w*kx+(H.tr+sp)-(sb[1]*.7+(H.kern?H.kern[ch+up[i+1]]||0:TUCK.test(ch+up[i+1])?.07:0))*nar;if(o.part&&o.part[0]===i)x+=o.part[1];}
  g=done(polys,lines,at,Math.max(0,x-(H.tr+sp))*size,size,o.arc);SET.set(key,g);return g;}
// the running hand's word: one line from its first letter to its last, with the bars and the dots after. taper: a pen's (thick and thin,
// its ends drawn out), else a tube's even width
function run(text,size,o){o=o||{};const seed=o.seed||1,slant=o.slant==null?.2:o.slant,key=['run',text,size,seed,slant,o.taper||0,o.bold||1].join('|');let g=SET.get(key);if(g)return g;
  const u=size/2.1,lines=[],polys=[],at=[];let x=0,cur=[];const sl=(px,py)=>[(x+px+py*slant)*u,-py*u];
  for(const ch of text){if(ch===' '){if(cur.length)lines.push(smooth(cur,6));cur=[];x+=.7;continue;}const D=RUNC[ch]||RUN[ch];if(!D)continue;const pts=D[1];at.push({x:x*u,w:D[0]*u,ch});
    for(let i=0;i<pts.length;i+=2)if(!(i===0&&cur.length))cur.push(sl(pts[i],pts[i+1]));for(const e of RUNX[ch]||[])lines.push([sl(e[0],e[1]),sl(lerp(e[0],e[2],.5),lerp(e[1],e[3],.5)),sl(e[2],e[3])]);x+=D[0];if(D[2]){lines.push(smooth(cur,6));cur=[];}}
  if(cur.length)lines.push(smooth(cur,6));const W0=(o.bold||1)*u*(o.taper?.17:.09),W1=x;
  for(const P of lines)polys.push(ribbon(P,(th,s,T)=>{if(!o.taper)return W0;const e=Math.min(1,s/(u*.9),(T-s)/(u*.9));return W0*(.3+.7*Math.abs(Math.sin(th+.55)))*(.25+.75*Math.sqrt(Math.max(0,e)));},false));
  g=done(polys,lines,at,W1*u,size);SET.set(key,g);return g;}
// (arc: a radius the baseline is bent to, as leaf is laid across a window: up in the middle)
function done(polys,lines,at,w,size,arc){if(arc){const b=q=>{const a=(q[0]-w/2)/arc,R=arc-q[1];return[w/2+Math.sin(a)*R,arc-Math.cos(a)*R];};polys=polys.map(P=>P.map(b));lines=lines.map(P=>P.map(b));}
  const p=new Path2D();for(const Q of polys){p.moveTo(Q[0][0],Q[0][1]);for(let i=1;i<Q.length;i++)p.lineTo(Q[i][0],Q[i][1]);p.closePath();}return{p,w,lines,at,size};}
const x0Of=(g,x,o)=>o&&o.align==='left'?x:x-g.w/2;
// a word made to go in a width, as a painter does it: narrower letters first (to three quarters), then smaller ones. Gives {size, x}
function fit(text,size,w,o){o=o||{};if(o.run){const g=run(text,size,o);return{size:g.w>w?size*w/g.w:size,x:1};}let x=o.x||1;for(;x>.74;x-=.04){if(set(text,size,{...o,x}).w<=w)return{size,x};}const g=set(text,size,{...o,x});return{size:g.w>w?size*w/g.w:size,x};}
// a piece of paint worked on its own sheet and then laid down, so what is worn off it shows what is under it
function sheet(c,x,y,w,h,a,draw){const T=c.getTransform()||{a:1,b:0},k=Math.min(8,Math.max(1,Math.hypot(T.a,T.b))),W=Math.ceil(w*k),H=Math.ceil(h*k);if(W<1||H<1||W>4096||H>4096)return;const s=document.createElement('canvas');s.width=W;s.height=H;const g=s.getContext('2d');g.setTransform(k,0,0,k,-x*k,-y*k);draw(g);
  c.save();c.globalAlpha*=a;c.drawImage(s,x,y,W/k,H/k);c.restore();s.width=s.height=0;}
// chips and rubbed places taken out of a sheet's paint: n for every hundred square units
function worn(g,x,y,w,h,n,seed,big){const r=rng(seed),N=Math.round(w*h/100*n);g.save();g.globalCompositeOperation='destination-out';for(let i=0;i<N;i++){g.globalAlpha=.35+.65*r();g.beginPath();g.ellipse(x+r()*w,y+r()*h,(.2+r()*r()*1.3)*(big||1),(.12+r()*.28)*(big||1),(r()-.5)*1.2,0,TAU);g.fill();}g.restore();}
// ---------- gold leaf on a painted board or behind glass ----------
// The painter's order: the shade thrown down and to one side in a colour of its own, a line of the board left between, the leaf in its
// squares with the laps showing, the burnished split across the middle, the light on its upper edges. o.shade its colour, o.board what is
// under it, o.wear 0 to 1, o.glow lamplight on it, o.run the running hand.
function leaf(c,text,x,y,size,o){o=o||{};const g=o.run?run(text,size,o):set(text,size,o),X=x0Of(g,x,o),hi=o.hi||C.goldL,md=o.col||C.gold,lo=o.lo||C.goldD,sd=o.shade||'#6a261c',dx=(o.dir||1)*size*.13,dy=size*.13,pad=size*.5,seed=o.seed||1;
  sheet(c,X-pad,y-size*1.35,g.w+2*pad,size*1.95,1,s=>{s.lineJoin='round';s.translate(X,y);
    if(o.shade!==false){const n=6;s.fillStyle=mix(sd,'#000000',.55);s.save();s.translate(dx*1.25,dy*1.25);s.fill(g.p);s.restore();for(let i=n;i>0;i--){s.save();s.translate(dx*i/n,dy*i/n);s.fillStyle=mix(sd,'#000000',i/n*.3);s.fill(g.p);s.restore();}}
    s.strokeStyle=o.board||'#08070b';s.lineWidth=Math.max(LINE,size*.085);s.stroke(g.p);
    // the light along the upper edges is the whole letter bright, and the leaf laid over it a hair down and across
    s.fillStyle=mix(hi,'#ffffff',.2);s.fill(g.p);s.save();s.clip(g.p);s.save();s.translate(dx*.28,dy*.3);s.fillStyle=lin(s,0,-size,0,0,[[0,mix(hi,md,.35)],[.28,md],[.5,mix(md,lo,.8)],[.55,mix(md,hi,.4)],[.82,md],[1,lo]]);s.fill(g.p);s.restore();
    const r=rng(seed*31+7);for(let k=0,lx=-size*.3;lx<g.w+size;k++){const w=size*(.62+r()*.12);s.fillStyle=k%2?rgba(hi,.13):rgba('#3a2206',.16);s.fillRect(lx,-size*1.2,w,size*1.6);s.fillStyle=rgba('#2a1604',.35);s.fillRect(lx,-size*1.2,Math.max(.3,size*.02),size*1.6);lx+=w;}s.restore();
    s.translate(-X,-y);if(o.wear)worn(s,X,y-size,g.w,size*1.05,o.wear*9,seed*7+3,size/12);});
  if(o.glow){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=o.glow;c.translate(X,y);c.fillStyle=md;c.fill(g.p);c.restore();}
  return g;}
// flat paint from a brush: one colour, thinner where the brush ran out, its shade if it has one
function paint(c,text,x,y,size,col,o){o=o||{};const g=o.run?run(text,size,o):set(text,size,o),X=x0Of(g,x,o),pad=size*.4,seed=o.seed||1;
  sheet(c,X-pad,y-size*1.35,g.w+2*pad,size*1.95,o.a==null?1:o.a,s=>{s.translate(X,y);if(o.shade){s.fillStyle=o.shade;for(let i=4;i>0;i--){s.save();s.translate((o.dir||1)*size*.09*i/4,size*.1*i/4);s.fill(g.p);s.restore();}if(o.board){s.lineJoin='round';s.strokeStyle=o.board;s.lineWidth=Math.max(LINE,size*.07);s.stroke(g.p);}}
    s.fillStyle=col;s.fill(g.p);s.save();s.clip(g.p);const r=rng(seed*17+5);for(let i=0;i<g.w/size*7;i++){s.fillStyle=rgba(r()<.5?'#000000':'#ffffff',.05+r()*.08);const yy=-r()*size;s.fillRect(r()*g.w-size*.4,yy,size*(.3+r()),size*.05);}s.restore();
    s.translate(-X,-y);if(o.wear)worn(s,X,y-size,g.w,size*1.05,o.wear*9,seed*7+3,size/12);});return g;}
// ---------- glass tube, bent over a flame ----------
// One tube to a word where the hand runs on, its ends in black caps, held off the wall on glass posts, the wire going away. o.dead: a
// letter that has gone out (its number), left as grey glass.
function tube(c,text,x,y,size,col,o){o=o||{};const g=o.caps?set(text,size,{...o,hand:o.hand||'pen'}):run(text,size,o),X=x0Of(g,x,o),lw=Math.max(LINE,size*(o.lw||.1)),core=o.core||mix(col,'#ffffff',.72),D=o.dead!=null?g.at[o.dead]:null,k=Math.max(1,Math.hypot(c.getTransform().a,c.getTransform().b));
  const draw=(s,w,cl,off)=>{s.save();s.translate(X,y);if(D){s.beginPath();if(off)s.rect(D.x-size*.02,-size*1.4,D.w*.96,size*2.2);else{s.rect(-size,-size*1.4,D.x+size,size*2.2);s.rect(D.x+D.w,-size*1.4,g.w-D.x-D.w+size,size*2.2);}s.clip();}
    s.lineJoin=s.lineCap='round';s.strokeStyle=cl;s.lineWidth=w;s.beginPath();for(const P of g.lines){s.moveTo(P[0][0],P[0][1]);for(const q of P)s.lineTo(q[0],q[1]);}s.stroke();s.restore();};
  const pw=size*(o.lw||.1),post=()=>{for(const P of g.lines){if(P.length<8)continue;let d=0,next=size*.5;for(let i=1;i<P.length-2;i++){d+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<next)continue;next=d+size*1.7;c.fillStyle='rgba(10,9,13,.85)';c.fillRect(X+P[i][0]-pw*.32,y+P[i][1]-pw*.6,pw*.64,pw*1.2);}
    for(const q of [P[0],P[P.length-1]]){c.fillStyle='#08070b';c.beginPath();c.arc(X+q[0],y+q[1],pw*.72,0,TAU);c.fill();}}};
  // (o.back: the smoked-glass board it is mounted on, hung on two chains, so it reads against a lit room)
  if(o.back){const bw=g.w+size*1.1,bh=size*1.62,bx=x-bw/2,by=y-size*1.24;c.strokeStyle='rgba(8,6,10,.8)';c.lineWidth=LINE;c.beginPath();for(const s of [.14,.86]){c.moveTo(bx+bw*s,by);c.lineTo(bx+bw*s,by-size*.5);}c.stroke();c.fillStyle='rgba(12,8,14,.86)';c.fillRect(bx,by,bw,bh);c.strokeStyle='rgba(120,96,70,.45)';c.lineWidth=LINE;c.strokeRect(bx,by,bw,bh);}
  // its shadow and its light on the board behind it
  c.save();c.translate(size*.05,size*.09);draw(c,lw,'rgba(0,0,0,.6)');if(D)draw(c,lw,'rgba(0,0,0,.6)',true);c.restore();
  glow(c,x,y-size*.4,Math.max(g.w*.62,size*1.5),col,.2,.42);
  {const b=size*.32,pad=b*2.6,w=g.w+2*pad,h=size*1.9+2*pad,A=document.createElement('canvas');A.width=Math.ceil(w*k);A.height=Math.ceil(h*k);const s=A.getContext('2d');s.setTransform(k,0,0,k,-(X-pad)*k,-(y-size*1.3-pad)*k);draw(s,lw*1.3,col);const B=document.createElement('canvas');B.width=A.width;B.height=A.height;const t=B.getContext('2d');t.filter='blur('+(b*k).toFixed(1)+'px)';t.drawImage(A,0,0);
    c.save();c.globalCompositeOperation='lighter';c.drawImage(B,X-pad,y-size*1.3-pad,w,h);c.restore();A.width=B.width=0;}
  if(D){draw(c,lw,'#2e2c34',true);draw(c,lw*.3,'rgba(190,190,205,.4)',true);}
  draw(c,lw,mix(col,'#000000',.12));c.save();c.globalCompositeOperation='lighter';draw(c,Math.max(1,lw*.5),rgba(core,.9));c.restore();post();return g;}
// ---------- elven light ----------
// A name grown rather than bent: leaf-thin strokes hung from one long stem that runs on past the word and puts out leaves, the light
// in the glass itself. o.stem false leaves the stem off.
function elven(c,text,x,y,size,o){o=o||{};const g=run(text,size,{taper:1,slant:.12,bold:1.12,seed:o.seed}),X=x0Of(g,x,o),col=o.col||C.cyan,pale=o.pale||C.cyanL,k=Math.max(1,Math.hypot(c.getTransform().a,c.getTransform().b)),r=rng((o.seed||5)*13),ty=y-size*.52,x0=X-size*(o.reach||1.5),x1=X+g.w+size*(o.reach||1.5);
  const stem=(s,w,cl)=>{if(o.stem===false)return;s.strokeStyle=s.fillStyle=cl;s.lineCap='round';s.lineWidth=w;s.beginPath();s.moveTo(x0,ty+size*.2);s.bezierCurveTo(X-size*.6,ty+size*.42,X-size*.3,ty-size*.05,X+size*.1,ty);s.moveTo(X+g.w-size*.1,ty+size*.02);s.bezierCurveTo(X+g.w+size*.4,ty-size*.04,X+g.w+size*.7,ty+size*.44,x1,ty+size*.16);s.stroke();};
  const leaves=(s,cl)=>{if(o.stem===false)return;s.fillStyle=cl;for(const [px,d] of [[x0,-1],[lerp(x0,X,.45),-1],[lerp(X+g.w,x1,.55),1],[x1,1]])for(const a of [-.7,.5]){const L=size*(.2+.05*r());s.save();s.translate(px,ty+size*.2);s.rotate(d>0?a:Math.PI-a);s.beginPath();s.moveTo(0,0);s.quadraticCurveTo(L*.5,-L*.32,L,0);s.quadraticCurveTo(L*.5,L*.32,0,0);s.fill();s.restore();}};
  const all=(s,cl)=>{s.save();s.translate(X,y);s.fillStyle=cl;s.fill(g.p);s.restore();stem(s,Math.max(1,size*.045),cl);leaves(s,cl);};
  glow(c,x,y-size*.35,size*3.4,col,.18,.34);
  {const b=size*.26,pad=b*3,w=x1-x0+2*pad+size,h=size*1.9+2*pad,ax=x0-pad-size*.5,ay=y-size*1.3-pad,A=document.createElement('canvas');A.width=Math.ceil(w*k);A.height=Math.ceil(h*k);const s=A.getContext('2d');s.setTransform(k,0,0,k,-ax*k,-ay*k);all(s,col);const B=document.createElement('canvas');B.width=A.width;B.height=A.height;const t=B.getContext('2d');t.filter='blur('+(b*k).toFixed(1)+'px)';t.drawImage(A,0,0);
    c.save();c.globalCompositeOperation='lighter';c.drawImage(B,ax,ay,w,h);c.restore();A.width=B.width=0;}
  all(c,mix(col,pale,.25));c.save();c.translate(X,y);c.fillStyle=lin(c,0,-size,0,0,[[0,rgba(pale,.85)],[1,rgba(pale,.1)]]);c.fill(g.p);c.restore();return g;}
// ---------- metal ----------
// letters cut from plate and stood off the wall on pins: the shadow falls clear of them, a dark thickness under each, the face brushed,
// its upper edges bright. o.line: a channel cut down the middle of every stroke (Hallowell's). o.stub: pins showing
function cast(c,text,x,y,size,o){o=o||{};const g=set(text,size,o),X=x0Of(g,x,o),hi=o.hi||C.goldL,md=o.col||C.gold,lo=o.lo||C.goldD,off=o.off==null?.12:o.off,deep=o.deep==null?.07:o.deep;
  c.save();c.translate(X,y);c.lineJoin='round';if(off){c.fillStyle='rgba(0,0,0,.28)';for(const k of [1.25,1,.8]){c.save();c.translate(size*off*k,size*off*1.3*k);c.fill(g.p);c.restore();}}
  for(let i=4;i>0;i--){c.save();c.translate(size*deep*.6*i/4,size*deep*i/4);c.fillStyle=mix(lo,'#000000',.45);c.fill(g.p);c.restore();}
  c.fillStyle=mix(hi,'#ffffff',.5);c.fill(g.p);c.save();c.clip(g.p);c.save();c.translate(size*.035,size*.045);c.fillStyle=lin(c,0,-size,0,0,o.face||[[0,hi],[.3,md],[.62,mix(md,lo,.6)],[1,lo]]);c.fill(g.p);c.restore();
  const r=rng((o.seed||3)*11);for(let i=0;i<g.w*1.2;i++){c.fillStyle=rgba(r()<.5?'#fff3d0':'#2a1804',.1);c.fillRect(r()*g.w-2,-r()*size,1+r()*size*.5,size*.02);}
  c.restore();
  // (the channel only where the letter is big enough to hold a line that reads)
  if(o.line&&size*o.line>=LINE){c.lineCap='butt';c.lineJoin='miter';for(const [w,cl,d] of [[o.line,mix(lo,'#000000',.72),0],[o.line*.3,rgba(hi,.5),o.line*.36]]){c.strokeStyle=cl;c.lineWidth=size*w;c.save();c.translate(0,size*d);c.beginPath();for(const P of g.lines){c.moveTo(P[0][0],P[0][1]);for(const q of P)c.lineTo(q[0],q[1]);}c.stroke();c.restore();}}
  c.restore();return g;}
// cut into metal or stone and filled: dark in the cut, the light caught along its lower lip
function cut(c,text,x,y,size,o){o=o||{};const g=set(text,size,o),X=x0Of(g,x,o);c.save();c.translate(X,y);c.save();c.translate(size*.045,size*.07);c.fillStyle=o.lip||rgba('#fff0c0',.55);c.fill(g.p);c.restore();c.fillStyle=o.ink||'#24160a';c.fill(g.p);c.restore();return g;}
// ---------- a stencil plate and a can of paint ----------
// the plate's bridges left bare across every closed letter, a mist of overspray at its edges, the paint rubbed and rained on
const SHUT={A:1,B:1,D:1,O:1,P:1,Q:1,R:1,0:1,4:.8,6:1,8:1,9:1,C:1,G:1,S:0,E:0};
function stencil(c,text,x,y,size,col,o){o=o||{};o.hand=o.hand||'works';const g=set(text,size,o),X=x0Of(g,x,o),pad=size*.3,seed=o.seed||1;
  sheet(c,X-pad,y-size-pad,g.w+2*pad,size+2*pad,o.a==null?1:o.a,s=>{s.translate(X,y);s.save();s.globalAlpha=.16;s.filter='blur('+(size*.07*Math.max(1,s.getTransform().a)).toFixed(1)+'px)';s.strokeStyle=col;s.lineWidth=size*.14;s.stroke(g.p);s.restore();
    s.fillStyle=col;s.fill(g.p);s.globalCompositeOperation='destination-out';if(o.bridge!==false)for(const a of g.at){const k=SHUT[a.ch];if(k)s.fillRect(a.x+a.w*(a.ch==='4'?.42:.5)-size*.04,-size*1.2,size*.08,size*1.5);}
    s.globalCompositeOperation='source-over';s.translate(-X,-y);worn(s,X,y-size*1.1,g.w,size*1.2,(o.wear==null?.4:o.wear)*12,seed*7+3,size/12);});return g;}
// ---------- letters cut from sheet and laid on a car ----------
// flat colour with a clean edge; o.part [i, k]: the word parted after its letter i by k of a capital's height, for a door's shut line to run through; o.key: a fine line of another colour all round it (o.kw how wide, of a capital's height); o.a how strong
function vinyl(c,text,x,y,size,col,o){o={hand:'livery',...o};const g=set(text,size,o);c.save();c.globalAlpha*=o.a==null?1:o.a;c.translate(x0Of(g,x,o),y);if(o.lean)c.transform(1,0,-o.lean,1,0,0);if(o.key){c.strokeStyle=o.key;c.lineWidth=size*(o.kw||.05)*2;c.lineJoin='miter';c.miterLimit=3;c.stroke(g.p);}c.fillStyle=col;c.fill(g.p);c.restore();return g;}
// ---------- glass tesserae ----------
// The letters laid first, a tile at a time along each stroke, gold and paler gold, a few gone; the ground then filled in behind in
// courses. t the tile.
function mosaic(c,text,x,y,size,o){o=o||{};const g=set(text,size,{hand:'reed',...o}),X=x0Of(g,x,o),t=o.t||size*.13,r=rng((o.seed||3)*19),G=o.gold||['#e2b65a','#f0cd84','#c8963c','#ffe2a3'];c.save();c.translate(X,y);
  c.lineCap='butt';c.lineJoin='round';c.strokeStyle='#060a09';c.lineWidth=t*2.1;c.beginPath();for(const P of g.lines){c.moveTo(P[0][0],P[0][1]);for(const q of P)c.lineTo(q[0],q[1]);}c.stroke();
  for(const P of g.lines){let need=t*.5,d=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);while(d+L>=need){const u=(need-d)/L,px=lerp(a[0],b[0],u),py=lerp(a[1],b[1],u),an=Math.atan2(b[1]-a[1],b[0]-a[0]),th=Math.abs(Math.sin(an))>.5?1.62:1.05;need+=t;
        if(r()<(o.lost==null?.035:o.lost))continue;c.save();c.translate(px,py);c.rotate(an+(r()-.5)*.14);c.fillStyle=G[Math.floor(r()*G.length)];c.fillRect(-t*.44,-t*th/2,t*.86,t*th);c.fillStyle='rgba(255,248,220,.4)';c.fillRect(-t*.44,-t*th/2,t*.86,t*.2);c.restore();}
      d+=L;}}
  c.restore();return g;}
// a panel's ground in small dark tiles, laid in courses, none quite the colour of the next
function tiles(c,x,y,w,h,t,cols,seed){const r=rng(seed||7);c.fillStyle='#050807';c.fillRect(x,y,w,h);const ny=Math.max(1,Math.round(h/t)),th=h/ny;for(let j=0;j<ny;j++){let tx=x+(j%2?-t*.5:0);while(tx<x+w-.05){const tw=t*(.86+r()*.3),a=Math.max(x,tx),b=Math.min(x+w,tx+tw);if(b-a>.3){c.fillStyle=mix(cols[0],cols[1],r());c.fillRect(a+t*.05,y+j*th+t*.05,b-a-t*.1,th-t*.1);}tx+=tw;}}}
// ---------- chalk ----------
function chalk(c,text,x,y,size,o){o=o||{};const g=o.run?run(text,size,o):set(text,size,{hand:'pen',...o}),X=x0Of(g,x,o),r=rng((o.seed||3)*23),col=o.col||'#ece6da';c.save();c.translate(X,y);c.lineCap='round';
  for(let k=0;k<2;k++)for(const P of g.lines){c.strokeStyle=rgba(col,.4+.25*r());c.lineWidth=Math.max(1.1,size*(o.lw||.1)*(.7+.4*r()));c.setLineDash([size*(.5+r()*.7),size*.05]);c.beginPath();const ox=(r()-.5)*size*.04,oy=(r()-.5)*size*.04;c.moveTo(P[0][0]+ox,P[0][1]+oy);for(const q of P)c.lineTo(q[0]+ox,q[1]+oy);c.stroke();}
  c.restore();return g;}
// ---------- marks ----------
// the family's cup: a stemmed bowl under a pointed arch with a drop over it. The Sareths' mark, on what is theirs (the old line)
function cup(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.beginPath();c.moveTo(-.46,-.16);c.quadraticCurveTo(-.4,.2,-.08,.24);c.lineTo(-.06,.42);c.quadraticCurveTo(-.1,.5,-.3,.54);c.lineTo(.3,.54);c.quadraticCurveTo(.1,.5,.06,.42);c.lineTo(.08,.24);c.quadraticCurveTo(.4,.2,.46,-.16);c.closePath();c.fill();c.beginPath();c.moveTo(0,-.6);c.quadraticCurveTo(.17,-.36,0,-.27);c.quadraticCurveTo(-.17,-.36,0,-.6);c.fill();c.restore();}
// (whether a point, in the cup's own units, is on it: for a mosaic laid tile by tile)
function inCup(a,b){if(b<-.2){const k=(b+.66)/.42;return k>0&&k<1&&Math.abs(a)<.17*Math.sin(Math.pow(k,1.5)*Math.PI);}if(b<-.12)return false;if(b<.24)return Math.abs(a)<.47*Math.sqrt(Math.max(0,1-((b+.13)/.4)**2));if(b<.42)return Math.abs(a)<.075;return b<.55&&Math.abs(a)<.3;}
// Hallowell's H: two square posts and a low bar with its channel, as on everything they own
function hMark(c,x,y,s,col,ink){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.fillRect(-.42,-.5,.24,1);c.fillRect(.18,-.5,.24,1);c.fillRect(-.42,.06,.84,.18);c.fillStyle=ink||'rgba(20,12,4,.75)';c.fillRect(-.325,-.5,.05,1);c.fillRect(.275,-.5,.05,1);c.restore();}
// an arrow as a painter makes one: a feathered shaft and a leaf for a head. dir -1 left, 1 right
function arrow(c,x,y,s,dir,col){c.save();c.translate(x,y);c.scale(s*dir,s);c.fillStyle=col;c.beginPath();c.moveTo(.62,0);c.quadraticCurveTo(.3,-.1,.12,-.36);c.quadraticCurveTo(.2,-.1,.1,-.07);c.lineTo(-.34,-.07);c.lineTo(-.6,-.26);c.lineTo(-.48,0);c.lineTo(-.6,.26);c.lineTo(-.34,.07);c.lineTo(.1,.07);c.quadraticCurveTo(.2,.1,.12,.36);c.quadraticCurveTo(.3,.1,.62,0);c.fill();c.restore();}
// ---------- the trades' pictures ----------
// what a shop sells, in gilt, for whoever reads the picture before the name: on a square one unit across, y down
const PIC={
  shears(c,w){c.lineWidth=w;c.beginPath();c.arc(-.25,.31,.17,0,TAU);c.moveTo(.42,.31);c.arc(.25,.31,.17,0,TAU);c.stroke();c.beginPath();c.moveTo(-.16,.2);c.lineTo(.2,-.5);c.lineTo(.24,-.28);c.lineTo(-.04,.24);c.moveTo(.16,.2);c.lineTo(-.2,-.5);c.lineTo(-.24,-.28);c.lineTo(.04,.24);c.fill();},
  book(c){c.beginPath();c.moveTo(0,-.24);c.quadraticCurveTo(-.24,-.42,-.5,-.3);c.lineTo(-.5,.28);c.quadraticCurveTo(-.24,.16,0,.34);c.quadraticCurveTo(.24,.16,.5,.28);c.lineTo(.5,-.3);c.quadraticCurveTo(.24,-.42,0,-.24);c.fill();},
  shell(c){c.beginPath();c.moveTo(0,.42);c.lineTo(-.14,.36);c.quadraticCurveTo(-.56,.02,-.42,-.26);c.quadraticCurveTo(-.2,-.5,0,-.44);c.quadraticCurveTo(.2,-.5,.42,-.26);c.quadraticCurveTo(.56,.02,.14,.36);c.closePath();c.fill();},
  sprig(c,w){c.lineWidth=w;c.beginPath();c.moveTo(.06,.48);c.quadraticCurveTo(-.08,.1,0,-.2);c.stroke();for(let i=0;i<5;i++){const a=i/5*TAU-.3;c.beginPath();c.ellipse(Math.cos(a)*.17,-.26+Math.sin(a)*.17,.14,.1,a,0,TAU);c.fill();}for(const s of [-1,1]){c.beginPath();c.moveTo(0,.24);c.quadraticCurveTo(s*.34,.2,s*.4,-.02);c.quadraticCurveTo(s*.1,.02,0,.24);c.fill();}},
  flask(c){c.beginPath();c.moveTo(-.1,-.46);c.lineTo(.1,-.46);c.lineTo(.1,-.12);c.quadraticCurveTo(.46,.1,.36,.4);c.lineTo(-.36,.4);c.quadraticCurveTo(-.46,.1,-.1,-.12);c.closePath();c.fill();},
  grapes(c){for(const [x,y] of [[-.24,-.12],[0,-.12],[.24,-.12],[-.12,.08],[.12,.08],[0,.28]]){c.beginPath();c.arc(x,y,.135,0,TAU);c.fill();}c.beginPath();c.moveTo(0,-.24);c.quadraticCurveTo(.1,-.52,.4,-.46);c.quadraticCurveTo(.3,-.24,0,-.24);c.fill();},
  gem(c){c.beginPath();c.moveTo(-.26,-.34);c.lineTo(.26,-.34);c.lineTo(.46,-.08);c.lineTo(0,.42);c.lineTo(-.46,-.08);c.closePath();c.fill();},
  dial(c,w){c.lineWidth=w;c.beginPath();c.arc(0,.02,.38,0,TAU);c.moveTo(0,.02);c.lineTo(0,-.24);c.moveTo(0,.02);c.lineTo(.2,.1);c.stroke();},
  loaf(c){c.beginPath();c.moveTo(-.46,.36);c.quadraticCurveTo(-.34,.24,-.32,-.04);c.quadraticCurveTo(-.28,-.42,0,-.42);c.quadraticCurveTo(.28,-.42,.32,-.04);c.quadraticCurveTo(.34,.24,.46,.36);c.closePath();c.fill();},   // (bellbread, baked in the shape of a bell)
  bowl(c,w){c.beginPath();c.moveTo(-.48,-.02);c.lineTo(.48,-.02);c.quadraticCurveTo(.4,.4,0,.42);c.quadraticCurveTo(-.4,.4,-.48,-.02);c.fill();c.lineWidth=w;c.beginPath();for(const x of [-.17,.2]){c.moveTo(x,-.12);c.quadraticCurveTo(x-.1,-.26,x,-.34);c.quadraticCurveTo(x+.08,-.42,x,-.5);}c.stroke();},
  hat(c){c.beginPath();c.moveTo(-.5,.28);c.lineTo(.5,.28);c.lineTo(.5,.18);c.lineTo(.24,.16);c.lineTo(.28,-.4);c.lineTo(-.28,-.4);c.lineTo(-.24,.16);c.lineTo(-.5,.18);c.closePath();c.fill();},
  pipe(c){c.beginPath();c.moveTo(-.44,-.2);c.lineTo(-.12,-.2);c.quadraticCurveTo(-.1,.1,.02,.06);c.quadraticCurveTo(.24,-.1,.5,-.16);c.lineTo(.5,-.06);c.quadraticCurveTo(.28,.04,.08,.24);c.quadraticCurveTo(-.36,.5,-.44,-.2);c.fill();},
  // (Pip, the wren on every Perch Coffee: round, his tail straight up)
  wren(c,w){c.beginPath();c.moveTo(-.5,-.12);c.lineTo(-.33,-.2);c.quadraticCurveTo(-.24,-.38,-.04,-.32);c.quadraticCurveTo(.14,-.26,.24,-.08);c.lineTo(.34,-.5);c.lineTo(.5,-.46);c.lineTo(.42,.02);c.quadraticCurveTo(.34,.34,.02,.34);c.quadraticCurveTo(-.32,.32,-.34,-.04);c.closePath();c.fill();c.lineWidth=w;c.beginPath();c.moveTo(-.04,.32);c.lineTo(-.08,.5);c.moveTo(.1,.32);c.lineTo(.08,.5);c.stroke();c.save();c.fillStyle='rgba(20,10,6,.85)';c.beginPath();c.arc(-.2,-.16,.045,0,TAU);c.fill();c.restore();},
};
function pic(c,k,x,y,s,col){if(!PIC[k])return;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=c.strokeStyle=col;c.lineCap=c.lineJoin='round';PIC[k](c,LINE/s);c.restore();}
// ---------- a shop's board ----------
// Each trade had its own painter: his hand, the colour he shades with, the board he was given (none: the black glass the fascia is)
const TRADE={'TAILOR':{hand:'trade',shade:'#33488a',pic:'shears'},'BOOKS · MAPS':{hand:'wedge',shade:'#8a3020',board:'#16291f',pic:'book'},'OYSTER BAR':{hand:'block',shade:'#a03230',board:'#10232b',pic:'shell'},
  'BARBER':{hand:'wedge',ink:'#dccba2',shade:'#8a2426',board:'#1d1a26'},'PAWN · LOANS':{hand:'block',shade:'#4a3620',wear:.9},'PAWN':{hand:'block',shade:'#4a3620',wear:.8},'FLOWERS':{hand:'lamp',shade:'#2f6a3c',pic:'sprig'},'CHEMIST':{hand:'trade',shade:'#1f6664',pic:'flask'},
  'VINTNER':{hand:'lamp',shade:'#7a2140',pic:'grapes'},'WINES':{hand:'lamp',shade:'#7a2140',pic:'grapes'},'JEWELLER':{hand:'trade',shade:'#34346e',pic:'gem'},'CLOCKS · WATCHES':{hand:'trade',shade:'#1f5a58',pic:'dial'},
  'BELLBREAD':{hand:'wedge',ink:'#dcc89a',shade:'#8a3a1c',board:'#2b190f',wear:.5,pic:'loaf'},'NOODLE HOUSE':{hand:'block',shade:'#b03a1c',board:'#2c0f0d',pic:'bowl'},'NEWS':{hand:'bill',ink:'#d6cdb4',shade:'#10131c',board:'#1b2743',x:1.3},
  'HATTER':{hand:'trade',shade:'#573480',pic:'hat'},'GROCER':{hand:'wedge',ink:'#cfc496',shade:'#0c1410',board:'#1a2e1e',wear:.9},'PERCH COFFEE':{hand:'wedge',ink:'#e0cfa4',shade:'#7a3a1a',board:'#3a1420',pic:'wren'},'TOBACCO':{hand:'block',shade:'#6a4418',board:'#24170c',wear:.4,pic:'pipe'},
  'APOTHECARY':{hand:'trade',shade:'#1f6664'},'NIGHT POST':{hand:'block',ink:'#d6cdb4',shade:'#10131c',board:'#1b2743'}};
function shop(c,name,x,y,w,h,o){o=o||{};const T=TRADE[name]||{hand:'trade'},cx=x+w/2,seed=(name.length*7+name.charCodeAt(0))|0,r=rng(seed);
  if(T.board){c.fillStyle=lin(c,0,y,0,y+h,[[0,mix(T.board,'#000000',.35)],[.35,T.board],[1,mix(T.board,'#000000',.45)]]);c.fillRect(x+2.1,y+2.1,w-4.2,h-4.2);c.fillStyle='rgba(0,0,0,.14)';for(let i=0;i<w/5;i++)c.fillRect(x+3+r()*(w-24),y+3+r()*(h-6),6+r()*16,.5);}
  const S=h*(o.k||.58),side=T.pic?h*1.15:h*.4;let f=fit(name,S,w-8-2*side,{hand:T.hand,seed,x:T.x}),pics=!!T.pic;if(T.pic&&f.size<S*.96){f=fit(name,S,w-10,{hand:T.hand,seed,x:T.x});pics=false;}
  const op={hand:T.hand,seed,x:f.x,shade:T.shade,board:T.board||'#08070b',wear:T.wear||.12,glow:o.glow},yb=y+h/2+f.size*.47,g=T.ink?paint(c,name,cx,yb,f.size,T.ink,op):leaf(c,name,cx,yb,f.size,op);
  if(pics)for(const s of [-1,1]){const px=cx+s*(g.w/2+h*.72);pic(c,T.pic,px+h*.05,y+h/2+h*.05,h*.56,mix(T.shade,'#000000',.3));pic(c,T.pic,px,y+h/2,h*.56,T.ink||C.gold);}
  return g;}
// ---------- the old line's signs ----------
// The family laid its names in glass when it built the line: a tablet of green tiles in a dark frame, the word and its arrow in gold.
function tablet(c,x,y,w,h,text,dir,seed){c.fillStyle='#07090a';c.fillRect(x-1.6,y-1.6,w+3.2,h+3.2);c.strokeStyle=rgba(C.goldD,.8);c.lineWidth=LINE;c.strokeRect(x-1.1,y-1.1,w+2.2,h+2.2);tiles(c,x,y,w,h,h/8,['#0b1e18','#1a3f33'],seed);
  c.fillStyle=C.goldD;for(let i=0;i*2.4<w-2;i++)for(const yy of [y+.7,y+h-2.1]){if((i*7+seed*3)%23===0)continue;c.fillStyle=(i*5+seed)%3?C.goldD:C.gold;c.fillRect(x+1+i*2.4,yy,1.9,1.4);}
  const S=h*.56,f=fit(text,S,w-10-(dir?h*1.5:0),{hand:'reed',seed}),tx=x+w/2-(dir||0)*h*.42;mosaic(c,text,tx,y+h/2+f.size*.5,f.size,{seed,x:f.x,t:h*.092});if(dir)arrow(c,dir<0?x+h*.78:x+w-h*.78,y+h/2,h*.62,dir,C.gold);
  c.fillStyle=lin(c,0,y,0,y+h,[[0,'rgba(255,240,205,.1)'],[.3,'rgba(255,240,205,0)'],[1,'rgba(0,0,0,.3)']]);c.fillRect(x,y,w,h);}
// Hallowell's: a black enamel plate with his own cut letters, bolted on
function plate(c,x,y,w,h,text,dir){c.fillStyle='rgba(0,0,0,.5)';c.fillRect(x+1,y+1.4,w,h);c.fillStyle=lin(c,0,y,0,y+h,[[0,'#1b1a22'],[.3,'#0b0a0f'],[1,'#050507']]);c.fillRect(x,y,w,h);c.strokeStyle=C.gold;c.lineWidth=1.1;c.strokeRect(x+1.2,y+1.2,w-2.4,h-2.4);
  const S=h*.52,f=fit(text,S,w-9-(dir?h*1.1:0),{hand:'hall'}),tx=x+w/2-(dir||0)*h*.36;cast(c,text,tx,y+h/2+f.size*.48,f.size,{hand:'hall',x:f.x,line:.05,off:.06,deep:.05});
  if(dir){const ax=dir<0?x+h*.62:x+w-h*.62,ay=y+h/2,a=h*.24;c.strokeStyle=C.gold;c.lineWidth=h*.09;c.lineJoin='miter';for(const k of [-.55,.45]){c.beginPath();c.moveTo(ax+dir*a*(k-.6),ay-a);c.lineTo(ax+dir*a*(k+.4),ay);c.lineTo(ax+dir*a*(k-.6),ay+a);c.stroke();}}
  for(const bx of [x+2.8,x+w-2.8])for(const by of [y+2.8,y+h-2.8]){c.fillStyle='#5a4a28';c.beginPath();c.arc(bx,by,.9,0,TAU);c.fill();c.fillStyle=C.goldL;c.fillRect(bx-.5,by-.6,.6,.5);}}
// (his plate over the family's tablet: its tiles still show round the edge)
function plateOver(c,x,y,w,h,text,dir,seed){tablet(c,x,y,w,h,'',0,seed);plate(c,x+w*.07,y+h*.09,w*.86,h*.8,text,dir);}
// the family's cup in glass, in a ring of gold and a ring of blue-green; plated: Hallowell's H bolted across it
function roundel(c,cx,cy,R,t,seed,plated){const r=rng(seed);c.fillStyle='#050506';c.beginPath();c.arc(cx,cy,R*1.13,0,TAU);c.fill();
  for(const [rr,col,n] of [[R*1.05,C.gold,64],[R*.92,C.cyan,58]])for(let k=0;k<n;k++){if(r()<.06)continue;const a=k/n*TAU;c.save();c.translate(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);c.rotate(a);c.globalAlpha=col===C.cyan?.72:1;c.fillStyle=mix(col,'#000000',r()*.25);c.fillRect(-t*.42,-t*.62,t*.84,t*1.24);c.restore();}
  const Q=R*.84,s=R*1.12;for(let y=-Q;y<Q;y+=t)for(let x=-Q;x<Q;x+=t){const mx=x+t/2,my=y+t/2;if(mx*mx+my*my>Q*Q)continue;const on=inCup(mx/s,my/s-.02);if(r()<.035){c.fillStyle='#1a1410';}else c.fillStyle=on?mix(C.gold,C.goldL,r()*.7):mix('#0c1210','#1a2622',r());c.fillRect(cx+x,cy+y,t*.88,t*.88);}
  if(plated){const p=R*.62;c.fillStyle='rgba(0,0,0,.5)';c.fillRect(cx-p+1.2,cy-p+1.8,2*p,2*p);c.fillStyle=lin(c,0,cy-p,0,cy+p,[[0,'#1b1a22'],[1,'#050507']]);c.fillRect(cx-p,cy-p,2*p,2*p);c.strokeStyle=C.gold;c.lineWidth=R*.035;c.strokeRect(cx-p*.9,cy-p*.9,p*1.8,p*1.8);hMark(c,cx,cy,p*1.25,C.gold);for(const a of [-1,1])for(const b of [-1,1]){c.fillStyle=C.goldL;c.beginPath();c.arc(cx+a*p*.78,cy+b*p*.78,R*.03,0,TAU);c.fill();}}}
// ---------- for what is drawn every frame ----------
// a word filled in one colour from its kept outline, no more; and a sign worked once onto a sheet of its own and set down from it
function mark(c,text,x,y,size,col,o){const g=set(text,size,{hand:'works',...o});c.save();c.translate(x0Of(g,x,o),y);c.fillStyle=col;c.fill(g.p);c.restore();return g;}
const SPR=new Map();
function sprite(c,key,x,y,w,h,draw){let s=SPR.get(key);if(!s){s=document.createElement('canvas');s.width=Math.ceil(w*4);s.height=Math.ceil(h*4);const g=s.getContext('2d');g.setTransform(4,0,0,4,0,0);draw(g);SPR.set(key,s);}c.drawImage(s,x,y,w,h);}
return{shop,pic,tablet,plate,plateOver,roundel,mark,sprite,set,run,fit,leaf,paint,tube,elven,cast,cut,stencil,vinyl,mosaic,tiles,chalk,cup,inCup,hMark,arrow,sheet,worn,HAND};
})();
// ===== ENV SIGNS END =====
