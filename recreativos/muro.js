/* ---------- Rey del frontón: romper el muro con la raqueta ----------
   Muro de 13 columnas. r, o, y, g, b, p: ladrillos de un golpe; w: de dos; m: no se rompe. */
const MURO_NIVELES=[
  ['rrrrrrrrrrrrr','ooooooooooooo','yyyyyyyyyyyyy','ggg.ggggg.ggg','bbb.bbbbb.bbb','.............','wwwww...wwwww'],
  ['.yyyyyyyyyyy.','y.yyywyyyyy.y','y.yyywyyyyy.y','.yyyywyyyyyy.','...yyyyyyy...','....yyyyy....','.....yoy.....','.....yoy.....','...ooooooo...','mm.........mm'],
  ['...ggggggg...','..gyygggyyg..','.gggyygyyggg.','.wwggyyyggww.','.gggyygyyggg.','..gyygggyyg..','...ggggggg...','.............','mm.bb.r.bb.mm','...bb.r.bb...']];
const RY=222,MY=44;
const Muro={...Comun,id:'muro',mando:'raqueta',niveles:3,
nueva(nivel=1){const S={j:'muro',nivel,vuelta:1,puntos:0,vidas:3,sem:Date.now()&0xffffff,extra:0};this.monta(S);return S},
monta(S){S.b=MURO_NIVELES[S.nivel-1].map(f=>[...f].map(q=>q==='.'?0:q==='m'?9:q==='w'?2:1));this.otra(S)},
otra(S){Object.assign(S,{fase:'listo',ft:80,t:0,rx:112,dir:1,mov:0,gr:0,v:2+S.nivel*.12+(S.vuelta-1)*.3,gol:0,sin:0,bol:[{x:112,y:RY-4,vx:0,vy:0,pe:1}],cap:[],pops:[],esp:0})},
rapidez:S=>Math.min(3.5,S.v+S.gol*.016),
golpe(S,c,f,ev){const v=S.b[f]?.[c];if(!v)return false;if(v===9){ev('caja');return true}
  S.b[f][c]--;S.sin=0;const x=8+c*16+8,y=MY+f*8;if(S.b[f][c]){ev('caja');return true}
  ev('ladrillo');this.suma(S,50+(MURO_NIVELES[S.nivel-1].length-f)*10,undefined,0,ev);
  if(azar(S)<.17&&S.cap.length<2){const a=azar(S);S.cap.push({x,y,q:a<.36?'g':a<.7?'3':a<.93?'l':'v'})}return true},
paso(S,k,ev){if(!this.fases(S,ev,3))return;
  const w=S.gr?27:17,x0=S.rx;S.rx+=((k.r?1:0)-(k.l?1:0))*3.2+(k.dx||0);S.rx=Math.max(8+w,Math.min(216-w,S.rx));const m=S.rx-x0;S.mov=Math.abs(m)>.2?S.mov+1:0;if(Math.abs(m)>.2)S.dir=m<0?-1:1;if(S.gr)S.gr--;
  S.sin++;
  for(const b of S.bol){if(b.pe){b.x=S.rx+6;b.y=RY-4;if(k.a||++S.esp>240){b.pe=0;b.vx=.45;b.vy=-1;ev('raqueta')}continue}
    const v=this.rapidez(S),h=Math.hypot(b.vx,b.vy);b.vx*=v/h;b.vy*=v/h;const n=Math.ceil(v/1.5);
    for(let i=0;i<n;i++){
      b.x+=b.vx/n;if(b.x<11){b.x=11;b.vx=Math.abs(b.vx);ev('bota')}if(b.x>213){b.x=213;b.vx=-Math.abs(b.vx);ev('bota')}
      let s=Math.sign(b.vx);if(this.golpe(S,Math.floor((b.x+s*3-8)/16),Math.floor((b.y-MY)/8),ev)){b.x-=b.vx/n;b.vx*=-1}
      b.y+=b.vy/n;if(b.y<27){b.y=27;b.vy=Math.abs(b.vy);ev('bota')}
      s=Math.sign(b.vy);if(this.golpe(S,Math.floor((b.x-8)/16),Math.floor((b.y+s*3-MY)/8),ev)){b.y-=b.vy/n;b.vy*=-1}
      if(b.vy>0&&b.y+3>=RY&&b.y<RY+7&&Math.abs(b.x-S.rx)<w+3){const a=(b.x-S.rx)/(w+3)*1.08;b.vx=Math.sin(a)*v;b.vy=-Math.cos(a)*v;b.y=RY-3;S.gol++;
        /* Si lleva rato sin romper nada, la devolución apunta a un ladrillo que quede */
        if(S.sin>420){const q=[];S.b.forEach((f,y)=>f.forEach((u,x)=>{if(u&&u<9)q.push([16+x*16,MY+4+y*8])}));const z=q[Math.floor(azar(S)*q.length)];if(z){const l=Math.hypot(z[0]-b.x,z[1]-b.y);b.vx=(z[0]-b.x)/l*v;b.vy=(z[1]-b.y)/l*v}}ev('raqueta')}}
    if(S.sin>900){S.sin=0;b.vx+=(azar(S)-.5)*1.5}if(Math.abs(b.vy)<.45)b.vy=b.vy<0?-.5:.5;
    if(b.y>AL+6)b.fuera=1}
  S.bol=S.bol.filter(b=>!b.fuera);
  for(const c of S.cap){c.y+=.8;if(c.y>RY-6&&c.y<RY+14&&Math.abs(c.x-S.rx)<w+7){c.fuera=1;this.suma(S,200,c.x,RY-16,ev);ev(c.q==='v'?'vida':'bebida');
      if(c.q==='g')S.gr=900;else if(c.q==='l')S.gol=-25;else if(c.q==='v')S.vidas++;else{const b=S.bol[0];if(b&&!b.pe)for(const d of[-1,1])S.bol.push({x:b.x,y:b.y,vx:b.vx+d,vy:b.vy-.1,pe:0})}}
    if(c.y>AL+8)c.fuera=1}
  S.cap=S.cap.filter(c=>!c.fuera);
  if(!S.b.some(f=>f.some(v=>v>0&&v<9)))return this.gana(S,ev,2000);
  if(!S.bol.length)this.muere(S,ev)},
fondo(n){if(this.f?.[n])return this.f[n];const c=lienzo(AN,AL),g=c.getContext('2d'),[a,b,o]=[['#c65a33','#cf6a40','#8f3b20'],['#2f7d46','#388c50','#1d5630'],['#2a63a8','#3470b8','#1b4176']][n];
  rec(g,a,0,0,AN,AL);for(let y=23;y<AL;y+=32)rec(g,b,8,y,208,16);
  for(const x of[28,194])rec(g,'w',x,110,2,AL);rec(g,'w',28,110,168,2);rec(g,'w',28,188,168,2);rec(g,'w',111,110,2,78);
  for(const x of[0,216]){rec(g,o,x,23,8,AL);for(let y=26;y<AL;y+=12)rec(g,b,x+2,y,4,6)}rec(g,o,0,20,AN,4);(this.f??=[])[n]=c;return c},
pinta(S,g,T){const n=S.nivel-1,N=MURO_NIVELES[n],t=S.t,w=S.gr?27:17;g.drawImage(this.fondo(n),0,0);
  N.forEach((f,y)=>[...f].forEach((q,x)=>{const v=S.b[y][x];if(!v)return;const X=8+x*16,Y=MY+y*8;rec(g,'k',X,Y,16,8);
    const[a,b]=q==='w'?(v===2?['w','m']:['m','M']):{r:['r','R'],o:['o','O'],y:['y','Y'],g:['g','G'],b:['b','B'],m:['M','k']}[q];rec(g,b,X,Y,15,7);rec(g,a,X,Y,15,5);rec(g,'#ffffff66',X,Y,15,1);if(q==='m'){rec(g,'m',X+2,Y+2,2,2);rec(g,'m',X+11,Y+2,2,2)}if(q==='w'&&v===1){rec(g,'k',X+6,Y,1,3);rec(g,'k',X+7,Y+3,1,3)}}));
  for(const c of S.cap){const col={g:'r',3:'l',l:'c',v:'p'}[c.q];rec(g,'k',c.x-8,c.y-1,16,12);rec(g,col,c.x-7,c.y,14,10);rec(g,'#ffffff88',c.x-7,c.y,14,2);
    if(c.q==='g'){rec(g,'k',c.x-5,c.y+4,10,2);rec(g,'k',c.x-4,c.y+3,2,4);rec(g,'k',c.x+2,c.y+3,2,4)}else if(c.q==='3')for(const d of[-5,-1,3])rec(g,'k',c.x+d,c.y+4,3,3);else if(c.q==='l'){rec(g,'k',c.x-1,c.y+2,2,4);rec(g,'k',c.x-1,c.y+5,4,2)}else pon(g,D.corazon,c.x,c.y+8)}
  const x=Math.round(S.rx),P=D.ten;let d=P.q;if(S.fase==='muere')d=(t>>3)&1?P.s:P.q;else if(S.fase==='gana')d=t%30<15?P.s:P.q;else if(S.mov)d=P[['a','b'][(t>>2)&1]];pon(g,d,x,RY+26,S.dir<0);
  /* Raqueta: cabeza con cuerdas y mango */
  rec(g,'k',x-w-1,RY-1,w*2+2,9);rec(g,S.gr&&S.gr<120&&t%12<6?'w':'r',x-w,RY,w*2,7);rec(g,'w',x-w+2,RY+2,w*2-4,3);for(let i=x-w+4;i<x+w-2;i+=4)rec(g,'m',i,RY+2,1,3);rec(g,'k',x-2,RY+7,4,4);
  for(const b of S.bol){rec(g,'k',b.x-4,b.y-3,8,6);rec(g,'k',b.x-3,b.y-4,6,8);rec(g,'l',b.x-3,b.y-2,6,4);rec(g,'l',b.x-2,b.y-3,4,6);rec(g,'w',b.x-2,b.y-2,2,1)}
  if(S.fase==='juego'&&S.bol[0]?.pe&&t%40<26)rotulo(g,T.saca,112,170,'w');
  this.marco(S,g,T,D.caraT,'',(S.b.flat().filter(v=>v&&v<9).length)+' '+T.quedan)}};
