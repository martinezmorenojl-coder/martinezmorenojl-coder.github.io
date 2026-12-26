/* ---------- Menú, idioma, mandos y bucle ---------- */
{
const $=i=>document.getElementById(i),lee=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}},guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const TX={
es:{tit:'Los recreativos',hoy:'El juego de hoy',dep:{copa:'Fútbol',mate:'Baloncesto',muro:'Tenis',agua:'Ciclismo y remo',yarda:'Fútbol americano'},nivel:'NIVEL',prima:'PRIMA',tiempo:'TIEMPO',medio:'¡MITAD!',conseguido:'¡LA COPA ES TUYA!',campeon:'¡CAMPEÓN!',mateSi:'¡MATE!',canasta:'¡CANASTA!',
  copa:['LA GRADA','LA GRADA EN OBRAS','EL ÚLTIMO PORTERO'],copaSub:['SUBE Y COGE LA COPA','USA LOS ASCENSORES','COGE LAS 8 BANDERAS'],
  mate:['EL BARRIO','LAS AZOTEAS','EL PABELLÓN'],mateSub:['CORRE HASTA LA CANASTA','NO MIRES ABAJO','LA GRAN FINAL'],
  nCopa:'A por la copa',pCopa:'Un portero gigante se ha llevado la copa. Sube la grada, salta los balones y recupérala. Con las botas de oro los devuelves de un chut.',
  nMate:'Camino al mate',pMate:'Corre, bota sobre los silbatos y golpea las cajas desde abajo. Al final, cuanto más alto saltes a la canasta, más puntos.',
  nMuro:'Rey del frontón',pMuro:'Devuelve la pelota con la raqueta y derriba el muro. Los botes que caen traen raqueta grande, tres pelotas o cámara lenta.',
  nAgua:'El aguador',pAgua:'Cinco corredores se mueren de sed. Cruza entre ciclistas, motos y coches, y salta de barca en barca para llevarles agua.',
  nYarda:'Corre, quarterback',pYarda:'Recoge todos los balones del laberinto sin que te placen los cuatro defensas. Con el casco de oro, los placas tú.',
  muro:['TIERRA BATIDA','HIERBA','PISTA DURA'],muroSub:['TIRA EL MURO','LA GRAN COPA','EL ÚLTIMO SET'],muroSi:'¡MURO AL SUELO!',saca:'TOCA PARA SACAR',quedan:'QUEDAN',
  agua:['LA ETAPA LLANA','LA COSTA','LA ALTA MONTAÑA'],aguaSub:['REPARTE 5 BOTELLAS','CUIDADO CON LAS BOYAS','NO TE DUERMAS'],aguaSi:'¡TODOS HAN BEBIDO!',
  yarda:['PRIMER CUARTO','TERCER CUARTO','ÚLTIMO CUARTO'],yardaSub:['COGE LOS BALONES','CORREN MÁS','A POR TODAS'],yardaSi:'¡TOUCHDOWN!',
  pista:'Desliza el dedo para mover la raqueta. Toca para sacar.',tMuro:'Mueve el ratón o usa las flechas. Clic o espacio para sacar. P para la pausa.',tAgua:'Flechas para saltar en cada dirección. P para la pausa.',tYarda:'Flechas para correr. P para la pausa.',
  jugar:'Jugar',niveles:'Nivel',salta:'Saltar',pausa:'Pausa',sigue:'Seguir',otra:'Otra vez',menu:'Salir al menú',fin:'Fin del partido',rec:'Tu récord: ',nuevo:'¡Nuevo récord!',sinrec:'',sonido:'Sonido',
  tCopa:'Flechas para moverte y subir. Espacio para saltar. P para la pausa.',tMate:'Flechas para moverte. Espacio para saltar: más tiempo, más alto. P para la pausa.'},
en:{tit:'The Sports Arcade',hoy:'Today’s game',dep:{copa:'Football',mate:'Basketball',muro:'Tennis',agua:'Cycling and rowing',yarda:'American football'},nivel:'LEVEL',prima:'BONUS',tiempo:'TIME',medio:'HALFWAY!',conseguido:'THE CUP IS YOURS!',campeon:'CHAMPION!',mateSi:'SLAM DUNK!',canasta:'IT’S IN!'.replace('’',"'"),
  copa:['THE STAND','UNDER REPAIR','THE LAST KEEPER'],copaSub:['CLIMB UP TO THE CUP','RIDE THE LIFTS','GRAB ALL 8 FLAGS'],
  mate:['THE BLOCK','THE ROOFTOPS','THE ARENA'],mateSub:['RUN TO THE HOOP',"DON'T LOOK DOWN",'THE BIG FINAL'],
  nCopa:'Up for the Cup',pCopa:'A giant goalkeeper has taken the cup. Climb the stand, jump the balls and win it back. With the golden boots you can kick them away.',
  nMate:'Road to the Dunk',pMate:'Run, bounce on the whistles and hit the boxes from below. At the end, the higher you leap at the hoop, the more you score.',
  nMuro:'King of the Wall',pMuro:'Return the ball with your racket and knock the wall down. Falling cans bring a big racket, three balls or slow motion.',
  nAgua:'The Water Carrier',pAgua:'Five runners are dying of thirst. Cross between cyclists, motorbikes and cars, then hop from boat to boat to bring them water.',
  nYarda:'Run, Quarterback',pYarda:'Pick up every ball in the maze before the four defenders tackle you. With the golden helmet, you tackle them.',
  muro:['CLAY','GRASS','HARD COURT'],muroSub:['KNOCK THE WALL DOWN','THE BIG CUP','THE FINAL SET'],muroSi:'THE WALL IS DOWN!',saca:'TAP TO SERVE',quedan:'LEFT',
  agua:['THE FLAT STAGE','THE COAST','HIGH MOUNTAINS'],aguaSub:['DELIVER 5 BOTTLES','WATCH THE BUOYS','STAY SHARP'],aguaSi:'EVERYONE DRANK!',
  yarda:['FIRST QUARTER','THIRD QUARTER','LAST QUARTER'],yardaSub:['GRAB THE BALLS','THEY RUN FASTER','GO ALL OUT'],yardaSi:'TOUCHDOWN!',
  pista:'Slide your finger to move the racket. Tap to serve.',tMuro:'Move the mouse or use the arrow keys. Click or Space to serve. P to pause.',tAgua:'Arrow keys to hop in each direction. P to pause.',tYarda:'Arrow keys to run. P to pause.',
  jugar:'Play',niveles:'Level',salta:'Jump',pausa:'Paused',sigue:'Resume',otra:'Play again',menu:'Back to menu',fin:'Full time',rec:'Your best: ',nuevo:'New best score!',sinrec:'',sonido:'Sound',
  tCopa:'Arrow keys to move and climb. Space to jump. P to pause.',tMate:'Arrow keys to move. Space to jump: hold it to go higher. P to pause.'}};
const JU={copa:Copa,mate:Mate,muro:Muro,agua:Agua,yarda:Yarda},may=Object.fromEntries(Object.keys(JU).map(j=>[j,j[0].toUpperCase()+j.slice(1)]));
/* Cada tarjeta enseña el centro de su escena; x es la parte que se ve en el cuadrado */
const VE={copa:'12%',mate:'60%',muro:'62%',agua:'50%',yarda:'50%'};
$('lista').innerHTML=Object.keys(JU).map(j=>`<button class="j" id="g-${j}"><canvas id="c-${j}" width="224" height="150" style="object-position:${VE[j]} 50%" aria-hidden="true"></canvas><span><b id="t-${j}"></b><span class="dep" id="d-${j}"></span><span id="r-${j}"></span></span></button>`).join('');
/* El juego de hoy cambia a medianoche y va rotando */
const deHoy=()=>{const d=new Date;return Object.keys(JU)[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%5]};
/* #idioma-es abre el menú; #copa-es, #mate-en… van directos a ese juego */
const en=/^#(idioma|copa|mate|muro|agua|yarda)-(en|es)$/.exec(location.hash);
let l=en?.[2]||lee('serie-idioma','');if(l!=='en'&&l!=='es')l=/^en/i.test(navigator.language||'')?'en':'es';
let T,S=null,J=null,pau=false,elegido=Object.fromEntries(Object.keys(JU).map(j=>[j,1]));
const k={l:0,r:0,u:0,d:0,A:0,a:0,dx:0},tec={},dedo={};
const abiertos=j=>Math.max(1,Math.min(3,+lee('recre-nivel-'+j,1)||1)),record=j=>+lee('recre-record-'+j,0)||0,num=n=>n.toLocaleString(l==='en'?'en-GB':'es-ES',{useGrouping:'always'});
const icono=()=>{for(const b of document.querySelectorAll('.son')){b.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4V7h2V5h2V3h2v18h-2v-2H9v-2H7v-2H3z"/>'+(SON.mudo?'<path d="M15 9h2v2h2V9h2v2h-2v2h2v2h-2v-2h-2v2h-2v-2h2v-2h-2z"/>':'<path d="M15 9h2v6h-2zM19 6h2v12h-2z"/>')+'</svg>';b.setAttribute('aria-pressed',!SON.mudo);b.setAttribute('aria-label',T.sonido)}$('son1').removeAttribute('aria-pressed')};
function menu(){T=TX[l];document.documentElement.lang=l;document.title=T.tit;$('tit').textContent=T.tit;for(const i of['es','en'])$(i).setAttribute('aria-pressed',i===l);
  $('salta').textContent=T.salta;$('pista').textContent=T.pista;$('sale').setAttribute('aria-label',T.menu);$('pausa').setAttribute('aria-label',T.pausa);icono();
  for(const j in JU){$('t-'+j).textContent=T['n'+may[j]];$('d-'+j).textContent=T.dep[j];$('r-'+j).textContent=record(j)?T.rec+num(record(j)):''}
  const h=deHoy();$('h-hoy').textContent=T.hoy;$('h-t').textContent=T['n'+may[h]];$('h-p').textContent=T['p'+may[h]];$('h-go').textContent=T.jugar;$('h-go').setAttribute('aria-label',T.jugar+': '+T['n'+may[h]]);$('h-go').onclick=()=>entra(h);
  portadas();cartel(0)}
/* El cartel: los cinco deportistas en el podio y, detrás, el portero gigante. Saltan por turnos */
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
let grada=null;
function cartel(t){const g=$('cartel').getContext('2d'),W=224,H=136;
  if(!grada){grada=lienzo(W,H);const f=grada.getContext('2d'),r=(...z)=>rec(f,...z);r('#241238',0,0,W,H);
    for(const x of[8,182]){r('#4a2a5e',x+15,26,4,60);r('#4a2a5e',x,8,34,20);for(let a=0;a<4;a++)for(let b=0;b<2;b++)r('#ffe9b8',x+3+a*7.5,10+b*9,5,6)}
    for(let y=52;y<H;y+=9)for(let x=(y%2)*4;x<W;x+=8){r((x*7+y*3)%5?'#3b2350':'#54346b',x,y,5,5);r((x*7+y*3)%5?'#3b2350':'#54346b',x-1,y+5,7,3)}
    f.imageSmoothingEnabled=false;f.drawImage(D.jefe.a,64,-2,96,112);
    [[0,14],[1,24],[2,36],[3,24],[4,14]].forEach(([i,h])=>{const x=12+i*40,y=H-h;r('w',x,y,40,3);r('r',x,y+3,40,h);r('R',x,y+8,40,2);r('R',x+39,y+3,1,h)});r('r',0,H-5,W,5);r('w',0,H-6,12,2);r('w',212,H-6,12,2);r('R',0,H-1,W,1)}
  g.drawImage(grada,0,0);
  [[D.agu,'a',14],[D.b,'s',24],[D.f,'s',36],[D.ten,'s',24],[null,'',14]].forEach(([q,p,h],i)=>{const x=32+i*40,f=(t/9-i*9)%60,b=!quieto.matches&&f>0&&f<16?Math.round(Math.sin(f/16*Math.PI)*9):0,y=H-h-b;
    pon(g,q?(b?q[p]:q.q):D.qb[b?1:0],x,y,i>2);
    if(i===2)pon(g,D.copa,x-1,y-17);if(i===1)pon(g,D.balonB,x+12,y-(b?22:6));if(i===0&&D.botella)pon(g,D.botella,x+11,y-6);})}
/* Portadas: una escena real de cada juego, recortada */
function portadas(){const c=lienzo(AN,AL),g=c.getContext('2d');
  const a=Copa.nueva(1);Object.assign(a,{fase:'juego',t:10,carga:20});Object.assign(a.p,{x:128,y:96,st:'aire'});a.p.y=100;a.p.x=150;a.bal=[{x:150,y:118,an:0,st:'rueda'},{x:78,y:88,an:9,st:'rueda'},{x:60,y:148,an:17,st:'rueda'}];Copa.pinta(a,g,T);$('c-copa').getContext('2d').drawImage(c,0,-24);
  const b=Mate.nueva(1);b.fase='juego';b.cam=30;b.t=5;Object.assign(b.p,{x:128,y:168,sue:0,vx:2});b.en=b.en.filter(e=>e.x<400);b.en.push({q:'p',x:160,y:224,vx:-1,t:0},{q:'z',x:86,y:224,vx:0,t:0});Mate.pinta(b,g,T);$('c-mate').getContext('2d').drawImage(c,0,-92);
  const m=Muro.nueva(1);Object.assign(m,{fase:'juego',rx:128,t:40,mov:1,bol:[{x:150,y:204,vx:1,vy:-1}],cap:[{x:62,y:106,q:'3'}]});for(const[f,x]of[[4,5],[4,6],[4,7],[3,6],[3,7],[6,10],[6,2]])m.b[f][x]=0;Muro.pinta(m,g,T);const d=$('c-muro').getContext('2d');d.drawImage(c,0,42,224,80,0,0,224,80);d.drawImage(c,0,198,224,58,0,80,224,58);d.drawImage(c,0,150,224,12,0,138,224,12);
  const w=Agua.nueva(1);w.fase='juego';w.t=20;w.lleno=[0,1,0,0,0];Object.assign(w.p,{x:100,f:7,dir:'r'});Agua.pinta(w,g,T);$('c-agua').getContext('2d').drawImage(c,0,-50);
  const y=Yarda.nueva(1);y.fase='juego';y.t=5;Object.assign(y.p,{c:6,f:11,d:'r',m:'r'});[[5,7],[4,9],[4,13],[11,11]].forEach(([a,b],i)=>Object.assign(y.g[i],{c:a,f:b,st:'v',d:i===3?'l':'d'}));Yarda.pinta(y,g,T);$('c-yarda').getContext('2d').drawImage(c,0,-88)}
function abre(j,n,s){J=JU[j];S=s||J.nueva(n);pau=false;$('menu').hidden=true;$('juego').hidden=false;$('capa').hidden=true;$('cruz').classList.toggle('dos',j==='mate');$('mandos').className=J.mando||'';$('tecl').textContent=T['t'+may[j]];suelta();mide();SON.musica(j);$('tele').focus({preventScroll:true});ant=0;resto=0;
  if(document.hidden)pausa(true)}
function cierra(){S=null;J=null;SON.musica(null);$('juego').hidden=true;$('menu').hidden=false;menu()}
function capa(tit,pts,rec,si){$('k-t').textContent=tit;$('k-p').textContent=pts;$('k-r').textContent=rec;$('k-r').hidden=!rec;$('k-si').textContent=si;$('k-no').textContent=T.menu;$('k-n').hidden=true;$('capa').hidden=false;$('k-si').focus({preventScroll:true})}
function pausa(v){if(!S||S.fase==='fin'||pau===v)return;pau=v;suelta();if(v){capa(T.pausa,num(S.puntos),record(S.j)?T.rec+num(record(S.j)):'',T.sigue);SON.musica(null)}else{$('capa').hidden=true;SON.musica(S.j);$('tele').focus({preventScroll:true});ant=0}}
const ev=n=>{SON.fx(n);if(['muere','gana','mate','fin'].includes(n))SON.musica(null);
  if(n==='fin'){const r=record(S.j),b=S.puntos>r;if(b)guarda('recre-record-'+S.j,S.puntos);capa(T.fin,num(S.puntos),b?T.nuevo:T.rec+num(r),T.otra)}};
$('k-si').onclick=()=>pau?pausa(false):abre(S.j,S.vuelta>1?1:S.nivel);
$('k-no').onclick=$('sale').onclick=()=>{if(S&&S.puntos>record(S.j))guarda('recre-record-'+S.j,S.puntos);cierra()};
$('pausa').onclick=()=>pausa(!pau);
for(const b of document.querySelectorAll('.son'))b.onclick=()=>{SON.cambia();icono()};
for(const i of['es','en'])$(i).onclick=()=>{l=i;guarda('serie-idioma',i);menu();vuelta()};
function vuelta(){const a=$('volver');a.textContent=l==='en'?'Games of the day':'Juegos del día';a.href=a.href.replace(/#.*|$/,'#idioma-'+l)}vuelta();
/* Antes de jugar: de qué va, y el nivel si ya hay más de uno abierto */
function presenta(j,n){elegido[j]=n;abre(j,n);pausa(true);capa(T['n'+may[j]],T[j][n-1],T['p'+may[j]],T.jugar);const a=abiertos(j);$('k-n').hidden=a<2;
  $('k-n').innerHTML='<span>'+T.niveles+'</span>'+[1,2,3].slice(0,a).map(i=>`<button data-n="${i}" aria-label="${T.niveles} ${i}" aria-pressed="${i===n}">${i}</button>`).join('')}
$('k-n').onclick=e=>{const n=+e.target.dataset?.n;if(n){presenta(S.j,n);$('k-n').querySelector(`[data-n="${n}"]`).focus()}};
function entra(j){SON.sigue();SON.fx('menu');presenta(j,Math.min(elegido[j],abiertos(j)))}
for(const j in JU)$('g-'+j).onclick=()=>entra(j);

/* Tamaño: la pantalla crece todo lo que cabe, en píxeles físicos enteros si hay sitio de sobra */
function mide(){const p=$('pan').getBoundingClientRect(),r=devicePixelRatio||1;let e=Math.min(p.width/AN,p.height/AL);const ent=Math.floor(e*r)/r;if(ent/e>.93)e=ent;$('tele').style.width=AN*e+'px';$('tele').style.height=AL*e+'px'}
const ro=new ResizeObserver(()=>{if(S)mide()});ro.observe($('pan'));

/* Mandos: teclado y dedos se suman */
const TE={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',Space:'A',KeyZ:'A',KeyX:'A'};
function junta(){for(const q of'lrudA'){const v=(tec[q]||dedo[q])?1:0;if(v&&!k[q]){if(q==='A')k.a=1;else k['p'+q]=1}k[q]=v}for(const q of'lrud')$('cruz').querySelector('.'+q).classList.toggle('on',!!k[q]);$('salta').classList.toggle('on',!!k.A)}
function suelta(){for(const q in tec)tec[q]=0;for(const q in dedo)dedo[q]=0;junta();k.a=0;k.dx=0;for(const q of'lrud')k['p'+q]=0}
addEventListener('keydown',e=>{if(!S||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='KeyM'){SON.cambia();icono();return}if((e.code==='KeyP'||e.code==='Escape')&&!e.repeat){pausa(!pau);return}
  if(!$('capa').hidden)return;let q=TE[e.code];if(!q)return;if(e.target.closest?.('.bar')&&e.code==='Space')return;e.preventDefault();if(S.j==='mate'&&q==='u')q='A';if(!e.repeat){tec[q]=1;junta()}});
addEventListener('keyup',e=>{let q=TE[e.code];if(!q)return;if(S?.j==='mate'&&q==='u')q='A';tec[q]=0;junta()});
const cruz=$('cruz');let dc=null;
const mira=e=>{const r=cruz.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,ax=Math.abs(x),ay=Math.abs(y),dos=S?.j==='mate',c=dos?0:8,o=J?.mando==='cruz'?1:.6;/* en las cruces sin salto manda solo el eje mayor */
  dedo.l=x<-c&&(dos||ax>ay*o);dedo.r=x>c&&(dos||ax>ay*o);dedo.u=!dos&&y<-c&&ay>ax*o;dedo.d=!dos&&y>c&&ay>ax*o;junta()};
cruz.addEventListener('pointerdown',e=>{e.preventDefault();dc=e.pointerId;try{cruz.setPointerCapture(dc)}catch(x){}mira(e)});
cruz.addEventListener('pointermove',e=>{if(e.pointerId===dc)mira(e)});
for(const t of['pointerup','pointercancel','lostpointercapture'])cruz.addEventListener(t,e=>{if(e.pointerId!==dc)return;dc=null;dedo.l=dedo.r=dedo.u=dedo.d=0;junta()});
/* Raqueta: el dedo la arrastra desde cualquier sitio de la pantalla; con ratón, sigue al puntero */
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
function avanza(){const n=S.nivel,v=S.vuelta,f=S.fase;J.paso(S,k,ev);k.a=0;k.dx=0;for(const q of'lrud')k['p'+q]=0;
  if((S.nivel!==n||S.vuelta!==v)&&S.vuelta===1&&S.nivel>abiertos(S.j))guarda('recre-nivel-'+S.j,S.nivel);if(f!==S.fase&&S.fase==='listo')SON.musica(S.j)}
function bucle(t){requestAnimationFrame(bucle);if(!S){if(!quieto.matches)cartel(t);return}if(!pau&&S.fase!=='fin'){if(ant)resto+=Math.min(100,t-ant);ant=t;let i=0;while(resto>=16.6&&i++<6){resto-=16.667;avanza();if(S.fase==='fin')break}}J.pinta(S,g,T)}
/* Si se publica una versión nueva a mitad de partida, se retoma en pausa */
const ini=d=>{menu();const s=d&&d.s;if(s&&JU[s.j]&&s.fase!=='fin'){abre(s.j,1,s);pausa(true)}else if(en&&JU[en[1]])presenta(en[1],abiertos(en[1]));requestAnimationFrame(bucle)};
const h=window.claude?.hot;h?.snapshot?.(()=>({s:S}));if(h?.ready)h.ready(ini);else ini(h?.data);
window.RECRE={get S(){return S},avanza,k,pinta:()=>J.pinta(S,g,T)};
}
