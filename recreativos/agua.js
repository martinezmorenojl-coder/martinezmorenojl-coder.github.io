/* ---------- El aguador: cruzar la carrera y el río para dar de beber a cinco corredores ----------
   Filas de 16 px desde y = 24. Carril: [fila, velocidad, qué pasa por él, posiciones]. Todo da la vuelta cada 288 px. */
const AGUA_TIPOS={ci:22,mo:26,pe:56,co:36,oc:86,do:58,ka:38,bo:44};
const AGUA_NIVELES=[
  [[12,-.45,'ci',[0,96,192]],[11,.55,'mo',[0,144]],[10,-.65,'pe',[0,150]],[9,.85,'ci',[20,110,200]],[8,-.55,'co',[0,100,196]],
   [6,.4,'do',[0,95,190]],[5,-.45,'bo',[0,72,144,216]],[4,.7,'oc',[0,146]],[3,-.4,'ka',[0,66,132,204]],[2,.5,'do',[0,96,192]]],
  [[12,-.6,'ci',[0,72,144,216]],[11,.75,'co',[0,110,200]],[10,-.8,'pe',[0,100,196]],[9,1.3,'mo',[0,130]],[8,-.7,'ci',[0,60,150,210]],
   [6,-.5,'ka',[0,70,144,214]],[5,.55,'bo',[0,72,144,216]],[4,-.8,'oc',[0,146]],[3,.6,'do',[0,110,200]],[2,-.55,'bo',[0,72,144,216]]],
  [[12,.7,'pe',[0,100,196]],[11,-1,'mo',[0,90,190]],[10,.8,'co',[0,96,192]],[9,-1.5,'mo',[0,140]],[8,.9,'ci',[0,56,144,200]],
   [6,.7,'do',[0,110,200]],[5,-.6,'bo',[0,72,144,216]],[4,1,'oc',[0,150]],[3,-.8,'ka',[0,72,150,214]],[2,.65,'bo',[0,72,144,216]]]];
const SED=[24,68,112,156,200],AFY=f=>24+f*16;
const Agua={...Comun,id:'agua',mando:'cruz',niveles:3,
nueva(nivel=1){const S={j:'agua',nivel,vuelta:1,puntos:0,vidas:4,sem:5,extra:0};this.monta(S);return S},
monta(S){S.lleno=[0,0,0,0,0];S.ca=AGUA_NIVELES[S.nivel-1].map(([f,v,q,xs])=>({f,v:v*(1+(S.vuelta-1)*.2),q,xs:xs.map(x=>x-60)}));S.t=0;this.otra(S)},
otra(S){Object.assign(S,{fase:'listo',ft:S.lleno.some(x=>x)?30:80,pops:[],como:0});this.sale(S)},
sale(S){S.p={x:112,f:13,h:0,x0:112,f0:13,x1:112,f1:13,dir:'u',m:13};S.tiempo=45*60},
hunde:(S,i)=>{const c=(S.t+i*75)%330;return i%2?0:c>280?2:c>230?1:0},
paso(S,k,ev){for(const c of S.ca)c.xs=c.xs.map(x=>{x+=c.v;return x<-88?x+312:x>224?x-312:x});
  if(!this.fases(S,ev,3))return;const p=S.p;if(--S.tiempo<=0)return this.muere(S,ev);
  const carril=S.ca.find(c=>c.f===p.f1);
  /* Cada toque es un salto y se guarda si llega a mitad del anterior; dejar pulsado repite, con una pausa */
  for(const q of'udlr')if(k['p'+q])p.cola=q;if(p.re)p.re--;
  if(!p.h){const q=p.cola||(p.re?'':k.u?'u':k.d?'d':k.l?'l':k.r?'r':'');p.cola='';if(q){p.re=20;p.dir=q;const f=p.f+(q==='u'?-1:q==='d'?1:0);let x=p.x+(q==='l'?-16:q==='r'?16:0),si=f<=13;if(f>6||f<2)x=Math.max(8,Math.min(216,x));
      if(f===1){const i=SED.findIndex((s,i)=>Math.abs(s-x)<13&&!S.lleno[i]);if(i<0)si=false;else{x=SED[i];p.meta=i}}
      if(si){p.h=8;p.x0=p.x;p.f0=p.f;p.x1=x;p.f1=f;ev('hop')}}}
  if(p.h){p.h--;const a=1-p.h/8;p.x=p.x0+(p.x1-p.x0)*a;p.y=p.f0+(p.f1-p.f0)*a;p.f=p.h>3?p.f0:p.f1;
    if(!p.h){p.x=p.x1;if(p.f<p.m){p.m=p.f;this.suma(S,10,undefined,0,ev)}
      if(p.f===1){S.lleno[p.meta]=1;const n=200+Math.floor(S.tiempo/60)*10;this.suma(S,n,p.x,40,ev);if(S.lleno.every(x=>x))return this.gana(S,ev,1000);ev('bebida');this.sale(S);return}}}
  if(p.f>=8&&p.f<=12){const c=S.ca.find(c=>c.f===p.f),w=AGUA_TIPOS[c.q];if(c.xs.some(x=>p.x+4>x+2&&p.x-4<x+w-2)){S.como='golpe';return this.muere(S,ev)}}
  if(p.f>=2&&p.f<=6&&!p.h){const c=S.ca.find(c=>c.f===p.f),w=AGUA_TIPOS[c.q],i=c.xs.findIndex((x,i)=>p.x>x-1&&p.x<x+w+1&&!(c.q==='bo'&&this.hunde(S,i)===2));if(i<0){S.como='agua';return this.muere(S,ev)}
    p.x+=c.v;if(p.x<0||p.x>AN){S.como='agua';return this.muere(S,ev)}}},
fondo(n){if(this.f?.[n])return this.f[n];const c=lienzo(AN,AL),g=c.getContext('2d'),S={sem:9+n},[hi,hj,ag,ah,as]=[['#58b04f','#48983f','#2f8fd0','#4aa6e0','#5d5a6a'],['#e6c37a','#d2aa5e','#1f9aa8','#39b3bd','#6a5a5c'],['#e9eef2','#c9d5de','#2a5a94','#3c70ab','#4a4c60']][n];
  rec(g,hi,0,0,AN,AL);const cesped=(y,h)=>{rec(g,hi,0,y,AN,h);for(let i=0;i<26;i++)rec(g,hj,azar(S)*AN,y+azar(S)*(h-2),3,2)};
  /* Grada con los corredores sedientos */
  rec(g,'#7a2b3a',0,24,AN,16);for(let x=2;x<AN;x+=8){rec(g,['#f2b98a','#c98457','#8a5230'][Math.floor(azar(S)*3)],x+1,27,4,4);rec(g,['#ffd23e','#7fd6ee','#fff6e4','#f08a24'][Math.floor(azar(S)*4)],x,31,6,5)}rec(g,'w',0,37,AN,3);
  rec(g,hj,0,40,AN,16);for(const x of SED){rec(g,'k',x-13,40,26,16);rec(g,'#8d3a2c',x-12,41,24,15);rec(g,'w',x-12,41,1,15);rec(g,'w',x+11,41,1,15)}
  rec(g,ag,0,56,AN,80);for(let i=0;i<60;i++)rec(g,ah,azar(S)*AN,57+Math.floor(azar(S)*39)*2,4+azar(S)*8,1);rec(g,hj,0,55,AN,2);
  cesped(136,16);rec(g,hj,0,136,AN,2);for(let x=0;x<AN;x+=16){rec(g,x%32?'w':'r',x,149,16,3)}
  rec(g,as,0,152,AN,80);for(let y=168;y<232;y+=16)for(let x=4;x<AN;x+=24)rec(g,'#ffffff55',x,y-1,12,1);rec(g,'w',0,152,AN,1);rec(g,'w',0,231,AN,1);
  cesped(232,24);(this.f??=[])[n]=c;return c},
cosa(g,q,x,y,iz,t,hu,sem){/* x: borde izquierdo; y: base */const w=AGUA_TIPOS[q];
  if(q==='ci')pon(g,D.ciclo[(t>>3)&1][sem%4],x+w/2,y-1,iz);
  else if(q==='pe')for(const d of[2,0,1])pon(g,D.ciclo[((t>>3)+d)&1][(sem+d)%4],x+11+d*17,y-1,iz);
  else if(q==='mo')pon(g,D.moto,x+w/2,y-1+((t>>2)&1?0:-1)*0,iz);
  else if(q==='co')pon(g,D.coche[sem%2],x+w/2,y-1,iz);
  else if(q==='bo'){if(hu===2){rec(g,'#ffffff66',x+4,y-6,w-8,1);return}for(let i=0;i<3;i++){const X=x+i*15,b=hu===1&&t%10<5?2:0;rec(g,'k',X,y-11+b,14,9-b);rec(g,i%2?'w':'r',X+1,y-10+b,12,7-b);rec(g,'#ffffff77',X+2,y-9+b,8,1)}}
  else{const col={oc:'r',do:'y',ka:'g'}[q],n={oc:4,do:2,ka:1}[q];rec(g,'k',x+4,y-9,w-8,8);rec(g,'k',x,y-7,w,4);rec(g,col,x+4,y-8,w-8,6);rec(g,col,x+1,y-6,w-2,2);rec(g,'T',x+8,y-7,w-16,3);
    const pe=(t>>4)&1;for(let i=0;i<n;i++){const X=x+w/2+(i-(n-1)/2)*18;rec(g,'w',X-1+(pe?3:-3),y-14,2,5);rec(g,'w',X-1+(pe?3:-3),y-3,2,4);rec(g,'k',X-3,y-13,6,6);rec(g,'s',X-2,y-12,4,4);rec(g,'h',X-2,y-13,4,2);rec(g,'w',X-3,y-8,6,3)}}},
pinta(S,g,T){const p=S.p,t=S.t;g.drawImage(this.fondo(S.nivel-1),0,0);
  SED.forEach((x,i)=>{pon(g,D.sed[S.lleno[i]?'s':'q'],x,56+(S.lleno[i]&&(t+i*9)%30<15?-2:0));if(S.lleno[i])pon(g,D.botella,x+8,50);else if((t+i*30)%150<60){rec(g,'w',x-13,41,9,8);pon(g,D.gota,x-8,48)}});
  const pj=()=>{const y=24+(p.h?p.y:p.f)*16+15-(p.h?Math.sin(p.h/8*Math.PI)*5:0);
    if(S.fase==='muere'&&S.como==='agua'){const r=Math.min(12,(100-S.ft)/3);rec(g,'w',p.x-r,y-5,r*2,1);rec(g,'c',p.x-r/2,y-8,r,1);if(S.ft>50)rec(g,'w',p.x-1,y-14+(100-S.ft)/8,2,5);return}
    const d=S.fase==='muere'?D.agu.m:p.dir==='u'?D.agu.e:p.h?D.agu.a:D.agu.q;pon(g,d,p.x,y,p.dir==='l'||(p.dir==='u'&&p.h&&p.f0%2));if(S.fase!=='muere'&&p.dir!=='u')pon(g,D.botella,p.x+(p.dir==='l'?-7:7),y-3)};
  for(const c of S.ca){c.xs.forEach((x,i)=>this.cosa(g,c.q,Math.round(x),AFY(c.f)+15,c.v<0,t,c.q==='bo'?this.hunde(S,i):0,i+c.f));if(S.fase!=='gana'&&p.f===c.f)pj()}
  if(S.fase!=='gana'&&![2,3,4,5,6,8,9,10,11,12].includes(p.f))pj();
  const s=Math.ceil(S.tiempo/60);this.marco(S,g,T,D.caraA,T.tiempo,'');rec(g,'M',56,14,120,5);rec(g,s<11&&t%20<10?'w':s<11?'r':'c',56,14,Math.ceil(120*S.tiempo/2700),5)}};
