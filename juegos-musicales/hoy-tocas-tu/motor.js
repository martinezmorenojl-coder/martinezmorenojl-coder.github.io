/* Motor común: pantallas, marcador, guardado, pausa y bucle. Cada juego llama a Serie({...}) con:
   como: [es,en] explicación · rangos: [[mínimo,es,en],…] · alto: altura que reservan los botones
   empieza(azar,demo) · paso(dt) · pinta(g) · baja/mueve/sube(x,y,id) · tecla(k,pulsada) · botones: [{t,main,k,baja,sube}] */
function Serie(G){
  const R=RETOS.find(r=>r.id===document.documentElement.dataset.id),$=i=>document.getElementById(i);
  document.documentElement.lang=EN?'en':'es';document.title=nombre(R);
  const ico=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
  document.body.insertAdjacentHTML('beforeend',
  `<div id="hud"><button id="todos">${ico('<path d="M15 5l-7 7 7 7"/>')}${tr('Todos los retos','All challenges')}</button><div class="dato" id="d1" hidden><b></b><span></span></div><div class="dato" id="d2" hidden><b></b><span></span></div><span class="x"></span>
   <button id="snd" aria-label="${tr('Sonido','Sound')}">${ico('<path d="M4 9.500v5h4l5 4v-13l-5 4z"/><path id="ondas" d="M16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>')}</button><button id="stop" hidden aria-label="${tr('Pausa','Pause')}">${ico('<path d="M8 5v14M16 5v14"/>')}</button></div>
   <main id="home" class="view"><h1>${nombre(R)}</h1><div class="card"><h2></h2><p>${G.como[EN?1:0]}</p><button class="main" id="diario"></button><button id="libre">${tr('Ensayar sin que cuente','Rehearse, off the record')}</button><div id="week" aria-label="${tr('Tus últimos siete días','Your last seven days')}"></div><div class="facts"><span id="racha"></span><span id="mejor"></span></div></div></main>
   <div id="btns" hidden></div>
   <section id="over" class="view" hidden><div class="card"><p id="modo"></p><div id="num"></div><h2 id="rango"></h2><p id="extra"></p><div id="marks" aria-hidden="true"></div><div id="bar"><i></i></div><p id="falta"></p><button id="otra">${tr('Ensayar otra vez','Rehearse again')}</button><div class="row"><button id="copia"></button><button id="ini">${tr('Inicio del reto','Challenge home')}</button></div><textarea id="txt" readonly hidden aria-label="${tr('Texto para compartir','Text to share')}"></textarea><div id="sig"><button class="main" id="sigue" hidden></button><button id="todos2">${tr('Todos los retos','All challenges')}</button></div></div></section>
   <section id="pause" class="view" hidden><div class="card"><h2>${tr('Pausa','Paused')}</h2><button class="main" id="go">${tr('Seguir','Keep going')}</button><button id="deja">${tr('Dejar el reto','Quit')}</button></div></section><div id="live" aria-live="polite"></div>`);
  const cv=$('c'),g=cv.getContext('2d');
  const J={g,W:0,H:0,D:1,B:{x:0,y:0,w:0,h:0},modo:'home',t:0,reloj:0,v:0,azar:Math.random,diario:false,calma:matchMedia('(prefers-reduced-motion:reduce)').matches};
  let db=leer(R.id),capas={},cola=[],bits=[],msg='',msgT=0,msgL=1,msgC='#fff',hoy='',antes=0,foto=false,fin=null;
  const guarda=()=>{try{localStorage.setItem('tocas-'+R.id,JSON.stringify(db))}catch(e){}};
  const racha=()=>{let i=iso(ago(0))in db.days?0:1,n=0;while(iso(ago(i))in db.days){n++;i++}return n};
  const semilla=d=>numDia(d)*7919+RETOS.indexOf(R)*104729;
  /* ---- Utilidades para los juegos ---- */
  J.capa=(k,f)=>{if(!capas[k]){const c=document.createElement('canvas');c.width=J.W*J.D;c.height=J.H*J.D;const x=c.getContext('2d');x.scale(J.D,J.D);f(x);capas[k]=c}return capas[k]};
  J.pon=(k,f,dx=0,dy=0)=>g.drawImage(J.capa(k,f),dx,dy,J.W,J.H);
  J.olvida=()=>{capas={}};
  J.di=(m,c='#fff',t=.9)=>{msg=m;msgC=c;msgT=msgL=t;$('live').textContent=m};
  J.chispas=(x,y,cs,n=14,v=170)=>{if(!J.calma)for(let i=0;i<n;i++){const a=Math.random()*TAU,q=v*(.4+Math.random());bits.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-v*.6,l:.7,c:cs[i%cs.length],s:4+Math.random()*4,r:Math.random()*3})}};
  J.dato=(n,b,s)=>{const e=$('d'+n);e.hidden=b==null;if(b!=null){e.firstChild.textContent=b;e.lastChild.textContent=s||''}};
  /* Programa un sonido en el instante t del reloj del juego */
  J.suena=(t,f)=>{cola.push([t,f])};
  J.termina=(p,marcas=[],extra='')=>{if(J.modo!=='play')return;p=Math.max(0,Math.round(p));J.modo='over';
    const k=hoy,primero=J.diario&&!(k in db.days),rec=p>db.best;if(primero)db.days[k]=p;db.best=Math.max(db.best,p);guarda();
    const L=G.rangos,i=Math.max(0,L.filter(r=>r[0]<=p).length-1),nx=L[i+1];fin={p,marcas,rango:L[i][EN?2:1]};
    $('modo').textContent=(J.diario?tr('Reto de hoy','Today’s challenge')+' · '+dia(k):tr('Ensayo','Rehearsal'));
    $('num').textContent=R.fin(p);$('num').className=R.fin(p).length>6?'l':'';$('rango').textContent=fin.rango;
    $('extra').textContent=extra;$('extra').hidden=!extra;
    $('marks').innerHTML=marcas.map(m=>'<i class="m'+m+'"></i>').join('');$('marks').hidden=!marcas.length;
    $('bar').firstChild.style.width=(nx?(p-L[i][0])/(nx[0]-L[i][0])*100:100)+'%';
    const n=racha();$('falta').textContent=(rec&&p?tr('¡Tu mejor marca! ','A new personal best! '):tr('Tu mejor marca: ','Your best: ')+R.fin(db.best)+'. ')+(nx?tr('Siguiente nivel: ','Next level: ')+nx[EN?2:1]+tr(', con ',', at ')+R.fin(nx[0])+'.':tr('Has llegado a lo más alto.','You have reached the top.'))+(J.diario&&n>1?tr(' Llevas '+n+' días seguidos.',' You’re on a '+n+'-day streak.'):'');
    $('copia').textContent=tr('Copiar resultado','Copy result');$('txt').hidden=true;
    for(const x of['d1','d2','stop','btns'])$(x).hidden=true;$('snd').hidden=true;
    setTimeout(()=>{if(J.modo!=='over')return;$('over').hidden=false;$('over').scrollTop=0;parent.postMessage({serie:'fin'},'*');medidas()},650);p>=L[2][0]?(Son.fanfarria(),Son.aplauso()):Son.aplauso(.5)};
  const dia=k=>new Date(k+'T12:00').toLocaleDateString(EN?'en-GB':'es-ES',{day:'numeric',month:'long'});
  /* ---- Pantallas ---- */
  function casa(){J.modo='home';cola=[];bits=[];msgT=0;J.reloj=0;db=leer(R.id);G.calla&&G.calla();
    const h=ago(0),k=iso(h),hecho=k in db.days,n=racha();J.v=variante(R,h);
    for(const x of['over','pause','d1','d2','stop','btns'])$(x).hidden=true;for(const x of['home','todos','snd'])$(x).hidden=false;
    $('home').querySelector('h2').textContent=tr('Hoy: ','Today: ')+reto(R,h);
    $('diario').textContent=hecho?tr('Volver a ensayar','Rehearse again'):tr('Empezar el reto de hoy','Start today’s challenge');$('libre').hidden=hecho;
    $('home').querySelector('p').textContent=hecho?tr('Reto hecho: '+R.fin(db.days[k])+'. Mañana habrá otro; hasta entonces puedes ensayar sin que cuente.','Challenge done: '+R.fin(db.days[k])+'. There’s a new one tomorrow; until then you can rehearse off the record.'):G.como[EN?1:0];
    $('week').innerHTML=[6,5,4,3,2,1,0].map(i=>{const d=ago(i),q=iso(d),s=q in db.days;return'<div class="'+(s?'on ':'')+(i?'':'today')+'">'+tr('DLMXJVS','SMTWTFS')[d.getDay()]+'<b>'+(s?Number(db.days[q])||0:'')+'</b></div>'}).join('');
    $('racha').textContent=n?tr('Racha: '+pl(n,'día','días'),'Streak: '+pl(n,'day','days')):tr('Empieza hoy tu racha','Start your streak today');$('mejor').textContent=db.best?tr('Mejor: ','Best: ')+R.fin(db.best):'';
    J.olvida();G.empieza(azarDe(5),true);medidas()}
  function juega(diario){Son.abre();const h=new Date();hoy=iso(h);J.diario=diario;J.v=diario?variante(R,h):Math.random()*R.v.length|0;
    J.azar=azarDe(diario?semilla(h):Math.random()*1e9|0);J.modo='play';J.reloj=0;cola=[];bits=[];msgT=0;
    for(const x of['home','over','pause','todos'])$(x).hidden=true;for(const x of['stop','snd'])$(x).hidden=false;$('btns').hidden=!G.botones;
    J.olvida();medidas();G.empieza(J.azar,false);cv.focus({preventScroll:true})}
  function pausa(){if(J.modo!=='play')return;J.modo='pause';$('pause').hidden=false;$('go').focus();G.calla&&G.calla()}
  function sigue(){Son.abre();$('pause').hidden=true;J.modo='play'}
  function medidas(){J.W=innerWidth;J.H=innerHeight;J.D=Math.min(devicePixelRatio||1,2);cv.width=J.W*J.D;cv.height=J.H*J.D;capas={};
    const b=J.B;let y0=64,y1=J.H-10;
    if(foto){y0=0;y1=J.H}else if(J.modo==='home'){y0=$('home').querySelector('h1').getBoundingClientRect().bottom+6;y1=$('home').querySelector('.card').getBoundingClientRect().top-6;if(y1-y0<120)y0=Math.max(56,y1-200)}
    else if(G.botones)y1=J.H-96;
    b.x=0;b.y=y0;b.w=J.W;b.h=Math.max(100,y1-y0);G.mide&&G.mide()}
  $('todos').onclick=$('todos2').onclick=()=>parent.postMessage({serie:'portada'},'*');$('sigue').onclick=()=>parent.postMessage({serie:'siguiente'},'*');
  if(parent===window)for(const x of['todos','todos2'])$(x).onclick=()=>{location.href='../index.html#portada'};
  $('diario').onclick=()=>iso(ago(0))in db.days?juega(false):juega(true);$('libre').onclick=$('otra').onclick=()=>juega(false);
  $('ini').onclick=$('deja').onclick=casa;$('stop').onclick=pausa;$('go').onclick=sigue;
  const mudo=m=>{Son.calla(m);$('ondas').setAttribute('d',m?'M17 9.500l5 5M22 9.500l-5 5':'M16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11');$('snd').setAttribute('aria-pressed',!m)};
  $('snd').onclick=()=>{mudo(!Son.mudo);try{localStorage.setItem('tocas-mudo',Son.mudo?'1':'0')}catch(e){}};
  let m0=false;try{m0=localStorage.getItem('tocas-mudo')==='1'}catch(e){}mudo(m0);
  $('copia').onclick=async()=>{const t=nombre(R)+' · '+(J.diario?dia(hoy):tr('Ensayo','Rehearsal'))+'\n'+R.e+' '+R.fin(fin.p)+' · '+fin.rango+(fin.marcas.length?'\n'+fin.marcas.map((m,i)=>(i&&i%10===0?'\n':'')+['⬛','🟪','🟨'][m]).join(''):'')+'\n'+tr('¿Me superas? Hoy tocas tú','Can you beat me? You’re On Today');
    try{await navigator.clipboard.writeText(t);$('copia').textContent=tr('Copiado','Copied')}catch(e){$('txt').hidden=false;$('txt').value=t;$('txt').focus();$('txt').select()}};
  addEventListener('message',e=>{if(e.source!==parent||!e.data||typeof e.data.siguiente!=='string')return;$('sigue').hidden=!e.data.siguiente;$('sigue').textContent=tr('Siguiente reto: ','Next challenge: ')+e.data.siguiente});
  /* ---- Mandos ---- */
  cv.tabIndex=-1;cv.style.outline='none';
  const llama=(f,e)=>{if(J.modo==='play'&&G[f])G[f](e.clientX,e.clientY,e.pointerId,e.pointerType)};
  cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}llama('baja',e)});
  cv.addEventListener('pointermove',e=>llama('mueve',e));for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>llama('sube',e));
  cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});cv.addEventListener('contextmenu',e=>e.preventDefault());
  if(G.botones)for(const b of G.botones){const e=document.createElement('button');e.innerHTML=b.i||(EN?b.t[1]:b.t[0]);if(b.i)e.setAttribute('aria-label',EN?b.t[1]:b.t[0]);if(b.main)e.className='main';
    e.addEventListener('pointerdown',v=>{v.preventDefault();if(J.modo!=='play')return;e.classList.add('on');b.baja&&b.baja()});
    for(const n of['pointerup','pointercancel','pointerleave'])e.addEventListener(n,()=>{if(!e.classList.contains('on'))return;e.classList.remove('on');b.sube&&J.modo==='play'&&b.sube()});
    e.addEventListener('contextmenu',v=>v.preventDefault());b.el=e;$('btns').append(e)}
  addEventListener('keydown',e=>{if(e.key==='Escape')return J.modo==='pause'?sigue():pausa();if(J.modo!=='play'||e.repeat||e.metaKey||e.ctrlKey)return;const k=e.key.length===1?e.key.toLowerCase():e.key;
    if(document.activeElement&&document.activeElement.tagName==='BUTTON'&&document.activeElement.closest('#hud')&&(k===' '||k==='Enter'))return;
    if(k.startsWith('Arrow')||k===' ')e.preventDefault();const b=(G.botones||[]).find(b=>b.k&&b.k.includes(k));if(b){b.el.classList.add('on');setTimeout(()=>b.el.classList.remove('on'),120);b.baja&&b.baja();return}G.tecla&&G.tecla(k,true)});
  addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;const b=(G.botones||[]).find(b=>b.k&&b.k.includes(k));if(J.modo!=='play')return;if(b)b.sube&&b.sube();else G.tecla&&G.tecla(k,false)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pausa()});
  /* ---- Bucle ---- */
  function avanza(dt){if(J.modo==='pause')return;J.t+=dt;
    if(J.modo==='play'){J.reloj+=dt;
      if(cola.length){const lim=J.reloj+.1+Son.lat(),q=[];for(const e of cola)if(e[0]<=lim){if(Son.vivo()&&e[0]>J.reloj-.1)e[1](Math.max(Son.t(),Son.t()+e[0]-J.reloj-Son.lat()))}else q.push(e);cola=q}
      G.paso(dt)}
    msgT=Math.max(0,msgT-dt);bits=bits.filter(b=>(b.l-=dt)>0);for(const b of bits){b.vy+=520*dt;b.x+=b.vx*dt;b.y+=b.vy*dt}}
  function dibuja(){g.setTransform(J.D,0,0,J.D,0,0);G.pinta(g);g.globalAlpha=1;
    for(const b of bits){g.globalAlpha=Math.min(1,b.l*3);g.fillStyle=b.c;g.save();g.translate(b.x,b.y);g.rotate(b.r+b.l*6);g.fillRect(-b.s/2,-b.s/2,b.s,b.s*.6);g.restore()}g.globalAlpha=1;
    if(msgT>0&&J.modo==='play'){let f=Math.min(54,J.W*.115);g.font=f+'px Shrikhand,Georgia,serif';const w=g.measureText(msg).width;if(w>J.W*.9){f*=J.W*.9/w;g.font=f+'px Shrikhand,Georgia,serif'}
      g.globalAlpha=Math.min(1,msgT*6);g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.lineWidth=f*.24;g.strokeStyle='#101a4d';g.fillStyle=msgC;const y=J.B.y+(G.msgY==null?.14:G.msgY)*J.B.h+f*.4;g.strokeText(msg,J.W/2,y);g.fillText(msg,J.W/2,y);g.globalAlpha=1}}
  function bucle(n){const dt=Math.min(.05,(n-antes)/1000||0);antes=n;if(!J.parado){avanza(dt);dibuja()}requestAnimationFrame(bucle)}
  addEventListener('resize',medidas);
  /* Para pruebas y para hacer las miniaturas: avanza a mano y mira el estado */
  J.prueba={G,avanza,dibuja,juega,casa,pausa,medidas,foto(){foto=true;for(const e of document.querySelectorAll('#hud,.view,#btns'))e.style.display='none';medidas()}};
  window.J=J;return Object.assign(J,{listo(){casa();if(document.fonts)document.fonts.ready.then(()=>{if(J.modo==='home')medidas()});requestAnimationFrame(bucle)}});
}
