/* ---------- Lo que comparten los juegos de una pantalla: marcador, carteles y fases ---------- */
const Comun={
pop(S,x,y,s){S.pops.push({x,y,s:String(s),t:45})},
suma(S,n,x,y,ev){S.puntos+=n;if(x!==undefined)this.pop(S,x,y,n);if(!S.extra&&S.puntos>=10000){S.extra=1;S.vidas++;ev('vida')}},
/* Avanza carteles y fases; devuelve si hay que seguir con el juego. otra(S) recoloca tras perder una vida */
fases(S,ev,total){S.t++;for(const o of S.pops)o.t--;S.pops=S.pops.filter(o=>o.t>0);
  if(S.fase==='listo'){if(--S.ft<=0)S.fase='juego';return false}
  if(S.fase==='muere'){if(--S.ft<=0){S.vidas--;if(S.vidas<=0){S.fase='fin';ev('fin')}else this.otra(S)}return false}
  if(S.fase==='gana'){if(--S.ft<=0){if(S.nivel===total){S.nivel=1;S.vuelta++}else S.nivel++;this.monta(S)}return false}
  return S.fase==='juego'},
muere(S,ev){S.fase='muere';S.ft=100;ev('muere')},
gana(S,ev,n){S.fase='gana';S.ft=170;S.puntos+=n;S.premio=n;ev(S.nivel===3?'mate':'gana')},
marco(S,g,T,cara,iz,de){for(const o of S.pops)rotulo(g,o.s,Math.max(20,Math.min(204,o.x)),o.y-(45-o.t)/4,'y');
  rec(g,'k',0,0,AN,23);texto(g,String(S.puntos).padStart(6,'0'),4,0,'w');texto(g,T.nivel+' '+((S.vuelta-1)*3+S.nivel),112,0,'y',1);for(let i=0;i<Math.min(S.vidas,5);i++)pon(g,cara,214-i*13,11);
  if(iz)texto(g,iz,4,11,'c');if(de)texto(g,de,220,11,'w',2);
  if(S.fase==='listo'){rec(g,'k',0,120,AN,36);texto(g,T[S.j][S.nivel-1],112,125,'y',1);texto(g,T[S.j+'Sub'][S.nivel-1],112,139,'w',1)}
  if(S.fase==='gana'){rec(g,'k',0,120,AN,36);texto(g,S.nivel===3?T.campeon:T[S.j+'Si'],112,125,'y',1);texto(g,T.prima+' +'+S.premio,112,139,'w',1)}}
};
