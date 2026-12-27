/* ---------- El laberinto del silencio: recoger notas perseguido por cuatro silencios ----------
   Cada mapa es la mitad izquierda (9 columnas); la derecha es su espejo. o: diapasón de oro, -: puerta, H: camerino, espacio: sin notas.
   Las notas recogidas tocan, en orden, la melodía del nivel: Bach, Beethoven y Mozart. */
const LABERINTO_MAPAS=[
  ['#########','#.......#','#o##.##.#','#........','#.##.#.##','#....#..#','####.##.#','   #.....','####.###-','    .#HHH','####.####','   #.....','####.##.#','#....#..#','#.##.#.##','#........','#o##.##.#','#.......#','#########'],
  ['#########','##...#...','##.#.#.##','#o.#.....','#.##.##.#','#.......#','####.#.##','  #......','###.####-','   .##HHH','###.#####','  #......','####.#.##','#.......#','#.##.##.#','#o.#.....','##.#.#.##','##...#...','#########'],
  ['#########','#........','#.###.#.#','#o#......','#.#.###.#','#.......#','##.#.#.##','##.#.....','##.#.###-','  ...#HHH','##.#.####','##.#.....','##.#.#.##','#.......#','#.#.###.#','#o#......','#.###.#.#','#........','#########']].map(m=>m.map(f=>f+[...f].slice(0,8).reverse().join('')));
const MELODIAS=[
  /* Jesús, alegría de los hombres */
  'g4 a4 b4 d5 c5 c5 e5 d5 d5 g5 f#5 g5 d5 b4 g4 a4 b4 c5 d5 e5 d5 c5 b4 a4 b4 g4 f#4 g4 a4 d4 f#4 a4 c5 b4 a4 b4 g4 a4 b4 d5 c5 c5 e5 d5 d5 g5 f#5 g5 d5 b4 g4 a4 b4 e4 d5 c5 b4 a4 g4 d4 g4 f#4 g4',
  /* Para Elisa */
  'e5 d#5 e5 d#5 e5 b4 d5 c5 a4 c4 e4 a4 b4 e4 g#4 b4 c5 e4 e5 d#5 e5 d#5 e5 b4 d5 c5 a4 c4 e4 a4 b4 e4 c5 b4 a4 b4 c5 d5 e5 g4 f5 e5 d5 f4 e5 d5 c5 e4 d5 c5 b4 e4 e5',
  /* Marcha turca */
  'b4 a4 g#4 a4 c5 d5 c5 b4 c5 e5 f5 e5 d#5 e5 b5 a5 g#5 a5 b5 a5 g#5 a5 c6 a5 c6 b5 a5 g5 a5 b5 a5 g5 a5 b5 a5 g5 f#5 e5'].map(m=>m.split(' '));
const YC=12,YX=10,YY=26,DIRS={u:[0,-1],l:[-1,0],d:[0,1],r:[1,0]},OP={u:'d',d:'u',l:'r',r:'l'};
const Laberinto={...Comun,id:'laberinto',mando:'cruz',niveles:3,
nueva(nivel=1){const S={j:'laberinto',nivel,vuelta:1,puntos:0,vidas:3,sem:Date.now()&0xffffff,extra:0};this.monta(S);return S},
monta(S){S.m=LABERINTO_MAPAS[S.nivel-1].map(f=>f);S.tot=S.m.join('').replace(/[^.o]/g,'').length;S.com=0;S.mel=0;S.pre=0;this.otra(S)},
otra(S){Object.assign(S,{fase:'listo',ft:80,t:0,pops:[],dia:0,cad:0,par:0,p:{c:8,f:15,d:'l',q:'l',a:0,an:0,an2:0},
  g:[{c:8,f:7,d:'l',st:'v',col:0},{c:8,f:9,d:'u',st:'casa',col:1,sal:120},{c:7,f:9,d:'r',st:'casa',col:2,sal:360},{c:9,f:9,d:'l',st:'casa',col:3,sal:660}].map(g=>({...g,a:0}))})},
muro(S,c,f,puerta){if(f===9&&(c<0||c>16))return false;const q=S.m[f]?.[c];return q===undefined||q==='#'||(!puerta&&(q==='-'||q==='H'))},
pos:o=>{const[a,b]=DIRS[o.d];return[YX+(o.c+a*o.a+.5)*YC,YY+(o.f+b*o.a+.5)*YC]},
/* Avanza v casillas; al llegar a un cruce llama a elige */
anda(o,v,elige){if(o.a===0&&!elige(o))return;o.a+=v;if(o.a>=1){const[a,b]=DIRS[o.d];o.c+=a;o.f+=b;if(o.c<-1)o.c=17;if(o.c>17)o.c=-1;const s=o.a-1;o.a=0;if(elige(o))o.a=s}},
paso(S,k,ev){if(!this.fases(S,ev,3))return;const p=S.p,dif=S.nivel-1+(S.vuelta-1)*2;
  if(S.par){S.par--;return}
  for(const q of'udlr')if(k['p'+q]){p.q=p.pend=q;p['k'+q]=1}else if(k[q]&&!(k[OP[q]])){const nueva=!p['k'+q];p['k'+q]=1;if(nueva||!p.pend||!k[p.pend]){p.q=q;p.pend=q}}else p['k'+q]=0;
  if(p.q===OP[p.d]&&p.a>0){const[a,b]=DIRS[p.d];p.c+=a;p.f+=b;p.d=p.q;p.a=1-p.a}
  const x0=p.c+p.a,f0=p.f;this.anda(p,.088,o=>{const come=S.m[o.f]?.[o.c];if(come==='.'||come==='o'){S.m[o.f]=S.m[o.f].slice(0,o.c)+' '+S.m[o.f].slice(o.c+1);S.com++;
      if(come==='o'){S.dia=Math.max(180,420-dif*45);S.cad=0;this.suma(S,50,undefined,0,ev);ev('regalo');for(const g of S.g)if(g.st==='v')g.gira=1}else{this.suma(S,10,undefined,0,ev);const m=MELODIAS[S.nivel-1];ev('nota:'+m[S.mel++%m.length])}
      if(S.com===Math.floor(S.tot*.45))S.pre=600}
    for(const d of[o.q,o.d]){const[a,b]=DIRS[d];if(!this.muro(S,o.c+a,o.f+b)){o.d=d;return true}}return false});
  if(p.a||p.c+p.a!==x0||p.f!==f0)p.an++;if(p.d==='l'||p.d==='r')p.m=p.d;
  if(S.com>=S.tot)return this.gana(S,ev,1500);
  if(S.pre){S.pre--;if(p.c===8&&p.f===11){S.pre=0;this.suma(S,500,112,YY+11*YC,ev);ev('punto')}}
  if(S.dia)S.dia--;
  const[px,py]=this.pos(p),fuera=S.t%1500<330,[dx,dy]=DIRS[p.d];
  for(const g of S.g){
    if(g.st==='casa'){if(--g.sal<=0){g.st='sale'}else continue}
    const miedo=S.dia&&g.st==='v'&&!g.li,v=g.st==='ojos'?.17:miedo?.045:(g.c<3||g.c>13)&&g.f===9?.05:.071+Math.min(.022,dif*.005);
    if(g.gira&&g.a>0){const[a,b]=DIRS[g.d];g.c+=a;g.f+=b;g.d=OP[g.d];g.a=1-g.a}g.gira=0;
    this.anda(g,v,o=>{let tx,ty,pu=false;
      if(o.st==='sale'){tx=8;ty=7;pu=true;if(o.f===7){o.st='v';pu=false}}
      if(o.st==='ojos'){tx=8;ty=9;pu=true;if(o.c===8&&o.f===9){o.st='sale';o.li=S.dia;tx=8;ty=7}}
      if(o.st==='v'){if(miedo){tx=p.c;ty=p.f}else if(fuera)[tx,ty]=[[15,1],[1,1],[15,17],[1,17]][o.col];
        else if(o.col===0)[tx,ty]=[p.c,p.f];else if(o.col===1)[tx,ty]=[p.c+dx*4,p.f+dy*4];else if(o.col===2)[tx,ty]=[2*(p.c+dx*2)-S.g[0].c,2*(p.f+dy*2)-S.g[0].f];else[tx,ty]=Math.hypot(o.c-p.c,o.f-p.f)>6?[p.c,p.f]:[1,17]}
      let me=null,mv=1e9;for(const d of'uldr'){if(d===OP[o.d]&&o.st==='v')continue;const[a,b]=DIRS[d];if(this.muro(S,o.c+a,o.f+b,pu))continue;let w=(o.c+a-tx)**2+(o.f+b-ty)**2;if(miedo&&o.st==='v')w=-w+azar(S)*60;if(w<mv){mv=w;me=d}}
      if(!me)me=OP[o.d];o.d=me;return!this.muro(S,o.c+DIRS[me][0],o.f+DIRS[me][1],pu)});
    if(!S.dia)g.li=0;
    const[x,y]=this.pos(g);if(g.st!=='ojos'&&Math.abs(x-px)<8&&Math.abs(y-py)<8){if(S.dia&&!g.li){S.cad++;this.suma(S,100*2**S.cad,x,y-10,ev);g.st='ojos';S.par=24;ev('chut')}else return this.muere(S,ev)}}},
fondo(n){if(this.f?.[n])return this.f[n];const c=lienzo(AN,AL),g=c.getContext('2d'),m=LABERINTO_MAPAS[n],[a,b,d,li]=[['#2a1a3c','#301e44','#7a2340','#ff9db0'],['#10272f','#142e37','#1a5a78','#7fd6ee'],['#2c1512','#331a16','#a85a1c','#ffd23e']][n];
  rec(g,a,0,0,AN,AL);for(let f=0;f<19;f+=2)rec(g,b,0,YY+f*YC,AN,YC);
  const W=(c,f)=>f===9&&(c<0||c>16)?false:c<0||c>16||f<0||f>18||m[f][c]==='#'||(m[f][c]===' '&&f!==9);
  for(let f=-1;f<20;f++)for(let q=-1;q<18;q++)if(W(q,f)){const x=YX+q*YC,y=YY+f*YC;rec(g,d,x,y,YC,YC)}
  for(let f=-1;f<20;f++)for(let q=-1;q<18;q++)if(W(q,f)){const x=YX+q*YC,y=YY+f*YC;if(!W(q-1,f))rec(g,li,x+1,y+(W(q,f-1)?0:1),1,YC-(W(q,f-1)?0:1)-(W(q,f+1)?0:1));if(!W(q+1,f))rec(g,li,x+YC-2,y+(W(q,f-1)?0:1),1,YC-(W(q,f-1)?0:1)-(W(q,f+1)?0:1));if(!W(q,f-1))rec(g,li,x+(W(q-1,f)?0:1),y+1,YC-(W(q-1,f)?0:1)-(W(q+1,f)?0:1),1);if(!W(q,f+1))rec(g,li,x+(W(q-1,f)?0:1),y+YC-2,YC-(W(q-1,f)?0:1)-(W(q+1,f)?0:1),1)}
  rec(g,'k',YX+6*YC,YY+9*YC,YC*5,YC);rec(g,'p',YX+8*YC,YY+8*YC+4,YC,3);rec(g,d,0,YY+9*YC-1,0,0);(this.f??=[])[n]=c;return c},
pinta(S,g,T){const t=S.t,p=S.p;g.drawImage(this.fondo(S.nivel-1),0,0);
  S.m.forEach((f,y)=>{for(let x=0;x<17;x++){const X=YX+x*YC+6,Y=YY+y*YC+6;if(f[x]==='.'){rec(g,'y',X-2,Y+1,3,2);rec(g,'y',X,Y-3,1,5);rec(g,'y',X+1,Y-3,2,1);rec(g,'y',X+2,Y-2,1,1)}else if(f[x]==='o'&&t%30<22)pon(g,D.diapa,X,Y+6)}});
  if(S.pre&&(S.pre>150||t%12<7))pon(g,D.micro,112,YY+12*YC+1);
  const[x,y]=this.pos(p);
  if(S.fase!=='gana')for(const o of S.g){if(S.fase==='muere'&&S.ft<70)break;const[a,b]=this.pos(o),i=o.d==='l'||(o.d!=='r'&&a>x);if(o.st==='ojos'){for(const e of[-4,1]){rec(g,'w',a+e,b-3,4,5);rec(g,'k',a+e+1+DIRS[o.d][0],b-1+DIRS[o.d][1],2,2)}continue}
    const m=S.dia&&!o.li&&o.st!=='sale';pon(g,(m?(S.dia<120&&t%16<8?D.sil[5]:D.sil[4]):D.sil[o.col])[(t>>3)&1],a,b+7,i)}
  if(S.fase==='muere'){const a=100-S.ft;if(S.ft>70)pon(g,D.auri[0],x,y+7,p.m==='l');else if(S.ft>20){g.save();g.translate(Math.round(x),Math.round(y));g.rotate(Math.floor(a/8)*Math.PI/2);g.drawImage(D.auri[0],-7,-6);g.restore()}}
  else pon(g,D.auri[(p.an>>3)&1],x,y+7-(S.fase==='gana'&&t%20<10?3:0),p.m!=='r');
  if(S.dia&&(S.dia>100||t%10<6)){rec(g,'k',x-9,y-13,18,4);rec(g,'y',x-8,y-12,Math.ceil(16*S.dia/420),2)}
  this.marco(S,g,T,D.caraA,'',(S.tot-S.com)+' '+T.quedan)}};
