// the shapes of the vines and the letters, white on black, at 6 pixels a unit, from the game's own hand
const {chromium}=require('../../../node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage();await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+require('path').resolve(__dirname,'../../../uiwork/qa_test.html'));await p.waitForTimeout(500);
const shot=async(name,w,h,js)=>{const u=await p.evaluate(([w,h,js])=>{const K=6,cn=document.createElement('canvas');cn.width=w*K;cn.height=h*K;const c=cn.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,cn.width,cn.height);c.scale(K,K);new Function('c','E','SG','w','h',js)(c,EnvLook,EnvSigns,w,h);return cn.toDataURL();},[w,h,js]);fs.writeFileSync(__dirname+'/m_'+name+'.png',Buffer.from(u.split(',')[1],'base64'));};
const V="E.vine(c,[{x:-4,y:h/2},{x:w+4,y:h/2}],{step:.7,w:%W,amp:%A,wave:%V,leaf:%L,every:%E,seed:%S,curl:%C,col:'#ffffff',shadow:false});";
const v=(W,A,Vv,L,E,S,C)=>V.replace('%W',W).replace('%A',A).replace('%V',Vv).replace('%L',L).replace('%E',E).replace('%S',S).replace('%C',C);
await shot('cornice',1290,14,v(1.15,2.6,24,4.6,1.5,3,0));
await shot('rail',1290,9,v(.95,1.5,17,3.3,1.5,5,0));
await shot('bar',300,9,v(.95,1.4,16,3,1.5,12,0));
await shot('name',150,34,"const g=SG.run('Lantern Bistro',16.8,{taper:1,bold:1.12});c.fillStyle='#fff';c.translate((w-g.w)/2,21.4);c.fill(g.p);");

await shot('kitchen',44,12,"const g=SG.set('KITCHEN',6.4,{hand:'trade',x:.9});c.fillStyle='#fff';c.translate((w-g.w)/2,9.2);c.fill(g.p);");
await b.close();})();
