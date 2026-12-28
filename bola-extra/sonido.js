/* ---------- Sonido ----------
   Todo se genera con Web Audio, sin archivos. 'serie-mute' es la misma preferencia que en los demás juegos. */
const SON=(()=>{
  let ac=null,sal,rui,mudo=false,rod=null;const ult={};
  try{mudo=localStorage.getItem('serie-mute')==='1'}catch(e){}
  function abre(){if(mudo)return;if(ac){if(ac.state!=='running')ac.resume().catch(()=>{});return}
    try{ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=5;sal=ac.createGain();sal.gain.value=.75;sal.connect(c).connect(ac.destination);
      rui=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=rui.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=rui;s.loop=true;b.type='bandpass';b.frequency.value=300;b.Q.value=.7;g.gain.value=0;s.connect(b).connect(g).connect(sal);s.start();rod={b,g};
      if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){ac=null}}
  for(const t of['touchend','pointerup','click','keydown'])addEventListener(t,abre,true);
  const env=(v,t,n,a)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+n);g.connect(sal);return g};
  function tono(f,to,v,n,at=0,type='sine'){const t=ac.currentTime+at,o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+n);o.connect(env(v,t,n,.002));o.start(t);o.stop(t+n+.02)}
  function soplo(type,f,q,v,n,at=0,a=.002){const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=rui;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b).connect(env(v,t,n,a));s.start(t,Math.random()*1.8);s.stop(t+n+.02)}
  /* Bobina: golpe seco del hierro contra el tope */
  const bobina=(f,v)=>{tono(f,f*.45,v,.07,0,'triangle');soplo('bandpass',2600,1.2,v*.5,.025);soplo('lowpass',500,.8,v*.8,.05,.004)};
  const acero=(f,v,n)=>{for(const[k,a]of[[1,1],[2.76,.5],[5.4,.25]])tono(f*k,f*k*.995,v*a,n/k**.4)};
  const campana=(f,v,n,at=0)=>{for(const[k,a]of[[1,1],[2,.4],[3.01,.22],[4.2,.12]])tono(f*k,f*k,v*a,n/k**.5,at)};
  const publico=(at,v=.3)=>{soplo('bandpass',850,.6,v,2.4,at,.25);soplo('bandpass',1700,.8,v*.45,1.9,at+.05,.3)};
  const FX={
    pala(){bobina(210,.75)},palaBaja(){soplo('lowpass',700,.8,.22,.04);tono(130,80,.18,.05)},
    bumper(i=0){bobina(150,.9);campana([523,659,784][i%3],.14,.35,.01)},banda(){bobina(185,.8);soplo('highpass',3000,.7,.12,.03)},
    abate(){soplo('bandpass',1200,1,.7,.05);tono(320,120,.5,.09,0,'square')},diana(){soplo('bandpass',1800,1.2,.5,.04);campana(880,.12,.2)},
    sube(){bobina(120,.8);for(let i=0;i<3;i++)soplo('bandpass',1500,1,.3,.03,.03+i*.025)},
    choque([v]){acero(1500+Math.random()*500,Math.min(v/900,.09),.09);soplo('lowpass',900,.7,Math.min(v/160,.4),.04)},
    bolas(v){acero(3100,Math.min(v/250,.25),.16)},cae(v){tono(170,70,Math.min(v/60,.6),.1);acero(2100,.05,.08)},
    carril(){soplo('highpass',3500,1,.2,.03);campana(1047,.12,.3)},rampa(){soplo('bandpass',700,1,.3,.5,0,.1)},
    hoyo(){tono(150,55,.8,.18);soplo('lowpass',500,.8,.5,.12)},expulsa(){bobina(165,.95);tono(90,200,.3,.08)},
    gira(){soplo('bandpass',3400,2,.24,.02);tono(1900,1500,.05,.02,0,'square')},
    embolo(f=.6){tono(110,60,.8*(.5+f/2),.12);soplo('bandpass',900,.8,.6*f+.2,.09);acero(1300,.06,.25)},
    premio(){[784,1047,1319].forEach((f,i)=>campana(f,.17,.4,i*.07))},
    logro(){[523,659,784,1047,1319,1568].forEach((f,i)=>campana(f,.17,.5,i*.08));publico(.2,.22)},
    grada(){[659,784,1047].forEach((f,i)=>campana(f,.18,.6,i*.09));publico(0,.42)},
    multi(){for(let i=0;i<16;i++)tono(330*2**((i%8)/8),330*2**((i%8+1)/8),.13,.1,i*.09,'sawtooth');publico(.3,.45);[1047,1319,1568,2093].forEach((f,i)=>campana(f,.18,.9,1.45+i*.05))},
    empuja(){tono(75,45,.9,.16);soplo('lowpass',300,.8,.7,.12)},falta(){tono(220,55,.4,1.1,0,'sawtooth')},
    perdida(){[392,330,262,196].forEach((f,i)=>tono(f,f*.97,.24,.26,i*.15,'triangle'))},prima(){for(let i=0;i<12;i++)campana(523+i*60,.1,.16,i*.085)},
    fin(){[523,392,440,349,392,523].forEach((f,i)=>campana(f,.18,.6,i*.17));publico(.6,.25)},
    punetazo(){tono(130,42,1,.16);soplo('lowpass',1100,.8,.9,.06);soplo('bandpass',2400,.8,.3,.05)}
  };
  const son=(n,x)=>{if(mudo||!ac||ac.state!=='running')return;const t=ac.currentTime;if(t-(ult[n]??-1)<(n==='choque'?.05:.025))return;ult[n]=t;try{FX[n](x)}catch(e){}};
  /* Rodar: el murmullo de la bola sobre la madera o el metal */
  const rueda=(v,rampa)=>{if(!rod||!ac)return;const t=ac.currentTime;rod.g.gain.setTargetAtTime(mudo?0:Math.min(v/420,.2)*(rampa?1.3:1),t,.04);rod.b.frequency.setTargetAtTime((rampa?700:160)+v*(rampa?9:5),t,.05)};
  return{son,rueda,get mudo(){return mudo},cambia(){mudo=!mudo;try{localStorage.setItem('serie-mute',mudo?'1':'0')}catch(e){}abre();return mudo}}
})();
