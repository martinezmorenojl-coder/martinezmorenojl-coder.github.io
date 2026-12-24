/* ---------- Camino al mate: correr y saltar hasta la canasta ----------
   Casillas de 16 px, 16 filas. s: suelos [desde, hasta, fila]; c: cubos [columna, altura]; b: filas de cajas [columna, fila, 'texto'],
   L ladrillo, P caja con balón, D caja con bebida, V caja con vida, S bloque fijo; m: balones [columna, fila, cuántos]; e: rivales [columna, tipo];
   pl: plataformas móviles [columna, fila, ancho, recorrido en x, recorrido en y, periodo]; fin: columna de la canasta. */
const MATE_NIVELES=[
  {s:[[0,38,14],[40,62,14],[65,88,14],[91,112,14],[114,170,14]],
   c:[[24,2],[32,3],[50,2],[74,3],[97,2],[122,2]],mano:[74],
   b:[[9,10,'P'],[13,10,'LPLDL'],[15,6,'P'],[42,10,'LLPL'],[54,10,'P P P'],[56,6,'V'],[67,10,'LDL'],[80,10,'LLLL'],[82,6,'LPPL'],[101,10,'PLP'],[116,10,'LPL']],
   m:[[18,12,4],[27,9,3],[35,10,2],[38,9,2],[45,8,4],[62,9,3],[88,9,3],[92,12,4],[104,8,4],[112,9,2],[128,12,5]],
   e:[[17,'p'],[29,'p'],[44,'p'],[47,'p'],[58,'p'],[70,'p'],[79,'z'],[85,'p'],[94,'p'],[104,'p'],[107,'p'],[119,'z'],[130,'p'],[133,'p']],
   pl:[],medio:66,fin:152},
  {s:[[0,16,14],[19,30,12],[33,42,10],[45,58,13],[66,76,13],[79,88,11],[91,98,9],[108,122,13],[125,134,11],[137,176,14]],
   c:[[24,2],[51,2],[71,3],[113,2],[118,3]],mano:[51,118],
   b:[[7,10,'LPL'],[37,6,'PDP'],[47,9,'LPL'],[54,9,'P'],[82,7,'LLPL'],[110,9,'L'],[128,7,'PLD'],[140,10,'LPLPL']],
   m:[[10,12,4],[16,10,3],[20,9,3],[30,8,3],[34,8,2],[59,9,2],[63,9,2],[76,9,3],[88,7,3],[100,7,2],[104,8,2],[122,9,3],[134,9,3],[143,12,5]],
   e:[[12,'p'],[22,'p'],[28,'z'],[36,'p'],[40,'p'],[48,'p'],[56,'z'],[69,'p'],[75,'p'],[84,'p'],[94,'z'],[116,'p'],[121,'z'],[130,'p'],[133,'p'],[142,'p'],[146,'z']],
   pl:[[59,12,3,2.5,0,240],[100,10,3,2.8,0,260]],medio:80,fin:163},
  {s:[[0,20,14],[23,34,14],[38,44,12],[48,54,10],[62,84,14],[87,96,14],[99,103,12],[106,110,10],[120,142,14],[145,186,14]],
   c:[[12,2],[28,3],[68,3],[76,2],[90,3],[126,2],[133,3]],mano:[12,28,68,90,133],
   b:[[5,10,'LDL'],[16,10,'PLP'],[40,8,'PP'],[50,6,'LPL'],[71,10,'LPLD'],[72,6,'LVL'],[80,10,'PP'],[128,10,'LPPL'],[137,10,'LDL'],[149,10,'PLPLP']],
   m:[[8,12,3],[20,9,3],[24,12,3],[34,10,4],[44,8,4],[55,8,2],[59,7,2],[63,12,4],[84,9,3],[96,10,3],[103,8,3],[111,8,2],[117,7,2],[122,12,3],[142,9,3],[152,12,5]],
   e:[[17,'p'],[19,'p'],[26,'z'],[32,'p'],[41,'z'],[51,'p'],[66,'p'],[73,'p'],[75,'z'],[81,'p'],[83,'p'],[94,'z'],[101,'p'],[108,'p'],[123,'z'],[130,'p'],[132,'p'],[139,'z'],[148,'p'],[151,'p'],[155,'z']],
   pl:[[55,10,3,2.2,0,220],[112,9,3,0,2.5,240],[116,9,3,0,-2.5,240]],medio:88,fin:173}];
const SOL='#CLPDVSX';

const Mate={id:'mate',niveles:MATE_NIVELES.length,
nueva(nivel=1){const S={j:'mate',nivel,vuelta:1,puntos:0,vidas:3,sem:7,bal:0,gran:0,medio:0};this.monta(S);return S},
ancho:N=>N.fin+13,
monta(S){const N=MATE_NIVELES[S.nivel-1],A=this.ancho(N),m=Array.from({length:16},()=>Array(A).fill('.'));
  for(const[a,b,f]of N.s)for(let x=a;x<=Math.min(b-1,A-1);x++)for(let y=f;y<16;y++)m[y][x]='#';
  const sue=x=>{for(let y=0;y<16;y++)if(m[y][x]==='#')return y;return 16};
  /* Escalera final de cinco peldaños */
  const e0=N.fin-13;for(let i=0;i<7;i++)for(let y=0;y<Math.min(5,i+1);y++)m[13-y][e0+i]='S';
  const ene=[];
  for(const[x,h]of N.c){const y=sue(x);for(let i=1;i<=h;i++)m[y-i][x]=m[y-i][x+1]='C';if(N.mano.includes(x))ene.push({q:'m',x:x*16+16,y:(y-h)*16,b:(y-h)*16,t:x*7%180})}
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
balon(S,ev){S.bal++;S.puntos+=50;ev('moneda');if(S.bal%50===0){S.vidas++;ev('vida')}},
golpea(S,c,f,ev){const q=S.m[f]?.[c];if(!q)return;const x=c*16+8,y=f*16;
  if('PDV'.includes(q)){this.pone(S,c,f,'X');S.sal[c+','+f]=10;if(q==='P'){this.balon(S,ev);S.tro.push({q:'b',x,y,vx:0,vy:-3.4,t:26})}else{S.it.push({q,x,y:y+4,vx:.7,vy:0,sale:20});ev('caja')}}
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
paso(S,k,ev){const N=MATE_NIVELES[S.nivel-1],p=S.p,dif=S.vuelta-1;S.t++;
  for(const o of S.pops)o.t--;S.pops=S.pops.filter(o=>o.t>0);
  for(const o of S.tro){o.t--;o.x+=o.vx;o.y+=o.vy;o.vy+=.25}S.tro=S.tro.filter(o=>o.t>0);
  for(const q in S.sal)if(--S.sal[q]<=0)delete S.sal[q];
  if(S.fase==='listo'){if(--S.ft<=0)S.fase='juego';return}
  if(S.fase==='muere'){if(S.ft<90){p.vy+=.2;p.y+=p.vy}if(--S.ft<=0){S.vidas--;S.gran=0;if(S.vidas<=0){S.fase='fin';ev('fin')}else this.monta(S)}return}
  if(S.fase==='mate'){const rx=N.fin*16-14,ry=112;S.ft--;if(S.ft>150){const a=(180-S.ft)/30;p.x=S.sx+(rx-8-S.sx)*a;p.y=S.sy+(ry+20-S.sy)*a-Math.sin(a*Math.PI)*24}else if(S.ft===150){ev('mate')}
    else if(S.ft<100)p.y=Math.min(224,p.y+3);
    if(S.ft<90&&S.tiempo>0){const n=Math.min(4,S.tiempo);S.tiempo-=n;S.puntos+=n*10}
    if(S.ft<=0){S.medio=0;S.puntos+=S.tiempo*10;if(S.nivel===MATE_NIVELES.length){S.nivel=1;S.vuelta++}else S.nivel++;this.monta(S)}return}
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
  for(const[a,b]of[[0,4],[0,18],[-5,11],[5,11]]){const c=Math.floor((p.x+a)/16),f=Math.floor((p.y-b)/16);if(S.m[f]?.[c]==='o'){this.pone(S,c,f,'.');this.balon(S,ev)}}
  if(!S.medio&&p.x>N.medio*16){S.medio=1;S.pops.push({x:p.x,y:p.y-30,s:'medio',t:80});ev('punto')}
  S.cam=Math.max(0,Math.min(S.m[0].length*16-AN,Math.max(S.cam-(S.cam>p.x-70?3:0),Math.min(S.cam+3.5,p.x-92+p.dir*0))));
  /* Canasta */
  if(p.x>N.fin*16-26){const alto=224-p.y,m=p.y<=140;S.fase='mate';S.ft=180;S.sx=p.x;S.sy=p.y;p.dir=1;S.gr=m;this.suma(S,m?5000:Math.max(500,Math.round(alto/8)*200),p.x,p.y-30);ev('salto');return}
  /* Objetos */
  for(const o of S.it){if(o.sale){o.sale--;o.y-=.2;if(!o.sale)o.y=Math.round((o.y)/16)*16;continue}o.vy=Math.min(4,o.vy+.25);const v=o.vx,q=this.mueve(S,o,5,12);if(q.lado)o.vx=-v;if(q.pisa)o.vy=0;
    if(Math.abs(o.x-p.x)<11&&o.y>p.y-26&&o.y-12<p.y){o.fuera=1;if(o.q==='V'){S.vidas++;S.pops.push({x:o.x,y:o.y-20,s:'+1',t:60});ev('vida')}else{S.gran=1;this.suma(S,500,o.x,o.y-20);ev('bebida')}}if(o.y>AL+20)o.fuera=1}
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
  const cie=[['#6cc6ec','#8ed5f0','#b5e4f2','#d9f0ee'],['#e2566a','#ee7a62','#f7a25f','#fbc770'],['#3a1622','#451a26','#521f2a','#5e2530']][n];cie.forEach((q,i)=>rec(g,q,0,i*56,W,AL));
  if(n<2){rec(g,n?'#ffe9a8':'#fff6d8',330,48,28,20);rec(g,n?'#ffe9a8':'#fff6d8',334,44,20,28)}
  if(n===0)for(const[x,y]of[[40,44],[170,70],[260,40],[410,76]]){rec(g,'#fff',x,y,34,8);rec(g,'#fff',x+8,y-6,16,8);rec(g,'#d3ecf5',x+2,y+6,30,2)}
  if(n<2){const e=n?['#c14a62','#a23a5c','#7c2c52']:['#a6cfe0','#d58d6c','#c06e56'];
    for(let x=0;x<W;x+=z(30,44)){const h=z(70,130);rec(g,e[0],x,AL-h-30,z(26,40),h+30)}
    for(let x=0;x<W-20;){const w=Math.min(W-x,z(44,70)),h=z(60,104),q=e[1+z(0,2)];rec(g,q,x,AL-h,w-3,h);rec(g,n?'#5f2148':'#8f4a3e',x-1,AL-h-3,w-1,4);
      for(let a=x+6;a<x+w-12;a+=12)for(let b=AL-h+10;b<AL-24;b+=16){const on=azar(S)<.4;rec(g,n?(on?'#ffd98a':'#5f2148'):(on?'#fbe7c0':'#7a4a4c'),a,b,6,8);if(!n)rec(g,'#8f4a3e',a-1,b+8,8,1)}
      if(n&&w>50){const a=x+10,b=AL-h-22;rec(g,'#5f2148',a,b,16,14);rec(g,'#7c2c52',a+2,b-3,12,3);rec(g,'#5f2148',a+1,b+14,2,6);rec(g,'#5f2148',a+13,b+14,2,6)}x+=w}}
  else{/* Pabellón: público, marcador y focos */
    for(let y=70;y<190;y+=12){rec(g,'#6d2c35',0,y+9,W,3);for(let x=(y%8);x<W;x+=9){if(azar(S)<.1)continue;const q=['#7d3640','#8d4146','#713038'][z(0,3)];rec(g,q,x+2,y,5,4);rec(g,q,x+1,y+4,7,5)}}
    for(let x=10;x<W;x+=56){rec(g,'#f7c98a',x,28,18,5);rec(g,'#8a4a40',x+2,24,14,4)}
    rec(g,'k',190,40,72,34);rec(g,'M',192,42,68,30);rec(g,'k',194,44,64,26);texto(g,'88:87',206,51,'y');
    rec(g,'#8d2f2c',0,190,W,14);for(let x=0;x<W;x+=112)texto(g,'¡VAMOS!',x+24,191,'#f7c98a')}
  (this.f??=[])[n]=c;return c},
casilla(g,q,x,y,n,S,c,f){
  if(q==='#'){const top=S.m[f-1]?.[c]!=='#';const a=[['#f08a24','#c9622a','#a84a24'],['#6d5a78','#4e3c5e','#3d2d4c'],['#f0b45c','#cf8a3c','#b06f2c']][n];
    rec(g,a[1],x,y,16,16);if(n===2){rec(g,a[2],x,y+7,16,1);rec(g,a[2],x+(f%2?4:12),y,1,16)}else{rec(g,a[2],x,y+7,16,1);rec(g,a[2],x,y+15,16,1);rec(g,a[2],x+3,y,1,7);rec(g,a[2],x+11,y+8,1,7)}
    if(top){rec(g,a[0],x,y,16,5);rec(g,'w',x,y,16,1);rec(g,a[2],x,y+5,16,1)}
    if(S.m[f][c-1]!=='#')rec(g,a[2],x,y,1,16);if(S.m[f][c+1]!=='#'&&c<S.m[0].length-1)rec(g,a[2],x+15,y,1,16)}
  else if(q==='C'){/* jaula de balones de dos casillas */const iz=S.m[f][c-1]!=='C'||(S.m[f][c-2]==='C'&&S.m[f][c-3]!=='C'),arr=S.m[f-1][c]!=='C';
    rec(g,'B',x,y,16,16);pon(g,D.balonB,x+(iz?9:7),y+14);rec(g,'c',x+(iz?0:14),y,2,16);for(const i of[5,11])rec(g,'c',x+i,y,1,16);rec(g,'c',x,y+15,16,1);
    if(arr){rec(g,'k',x,y,16,6);rec(g,'w',x,y,16,2);rec(g,'c',x,y+2,16,3)}}
  else if(q==='L'){rec(g,'k',x,y,16,16);for(const[a,b,w]of[[0,0,7],[8,0,7],[0,5,3],[4,5,7],[12,5,4],[0,10,7],[8,10,7]]){rec(g,n===1?'#d9698a':'r',x+a,y+b,w,4);rec(g,n===1?'#f3a0b0':'#ff8068',x+a,y+b,w,1)}}
  else if('PDV'.includes(q)){rec(g,'k',x,y,16,16);rec(g,'y',x+1,y+1,14,14);rec(g,'Y',x+1,y+13,14,2);rec(g,'Y',x+13,y+1,2,14);rec(g,'k',x+3,y+4,10,8);const l=(S.t>>4)%4;rec(g,'r',x+5+(l===0?0:l===1?2:l===2?4:2),y+6,2,4)}
  else if(q==='X'){rec(g,'k',x,y,16,16);rec(g,'M',x+1,y+1,14,14);rec(g,'m',x+1,y+1,14,1);rec(g,'k',x+3,y+4,10,8)}
  else if(q==='S'){rec(g,'B',x,y,16,16);rec(g,'b',x,y,15,15);rec(g,'c',x,y,15,1);rec(g,'c',x,y,1,15);rec(g,'B',x+4,y+4,8,8);rec(g,'b',x+5,y+5,7,7)}
  else if(q==='o')pon(g,D.balonB,x+8,y+13+((S.t>>4)+c)%2)},
canasta(g,x,cae){/* poste, tablero, aro y red; x es el poste */
  rec(g,'k',x-2,96,8,128);rec(g,'m',x-1,96,6,128);rec(g,'w',x,96,1,128);rec(g,'k',x-3,214,12,10);rec(g,'r',x-2,215,10,8);
  rec(g,'k',x-6,62,8,46);rec(g,'w',x-5,63,6,44);rec(g,'r',x-5,86,2,14);
  rec(g,'k',x-28,103,23,4);rec(g,'o',x-27,104,22,2);for(let i=0;i<5;i++){rec(g,'w',x-26+i*4+(i<2?1:0),107,1,12-Math.abs(2-i));}rec(g,'w',x-25,110,17,1);rec(g,'w',x-23,115,13,1)},
pinta(S,g,T){const N=MATE_NIVELES[S.nivel-1],n=S.nivel-1,p=S.p,t=S.t,cam=Math.round(S.cam),bg=this.fondo(n),o=-Math.round(cam*.35)%448;
  g.drawImage(bg,o,0);g.drawImage(bg,o+448,0);g.save();g.translate(-cam,0);
  const mx=N.medio*16;rec(g,'w',mx,sueloDe(S,N.medio)-40,2,40);rec(g,S.medio?'y':'m',mx+2,sueloDe(S,N.medio)-40+(S.medio&&t%30<15?1:0),18,11);
  for(const e of S.en)if(e.q==='m'&&e.a>0){g.save();g.beginPath();g.rect(e.x-20,0,40,e.b);g.clip();pon(g,D.mano,e.x,e.b+20-e.a*20);g.restore()}
  this.canasta(g,N.fin*16);
  for(const i of S.it)pon(g,i.q==='V'?D.caraB:D.bebida,i.x,i.y);
  for(let c=cam>>4;c<=(cam+AN)>>4;c++)for(let f=0;f<16;f++){const q=S.m[f][c];if(q&&q!=='.'){const s=S.sal[c+','+f];this.casilla(g,q,c*16,f*16-(s?(s>5?10-s:s):0),n,S,c,f)}}
  for(const q of S.pl){rec(g,'k',q.x-1,q.y-1,q.w+2,10);rec(g,'w',q.x,q.y,q.w,8);rec(g,'r',q.x,q.y+6,q.w,2);rec(g,'r',q.x+q.w/2-6,q.y+2,12,1);rec(g,'k',q.x+4,q.y+9,3,3);rec(g,'k',q.x+q.w-7,q.y+9,3,3)}
  for(const e of S.en){if(e.q==='p')pon(g,D.pito[(e.t>>3)&1],e.x,e.y,e.vx>0);if(e.q==='z')pon(g,D.zapa,e.x,e.y+(e.pi>14?2:0),e.vx<0||(!e.vx&&p.x<e.x))}
  for(const o of S.tro){if(o.q==='b')pon(g,D.balonB,o.x,o.y);else if(o.q==='l')rec(g,'r',o.x-3,o.y-3,6,5);else if(o.q==='pX')pon(g,D.pitoX,o.x,o.y);else if(o.q==='zX')pon(g,D.zapaX,o.x,o.y);else pon(g,o.q==='p'?D.pito[0]:D.zapa,o.x,o.y)}
  /* Jugador: bota el balón al correr y lo levanta al saltar */
  const J=S.gran?D.B:D.b;let d=J.q,bx=p.x+p.dir*11,by=p.y-Math.abs(Math.sin(t*.13))*11;
  if(S.fase==='muere')d=D.b.m;else if(S.fase==='mate'){d=J.s;if(S.ft>150){bx=p.x+8;by=p.y-22}else{bx=N.fin*16-16;by=Math.min(224,112+(150-S.ft)*2.4)}}
  else if(!p.sue){d=J.s;bx=p.x+p.dir*6;by=p.y-22}else if(Math.abs(p.vx)>.2){d=J[['a','b'][Math.floor(p.an/9)&1]];by=p.y-Math.abs(Math.sin(p.an*.09))*12}
  if(!(p.inv&&t%8<4)){pon(g,d,p.x,p.y,p.dir<0);if(S.fase!=='muere')pon(g,D.balonB,bx,by)}
  if(S.fase==='mate'&&S.ft<150){const h=S.ft>60;for(let i=0;h&&i<18;i++)rec(g,'yrwcl'[i%5],N.fin*16-60+(i*37%100),70+((i*53+(150-S.ft)*2)%150),2,3)}
  for(const o of S.pops)rotulo(g,o.s==='medio'?T.medio:o.s,Math.max(cam+40,Math.min(cam+184,o.x)),o.y-(45-Math.min(45,o.t))/4,'y');
  g.restore();
  rec(g,'k',0,0,AN,23);texto(g,String(S.puntos).padStart(6,'0'),4,0,'w');texto(g,T.nivel+' '+((S.vuelta-1)*3+S.nivel),112,0,'y',1);for(let i=0;i<Math.min(S.vidas,5);i++)pon(g,D.caraB,214-i*13,11);
  pon(g,D.balonB,10,21);texto(g,S.bal,18,11,'w');texto(g,T.tiempo+' '+S.tiempo,220,11,S.tiempo<40&&t%20<10?'r':'c',2);
  if(S.fase==='listo'){rec(g,'k',0,110,AN,36);texto(g,T.mate[n],112,115,'y',1);texto(g,T.mateSub[n],112,129,'w',1)}
  if(S.fase==='mate'&&S.ft<140){rec(g,'k',0,30,AN,22);texto(g,S.nivel===3?T.campeon:S.gr?T.mateSi:T.canasta,112,35,'y',1)}
}};
const sueloDe=(S,c)=>{for(let y=0;y<16;y++)if(S.m[y][c]==='#')return y*16;return 224};
