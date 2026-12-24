/* ---------- A por la copa: subir la grada esquivando balones ----------
   La partida S son datos sueltos: paso() la avanza un fotograma y pinta() la dibuja.
   Gradas: [x0, x1, altura a la izquierda, altura a la derecha]. Escaleras: [x, grada de abajo, grada de arriba]. */
const COPA_NIVELES=[
  {g:[[0,224,242,234],[0,208,204,212],[16,224,182,174],[0,208,144,152],[16,224,122,114],[0,208,84,92],[88,144,58,58]],
   e:[[188,0,1],[32,1,2],[112,1,2],[184,2,3],[36,3,4],[100,3,4],[188,4,5],[104,5,6]],
   ini:[24,0],jefe:[34,5],copa:[128,6],cosas:[['botas',196,3],['botas',20,1],['cromo',120,4]],tar:[],asc:[],cada:150,suelo:'r'},
  {g:[[0,48,240,240],[0,48,168,168],[88,136,216,216],[88,136,168,168],[176,224,160,160],[176,224,126,126],[0,208,92,92],[88,144,58,58]],
   e:[[212,4,5],[190,5,6],[128,6,7]],
   ini:[16,0],jefe:[34,6],copa:[106,7],cosas:[['cromo',16,1],['botas',112,3],['cromo',100,2]],tar:[['A',112,2]],asc:[[56,80,-1],[144,168,1]],cada:170,suelo:'o'},
  {g:[[0,224,240,240],[12,212,204,204],[12,212,168,168],[12,212,132,132],[12,212,94,94]],
   e:[[60,0,1],[164,0,1],[28,1,2],[112,1,2],[196,1,2],[72,2,3],[152,2,3],[28,3,4],[196,3,4]],
   ini:[112,0],jefe:[112,4],copa:[112,4],cosas:[['bandera',18,1],['bandera',206,1],['bandera',48,2],['bandera',176,2],['bandera',18,3],['bandera',206,3],['bandera',56,4],['bandera',168,4],['botas',112,1],['botas',112,3]],tar:[['A',40,2],['R',180,3]],asc:[],cada:210,suelo:'b'}];
const altura=(g,x)=>g[2]+(g[3]-g[2])*(x-g[0])/(g[1]-g[0]);

const Copa={id:'copa',niveles:COPA_NIVELES.length,
nueva(nivel=1){const S={j:'copa',nivel,vuelta:1,puntos:0,vidas:3,sem:Date.now()&0xffffff,extra:0};this.monta(S);return S},
monta(S){const N=COPA_NIVELES[S.nivel-1],[x,t]=N.ini;
  Object.assign(S,{fase:'listo',ft:90,t:0,bonus:5000,p:{x,y:altura(N.g[t],x),st:'suelo',gr:t,as:-1,lad:-1,vx:0,vy:0,dir:t===0&&x>150?-1:1,an:0,botas:0},
    bal:[],tar:N.tar.map(([c,x,gr])=>({c,x,gr,y:altura(N.g[gr],x),dir:1,st:'anda',lad:-1})),cosas:N.cosas.map(([q,x,gr])=>({q,x,y:altura(N.g[gr],x)})),
    asc:N.asc.flatMap(([a,b,d])=>[0,1,2].map(i=>({a,b,d,y:112+i*48}))),pops:[],carga:60,cae:0})},
pop(S,x,y,s){S.pops.push({x,y,s:String(s),t:45})},
suma(S,n,x,y){S.puntos+=n;if(x!==undefined)this.pop(S,x,y,n);if(!S.extra&&S.puntos>=15000){S.extra=1;S.vidas++;return'vida'}},
paso(S,k,ev){const N=COPA_NIVELES[S.nivel-1],p=S.p,dif=(S.vuelta-1)*2+S.nivel-1;S.t++;
  for(const o of S.pops)o.t--;S.pops=S.pops.filter(o=>o.t>0);
  if(S.fase==='listo'){if(--S.ft<=0)S.fase='juego';return}
  if(S.fase==='muere'){if(--S.ft<=0){S.vidas--;if(S.vidas<=0){S.fase='fin';ev('fin')}else{const c=S.cosas;this.monta(S);if(S.nivel===3)S.cosas=S.cosas.filter(a=>a.q!=='bandera'||c.some(b=>b.q===a.q&&b.x===a.x&&b.y===a.y))}}return}
  if(S.fase==='gana'){if(S.cae)S.cae=Math.min(150,S.cae+3);if(--S.ft<=0){if(S.nivel===COPA_NIVELES.length){S.nivel=1;S.vuelta++}else S.nivel++;this.monta(S)}return}
  if(S.fase!=='juego')return;
  if(S.t%60===0){S.bonus=Math.max(0,S.bonus-60);if(!S.bonus)return this.muere(S,ev)}
  /* Ascensores */
  for(const a of S.asc){a.y+=a.d*.45;if(a.d<0&&a.y<108){a.y+=144;if(p.as>=0&&S.asc[p.as]===a){p.as=-1;p.st='aire';p.vy=0}}if(a.d>0&&a.y>252)a.y-=144}
  /* Jugador */
  const mx=(k.r?1:0)-(k.l?1:0);if(mx)p.dir=mx;if(p.botas)p.botas--;
  if(p.st==='suelo'){
    p.x=Math.max(6,Math.min(218,p.x+mx*1.1));p.an=mx?p.an+1:0;
    const s=p.as>=0?S.asc[p.as]:null,g=N.g[p.gr];
    if(s){if(p.x<s.a-3||p.x>s.b+3){p.st='aire';p.vy=0;p.as=-1}else p.y=s.y}
    else if(p.x<g[0]-3||p.x>g[1]+3){p.st='aire';p.vy=0}else p.y=altura(g,p.x);
    if(p.st==='suelo'){
      if(k.a){p.st='aire';p.vy=-2.4;p.as=-1;ev('salto')}
      else if(p.as<0&&(k.u||k.d)){const i=N.e.findIndex(e=>Math.abs(e[0]-p.x)<=7&&e[k.u?1:2]===p.gr);if(i>=0){p.st='esc';p.lad=i;p.x=N.e[i][0];p.y+=k.u?-1:1}}
    }
  }else if(p.st==='esc'){const e=N.e[p.lad],v=(k.d?1:0)-(k.u?1:0),ar=altura(N.g[e[2]],e[0]),ab=altura(N.g[e[1]],e[0]);p.y+=v*.95;if(v)p.an++;
    if(p.y<=ar){p.y=ar;p.gr=e[2];p.st='suelo'}else if(p.y>=ab){p.y=ab;p.gr=e[1];p.st='suelo'}
  }else{const y0=p.y;p.vy=Math.min(4,p.vy+.15);p.x=Math.max(6,Math.min(218,p.x+mx*1.1));p.y+=p.vy;
    if(p.vy>0){N.g.forEach((g,i)=>{if(p.st!=='aire'||p.x<g[0]-3||p.x>g[1]+3)return;const y=altura(g,p.x);if(y0<=y+1.5&&p.y>=y){p.y=y;p.gr=i;p.as=-1;p.st='suelo'}});
      S.asc.forEach((a,i)=>{if(p.st==='aire'&&p.x>=a.a-3&&p.x<=a.b+3&&y0<=a.y+2&&p.y>=a.y){p.y=a.y;p.as=i;p.st='suelo'}})}
    if(p.y>AL+20)return this.muere(S,ev)}
  /* Portero */
  S.carga--;if(S.carga<=0){const[x,gr]=N.jefe;S.carga=Math.max(78,N.cada-dif*7+Math.floor(azar(S)*30));
    const dir=S.nivel===3?(azar(S)<.5?-1:1):1;S.bal.push({x:x+dir*22,y:altura(N.g[gr],x+22),gr,dir,st:'rueda',lad:-1,vy:0,an:0});ev('lanza')}
  /* Balones */
  const v=1.1+Math.min(.6,dif*.06);
  for(const b of S.bal){b.an+=b.dir;
    if(b.st==='chut'){b.x+=b.vx;b.y+=b.vy;b.vy+=.12;if(b.y>AL+20)b.fuera=1;continue}
    if(b.st==='rueda'){const g=N.g[b.gr],x0=b.x;if(g[2]!==g[3])b.dir=g[3]>g[2]?1:-1;b.x+=b.dir*v;
      if(b.x>218&&b.gr&&g[1]===224){b.dir=-1;b.x=218}
      if(b.x<g[0]-2||b.x>g[1]+2){b.st='cae';b.vy=0}else{b.y=altura(g,b.x);
        N.e.forEach((e,i)=>{if(b.st==='rueda'&&e[2]===b.gr&&(x0-e[0])*(b.x-e[0])<=0&&x0!==e[0]&&azar(S)<.27){b.st='esc';b.lad=i;b.x=e[0]}})}}
    else if(b.st==='esc'){const e=N.e[b.lad];b.y+=1;const ab=altura(N.g[e[1]],e[0]);if(b.y>=ab){b.y=ab;b.gr=e[1];b.st='rueda';if(azar(S)<.5)b.dir*=-1}}
    else{const y0=b.y;b.vy+=.14;b.y+=b.vy;b.x+=b.dir*.55;if(b.x>219){b.x=219;b.dir=-1}if(b.x<5&&b.gr){b.x=5;b.dir=1}
      N.g.forEach((g,i)=>{const y=altura(g,b.x);if(b.st==='cae'&&b.x>=g[0]&&b.x<=g[1]&&y0<=y+1&&b.y>=y){b.y=y;b.gr=i;if(b.vy>1.6)b.vy*=-.35;else b.st='rueda'}})}
    if(b.x<-12||b.x>236||b.y>AL+20)b.fuera=1;
    const dx=Math.abs(b.x-p.x),dy=b.y-p.y;
    if(p.st==='aire'&&!b.sal&&dx<5&&dy>8&&dy<34){b.sal=1;ev('punto');if(this.suma(S,100,p.x,p.y-20))ev('vida')}
    if(dx<8&&Math.abs(dy)<(dy>0?9:12)){if(p.botas){b.st='chut';b.vx=p.dir*3.4;b.vy=-2.6;ev('chut');if(this.suma(S,300,b.x,b.y-14))ev('vida')}else return this.muere(S,ev)}}
  S.bal=S.bal.filter(b=>!b.fuera);
  /* Tarjetas */
  for(const c of S.tar){if(c.st==='chut'){c.x+=c.vx;c.y+=c.vy;c.vy+=.12;if(c.y>AL+20)c.fuera=1;continue}
    const w=.45+Math.min(.4,dif*.05);
    if(c.st==='anda'){const g=N.g[c.gr],x0=c.x;c.x+=c.dir*w;if(c.x<g[0]+6||c.x>g[1]-6){c.dir*=-1;c.x=Math.max(g[0]+6,Math.min(g[1]-6,c.x))}
      N.e.forEach((e,i)=>{if(c.st==='anda'&&(e[1]===c.gr||(e[2]===c.gr))&&(x0-e[0])*(c.x-e[0])<0&&azar(S)<.25&&N.g[e[e[1]===c.gr?2:1]][1]-N.g[e[1]][0]>60){c.st='esc';c.lad=i;c.x=e[0];c.v=e[1]===c.gr?-1:1}})}
    else{const e=N.e[c.lad],ar=altura(N.g[e[2]],e[0]),ab=altura(N.g[e[1]],e[0]);c.y+=c.v*.5;if(c.y<=ar){c.y=ar;c.gr=e[2];c.st='anda'}if(c.y>=ab){c.y=ab;c.gr=e[1];c.st='anda'}}
    if(p.st==='aire'&&!c.sal&&Math.abs(c.x-p.x)<4&&c.y-p.y>8&&c.y-p.y<30){c.sal=90;ev('punto');this.suma(S,100,p.x,p.y-20)}if(c.sal)c.sal--;
    if(Math.abs(c.x-p.x)<8&&Math.abs(c.y-p.y)<10){if(p.botas){c.st='chut';c.vx=p.dir*3;c.vy=-3;ev('chut');this.suma(S,500,c.x,c.y-14)}else return this.muere(S,ev)}}
  S.tar=S.tar.filter(c=>!c.fuera);
  /* Objetos */
  for(const c of S.cosas)if(Math.abs(c.x-p.x)<10&&p.y-c.y<8&&c.y-p.y<16){c.fuera=1;if(c.q==='botas'){p.botas=480;ev('bebida')}else{ev('moneda');this.suma(S,c.q==='cromo'?500:200,c.x,c.y-14)}}
  S.cosas=S.cosas.filter(c=>!c.fuera);
  const[jx,jg]=N.jefe,jy=altura(N.g[jg],jx);if(Math.abs(p.x-jx)<22&&p.y>jy-40&&p.y<jy+4)return this.muere(S,ev);
  if(S.nivel===3?!S.cosas.some(c=>c.q==='bandera'):p.st==='suelo'&&p.as<0&&p.gr===N.copa[1]){S.fase='gana';S.ft=190;S.cae=S.nivel===3?1:0;S.puntos+=S.bonus;S.bal=[];S.tar=[];ev(S.nivel===3?'mate':'gana')}
},
muere(S,ev){S.fase='muere';S.ft=110;S.p.botas=0;ev('muere')},

/* ---------- Dibujo ---------- */
fondo(n){if(this.f?.[n])return this.f[n];const c=lienzo(AN,AL),g=c.getContext('2d'),S={sem:77+n};
  const cie=['#241338','#0e2f3a','#2a1430'][n],pub=[['#3b2352','#4a2c5c','#33204a'],['#17414a','#1d4d55','#123840'],['#43203f','#512848','#381a38']][n];
  g.fillStyle=cie;g.fillRect(0,0,AN,AL);
  for(let i=0;i<40;i++)rec(g,pub[1],azar(S)*AN,azar(S)*70,1,1);
  /* Focos */
  for(const x of[22,202]){rec(g,pub[1],x-2,38,4,60);rec(g,pub[1],x-16,26,32,16);for(let i=0;i<4;i++)for(let j=0;j<2;j++)rec(g,n===1?'#bfe9e0':'#e9c9a0',x-14+i*7,28+j*7,5,5)}
  /* Público: filas de cabezas y hombros en tonos apagados */
  for(let y=84;y<AL;y+=11){rec(g,pub[2],0,y+8,AN,3);for(let x=(y%2)*4;x<AN;x+=8){if(azar(S)<.12)continue;const q=pub[azar(S)<.5?0:1];rec(g,q,x+2,y,4,4);rec(g,q,x+1,y+4,6,5)}}
  (this.f??=[])[n]=c;return c},
grada(g,q,col){const a=[['w','r','R'],['y','o','O'],['w','b','B']][col];for(let x=q[0];x<q[1];x+=4){const y=Math.round(altura(q,x));rec(g,a[0],x,y,4,2);rec(g,a[1],x,y+2,4,5);rec(g,a[2],x,y+6,4,2);
    if(col===1){if(x%8===0){rec(g,a[2],x,y+3,2,2);rec(g,a[2],x+2,y+4,2,2)}}else if(x%8===0)rec(g,a[2],x+3,y+2,1,4)}},
pinta(S,g,T){const N=COPA_NIVELES[S.nivel-1],n=S.nivel-1,p=S.p,t=S.t;g.drawImage(this.fondo(n),0,0);
  for(const[x,a,b]of N.e){const y0=Math.round(altura(N.g[b],x))+7,y1=Math.round(altura(N.g[a],x));rec(g,'k',x-6,y0,12,y1-y0);rec(g,'c',x-6,y0,2,y1-y0);rec(g,'c',x+4,y0,2,y1-y0);for(let y=y1-4;y>y0;y-=5)rec(g,'w',x-4,y,8,1)}
  if(S.asc.length)for(const[a,b]of N.asc){const m=(a+b)/2;rec(g,'m',m-1,100,2,AL-100)}
  N.g.forEach((q,i)=>{if(S.cae&&i===4){this.grada(g,[q[0],70,q[2],q[3]],n);this.grada(g,[154,q[1],q[2],q[3]],n)}else this.grada(g,q,n)});
  for(const a of S.asc){rec(g,'k',a.a-1,a.y-1,a.b-a.a+2,8);rec(g,'y',a.a,a.y,a.b-a.a,2);rec(g,'l',a.a,a.y+2,a.b-a.a,3);rec(g,'L',a.a,a.y+5,a.b-a.a,1)}
  /* Copa y portero */
  const[cx,cg]=N.copa,[jx,jg]=N.jefe,jy=altura(N.g[jg],jx);
  if(S.nivel<3){if(S.fase!=='gana')pon(g,D.copa,cx,altura(N.g[cg],cx)+(t%60<30?0:-1))}else pon(g,D.copa,112,altura(N.g[4],112)-50+(S.cae?Math.min(50,S.cae):0));
  const po=S.fase==='gana'?'r':S.carga<34&&S.fase==='juego'?'a':S.carga>N.cada-20&&S.fase==='juego'?'r':'q';
  pon(g,D.jefe[po],jx,jy+(S.cae||0)+(po==='q'&&t%40<20?1:0),S.fase==='gana'&&t%16<8);
  if(po==='a')pon(g,D.balonF[0],jx,jy-46);
  for(const c of S.cosas)pon(g,D[c.q],c.x,c.y-(c.q==='botas'&&t%30<15?1:0));
  for(const b of S.bal)pon(g,D.balonF[((b.an>>3)%4+4)%4],b.x,b.y);
  for(const c of S.tar)pon(g,(c.c==='A'?D.tarjA:D.tarjR)[(t>>3)&1],c.x,c.y);
  /* Jugador */
  let d=D.f.q;if(S.fase==='muere'){if(S.ft>60){if((S.ft>>3)&1)d=D.f.s}else d=D.f.m}else if(S.fase==='gana')d=D.f[t%30<15?'s':'q'];else if(p.st==='esc')d=D.f.e;else if(p.st==='aire')d=D.f.s;else if(p.an)d=D.f[['a','b'][(p.an>>2)&1]];
  const inv=p.st==='esc'&&S.fase==='juego'?(p.an>>3)&1:p.dir<0;pon(g,d,p.x,p.y,inv);
  if(p.botas&&(p.botas>120||p.botas%12<7)){rec(g,'y',p.x-6,p.y-2,5,2);rec(g,'y',p.x+1,p.y-2,5,2);if(t%8<4)rec(g,'w',p.x-8+t%16,p.y-5,1,1);rec(g,'k',p.x-9,p.y-23,18,4);rec(g,'y',p.x-8,p.y-22,Math.ceil(p.botas/30),2)}
  if(S.fase==='gana'&&S.nivel<3)pon(g,D.copa,p.x,p.y-17);
  for(const o of S.pops)rotulo(g,o.s,o.x,o.y-(45-o.t)/4,'y');
  /* Marcador */
  rec(g,'k',0,0,AN,23);texto(g,String(S.puntos).padStart(6,'0'),4,0,'w');texto(g,T.nivel+' '+((S.vuelta-1)*3+S.nivel),112,0,'y',1);for(let i=0;i<Math.min(S.vidas,5);i++)pon(g,D.caraF,214-i*12,10);
  texto(g,T.prima,4,11,'c');texto(g,S.bonus,8+T.prima.length*8,11,S.bonus<1000&&t%20<10?'r':'w');
  if(S.fase==='listo'){rec(g,'k',0,120,AN,36);texto(g,T.copa[n],112,125,'y',1);texto(g,T.copaSub[n],112,139,'w',1)}
  if(S.fase==='gana'){rec(g,'k',0,150,AN,36);texto(g,S.nivel===3?T.campeon:T.conseguido,112,155,'y',1);texto(g,T.prima+' +'+S.bonus,112,169,'w',1)}
}};
