/* ---------- Lienzo, dibujos de píxeles, letra y sonido ---------- */
const AN=224,AL=256;
const COL={k:'#1a1020',w:'#fff6e4',r:'#e8402c',R:'#a3211f',b:'#2f5bd0',B:'#1d3478',y:'#ffd23e',Y:'#d8911c',s:'#f2b98a',S:'#c98457',h:'#5a2f1c',o:'#f08a24',O:'#b4541a',g:'#3fae5a',G:'#1f6b45',c:'#7fd6ee',m:'#8a8296',M:'#4b4458',l:'#c8e636',L:'#86a51d',p:'#ff9db0',t:'#8a5230',T:'#5c331e'};
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* Dibujo a partir de filas de letras; cada letra es un color de COL y el punto es transparente */
function dib(filas,cambia={}){const w=Math.max(...filas.map(f=>f.length)),c=lienzo(w,filas.length),g=c.getContext('2d');
  filas.forEach((f,y)=>[...f].forEach((q,x)=>{if(q==='.')return;g.fillStyle=COL[cambia[q]||q];g.fillRect(x,y,1,1)}));return espejo(c)}
function espejo(c){const e=lienzo(c.width,c.height),g=e.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);c.inv=e;return c}
/* x es el centro e y la base */
const pon=(g,c,x,y,inv)=>g.drawImage(inv?c.inv:c,Math.round(x-c.width/2),Math.round(y-c.height));
const rec=(g,c,x,y,w,h)=>{g.fillStyle=COL[c]||c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const hojas={};
function texto(g,s,x,y,color='w',donde=0){s=String(s).toUpperCase();const col=COL[color]||color,h=hojas[col]??={};x=Math.round(x-(donde===1?s.length*4:donde===2?s.length*8:0));
  for(const q of s){if(LETRA[q]){if(!h[q]){const c=h[q]=lienzo(8,12),d=c.getContext('2d');d.fillStyle=col;for(let f=0;f<12;f++){const v=parseInt(LETRA[q].substr(f*2,2),16);for(let i=0;i<8;i++)if(v>>(7-i)&1)d.fillRect(i,f,1,1)}}g.drawImage(h[q],x,Math.round(y))}x+=8}}
const rotulo=(g,s,x,y,color='w',donde=1)=>{for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1]])texto(g,s,x+a,y+b,'k',donde);texto(g,s,x,y,color,donde)};

/* Azar con semilla: vive en la partida, así una partida se puede repetir en las pruebas */
const azar=S=>{S.sem=(S.sem*1103515245+12345)&0x7fffffff;return S.sem/0x7fffffff};

const SON=(()=>{
  let ac=null,sal,mus,rui,mudo=false,tema=null,paso=0,prox=0,reloj=0;
  try{mudo=localStorage.getItem('serie-mute')==='1'}catch(e){}
  function abre(){if(mudo)return;
    if(ac){if(ac.state!=='running')ac.resume().catch(()=>{});return}
    try{ac=new(window.AudioContext||window.webkitAudioContext)();sal=ac.createGain();sal.gain.value=.5;
      const c=ac.createDynamicsCompressor();sal.connect(c).connect(ac.destination);mus=ac.createGain();mus.gain.value=.42;mus.connect(sal);
      rui=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=rui.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){ac=null}}
  for(const t of['touchend','pointerup','click','keydown'])addEventListener(t,abre,true);
  function nota(f,to,v,len,t,type,sit){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(to,t+len);
    g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+len*.6);g.gain.linearRampToValueAtTime(0.0001,t+len);o.connect(g).connect(sit||sal);o.start(t);o.stop(t+len+.01)}
  function golpe(f,v,len,t,sit){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=rui;b.type='bandpass';b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(sit||sal);s.start(t);s.stop(t+len)}
  const HZ=n=>{const m=/^([a-g])(#?)(\d)$/.exec(n);return 440*2**(({c:-9,d:-7,e:-5,f:-4,g:-2,a:0,b:2}[m[1]]+(m[2]?1:0))/12+(+m[3]-4))};
  const sec=(a,d,ty='square',v=.16)=>a.split(' ').forEach((n,i)=>n!=='.'&&nota(HZ(n),HZ(n),v,d*1.1,ac.currentTime+i*d,ty));
  const FX={
    salto:()=>nota(260,620,.13,.14,ac.currentTime,'square'),
    punto:()=>sec('b5 e6',.06),
    moneda:()=>sec('a5 d6',.05),
    pisa:()=>{nota(420,110,.2,.12,ac.currentTime,'square');golpe(900,.3,.08,ac.currentTime)},
    chut:()=>{nota(180,60,.4,.12,ac.currentTime,'triangle');golpe(1800,.5,.07,ac.currentTime)},
    caja:()=>nota(200,140,.2,.08,ac.currentTime,'square'),
    rompe:()=>golpe(500,.8,.2,ac.currentTime),
    bebida:()=>sec('c5 e5 g5 c6 e6 g6',.05),
    vida:()=>sec('e5 g5 e6 c6 d6 g6',.08),
    lanza:()=>nota(150,90,.25,.18,ac.currentTime,'sawtooth'),
    muere:()=>{nota(600,90,.22,.6,ac.currentTime,'square');sec('. . . . . . c4 a3 f3',.1)},
    gana:()=>sec('g4 c5 e5 g5 . e5 g5 . c6 c6',.09),
    mate:()=>{golpe(300,1,.3,ac.currentTime);sec('c5 e5 g5 c6 . a5 c6 e6 . g6',.09)},
    fin:()=>sec('e5 d5 c5 b4 . a4 . e4 . . a3',.13),
    pito:()=>{const t=ac.currentTime;for(let i=0;i<8;i++)nota(i%2?2300:2150,i%2?2300:2150,.07,.035,t+i*.03,'square')},
    ladrillo:()=>{nota(520,760,.13,.07,ac.currentTime,'square')},raqueta:()=>{nota(300,190,.25,.07,ac.currentTime,'triangle');golpe(1400,.3,.04,ac.currentTime)},bota:()=>nota(240,200,.08,.04,ac.currentTime,'square'),
    hop:()=>nota(330,520,.11,.07,ac.currentTime,'square'),come:()=>nota(400,300,.09,.05,ac.currentTime,'square'),come2:()=>nota(300,400,.09,.05,ac.currentTime,'square'),
    menu:()=>sec('e5 a5',.05)
  };
  /* Melodías propias: solista, bajo y caja en corcheas o semicorcheas */
  const TEMA={
    copa:{d:.2,
      s:'a4 . c5 e5 . d5 c5 . b4 . d5 g5 . e5 d5 . c5 . e5 a5 . g5 e5 . f5 e5 d5 b4 g4 . . . a4 . c5 e5 . d5 c5 . b4 . d5 g5 . a5 g5 . f5 . e5 d5 . c5 b4 . a4 . e5 . a5 . . .',
      b:'a2 a3 a2 a3 a2 a3 a2 a3 g2 g3 g2 g3 g2 g3 g2 g3 f2 f3 f2 f3 f2 f3 f2 f3 g2 g3 g2 g3 e2 e3 g2 e3 a2 a3 a2 a3 a2 a3 a2 a3 g2 g3 g2 g3 g2 g3 g2 g3 d2 d3 d2 d3 e2 e3 e2 e3 a2 a3 e2 e3 a2 . a2 .',c:'x.o.x.oo'},
    mate:{d:.125,
      s:'d5 . . f5 . . g5 . a5 . g5 f5 . . d5 . c5 . . d5 . . f5 . . . d5 . c5 . a4 . d5 . . f5 . . g5 . a5 . c6 a5 . . g5 . f5 . g5 f5 . d5 . c5 d5 . . . . . . . a#4 . . d5 . . f5 . g5 . f5 d5 . . c5 . c5 . . e5 . . g5 . a5 . g5 e5 . . c5 . d5 . f5 . a5 . d6 . c6 . a5 . g5 . f5 . g5 . . f5 . d5 . . a4 c5 d5 . . . . .',
      b:'d2 . . d2 . . d3 . . . d2 . c3 . a2 . d2 . . d2 . . d3 . . . c3 . a2 . c3 . d2 . . d2 . . d3 . . . d2 . c3 . a2 . d2 . . d2 . . d3 . a2 . c3 . d3 . . . a#2 . . a#2 . . a#3 . . . a#2 . a#3 . . . c2 . . c2 . . c3 . . . c2 . c3 . . . d2 . . d2 . . d3 . . . d2 . c3 . a2 . d2 . . d2 . . d3 . a2 . c3 . d3 . . .',c:'x...o..xx...o.o.'},
    muro:{d:.17,
      s:'c5 . e5 g5 . e5 c5 . d5 . f5 a5 . f5 d5 . e5 . g5 b5 . g5 e5 . f5 e5 d5 . g4 . . . c5 . e5 g5 . c6 b5 . a5 . f5 a5 . g5 f5 . e5 g5 e5 c5 d5 . b4 . c5 . . . . . . .',
      b:'c3 . g2 . c3 . g2 . d3 . a2 . d3 . a2 . e3 . b2 . e3 . b2 . d3 . . . g2 . b2 . c3 . g2 . c3 . g2 . f2 . c3 . f2 . a2 . g2 . . . g2 . b2 . c3 . g2 . c3 . . .',c:'x.o.x.oo'},
    agua:{d:.15,
      s:'g5 . e5 . c5 . e5 . g5 g5 . a5 g5 . . . f5 . d5 . b4 . d5 . f5 f5 . g5 f5 . . . e5 . g5 . c6 . b5 . a5 . f5 . a5 . . . g5 a5 g5 f5 e5 . d5 . c5 . . c5 c5 . . .',
      b:'c3 . g3 . c3 . g3 . c3 . g3 . e3 . g3 . g2 . d3 . g2 . d3 . g2 . d3 . b2 . d3 . c3 . g3 . e3 . g3 . f2 . c3 . f2 . a2 . g2 . d3 . g2 . b2 . c3 . g2 . c3 . . .',c:'x.oox.o.'},
    yarda:{d:.14,
      s:'e4 . e4 g4 . a4 . b4 . . a4 g4 . e4 . . e4 . e4 g4 . a4 . d5 . . b4 a4 . g4 . . c5 . c5 b4 . a4 . g4 . . a4 b4 . a4 . . e5 . d5 b4 . a4 g4 . f#4 . a4 . b4 . . .',
      b:'e2 . e2 . e3 . e2 . e2 . e2 . d3 . b2 . e2 . e2 . e3 . e2 . g2 . g2 . a2 . b2 . c3 . c3 . c2 . c3 . a2 . a2 . a3 . a2 . e2 . e3 . e2 . e3 . b2 . b2 . b3 . b2 .',c:'x..xo...x.x.o.oo'}
  };
  for(const k in TEMA){const t=TEMA[k];t.s=t.s.split(' ');t.b=t.b.split(' ')}
  function toca(){if(!ac||mudo||!tema||ac.state!=='running')return;const T=TEMA[tema];if(prox<ac.currentTime)prox=ac.currentTime+.05;
    while(prox<ac.currentTime+.25){const s=T.s[paso%T.s.length],b=T.b[paso%T.b.length],c=T.c[paso%T.c.length];
      if(s!=='.')nota(HZ(s),HZ(s),.13,T.d*1.3,prox,'square',mus);if(b!=='.')nota(HZ(b),HZ(b),.34,T.d*.9,prox,'triangle',mus);
      if(c==='x')nota(130,45,.5,.09,prox,'sine',mus);else if(c==='o')golpe(2500,.35,.07,prox,mus);
      paso++;prox+=T.d}}
  return{fx:n=>{if(ac&&!mudo&&ac.state==='running'&&FX[n])FX[n]()},
    musica:n=>{if(n!==tema){tema=n;paso=0;prox=0}clearInterval(reloj);if(n)reloj=setInterval(toca,90)},
    get mudo(){return mudo},cambia(){mudo=!mudo;try{localStorage.setItem('serie-mute',mudo?'1':'0')}catch(e){}if(mudo&&ac)ac.suspend().catch(()=>{});else abre();return mudo},
    para(){if(ac)ac.suspend().catch(()=>{})},sigue:abre};
})();
