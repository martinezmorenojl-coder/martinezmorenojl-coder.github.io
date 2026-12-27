/* ---------- Camino al gong: correr y saltar hasta el escenario ----------
   Casillas de 16 px, 16 filas. s: suelos [desde, hasta, fila]; c: altavoces [columna, altura]; b: filas de cajas [columna, fila, 'texto'],
   L ladrillo, P caja con nota, D caja con púa de oro, V caja con vida, S bloque fijo; m: notas [columna, fila, cuántas]; e: rivales [columna, tipo];
   sax: altavoces con saxofón dentro; pl: plataformas móviles [columna, fila, ancho, recorrido en x, recorrido en y, periodo]; fin: columna del gong. */
const GIRA_NIVELES=[
  {s:[[0,31,14],[34,56,14],[59,70,12],[73,98,14],[101,124,14],[127,172,14]],
   c:[[20,2],[41,3],[52,2],[80,3],[92,2],[112,2]],sax:[80],
   b:[[8,10,'P'],[12,10,'LDL'],[13,6,'PP'],[25,10,'PLP'],[36,10,'LP'],[46,10,'LLPL'],[47,6,'V'],[62,8,'PPP'],[75,10,'LP'],[85,10,'LDLL'],[86,6,'PLP'],[104,10,'LPL'],[117,10,'PP'],[131,10,'LPL']],
   m:[[16,12,3],[20,9,2],[30,9,5],[41,8,2],[55,9,5],[64,11,4],[70,9,3],[80,8,2],[97,9,5],[106,12,4],[123,9,5],[134,12,5]],
   e:[[17,'p'],[27,'p'],[38,'p'],[48,'p'],[50,'p'],[64,'p'],[77,'p'],[88,'z'],[95,'p'],[104,'p'],[109,'p'],[119,'z'],[131,'p'],[134,'p']],
   pl:[],medio:74,fin:154},
  {s:[[0,14,14],[17,28,12],[31,44,13],[47,57,11],[60,68,9],[80,92,13],[95,104,11],[107,117,13],[128,138,12],[141,174,14]],
   c:[[22,2],[37,3],[52,2],[86,3],[112,2],[132,2]],sax:[37,86],
   b:[[6,10,'PLP'],[19,8,'P'],[32,9,'LDL'],[41,9,'PP'],[48,7,'LP'],[62,5,'PVP'],[82,9,'LPL'],[97,7,'LPLL'],[108,9,'LD'],[134,8,'PLP'],[144,10,'PLLP']],
   m:[[8,12,4],[13,9,4],[22,8,2],[28,8,3],[44,8,3],[57,6,3],[63,8,4],[69,8,2],[76,9,3],[92,8,3],[104,7,3],[117,9,2],[125,8,3],[138,8,3],[146,12,4]],
   e:[[11,'p'],[25,'p'],[33,'p'],[42,'z'],[49,'p'],[55,'p'],[65,'z'],[83,'p'],[90,'p'],[98,'p'],[102,'z'],[109,'p'],[115,'p'],[130,'p'],[136,'z'],[144,'p']],
   pl:[[71,10,3,2.2,0,250],[76,11,3,0,2,230],[120,11,3,2.6,0,260]],medio:81,fin:162},
  {s:[[0,24,14],[27,38,14],[42,49,12],[52,58,10],[61,64,8],[68,92,14],[95,101,14],[104,109,12],[112,117,10],[129,149,14],[152,188,14]],
   c:[[10,2],[18,3],[32,3],[74,2],[84,3],[134,3],[143,2]],sax:[18,32,84,134],
   b:[[5,10,'LDL'],[13,10,'PLP'],[28,10,'PL'],[43,8,'PPP'],[53,6,'LPL'],[70,10,'LPL'],[78,10,'LPDL'],[79,6,'LVL'],[88,10,'PP'],[96,10,'LLP'],[130,10,'LP'],[138,10,'LDL'],[155,10,'PLPL']],
   m:[[7,12,3],[18,8,2],[24,9,3],[32,8,2],[38,9,4],[49,7,3],[58,5,3],[65,9,3],[75,9,1],[92,9,3],[101,9,3],[109,7,3],[118,8,3],[125,8,3],[134,8,2],[149,9,3],[158,12,4]],
   e:[[15,'p'],[21,'p'],[23,'p'],[29,'z'],[36,'p'],[45,'z'],[55,'p'],[71,'p'],[78,'p'],[80,'z'],[88,'p'],[90,'p'],[98,'z'],[106,'p'],[114,'p'],[131,'p'],[138,'z'],[141,'p'],[147,'p'],[155,'p'],[158,'z']],
   pl:[[119,10,3,0,2.2,240],[124,11,3,0,-2.2,240]],medio:70,fin:174}];
const SOL='#CLPDVSX',ESCALA=['c5','e5','g5','c6','e6','g6','c7','g6','e6','c6','g5','e5'];/* las notas seguidas suben y bajan por el acorde */

const Gira={id:'gira',niveles:GIRA_NIVELES.length,
nueva(nivel=1){const S={j:'gira',nivel,vuelta:1,puntos:0,vidas:3,sem:7,not:0,gran:0,medio:0};this.monta(S);return S},
ancho:N=>N.fin+13,
monta(S){const N=GIRA_NIVELES[S.nivel-1],A=this.ancho(N),m=Array.from({length:16},()=>Array(A).fill('.'));
  for(const[a,b,f]of N.s)for(let x=a;x<=Math.min(b-1,A-1);x++)for(let y=f;y<16;y++)m[y][x]='#';
  const sue=x=>{for(let y=0;y<16;y++)if(m[y][x]==='#')return y;return 16};
  /* Escalera final de cinco peldaños */
  const e0=N.fin-13;for(let i=0;i<7;i++)for(let y=0;y<Math.min(5,i+1);y++)m[13-y][e0+i]='S';
  const ene=[];
  for(const[x,h]of N.c){const y=sue(x);for(let i=1;i<=h;i++)m[y-i][x]=m[y-i][x+1]='C';if(N.sax.includes(x))ene.push({q:'m',x:x*16+16,y:(y-h)*16,b:(y-h)*16,t:x*7%180})}
  for(const[x,y,s]of N.b)[...s].forEach((c,i)=>{if(c!==' ')m[y][x+i]=c});
  for(const[x,y,n]of N.m)for(let i=0;i<n;i++)if(m[y][x+i]==='.')m[y][x+i]='o';
  for(const[x,q]of N.e)ene.push({q,x:x*16+8,y:sue(x)*16,vx:0,vy:0,on:0,t:0});
  const x0=S.medio?N.medio*16+8:40;
  Object.assign(S,{fase:'listo',ft:90,t:0,tiempo:200,m:m.map(f=>f.join('')),en:ene.filter(e=>!S.medio||e.x>x0+60),it:[],pops:[],tro:[],sal:{},
    pl:N.pl.map(([x,y,w,dx,dy,per])=>({x0:x*16,y0:y*16,x:x*16,y:y*16,w:w*16,dx:dx*16,dy:dy*16,per})),
    p:{x:x0,y:sue(x0>>4)*16,vx:0,vy:0,sue:1,pl:-1,dir:1,an:0,coy:0,buf:0,inv:0,sub:0},cam:Math.max(0,x0-90)})},
cel(S,x,y){const c=Math.floor(x/16),f=Math.floor(y/16);if(c<0)return'S';if(f<0||f>15||c>=S.m[0].length)return'.';return S.m[f][c]},
sol(S,x,y){return SOL.includes(this.cel(S,x,y))},
pone(S,c,f,q){S.m[f]=S.m[f].slice(0,c)+q+S.m[f].slice(c+1)},
suma(S,n,x,y,ev){S.puntos+=n;if(x!==undefined)S.pops.push({x,y,s:String(n),t:45})},
nota(S,ev){S.not++;S.puntos+=50;S.esc=S.t-(S.ult??-99)<50?(S.esc+1)%ESCALA.length:0;S.ult=S.t;ev('nota:'+ESCALA[S.esc]);if(S.not%50===0){S.vidas++;ev('vida')}},
golpea(S,c,f,ev){const q=S.m[f]?.[c];if(!q)return;const x=c*16+8,y=f*16;
  if('PDV'.includes(q)){this.pone(S,c,f,'X');S.sal[c+','+f]=10;if(q==='P'){this.nota(S,ev);S.tro.push({q:'b',x,y,vx:0,vy:-3.4,t:26})}else{S.it.push({q,x,y:y+4,vx:.7,vy:0,sale:20});ev('caja')}}
  else if(q==='L'){if(S.gran){this.pone(S,c,f,'.');for(const a of[-1,1])for(const b of[-3,-4.5])S.tro.push({q:'l',x:x+a*4,y:y+8,vx:a*1.2,vy:b,t:60});S.puntos+=20;ev('rompe')}else{S.sal[c+','+f]=10;ev('caja')}}
  else if(q!=='.')ev('caja');
  for(const e of S.en)if(e.on&&e.q!=='m'&&Math.abs(e.x-x)<14&&Math.abs(e.y-y)<3){e.fuera=1;S.tro.push({q:e.q,x:e.x,y:e.y,vx:1,vy:-3,t:80});this.suma(S,100,e.x,e.y-16)}},
/* Mueve un cuerpo de media anchura w y altura h con choque de casillas; devuelve si pisa y si choca de lado */
mueve(S,o,w,h){const r={};o.x+=o.vx;const L=o.vx<0?-1:1;
  if(o.vx)for(const a of[1,h/2,h-1])if(this.sol(S,o.x+L*w,o.y-a)){const c=Math.floor((o.x+L*w)/16);o.x=L>0?c*16-w-.01:c*16+16+w+.01;r.lado=1;break}
  o.y+=o.vy;
  if(o.vy>=0){for(const a of[-w+1,w-1])if(this.sol(S,o.x+a,o.y)&&o.y-Math.floor(o.y/16)*16<=o.vy+1){o.y=Math.floor(o.y/16)*16;r.pisa=1;break}}
  else for(const a of[0,-w+1,w-1])if(this.sol(S,o.x+a,o.y-h)){const f=Math.floor((o.y-h)/16);r.techo=[Math.floor((o.x+a)/16),f];o.y=f*16+16+h;break}
  return r},
paso(S,k,ev){const N=GIRA_NIVELES[S.nivel-1],p=S.p,dif=S.vuelta-1;S.t++;
  for(const o of S.pops)o.t--;S.pops=S.pops.filter(o=>o.t>0);
  for(const o of S.tro){o.t--;o.x+=o.vx;o.y+=o.vy;o.vy+=.25}S.tro=S.tro.filter(o=>o.t>0);
  for(const q in S.sal)if(--S.sal[q]<=0)delete S.sal[q];
  if(S.fase==='listo'){if(--S.ft<=0)S.fase='juego';return}
  if(S.fase==='muere'){if(S.ft<90){p.vy+=.2;p.y+=p.vy}if(--S.ft<=0){S.vidas--;S.gran=0;if(S.vidas<=0){S.fase='fin';ev('fin')}else this.monta(S)}return}
  if(S.fase==='gong'){const rx=N.fin*16-14,ry=112;S.ft--;if(S.ft>150){const a=(180-S.ft)/30;p.x=S.sx+(rx-8-S.sx)*a;p.y=S.sy+(ry+20-S.sy)*a-Math.sin(a*Math.PI)*24}else if(S.ft===150){ev('gong')}
    else if(S.ft<100)p.y=Math.min(224,p.y+3);
    if(S.ft<90&&S.tiempo>0){const n=Math.min(4,S.tiempo);S.tiempo-=n;S.puntos+=n*10}
    if(S.ft<=0){S.medio=0;S.puntos+=S.tiempo*10;if(S.nivel===GIRA_NIVELES.length){S.nivel=1;S.vuelta++}else S.nivel++;this.monta(S)}return}
  if(S.fase!=='juego')return;
  if(S.t%40===0&&--S.tiempo<=0){S.tiempo=0;return this.muere(S,ev)}
  for(const q of S.pl){const f=Math.sin(S.t*2*Math.PI/q.per),x=q.x,y=q.y;q.x=q.x0+q.dx*f;q.y=q.y0+q.dy*f;q.mx=q.x-x;q.my=q.y-y}
  /* Jugador */
  const mx=(k.r?1:0)-(k.l?1:0);if(mx){p.vx+=mx*(p.sue?.11:.09);p.dir=mx;if(p.sue&&p.vx*mx<0)p.vx*=.86}else p.vx*=p.sue?.84:.97;
  p.vx=Math.max(-2,Math.min(2,p.vx));if(Math.abs(p.vx)<.05)p.vx=0;p.an+=Math.abs(p.vx);
  if(p.pl>=0){const q=S.pl[p.pl];p.x+=q.mx;p.y+=q.my}
  p.buf=k.a?7:Math.max(0,p.buf-1);p.coy=p.sue?6:Math.max(0,p.coy-1);if(p.inv)p.inv--;
  if(p.buf&&p.coy){p.vy=-5.4;p.sue=0;p.pl=-1;p.coy=p.buf=0;p.sub=1;ev('salto')}
  if(p.vy>=0)p.sub=0;p.vy=Math.min(5.5,p.vy+(p.sub&&k.A?.2:p.vy<0?.5:.36));
  const y0=p.y,r=this.mueve(S,p,5,22);if(r.lado)p.vx=0;p.sue=0;
  if(p.vy>=0){p.pl=-1;S.pl.forEach((q,i)=>{if(p.x>q.x-4&&p.x<q.x+q.w+4&&y0<=q.y+3&&p.y>=q.y-1){p.y=q.y;p.pl=i;p.sue=1;p.vy=0}});if(r.pisa){p.sue=1;p.vy=0;p.pl=-1}}
  if(r.techo){p.vy=.5;p.sub=0;this.golpea(S,...r.techo,ev)}
  if(p.x<6)p.x=6;if(p.y>AL+30)return this.muere(S,ev,1);
  for(const[a,b]of[[0,4],[0,18],[-5,11],[5,11]]){const c=Math.floor((p.x+a)/16),f=Math.floor((p.y-b)/16);if(S.m[f]?.[c]==='o'){this.pone(S,c,f,'.');this.nota(S,ev)}}
  if(!S.medio&&p.x>N.medio*16){S.medio=1;S.pops.push({x:p.x,y:p.y-30,s:'medio',t:80});ev('punto')}
  S.cam=Math.max(0,Math.min(S.m[0].length*16-AN,Math.max(S.cam-(S.cam>p.x-70?3:0),Math.min(S.cam+3.5,p.x-92+p.dir*0))));
  /* Gong */
  if(p.x>N.fin*16-26){const alto=224-p.y,m=p.y<=140;S.fase='gong';S.ft=180;S.sx=p.x;S.sy=p.y;p.dir=1;S.gr=m;this.suma(S,m?5000:Math.max(500,Math.round(alto/8)*200),p.x,p.y-30);ev('salto');return}
  /* Objetos */
  for(const o of S.it){if(o.sale){o.sale--;o.y-=.2;if(!o.sale)o.y=Math.round((o.y)/16)*16;continue}o.vy=Math.min(4,o.vy+.25);const v=o.vx,q=this.mueve(S,o,5,12);if(q.lado)o.vx=-v;if(q.pisa)o.vy=0;
    if(Math.abs(o.x-p.x)<11&&o.y>p.y-26&&o.y-12<p.y){o.fuera=1;if(o.q==='V'){S.vidas++;S.pops.push({x:o.x,y:o.y-20,s:'+1',t:60});ev('vida')}else{S.gran=1;this.suma(S,500,o.x,o.y-20);ev('regalo')}}if(o.y>AL+20)o.fuera=1}
  S.it=S.it.filter(o=>!o.fuera);
  /* Rivales */
  for(const e of S.en){
    if(e.q==='m'){const c=e.t%190;if(!(c===0&&Math.abs(e.x-p.x)<30))e.t++;const a=c<80?0:c<96?(c-80)/16:c<160?1:c<176?1-(c-160)/16:0;e.a=a;if(a>.4&&Math.abs(e.x-p.x)<10&&p.y>e.b-a*18&&p.y-22<e.b)this.dano(S,ev);if(S.fase!=='juego')return;continue}
    if(!e.on){if(e.x<S.cam+AN+24)e.on=1;else continue}
    e.t++;if(e.q==='p')e.vx=e.vx||-(.5+dif*.15);else{if(e.pi){e.vx=0;if(++e.pi>26){e.pi=0;e.vy=-4.4;e.vx=(p.x<e.x?-1:1)*(.7+dif*.15)}}}
    e.vy=Math.min(5,e.vy+.25);const v=e.vx,q=this.mueve(S,e,6,12);if(q.lado)e.vx=e.q==='p'?-v:0;if(q.pisa){e.vy=0;if(e.q==='z'&&!e.pi)e.pi=1;if(e.q==='p'&&!this.sol(S,e.x+Math.sign(e.vx)*7,e.y+4))e.vx*=-1}
    if(e.y>AL+20){e.fuera=1;continue}
    if(Math.abs(e.x-p.x)<11&&p.y>e.y-14&&p.y-22<e.y){
      if(p.vy>0&&y0<=e.y-4){e.fuera=1;S.tro.push({q:e.q+'X',x:e.x,y:e.y,vx:0,vy:-.25,t:24});p.vy=k.A?-5:-3.6;p.sub=1;p.y=e.y-14;p.cad=(p.cad||0)+1;this.suma(S,100*p.cad,e.x,e.y-16);ev('pisa')}
      else{this.dano(S,ev);if(S.fase!=='juego')return}}}
  if(p.sue)p.cad=0;S.en=S.en.filter(e=>!e.fuera&&e.x>S.cam-80);
},
dano(S,ev){if(S.p.inv)return;if(S.gran){S.gran=0;S.p.inv=110;ev('pito')}else this.muere(S,ev)},
muere(S,ev,cae){S.fase='muere';S.ft=cae?70:120;S.p.vy=-4.5;ev('muere')},

/* ---------- Dibujo ---------- */
fondo(n){if(this.f?.[n])return this.f[n];const W=448,c=lienzo(W,AL),g=c.getContext('2d'),S={sem:31+n*9},z=(a,b)=>a+Math.floor(azar(S)*(b-a));
  if(n===0){/* Barrio al amanecer, con tiendas de música */
    ['#f7a8a0','#fbc0a4','#fdd8b0','#feeac6'].forEach((q,i)=>rec(g,q,0,i*52,W,AL));rec(g,'#fff6e4',84,56,24,24);rec(g,'#fff6e4',88,52,16,32);rec(g,'#fff6e4',80,60,32,16);
    for(let x=0;x<W;x+=z(28,42)){const h=z(80,140);rec(g,'#e79a92',x,AL-h-30,z(26,40),h+30)}
    for(let x=0,i=0;x<W-20;i++){const w=Math.min(W-x,z(52,74)),h=z(76,118),q=['#5b8f9c','#c8736a','#d9a05a','#7a7fa8'][i%4],o=['#457582','#a85a54','#b98242','#62678e'][i%4];rec(g,q,x,AL-h,w-3,h);rec(g,o,x-1,AL-h-3,w-1,5);
      for(let a=x+7;a<x+w-14;a+=14)for(let b=AL-h+10;b<AL-62;b+=18){rec(g,o,a-1,b-1,9,12);rec(g,azar(S)<.4?'#fff0c0':'#3f5468',a,b,7,10)}
      for(let a=x+2;a<x+w-6;a+=6)rec(g,(a-x)%12<6?'#fff6e4':'#e8402c',a,AL-56,6,8);rec(g,'#3f3048',x+4,AL-48,w-11,30);
      if(i%2)pon(g,D.guit,x+w/2,AL-36);else{rec(g,'#fff6e4',x+w/2-7,AL-47,14,14);pon(g,D.disco[0],x+w/2,AL-34)}x+=w}}
  if(n===1){/* Avenida de teatros, de noche */
    ['#1c1f4a','#2a2a5e','#403470','#5b3f7c'].forEach((q,i)=>rec(g,q,0,i*50,W,AL));for(let i=0;i<46;i++)rec(g,'#c9c4e6',azar(S)*W,24+azar(S)*90,1,1);rec(g,'#fff6e4',350,40,16,20);rec(g,'#fff6e4',348,42,20,16);rec(g,'#1c1f4a',345,38,14,16);
    for(let x=0;x<W;x+=z(30,44)){const h=z(90,150);rec(g,'#332a5c',x,AL-h-20,z(28,42),h+20)}
    const ro=['OPERA','JAZZ','SHOW','TANGO','ROCK','SWING','GALA'];
    for(let x=0,i=0;x<W-20&&i<7;i++){const w=i===6?W-x:64,h=z(84,120);rec(g,['#251e47','#2b2350'][i%2],x,AL-h,w-2,h);for(let a=x+6;a<x+w-10;a+=11)for(let b=AL-h+34;b<AL-20;b+=15)rec(g,azar(S)<.45?'#f7c25c':'#3a3168',a,b,6,8);
      const L=ro[i].length*8+8,q=['#ff5d73','#7fd6ee','#ffd23e'][i%3],X=x+Math.floor((w-L)/2);rec(g,'#15102c',X,AL-h+4,L,20);for(let a=X;a<X+L;a+=4){rec(g,q,a,AL-h+4,2,2);rec(g,q,a+2,AL-h+22,2,2)}texto(g,ro[i],X+4,AL-h+8,q);x+=w}}
  if(n===2){/* Sala del gran teatro: palcos y telón */
    rec(g,'#4a1622',0,0,W,AL);for(let x=0;x<W;x+=8)rec(g,['#6e1c2a','#7f2332','#8f2b3a','#7f2332'][x/8%4],x,23,8,AL);
    for(let x=0;x<W;x+=56){for(let i=0;i<28;i++)rec(g,i%6<3?'#a8323f':'#8f2836',x+i*2,23,2,22+Math.sin(i/27*Math.PI)*16);rec(g,'#d8911c',x+4,44,48,2)}
    for(let y=92;y<230;y+=56)for(let x=8;x<W;x+=75){rec(g,'#2c0d18',x,y,58,34);rec(g,'#3a1220',x+4,y-6,50,6);for(let i=0;i<4;i++){const q=['#c98457','#f2b98a','#8a5230'][z(0,3)],b=['#33456e','#5a4a72','#37655a','#7a5a34'][z(0,4)];rec(g,q,x+7+i*12,y+10,7,7);rec(g,b,x+5+i*12,y+17,11,12)}
      rec(g,'#b97a24',x-2,y+27,62,11);rec(g,'#e0a83e',x-2,y+27,62,2);for(let i=0;i<5;i++)rec(g,'#8a5618',x+4+i*12,y+31,6,4)}}
  (this.f??=[])[n]=c;return c},
casilla(g,q,x,y,n,S,c,f){
  if(q==='#'){const top=S.m[f-1]?.[c]!=='#';const a=[['#8a8296','#6b6278','#554c62'],['#e25f7c','#7a3a62','#5e2b4e'],['#f0b45c','#b8742e','#96591f']][n];
    rec(g,a[1],x,y,16,16);if(n===2){rec(g,a[2],x,y+7,16,1);rec(g,a[2],x+(f%2?4:12),y,1,16)}else{rec(g,a[2],x,y+7,16,1);rec(g,a[2],x,y+15,16,1);rec(g,a[2],x+3,y,1,7);rec(g,a[2],x+11,y+8,1,7)}
    if(top){rec(g,a[0],x,y,16,5);rec(g,'w',x,y,16,1);rec(g,a[2],x,y+5,16,1)}
    if(S.m[f][c-1]!=='#')rec(g,a[2],x,y,1,16);if(S.m[f][c+1]!=='#'&&c<S.m[0].length-1)rec(g,a[2],x+15,y,1,16)}
  else if(q==='C'){/* altavoz de dos casillas de ancho */const iz=S.m[f][c-1]!=='C'||(S.m[f][c-2]==='C'&&S.m[f][c-3]!=='C'),arr=S.m[f-1][c]!=='C',X=iz?x:x-16,v=(S.t>>3)%4===0?1:0;
    g.save();g.beginPath();g.rect(x,y,16,16);g.clip();rec(g,'k',X,y,32,16);rec(g,'M',X+1,y,30,16);rec(g,'k',X+1,y+15,30,1);
    for(const[a,q]of[[13,'k'],[11-v,'m'],[8-v,'k'],[4,'m']]){rec(g,q,X+16-a,y+8-Math.min(7,a*.45),a*2,Math.min(7,a*.45)*2);rec(g,q,X+16-a*.7,y+8-Math.min(7,a*.6),a*1.4,Math.min(7,a*.6)*2)}
    if(arr){rec(g,'k',X,y,32,3);rec(g,'w',X,y,32,1)}g.restore()}
  else if(q==='L'){rec(g,'k',x,y,16,16);for(const[a,b,w]of[[0,0,7],[8,0,7],[0,5,3],[4,5,7],[12,5,4],[0,10,7],[8,10,7]]){rec(g,['#c8574a','#3f7fb8','#2f8a86'][n],x+a,y+b,w,4);rec(g,['#ee8a72','#7fc4ea','#7fd0c4'][n],x+a,y+b,w,1)}}
  else if('PDV'.includes(q)){rec(g,'k',x,y,16,16);rec(g,'y',x+1,y+1,14,14);rec(g,'Y',x+1,y+13,14,2);rec(g,'Y',x+13,y+1,2,14);rec(g,'r',x+6,y+3,6,2);rec(g,'r',x+6,y+3,2,8);rec(g,'r',x+11,y+3,1,6);rec(g,'r',x+4,y+9,4,3);rec(g,'r',x+9,y+8,3,2);if((S.t>>4)%4===0)rec(g,'w',x+2,y+2,3,1)}
  else if(q==='X'){rec(g,'k',x,y,16,16);rec(g,'M',x+1,y+1,14,14);rec(g,'m',x+1,y+1,14,1);rec(g,'k',x+3,y+4,10,8)}
  else if(q==='S'){rec(g,'B',x,y,16,16);rec(g,'b',x,y,15,15);rec(g,'c',x,y,15,1);rec(g,'c',x,y,1,15);rec(g,'B',x+4,y+4,8,8);rec(g,'b',x+5,y+5,7,7)}
  else if(q==='o')pon(g,D.nota,x+8,y+13+((S.t>>4)+c)%2)},
/* Gong colgado de su marco; x es el centro del marco y v lo que vibra */
gong(g,x,v){for(const a of[-30,26]){rec(g,'k',x+a-1,70,8,154);rec(g,'r',x+a,71,6,152);rec(g,'R',x+a+4,71,2,152);rec(g,'k',x+a-4,216,14,8);rec(g,'y',x+a-3,217,12,6)}
  rec(g,'k',x-38,62,82,11);rec(g,'r',x-37,63,80,8);rec(g,'y',x-37,63,80,2);const X=x+3+v;rec(g,'w',X-12,72,1,10);rec(g,'w',X+12,72,1,10);
  for(const[r,q]of[[24,'k'],[23,'Y'],[20,'y'],[13,'Y'],[11,'y'],[5,'w']])for(let y=-r;y<=r;y++){const a=Math.round(Math.sqrt(r*r-y*y));rec(g,q,X-a,102+y,a*2,1)}},
pinta(S,g,T){const N=GIRA_NIVELES[S.nivel-1],n=S.nivel-1,p=S.p,t=S.t,cam=Math.round(S.cam),bg=this.fondo(n),o=-Math.round(cam*.35)%448;
  g.drawImage(bg,o,0);g.drawImage(bg,o+448,0);g.save();g.translate(-cam,0);
  const mx=N.medio*16;rec(g,'w',mx,sueloDe(S,N.medio)-40,2,40);rec(g,S.medio?'y':'m',mx+2,sueloDe(S,N.medio)-40+(S.medio&&t%30<15?1:0),18,11);
  for(const e of S.en)if(e.q==='m'&&e.a>0){g.save();g.beginPath();g.rect(e.x-20,0,40,e.b);g.clip();pon(g,D.sax,e.x,e.b+20-e.a*20);g.restore()}
  this.gong(g,N.fin*16+12,S.fase==='gong'&&S.ft<=150&&S.ft>60?(t%4<2?-2:2):0);
  for(const i of S.it)pon(g,i.q==='V'?D.caraR:D.pua,i.x,i.y);
  for(let c=cam>>4;c<=(cam+AN)>>4;c++)for(let f=0;f<16;f++){const q=S.m[f][c];if(q&&q!=='.'){const s=S.sal[c+','+f];this.casilla(g,q,c*16,f*16-(s?(s>5?10-s:s):0),n,S,c,f)}}
  for(const q of S.pl){rec(g,'k',q.x-1,q.y-1,q.w+2,10);rec(g,'w',q.x,q.y,q.w,8);rec(g,'r',q.x,q.y+6,q.w,2);rec(g,'r',q.x+q.w/2-6,q.y+2,12,1);rec(g,'k',q.x+4,q.y+9,3,3);rec(g,'k',q.x+q.w-7,q.y+9,3,3)}
  for(const e of S.en){if(e.q==='p'){pon(g,D.metro[(e.t>>3)&1],e.x,e.y,e.vx>0);const a=Math.sin(e.t*.12);for(let i=0;i<11;i++)rec(g,'r',e.x+a*i*.6,e.y-5-i,1,1);rec(g,'k',e.x+a*5-1,e.y-14,3,3)}if(e.q==='z')pon(g,e.pi>14?D.acorB:D.acor,e.x,e.y,e.vx<0||(!e.vx&&p.x<e.x))}
  for(const o of S.tro){if(o.q==='b')pon(g,D.nota,o.x,o.y);else if(o.q==='l')rec(g,'r',o.x-3,o.y-3,6,5);else if(o.q==='pX')pon(g,D.metroX,o.x,o.y);else if(o.q==='zX')pon(g,D.acorX,o.x,o.y);else pon(g,o.q==='p'?D.metro[0]:D.acor,o.x,o.y)}
  /* Quien juega lleva la guitarra a la espalda al correr y la levanta al saltar */
  const J=S.gran?D.R:D.r;let d=J.q,arr=0;
  if(S.fase==='muere')d=D.r.m;else if(S.fase==='gong'){d=J.s;arr=1;if(S.ft<=150&&p.y>=224){d=J[t%30<15?'s':'q'];arr=t%30<15}}
  else if(!p.sue){d=J.s;arr=1}else if(Math.abs(p.vx)>.2)d=J[['a','b'][Math.floor(p.an/9)&1]];
  if(!(p.inv&&t%8<4)){pon(g,d,p.x,p.y,p.dir<0);if(S.fase!=='muere')pon(g,S.gran?D.guitO:D.guit,p.x+p.dir*(arr?6:2),p.y-(arr?18:6),p.dir<0)}
  if(S.fase==='gong'&&S.ft<150){for(let i=0;S.ft>60&&i<18;i++)rec(g,'yrwcl'[i%5],N.fin*16-60+(i*37%130),70+((i*53+(150-S.ft)*2)%150),2,3);if(S.ft>110)for(let i=0;i<12;i++){const a=i*Math.PI/6,q=26+(150-S.ft);rec(g,'w',N.fin*16+15+Math.cos(a)*q,102+Math.sin(a)*q,3,3)}}
  for(const o of S.pops)rotulo(g,o.s==='medio'?T.medio:o.s,Math.max(cam+40,Math.min(cam+184,o.x)),o.y-(45-Math.min(45,o.t))/4,'y');
  g.restore();
  rec(g,'k',0,0,AN,23);texto(g,String(S.puntos).padStart(6,'0'),4,0,'w');texto(g,T.nivel+' '+((S.vuelta-1)*3+S.nivel),112,0,'y',1);for(let i=0;i<Math.min(S.vidas,5);i++)pon(g,D.caraR,214-i*13,11);
  pon(g,D.nota,10,21);texto(g,S.not,18,11,'w');texto(g,T.tiempo+' '+S.tiempo,220,11,S.tiempo<40&&t%20<10?'r':'c',2);
  if(S.fase==='listo'){rec(g,'k',0,110,AN,36);texto(g,T.gira[n],112,115,'y',1);texto(g,T.giraSub[n],112,129,'w',1)}
  if(S.fase==='gong'&&S.ft<140){rec(g,'k',0,30,AN,22);texto(g,S.nivel===3?T.campeon:S.gr?T.gong:T.toque,112,35,'y',1)}
}};
const sueloDe=(S,c)=>{for(let y=0;y<16;y++)if(S.m[y][c]==='#')return y*16;return 224};
