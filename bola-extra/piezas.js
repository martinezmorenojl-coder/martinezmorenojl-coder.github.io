/* ---------- Piezas ----------
   Cada pieza crea su parte física y se apunta en K.lista para que escena.js la dibuje. */
function creaPiezas(M){
  const K={lista:[],palas:[],bumpers:[],abatibles:[],dianas:[],carriles:[],molinetes:[],hoyos:[],bandas:[],goles:[]};
  const pon=(t,o)=>{const p={t,...o};K.lista.push(p);return p};
  K.metal=(p,h=.9)=>{M.linea(p,{r:.07,e:.35,mat:'metal'});pon('metal',{p,h})};
  K.solido=(p,o)=>{M.linea(p,{r:.02,...o});pon('solido',{p})};
  K.cuerda=p=>{M.linea(p,{r:.16,e:.72,mat:'goma'});pon('cuerda',{p})};
  K.puerta=(ax,ay,bx,by,una)=>{M.seg(ax,ay,bx,by,{una,r:.05,e:.2,mat:'puerta'});pon('puerta',{ax,ay,bx,by})};
  K.goma=(x,y,r)=>{M.poste(x,y,r,{e:.6,mat:'goma'});pon('poste',{x,y,r})};
  /* Banda elástica que dispara: la cara larga golpea, las otras dos solo rebotan */
  K.banda=(lado,[a,b,c])=>{const o={r:.2,e:.5,mat:'goma'};M.seg(...a,...b,o);M.seg(...b,...c,o);
    const s=M.seg(...a,...c,{...o,e:.6,kick:46,min:7,tipo:'banda'});const p=pon('banda',{a,b,c,lado,s});K.bandas.push(p)};
  K.pala=(x,y,lado)=>{const p=M.pala(x,y,lado);K.palas.push(p);pon('pala',{x,y,lado,f:p})};
  K.carril=(x,y,id,n)=>{const p=M.paso({x,y,id});p.luz=0;K.carriles.push(p);pon('carril',{x,y,p,n});return p};
  K.luzCarril=(p,v)=>{p.luz=v};
  K.bumper=(x,y,i)=>{const c=M.poste(x,y,1.12,{kick:50,min:0,e:.6,tipo:'bumper',i});K.bumpers.push(c);pon('bumper',{x,y,i,c});return c};
  /* cara (nx,ny): hacia dónde mira */
  const placa=(x,y,nx,ny,w,o)=>M.seg(x-ny*w/2,y+nx*w/2,x+ny*w/2,y-nx*w/2,{r:.14,e:.4,...o});
  K.abate=(x,y,nx,ny,w,id,i=0)=>{const s=placa(x,y,nx,ny,w,{id,abate:true,cara:[nx,ny],vmin:5,i});K.abatibles.push(s);pon('abate',{x,y,nx,ny,w,s,i,id});return s};
  K.sube=l=>{M.avisa('sube',l[0]);
    for(const s of l){const ver=()=>{if(M.bolas.some(b=>b.modo==='libre'&&Math.hypot(b.x-(s.ax+s.bx)/2,b.y-(s.ay+s.by)/2)<1.6))K.luego(.2,ver);else s.on=true};ver()}};
  K.diana=(x,y,nx,ny,w,id)=>{const s=placa(x,y,nx,ny,w,{id});K.dianas.push(s);pon('diana',{x,y,nx,ny,w,s});return s};
  K.rampa=o=>{const r=M.rampa(o);pon('rampa',{r});return r};
  K.molinete=(ax,ay,bx,by,id)=>{const p=M.paso({linea:[ax,ay,bx,by],id,freno:.97});p.giro=0;p.w=0;K.molinetes.push(p);pon('molinete',{ax,ay,bx,by,p})};
  K.hoyo=(id,x,y)=>{const h=M.hoyo({id,x,y});K.hoyos.push(h);pon('hoyo',{x,y,h})};
  K.foco=(x,y)=>pon('foco',{x,y});
  K.porteria=(x0,x1,y0,y1)=>pon('porteria',{x0,x1,y0,y1});
  K.portero=s=>pon('portero',{s});
  K.canasta=(x,y,z)=>pon('canasta',{x,y,z});
  K.ring=(x0,x1,y0,y1)=>pon('ring',{x0,x1,y0,y1});
  K.coche=(x,y)=>pon('coche',{x,y});
  K.red=(ax,ay,bx,by)=>{M.seg(ax,ay,bx,by,{r:.1,e:.3,mat:'goma'});M.poste(ax,ay,.2);M.poste(bx,by,.2);pon('red',{ax,ay,bx,by})};
  K.tenista=s=>pon('tenista',{s});
  K.monte=(x,y,n)=>pon('monte',{x,y,n});
  K.molino=(x,y,m)=>pon('molino',{x,y,m});
  K.bandera=(x,y)=>pon('bandera',{x,y});
  K.palos=(x,y)=>pon('palos',{x,y});
  K.fondo=(x0,x1,y0,y1)=>pon('fondo',{x0,x1,y0,y1});
  K.defensa=d=>pon('defensa',{d});
  K.rival=c=>{const e={c,inc:0,vi:0,caida:0,meta:0,golpe(v){e.vi+=2+Math.min(v,80)*.06},cae(){e.meta=1},levanta(){e.meta=0}};K.figura=e;pon('rival',{e});return e};
  return K}
if(typeof module!=='undefined')module.exports={creaPiezas};
