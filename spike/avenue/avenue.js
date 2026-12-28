// ===== THE AVENUE'S STREET, RENDERED (since V139; how it is made: README.md here) =====
// The street of the prologue's second scene as pictures rendered from a 3D model of it. They stand in the page as text (AVENUE_PICS,
// put ahead of this by build.py, avenue_part) and are read while the title is up; from then on envx/env_chase.js (AV) makes its bands
// from them and not from its painters. The painters stay: they are the street until the pictures are read, or if one cannot be, and
// the model takes its signs and shop windows from them (render/lift.js).
// ?street=painted keeps to the painters, for a tool; AVENUE.set(false) goes back to them on a page that is open.
(function(){
'use strict';
const P=globalThis.AVENUE_PICS;if(!P)return;
let on=true;try{on=new URLSearchParams(location.search).get('street')!=='painted';}catch(e){/* no address to read: the rendered street */}
// top: the sky over the highest picture (its own top row). wet: how much of a rider hangs in the road (sk_lightui.js). finish: the glow
// and the darkened edges of the frame, less than the painted places' as the pictures have their own
const A=globalThis.AVENUE={on,ready:false,err:null,img:{},bulbs:P.bulbs,top:'#091318',wet:.66,finish:{glow:.10,edges:.24,edgeCol:'#030504'},set:v=>{A.on=!!v;}};
A.loading=Promise.all(Object.keys(P.img).map(n=>new Promise((ok,no)=>{const im=new Image();
  im.onload=()=>{A.img[n]=im;(im.decode?im.decode():Promise.resolve()).then(ok,ok);};im.onerror=()=>no(new Error('the picture '+n+' cannot be read'));if(typeof EnvLook!=='undefined'&&EnvLook.picture)EnvLook.picture(im,P.img[n]);else im.src=P.img[n];P.img[n]=null;})))
  .then(()=>{A.ready=true;},e=>{A.err=String(e&&e.message||e);});
})();
// ===== THE AVENUE'S STREET END =====
