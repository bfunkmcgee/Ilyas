// ===== PEACEMAKER UI =====
// The sounds of her entrance (sk_peace.js), made here for now: the lock and the short rays of the great door, its two leaves giving and swinging in, the band stopping where it is, silk as a
// room goes down, and the room laughing under its breath
{const hb=S.hooks.ball;S.hooks.ball=(k,v)=>{if(!['lock','rays','give','swing','hush','silk','laugh','glove'].includes(k))return hb(k,v);if(!S.soundOn||!AC||AC.state!=='running'||S.warming)return;
  try{const a=AC,t0=a.currentTime+.01,
    tone=(type,F,d,vol,at=0,up=.02)=>{const o=a.createOscillator(),g=a.createGain(),t=t0+at;o.type=type;F.forEach((f,i)=>i?o.frequency.exponentialRampToValueAtTime(f,t+d*i/(F.length-1)):o.frequency.setValueAtTime(f,t));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+up);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.03);},
    air=(d,type,f0,f1,q,vol,at=0,up=.3)=>{const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain(),t=t0+at;s.buffer=noiseBuf;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+d*up);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(g);g.connect(master);s.start(t);s.stop(t+d+.03);};
    if(k==='lock'){air(.62,'bandpass',420,300,4,.20);[0,.13,.26,.40,.54].forEach(u=>tone('square',[210,120],.05,.10,u,.004));tone('triangle',[96,58],.34,.55,.66,.006);tone('square',[330,150],.07,.16,.66,.004);}
    else if(k==='rays'){for(let i=0;i<9;i++)tone('triangle',[1250+i*70,900+i*50],.11,.05,i*.055,.004);air(.55,'bandpass',2600,1500,3,.10);}
    else if(k==='give'){tone('sine',[62,38],.9,.85,0,.01);air(.7,'lowpass',240,110,.8,.42,0,.05);}
    else if(k==='swing'){air(3.2,'lowpass',150,240,.9,.34,0,.4);tone('sawtooth',[52,61,56],2.6,.05,.1,.8);}
    // (a hand flat on a cymbal, a string let go, and nothing)
    else if(k==='hush'){air(.16,'highpass',5200,3600,.8,.5,0,.05);tone('sawtooth',[196,150],.22,.10,0,.004);tone('triangle',[74,52],.3,.4,0,.004);tone('sine',[1480,1475],1.6,.018,.04,.01);}
    else if(k==='silk'){const g=.10*(v||1);air(1.15,'bandpass',2300,1250,.7,g,0,.35);air(.9,'highpass',4200,3000,.6,g*.5,.12,.4);}
    else if(k==='glove'){air(.10,'bandpass',1500,500,.9,.55,0,.03);air(.05,'highpass',3200,2400,.7,.30,.004,.05);tone('triangle',[150,64],.09,.30,0,.003);air(.5,'bandpass',900,600,1.2,.05,.25,.4);}
    // (a hundred and thirty people, not loud: breath, in short pulses that do not keep together)
    else if(k==='laugh'){let r=7;const n=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<26;i++){const at=.1+n()*1.5,f=n()<.5?150+n()*70:240+n()*110,c=3+Math.floor(n()*4),s=.13+n()*.05;for(let j=0;j<c;j++){tone('sawtooth',[f*(1-.03*j),f*(.86-.03*j)],.09,.011*(1-j/c*.6),at+j*s,.02);air(.10,'bandpass',f*4.4,f*3.6,3,.020*(1-j/c*.6),at+j*s,.25);}}}}catch(e){}};}
// ===== PEACEMAKER UI END =====
