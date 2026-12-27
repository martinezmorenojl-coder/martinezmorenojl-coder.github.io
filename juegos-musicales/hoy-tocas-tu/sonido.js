/* Sonidos de la serie: todo se sintetiza aquí, no hay grabaciones. Cada función recibe el instante t del reloj de audio. */
const Son=(()=>{
  let ac=null,out=null,ruido=null,mudo=false;
  const cuerdas={};
  const S={
    get ac(){return ac},get mudo(){return mudo},
    /* Se llama desde un toque: el navegador no deja sonar nada antes */
    abre(){try{
      if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.connect(ac.destination);
        out=ac.createGain();out.gain.value=mudo?0:.8;out.connect(c);
        ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
      if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){ac=null}},
    calla(m){mudo=m;if(ac)out.gain.setTargetAtTime(m?0:.8,ac.currentTime,.01)},
    vivo:()=>!!ac&&ac.state==='running',
    t:()=>ac?ac.currentTime:0,
    lat:()=>ac?Math.min(.25,ac.outputLatency||ac.baseLatency||0):0,
    hz:n=>440*2**((n-69)/12),
    env(v,t,at,len){const a=ac.createGain();a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+at);a.gain.exponentialRampToValueAtTime(.0001,t+at+len);a.connect(out);return a},
    tono(f,t,v=.2,len=.2,tipo='sine',f2=f,at=.004){if(!S.vivo())return;t=t||ac.currentTime;const o=ac.createOscillator();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2!==f)o.frequency.exponentialRampToValueAtTime(f2,t+len);o.connect(S.env(v,t,at,len));o.start(t);o.stop(t+at+len+.02)},
    aire(f,t,v=.2,len=.1,q=1,tipo='bandpass',at=.002){if(!S.vivo())return;t=t||ac.currentTime;const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=ruido;s.loop=true;b.type=tipo;b.frequency.value=f;b.Q.value=q;s.connect(b).connect(S.env(v,t,at,len));s.start(t,Math.random()*.8);s.stop(t+at+len+.02)},
    /* Batería y percusión */
    bombo(t,v=1){S.tono(150,t,.7*v,.24,'sine',45);S.aire(2500,t,.08*v,.02)},
    caja(t,v=1){S.tono(210,t,.25*v,.1,'triangle',150);S.aire(2600,t,.42*v,.15,.6)},
    plato(t,v=1,l=.05){S.aire(8500,t,.2*v,l,.8,'highpass')},
    crash(t,v=1){S.aire(6000,t,.26*v,1.1,.5,'highpass')},
    tom(t,v=1,f=150){S.tono(f,t,.55*v,.26,'sine',f*.55);S.aire(900,t,.08*v,.04)},
    palma(t,v=1){for(const d of[0,.011,.022])S.aire(1500+d*9e3,(t||S.t())+d,.4*v,.05,1.4)},
    tacon(t,v=1){S.tono(420,t,.22*v,.04,'square',180);S.aire(3200,t,.3*v,.035,1.2)},
    clave(t,v=1,f=2100){S.tono(f,t,.22*v,.05,'sine')},
    splash(t,v=1){S.aire(1300,t,.4*v,.28,.7);S.aire(3800,(t||S.t())+.03,.18*v,.22,.8)},
    /* Instrumentos con nota MIDI */
    bajo(n,t,v=1,l=.25){S.tono(S.hz(n),t,.34*v,l,'triangle');S.tono(S.hz(n),t,.05*v,l*.6,'sawtooth')},
    piano(n,t,v=1,l=.9){const f=S.hz(n);S.tono(f,t,.26*v,l,'triangle');S.tono(f*2,t,.08*v,l*.55);S.tono(f*3,t,.035*v,l*.3);S.aire(3000,t,.025*v,.02)},
    metal(n,t,v=1,l=.22){const f=S.hz(n);S.tono(f,t,.075*v,l,'sawtooth',f,.02);S.tono(f*1.004,t,.06*v,l,'square',f,.02)},
    campana(n,t,v=1,l=.8){const f=S.hz(n);S.tono(f,t,.18*v,l);S.tono(f*2.76,t,.05*v,l*.4)},
    /* Cuerda pulsada (Karplus-Strong). cents la desafina */
    cuerda(n,t,v=1,cents=0,brillo=.5){if(!S.vivo())return;t=t||ac.currentTime;const k=n+'/'+brillo,f=S.hz(n),sr=ac.sampleRate;
      if(!cuerdas[k]){const N=Math.round(sr/f-.5),L=sr*2|0,b=ac.createBuffer(1,L,sr),d=b.getChannelData(0);let p=0;for(let i=0;i<N;i++){p=mixS(Math.random()*2-1,p,1-brillo);d[i]=p}
        for(let i=N;i<L;i++)d[i]=.498*(d[i-N]+(d[i-N-1]||0));cuerdas[k]={b,f:sr/(N+.5)}}
      const c=cuerdas[k],s=ac.createBufferSource(),a=ac.createGain();s.buffer=c.b;s.playbackRate.value=f/c.f*2**(cents/1200);a.gain.setValueAtTime(.55*v,t);a.gain.setTargetAtTime(0,t+1.3,.2);s.connect(a).connect(out);s.start(t)},
    /* Voz continua: devuelve mandos para subir, bajar y callar */
    voz(){if(!S.vivo())return{pon(){},fin(){}};const o=ac.createOscillator(),v=ac.createOscillator(),vg=ac.createGain(),a=ac.createGain();o.type='sawtooth';v.frequency.value=5.6;vg.gain.value=5;v.connect(vg).connect(o.frequency);a.gain.value=0;
      for(const[f,q,k]of[[750,6,1],[1180,8,.6],[2900,9,.35]]){const b=ac.createBiquadFilter(),h=ac.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;h.gain.value=k;o.connect(b).connect(h).connect(a)}
      a.connect(out);o.start();v.start();
      return{pon(n,vol){const t=ac.currentTime;o.frequency.setTargetAtTime(S.hz(n),t,.02);vg.gain.setTargetAtTime(S.hz(n)*.012,t,.05);a.gain.setTargetAtTime(vol,t,.03)},fin(){const t=ac.currentTime;a.gain.setTargetAtTime(0,t,.05);o.stop(t+.4);v.stop(t+.4)}}},
    bien(){[76,83].forEach((n,i)=>S.campana(n,S.t()+i*.08,.7,.3))},
    mal(){S.tono(170,0,.2,.22,'sawtooth',90)},
    fanfarria(){[60,64,67,72].forEach((n,i)=>S.metal(n,S.t()+i*.11,1.3,i===3?.6:.12));S.crash(S.t()+.33,.6)},
    aplauso(v=1){for(let i=0;i<26;i++)S.aire(900+Math.random()*1800,S.t()+Math.random()*1.3,.06*v,.05,1.2)}
  };
  const mixS=(a,b,t)=>a+(b-a)*t;
  /* El móvil para el sonido al bloquear la pantalla: el siguiente toque lo reanuda */
  for(const e of['touchend','pointerup','click','keydown'])addEventListener(e,()=>{if(ac&&ac.state!=='running')ac.resume().catch(()=>{})},true);
  return S})();
