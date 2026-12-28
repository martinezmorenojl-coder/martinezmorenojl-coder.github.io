/* ---------- Dibujo de los tableros ----------
   Todo se pinta en lienzos con las medidas de la mesa: 1 unidad = 1 pulgada, y crece hacia arriba. */
const LETRAS={futbol:"'Bowlby One'",baloncesto:"'Bungee'",boxeo:"'Alfa Slab One'",motor:"'Racing Sans One'"};
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const PI=Math.PI,TAU=PI*2;
/* Azar fijo: el mismo tablero sale siempre igual */
function dado(s=7){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const Y=y=>42-y;
function circ(g,x,y,r,a=0,b=TAU){g.beginPath();g.arc(x,y,r,a,b)}
function poli(g,p){g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],Y(q[1])));g.closePath()}
function trazo(g,p,c,w){g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],Y(q[1])));g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function halo(g,x,y,r,c,a=1){const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,c);d.addColorStop(1,'transparent');g.save();g.globalAlpha*=a;g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
/* Rótulo que cabe en w, con contorno y sombra; admite varias líneas */
function rotulo(g,s,x,y,w,h,{f,c='#fff',b='#111',gr=.22,giro=0,sombra=true,peso=''}={}){
  const l=s.split('\n'),k=20;g.save();g.translate(x,y);g.rotate(giro);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  g.font=`${peso} ${k}px ${f},Rubik,sans-serif`;const an=Math.max(...l.map(t=>g.measureText(t).width)),e=Math.min(w/an,h/(k*l.length*.98));g.scale(e,e);
  l.forEach((t,i)=>{const yy=(i-(l.length-1)/2)*k*.98;
    if(sombra){g.fillStyle=g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=k*gr;g.strokeText(t,1.3,yy+1.5)}
    g.strokeStyle=b;g.lineWidth=k*gr;g.strokeText(t,0,yy);g.fillStyle=c;g.fillText(t,0,yy)});g.restore()}
const dosLineas=s=>{const p=s.split(' '),m=Math.ceil(p.length/2);return p.slice(0,m).join(' ')+'\n'+p.slice(m).join(' ')};

function grada(g,az,x0,y0,x1,y1,cols,dens=16){ /* público visto de lejos */
  const n=(x1-x0)*(y1-y0)*dens;for(let i=0;i<n;i++){const x=x0+az()*(x1-x0),y=y0+az()*(y1-y0),r=.1+az()*.09;
    g.fillStyle=cols[az()*cols.length|0];g.globalAlpha=.5+az()*.5;g.beginPath();g.ellipse(x,y+.13,r*1.25,r*1.1,0,0,TAU);g.fill();g.fillStyle=['#e8b48f','#c98a62','#8a5a3b','#f0c8a6'][az()*4|0];circ(g,x,y-.05,r*.72);g.fill()}
  g.globalAlpha=1}
function grano(g,az,n,x0,y0,w,h,c,a){for(let i=0;i<n;i++){g.globalAlpha=az()*a;g.fillStyle=c[az()*c.length|0];g.fillRect(x0+az()*w,y0+az()*h,.05,.05)}g.globalAlpha=1}

/* Balones con volumen */
function balonFutbol(g,x,y,r,giro=.3){g.save();g.translate(x,y);halo(g,r*.25,r*.35,r*1.5,'rgba(0,0,0,.75)');circ(g,0,0,r);g.clip();
  const d=g.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.05);d.addColorStop(0,'#fff');d.addColorStop(.6,'#dfe5ea');d.addColorStop(1,'#707b86');g.fillStyle=d;g.fillRect(-r,-r,2*r,2*r);g.rotate(giro);
  const pent=(cx,cy,s,a,ax=1)=>{g.save();g.translate(cx,cy);g.rotate(a);g.scale(ax,1);g.beginPath();for(let i=0;i<5;i++)g.lineTo(Math.sin(i*TAU/5)*s,-Math.cos(i*TAU/5)*s);g.closePath();const q=g.createLinearGradient(-s,-s,s,s);q.addColorStop(0,'#3b4653');q.addColorStop(1,'#0c1015');g.fillStyle=q;g.fill();g.restore()};
  g.strokeStyle='#8a949e';g.lineWidth=r*.035;g.lineCap='round';
  for(let i=0;i<5;i++){const a=i*TAU/5-PI/2,c=Math.cos(a),s=Math.sin(a),a2=a+TAU/10,b=a-TAU/10;
    g.beginPath();g.moveTo(c*r*.3,s*r*.3);g.lineTo(c*r*.62,s*r*.62);g.moveTo(c*r*.62,s*r*.62);g.lineTo(Math.cos(a2)*r*.74,Math.sin(a2)*r*.74);g.moveTo(c*r*.62,s*r*.62);g.lineTo(Math.cos(b)*r*.74,Math.sin(b)*r*.74);
    g.moveTo(Math.cos(a2)*r*.74,Math.sin(a2)*r*.74);g.lineTo(Math.cos(a2)*r,Math.sin(a2)*r);g.stroke()}
  pent(0,0,r*.31,0);for(let i=0;i<5;i++){const a=i*TAU/5+TAU/10;pent(Math.sin(a)*r*.93,-Math.cos(a)*r*.93,r*.3,a+PI,1)}
  g.restore();halo(g,x-r*.38,y-r*.45,r*.45,'rgba(255,255,255,.9)')}
function balonBasket(g,x,y,r,giro=.4){g.save();g.translate(x,y);halo(g,r*.25,r*.35,r*1.5,'rgba(0,0,0,.75)');circ(g,0,0,r);g.clip();
  const d=g.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.05);d.addColorStop(0,'#ffb066');d.addColorStop(.55,'#df6a1c');d.addColorStop(1,'#6d2706');g.fillStyle=d;g.fillRect(-r,-r,2*r,2*r);
  const az=dado(3);grano(g,az,1500,-r,-r,2*r,2*r,['#7d2f08','#ffb375'],.4);g.rotate(giro);g.strokeStyle='#1d0d05';g.lineWidth=r*.06;
  g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.moveTo(0,-r);g.lineTo(0,r);g.stroke();for(const s of[-1,1]){circ(g,s*r*1.25,0,r*.85);g.stroke()}
  g.restore();halo(g,x-r*.38,y-r*.45,r*.5,'rgba(255,240,220,.75)')}
function guante(g,x,y,e,c,inv,giro=0){g.save();g.translate(x,y);g.rotate(giro);g.scale(inv?-e:e,e);g.lineJoin='round';
  const f=(a,b)=>{const d=g.createLinearGradient(-2,-2,1.6,2.6);d.addColorStop(0,a);d.addColorStop(1,b);return d};
  halo(g,.4,.8,3.4,'rgba(0,0,0,.6)');g.lineWidth=.16;g.strokeStyle='#160406';
  g.beginPath();g.moveTo(-1.1,1.5);g.lineTo(-1.15,3.1);g.quadraticCurveTo(0,3.5,1.2,3.1);g.lineTo(1.1,1.5);g.closePath();g.fillStyle=f('#fff','#b9b2a6');g.fill();g.stroke();
  g.beginPath();g.moveTo(-1.2,1.8);g.bezierCurveTo(-2.2,.4,-2.2,-1.6,-.9,-2.2);g.bezierCurveTo(.4,-2.8,2,-2.2,2.1,-.7);g.bezierCurveTo(2.2,.5,1.7,1.2,1.2,1.8);g.quadraticCurveTo(0,2.2,-1.2,1.8);g.closePath();g.fillStyle=f(c[0],c[1]);g.fill();g.stroke();
  g.beginPath();g.moveTo(1.5,1.1);g.bezierCurveTo(2.6,.6,2.5,-.8,1.6,-.9);g.bezierCurveTo(.8,-1,.2,-.6,.1,-.1);g.bezierCurveTo(.5,.1,1,.4,1.5,1.1);g.closePath();g.fillStyle=f(c[0],c[1]);g.fill();g.stroke();
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=.2;g.lineCap='round';g.beginPath();g.moveTo(-1.45,-.4);g.quadraticCurveTo(-1.4,-1.4,-.6,-1.75);g.stroke();
  g.strokeStyle='#160406';g.lineWidth=.07;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-.5,1.75+i*.4);g.lineTo(.5,2+i*.4);g.moveTo(.5,1.75+i*.4);g.lineTo(-.5,2+i*.4);g.stroke()}g.restore()}
/* Monoplaza visto desde arriba */
function bolido(g,x,y,e,giro,c='#d3131b'){g.save();g.translate(x,y);g.rotate(giro);g.scale(e,e);halo(g,.5,.6,4.6,'rgba(0,0,0,.65)');
  const caja=(a,b,w,h,r,f)=>{g.beginPath();g.roundRect(a-w/2,b-h/2,w,h,r);g.fillStyle=f;g.fill()};
  const rueda=(a,b,w,h)=>{const d=g.createLinearGradient(a-w/2,0,a+w/2,0);d.addColorStop(0,'#050506');d.addColorStop(.45,'#4a4a50');d.addColorStop(1,'#08080a');caja(a,b,w,h,.12,d);g.fillStyle='#ffd21f';g.fillRect(a-w/2+.06,b-h/2+.1,.05,h-.2);g.fillRect(a+w/2-.11,b-h/2+.1,.05,h-.2)};
  g.strokeStyle='#22252a';g.lineWidth=.09;for(const s of[-1,1]){g.beginPath();g.moveTo(s*.2,-2.1);g.lineTo(s*1.2,-2.3);g.moveTo(s*.2,-1.7);g.lineTo(s*1.2,-2);g.moveTo(s*.3,2.2);g.lineTo(s*1.2,2.4);g.stroke();rueda(s*1.42,-2.15,.6,1.15);rueda(s*1.42,2.35,.72,1.25)}
  const m=g.createLinearGradient(-1,0,1,0);m.addColorStop(0,'#7b060b');m.addColorStop(.35,c);m.addColorStop(.5,'#ff6a5e');m.addColorStop(.65,c);m.addColorStop(1,'#6d0509');
  caja(0,-3.55,2.9,.42,.1,'#15171b');caja(0,-3.5,2.7,.14,.05,c);
  g.beginPath();g.moveTo(-.16,-3.7);g.quadraticCurveTo(0,-3.95,.16,-3.7);g.lineTo(.36,-1.3);g.bezierCurveTo(1.15,-.9,1.15,.2,1.05,1);g.lineTo(.5,2.6);g.lineTo(-.5,2.6);g.lineTo(-1.05,1);g.bezierCurveTo(-1.15,.2,-1.15,-.9,-.36,-1.3);g.closePath();g.fillStyle=m;g.fill();
  caja(0,3.15,2.3,.5,.08,'#15171b');caja(0,3.05,2.1,.16,.04,c);
  g.beginPath();g.ellipse(0,-.55,.3,.55,0,0,TAU);g.fillStyle='#08090b';g.fill();circ(g,0,-.45,.24);g.fillStyle='#ffd21f';g.fill();g.fillStyle='#1b2a3f';g.fillRect(-.2,-.66,.4,.13);
  g.strokeStyle='#111';g.lineWidth=.08;g.beginPath();g.moveTo(0,-1.25);g.lineTo(0,-.85);g.stroke();caja(0,1.1,.22,1.4,.1,'#fff');g.fillStyle='#fff';g.font="italic 700 .8px Rubik,sans-serif";g.textAlign='center';g.fillText('7',.0,-1.55);g.restore()}

const FONDO={
futbol(g,az,l){
  for(let i=0;i<14;i++){g.fillStyle=i%2?'#1f7d35':'#2b9443';g.fillRect(0,i*3,22,3)}
  grano(g,az,26000,0,0,22,42,['#0d4a1c','#58c268','#1a6a2c'],.55);
  /* Media pista: área, punto de penalti y círculo central */
  g.strokeStyle='rgba(255,255,255,.93)';g.lineWidth=.17;g.strokeRect(3.1,Y(33.2),14.35,9.4);g.strokeRect(6.1,Y(33.2),8.35,3.9);circ(g,10.275,Y(26.6),.2);g.fillStyle='#fff';g.fill();
  circ(g,10.275,Y(26.2),3.7,.5,PI-.5);g.stroke();circ(g,10.275,Y(14.6),4.7);g.stroke();
  /* Grada en los bordes y detrás de la portería */
  g.save();g.beginPath();g.rect(0,0,22,42);poli(g,[[1.75,0],[1.75,31.5],[3,34.6],[5.4,37],[15.2,37],[17.6,34.6],[18.8,31.5],[18.8,0]]);g.beginPath();g.rect(0,0,22,42);
  [[1.75,0],[1.75,31.5],[3,34.6],[5.4,37],[15.2,37],[17.6,34.6],[18.8,31.5],[18.8,0]].forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],Y(q[1])));g.closePath();g.clip('evenodd');
  g.fillStyle='#0a1c33';g.fillRect(0,0,22,42);grada(g,az,0,0,22,42,['#ffd21f','#fff','#c8102e','#1b4fa0','#ffd21f','#e6e9ee'],13);
  const s=g.createLinearGradient(0,0,0,42);s.addColorStop(0,'rgba(6,16,34,.42)');s.addColorStop(1,'rgba(6,16,34,.8)');g.fillStyle=s;g.fillRect(0,0,22,42);g.restore();
  trazo(g,[[1.75,0],[1.75,31.5],[3,34.6],[5.4,37],[15.2,37],[17.6,34.6],[18.8,31.5],[18.8,0]],'#fff',.12);
  for(const[x,y]of[[4,30],[17,30],[4,13],[17,13]])halo(g,x,Y(y),7,'rgba(235,255,225,.32)');
  balonFutbol(g,10.275,Y(10.4),2.05)},
baloncesto(g,az,l){
  /* Parqué: tablas con veta */
  for(let x=0,i=0;x<22;x+=.62,i++){let y=-az()*7;while(y<42){const h=4+az()*5,t=az();g.fillStyle=`hsl(${28+t*6},${52+t*12}%,${54+t*13}%)`;g.fillRect(x,y,.62,h);
      g.strokeStyle='rgba(98,52,16,.28)';g.lineWidth=.022;for(let k=0;k<5;k++){const a=x+.06+az()*.5;g.beginPath();g.moveTo(a,y);g.bezierCurveTo(a+(az()-.5)*.24,y+h*.3,a+(az()-.5)*.24,y+h*.7,a,y+h);g.stroke()}
      g.strokeStyle='rgba(60,28,6,.6)';g.lineWidth=.03;g.strokeRect(x,y,.62,h);y+=h}}
  const m='#4b1a78',z='#e8641b';
  g.save();g.globalAlpha=.9;g.fillStyle=m;g.fillRect(6.9,Y(33.4),6.75,12.2);g.restore();
  g.strokeStyle='#fff';g.lineWidth=.19;g.strokeRect(6.9,Y(33.4),6.75,12.2);circ(g,10.275,Y(21.2),3.38,0,PI);g.stroke();
  g.beginPath();g.moveTo(3,Y(33.4));g.lineTo(3,Y(27.5));g.bezierCurveTo(3.2,Y(12.8),17.35,Y(12.8),17.55,Y(27.5));g.lineTo(17.55,Y(33.4));g.stroke();
  g.fillStyle=m;g.fillRect(0,0,1.8,42);g.fillRect(18.75,0,3.25,42);g.beginPath();g.rect(0,0,22,Y(33.4));g.fill();
  g.strokeStyle='#fff';g.lineWidth=.14;g.strokeRect(1.8,Y(33.4),16.95,40);
  g.save();g.beginPath();g.rect(0,0,22,Y(34.2));g.clip();g.globalAlpha=1;for(let i=0;i<24;i++){g.beginPath();g.moveTo(10.275,Y(31.5));const a=PI+i*PI/24;g.lineTo(10.275+Math.cos(a)*30,Y(31.5)+Math.sin(a)*30);g.lineTo(10.275+Math.cos(a+PI/24)*30,Y(31.5)+Math.sin(a+PI/24)*30);g.fillStyle=i%2?'#5f2496':'#3a1262';g.fill()}g.restore();
  circ(g,10.275,Y(11.2),3.6);g.fillStyle=z;g.fill();g.strokeStyle='#fff';g.lineWidth=.2;g.stroke();
  for(const[x,y]of[[5,28],[16,28],[10,17]])halo(g,x,Y(y),7,'rgba(255,240,205,.3)');
  balonBasket(g,10.275,Y(11.2),2.5)},
boxeo(g,az,l){
  g.fillStyle='#7d0c12';g.fillRect(0,0,22,42);
  g.save();g.translate(10.275,Y(28.8));for(let i=0;i<40;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,46,i*TAU/40,(i+.5)*TAU/40);g.fillStyle=i%2?'#a5161c':'#8d0f16';g.fill()}g.restore();
  g.fillStyle='#120a10';g.fillRect(0,0,22,Y(34.4));grada(g,az,0,0,22,Y(34.6),['#3a3340','#5b4a52','#76221f','#2b3350','#8a7a6a'],15);
  for(let i=0;i<34;i++)halo(g,az()*22,az()*6.6,.25+az()*.5,'rgba(255,255,255,.95)');
  /* Lona del cuadrilátero */
  const d=g.createLinearGradient(7,Y(33),13.5,Y(25));d.addColorStop(0,'#e9edf2');d.addColorStop(1,'#b9c4d0');g.fillStyle='#0f2f6b';g.fillRect(6.6,Y(33.8),7.35,9.6);g.fillStyle=d;g.fillRect(7.3,Y(33),5.95,8);
  grano(g,az,3500,7.3,Y(33),5.95,8,['#8795a5','#fff','#9b4a43'],.5);circ(g,10.275,Y(28.8),2.2);g.strokeStyle='#b3131b';g.lineWidth=.22;g.stroke();
  g.fillStyle='#c8161d';g.beginPath();g.moveTo(7.3,Y(25));g.lineTo(9,Y(25));g.lineTo(7.3,Y(26.7));g.fill();g.fillStyle='#1b4fa0';g.beginPath();g.moveTo(13.25,Y(33));g.lineTo(11.5,Y(33));g.lineTo(13.25,Y(31.2));g.fill();
  /* Los dos rincones */
  g.save();g.beginPath();g.moveTo(0,42);g.lineTo(0,Y(17));g.lineTo(10.275,Y(12.6));g.lineTo(10.275,42);g.closePath();g.fillStyle='#b5121a';g.fill();g.beginPath();g.moveTo(22,42);g.lineTo(22,Y(17.4));g.lineTo(10.275,Y(12.6));g.lineTo(10.275,42);g.closePath();g.fillStyle='#15408c';g.fill();g.restore();
  trazo(g,[[0,17],[10.275,12.6],[22,17.4]],'#ffcf3a',.26);
  for(let i=0;i<9;i++)estrella(g,[3,17.6,2.9,17.8,4.6,16.2,9,11.6,10.3][i],Y([19.6,19.8,27.5,28,31.4,31.8,22.6,22.4,34][i]),.42,'#ffcf3a');
  guante(g,8.05,Y(10.6),1.02,['#ff4b46','#8c0a10'],false,.62);guante(g,12.5,Y(10.6),1.02,['#4b8dff','#0b2a6b'],true,-.62);
  estallido(g,10.275,Y(12.4),1.35)},
motor(g,az,l){
  g.fillStyle='#2d7a37';g.fillRect(0,0,22,42);grano(g,az,14000,0,0,22,42,['#14491c','#57a85a'],.5);
  const pista=[[10.275,-1],[10.275,8],[10.275,16],[6.6,20.5],[5.2,25],[4.7,30],[5.6,34.2],[9,37.4],[13.6,37.2],[16.6,34],[16.6,29.5],[15.6,24.5],[13,20],[10.275,16]];
  const via=()=>{g.beginPath();g.moveTo(10.275,Y(-1));g.lineTo(10.275,Y(14.5));g.bezierCurveTo(10.275,Y(19),5.2,Y(19),5,Y(25));g.bezierCurveTo(4.4,Y(33),4.2,Y(38.2),10.5,Y(38.4));g.bezierCurveTo(17.6,Y(38.4),16.9,Y(32),16,Y(27));g.bezierCurveTo(15,Y(20),10.275,Y(20),10.275,Y(14.5))};
  g.lineJoin='round';via();g.strokeStyle='#c9b98a';g.lineWidth=7;g.stroke();via();g.strokeStyle='#fff';g.lineWidth=5.5;g.stroke();via();g.strokeStyle='#d3131b';g.setLineDash([.9,.9]);g.stroke();g.setLineDash([]);
  via();g.strokeStyle='#34373d';g.lineWidth=4.7;g.stroke();g.save();via();g.globalAlpha=.55;g.strokeStyle='#17181b';g.lineWidth=1.5;g.stroke();g.restore();
  grano(g,az,15000,1,1,19,41,['#000','#6a6e76'],.28);via();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.1;g.setLineDash([1.1,1.1]);g.stroke();g.setLineDash([]);
  /* Meta y parrilla */
  for(let i=0;i<10;i++)for(let j=0;j<3;j++){g.fillStyle=(i+j)%2?'#fff':'#0c0d0f';g.fillRect(7.925+i*.47,Y(17.9)+j*.47,.47,.47)}
  g.fillStyle='#8f1016';g.fillRect(0,0,1.8,42);g.fillRect(18.75,0,3.25,42);for(const x of[1.8,18.45])for(let i=0;i<54;i++){g.fillStyle=i%2?'#fff':'#d3131b';g.fillRect(x,i*.8,.3,.8)}
  for(const[x,y]of[[10.3,27],[4,14],[17,14]])halo(g,x,Y(y),7,'rgba(240,248,255,.22)');
  bolido(g,10.275,Y(10.2),.92,0)}};
function estrella(g,x,y,r,c){g.save();g.translate(x,y);g.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.42:r,a=i*PI/5;g.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}g.closePath();g.fillStyle=c;g.strokeStyle='#1b0a08';g.lineWidth=.1;g.stroke();g.fill();g.restore()}
function estallido(g,x,y,r){g.save();g.translate(x,y);for(const[k,c]of[[1.18,'#1b0a08'],[1,'#ffcf3a'],[.62,'#fff']]){g.beginPath();for(let i=0;i<24;i++){const q=(i%2?r*.55:r*(i%4?.85:1.15))*k,a=i*PI/12;g.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}g.closePath();g.fillStyle=c;g.fill()}g.restore()}

/* Luces del tablero: posición, forma y color. Se pintan apagadas aquí y se encienden en la escena */
function luces(J){const L=[],T=J.T,COL=['#ff4a3d','#ffc52e','#39d5ff','#7dff5a'];
  T.metas.forEach((q,i)=>{const[x,y]=q.luz;L.push({t:'flecha',x,y,r:.98,c:COL[i],q})});
  for(const p of J.K.carriles){if(p.id.startsWith('tri'))L.push({t:'punto',x:p.x,y:p.y-2.6,r:.48,c:'#fff2b0',p});else if(/^(fuera|dentro)/.test(p.id))L.push({t:'punto',x:p.x,y:p.y-2.1,r:.42,c:p.id[0]==='f'?'#ff5a3d':'#fff2b0',p})}
  for(let i=0;i<6;i++)L.push({t:'punto',x:10.275+(i-2.5)*1.02,y:7.9-Math.abs(i-2.5)**2*.045,r:.4,c:i===5?'#ff4a3d':'#ffc52e',bono:i+1});
  L.push({t:'punto',x:10.275,y:4.6,r:.62,c:'#39ff7a',salva:true});
  for(const s of J.K.dianas){L.push({t:'punto',x:(s.ax+s.bx)/2+Math.sign(10-(s.ax))*1.15,y:(s.ay+s.by)/2,r:.36,c:'#39d5ff',diana:s})}
  return L}
function flecha(g,x,y,r){g.beginPath();g.moveTo(x,y-r*1.25);g.lineTo(x+r*.92,y+r*.05);g.lineTo(x+r*.42,y+r*.05);g.lineTo(x+r*.42,y+r);g.lineTo(x-r*.42,y+r);g.lineTo(x-r*.42,y+r*.05);g.lineTo(x-r*.92,y+r*.05);g.closePath()}

function pintaTablero(J,L,l,e){
  const c=lienzo(22*e,42*e),g=c.getContext('2d'),az=dado(11),f=LETRAS[J.id],T=J.T;g.scale(e,e);
  FONDO[J.id](g,az,l);
  /* Título en el centro */
  const col={futbol:['#fff','#0a2a14'],baloncesto:['#fff','#3a1262'],boxeo:['#ffcf3a','#2a0407'],motor:['#fff','#8f1016']}[J.id];
  rotulo(g,dosLineas(T.tx[l].n.toUpperCase()),10.275,Y({boxeo:17.5,motor:15,baloncesto:15.6,futbol:15.6}[J.id]),8.4,3.3,{f,c:col[0],b:col[1],gr:.3});
  /* Parte baja: pasillos oscuros con filo de color */
  for(const s of[0,1]){const m=x=>s?mx(x):x;g.save();poli(g,[[m(0),16.1],[m(1.6),14.4],[m(1.6),10.2],[m(6.4),7.3],[m(5.6),2.9],[m(0),5.4]]);g.fillStyle='rgba(8,8,12,.82)';g.fill();g.strokeStyle=T.acento;g.lineWidth=.12;g.stroke();
    poli(g,[[m(1.65),14.6],[m(3.5),15.4],[m(3.5),11.3],[m(6.3),9.4],[m(6.45),7.5],[m(1.65),10.3]]);g.fillStyle=T.color;g.fill();g.strokeStyle='#fff';g.lineWidth=.09;g.stroke();g.restore()}
  /* Carril de saque */
  g.fillStyle='#14151a';g.fillRect(20.55,Y(31),1.45,31);g.fillStyle=T.acento;for(let y=8;y<30;y+=2.4){g.globalAlpha=.35+.65*(y/30);g.beginPath();g.moveTo(21.27,Y(y+.9));g.lineTo(21.75,Y(y));g.lineTo(20.8,Y(y));g.fill()}g.globalAlpha=1;
  /* Sombras de contacto al pie de las piezas */
  g.save();g.filter=`blur(${.28*e}px)`;g.strokeStyle='rgba(0,0,0,.55)';g.lineCap='round';
  for(const p of J.K.lista){if(p.t==='metal'||p.t==='solido'||p.t==='cuerda'){g.lineWidth=.55;g.beginPath();p.p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],Y(q[1])));g.stroke()}
    else if(p.t==='bumper'){circ(g,p.x+.15,Y(p.y-.15),1.5);g.fillStyle='rgba(0,0,0,.6)';g.fill()}
    else if(p.t==='banda'){g.beginPath();for(const q of[p.a,p.b,p.c])g.lineTo(q[0],Y(q[1]));g.closePath();g.fillStyle='rgba(0,0,0,.55)';g.fill()}
    else if(p.t==='rampa'){g.lineWidth=2.4;g.globalAlpha=.5;g.beginPath();for(let i=0;i<p.r.N;i+=4){const q=p.r.pt[i];if(q[2]>3.2)break;g.lineTo(q[0],Y(q[1]))}g.stroke();g.globalAlpha=1}
    else if(p.t==='abate'||p.t==='diana'){g.lineWidth=.6;g.beginPath();g.moveTo(p.s.ax,Y(p.s.ay));g.lineTo(p.s.bx,Y(p.s.by));g.stroke()}}
  g.restore();
  /* Luces apagadas: lente facetada con aro */
  for(const q of L){const x=q.x,y=Y(q.y),r=q.r,forma=k=>q.t==='flecha'?flecha(g,x,y,r*k):circ(g,x,y,r*k);
    if(q.t==='flecha')forma(1.2);else forma(1.28);g.fillStyle='#0b0b0e';g.fill();if(q.t==='flecha')forma(1.08);else forma(1.14);g.fillStyle='#f4f1e8';g.fill();
    forma(1);g.fillStyle=q.c;g.fill();g.fillStyle='rgba(20,14,20,.5)';g.fill();g.save();forma(1);g.clip();g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=.03;for(let i=0;i<16;i++){const a=i*TAU/16;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3);g.stroke()}
    halo(g,x-r*.3,y-r*.4,r*.8,'rgba(255,255,255,.35)');g.restore();
    if(q.q){const s=q.q.s[l==='es'?0:1],op={f:'Rubik',c:'#fff',b:'#0b0b0e',gr:.42,sombra:false};g.save();g.font='700 1px Rubik';rotulo(g,s,x,y+r*1.75,x>18||x<2.2?1.75:3.3,.72,{...op,peso:900});g.restore()}
    if(q.bono){g.fillStyle='#0b0b0e';g.font='700 .5px Rubik,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(q.bono>1?q.bono+'X':'1X',x,y+.03)}}
  for(const h of J.K.hoyos){circ(g,h.x,Y(h.y),1.15);g.fillStyle='#0b0b0e';g.fill()}
  /* Barniz: un poco de contraste en los bordes */
  const v=g.createRadialGradient(10.5,20,12,10.5,20,27);v.addColorStop(0,'transparent');v.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=v;g.fillRect(0,0,22,42);
  return c}

/* Luz general: charcos cálidos bajo los plásticos */
function pintaLuz(J){const c=lienzo(176,336),g=c.getContext('2d'),T=J.T;g.fillStyle='#2e2c2b';g.fillRect(0,0,176,336);g.scale(8,8);g.globalCompositeOperation='lighter';
  const f=(x,y,r,a=.6)=>halo(g,x,Y(y),r,T.luz,a);
  for(const s of[0,1]){const m=x=>s?mx(x):x;f(m(4.3),11.6,4.6,.9);f(m(.8),9.5,3,.4);f(m(1.2),18.6,4,.45);f(m(2.2),30,4.5,.5);f(m(2),36,5,.45)}
  f(10.3,38,7,.55);f(10.3,24,9,.28);f(10.3,14,8,.25);for(const b of J.K.bumpers)f(b.x,b.y,3.2,.8);
  return c}

/* Plástico de las bandas */
function pintaPlastico(J,lado){const c=lienzo(256,512),g=c.getContext('2d'),T=J.T;const d=g.createLinearGradient(0,0,256,512);d.addColorStop(0,T.acento);d.addColorStop(1,T.color);g.fillStyle=d;g.fillRect(0,0,256,512);g.save();g.scale(51,51);
  g.globalAlpha=.5;for(let i=0;i<12;i++){g.fillStyle=i%2?'#fff':'transparent';g.beginPath();g.moveTo(1.2,6);g.arc(1.2,6,14,i*TAU/24,(i+.5)*TAU/24);g.fill();g.beginPath();g.moveTo(1.2,6);g.arc(1.2,6,14,i*TAU/24+PI,(i+.5)*TAU/24+PI);g.fill()}g.globalAlpha=1;
  const x=lado?3.55:1.45;({futbol:()=>balonFutbol(g,x,6,1.12),baloncesto:()=>balonBasket(g,x,6,1.12),boxeo:()=>guante(g,x,5.9,.55,lado?['#4b8dff','#0b2a6b']:['#ff4b46','#8c0a10'],!!lado),motor:()=>bolido(g,x,6,.42,.0)})[J.id]();g.restore();return c}

/* Tapa de cada seta */
function pintaTapa(J,i){const c=lienzo(256,256),g=c.getContext('2d'),T=J.T;g.translate(128,128);g.scale(32,32);const a=[T.acento,'#fff',T.acento][i%3];
  g.fillStyle=T.color;g.fillRect(-4,-4,8,8);for(let k=0;k<16;k++){g.beginPath();g.moveTo(0,0);g.arc(0,0,5.6,k*TAU/16,(k+.5)*TAU/16);g.fillStyle=a;g.fill()}
  circ(g,0,0,2.75);g.fillStyle='#fff';g.fill();circ(g,0,0,2.55);g.fillStyle=T.color;g.fill();
  if(J.id==='futbol')balonFutbol(g,0,0,1.9);else if(J.id==='baloncesto')balonBasket(g,0,0,1.9);else if(J.id==='boxeo'){estallido(g,0,0,2.1);guante(g,0,-.2,.5,i%2?['#4b8dff','#0b2a6b']:['#ff4b46','#8c0a10'],!!(i%2))}
  else{circ(g,0,0,2.1);g.fillStyle='#17181b';g.fill();circ(g,0,0,1.2);g.fillStyle='#cfd5dc';g.fill();for(let k=0;k<5;k++){g.save();g.rotate(k*TAU/5);g.fillStyle='#17181b';g.beginPath();g.ellipse(0,-.72,.24,.32,0,0,TAU);g.fill();g.restore()}circ(g,0,0,.25);g.fillStyle='#d3131b';g.fill()}
  return c}
function pintaCara(J,p,l){const c=lienzo(160,128),g=c.getContext('2d'),T=J.T;g.fillStyle='#f6f2e6';g.fillRect(0,0,160,128);g.strokeStyle=T.color;g.lineWidth=12;g.strokeRect(6,6,148,116);g.scale(16,16);
  if(p.id==='mate')rotulo(g,(l==='es'?'MATE':'DUNK')[3-p.i],5,4.3,7,6.6,{f:LETRAS.baloncesto,c:T.acento,b:'#3a1262',gr:.2,sombra:false});
  else if(p.id==='barrera'){/* camiseta */g.fillStyle='#c8102e';g.beginPath();g.moveTo(3.2,1.5);g.lineTo(6.8,1.5);g.lineTo(8.6,3);g.lineTo(7.7,4.4);g.lineTo(6.9,3.9);g.lineTo(6.9,7);g.lineTo(3.1,7);g.lineTo(3.1,3.9);g.lineTo(2.3,4.4);g.lineTo(1.4,3);g.closePath();g.fill();g.fillStyle='#fff';g.font='700 2.6px Rubik';g.textAlign='center';g.fillText(['4','5','3'][Math.round((p.x-8.35)/1.92)],5,5.6)}
  else for(let i=0;i<8;i++)for(let j=0;j<6;j++){g.fillStyle=(i+j)%2?'#111':'#fff';g.fillRect(1+i,1+j,1,1)}
  return c}
/* Faldón de abajo con las tarjetas de instrucciones */
function pintaFaldon(J,l){const c=lienzo(1320,480),g=c.getContext('2d'),T=J.T,es=l==='es';g.scale(60,60);const d=g.createLinearGradient(0,0,0,8);d.addColorStop(0,'#1d1e24');d.addColorStop(1,'#0a0a0d');g.fillStyle=d;g.fillRect(0,0,22,8);
  const card=(x,t,li)=>{g.save();g.translate(x,3);g.fillStyle='#fbf7ea';g.beginPath();g.roundRect(0,0,5.6,3.4,.12);g.fill();g.fillStyle=T.color;g.fillRect(0,0,5.6,.72);g.fillStyle='#fff';g.font='700 .44px Rubik,sans-serif';g.textAlign='center';g.fillText(t,2.8,.52);g.fillStyle='#17171c';g.font='500 .33px Rubik,sans-serif';g.textAlign='left';li.forEach((s,i)=>g.fillText(s,.22,1.18+i*.5,5.2));g.restore()};
  card(.7,es?'Objetivos':'Objectives',T.metas.map(q=>(q.n>1?q.n+' × ':'')+q[es?'es':'en']));
  card(14.25,es?'Cómo se juega':'How to play',es?['Cuatro objetivos dan multibola.','Pasillos de abajo: prima más alta.','Tres empujones seguidos avisan.','El cuarto es falta.']:['Four objectives light multiball.','Bottom lanes raise the bonus.','Three nudges in a row warn you.','The fourth one tilts.']);
  rotulo(g,dosLineas(T.tx[l].n.toUpperCase()),10.275,4.75,7,2.7,{f:LETRAS[J.id],c:'#fff',b:T.color,gr:.3});return c}
/* Cristal trasero */
function pintaCartel(J,l){const c=lienzo(1024,640),g=c.getContext('2d'),T=J.T,az=dado(5);g.scale(40,40);const W=25.6,H=16;
  const d=g.createLinearGradient(0,0,0,H);d.addColorStop(0,'#060812');d.addColorStop(1,T.color);g.fillStyle=d;g.fillRect(0,0,W,H);
  g.save();g.translate(W/2,H*.62);for(let i=0;i<32;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,20,i*TAU/32,(i+.45)*TAU/32);g.fillStyle='rgba(255,255,255,.09)';g.fill()}g.restore();
  grada(g,az,0,9.2,W,H,['#ffd21f','#fff','#c8102e','#1b4fa0','#e6e9ee',T.acento],9);const s=g.createLinearGradient(0,9,0,H);s.addColorStop(0,'rgba(5,7,16,.1)');s.addColorStop(1,'rgba(5,7,16,.85)');g.fillStyle=s;g.fillRect(0,9,W,7);
  for(const x of[2.4,23.2])for(let i=0;i<6;i++){halo(g,x+(i%3-1)*.9,1.4+(i/3|0)*.9,2.2,'rgba(255,255,255,.55)');circ(g,x+(i%3-1)*.9,1.4+(i/3|0)*.9,.33);g.fillStyle='#fff';g.fill()}
  ({futbol:()=>balonFutbol(g,W/2,10.8,3.7),baloncesto:()=>balonBasket(g,W/2,10.8,3.7),boxeo:()=>{guante(g,8.6,10.8,1.5,['#ff4b46','#8c0a10'],false,.75);guante(g,17,10.8,1.5,['#4b8dff','#0b2a6b'],true,-.75);estallido(g,W/2,9.6,2.3)},motor:()=>bolido(g,W/2,11,1.35,PI/2-.18)})[J.id]();
  rotulo(g,dosLineas(T.tx[l].n.toUpperCase()),W/2,4,19,6.4,{f:LETRAS[J.id],c:'#fff',b:T.color==='#0f6b34'?'#06290f':T.color,gr:.26});return c}
