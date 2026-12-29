/* ---------- Menú, idioma, mandos y bucle ---------- */
{
const $=i=>document.getElementById(i),lee=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}},guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const TX={
es:{titulo:'Bola extra',sub:'Ocho mesas de pinball de deporte',volver:'Juegos del día',record:'Récord',sin:'Sin récord todavía',jugar:'Jugar',cargando:'Encendiendo la máquina…',obj:'Objetivos',objx:'Completa los cuatro y salen tres bolas a la vez.',pausa:'Pausa',seguir:'Seguir',otra:'Otra partida',salir:'Elegir mesa',fin:'Fin de la partida',nuevo:'¡Récord nuevo!',lanza:'Lanzar',empuja:'Empujar',
  tac:[['Toca a la izquierda o a la derecha','para mover cada pala.'],['Mantén «Lanzar» y suelta','para sacar la bola con más o menos fuerza.'],['«Empujar» mueve la máquina.','Si abusas, es falta.']],
  tec:[['← →','Palas (también Z y M)'],['Espacio','Mantén y suelta para sacar'],['↑','Empujar la máquina'],['P','Pausa']],d:{lanza:'LANZA',bola:'BOLA',fin:'FIN',prima:'PRIMA'},sonido:'Sonido',idioma:'Idioma',error:'Este navegador no puede mostrar gráficos en 3D. Prueba con otro o actualízalo.'},
en:{titulo:'Extra Ball',sub:'Eight sports pinball tables',volver:'Games of the day',record:'Best',sin:'No best score yet',jugar:'Play',cargando:'Powering up the machine…',obj:'Objectives',objx:'Complete all four to get three balls at once.',pausa:'Paused',seguir:'Resume',otra:'Play again',salir:'Choose a table',fin:'Game over',nuevo:'New best score!',lanza:'Launch',empuja:'Nudge',
  tac:[['Tap left or right','to move each flipper.'],['Hold “Launch” and let go','to shoot the ball harder or softer.'],['“Nudge” shoves the machine.','Overdo it and it tilts.']],
  tec:[['← →','Flippers (Z and M too)'],['Space','Hold and release to launch'],['↑','Nudge the machine'],['P','Pause']],d:{lanza:'LAUNCH',bola:'BALL',fin:'GAME OVER',prima:'BONUS'},sonido:'Sound',idioma:'Language',error:'This browser can’t show 3D graphics. Try another one or update it.'}};
const IDS=Object.keys(MESAS);
const h=/^#(idioma|futbol|baloncesto|boxeo|motor|tenis|ciclismo|golf|americano)-(en|es)$/.exec(location.hash);
let l=h?.[2]||lee('serie-idioma','');if(l!=='en'&&l!=='es')l=/^en/i.test(navigator.language||'')?'en':'es';
let esc=null,J=null,id=null,pausa=true,pant=null,ant=0,carga=0,cargando=false,lentos=0,cuadros=0,vista='menu';
const tactil=matchMedia('(pointer:coarse)').matches;

function textos(){const t=TX[l];document.documentElement.lang=l;document.title=l==='es'?'Bola extra: pinball de deporte gratis':'Extra Ball: free sports pinball';$('titulo').textContent=t.titulo;$('sub').textContent=t.sub;$('volver').textContent=t.volver;$('volver').href=$('volver').href.replace(/#.*/,'')+'#idioma-'+l;
  for(const i of['es','en'])$(i).setAttribute('aria-pressed',i===l);$('b-lanza').querySelector('span').textContent=t.lanza;$('b-empuja').textContent=t.empuja;$('b-pausa').setAttribute('aria-label',t.pausa);
  for(const b of document.querySelectorAll('.son')){b.setAttribute('aria-label',t.sonido);b.setAttribute('aria-pressed',!SON.mudo);b.classList.toggle('no',SON.mudo)}
  $('mesas').innerHTML=IDS.map(i=>{const m=MESAS[i].tx[l],r=+lee('pin-record-'+i,0);return`<button class="mesa" id="g-${i}" data-i="${i}" style="--c:${MESAS[i].color}"><img src="img/${i}-${l}.webp" alt="" width="600" height="900"><span><b>${m.n}</b><i>${m.d}</i><em>${r?t.record+' '+num(r):t.sin}</em></span></button>`}).join('')}
function panel(){const t=TX[l],T=J.T;$('p-t').textContent=T.tx[l].n;$('p-o').innerHTML=T.metas.map(q=>`<li id="m-${q.id}"><span>${q[l]}</span><b></b><i><u></u></i></li>`).join('');$('p-x').textContent=t.objx;$('p-k').innerHTML=tactil?'':t.tec.map(k=>`<dt>${k[0]}</dt><dd>${k[1]}</dd>`).join('');marca()}
let marcado='';function marca(){const s=JSON.stringify([J.m,[...J.hechas]]);if(s===marcado)return;marcado=s;for(const q of J.T.metas){const e=$('m-'+q.id);if(!e)continue;const n=Math.min(J.m[q.id],q.n);e.querySelector('b').textContent=n+'/'+q.n;e.querySelector('u').style.width=n/q.n*100+'%';e.classList.toggle('ya',J.hechas.has(q.id))}}

function carta(html){$('carta').innerHTML=html;$('capa').hidden=false;$('carta').querySelector('button')?.focus({preventScroll:true})}
function tapa(){$('capa').hidden=true}
function encuadre(){const W=innerWidth,H=innerHeight,ancho=W>=1000&&W>H*1.15;$('lado').hidden=!ancho;const s=getComputedStyle(document.documentElement),i=n=>parseFloat(s.getPropertyValue(n))||0;
  esc?.tam(W,H,[i('--at')+(ancho?14:52),6,i('--ab')+(ancho?14:tactil||W<700?84:14),ancho?330:6])}

async function abre(i){
  if(cargando)return;cargando=true;id=i;vista='juego';$('menu').hidden=true;$('juego').hidden=false;$('botones').hidden=true;document.documentElement.style.setProperty('--c',MESAS[i].color);carta(`<p class="carga">${TX[l].cargando}</p>`);
  await Promise.race([Promise.all([`20px ${LETRAS[i]}`,'700 20px Rubik','500 20px Rubik','900 20px Rubik'].map(f=>document.fonts.load(f,'AÚñ1'))).catch(()=>{}),new Promise(r=>setTimeout(r,3000))]);
  await new Promise(r=>setTimeout(r,40));
  try{esc??=creaEscena($('cv'))}catch(e){carta(`<p>${TX[l].error}</p><button class="go" data-a="salir">${TX[l].salir}</button>`);cargando=false;return}
  nueva();cargando=false;listo()}
function nueva(){pant=creaPantalla();
  J=creaPartida(id,{son:(n,x)=>{SON.son(n,x);if(n==='bumper'||n==='banda')luz(n)},lema:(es,en,s,f)=>pant.lema(l==='es'?es:en,Array.isArray(s)?s[l==='es'?0:1]:s,f),fin:acaba});
  J.R.bumper=(f=>o=>{f?.(o);esc.destella(o.x,o.y,J.T.acento)})(J.R.bumper);
  esc.monta(J,l);encuadre();panel();J.nueva();carga=0;esc.carga=0;ant=0;dibuja(.016)}
function luz(){}
function listo(){const t=TX[l],m=J.T;pausa=true;$('botones').hidden=true;
  carta(`<h2>${m.tx[l].n}</h2><ul class="obj">${m.metas.map(q=>`<li><b>${q.n>1?q.n:'1'}</b>${q[l]}</li>`).join('')}</ul><p>${t.objx}</p>`+(tactil?`<ul class="tac">${t.tac.map(k=>`<li><b>${k[0]}</b> ${k[1]}</li>`).join('')}</ul>`:`<dl>${t.tec.map(k=>`<dt>${k[0]}</dt><dd>${k[1]}</dd>`).join('')}</dl>`)+`<div><button class="go" data-a="seguir">${t.jugar}</button><button class="se" data-a="salir">${t.salir}</button></div>`)}
function para(){if(vista!=='juego'||cargando||!J||J.fase==='fin'||!$('capa').hidden)return;pausa=true;suelta();SON.rueda(0);const t=TX[l];carta(`<h2>${t.pausa}</h2><div><button class="go" data-a="seguir">${t.seguir}</button><button class="se" data-a="otra">${t.otra}</button><button class="se" data-a="salir">${t.salir}</button></div>`)}
function acaba(){const r=+lee('pin-record-'+id,0),n=J.puntos>r;if(n)guarda('pin-record-'+id,Math.round(J.puntos));SON.rueda(0);const t=TX[l],q=J;$('vivo').textContent=t.fin+' '+num(J.puntos);
  setTimeout(()=>{if(q!==J||vista!=='juego')return;pausa=true;$('botones').hidden=true;carta(`<h2>${t.fin}</h2><p class="pts">${num(J.puntos)}</p><p>${n?t.nuevo:t.record+' '+num(r)}</p><div><button class="go" data-a="otra">${t.otra}</button><button class="se" data-a="salir">${t.salir}</button></div>`)},1600)}
$('carta').onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='salir'){vista='menu';pausa=true;tapa();$('juego').hidden=true;$('menu').hidden=false;SON.rueda(0);textos();$('g-'+id)?.focus({preventScroll:true});return}
  if(a==='otra')nueva();tapa();pausa=false;ant=0;$('botones').hidden=false};

/* Mandos */
const dedos=new Map();let tecl={};
function palas(){if(!J)return;for(const s of[-1,1])J.palas(s,!pausa&&([...dedos.values()].includes(s)||!!tecl[s]))}
function suelta(){dedos.clear();tecl={};palas();carga=0;cargo=false;$('b-lanza').classList.remove('on')}
const cv=$('cv');cv.addEventListener('pointerdown',e=>{e.preventDefault();if(pausa)return;const r=esc.E?cv.clientWidth:1,cx=(()=>{const v=new THREE.Vector3(10.3,7,0).project(esc.cam);return(v.x+1)/2*r})();dedos.set(e.pointerId,e.clientX<cx?-1:1);palas()});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(dedos.delete(e.pointerId))palas()});
let cargo=false;
const tira=()=>{if(pausa||!J?.enCarril())return;cargo=true;carga=0;$('b-lanza').classList.add('on')},lanza=()=>{if(!cargo)return;cargo=false;$('b-lanza').classList.remove('on');J.lanza(Math.max(carga,.12));carga=0;esc.carga=0};
$('b-lanza').addEventListener('pointerdown',e=>{e.preventDefault();tira()});for(const n of['pointerup','pointercancel'])addEventListener(n,lanza);
$('b-lanza').addEventListener('click',e=>{if(e.detail===0&&J?.enCarril()&&!cargo)J.lanza(.75)});
const empuja=()=>{if(!pausa)J?.empuja((Math.random()<.5?-1:1)*.6,.8)};$('b-empuja').addEventListener('pointerdown',e=>{e.preventDefault();empuja()});
$('b-pausa').onclick=para;
const LADO={ArrowLeft:-1,KeyZ:-1,ShiftLeft:-1,KeyA:-1,ArrowRight:1,KeyM:1,ShiftRight:1,KeyL:1};
addEventListener('keydown',e=>{if(vista!=='juego'||e.ctrlKey||e.metaKey||e.altKey)return;
  if(!pausa&&(LADO[e.code]||['Space','ArrowDown','ArrowUp','Enter'].includes(e.code)))e.preventDefault();if(e.repeat)return;
  if(e.code==='KeyP'||e.code==='Escape'){if($('capa').hidden)para();else $('carta').querySelector('[data-a=seguir]')?.click();return}
  if(pausa)return;if(LADO[e.code]){(tecl[LADO[e.code]]??=new Set()).add(e.code);tecla()}else if(e.code==='Space'||e.code==='ArrowDown'||e.code==='Enter')tira();else if(e.code==='ArrowUp')empuja()});
addEventListener('keyup',e=>{if(LADO[e.code]){tecl[LADO[e.code]]?.delete?.(e.code);tecla()}else if(e.code==='Space'||e.code==='ArrowDown'||e.code==='Enter')lanza()});
function tecla(){for(const s of[-1,1])if(tecl[s]&&!tecl[s].size)delete tecl[s];palas()}
addEventListener('blur',()=>{suelta();para()});document.addEventListener('visibilitychange',()=>{if(document.hidden)para()});
addEventListener('contextmenu',e=>{if(vista==='juego')e.preventDefault()});cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
new ResizeObserver(()=>{if(vista==='juego')encuadre()}).observe(document.documentElement);

function dibuja(dt){const g=(dibuja.g??=null)||0;const c=esc.E.dmdLienzo.getContext('2d');pant.pinta(c,dt,J,TX[l].d);esc.dmd();esc.pinta(dt)}
function bucle(t){requestAnimationFrame(bucle);if(vista!=='juego'||!J||!esc?.E||cargando)return;const real=ant?(t-ant)/1000:.016,dt=Math.min(real,.05);ant=t;
  if(!pausa){
    if(cargo){carga=Math.min(carga+dt*.85,1);esc.carga=carga;$('b-lanza').style.setProperty('--f',carga)}
    J.paso(dt);marca();const b=J.M.bolas.find(b=>b.modo==='libre'||b.modo==='rampa');SON.rueda(b?Math.hypot(b.vx,b.vy):0,b?.modo==='rampa');
    $('b-lanza').hidden=!(J.enCarril()&&J.fase!=='fin');
    /* Si el aparato va justo, se dibuja con menos detalle */
    if(real<.2){cuadros++;if(real>.026)lentos++;if(cuadros>=100){if(lentos>45)esc.baja();cuadros=lentos=0}}
    dibuja(dt)}
  else if((bucle.n=(bucle.n||0)+1)%3===0)dibuja(.016)}
requestAnimationFrame(bucle);

for(const i of['es','en'])$(i).onclick=()=>{l=i;guarda('serie-idioma',i);textos()};
for(const b of document.querySelectorAll('.son'))b.onclick=()=>{SON.cambia();textos()};
$('mesas').onclick=e=>{const b=e.target.closest('[data-i]');if(b)abre(b.dataset.i)};
textos();if(h&&h[1]!=='idioma')abre(h[1]);
window.PIN={get J(){return J},get esc(){return esc},abre,set pausa(v){pausa=v}};
}
