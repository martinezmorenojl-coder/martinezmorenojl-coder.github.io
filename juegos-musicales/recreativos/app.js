/* ---------- Menú, idioma, mandos y bucle ---------- */
{
const $=i=>document.getElementById(i),lee=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}},guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const TX={
es:{tit:'Recreativos en do mayor',portada:'Juegos musicales',nivel:'NIVEL',prima:'PRIMA',tiempo:'TIEMPO',medio:'¡MITAD!',conseguido:'¡EL MICRÓFONO ES TUYO!',campeon:'¡OVACIÓN CERRADA!',gong:'¡GONG!',toque:'¡HA SONADO!',
  tramoya:['LA TRAMOYA','EL MONTACARGAS','NOCHE DE ESTRENO'],tramoyaSub:['SUBE A POR EL MICRÓFONO','USA LOS ASCENSORES','QUITA LOS 8 SACOS'],
  gira:['EL BARRIO','LA AVENIDA','EL GRAN TEATRO'],giraSub:['CORRE HASTA EL GONG','NO MIRES ABAJO','LA ÚLTIMA FUNCIÓN'],
  nTramoya:'El micrófono de oro',pTramoya:'Un tenor gigante se ha llevado el micrófono a lo alto del teatro. Sube por la tramoya, salta los discos y recupéralo. Con los zapatos de claqué los devuelves de una patada.',
  nGira:'Camino al gong',pGira:'Corre con la guitarra a cuestas, bota sobre los metrónomos y golpea las cajas desde abajo. Al final, cuanto más alto saltes al gong, más puntos.',
  nMuro:'El muro de sonido',pMuro:'Devuelve la bola con el teclado y derriba los amplificadores. Cada uno toca una nota, y las rachas largas multiplican los puntos.',
  nOrquesta:'La orquesta incompleta',pOrquesta:'Cinco músicos esperan su instrumento. Cruza la avenida y el canal, de piano en piano, y oirás cómo se suma cada uno al canon de Pachelbel.',
  nLaberinto:'El laberinto del silencio',pLaberinto:'Recoge las notas y sonará la melodía: Bach, Beethoven o Mozart. Cuatro silencios quieren callarte. Con el diapasón de oro, los callas tú.',
  muro:['EL ECUALIZADOR','DOS CORCHEAS','LA CINTA'],muroSub:['TIRA EL MURO','NO PIERDAS EL COMPÁS','SUBE EL VOLUMEN'],muroSi:'¡MURO AL SUELO!',saca:'TOCA PARA EMPEZAR',quedan:'QUEDAN',
  orquesta:['ENSAYO GENERAL','FUNCIÓN DE NOCHE','CONCIERTO DE GALA'],orquestaSub:['LLEVA 5 INSTRUMENTOS','CUIDADO CON LOS TAMBORES','NO TE DUERMAS'],orquestaSi:'¡ORQUESTA COMPLETA!',
  laberinto:['PRIMER ACTO','SEGUNDO ACTO','EL BIS'],laberintoSub:['TOCA A BACH','TOCA A BEETHOVEN','TOCA A MOZART'],laberintoSi:'¡BRAVO!',
  pista:'Desliza el dedo para mover el teclado. Toca para empezar.',tMuro:'Mueve el ratón o usa las flechas. Clic o espacio para lanzar la bola. P para la pausa.',tOrquesta:'Flechas para saltar en cada dirección. P para la pausa.',tLaberinto:'Flechas para correr. P para la pausa.',
  jugar:'Jugar',niveles:'Nivel',salta:'Saltar',pausa:'Pausa',sigue:'Seguir',otra:'Otra vez',menu:'Salir al menú',fin:'Baja el telón',rec:'Tu récord: ',nuevo:'¡Nuevo récord!',sinrec:'',sonido:'Sonido',
  tTramoya:'Flechas para moverte y subir. Espacio para saltar. P para la pausa.',tGira:'Flechas para moverte. Espacio para saltar: más tiempo, más alto. P para la pausa.'},
en:{tit:'Arcade in C Major',portada:'Music games',nivel:'LEVEL',prima:'BONUS',tiempo:'TIME',medio:'HALFWAY!',conseguido:'THE MIC IS YOURS!',campeon:'STANDING OVATION!',gong:'GONG!',toque:'IT RINGS!',
  tramoya:['BACKSTAGE','THE GOODS LIFT','OPENING NIGHT'],tramoyaSub:['CLIMB UP TO THE MIC','RIDE THE LIFTS','CLEAR THE 8 SANDBAGS'],
  gira:['THE BLOCK','THE AVENUE','THE GRAND THEATRE'],giraSub:['RUN TO THE GONG',"DON'T LOOK DOWN",'THE FINAL SHOW'],
  nTramoya:'The Golden Mic',pTramoya:'A giant tenor has carried the mic to the top of the theatre. Climb the rigging, jump the records and win it back. With the golden tap shoes you can kick them away.',
  nGira:'Road to the Gong',pGira:'Run with your guitar, bounce on the metronomes and hit the boxes from below. At the end, the higher you leap at the gong, the more you score.',
  nMuro:'Wall of Sound',pMuro:'Return the ball with your keyboard and bring the amps down. Each one plays a note, and long streaks multiply your points.',
  nOrquesta:'Five Players Short',pOrquesta:"Five musicians are waiting for their instruments. Cross the avenue and the canal, from piano to piano, and hear each one join in with Pachelbel's Canon.",
  nLaberinto:'The Maze of Silence',pLaberinto:'Pick up the notes and the tune plays: Bach, Beethoven or Mozart. Four rests want to hush you. With the golden tuning fork, you hush them.',
  muro:['THE EQUALISER','TWO QUAVERS','THE CASSETTE'],muroSub:['KNOCK THE WALL DOWN','KEEP THE BEAT','TURN IT UP'],muroSi:'THE WALL IS DOWN!',saca:'TAP TO START',quedan:'LEFT',
  orquesta:['DRESS REHEARSAL','EVENING SHOW','GALA CONCERT'],orquestaSub:['DELIVER 5 INSTRUMENTS','WATCH THE DRUMS SINK','STAY SHARP'],orquestaSi:'FULL ORCHESTRA!',
  laberinto:['ACT ONE','ACT TWO','THE ENCORE'],laberintoSub:['PLAY SOME BACH','PLAY SOME BEETHOVEN','PLAY SOME MOZART'],laberintoSi:'BRAVO!',
  pista:'Slide your finger to move the keyboard. Tap to start.',tMuro:'Move the mouse or use the arrow keys. Click or Space to launch the ball. P to pause.',tOrquesta:'Arrow keys to hop in each direction. P to pause.',tLaberinto:'Arrow keys to run. P to pause.',
  jugar:'Play',niveles:'Level',salta:'Jump',pausa:'Paused',sigue:'Resume',otra:'Play again',menu:'Back to menu',fin:'Curtain down',rec:'Your best: ',nuevo:'New best score!',sinrec:'',sonido:'Sound',
  tTramoya:'Arrow keys to move and climb. Space to jump. P to pause.',tGira:'Arrow keys to move. Space to jump: hold it to go higher. P to pause.'}};
const JU={tramoya:Tramoya,gira:Gira,muro:Muro,orquesta:Orquesta,laberinto:Laberinto},may=Object.fromEntries(Object.keys(JU).map(j=>[j,j[0].toUpperCase()+j.slice(1)]));
$('lista').innerHTML=Object.keys(JU).map(j=>`<article><canvas id="c-${j}" width="224" height="150" aria-hidden="true"></canvas><div><h2 id="t-${j}"></h2><p id="p-${j}"></p><div class="niv" id="n-${j}"></div><button class="go" id="g-${j}"></button></div></article>`).join('');
let l=/^#idioma-(en|es)$/.exec(location.hash)?.[1]||lee('musica-idioma','');if(l!=='en'&&l!=='es')l=/^en/i.test(navigator.language||'')?'en':'es';
let T,S=null,J=null,pau=false,elegido=Object.fromEntries(Object.keys(JU).map(j=>[j,1]));
const k={l:0,r:0,u:0,d:0,A:0,a:0,dx:0},tec={},dedo={};
const abiertos=j=>Math.max(1,Math.min(3,+lee('musirecre-nivel-'+j,1)||1)),record=j=>+lee('musirecre-record-'+j,0)||0,num=n=>n.toLocaleString(l==='en'?'en-GB':'es-ES',{useGrouping:'always'});
const icono=()=>{for(const b of document.querySelectorAll('.son')){b.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4V7h2V5h2V3h2v18h-2v-2H9v-2H7v-2H3z"/>'+(SON.mudo?'<path d="M15 9h2v2h2V9h2v2h-2v2h2v2h-2v-2h-2v2h-2v-2h2v-2h-2z"/>':'<path d="M15 9h2v6h-2zM19 6h2v12h-2z"/>')+'</svg>';b.setAttribute('aria-pressed',!SON.mudo);b.setAttribute('aria-label',T.sonido)}$('son1').removeAttribute('aria-pressed')};
function menu(){T=TX[l];document.documentElement.lang=l;document.title=T.tit;$('tit').textContent=T.tit;for(const i of['es','en'])$(i).setAttribute('aria-pressed',i===l);
  $('salta').textContent=T.salta;$('pista').textContent=T.pista;$('sale').setAttribute('aria-label',T.menu);$('pausa').setAttribute('aria-label',T.pausa);icono();
  for(const j in JU){const n=abiertos(j);$('t-'+j).textContent=T['n'+may[j]];$('p-'+j).textContent=T['p'+may[j]];$('g-'+j).textContent=T.jugar;$('g-'+j).setAttribute('aria-label',T.jugar+': '+T['n'+may[j]]);
    $('n-'+j).innerHTML='<span>'+T.niveles+'</span>'+[1,2,3].map(i=>`<button data-n="${i}" aria-label="${T.niveles} ${i}" aria-pressed="${i===elegido[j]}"${i>n?' disabled':''}>${i}</button>`).join('')+(record(j)?`<span style="margin-left:auto">${T.rec}${num(record(j))}</span>`:'')}
  vuelta();portadas()}
/* Portadas: una escena real de cada juego, recortada */
function portadas(){const c=lienzo(AN,AL),g=c.getContext('2d'),en=(j,y)=>$('c-'+j).getContext('2d').drawImage(c,0,-y);
  const a=Tramoya.nueva(1);Object.assign(a,{fase:'juego',t:10,carga:20});Object.assign(a.p,{x:84,y:92,st:'aire',dir:1});a.bal=[{x:86,y:117,an:0,st:'rueda'},{x:140,y:87,an:9,st:'rueda'},{x:150,y:147,an:17,st:'rueda'}];Tramoya.pinta(a,g,T);en('tramoya',24);
  const b=Gira.nueva(1);b.fase='juego';b.cam=110;b.t=5;Object.assign(b.p,{x:218,y:160,sue:0,vx:2});b.en=[{q:'p',x:262,y:224,vx:-1,t:9},{q:'z',x:160,y:224,vx:1,t:0}];Gira.pinta(b,g,T);en('gira',92);
  const m=Muro.nueva(1);Object.assign(m,{fase:'juego',rx:128,t:40,mov:1,bol:[{x:150,y:204,vx:1,vy:-1}],cap:[{x:62,y:150,q:'3'}]});for(const[f,x]of[[8,6],[8,7],[7,6],[6,8],[10,10]])m.b[f][x]=0;Muro.pinta(m,g,T);const d=$('c-muro').getContext('2d');d.drawImage(c,0,40,224,94,0,0,224,94);d.drawImage(c,0,200,224,56,0,94,224,56);
  const w=Orquesta.nueva(1);w.fase='juego';w.t=20;w.lleno=[0,1,0,1,0];Object.assign(w.p,{x:100,f:7,dir:'r'});Orquesta.pinta(w,g,T);en('orquesta',24);
  const y=Laberinto.nueva(1);y.fase='juego';y.t=5;Object.assign(y.p,{c:6,f:11,d:'r',m:'r'});[[5,7],[4,9],[4,13],[11,11]].forEach(([a,b],i)=>Object.assign(y.g[i],{c:a,f:b,st:'v',d:i===3?'l':'d'}));Laberinto.pinta(y,g,T);en('laberinto',88)}
function abre(j,n,s){J=JU[j];S=s||J.nueva(n);pau=false;$('menu').hidden=true;$('juego').hidden=false;$('capa').hidden=true;$('cruz').classList.toggle('dos',j==='gira');$('mandos').className=J.mando||'';$('tecl').textContent=T['t'+may[j]];suelta();mide();SON.musica(j);$('tele').focus({preventScroll:true});ant=0;resto=0;
  if(document.hidden)pausa(true)}
function cierra(){S=null;J=null;SON.musica(null);$('juego').hidden=true;$('menu').hidden=false;menu()}
function capa(tit,pts,rec,si){$('k-t').textContent=tit;$('k-p').textContent=pts;$('k-r').textContent=rec;$('k-r').hidden=!rec;$('k-si').textContent=si;$('k-no').textContent=T.menu;$('capa').hidden=false;$('k-si').focus({preventScroll:true})}
function pausa(v){if(!S||S.fase==='fin'||pau===v)return;pau=v;suelta();if(v){capa(T.pausa,num(S.puntos),record(S.j)?T.rec+num(record(S.j)):'',T.sigue);SON.musica(null)}else{$('capa').hidden=true;SON.musica(S.j);$('tele').focus({preventScroll:true});ant=0}}
const ev=n=>{SON.fx(n);if(['muere','gana','gong','fin'].includes(n))SON.musica(null);
  if(n==='fin'){const r=record(S.j),b=S.puntos>r;if(b)guarda('musirecre-record-'+S.j,S.puntos);capa(T.fin,num(S.puntos),b?T.nuevo:T.rec+num(r),T.otra)}};
$('k-si').onclick=()=>pau?pausa(false):abre(S.j,S.vuelta>1?1:S.nivel);
$('k-no').onclick=$('sale').onclick=()=>{if(S&&S.puntos>record(S.j))guarda('musirecre-record-'+S.j,S.puntos);cierra()};
$('pausa').onclick=()=>pausa(!pau);
for(const b of document.querySelectorAll('.son'))b.onclick=()=>{SON.cambia();icono()};
for(const i of['es','en'])$(i).onclick=()=>{l=i;guarda('musica-idioma',i);menu()};
function vuelta(){const a=$('volver');a.textContent=T.portada;a.href=a.href.replace(/#.*|$/,'#idioma-'+l)}
for(const j in JU){$('g-'+j).onclick=()=>{SON.sigue();SON.fx('menu');abre(j,elegido[j])};$('n-'+j).onclick=e=>{const n=+e.target.dataset?.n;if(n){elegido[j]=n;menu();$('n-'+j).querySelector(`[data-n="${n}"]`).focus()}}}

/* Tamaño: la pantalla crece todo lo que cabe, en píxeles físicos enteros si hay sitio de sobra */
function mide(){const p=$('pan').getBoundingClientRect(),r=devicePixelRatio||1;let e=Math.min(p.width/AN,p.height/AL);const ent=Math.floor(e*r)/r;if(ent/e>.93)e=ent;$('tele').style.width=AN*e+'px';$('tele').style.height=AL*e+'px'}
const ro=new ResizeObserver(()=>{if(S)mide()});ro.observe($('pan'));

/* Mandos: teclado y dedos se suman */
const TE={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',Space:'A',KeyZ:'A',KeyX:'A'};
function junta(){for(const q of'lrudA'){const v=(tec[q]||dedo[q])?1:0;if(v&&!k[q]){if(q==='A')k.a=1;else k['p'+q]=1}k[q]=v}for(const q of'lrud')$('cruz').querySelector('.'+q).classList.toggle('on',!!k[q]);$('salta').classList.toggle('on',!!k.A)}
function suelta(){for(const q in tec)tec[q]=0;for(const q in dedo)dedo[q]=0;junta();k.a=0;k.dx=0;for(const q of'lrud')k['p'+q]=0}
addEventListener('keydown',e=>{if(!S||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='KeyM'){SON.cambia();icono();return}if((e.code==='KeyP'||e.code==='Escape')&&!e.repeat){pausa(!pau);return}
  if(!$('capa').hidden)return;let q=TE[e.code];if(!q)return;if(e.target.closest?.('.bar')&&e.code==='Space')return;e.preventDefault();if(S.j==='gira'&&q==='u')q='A';if(!e.repeat){tec[q]=1;junta()}});
addEventListener('keyup',e=>{let q=TE[e.code];if(!q)return;if(S?.j==='gira'&&q==='u')q='A';tec[q]=0;junta()});
const cruz=$('cruz');let dc=null;
const mira=e=>{const r=cruz.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,ax=Math.abs(x),ay=Math.abs(y),dos=S?.j==='gira',c=dos?0:8,o=J?.mando==='cruz'?1:.6;/* en las cruces sin salto manda solo el eje mayor */
  dedo.l=x<-c&&(dos||ax>ay*o);dedo.r=x>c&&(dos||ax>ay*o);dedo.u=!dos&&y<-c&&ay>ax*o;dedo.d=!dos&&y>c&&ay>ax*o;junta()};
cruz.addEventListener('pointerdown',e=>{e.preventDefault();dc=e.pointerId;try{cruz.setPointerCapture(dc)}catch(x){}mira(e)});
cruz.addEventListener('pointermove',e=>{if(e.pointerId===dc)mira(e)});
for(const t of['pointerup','pointercancel','lostpointercapture'])cruz.addEventListener(t,e=>{if(e.pointerId!==dc)return;dc=null;dedo.l=dedo.r=dedo.u=dedo.d=0;junta()});
/* Teclado: el dedo lo arrastra desde cualquier sitio de la pantalla; con ratón, sigue al puntero */
let ra=null,rx=0,rm=0;const esR=()=>S?.j==='muro'&&!pau&&S.fase!=='fin',esc=()=>AN/$('tele').getBoundingClientRect().width;
for(const z of[$('pista'),$('pan')]){
  z.addEventListener('pointerdown',e=>{if(!esR()||e.target.closest('#capa'))return;if(e.pointerType==='mouse'){k.a=1;return}e.preventDefault();ra=e.pointerId;rx=e.clientX;rm=0;try{z.setPointerCapture(ra)}catch(x){}});
  z.addEventListener('pointermove',e=>{if(!esR())return;if(e.pointerType==='mouse'){const r=$('tele').getBoundingClientRect();k.dx=(e.clientX-r.left)*esc()-S.rx;return}if(e.pointerId!==ra)return;const d=e.clientX-rx;rx=e.clientX;rm+=Math.abs(d);k.dx+=d*esc()*1.25});
  z.addEventListener('pointerup',e=>{if(e.pointerId===ra){ra=null;if(rm<8&&esR())k.a=1}});z.addEventListener('pointercancel',()=>{ra=null})}
const sa=$('salta');sa.addEventListener('pointerdown',e=>{e.preventDefault();try{sa.setPointerCapture(e.pointerId)}catch(x){}dedo.A=1;junta()});
for(const t of['pointerup','pointercancel','lostpointercapture'])sa.addEventListener(t,()=>{dedo.A=0;junta()});
/* En iPhone, sin esto, tocar deprisa amplía la página o abre la lupa */
for(const t of['touchstart','touchmove','touchend'])$('mandos').addEventListener(t,e=>e.preventDefault(),{passive:false});
$('juego').addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden){pausa(true);SON.para()}});addEventListener('blur',()=>{if(S)suelta()});

/* Bucle: 60 pasos por segundo, vaya como vaya la pantalla */
let ant=0,resto=0;const g=$('tele').getContext('2d');
function avanza(){const n=S.nivel,v=S.vuelta,f=S.fase;J.paso(S,k,ev);if(J.ritmo)SON.ritmo(J.ritmo(S));if(J.voces)SON.voces(J.voces(S));k.a=0;k.dx=0;for(const q of'lrud')k['p'+q]=0;
  if((S.nivel!==n||S.vuelta!==v)&&S.vuelta===1&&S.nivel>abiertos(S.j))guarda('musirecre-nivel-'+S.j,S.nivel);if(f!==S.fase&&S.fase==='listo')SON.musica(S.j)}
function bucle(t){requestAnimationFrame(bucle);if(!S)return;if(!pau&&S.fase!=='fin'){if(ant)resto+=Math.min(100,t-ant);ant=t;let i=0;while(resto>=16.6&&i++<6){resto-=16.667;avanza();if(S.fase==='fin')break}}J.pinta(S,g,T)}
/* Si se publica una versión nueva a mitad de partida, se retoma en pausa */
const ini=d=>{menu();const s=d&&d.s;if(s&&JU[s.j]&&s.fase!=='fin'){abre(s.j,1,s);pausa(true)}requestAnimationFrame(bucle)};
const h=window.claude?.hot;h?.snapshot?.(()=>({s:S}));if(h?.ready)h.ready(ini);else ini(h?.data);
window.RECRE={get S(){return S},avanza,k,pinta:()=>J.pinta(S,g,T)};
}
