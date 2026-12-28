/* ---------- Física ----------
   Unidades: pulgadas y segundos, como en una mesa real. x va de 0 a 22, y de 0 (abajo) a 42 (arriba), z es la altura.
   La bola libre se mueve en el plano; en una rampa sigue su recorrido, con el peso y el rozamiento que le tocan. */
const R=.53, ANCHO=22, ALTO=42, MED=10.275, G=33, GV=276, DT=1/960;
const lim=(v,a,b)=>v<a?a:v>b?b:v;

function creaMundo(avisa){
  const M={segs:[],circ:[],palas:[],rampas:[],hoyos:[],pasos:[],bolas:[],avisa,t:0,cel:null};
  const C=2,NX=12,NY=23;
  M.seg=(ax,ay,bx,by,o={})=>{const s={ax,ay,bx,by,r:.1,e:.45,on:true,...o};M.segs.push(s);M.cel=null;return s};
  M.linea=(p,o)=>{for(let i=1;i<p.length;i++)M.seg(p[i-1][0],p[i-1][1],p[i][0],p[i][1],{...o})};
  M.poste=(x,y,r=.25,o={})=>{const c={x,y,r,e:.55,on:true,...o};M.circ.push(c);M.cel=null;return c};
  M.pala=(x,y,lado)=>{const p={x,y,lado,L:3.05,r0:.44,r1:.27,rep:-.5,alto:.52,a:-.5,w:0,sube:false};M.palas.push(p);return p};
  M.hoyo=o=>{M.hoyos.push(o);return o};
  M.paso=o=>{M.pasos.push(o);return o};

  /* Rampa: curva suave por los puntos dados (z es el suelo de la rampa) */
  M.rampa=o=>{const P=o.p,n=24,q=[];
    const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
    for(let i=0;i<P.length-1;i++){const a=P[Math.max(i-1,0)],b=P[i],c=P[i+1],d=P[Math.min(i+2,P.length-1)];
      for(let k=0;k<n;k++)q.push([0,1,2].map(j=>cr(a[j],b[j],c[j],d[j],k/n)))}
    q.push(P[P.length-1].slice());
    let L=0;const s=[0];for(let i=1;i<q.length;i++){L+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1],q[i][2]-q[i-1][2]);s.push(L)}
    const N=Math.ceil(L*6),pt=[];let j=0;
    for(let i=0;i<=N;i++){const d=L*i/N;while(j<s.length-2&&s[j+1]<d)j++;const f=lim((d-s[j])/(s[j+1]-s[j]||1),0,1);pt.push([0,1,2].map(k=>q[j][k]+(q[j+1][k]-q[j][k])*f))}
    const tg=pt.map((_,i)=>{const a=pt[Math.max(i-1,0)],b=pt[Math.min(i+1,N)],h=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);return[(b[0]-a[0])/h,(b[1]-a[1])/h,(b[2]-a[2])/h]});
    const r={ancho:2.1,...o,L,N,pt,tg,ds:L/N,vista:0};
    r.en=d=>{const u=lim(d/r.ds,0,N-1e-6),i=u|0,f=u-i,m=(A)=>[0,1,2].map(k=>A[i][k]+(A[i+1][k]-A[i][k])*f);return{p:m(pt),t:m(tg)}};
    /* Los lados de la parte baja paran a las bolas que van por la mesa */
    let k=0;while(k<N&&pt[k][2]<1.25)k++;r.kBaja=k;
    const lado=(i,sg)=>{const h=Math.hypot(tg[i][0],tg[i][1]);return[pt[i][0]-tg[i][1]/h*sg*r.ancho/2,pt[i][1]+tg[i][0]/h*sg*r.ancho/2]};
    r.lado=lado;
    for(const sg of[1,-1])for(let a=0;a<k;){const b=Math.min(a+6,k),A=lado(a,sg),B=lado(b,sg);M.seg(...A,...B,{r:.08,mat:'nada'});a=b}
    const A=lado(k,1),B=lado(k,-1),T=tg[k],h=Math.hypot(T[0],T[1]),X=[pt[k][0]+T[0]/h*.7,pt[k][1]+T[1]/h*.7];
    M.seg(...A,...X,{r:.08,mat:'nada'});M.seg(...X,...B,{r:.08,mat:'nada'});
    M.rampas.push(r);return r};

  M.pon=(x,y,vx=0,vy=0)=>{const b={x,y,z:R,vx,vy,vz:0,modo:'libre',quieta:0,dentro:new Set()};M.bolas.push(b);return b};
  M.quita=b=>{const i=M.bolas.indexOf(b);if(i>=0)M.bolas.splice(i,1)};
  M.suelta=(b,x,y,vx,vy)=>{b.modo='libre';b.x=x;b.y=y;b.z=R;b.vx=vx;b.vy=vy;b.vz=0;b.inmune=M.t+.5;b.quieta=0};

  function celdas(){M.cel=Array.from({length:NX*NY},()=>({s:[],c:[]}));const m=R+.5;
    const mete=(x0,y0,x1,y1,k,o)=>{for(let i=lim((x0-m)/C|0,0,NX-1);i<=lim((x1+m)/C|0,0,NX-1);i++)for(let j=lim((y0-m)/C|0,0,NY-1);j<=lim((y1+m)/C|0,0,NY-1);j++)M.cel[j*NX+i][k].push(o)};
    for(const s of M.segs)if(!s.movil)mete(Math.min(s.ax,s.bx)-s.r,Math.min(s.ay,s.by)-s.r,Math.max(s.ax,s.bx)+s.r,Math.max(s.ay,s.by)+s.r,'s',s);
    for(const c of M.circ)if(!c.movil)mete(c.x-c.r,c.y-c.r,c.x+c.r,c.y+c.r,'c',c)}

  /* Choque con una superficie: nx,ny apunta a la bola; vw es la velocidad de la superficie en ese punto */
  function choca(b,nx,ny,hund,o,vwx=0,vwy=0){
    b.x+=nx*hund;b.y+=ny*hund;
    const rx=b.vx-vwx,ry=b.vy-vwy,vn=rx*nx+ry*ny;if(vn>=0)return 0;
    const e=o.e*(1-Math.min(-vn,120)*.0022)*(-vn<2?0:1),tx=-ny,ty=nx,vt=rx*tx+ry*ty,roce=Math.min(Math.abs(vt),(1+e)*-vn*(o.mu??.06));
    let sal=-vn*e;const nt=vt-Math.sign(vt)*roce;
    if(o.kick&&-vn>(o.min??3)&&M.t>(o.listo||0)){sal=Math.max(sal,o.kick);o.listo=M.t+.06;o.dispara=M.t;M.avisa('kick',o,b)}
    b.vx=vwx+nx*sal+tx*nt;b.vy=vwy+ny*sal+ty*nt;return -vn}

  function toca(o,v,b){if(o.id&&v>(o.vmin??3)&&M.t>(o.eco||0)){o.eco=M.t+.18;if(o.abate){o.on=false}M.avisa('toca',o,b,v)}else if(v>7&&!o.kick)M.avisa('golpe',o,b,v)}

  function conSeg(b,s){if(!s.on)return;
    const dx=s.bx-s.ax,dy=s.by-s.ay,l2=dx*dx+dy*dy,t=lim(((b.x-s.ax)*dx+(b.y-s.ay)*dy)/l2,0,1),px=b.x-s.ax-dx*t,py=b.y-s.ay-dy*t,d=Math.hypot(px,py),m=R+s.r;
    if(d>=m||d<1e-6)return;
    if(s.una&&(b.vx*s.una[0]+b.vy*s.una[1]>0||px*s.una[0]+py*s.una[1]>0))return; /* puerta: deja pasar hacia «una» */
    if(s.cara&&s.abate&&px*s.cara[0]+py*s.cara[1]<0){choca(b,px/d,py/d,m-d,s);return}
    toca(s,choca(b,px/d,py/d,m-d,s,s.vx||0,s.vy||0),b)}
  function conCirc(b,c){if(!c.on)return;const px=b.x-c.x,py=b.y-c.y,d=Math.hypot(px,py),m=R+c.r;if(d>=m||d<1e-6)return;toca(c,choca(b,px/d,py/d,m-d,c,c.vx||0,c.vy||0),b)}

  function conPala(b,p){
    const c=Math.cos(p.a),s=Math.sin(p.a),ux=c*p.lado,uy=s,px=b.x-p.x,py=b.y-p.y,t=lim((px*ux+py*uy)/p.L,0,1),r=p.r0+(p.r1-p.r0)*t,qx=px-ux*p.L*t,qy=py-uy*p.L*t,d=Math.hypot(qx,qy),m=R+r;
    if(d>=m||d<1e-6)return;const nx=qx/d,ny=qy/d,cx=ux*p.L*t+nx*r,cy=uy*p.L*t+ny*r,w=p.w*p.lado;
    const v=choca(b,nx,ny,m-d,{e:.42,mu:.12},-w*cy,w*cx);if(v>14&&Math.abs(p.w)<1)M.avisa('golpe',p,b,v)}

  function rampa(b,dt){const r=b.r,{t}=r.en(b.s);
    b.v+=(-G*t[1]-GV*t[2])*dt;b.v-=b.v*.12*dt;b.s+=b.v*dt;
    if(b.s<=0){const T=r.tg[0],h=Math.hypot(T[0],T[1]);b.modo='libre';b.x=r.pt[0][0]-T[0]/h*.05;b.y=r.pt[0][1]-T[1]/h*.05;b.z=R;b.vx=T[0]/h*b.v;b.vy=T[1]/h*b.v;b.vz=0;b.inmune=M.t+.1;M.avisa('vuelve',r,b);return}
    const i=lim(b.s/r.ds|0,1,r.N-1),A=r.tg[i-1],B=r.tg[i],kap=(A[0]*B[1]-A[1]*B[0])/r.ds,lm=b.s>(r.hilo??r.L)?.05:r.ancho/2-R-.08;
    b.vd=(b.vd||0)+(-b.v*b.v*kap-G*t[0]*.9-b.d*60)*dt;b.vd*=1-2*dt;b.d+=b.vd*dt;if(Math.abs(b.d)>lm){b.d=lim(b.d,-lm,lm);b.vd*=-.25}
    const q=r.en(b.s),h=Math.hypot(q.t[0],q.t[1])||1;b.x=q.p[0]-q.t[1]/h*b.d;b.y=q.p[1]+q.t[0]/h*b.d;b.z=q.p[2]+R;
    if(!b.media&&b.s>(r.meta??r.L*.55)){b.media=true;M.avisa('rampa',r,b)}
    if(b.s>=r.L){const v=Math.min(b.v,r.fin??24);b.modo='libre';b.vx=q.t[0]*v;b.vy=q.t[1]*v;b.vz=Math.min(q.t[2]*v,0);b.inmune=M.t+.25;M.avisa('sale',r,b)}
    b.vx=q.t[0]*b.v;b.vy=q.t[1]*b.v}

  function bola(b,dt){
    if(b.modo==='rampa')return rampa(b,dt);
    if(b.modo!=='libre')return;
    const x0=b.x,y0=b.y;
    if(b.z>R||b.vz){b.vz-=386*dt;b.z+=b.vz*dt;if(b.z<=R){b.z=R;if(b.vz<-14){M.avisa('cae',null,b,-b.vz);b.vz*=-.28}else b.vz=0}}
    b.vy-=G*dt;const f=1-.045*dt;b.vx*=f;b.vy*=f;
    const v=Math.hypot(b.vx,b.vy);if(v>150){b.vx*=150/v;b.vy*=150/v}
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.z<1.6){
      const c=M.cel[lim(b.y/C|0,0,NY-1)*NX+lim(b.x/C|0,0,NX-1)];
      for(const s of c.s)conSeg(b,s);for(const o of c.c)conCirc(b,o);
      for(const s of M.mov)conSeg(b,s);for(const o of M.movC)conCirc(b,o);
      for(const p of M.palas)if(Math.abs(b.y-p.y)<5)conPala(b,p);
    }
    /* El arco de arriba */
    if(b.y>31){const dx=b.x-11,dy=b.y-31,d=Math.hypot(dx,dy),m=11-R;if(d>m)choca(b,-dx/d,-dy/d,d-m,{e:.25,mu:.012})}
    if(b.x<R)choca(b,1,0,R-b.x,{e:.4});if(b.x>ANCHO-R)choca(b,-1,0,b.x-ANCHO+R,{e:.4});
    if(b.z>R+.4)return;
    for(const p of M.pasos){if(p.linea){const[ax,ay,bx,by]=p.linea,s0=(bx-ax)*(y0-ay)-(by-ay)*(x0-ax),s1=(bx-ax)*(b.y-ay)-(by-ay)*(b.x-ax);
        if(s0*s1<0){const l=(bx-ax)**2+(by-ay)**2,t=((b.x-ax)*(bx-ax)+(b.y-ay)*(by-ay))/l;if(t>=0&&t<=1){M.avisa('cruza',p,b,Math.hypot(b.vx,b.vy)*Math.sign(s1));if(p.freno){b.vx*=p.freno;b.vy*=p.freno}}}}
      else{const d=(b.x-p.x)**2+(b.y-p.y)**2<.6;if(d&&!b.dentro.has(p)){b.dentro.add(p);M.avisa('pasa',p,b)}else if(!d)b.dentro.delete(p)}}
    if(b.inmune>M.t)return;
    for(const r of M.rampas){const P=r.pt[0],T=r.tg[0],h=Math.hypot(T[0],T[1]),tx=T[0]/h,ty=T[1]/h,dx=b.x-P[0],dy=b.y-P[1],a=dx*tx+dy*ty,l=-dx*ty+dy*tx,vt=b.vx*tx+b.vy*ty;
      if(a>0&&a<.6&&Math.abs(l)<r.ancho/2&&vt>0){Object.assign(b,{modo:'rampa',r,s:a,v:vt,d:lim(l,-r.ancho/2+R,r.ancho/2-R),vd:0,media:false});M.avisa('entra',r,b);return}}
    for(const h of M.hoyos){if(h.on===false)continue;const den=h.zona?b.x>h.zona[0]&&b.x<h.zona[1]&&b.y>h.zona[2]&&b.y<h.zona[3]:(b.x-h.x)**2+(b.y-h.y)**2<.16+(b.vx**2+b.vy**2<1600?.1:0);
      if(den&&(h.zona||b.vx**2+b.vy**2<8100)){b.modo='hoyo';b.h=h;b.th=M.t;b.vx=b.vy=0;M.avisa('hoyo',h,b);return}}
    if(b.y<2.4&&b.x<20.55){b.modo='fuera';M.avisa('fuera',null,b)}
    /* Una bola parada mucho rato recibe un toque, como hace la máquina */
    if(b.vx**2+b.vy**2<2.5&&!(b.x>20.55&&b.y<8)&&!M.palas.some(p=>p.sube&&Math.hypot(b.x-p.x,b.y-p.y)<4.5)){b.quieta+=dt;if(b.quieta>2.5){b.quieta=0;b.vx=(Math.random()-.5)*30;b.vy=14+Math.random()*16}}else b.quieta=0;
  }

  M.paso1=()=>{const dt=DT;M.t+=dt;
    for(const p of M.palas){const antes=p.a;
      if(p.sube)p.w=Math.min(p.w+1900*dt,p.mitad?0:27);else p.w=Math.max(p.w-900*dt,-16);
      p.a+=p.w*dt;if(p.a>=p.alto){p.a=p.alto;p.w=0}else if(p.a<=p.rep){p.a=p.rep;p.w=0}
      if(antes===p.a)p.w=0}
    M.alPaso?.(dt);
    for(const b of[...M.bolas])bola(b,dt);
    for(let i=0;i<M.bolas.length;i++)for(let j=i+1;j<M.bolas.length;j++){const a=M.bolas[i],b=M.bolas[j];if(a.modo!=='libre'||b.modo!=='libre'||Math.abs(a.z-b.z)>.8)continue;
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=2*R||d<1e-6)continue;const nx=dx/d,ny=dy/d,h=(2*R-d)/2;a.x-=nx*h;a.y-=ny*h;b.x+=nx*h;b.y+=ny*h;
      const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){const k=-v*.96;a.vx-=nx*k;a.vy-=ny*k;b.vx+=nx*k;b.vy+=ny*k;if(-v>6)M.avisa('bolas',null,a,-v)}}};
  M.avanza=t=>{if(!M.cel){celdas();M.mov=M.segs.filter(s=>s.movil);M.movC=M.circ.filter(s=>s.movil)}
    for(M.deuda=(M.deuda||0)+t;M.deuda>=DT;M.deuda-=DT)M.paso1()};
  M.empuja=(vx,vy)=>{for(const b of M.bolas)if(b.modo==='libre'){b.vx+=vx;b.vy+=vy}};
  return M}
if(typeof module!=='undefined')module.exports={creaMundo,R,ANCHO,ALTO,MED,lim};
