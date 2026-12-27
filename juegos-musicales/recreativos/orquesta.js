/* ---------- La orquesta incompleta: cruzar la avenida y el canal para llevar su instrumento a cinco músicos ----------
   Filas de 16 px desde y = 24. Carril: [fila, velocidad, qué pasa por él, posiciones]. Todo da la vuelta cada 288 px.
   ba baúl con ruedas, mo moto, bu autobús, ta taxi; pi piano, co contrabajo, vi violín, tb tambores que se hunden. */
const COSAS={ba:22,mo:26,bu:56,ta:36,pi:86,co:58,vi:38,tb:44};
const ORQUESTA_NIVELES=[
  [[12,.45,'ba',[0,96,192]],[11,-.55,'ta',[0,130]],[10,.6,'bu',[0,150]],[9,-.85,'mo',[20,110,200]],[8,.55,'ta',[0,100,196]],
   [6,-.4,'co',[0,95,190]],[5,.45,'tb',[0,72,144,216]],[4,-.65,'pi',[0,146]],[3,.4,'vi',[0,66,132,204]],[2,-.5,'co',[0,96,192]]],
  [[12,.6,'ta',[0,96,190]],[11,-.75,'ba',[0,72,150,214]],[10,.8,'bu',[0,140]],[9,-1.3,'mo',[0,130]],[8,.7,'bu',[0,100,196]],
   [6,.5,'vi',[0,70,144,214]],[5,-.55,'co',[0,100,196]],[4,.8,'pi',[0,146]],[3,-.6,'tb',[0,72,144,216]],[2,.55,'vi',[0,72,144,216]]],
  [[12,-.7,'bu',[0,100,196]],[11,1,'mo',[0,90,190]],[10,-.8,'ta',[0,96,192]],[9,1.5,'mo',[0,140]],[8,-.9,'ba',[0,56,144,200]],
   [6,-.7,'co',[0,110,200]],[5,.6,'tb',[0,72,144,216]],[4,-1,'pi',[0,150]],[3,.8,'vi',[0,72,150,214]],[2,-.65,'tb',[0,72,144,216]]]];
const ATRIL=[24,68,112,156,200],AFY=f=>24+f*16;
const Orquesta={...Comun,id:'orquesta',mando:'cruz',niveles:3,
nueva(nivel=1){const S={j:'orquesta',nivel,vuelta:1,puntos:0,vidas:4,sem:5,extra:0};this.monta(S);return S},
monta(S){S.lleno=[0,0,0,0,0];S.ca=ORQUESTA_NIVELES[S.nivel-1].map(([f,v,q,xs])=>({f,v:v*(1+(S.vuelta-1)*.2),q,xs:xs.map(x=>x-60)}));S.t=0;this.otra(S)},
otra(S){Object.assign(S,{fase:'listo',ft:S.lleno.some(x=>x)?30:80,pops:[],como:0});this.sale(S)},
sale(S){S.p={x:112,f:13,h:0,x0:112,f0:13,x1:112,f1:13,dir:'u',m:13};S.tiempo=45*60},
/* La percusión, el contrabajo, la trompeta, el violín y la flauta suenan cuando su músico está servido */
voces:S=>S.lleno,
hunde:(S,i)=>{const c=(S.t+i*75)%330;return i%2?0:c>280?2:c>230?1:0},
paso(S,k,ev){for(const c of S.ca)c.xs=c.xs.map(x=>{x+=c.v;return x<-88?x+312:x>224?x-312:x});
  if(!this.fases(S,ev,3))return;const p=S.p;if(--S.tiempo<=0)return this.muere(S,ev);
  const carril=S.ca.find(c=>c.f===p.f1);
  /* Cada toque es un salto y se guarda si llega a mitad del anterior; dejar pulsado repite, con una pausa */
  for(const q of'udlr')if(k['p'+q])p.cola=q;if(p.re)p.re--;
  if(!p.h){const q=p.cola||(p.re?'':k.u?'u':k.d?'d':k.l?'l':k.r?'r':'');p.cola='';if(q){p.re=20;p.dir=q;const f=p.f+(q==='u'?-1:q==='d'?1:0);let x=p.x+(q==='l'?-16:q==='r'?16:0),si=f<=13;if(f>6||f<2)x=Math.max(8,Math.min(216,x));
      if(f===1){const i=ATRIL.findIndex((s,i)=>Math.abs(s-x)<13&&!S.lleno[i]);if(i<0)si=false;else{x=ATRIL[i];p.meta=i}}
      if(si){p.h=8;p.x0=p.x;p.f0=p.f;p.x1=x;p.f1=f;ev('hop')}}}
  if(p.h){p.h--;const a=1-p.h/8;p.x=p.x0+(p.x1-p.x0)*a;p.y=p.f0+(p.f1-p.f0)*a;p.f=p.h>3?p.f0:p.f1;
    if(!p.h){p.x=p.x1;if(p.f<p.m){p.m=p.f;this.suma(S,10,undefined,0,ev)}
      if(p.f===1){S.lleno[p.meta]=1;const n=200+Math.floor(S.tiempo/60)*10;this.suma(S,n,p.x,40,ev);if(S.lleno.every(x=>x))return this.gana(S,ev,1000);ev('regalo');this.sale(S);return}}}
  if(p.f>=8&&p.f<=12){const c=S.ca.find(c=>c.f===p.f),w=COSAS[c.q];if(c.xs.some(x=>p.x+4>x+2&&p.x-4<x+w-2)){S.como='golpe';return this.muere(S,ev)}}
  if(p.f>=2&&p.f<=6&&!p.h){const c=S.ca.find(c=>c.f===p.f),w=COSAS[c.q],i=c.xs.findIndex((x,i)=>p.x>x-1&&p.x<x+w+1&&!(c.q==='tb'&&this.hunde(S,i)===2));if(i<0){S.como='agua';return this.muere(S,ev)}
    p.x+=c.v;if(p.x<0||p.x>AN){S.como='agua';return this.muere(S,ev)}}},
fondo(n){if(this.f?.[n])return this.f[n];const c=lienzo(AN,AL),g=c.getContext('2d'),S={sem:9+n},[ac,ad,ag,ah,as]=[['#d9b48a','#c79c6e','#2f7fb8','#4a9ad0','#5d5a6a'],['#8f86b8','#7a70a4','#23407e','#3a5ca0','#3d3752'],['#b8c0cc','#9aa4b4','#1a5a66','#2a7480','#33303f']][n];
  const acera=(y,h)=>{rec(g,ac,0,y,AN,h);for(let a=y;a<y+h;a+=8)for(let x=(a/8%2)*8;x<AN;x+=16)rec(g,ad,x,a,1,8);for(let a=y+7;a<y+h;a+=8)rec(g,ad,0,a,AN,1)};
  /* Fachada del teatro: marquesina de bombillas y cinco puertas al foso */
  rec(g,'#7f2332',0,24,AN,32);rec(g,'#5e1826',0,24,AN,3);for(let x=0;x<AN;x+=8){rec(g,'y',x+2,28,3,3);rec(g,'Y',x+6,33,2,2)}rec(g,'#d8911c',0,36,AN,3);
  for(const x of ATRIL){rec(g,'#d8911c',x-14,38,28,18);rec(g,'#2c1636',x-12,40,24,16);rec(g,'#44264f',x-12,52,24,4)}
  rec(g,ag,0,56,AN,80);for(let i=0;i<64;i++)rec(g,ah,azar(S)*AN,57+Math.floor(azar(S)*39)*2,4+azar(S)*8,1);rec(g,ad,0,55,AN,2);
  acera(136,16);rec(g,'k',0,136,AN,1);for(let x=0;x<AN;x+=16)rec(g,x%32?'w':'m',x,149,16,3);
  rec(g,as,0,152,AN,80);for(let y=168;y<232;y+=16)for(let x=4;x<AN;x+=24)rec(g,'#ffffff44',x,y-1,12,1);rec(g,'w',0,152,AN,1);rec(g,'w',0,231,AN,1);
  acera(232,24);if(n)for(let x=20;x<AN;x+=60){g.fillStyle='#ffd23e22';g.beginPath();g.moveTo(x,136);g.lineTo(x+26,232);g.lineTo(x-26,232);g.fill()}(this.f??=[])[n]=c;return c},
cosa(g,q,x,y,iz,t,hu,sem){/* x: borde izquierdo; y: base */const w=COSAS[q],X=x+w/2;
  if(q==='ba')pon(g,D.baul[(t>>3)&1],X,y,iz);else if(q==='mo')pon(g,D.moto,X,y-1,iz);else if(q==='ta')pon(g,D.taxi[sem%2],X,y-1,iz);else if(q==='bu')pon(g,D.bus[sem%2],X,y-1,iz);
  else if(q==='pi')pon(g,D.piano,X,y);else if(q==='co')pon(g,D.bajo,X,y,iz);else if(q==='vi')pon(g,D.viol,X,y,iz);
  else{if(hu===2){rec(g,'#ffffff66',x+4,y-6,w-8,1);return}for(let i=0;i<3;i++){const a=x+i*15,b=hu===1&&t%10<5?2:0;rec(g,'k',a,y-13+b,14,12-b);rec(g,'w',a+1,y-12+b,12,4);rec(g,'#d9d0c0',a+3,y-11+b,8,2);rec(g,['r','b','r'][i],a+1,y-8+b,12,6-b);for(const e of[2,6,10])rec(g,'y',a+e,y-8+b,1,5-b)}}},
pinta(S,g,T){const p=S.p,t=S.t;g.drawImage(this.fondo(S.nivel-1),0,0);
  ATRIL.forEach((x,i)=>{const y=56+(S.lleno[i]&&(t+i*9)%30<15?-1:0);pon(g,D.mus[S.lleno[i]?'s':'q'],x-(S.lleno[i]?2:0),y);if(S.lleno[i]){pon(g,D.ins[i],x+6,y-1);if((t+i*22)%90<45)pon(g,D.notita,x-8,44-((t+i*22)%90)/6)}else if((t+i*30)%170<110){rec(g,'k',x-14,27,13,13);rec(g,'w',x-13,28,11,11);rec(g,'w',x-5,39,2,2);pon(g,D.ins[i],x-7.5,38)}});
  const pj=()=>{const y=24+(p.h?p.y:p.f)*16+15-(p.h?Math.sin(p.h/8*Math.PI)*5:0);
    if(S.fase==='muere'&&S.como==='agua'){const r=Math.min(12,(100-S.ft)/3);rec(g,'w',p.x-r,y-5,r*2,1);rec(g,'c',p.x-r/2,y-8,r,1);if(S.ft>50)rec(g,'w',p.x-1,y-14+(100-S.ft)/8,2,5);return}
    const d=S.fase==='muere'?D.uti.m:p.dir==='u'?D.uti.e:p.h?D.uti.a:D.uti.q;pon(g,d,p.x,y,p.dir==='l'||(p.dir==='u'&&p.h&&p.f0%2));if(S.fase!=='muere')pon(g,D.funda,p.x+(p.dir==='u'?0:p.dir==='l'?-6:6),y-(p.dir==='u'?4:2),p.dir==='l')};
  for(const c of S.ca){c.xs.forEach((x,i)=>this.cosa(g,c.q,Math.round(x),AFY(c.f)+15,c.v<0,t,c.q==='tb'?this.hunde(S,i):0,i+c.f));if(S.fase!=='gana'&&p.f===c.f)pj()}
  if(S.fase!=='gana'&&![2,3,4,5,6,8,9,10,11,12].includes(p.f))pj();
  const s=Math.ceil(S.tiempo/60);this.marco(S,g,T,D.caraU,T.tiempo,'');rec(g,'M',56,14,120,5);rec(g,s<11&&t%20<10?'w':s<11?'r':'c',56,14,Math.ceil(120*S.tiempo/2700),5)}};
