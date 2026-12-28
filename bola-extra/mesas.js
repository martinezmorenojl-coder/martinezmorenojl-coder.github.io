/* ---------- Las cuatro mesas ----------
   Cada mesa pone sus piezas con el constructor K; la física y el dibujo salen de la misma lista. */
const mx=x=>20.55-x;

/* Lo común: paredes, carril de saque, palas, bandas elásticas y pasillos */
function base(M,K,T){
  const goma={mat:'goma',e:.62,r:.14};
  K.metal([[20.55,0],[20.55,31]],1.15);
  K.puerta(20.62,31.2,21.93,32.9,[-.6,.8]);
  M.seg(20.55,3.4,22,3.4,{e:.1,mat:'nada',embolo:true});
  /* Salientes que apartan del borde lo que baja por los carriles */
  for(const s of[0,1]){const f=x=>s?mx(x):x;
    K.solido([[f(0),21.2],[f(1.25),18.9],[f(1.25),17.3],[f(0),16.1]],{e:.35});
    K.metal([[f(1.62),14.3],[f(1.62),10.3],[f(6.4),7.42]],.85);
    K.goma(f(1.62),14.35,.2);
    K.banda(s,[[f(3.55),15.2],[f(3.55),11.35],[f(6.2),9.5]]);
    K.pala(f(6.55),7,s?-1:1);
    K.carril(f(.75),12.4,'fuera'+s,1);K.carril(f(2.58),12.9,'dentro'+s,1);
    M.linea([[f(0),5.4],[f(5.6),2.9],[f(5.6),0]],{mat:'nada'});
  }
}
/* Pared interior de los dos carriles altos */
const orbita=(K,izq,der)=>{K.metal(izq,1);K.metal(der,1)};

const MESAS={
futbol:{
  color:'#0f6b34',acento:'#ffd21f',luz:'#dff5ff',sala:['#0b2a55','#1c7a3c'],
  tx:{es:{n:'Noventa minutos',d:'Fútbol',meta:'Prórroga',jug:'¡Gol!'},en:{n:'Ninety Minutes',d:'Soccer',meta:'Extra time',jug:'Goal!'}},
  metas:[
    {id:'gol',n:3,p:75000,es:'Marca goles',en:'Score goals',s:['GOL','GOAL'],luz:[10.275,30.4]},
    {id:'barrera',n:2,p:30000,es:'Tumba la barrera',en:'Knock down the wall',s:['BARRERA','WALL'],luz:[10.275,25.1]},
    {id:'contra',n:3,p:40000,es:'Contraataque por la rampa',en:'Counter-attack up the ramp',s:['CONTRA','COUNTER'],luz:[14.35,21.6]},
    {id:'banda',n:30,p:1200,es:'Giros en la banda derecha',en:'Spins on the right wing',s:['BANDA','WING'],luz:[19.3,23]}],
  crea(M,K,J){
    orbita(K,[[2.05,22.2],[2.05,31],[3.1,34.4],[5.4,36.8],[7.4,36.8]],[[18.5,24.4],[18.5,31],[17.4,34.4],[15.2,36.8],[13.15,36.8]]);
    /* Portería */
    M.linea([[7.4,33.3],[7.4,36.8]],{mat:'nada'});M.linea([[13.15,33.3],[13.15,36.8]],{mat:'nada'});M.linea([[7.4,36.8],[13.15,36.8]],{mat:'nada'});
    M.poste(7.4,33.2,.22,{id:'palo',e:.7});M.poste(13.15,33.2,.22,{id:'palo',e:.7});
    const gol=M.hoyo({id:'gol',zona:[7.6,12.95,34.1,37]});K.porteria(7.4,13.15,33.2,36.6);
    const por=M.seg(9.6,32.5,10.95,32.5,{r:.35,e:.5,id:'portero',movil:true,mat:'nada'});K.portero(por);
    M.alPaso=()=>{const v=1.1+.25*Math.min(J.m.gol,4),x=10.275+Math.sin(M.t*v)*1.95;por.vx=Math.cos(M.t*v)*1.95*v;por.ax=x-.68;por.bx=x+.68};
    const f=[8.35,10.275,12.2].map((x,i)=>K.abate(x,27.4,0,-1,1.6,'barrera'));
    K.bumper(6.9,30.1,0);K.bumper(4.1,27.4,1);K.bumper(4.2,32.2,2);
    [22.7,24.15,25.6].forEach((y,i)=>K.diana(2.2,y,1,0,1.1,'pase'));
    K.rampa({id:'contra',p:[[14.7,23.2,0],[15.35,26.2,.9],[15.9,29.2,2.2],[16.1,32.2,3],[14.9,36.2,3.3],[10.3,39,3.5],[4.8,37.6,3.4],[1.75,32.5,3.1],[1.15,26,2.6],[1.5,20,2],[2.58,15.2,1.2]],hilo:11});
    K.molinete(18.6,27.4,20.45,27.4,'banda');K.carril(1.05,25.5,'izq',0);
    
    return{hoyo(b){J.logro('gol');J.saque(b,1.5)},
      toca(o){if(o.id==='barrera'){J.punto(3000);if(f.every(s=>!s.on)){J.logro('barrera');J.luego(1.2,()=>K.sube(f))}}else if(o.id==='portero'){J.punto(2500);J.lema('PARADÓN','SAVED')}else if(o.id==='palo'){J.punto(2000);J.lema('AL PALO','OFF THE POST')}else if(o.id==='pase')J.punto(1500)},
      rampa(){J.logro('contra')},gira(){J.logro('banda',1)}}}
},
baloncesto:{
  color:'#c8641c',acento:'#ff7a1a',luz:'#ffe6c4',sala:['#5a1f7a','#e06a1a'],
  tx:{es:{n:'Tiro ganador',d:'Baloncesto',meta:'Muerte súbita',jug:'¡Canasta!'},en:{n:'Game Winner',d:'Basketball',meta:'Sudden death',jug:'Bucket!'}},
  metas:[
    {id:'canasta',n:5,p:50000,es:'Encesta desde la rampa',en:'Sink shots off the ramp',s:['CANASTA','BUCKET'],luz:[10.275,19.4]},
    {id:'mate',n:1,p:60000,es:'Tumba las letras M-A-T-E',en:'Drop the letters D-U-N-K',s:['MATE','DUNK'],luz:[4.2,24.6]},
    {id:'triple',n:2,p:30000,es:'Completa los tres pasillos',en:'Complete the three top lanes',s:['TRIPLE','THREE'],luz:[7.25,27.6]},
    {id:'rebote',n:15,p:1500,es:'Rebotes en las setas',en:'Rebounds off the bumpers',s:['REBOTES','REBOUNDS'],luz:[14.9,24.6]}],
  crea(M,K,J){
    orbita(K,[[2.05,20.9],[2.05,31],[2.7,33.6]],[[18.5,24.4],[18.5,31],[17.85,33.6]]);
    K.puerta(3.1,38.3,5.2,36.1,[.72,.7]);
    for(const x of[6.95,9.15,11.4,13.6])K.metal([[x,34.9],[x,36.9]],.8);
    const tri=[8.05,10.275,12.5].map((x,i)=>K.carril(x,35.9,'tri'+i,2));
    K.rampa({id:'canasta',p:[[10.275,20.6,0],[10.275,23.4,.8],[10.275,25.8,2],[10.275,27.4,3.3],[10.275,29,4.9],[10.275,30.4,5.6],[10.275,31.3,5.1],[10.275,31.6,3.6],[10.275,31.75,.9]],hilo:99,aire:7.6,meta:12.6,fin:6});
    K.canasta(10.275,31.5,4.6);
    K.bumper(14.6,31.4,0);K.bumper(16.6,28.3,1);K.bumper(13.7,27.7,2);
    const letra=[21.9,23.55,25.2,26.85].map((y,i)=>K.abate(2.35,y,1,0,1.4,'mate',i));
    [25.1,26.9].forEach(y=>K.diana(18.32,y-1.2,-1,0,1.1,'pase'));
    K.hoyo('tiempo',5.1,31.2);K.goma(4.2,32.6,.2);
    K.molinete(.12,27.4,1.95,27.4,'giro');K.carril(19.5,26.5,'der',0);
    let hechos=[0,0,0];
    return{hoyo(b){J.punto(15000);J.lema('TIEMPO MUERTO','TIME-OUT',J.azar(['+15.000','X2 10 S','+15.000'])==='X2 10 S'?(J.doble(12),'X2'):'+15.000');J.expulsa(b,1.3,14,-30)},
      toca(o){if(o.id==='mate'){J.punto(4000);if(letra.every(s=>!s.on)){J.logro('mate');J.luego(1.2,()=>K.sube(letra))}}else if(o.id==='pase')J.punto(1500)},
      pasa(p){if(p.id.startsWith('tri')){J.punto(2500);const i=+p.id[3];hechos[i]=1;K.luzCarril(p,1);if(hechos.every(Boolean)){hechos=[0,0,0];tri.forEach(q=>K.luzCarril(q,0));J.logro('triple')}}},
      rampa(){J.logro('canasta')},bumper(){J.logro('rebote',1)},gira(){J.punto(600)}}}
},
boxeo:{
  color:'#a01717',acento:'#ffcf3a',luz:'#fff1d6',sala:['#7a0d12','#13306e'],
  tx:{es:{n:'Último asalto',d:'Boxeo',meta:'Golpe final',jug:'¡KO!'},en:{n:'Final Round',d:'Boxing',meta:'Final blow',jug:'KO!'}},
  metas:[
    {id:'ko',n:3,p:80000,es:'Derriba al rival',en:'Knock the rival down',s:['DERRIBO','KNOCKDOWN'],luz:[10.275,22.3]},
    {id:'uppercut',n:3,p:40000,es:'Gancho por la rampa',en:'Uppercut up the ramp',s:['GANCHO','UPPERCUT'],luz:[4.75,20.6]},
    {id:'rincon',n:2,p:35000,es:'Descansa en el rincón',en:'Rest in the corner',s:['RINCÓN','CORNER'],luz:[15.8,23.6]},
    {id:'pera',n:50,p:1200,es:'Giros de la pera',en:'Speed bag spins',s:['PERA','SPEED BAG'],luz:[1.05,23.4]}],
  crea(M,K,J){
    orbita(K,[[2.05,22.2],[2.05,31],[2.7,33.6]],[[18.5,24.4],[18.5,31],[17.85,33.6]]);
    K.puerta(3.1,38.3,5.2,36.1,[.72,.7]);
    K.ring(7.3,13.25,25,33);
    for(const x of[7.3,13.25]){K.cuerda([[x,25],[x,33]])}K.cuerda([[7.3,33],[13.25,33]]);
    const riv=M.poste(10.275,28.8,1.15,{id:'rival',e:.75,vmin:5,mat:'nada'});const muñeco=K.rival(riv);
    let g=0,suelo=false;
    K.rampa({id:'uppercut',p:[[4.75,22.2,0],[4.7,25.4,1],[4.5,29.2,2.6],[4.7,33.4,3.3],[7,37.4,3.6],[10.5,38.9,3.6],[14.4,37.6,3.5],[17.3,33.4,3.3],[18.9,27.5,2.8],[19,21,2],[mx(2.58),15.2,1.2]],hilo:11});
    K.bumper(7.1,36.4,0);K.bumper(10.275,37.3,1);K.bumper(13.45,36.4,2);
    K.hoyo('rincon',16.2,30);K.metal([[14.6,31.4],[16.2,31.7],[17.7,31.2]],.8);
    [25.2,26.7,28.2].forEach(y=>K.diana(18.32,y,-1,0,1.1,'directo'));
    K.molinete(.12,27.4,1.95,27.4,'pera');K.carril(19.5,26.5,'der',0);
    return{hoyo(b){J.logro('rincon');J.expulsa(b,1.4,-16,-34)},
      toca(o,v){if(o.id==='rival'&&!suelo){g++;muñeco.golpe(v);J.punto(5000);J.son('punetazo');const n=6;
          if(g>=n){g=0;suelo=true;riv.on=false;muñeco.cae();J.logro('ko');J.luego(4,()=>{const libre=()=>M.bolas.some(b=>Math.hypot(b.x-riv.x,b.y-riv.y)<2.2)?J.luego(.3,libre):(riv.on=true,suelo=false,muñeco.levanta());libre()})}
          else J.lema('GOLPE '+g+'/'+n,'PUNCH '+g+'/'+n)}
        else if(o.id==='directo')J.punto(1800)},
      rampa(){J.logro('uppercut')},gira(){J.logro('pera',1)}}}
},
motor:{
  color:'#b3141b',acento:'#ff3b30',luz:'#eaf2ff',sala:['#10233f','#b3141b'],
  tx:{es:{n:'Vuelta rápida',d:'Motor',meta:'Última vuelta',jug:'¡Vuelta!'},en:{n:'Fast Lap',d:'Motor racing',meta:'Last lap',jug:'Lap!'}},
  metas:[
    {id:'vuelta',n:6,p:35000,es:'Da vueltas por las rampas',en:'Run laps up the ramps',s:['VUELTA','LAP'],luz:[10.275,19.6]},
    {id:'boxes',n:2,p:50000,es:'Tumba la valla y entra en boxes',en:'Drop the gate and hit the pits',s:['BOXES','PIT STOP'],luz:[10.275,25.6]},
    {id:'rebufo',n:4,p:20000,es:'Rebufo por los carriles largos',en:'Slipstream up the side lanes',s:['REBUFO','SLIPSTREAM'],luz:[19.3,22.8]},
    {id:'goma',n:20,p:1500,es:'Golpea los neumáticos',en:'Hit the tyres',s:['NEUMÁTICOS','TYRES'],luz:[7.9,30.9]}],
  crea(M,K,J){
    orbita(K,[[2.05,22.2],[2.05,31],[2.7,33.6]],[[18.5,24.4],[18.5,31],[17.85,33.6]]);
    K.puerta(3.1,38.3,5.2,36.1,[.72,.7]);
    K.rampa({id:'vuelta',lado:0,p:[[5.2,22.2,0],[4.9,25.2,.95],[4.6,28.6,2.2],[5.4,33.4,3],[9,37.2,3.2],[13.6,37.2,3.2],[17.2,33.4,3.1],[18.95,27.5,2.7],[19.05,21,2],[mx(2.58),15.2,1.2]],hilo:11});
    K.rampa({id:'vuelta',lado:1,p:[[15.2,23,0],[15.7,26.2,1.05],[15.9,29.6,2.7],[15,34.4,4.6],[11,38.7,5.3],[6,38.2,5.2],[2.4,34,4.5],[1.1,28,3.4],[1.3,21,2.2],[2.58,15.2,1.2]],hilo:11});
    const v=[8.35,10.275,12.2].map(x=>K.abate(x,27.3,0,-1,1.6,'valla'));
    K.hoyo('boxes',10.275,30.2);K.metal([[9.1,31.1],[10.275,31.55],[11.45,31.1]],.8);
    K.bumper(7.7,33.6,0);K.bumper(12.85,33.6,1);K.bumper(10.275,35.2,2);
    [23.4,24.9].forEach(y=>K.diana(2.2,y,1,0,1.1,'curva'));
    K.molinete(.12,27.4,1.95,27.4,'rebI');K.molinete(18.6,27.4,20.45,27.4,'rebD');
    K.coche(10.275,33.9);let ult=-9;
    return{hoyo(b){J.logro('boxes');J.luego(1,()=>K.sube(v));J.expulsa(b,1.6,6,-30)},
      toca(o){if(o.id==='valla'){J.punto(3000);if(v.every(s=>!s.on))J.lema('BOXES ABIERTOS','PIT LANE OPEN')}else if(o.id==='curva')J.punto(1500)},
      rampa(){J.logro('vuelta')},bumper(){J.logro('goma',1)},gira(p,vel){J.punto(400);if(vel>18&&M.t>ult+2){ult=M.t;J.logro('rebufo')}}}}
}};
if(typeof module!=='undefined')module.exports={MESAS,base,mx};
