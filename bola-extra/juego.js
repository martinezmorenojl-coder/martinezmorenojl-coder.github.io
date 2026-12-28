/* ---------- Reglas de la partida ---------- */
function creaPartida(id,fuera){
  /* fuera: {son(n,x), lema(es,en,sub,fuerte)} */
  const T=MESAS[id],J={T,id,puntos:0,bola:1,total:3,fase:'saque',m:{},hechas:new Set(),ciclo:1,multi:false,x:1,prima:0,avisos:0,falta:false,extra:0,extraDada:false,salva:0,cola:[],doblada:0,tareas:[],giros:0,destello:0};
  for(const q of T.metas)J.m[q.id]=0;
  const M=creaMundo((e,o,b,v)=>J.evento(e,o,b,v)),K=creaPiezas(M);J.M=M;J.K=K;
  J.luego=(t,f)=>J.tareas.push([M.t+t,f]);K.luego=J.luego;
  J.son=(n,x)=>fuera.son(n,x);J.azar=l=>l[Math.random()*l.length|0];
  J.lema=(es,en,sub='',fuerte=false)=>fuera.lema(es,en,sub,fuerte);
  J.veces=()=>(J.multi?2:1)*(M.t<J.doblada?2:1);
  J.punto=n=>{if(J.falta||J.fase==='fin')return 0;n*=J.veces();J.puntos+=n;J.prima+=n*.02;return n};
  J.doble=s=>J.doblada=M.t+s;
  /* menor: sucesos pequeños (giros, setas), que solo avisan de vez en cuando */
  J.logro=(q,menor)=>{const g=T.metas.find(a=>a.id===q);if(J.falta)return;
    const antes=J.m[q];J.m[q]++;const p=J.punto(g.p),listo=!J.hechas.has(q)&&J.m[q]>=g.n;
    if(!menor||listo){J.destello=M.t;J.lema(g.s[0],g.s[1],listo?['COMPLETADO','COMPLETE']:J.hechas.has(q)||J.multi?'+'+num(p):J.m[q]+'/'+g.n,true);fuera.son(listo?'logro':q==='gol'||q==='canasta'||q==='ko'?'grada':'premio')}
    else if(J.m[q]%10===0&&!J.hechas.has(q))J.lema(g.s[0],g.s[1],J.m[q]+'/'+g.n);
    if(listo){J.hechas.add(q);J.punto(100000);if(J.hechas.size===T.metas.length&&!J.multi)J.luego(1.6,J.multibola)}};
  J.multibola=()=>{if(J.fase!=='juego')return J.pend=true;J.pend=false;J.multi=true;J.salva=M.t+18;J.cola.push(1,1);
    J.lema('MULTIBOLA','MULTIBALL',T.tx.es.meta===T.tx.en.meta?T.tx.es.meta:[T.tx.es.meta,T.tx.en.meta],true);fuera.son('multi');
    if(!J.extraDada){J.extraDada=true;J.extra++;J.luego(2.6,()=>J.lema('BOLA EXTRA','EXTRA BALL','',true))}};
  J.saque=(b,t)=>{M.quita(b);J.luego(t,()=>J.cola.push(1))};
  J.expulsa=(b,t,vx,vy)=>{const h=b.h;J.luego(t,()=>{if(M.bolas.includes(b)){M.suelta(b,h.x,h.y,vx*(.95+Math.random()*.1),vy);fuera.son('expulsa')}})};
  const libreCarril=()=>!M.bolas.some(b=>b.x>20.4&&b.y<33&&b.modo==='libre');
  J.nueva=()=>{M.pon(21.3,4.1);J.fase='saque';J.falta=false;J.avisos=0;J.salvadas=0};
  J.enCarril=()=>M.bolas.find(b=>b.modo==='libre'&&b.x>20.6&&b.y<5&&Math.abs(b.vy)<6);
  J.lanza=f=>{const b=J.enCarril();if(!b)return false;b.vy=34+f*46;b.vx=0;fuera.son('embolo',f);if(J.fase==='saque'){J.fase='juego';J.salva=M.t+14;if(J.pend)J.luego(2,J.multibola)}return true};
  J.palas=(lado,si)=>{for(const p of M.palas)if((lado<0?p.lado>0:p.lado<0)){const v=si&&!J.falta&&J.fase!=='fin';if(v!==p.sube){p.sube=v;fuera.son(v?'pala':'palaBaja')}}};
  J.empuja=(x,y)=>{if(J.fase!=='juego'||J.falta)return;M.empuja(x*9,y*9);J.golpeMesa=M.t;J.gx=x;J.gy=y;J.avisos++;J.calma=M.t+7;fuera.son('empuja');
    if(J.avisos>=4){J.falta=true;for(const p of M.palas)p.sube=false;J.lema('FALTA','TILT','',true);fuera.son('falta')}else if(J.avisos===3)J.lema('CUIDADO','DANGER')};
  J.evento=(e,o,b,v)=>{
    if(e==='kick'){if(o.tipo==='bumper'){J.punto(750);fuera.son('bumper',o.i);J.R.bumper?.(o)}else{J.punto(250);fuera.son('banda')}return}
    if(e==='toca'){fuera.son(o.abate?'abate':'diana',v);J.R.toca?.(o,v);return}
    if(e==='golpe'){fuera.son('choque',[v,b.x]);return}
    if(e==='bolas'){fuera.son('bolas',v);return}
    if(e==='cae'){fuera.son('cae',v);return}
    if(e==='sube'){fuera.son('sube');return}
    if(e==='cruza'){if(o.linea){o.w=v*1.5;o.giro%=Math.PI*2;o.b=v}return}
    if(e==='pasa'){o.t=M.t;fuera.son('carril');if(o.id.startsWith('fuera')||o.id.startsWith('dentro')){J.punto(o.id[0]==='f'?5000:1000);
        if(!o.luz){o.luz=1;const l=K.carriles.filter(c=>/^(fuera|dentro)/.test(c.id));if(l.every(c=>c.luz)){J.x=Math.min(J.x+1,6);J.luego(.5,()=>l.forEach(c=>c.luz=0));J.lema('PRIMA X'+J.x,'BONUS X'+J.x);fuera.son('premio')}}}
      else{J.punto(1000);J.R.pasa?.(o)}return}
    if(e==='entra'){fuera.son('rampa',v);return}
    if(e==='rampa'){o.t=M.t;J.R.rampa?.(o);return}
    if(e==='hoyo'){fuera.son('hoyo');J.R.hoyo?.(b);return}
    if(e==='fuera'){M.quita(b);
      if(J.falta){}else if(M.t<J.salva&&(J.multi||J.salvadas<2)){J.salvadas++;J.cola.push(1);if(!J.multi)J.lema('BOLA SALVADA','BALL SAVED');return}
      const quedan=M.bolas.length+J.cola.length;
      if(quedan===1&&J.multi){J.multi=false;J.ciclo++;J.hechas.clear();for(const q of T.metas)J.m[q.id]=0;J.lema('SIGUE JUGANDO','PLAY ON')}
      if(!quedan&&!J.tareas.some(t=>t.saque))J.acaba()}};
  J.acaba=()=>{J.fase='prima';J.multi=false;fuera.son('perdida');const n=J.falta?0:Math.round(J.prima/10)*10*J.x;
    J.luego(.6,()=>{J.lema('PRIMA'+(J.x>1?' X'+J.x:''),'BONUS'+(J.x>1?' X'+J.x:''),num(n),true);J.puntos+=n;fuera.son('prima')});
    J.luego(3.2,()=>{J.prima=0;J.x=1;J.falta=false;K.carriles.forEach(c=>c.luz=0);
      if(J.extra){J.extra--;J.lema('BOLA EXTRA','EXTRA BALL','',true);J.nueva()}
      else if(J.bola<J.total){J.bola++;J.nueva()}
      else{J.fase='fin';fuera.son('fin');fuera.fin()}})};
  J.paso=dt=>{
    if(J.cola.length&&libreCarril()&&M.t>(J.prox||0)){J.cola.pop();const b=M.pon(21.3,4.1);J.prox=M.t+1.3;J.luego(.45,()=>{if(M.bolas.includes(b)){b.vy=72+Math.random()*7;fuera.son('embolo',.8)}})}
    if(J.avisos&&!J.falta&&M.t>J.calma){J.avisos=0}
    M.avanza(dt);
    for(const p of K.molinetes){if(Math.abs(p.w)>.5){const a=Math.floor(p.giro/Math.PI);p.giro+=p.w*dt;p.w*=1-1.3*dt;if(Math.floor(p.giro/Math.PI)!==a){fuera.son('gira');J.R.gira?.(p,p.b);p.b=0}}else p.w=0}
    const q=J.tareas.filter(t=>t[0]<=M.t);if(q.length){J.tareas=J.tareas.filter(t=>t[0]>M.t);q.forEach(t=>t[1]())}};
  base(M,K,T);J.R=T.crea(M,K,J);
  return J}
const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
