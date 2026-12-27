/* Dibujos que comparten varios juegos: personas articuladas, público, focos, telón y tarima. La luz llega de arriba a la izquierda. */
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const azarDe=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const tinte=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(mix(v,y[i],t)).toString(16).padStart(2,'0')).join('')};
const osc=(c,t=.25)=>tinte(c,'#120a3a',t),cla=(c,t=.25)=>tinte(c,'#fffbe8',t);
const trazo=(g,c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const poli=(g,c,...p)=>{g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()};
const circ=(g,c,x,y,r,ry=r)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,ry,0,0,TAU);g.fill()};
const caja=(g,c,x,y,w,h,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const degr=(g,x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
const PIEL=['#f3c7a2','#c98a5e','#8a5636','#f0b78c','#a56a42'];
/* Sombreros, en el sistema de la cabeza: centro en 0,0 y radio 9 */
const GORROS={
  copa(g,c){caja(g,c,-7.5,-24,15,17,1.5);caja(g,osc(c,.35),2.5,-24,5,17,1);caja(g,'#ffd24d',-7.5,-11.5,15,3.4);circ(g,c,0,-7.5,13,2.6)},
  bombin(g,c){g.fillStyle=c;g.beginPath();g.arc(0,-6,9,Math.PI,TAU);g.fill();caja(g,osc(c,.4),-9,-8.5,18,2.8);circ(g,c,0,-5.5,13,2.2)},
  fedora(g,c){poli(g,c,-8.5,-6,-7.5,-15,-2,-14,2,-16,7.5,-14.5,8.5,-6);caja(g,osc(c,.5),-8.6,-9,17.2,3);circ(g,c,0,-5.8,14.5,2.6)},
  marinero(g,c){caja(g,c,-8.5,-15,17,7,3);caja(g,'#2742c9',-9,-9.5,18,3.4,1.6);circ(g,'#e8413c',0,-15.5,2.6)},
  corona(g,c){poli(g,c,-8.5,-5.5,-10,-17,-5,-11.5,0,-19,5,-11.5,10,-17,8.5,-5.5);for(const x of[-10,0,10])circ(g,'#ff5d8f',x,x?-17.5:-19.5,1.9);caja(g,osc(c,.25),-8.5,-8,17,2.6,1)},
  vaquero(g,c){g.fillStyle=c;g.beginPath();g.moveTo(-17,-10);g.quadraticCurveTo(-8,-3,0,-3.8);g.quadraticCurveTo(8,-3,17,-10);g.quadraticCurveTo(11,-7,8,-8);g.lineTo(6,-18);g.quadraticCurveTo(0,-14,-6,-18);g.lineTo(-8,-8);g.quadraticCurveTo(-11,-7,-17,-10);g.fill();caja(g,osc(c,.45),-7.6,-9.8,15.2,2.6)},
  bruja(g,c){g.fillStyle=c;g.beginPath();g.moveTo(-9,-6);g.quadraticCurveTo(-4,-18,5,-31);g.quadraticCurveTo(9,-30,10,-25);g.quadraticCurveTo(6,-18,9,-6);g.fill();caja(g,'#ffd24d',-8,-10,16.5,3.4);circ(g,c,0,-6,16,2.8)},
  pirata(g,c){g.fillStyle=c;g.beginPath();g.moveTo(-17,-4);g.quadraticCurveTo(-13,-17,0,-19);g.quadraticCurveTo(13,-17,17,-4);g.quadraticCurveTo(0,-11,-17,-4);g.fill();trazo(g,'#ffd24d',1.4,-15,-6,-7,-9.500,0,-10.300,7,-9.500,15,-6);circ(g,'#fff',0,-14,2.4);trazo(g,'#fff',1.2,-3,-10.800,3,-11.500)},
  plumas(g,c){for(const[a,l]of[[-.75,18],[-.38,23],[0,26],[.38,23],[.75,18]]){g.save();g.rotate(a);circ(g,a%.7?c:cla(c,.3),0,-8-l/2,3.6,l/2);trazo(g,osc(c,.3),.7,0,-9,0,-7-l*.9);g.restore()}caja(g,'#ffd24d',-9,-8.5,18,3.4,1.6);circ(g,'#fff',0,-7,2)},
  gato(g,c){for(const s of[-1,1]){poli(g,c,s*2.500,-8,s*7,-18.500,s*10,-4);poli(g,'#ffb3cf',s*4.700,-9,s*7,-15,s*8.600,-7)}caja(g,c,-8.8,-9,17.6,3,1.5)},
  gorra(g,c){g.fillStyle=c;g.beginPath();g.arc(0,-3.500,9.4,Math.PI,TAU);g.fill();caja(g,osc(c,.25),-1,-5.500,15,3.2,1.6)}
};
/* Persona de 100 unidades de alto con los pies en (x,y). p: postura; en los ángulos 0 es hacia abajo y positivo, hacia fuera.
   o: piel, pelo, melena, top, dibujo del top, pant, falda, zap, gorro:[tipo,color], canta, mira(-1..1) */
function persona(g,x,y,h,o,p={}){
  const piel=o.piel||PIEL[0],top=o.top||'#e8413c',pant=o.pant||'#1c2350',zap=o.zap||'#14141f',s=h/100;
  const A=p.bi||[.25,.1],B=p.bd||[.25,.1],C=p.pi||[.1,.05],E=p.pd||[.1,.05];
  g.save();g.translate(x,y-(p.y||0)*s);g.scale(s*(p.vuelta==null?1:p.vuelta),s);g.lineCap=g.lineJoin='round';
  const P=(sx,sy,l,a,b,m1,m2)=>[sx,sy,sx+l*Math.sin(a)*m1,sy+Math.cos(a)*m1,sx+l*Math.sin(a)*m1+l*Math.sin(b)*m2,sy+Math.cos(a)*m1+Math.cos(b)*m2];
  const inc=p.inc||0,cad=-46+(p.baja||0);
  /* piernas */
  const L=[P(-5,cad,-1,C[0],C[1],21,22),P(5,cad,1,E[0],E[1],21,22)];
  const corto=o.corto||o.falda;
  const pierna=(q,k)=>{const c=corto?piel:pant,d=k?osc(c,.2):c;trazo(g,d,9.5,...q.slice(0,4));trazo(g,d,8,...q.slice(2));if(o.medias)trazo(g,o.medias,7.4,...q.slice(2));
    if(o.botas)trazo(g,k?osc(zap,.15):zap,9,mix(q[2],q[4],.35),mix(q[3],q[5],.35),q[4],q[5]);
    const f=k?1:-1,a=k?E[1]:C[1];g.save();g.translate(q[4],q[5]);g.rotate(-f*clamp(a,-1.7,1.7)*.8);g.fillStyle=k?osc(zap,.15):zap;g.beginPath();g.ellipse(f*3,2.4,7,3.4,0,0,TAU);g.fill();if(o.tacon)caja(g,g.fillStyle,-f*3-1,2,2.4,5);g.restore()};
  pierna(L[1],1);pierna(L[0],0);
  if(o.corto&&!o.falda){for(const q of L)trazo(g,pant,11.500,q[0],q[1],mix(q[0],q[2],.6),mix(q[1],q[3],.6))}
  g.translate(0,cad);g.rotate(inc);
  const brazo=(sx,l,a,k)=>{const q=P(sx,-31,l,a[0],a[1],16,15);const m=k?osc(top,.18):top,pi=k?osc(piel,.12):piel;
    trazo(g,pi,6,...q);if(o.manga!==0)trazo(g,m,7.6,q[0],q[1],q[2],q[3]);if(o.manga===2)trazo(g,m,7,...q);if(o.guante)trazo(g,o.guante,6.6,mix(q[2],q[4],.2),mix(q[3],q[5],.2),q[4],q[5]);circ(g,o.guante||pi,q[4],q[5],3.7);return q};
  let qd=null,qi=null;if(!p.brazosDelante){qd=brazo(10,1,B,1)}
  if(o.capa){g.fillStyle=o.capa;g.beginPath();g.moveTo(-10,-33);g.lineTo(10,-33);g.quadraticCurveTo(20,0,17,30);g.quadraticCurveTo(0,36,-17,30);g.quadraticCurveTo(-20,0,-10,-33);g.fill()}
  /* tronco */
  const tr0=()=>{g.beginPath();g.moveTo(-12.500,-32);g.quadraticCurveTo(0,-37,12.500,-32);g.quadraticCurveTo(o.falda?8:11,-14,o.falda?8:10,2);g.lineTo(o.falda?-8:-10,2);g.quadraticCurveTo(o.falda?-8:-11,-14,-12.500,-32);g.closePath()};
  tr0();g.fillStyle=top;g.fill();g.save();tr0();g.clip();
  if(o.dib==='rayas')for(let i=0;i<6;i++)caja(g,o.dib2||'#fff',-15,-31+i*6,30,2.8);
  if(o.dib==='lunares')for(let i=0;i<14;i++)circ(g,o.dib2||'#fff',-11+(i%4)*7.500+(i>>2)%2*3.500,-29+(i>>2)*8,1.7);
  if(o.dib==='chaleco'){poli(g,'#fff',-5,-36,5,-36,0,-14);trazo(g,o.dib2||'#e8413c',2.6,0,-30,0,-17);for(const v of[-10,-5])circ(g,'#ffd24d',0,v,1.1)}
  if(o.dib==='pajarita'){poli(g,'#fff',-6,-37,6,-37,0,-10)}
  if(o.dib==='flecos'){for(let i=0;i<9;i++)trazo(g,o.dib2||'#ffd24d',1.500,-12+i*3,-24,-12+i*3,-15);trazo(g,o.dib2||'#ffd24d',2,-13,-24.500,13,-24.500)}
  if(o.dib==='estrella'){g.save();g.translate(0,-19);g.fillStyle=o.dib2||'#ffd24d';g.beginPath();for(let i=0;i<10;i++){const r=i%2?3.2:7.5,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.restore()}
  if(o.dib==='escote')poli(g,piel,-7,-37,7,-37,0,-26);
  if(o.dib==='peto'){caja(g,o.dib2||'#2742c9',-7,-24,14,30,2);trazo(g,o.dib2||'#2742c9',2.6,-7,-24,-8,-36);trazo(g,o.dib2||'#2742c9',2.6,7,-24,8,-36);circ(g,'#ffd24d',-6,-22,1.2);circ(g,'#ffd24d',6,-22,1.2)}
  g.fillStyle='#120a3a2e';g.beginPath();g.moveTo(5,-40);g.quadraticCurveTo(9,-18,3,4);g.lineTo(20,4);g.lineTo(20,-40);g.fill();g.restore();
  if(o.cinto)caja(g,o.cinto,-10.300,-2.500,20.600,4,1);
  if(o.falda){const v=p.vuelo||0,l=o.largo||20;g.fillStyle=o.falda;g.beginPath();g.moveTo(-8,-1);g.quadraticCurveTo(-13-v,l*.5,-16-v,l);for(let i=0;i<6;i++){const a=mix(-16-v,16+v,i/6),b=mix(-16-v,16+v,(i+1)/6);g.quadraticCurveTo((a+b)/2,l+5,b,l)}g.quadraticCurveTo(13+v,l*.5,8,-1);g.fill();
    g.save();g.clip();if(o.faldaDib==='lunares')for(let i=0;i<20;i++)circ(g,'#fff',-20+(i%7)*7+(i/7|0)%2*3.500,4+(i/7|0)*8,1.9);if(o.faldaDib==='volantes')for(let i=1;i<4;i++)trazo(g,cla(o.falda,.35),2.4,-28,l*i/3-2,28,l*i/3-2);g.fillStyle='#120a3a2e';g.fillRect(4,-2,40,60);g.restore()}
  /* cuello y cabeza */
  trazo(g,osc(piel,.15),6.4,0,-33,0,-39);
  if(o.dib==='pajarita'||o.pajarita){poli(g,o.pajarita||'#e8413c',-5.500,-37.500,0,-35,-5.500,-32);poli(g,o.pajarita||'#e8413c',5.500,-37.500,0,-35,5.500,-32)}
  if(o.panuelo){poli(g,o.panuelo,-8,-35,8,-35,0,-26)}
  g.save();g.translate(0,-46);g.rotate(p.cab||0);const m=(o.mira||0)+(p.mira||0),pelo=o.pelo||'#33202a';
  if(o.melena){g.fillStyle=pelo;g.beginPath();g.moveTo(-10,-4);g.quadraticCurveTo(-13,10,-9-(p.vuelo||0)*.3,14);g.lineTo(9+(p.vuelo||0)*.3,14);g.quadraticCurveTo(13,10,10,-4);g.fill()}
  if(o.mono)circ(g,pelo,m*-5,-12.500,5);
  circ(g,piel,-9*(1-Math.abs(m)*.1)+m,1,2,2.6);circ(g,piel,9+m,1,2,2.6);circ(g,piel,0,0,9,10);
  g.save();g.beginPath();g.ellipse(0,0,9,10,0,0,TAU);g.clip();g.fillStyle='#120a3a24';g.beginPath();g.ellipse(-3.500,-1,10,13,0,0,TAU);g.rect(20,-20,-40,40);g.fill('evenodd');
  g.fillStyle=pelo;g.beginPath();g.moveTo(-12,-1);g.quadraticCurveTo(-8,-6,-1+m*3,-6);g.quadraticCurveTo(7,-6,11,-1);g.lineTo(12,-13);g.lineTo(-12,-13);g.fill();g.restore();
  for(const e of[-3.600,3.600]){circ(g,'#1a1530',e+m*3,-.4,1.25,1.6);trazo(g,osc(pelo,.2),1,e+m*3-1.900,-3.600,e+m*3+1.900,-3.800)}
  circ(g,'#ff5d6c40',-5.500+m*3,3,1.900);circ(g,'#ff5d6c40',5.500+m*3,3,1.900);
  if(o.canta||p.canta){circ(g,'#5c1026',m*3,5.200,2.300,2.300*(p.canta||1)+.6);circ(g,'#ff8a8a',m*3,6.300,1.300,.8)}else{g.strokeStyle='#7a2433';g.lineWidth=1.200;g.beginPath();g.arc(m*3,3.400,2.800,.35,Math.PI-.35);g.stroke()}
  if(o.bigote){g.strokeStyle=pelo;g.lineWidth=1.600;g.beginPath();g.moveTo(-4.500+m*3,3.600);g.quadraticCurveTo(-2+m*3,1.800,m*3,3);g.quadraticCurveTo(2+m*3,1.800,4.500+m*3,3.600);g.stroke()}
  if(o.barba){g.fillStyle=pelo;g.beginPath();g.moveTo(-9,2);g.quadraticCurveTo(0,6,9,2);g.quadraticCurveTo(7,14,0,14);g.quadraticCurveTo(-7,14,-9,2);g.fill();trazo(g,'#7a2433',1.300,-2,6.300,2,6.300)}
  if(o.bigotes)for(const k of[-1,1])for(const j of[0,1])trazo(g,'#fff',.8,k*5,3+j*2,k*12,1.500+j*4);
  if(o.parche){caja(g,'#14141f',1.500+m*3,-2.500,5,4.600,2);trazo(g,'#14141f',1,-9,-5,9,-3)}
  if(o.flor)for(let i=0;i<5;i++)circ(g,i?o.flor:o.flor,-7+Math.cos(i*TAU/5)*2.600,-8+Math.sin(i*TAU/5)*2.600,2.200);
  if(o.gorro)GORROS[o.gorro[0]](g,o.gorro[1]);
  g.restore();
  qi=brazo(-10,-1,A,0);if(p.brazosDelante)qd=brazo(10,1,B,0);
  if(o.enMano)o.enMano(g,qi,qd);
  g.restore();
}
const sombraDe=(g,x,y,r,a=.3)=>{g.fillStyle='rgba(12,8,45,'+a+')';g.beginPath();g.ellipse(x,y,r,r*.2,0,0,TAU);g.fill()};
/* Público de espaldas: filas de cabezas; animo 0..1 levanta los brazos */
function publico(g,W,y,u,cols,filas,t=0,animo=0,sem=3){const r=azarDe(sem);
  for(let f=0;f<filas;f++){const e=1+f*.28,p=u*e,c=cols[Math.min(f,cols.length-1)],Y=y+f*u*.8;
    for(let x=-p+(f%2)*p*.5;x<W+p;x+=p*1.08){const k=r(),j=(r()-.5)*p*.24,b=Math.abs(Math.sin(t*6+k*5))*animo*p*.28;
      circ(g,c,x+j,Y-b,p*.3,p*.34);g.fillStyle=c;g.beginPath();g.roundRect(x+j-p*.48,Y-b+p*.36,p*.96,p*1.7,p*.36);g.fill();
      if(k<.18+animo*.4){const m=p*(.55+.45*animo);for(const s of k<.12?[-1,1]:[k<.3?-1:1])trazo(g,c,p*.17,x+j+s*p*.4,Y-b+p*.6,x+j+s*p*.56,Y-b-m*.5,x+j+s*p*.42+Math.sin(t*6+k*9)*p*.06*animo,Y-b-m*1.25)}}}}
/* Haz de luz de un foco */
function haz(g,x,y,a,l,ab,c,al=.25){const q=g.createLinearGradient(x,y,x+Math.sin(a)*l,y+Math.cos(a)*l);q.addColorStop(0,c+Math.round(al*255).toString(16).padStart(2,'0'));q.addColorStop(1,c+'00');g.fillStyle=q;g.beginPath();g.moveTo(x-2,y);g.lineTo(x+Math.sin(a-ab)*l,y+Math.cos(a-ab)*l);g.lineTo(x+Math.sin(a+ab)*l,y+Math.cos(a+ab)*l);g.lineTo(x+2,y);g.fill()}
/* Telón: pliegues verticales entre x0 y x1, con la caída recogida hacia el lado s */
function telon(g,x0,x1,y0,y1,c,n=7,reco=0,s=-1){const w=(x1-x0)/n;for(let i=0;i<n;i++){const a=x0+i*w;const q=g.createLinearGradient(a,0,a+w,0);q.addColorStop(0,osc(c,.45));q.addColorStop(.35,cla(c,.1));q.addColorStop(.7,c);q.addColorStop(1,osc(c,.5));g.fillStyle=q;g.beginPath();g.moveTo(a-.5,y0);g.lineTo(a+w+.5,y0);
    if(reco){const f=s<0?i/n:1-(i+1)/n,k=x=>s<0?x0+(x-x0)*(1-reco):x1-(x1-x)*(1-reco);const ym=mix(y0,y1,.62);g.quadraticCurveTo(a+w,mix(y0,ym,.7),k(a+w)+.5,ym);g.lineTo(mix(k(a+w),a+w,.3)+.5,y1);g.lineTo(mix(k(a),a,.3)-.5,y1);g.lineTo(k(a)-.5,ym);g.quadraticCurveTo(a,mix(y0,ym,.7),a-.5,y0)}
    else{g.lineTo(a+w+.5,y1);g.quadraticCurveTo(a+w/2,y1+w*.25,a-.5,y1)}g.fill()}}
/* Bambalina: ondas de tela con fleco dorado */
function bambalina(g,W,y,h,c,n=6){const w=W/n;for(let i=0;i<n;i++){const x=i*w;g.fillStyle=degr(g,x,0,x+w,0,osc(c,.3),cla(c,.12),osc(c,.35));g.beginPath();g.moveTo(x-.5,0);g.lineTo(x+w+.5,0);g.lineTo(x+w+.5,y);g.quadraticCurveTo(x+w/2,y+h,x-.5,y);g.fill();g.strokeStyle='#ffd24d';g.lineWidth=Math.max(3,h*.12);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w/2,y+h,x+w,y);g.stroke()}}
/* Tarima de tablas en perspectiva */
function tarima(g,W,H,y,c,cx=W/2){g.fillStyle=degr(g,0,y,0,H,osc(c,.3),c);g.fillRect(0,y,W,H-y);g.strokeStyle=osc(c,.4);g.lineWidth=1.4;g.beginPath();for(let i=-16;i<=16;i++){g.moveTo(cx+i*W*.045,y);g.lineTo(cx+i*W*.17,H)}g.stroke();g.fillStyle=cla(c,.3);g.fillRect(0,y,W,2)}
