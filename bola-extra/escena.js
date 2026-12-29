/* ---------- La mesa en 3D ----------
   x a la derecha, y hacia el fondo, z hacia arriba. Lo fijo se une por material para dibujar poco. */
function creaEscena(cv,opc={}){
  const X=THREE,V=(x,y,z)=>new X.Vector3(x,y,z);
  const ren=new X.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!opc.foto});
  ren.toneMapping=X.ACESFilmicToneMapping;ren.toneMappingExposure=1.02;ren.shadowMap.enabled=true;ren.shadowMap.type=X.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
  const cam=new X.PerspectiveCamera(27,1,5,400);cam.up.set(0,0,1);
  const movil=opc.movil??(matchMedia('(pointer:coarse)').matches||innerWidth<800);let calidad=movil?1:2,refl,E=null;
  const ani=ren.capabilities.getMaxAnisotropy();
  const tex=(c,o={})=>{const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;t.anisotropy=Math.min(ani,8);Object.assign(t,o);E.basura.push(t);return t};

  /* Une geometrías sin índices */
  function une(gs){const l=gs.map(g=>g.index?g.toNonIndexed():g),n=l.reduce((a,g)=>a+g.attributes.position.count,0),o=new X.BufferGeometry();
    for(const[k,s]of[['position',3],['normal',3],['uv',2]]){const a=new Float32Array(n*s);let i=0;for(const g of l){const q=g.attributes[k];if(q)a.set(q.array,i);i+=g.attributes.position.count*s}o.setAttribute(k,new X.BufferAttribute(a,s))}return o}
  const cil=(r0,r1,h,x,y,z,n=20)=>new X.CylinderGeometry(r1,r0,h,n).rotateX(PI/2).translate(x,y,z+h/2);
  const caja=(w,h,p,x,y,z,a=0)=>new X.BoxGeometry(w,h,p).rotateZ(a).translate(x,y,z);
  const entre=(a,b,r,n=10)=>{const d=b.clone().sub(a),L=d.length(),g=new X.CylinderGeometry(r,r,L,n);g.applyQuaternion(new X.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));return g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)};
  const hueso=(a,b,r,r2=r)=>{const d=b.clone().sub(a),L=d.length(),g=new X.CapsuleGeometry(1,L,5,14);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),t=lim(y/L+.5,0,1),q=r+(r2-r)*t,ex=y>L/2?y-L/2:y<-L/2?y+L/2:0;p.setXYZ(i,p.getX(i)*q,(y-ex)+ex*q,p.getZ(i)*q)}g.computeVertexNormals();g.applyQuaternion(new X.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));return g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)};
  const bola=(r,x,y,z,n=18)=>new X.SphereGeometry(r,n,n*.7|0).translate(x,y,z);
  const torno=(p,x,y,z,n=32)=>new X.LatheGeometry(p.map(q=>new X.Vector2(q[0],q[1])),n).rotateX(PI/2).translate(x,y,z);
  const aro=(r,t,x,y,z,n=36)=>new X.TorusGeometry(r,t,10,n).translate(x,y,z);
  const tubo=(p,r,n=5,cerr=false,seg)=>new X.TubeGeometry(p.length===2?new X.LineCurve3(...p):new X.CatmullRomCurve3(p,cerr),seg||Math.max(p.length*3,8),r,n,cerr);
  const marco=(p,r)=>p.slice(1).flatMap((q,i)=>[entre(p[i],q,r,8),bola(r,q.x,q.y,q.z,8)]);
  const placaExt=(p,h,b=.04)=>{const s=new X.Shape(p.map(q=>new X.Vector2(q[0],q[1])));return new X.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:16}).translate(0,0,b)};

  /* Sala: paneles de luz que se reflejan en el metal y el barniz */
  const pm=new X.PMREMGenerator(ren);
  function sala(T){const s=new X.Scene(),p=(c,k,w,h,x,y,z)=>{const m=new X.Mesh(new X.PlaneGeometry(w,h),new X.MeshBasicMaterial({color:new X.Color(c).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
    s.background=new X.Color('#0b0c12');for(let i=0;i<4;i++)p('#fff6ea',6,9,.7,0,-4+i*3.4,13);p('#fff0dc',6,1.2,10,-9,3,10);p('#e6f0ff',5,1.2,10,9,1,10);p(T.sala[0],6,4,16,-16,2,3);p(T.sala[1],6,4,16,16,2,3);p('#ffdcb0',2.5,14,5,0,-16,7);p('#20222c',1,60,60,0,0,-18);
    const r=pm.fromScene(s,.02,.1,60);s.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});return r}

  function monta(J,l){
    if(E)limpia();E={basura:[],anim:[],J};const T=J.T,K=J.K,sc=E.sc=new X.Scene(),fijo=new Map();
    const env=sala(T);E.basura.push(env);sc.environment=env.texture;sc.background=tex(fondoSala(T));
    const M=(o,F=X.MeshStandardMaterial)=>{const m=new F(o);E.basura.push(m);return m},Fi=X.MeshPhysicalMaterial;
    const m={
      acero:M({color:'#c9ced4',metalness:1,roughness:.24}),cromo:M({color:'#eef1f4',metalness:1,roughness:.07}),
      goma:M({color:'#efeade',roughness:.72}),negro:M({color:'#101114',roughness:.42}),mate:M({color:'#0b0b0d',roughness:.85}),caja:M({color:'#0c0c0f',roughness:.6,envMapIntensity:.35}),
      blanco:M({color:'#f4f2ec',roughness:.28,clearcoat:.8},Fi),color:M({color:T.color,roughness:.25,clearcoat:1,clearcoatRoughness:.08},Fi),acento:M({color:T.acento,roughness:.25,clearcoat:1,clearcoatRoughness:.08},Fi),
      rojo:M({color:'#c8161d',roughness:.28,clearcoat:1},Fi),azul:M({color:'#1b4fa0',roughness:.28,clearcoat:1},Fi),piel:M({color:'#c98a62',roughness:.5}),pelo:M({color:'#2a1a10',roughness:.7}),
      cristal:M({color:'#ffffff',transparent:true,opacity:.22,roughness:.05,metalness:0,clearcoat:1,side:2,depthWrite:false},Fi),
      rampa:M({color:new X.Color(T.acento).lerp(new X.Color('#fff'),.35),transparent:true,opacity:.3,roughness:.06,clearcoat:1,side:2,depthWrite:false},Fi),
      filo:M({color:new X.Color(T.acento).lerp(new X.Color('#fff'),.25),transparent:true,opacity:.85,roughness:.1,clearcoat:1,emissive:T.acento,emissiveIntensity:.18},Fi)};
    E.m=m;
    const add=(mat,...g)=>{if(!fijo.has(mat))fijo.set(mat,[]);fijo.get(mat).push(...g)};
    const malla=(g,mat,o={})=>{const q=new X.Mesh(g,mat);q.castShadow=o.sombra!==false;q.receiveShadow=true;E.basura.push(g);(o.en||sc).add(q);return q};
    const grupo=(...p)=>{const g=new X.Group();for(const[mat,gs]of p)malla(une(gs),mat,{en:g});sc.add(g);return g};

    /* Tablero */
    const L=E.L=luces(J),e=movil?56:84,arte=tex(pintaTablero(J,L,l,e)),luz=tex(pintaLuz(J));
    refl=new X.WebGLRenderTarget(4,4,{type:X.HalfFloatType,samples:0});E.basura.push(refl);E.uR={value:refl.texture};E.uM={value:new X.Matrix4()};E.uF={value:.55};
    const mt=M({map:arte,lightMap:luz,lightMapIntensity:3.1,roughness:.42,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.14},Fi);
    mt.onBeforeCompile=s=>{s.uniforms.uR=E.uR;s.uniforms.uM=E.uM;s.uniforms.uF=E.uF;
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform mat4 uM;varying vec4 vR;').replace('#include <project_vertex>','#include <project_vertex>\nvR=uM*modelMatrix*vec4(transformed,1.);');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uR;uniform float uF;varying vec4 vR;')
       .replace('#include <opaque_fragment>','{vec2 q=vR.xy/vR.w;vec3 r=vec3(0.);for(int i=0;i<5;i++){r+=texture2D(uR,q+vec2(0.,float(i-2)*.0011)).rgb*.2;}float f=.05+.95*pow(1.-saturate(dot(normalize(vViewPosition),normal)),4.);outgoingLight+=min(r,vec3(3.))*f*uF;}\n#include <opaque_fragment>')};
    const tab=malla(new X.PlaneGeometry(22,42).translate(11,21,0),mt,{sombra:false});E.tab=tab;E.mt=mt;

    /* Mueble */
    const abajo=new X.Group();sc.add(abajo);E.oculta=[tab,abajo];
    const lat=(mat,g)=>{const q=malla(g,mat,{en:abajo});q.castShadow=false;return q};
    lat(m.negro,une([caja(.9,49,9,-.45,20.6,-1.4),caja(.9,49,9,22.45,20.6,-1.4),caja(23.8,.9,9,11,-3.4,-1.6)]));
    lat(m.color,une([caja(.05,48,7,-.93,20.6,-1.6),caja(.05,48,7,22.93,20.6,-1.6)]));
    add(m.acero,caja(.75,49,.16,-.45,20.6,3.18),caja(.75,49,.16,22.45,20.6,3.18));
    add(m.cromo,caja(24.4,1.5,.35,11,-3.5,3.12),cil(.17,.17,24.4,0,0,0).rotateY(PI/2).translate(-1.2,-2.8,3.1));
    /* Arco y esquinas del fondo */
    const ar=[];for(let i=0;i<=44;i++){const a=PI*i/44;ar.push([11+Math.cos(a)*11,31+Math.sin(a)*11])}
    for(let i=0;i<44;i++){const[a,b]=[ar[i],ar[i+1]],w=Math.hypot(b[0]-a[0],b[1]-a[1]);add(m.acero,caja(w+.03,.1,1.5,(a[0]+b[0])/2,(a[1]+b[1])/2,.75,Math.atan2(b[1]-a[1],b[0]-a[0])))}
    {const s=new X.Shape();s.moveTo(22,31);for(const p of ar)s.lineTo(p[0],p[1]);s.lineTo(0,42.6);s.lineTo(22,42.6);s.closePath();const g=new X.ExtrudeGeometry(s,{depth:1.4,bevelEnabled:false});add(M({color:new X.Color(T.color).multiplyScalar(.22),roughness:.3,clearcoat:1},Fi),g);for(const s of[0,1]){const f=x=>s?22-x:x;for(const[x,y]of[[1,41.7],[4.6,41.9],[.7,37.6]])add(m.cromo,cil(.17,.17,.12,f(x),y,1.4,14));focos3(f(2.1),40.6,s)}}
    /* Faldón */
    {const p=[[0,-2.95],[0,5.75],[1.2,5.35],[6.4,3.05],[7.4,2.8],[13.15,2.8],[14.15,3.05],[19.35,5.35],[20.5,5.75],[20.5,-2.95]],s=new X.ShapeGeometry(new X.Shape(p.map(q=>new X.Vector2(...q)))),u=s.attributes.uv,q=s.attributes.position;
      for(let i=0;i<u.count;i++)u.setXY(i,q.getX(i)/22,(q.getY(i)+2.25)/8);s.translate(0,0,1.36);malla(s,M({map:tex(pintaFaldon(J,l)),roughness:.45,envMapIntensity:.3}));
      add(m.mate,placaExt(p,1.3,.02));add(m.acero,...marco(p.slice(1,-1).map(q=>V(q[0],q[1],1.36)),.06));}
    /* Lanzador */
    {const g=grupo([m.cromo,[cil(.2,.2,6,0,0,0).rotateX(-PI/2).translate(21.27,-3.1,.55),aro(.34,.05,0,0,0).rotateX(PI/2).translate(21.27,2.2,.55)]],[m.negro,[cil(.27,.27,.32,0,0,0).rotateX(-PI/2).translate(21.27,2.9,.55)]]);
      const h=[];for(let i=0;i<=150;i++){const a=i*.62;h.push(V(21.27+Math.cos(a)*.33,-1+i/150*3.2,.55+Math.sin(a)*.33))}const mu=malla(tubo(h,.045,5,false,400),m.acero);mu.position.y=0;
      E.anim.push(()=>{const c=E.carga||0;g.position.y=-c*1.9;mu.scale.y=1-c*.45;mu.position.y=-c*.55-c*.2})}

    const piezas={
      metal({p,h}){for(let i=1;i<p.length;i++){const[a,b]=[p[i-1],p[i]],w=Math.hypot(b[0]-a[0],b[1]-a[1]);add(m.acero,caja(w,.11,h,(a[0]+b[0])/2,(a[1]+b[1])/2,h/2,Math.atan2(b[1]-a[1],b[0]-a[0])))}for(const q of p)add(m.acero,cil(.07,.07,h,q[0],q[1],0,10));
        for(const q of[p[0],p[p.length-1]])add(m.cromo,cil(.13,.13,h+.12,q[0],q[1],0,12))},
      solido({p}){const s=p[0][0]>11?20.49:.0;add(m.color,placaExt([[s,p[0][1]],...p.slice(1,-1),[s,p[p.length-1][1]]],1.2,.03));add(m.cromo,cil(.16,.16,.1,(p[1][0]+s)/2,18.1,1.2,12))},
      cuerda({p}){for(const[z,c]of[[.5,m.rojo],[1.15,m.blanco],[1.8,m.azul]])for(let i=1;i<p.length;i++)add(c,entre(V(...p[i-1],z),V(...p[i],z),.085))},
      puerta({ax,ay,bx,by}){const a=Math.atan2(by-ay,bx-ax),w=Math.hypot(bx-ax,by-ay);add(m.cromo,...marco([V(ax,ay,0),V(ax,ay,1.35),V(bx,by,1.35),V(bx,by,0)],.055));add(m.acero,caja(w*.8,.04,.85,(ax+bx)/2,(ay+by)/2,.8,a))},
      poste({x,y,r}){poste(x,y,r)},
      banda({a,b,c,lado,s}){for(const q of[a,b,c])poste(q[0],q[1],.2,1.15);
        const z=.52,t=.13,o=[a,b,c].map(q=>V(...q,z));for(let i=0;i<3;i++)add(m.goma,entre(o[i],o[(i+1)%3],t));for(const q of o)add(m.goma,bola(t,q.x,q.y,q.z,10));
        const cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3,ex=q=>[q[0]+(q[0]-cx)*.1,q[1]+(q[1]-cy)*.07],pp=[a,b,c].map(ex),sh=new X.Shape();
        const mz=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];for(let i=0;i<3;i++){const p=pp[i],an=pp[(i+2)%3],si=pp[(i+1)%3],e1=mz(p,an,.12),e2=mz(p,si,.12);i?sh.lineTo(...e1):sh.moveTo(...e1);sh.quadraticCurveTo(...p,...e2)}sh.closePath();
        const g=new X.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),x0=lado?14:3,u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,(q.getX(i)-x0)/3.6,(q.getY(i)-9)/6.6);
        const c2=tex(pintaPlastico(J,lado)),mp=M({map:c2,emissive:'#fff',emissiveMap:c2,emissiveIntensity:.3,roughness:.3,clearcoat:.6,envMapIntensity:.4,transparent:true,opacity:.97},Fi);malla(g.translate(0,0,1.22),mp);
        for(const q of[a,b,c])add(m.cromo,cil(.15,.15,.09,q[0],q[1],1.38,14));
        E.anim.push(t=>{mp.emissiveIntensity=.3+1.6*Math.max(0,1-(t-(s.dispara??-9))*7)})},
      pala({x,y,lado,f}){const n=14,ct=(k)=>{const p=[],L=f.L,b=Math.acos((f.r0-f.r1)/L);for(let i=0;i<=n;i++){const a=b+(TAU-2*b)*i/n;p.push([Math.cos(a)*(f.r0+k),Math.sin(a)*(f.r0+k)])}for(let i=0;i<=n;i++){const a=-b+2*b*i/n;p.push([L+Math.cos(a)*(f.r1+k),Math.sin(a)*(f.r1+k)])}return p};
        const g=grupo([m.acento,[placaExt(ct(-.09),.98,.05).translate(0,0,.12)]],[m.negro,[placaExt(ct(0),.42,.05).translate(0,0,.36)]],[m.cromo,[cil(.2,.2,.12,0,0,1.08),cil(.09,.09,.08,1.3,0,1.06),cil(.07,.07,.08,2.2,0,1.05)]]);
        g.position.set(x,y,0);E.anim.push(()=>{g.rotation.z=lado>0?f.a:PI-f.a})},
      carril({x,y}){add(m.acero,tubo([V(x,y-.75,-.1),V(x,y-.6,.13),V(x,y+.6,.13),V(x,y+.75,-.1)],.045,6,false,16))},
      bumper({x,y,i,c}){add(m.blanco,torno([[1.3,.06],[1.32,.12],[1.05,.3],[.72,.42],[.7,1.25]],x,y,0));add(m.cromo,cil(.09,.09,.06,x+.5,y,1.95,8));
        const an=malla(une([aro(1.02,.075,0,0,0),cil(.05,.05,.8,.75,.0,0,6),cil(.05,.05,.8,-.75,0,0,6)]),m.cromo);an.position.set(x,y,.98);
        const c2=tex(pintaTapa(J,i)),mp=M({map:c2,emissive:'#fff',emissiveMap:c2,emissiveIntensity:.35,roughness:.12,clearcoat:1},Fi),g=new X.LatheGeometry([[0,.42],[.5,.38],[.95,.24],[1.14,.08],[1.16,-.06],[1.02,-.12]].reverse().map(q=>new X.Vector2(...q)),40).rotateX(PI/2),u=g.attributes.uv,q=g.attributes.position;
        for(let k=0;k<u.count;k++)u.setXY(k,.5+q.getX(k)/2.5,.5+q.getY(k)/2.5);const t=malla(g,mp);t.position.set(x,y,1.62);
        E.anim.push(t=>{const k=Math.max(0,1-(t-(c.dispara??-9))*6);an.position.z=.98-.5*Math.sin(Math.min(k*1.3,1)*PI);mp.emissiveIntensity=.35+2.2*k})},
      abate({nx,ny,w,s,x,y}){const g=grupo([m.blanco,[caja(w-.08,.2,1.25,0,0,.62)]]),c=tex(pintaCara(J,s.id==='barrera'?{id:s.id,x}:s,l)),f=malla(new X.PlaneGeometry(w-.16,1.12).rotateX(PI/2).translate(0,-.105,.66),M({map:c,roughness:.25,clearcoat:.8,emissive:'#fff',emissiveMap:c,emissiveIntensity:.12},Fi),{en:g});
        g.position.set(x,y,0);g.rotation.z=Math.atan2(ny,nx)+PI/2;let z=0;add(m.mate,caja(w,.36,.03,x,y,.004,g.rotation.z));E.anim.push((t,d)=>{z+=((s.on?0:-1.3)-z)*Math.min(1,d*(s.on?9:22));g.position.z=z;g.visible=z>-1.25})},
      diana({x,y,nx,ny,w,s}){const a=Math.atan2(ny,nx)+PI/2,g=grupo([m.acento,[caja(w-.1,.16,1,0,0,.75)]],[m.blanco,[caja(w-.4,.05,.7,0,-.09,.75)]],[m.acero,[caja(.3,.06,.9,0,.12,.4)]]);g.position.set(x,y,0);g.rotation.z=a;E.anim.push(t=>{const k=Math.max(0,1-(t-(s.eco??-9)+.18)*7);g.rotation.x=0;g.position.x=x-nx*.18*k;g.position.y=y-ny*.18*k})},
      rampa({r}){rampa3(r)},
      molinete({ax,ay,bx,by,p}){const w=Math.abs(bx-ax),cx=(ax+bx)/2,c=lienzo(128,96),g2=c.getContext('2d');g2.fillStyle=T.acento;g2.fillRect(0,0,128,96);g2.fillStyle='#fff';g2.fillRect(8,8,112,80);g2.fillStyle=T.color;for(let i=0;i<5;i++){g2.beginPath();g2.moveTo(8+i*24,88);g2.lineTo(20+i*24,88);g2.lineTo(32+i*24,8);g2.lineTo(20+i*24,8);g2.fill()}
        const f=tex(c),q=malla(new X.BoxGeometry(w-.35,.05,1.05),[m.acero,m.acero,m.acero,m.acero,M({map:f,roughness:.2}),M({map:f,roughness:.2})].map((a,i)=>[a,a,m.acero,m.acero][0]));q.material=M({map:f,roughness:.2,metalness:.2});q.position.set(cx,ay,1.02);
        add(m.cromo,tubo([V(ax+.05,ay,0),V(ax+.05,ay,1.02),V(ax+.2,ay,1.02)],.05,6),tubo([V(bx-.05,ay,0),V(bx-.05,ay,1.02),V(bx-.2,ay,1.02)],.05,6));E.anim.push(()=>{q.rotation.x=p.giro})},
      hoyo({x,y}){malla(new X.CircleGeometry(.72,32).translate(x,y,.012),M({color:'#000'},X.MeshBasicMaterial),{sombra:false});add(m.cromo,aro(.76,.075,x,y,.03));add(m.negro,torno([[.72,.02],[.6,-.4],[0,-.5]],x,y,0))},
      porteria({x0,x1,y0,y1}){const h=2.7,b=(a,c)=>add(m.blanco,entre(a,c,.14,14));b(V(x0,y0,0),V(x0,y0,h));b(V(x1,y0,0),V(x1,y0,h));b(V(x0,y0,h),V(x1,y0,h));for(const x of[x0,x1]){add(m.blanco,bola(.14,x,y0,h,10),entre(V(x,y0,h),V(x,y0+1.5,h),.05),entre(V(x,y0+1.5,h),V(x,y1,0),.05))}add(m.blanco,entre(V(x0,y0+1.5,h),V(x1,y0+1.5,h),.05));
        const red=(a,b2,c2,d2,u,v)=>{const g=new X.BufferGeometry();g.setAttribute('position',new X.Float32BufferAttribute([a,b2,c2,a,c2,d2].flat(),3));g.setAttribute('uv',new X.Float32BufferAttribute([0,0,u,0,u,v,0,0,u,v,0,v],2));g.computeVertexNormals();const q=malla(g,mr,{sombra:false});q.receiveShadow=false};
        const c=lienzo(64,64),g=c.getContext('2d');g.strokeStyle='#fff';g.lineWidth=7;g.strokeRect(0,0,64,64);const t=tex(c,{wrapS:X.RepeatWrapping,wrapT:X.RepeatWrapping}),mr=M({map:t,transparent:true,side:2,depthWrite:false,color:'#e9eef2',roughness:.8});
        const W=(x1-x0)*2.4;red([x0,y1,0],[x1,y1,0],[x1,y0+1.5,h],[x0,y0+1.5,h],W,8);red([x0,y0+1.5,h],[x1,y0+1.5,h],[x1,y0,h],[x0,y0,h],W,4);for(const x of[x0,x1])red([x,y0,0],[x,y1,0],[x,y0+1.5,h],[x,y0,h],7,6)},
      portero({s}){const g=persona({camisa:m.acento,pantalon:m.negro,media:m.acento,piel:m.piel,pelo:m.pelo,mano:m.blanco,brazos:'portero'});g.scale.setScalar(.92);const pe=malla(une([cil(.75,.7,.16,0,0,.02),cil(.09,.09,.9,0,.3,.1)]),m.acero);let a=0;
        E.anim.push((t,d)=>{const x=(s.ax+s.bx)/2;g.position.set(x,s.ay,.15);pe.position.set(x,s.ay,0);const h=Math.max(0,1-(t-(s.eco??-9)+.18)*3);a+=(-(s.vx||0)*.09-a)*Math.min(1,d*6);g.rotation.y=-a;g.rotation.x=-.5*h})},
      canasta({x,y,z}){add(E.naranja??=M({color:'#f0581a',roughness:.35,metalness:.3}),aro(1.02,.09,x,y,z,40),caja(.5,.8,.08,x,y+1.35,z));add(m.negro,cil(.16,.16,6.6,x,y+2.5,0),entre(V(x,y+2.5,6.2),V(x,y+1.85,6.2),.12));
        add(m.blanco,...[[x,z+2.7,5,.16],[x,z+.05,5,.16]].map(q=>caja(q[2],.12,q[3],q[0],y+1.8,q[1])),caja(.16,.12,2.8,x-2.42,y+1.8,z+1.37),caja(.16,.12,2.8,x+2.42,y+1.8,z+1.37),caja(1.6,.13,.12,x,y+1.76,z+1.55),caja(1.6,.13,.12,x,y+1.76,z+.45),caja(.12,.13,1.1,x-.75,y+1.76,z+1),caja(.12,.13,1.1,x+.75,y+1.76,z+1));
        const cr=malla(caja(4.8,.08,2.7,x,y+1.83,z+1.37),m.cristal,{sombra:false});
        const c=lienzo(128,128),g=c.getContext('2d');g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.moveTo(0,0);g.lineTo(128,128);g.moveTo(128,0);g.lineTo(0,128);g.stroke();const t=tex(c,{wrapS:X.RepeatWrapping,wrapT:X.RepeatWrapping});t.repeat.set(9,3);
        const red=malla(new X.LatheGeometry([[.62,-1.75],[.6,-1.2],[.78,-.6],[1,0]].map(q=>new X.Vector2(...q)),30).rotateX(PI/2),M({map:t,transparent:true,side:2,alphaTest:.3,roughness:.9}));red.position.set(x,y,z);
        const r=K.lista.find(q=>q.t==='rampa').r;E.anim.push(t=>{const k=t-(r.t??-9);const s=k<.8?Math.sin(k*18)*Math.exp(-k*4):0;red.scale.set(1+s*.16,1+s*.16,1+Math.abs(s)*.25)})},
      ring({x0,x1,y0,y1}){[[x0,y0,m.rojo],[x1,y1,m.azul],[x0,y1,m.blanco],[x1,y0,m.blanco]].forEach(([x,y,c])=>{add(m.acero,cil(.14,.14,2.3,x,y,0));add(c,caja(.42,.42,1.75,x,y,1.2,PI/4));add(m.cromo,bola(.17,x,y,2.35,12))})},
      rival({e}){const g=persona({camisa:null,pantalon:m.azul,media:m.blanco,piel:m.piel,pelo:m.pelo,mano:m.rojo,brazos:'guardia'});g.scale.setScalar(1.2);const pe=malla(une([cil(1.1,1.02,.2,0,0,.02),aro(1.02,.06,0,0,.22)]),m.acero);pe.position.set(e.c.x,e.c.y,0);
        E.anim.push((t,d)=>{for(let k=0;k<4;k++){e.vi+=(-e.inc*170-e.vi*5)*d/4;e.inc+=e.vi*d/4}e.caida+=(e.meta-e.caida)*Math.min(1,d*(e.meta?6:2.2));g.position.set(e.c.x,e.c.y,.2);g.rotation.x=-lim(e.inc*.22,-.35,.5)-e.caida*1.42;g.rotation.z=Math.sin(t*2.1)*.12*(1-e.caida);g.position.x+=Math.sin(t*2.6)*.12*(1-e.caida)})},
      red({ax,ay,bx,by}){const c=lienzo(64,64),g=c.getContext('2d');g.strokeStyle='#e9eef2';g.lineWidth=9;g.strokeRect(0,0,64,64);const w=Math.hypot(bx-ax,by-ay),t=tex(c,{wrapS:X.RepeatWrapping,wrapT:X.RepeatWrapping});t.repeat.set(w*3,3);const a=Math.atan2(by-ay,bx-ax),q=malla(new X.PlaneGeometry(w,1).rotateX(PI/2),M({map:t,transparent:true,alphaTest:.3,side:2,roughness:.8}));q.position.set((ax+bx)/2,(ay+by)/2,.62);q.rotation.z=a;
        add(m.blanco,caja(w,.1,.22,(ax+bx)/2,(ay+by)/2,1.2,a));for(const[x,y]of[[ax,ay],[bx,by]])add(m.acero,cil(.13,.13,1.45,x,y,0)),add(m.goma,aro(.17,.07,x,y,.5,16))},
      tenista({s}){const g=persona({camisa:m.blanco,pantalon:m.azul,media:m.blanco,piel:m.piel,pelo:m.pelo,mano:m.piel,brazos:'raqueta'});g.scale.setScalar(.95);const pe=malla(une([cil(.75,.7,.16,0,0,.02),cil(.09,.09,.9,0,.3,.1)]),m.acero);let a=0;
        E.anim.push((t,d)=>{const x=(s.ax+s.bx)/2;g.position.set(x,s.ay,.15);pe.position.set(x,s.ay,0);const h=Math.max(0,1-(t-(s.dispara??-9))*3.2);a+=(-(s.vx||0)*.07-a)*Math.min(1,d*6);g.rotation.y=-a;g.rotation.x=.55*Math.sin(h*PI);g.rotation.z=-.7*Math.sin(h*PI)})},
      monte({x,y,n}){const az=dado(31),p=[];for(let i=0;i<=22;i++){const v=i/22;p.push(new X.Vector2(2.5*(1-v)**1.05+.16*(1-v)+(i===22?0:.12),v*5.2))}const g=new X.LatheGeometry(p,56),q=g.attributes.position;for(let i=0;i<q.count;i++){const h=q.getY(i)/5.2,f=Math.atan2(q.getX(i),q.getZ(i)),k=1+(Math.sin(f*5+h*9)*.05+Math.sin(f*9-h*14)*.035)*Math.min(h*5,1);q.setX(i,q.getX(i)*k);q.setZ(i,q.getZ(i)*k)}g.computeVertexNormals();malla(g.rotateX(PI/2).translate(x,y,0),M({map:tex(pintaMonte()),roughness:.8}));add(m.acero,cil(2.62,2.62,.1,x,y,0,48));
        add(m.acero,cil(.035,.035,1.1,x,y,5.1,8));add(m.rojo,caja(.6,.03,.36,x+.32,y,5.98));
        const c=ciclista();c.scale.setScalar(.55);let k=0;E.anim.push((t,d)=>{const f=Math.min(n(),4)*.93;k+=(f-k)*Math.min(1,d*1.3);const h=.075+k*.2,a=k*TAU,r=2.5*(1-h)**1.05+.16*(1-h)+.1;c.position.set(x+Math.sin(a)*r,y-Math.cos(a)*r,h*5.2);c.rotation.z=a;c.rotation.y=-.12})},
      molino({x,y,m:mo}){const w=1.55;add(m.blanco,caja(.44,2.2,1.5,x-w,y,.75),caja(.44,2.2,1.5,x+w,y,.75),caja(3.55,2.2,.5,x,y,1.72));add(m.color,caja(3.7,2.35,.16,x,y,2.02));
        add(m.blanco,torno([[1.32,2.05],[1.2,3],[1,4.1],[.86,4.7]],x,y,0,8));add(m.rojo,torno([[1.1,4.65],[.8,5.2],[.3,5.75],[0,5.95]],x,y,0,8));add(m.negro,caja(.5,.06,.7,x,y-1.13,2.75),caja(.36,.06,.36,x,y-.98,3.55));
        /* Las aspas llegan hasta el paso y lo cierran */
        const L=3.35,gs=[],ve=[];for(let i=0;i<4;i++){const q=new X.Matrix4().makeRotationY(i*PI/2);gs.push(caja(.12,.1,L,0,0,L/2).applyMatrix4(q));for(let k=0;k<6;k++)gs.push(caja(.95,.05,.05,.12,0,1+k*.44).applyMatrix4(q));ve.push(caja(.8,.03,2.3,.2,.03,2.08).applyMatrix4(q))}
        const h=grupo([m.negro,[...gs,cil(.26,.26,.4,0,0,-.2).rotateX(PI/2)]],[m.acento,ve]);h.position.set(x,y-1.42,3.6);add(m.cromo,entre(V(x,y-1,3.6),V(x,y-1.42,3.6),.12));E.anim.push(()=>{h.rotation.y=mo.a})},
      bandera({x,y}){add(m.blanco,cil(.06,.05,4.4,x,y+.62,0,12));add(m.rojo,cil(.063,.063,.7,x,y+.62,1.2,12),cil(.06,.06,.7,x,y+.62,2.6,12));const g=new X.PlaneGeometry(1.7,1,14,4).rotateX(PI/2).translate(.87,0,0),b=g.attributes.position,x0=[...b.array],q=malla(g,M({color:'#e0262b',side:2,roughness:.6}));q.position.set(x,y+.62,3.85);
        const h=K.hoyos.find(h=>h.id==='hoyo');E.anim.push(t=>{for(let i=0;i<b.count;i++){const u=x0[i*3];b.setY(i,Math.sin(u*3.4-t*6)*.14*u)}b.needsUpdate=true;g.computeVertexNormals();q.position.z=3.85+(J.M.bolas.some(b=>b.h===h&&b.modo==='hoyo')?.35*Math.abs(Math.sin(t*9)):0)})},
      palos({x,y}){const a=E.amar??=M({color:'#ffc21a',roughness:.25,clearcoat:1},Fi),b=(p,q)=>add(a,entre(p,q,.14,14));b(V(x,y+1,0),V(x,y+1,3.2));b(V(x,y+1,3.2),V(x,y,4.2));b(V(x-2.3,y,4.2),V(x+2.3,y,4.2));for(const s of[-1,1]){b(V(x+s*2.3,y,4.2),V(x+s*2.3,y,8.2));add(a,bola(.14,x+s*2.3,y,4.2,10),bola(.14,x+s*2.3,y,8.2,10));add(m.rojo,caja(.36,.03,.2,x+s*2.3+.2,y,8.1))}add(m.azul,cil(.3,.3,1.7,x,y+1,0))},
      fondo({x0,x1,y0,y1}){for(const x of[x0,x1])add(m.azul,caja(.24,y1-y0,1.1,x,(y0+y1)/2,.55));const mx2=(x0+x1)/2,w=Math.hypot(mx2-x0,1);for(const s of[-1,1])add(m.azul,caja(w,.24,1.1,mx2+s*(x1-x0)/4,y1+.5,.55,-s*Math.atan2(1,mx2-x0)));for(const x of[x0,x1]){add(m.acento,cil(.2,.2,.9,x,y1,1.1),cil(.2,.2,.9,x,y0,1.1))}},
      defensa({d}){const s=d.s,g=persona({camisa:m.rojo,pantalon:m.blanco,media:m.rojo,piel:m.piel,pelo:m.rojo,mano:m.blanco,brazos:'guardia',casco:true});g.scale.setScalar(.86);const pe=malla(cil(.72,.66,.16,0,0,.02),m.acero);let c=0;E.anim.push((t,dt)=>{const x=(s.ax+s.bx)/2;c+=(d.meta-c)*Math.min(1,dt*(d.meta?7:3));pe.position.set(x,s.ay,0);g.position.set(x,s.ay,.15);g.rotation.x=-c*1.42;g.rotation.z=Math.sin(t*3+s.lado)*.1*(1-c)})},
      coche({x,y}){const g=coche3();g.position.set(x,y,3.05);g.scale.setScalar(.86);add(m.cristal,cil(2.9,2.9,.12,x,y,2.55,40));add(m.cromo,aro(2.9,.06,x,y,2.62,48),cil(.12,.12,2.6,x-1.9,y-1.3,0),cil(.12,.12,2.6,x+1.9,y-1.3,0),cil(.12,.12,2.6,x,y+2.4,0));let v=0,a=.5;
        const rs=K.lista.filter(q=>q.t==='rampa').map(q=>q.r);E.anim.push((t,d)=>{const u=Math.max(...rs.map(r=>r.t??-9));v+=((t-u<1.6?7:.25)-v)*Math.min(1,d*2.5);a+=v*d;g.rotation.z=a})}
    };
    function poste(x,y,r,h=1.1){add(m.acento,torno([[r+.04,0],[r+.04,.3],[r-.08,.4],[r-.08,.64],[r+.02,.74],[r-.02,h-.08],[.07,h]],x,y,0,16));add(m.goma,aro(r,.1,x,y,.52,18));add(m.cromo,cil(.09,.07,.1,x,y,h,10))}
    /* Torre de focos en cada esquina */
    function focos3(x,y,s){add(m.acero,cil(.13,.13,3.6,x,y,1.4),caja(2.3,.12,1.5,x,y-.05,5.4));const g=[];for(let i=0;i<6;i++){const px=x+(i%3-1)*.72,pz=5.05+(i/3|0)*.7;add(m.negro,cil(.3,.24,.28,0,0,0,16).rotateX(PI/2).translate(px,y-.1,pz));g.push(new X.CircleGeometry(.25,18).rotateX(PI/2).translate(px,y-.4,pz))}
      malla(une(g),E.bomb??=M({color:new X.Color(T.luz).multiplyScalar(1.6)},X.MeshBasicMaterial),{sombra:false})}
    /* Figuras de plástico moldeado, unas 4 pulgadas */
    function persona(o){const c=[],p=[];const S={};const q=(mat,...g)=>{(S[mat.uuid]??=[mat,[]])[1].push(...g)};
      const gu=o.brazos==='guardia',ra=o.brazos==='raqueta',cad=1.55,hom=2.62;
      for(const s of[-1,1]){const pie=V(s*(gu?.42:.5),gu?s*.25:-.05,.1),rod=V(s*(gu?.42:.48),(gu?s*.12:0)-.22,.85),cd=V(s*.24,0,cad);
        q(o.pantalon,hueso(V(s*.26,0,cad),rod.clone().lerp(cd,.45),.3,.31));q(o.piel,hueso(rod,cd,.2,.26));q(o.media,hueso(pie.clone().add(V(0,.05,.1)),rod.clone().add(V(0,.03,-.08)),.13,.19));q(gu?m.negro:m.blanco,hueso(pie.clone().add(V(0,.12,0)),pie.clone().add(V(0,-.28,-.01)),.14,.12));
        const h=V(s*.56,0,hom);let co,ma;if(gu){co=V(s*.72,-.42,hom-.52);ma=V(s*.3,-.82,hom+(s>0?.12:-.02))}else if(ra&&s<0){co=V(-.78,-.3,hom-.5);ma=V(-.95,-.85,hom-.1)}else{co=V(s*1.02,-.12,hom+.34);ma=V(s*1.12,-.2,hom+1.02)}
        q(o.camisa||o.piel,hueso(co.clone().lerp(h,.35),h,.17,.23));q(o.camisa&&!gu?o.camisa:o.piel,hueso(ma,co,.12,.165));
        if(gu)q(o.mano,bola(.31,ma.x,ma.y-.05,ma.z+.05).scale(1,1,1),bola(.15,ma.x-s*.2,ma.y+.04,ma.z+.16,10),hueso(ma.clone().lerp(co,.18),ma.clone().lerp(co,.38),.2));else q(o.mano,bola(.2,ma.x,ma.y,ma.z+.1).translate(0,0,0),...[-.12,-.04,.04,.12].map(k=>hueso(V(ma.x+k,ma.y,ma.z+.18),V(ma.x+k*1.5,ma.y,ma.z+.42),.05)))}
      q(o.camisa||o.piel,hueso(V(0,0,cad+.18),V(0,.02,hom-.2),.36,.47),hueso(V(-.4,0,hom-.05),V(.4,0,hom-.05),.23));if(!o.camisa){q(o.piel,bola(.24,-.2,-.3,hom-.27,12),bola(.24,.2,-.3,hom-.27,12))}
      q(o.camisa?o.pantalon:m.blanco,torno([[.4,0],[.42,.08],[.4,.16]],0,0,cad+.1,20));
      q(o.piel,cil(.16,.15,.3,0,0,hom+.1,12),bola(.33,0,-.03,hom+.62).scale(1,1,1),bola(.07,0,-.37,hom+.58,8),bola(.07,-.33,0,hom+.6,8),bola(.07,.33,0,hom+.6,8));
      if(ra){const hx=1.12,hy=-.2,hz=hom+1.1;q(m.negro,hueso(V(hx,hy,hz-.12),V(hx+.12,hy-.05,hz+.75),.07));const a=new X.TorusGeometry(.46,.055,8,30).scale(1,1.28,1).rotateX(PI/2).rotateY(.14).translate(hx+.22,hy-.05,hz+1.32),cu=[];for(let k=-3;k<=3;k++){const u=k*.12,l=Math.sqrt(.2-u*u);cu.push(entre(V(hx+.22+u,hy-.05,hz+1.32-l*1.25),V(hx+.22+u,hy-.05,hz+1.32+l*1.25),.008,4),entre(V(hx+.22-l,hy-.05,hz+1.32+u*1.25),V(hx+.22+l,hy-.05,hz+1.32+u*1.25),.008,4))}q(m.acento,a);q(m.blanco,...cu,torno([[.36,0],[.365,.1],[.35,.13]],0,0,hom+.7,18))}
      if(o.casco){q(o.pelo,bola(.43,0,.03,hom+.66,20));q(m.blanco,hueso(V(0,-.3,hom+1.02),V(0,.36,hom+.98),.05));for(const z of[.42,.54])q(m.acero,tubo([V(-.36,-.18,hom+z),V(-.22,-.5,hom+z),V(.22,-.5,hom+z),V(.36,-.18,hom+z)],.03,6));q(m.acero,entre(V(0,-.52,hom+.42),V(0,-.46,hom+.66),.03));for(const s of[-1,1])q(o.camisa,bola(.36,s*.52,0,hom+.04,14))}
      else q(o.pelo,bola(.35,0,.05,hom+.7));q(m.blanco,bola(.055,-.12,-.33,hom+.68,8),bola(.055,.12,-.33,hom+.68,8));q(m.negro,bola(.03,-.12,-.38,hom+.68,6),bola(.03,.12,-.38,hom+.68,6),hueso(V(-.17,-.33,hom+.78),V(-.07,-.36,hom+.77),.022),hueso(V(.17,-.33,hom+.78),V(.07,-.36,hom+.77),.022));
      return grupo(...Object.values(S))}
    /* Ciclista: mira hacia +x */
    function ciclista(){const ru=[],r=.62,ra=[],cx=[-.95,.95];for(const x of cx){ru.push(new X.TorusGeometry(r,.06,8,30).rotateX(PI/2).translate(x,0,r));for(let i=0;i<10;i++){const a=i*TAU/10;ra.push(entre(V(x,0,r),V(x+Math.cos(a)*r,0,r+Math.sin(a)*r),.012,4))}}
      const A=V(-.95,0,r),B=V(-.1,0,.55),S=V(-.38,0,1.5),H=V(.68,0,1.42),F=V(.95,0,r);
      return grupo([m.negro,[...ru,caja(.42,.16,.08,-.42,0,1.62),hueso(V(.68,-.22,1.6),V(.68,.22,1.6),.05)]],[m.cromo,ra],[m.acento,[entre(A,B,.05),entre(B,S,.055),entre(S,H,.055),entre(B,H,.065),entre(A,S,.04),entre(H,F,.05),
        hueso(V(-.35,0,1.95),V(.42,0,2.5),.3,.33),hueso(V(.45,-.3,2.45),V(.6,-.36,2.1),.13),hueso(V(.45,.3,2.45),V(.6,.36,2.1),.13)]],
        [m.piel,[hueso(V(.6,-.36,2.1),V(.78,-.24,1.68),.09),hueso(V(.6,.36,2.1),V(.78,.24,1.68),.09),bola(.26,.72,0,2.86),hueso(V(.32,-.17,1.45),V(-.02,-.17,.75),.13,.1),hueso(V(.18,.17,1.6),V(.12,.17,1),.13,.1)]],
        [m.negro,[hueso(V(-.35,-.16,1.86),V(.32,-.17,1.45),.2,.15),hueso(V(-.35,.16,1.86),V(.18,.17,1.6),.2,.15),hueso(V(-.08,-.17,.52),V(.16,-.17,.5),.09),hueso(V(.04,.17,.8),V(.28,.17,.78),.09)]],[m.blanco,[bola(.31,.68,0,2.98).scale(1,1,1),caja(.3,.2,.05,.98,0,2.94)]])}
    function coche3(){const R=[],s=new X.Shape();s.moveTo(-.14,-3);s.lineTo(.14,-3);s.lineTo(.36,-1);s.bezierCurveTo(1.05,-.7,1.05,.3,.95,1);s.lineTo(.4,2.5);s.lineTo(-.4,2.5);s.lineTo(-.95,1);s.bezierCurveTo(-1.05,.3,-1.05,-.7,-.36,-1);s.closePath();
      const cu=new X.ExtrudeGeometry(s,{depth:.34,bevelEnabled:true,bevelSize:.09,bevelThickness:.12,bevelSegments:4}).translate(0,0,.2),ru=[],ll=[];for(const[x,y,r,w]of[[1.2,-1.9,.44,.44],[-1.2,-1.9,.44,.44],[1.2,2,.5,.58],[-1.2,2,.5,.58]]){ru.push(new X.LatheGeometry([[r*.5,-w/2],[r*.9,-w/2],[r,-w*.36],[r,w*.36],[r*.9,w/2],[r*.5,w/2]].map(q=>new X.Vector2(...q)),28).rotateZ(PI/2).translate(x,y,r));ll.push(cil(r*.52,r*.52,w*.9,0,0,-w*.45,16).rotateY(PI/2).translate(x,y,r));R.push(entre(V(x*.2,y+.2,.4),V(x,y,r),.045),entre(V(x*.2,y-.25,.5),V(x,y,r),.045))}
      return grupo([m.rojo,[cu,hueso(V(0,.35,.72),V(0,2.2,.55),.26,.14),caja(1.9,.5,.06,0,2.75,1.18),caja(2.5,.4,.06,0,-3.05,.24)]],[m.mate,ru],[m.cromo,ll],[m.negro,[...R,caja(.06,.6,.75,-.95,2.75,.85),caja(.06,.6,.75,.95,2.75,.85),caja(2,.3,.05,0,2.5,1.02),caja(.06,.62,.3,-1.25,-3.05,.3),caja(.06,.62,.3,1.25,-3.05,.3),bola(.34,0,-.25,.58,14).scale(1,1.4,1),tubo([V(-.42,.1,.7),V(-.3,-.75,.98),V(0,-.95,1.02),V(.3,-.75,.98),V(.42,.1,.7)],.05,6)]],[m.acento,[bola(.25,0,-.28,.86,16)]],[m.blanco,[cil(.3,.3,.02,0,-1.3,.68,20)]])}
    function rampa3(r){const pt=r.pt,N=r.N,hi=Math.min(N,Math.round((r.hilo??99)/r.ds)),fin=r.aire?Math.round(r.aire/r.ds):hi,w=r.ancho/2,al=.85;
      const en=(i,d,z)=>{const t=r.tg[i],h=Math.hypot(t[0],t[1])||1;return V(pt[i][0]-t[1]/h*d,pt[i][1]+t[0]/h*d,Math.max(pt[i][2],0)+z)};
      const cinta=(d0,z0,d1,z1,a,b)=>{const p=[];for(let i=a;i<b;i+=3){const j=Math.min(i+3,b),A=en(i,d0,z0),B=en(i,d1,z1),C=en(j,d1,z1),D=en(j,d0,z0);p.push(A,B,C,A,C,D)}const g=new X.BufferGeometry().setFromPoints(p);g.setAttribute('uv',new X.Float32BufferAttribute(new Float32Array(p.length*2),2));g.computeVertexNormals();return g};
      add(m.rampa,cinta(-w,.03,w,.03,0,fin),cinta(-w,.03,-w,al,0,fin),cinta(w,.03,w,al,0,fin));
      const borde=(d,z,a,b,q,mat,n=6)=>{const p=[];for(let i=a;i<b;i+=4)p.push(en(i,d,z));p.push(en(b,d,z));if(p.length>1)add(mat,tubo(p,q,n,false,p.length*2))};
      for(const s of[-1,1]){borde(s*w,al,0,fin,.055,m.filo);borde(s*w,.05,0,fin,.04,m.filo)}
      /* Chapa de entrada y flechas */
      add(m.acero,cinta(-w+.05,.045,w-.05,.045,0,Math.round(.9/r.ds)));
      for(let k=1.7;k<Math.min(fin*r.ds-1,6);k+=1.15){const i=Math.round(k/r.ds),j=Math.round((k+.5)/r.ds),A=en(j,0,.06),B=en(i,.55,.06),C=en(i,-.55,.06),D=en(Math.round((k+.18)/r.ds),0,.06);const g=new X.BufferGeometry().setFromPoints([A,B,D,A,D,C]);g.setAttribute('uv',new X.Float32BufferAttribute(new Float32Array(12),2));g.computeVertexNormals();add(E.fl??=M({color:'#fff',emissive:T.acento,emissiveIntensity:.8,side:2}),g)}
      if(!r.aire&&hi<N){for(const s of[-1,1]){borde(s*.36,.05,hi-4,N,.06,m.cromo,7);borde(s*.72,.62,hi-4,N,.06,m.cromo,7)}
        for(let i=hi;i<N;i+=Math.round(2.2/r.ds)){add(m.cromo,tubo([en(i,-.75,.64),en(i,-.62,.2),en(i,-.36,-.02),en(i,.36,-.02),en(i,.62,.2),en(i,.75,.64)],.05,6,false,16))}}
      if(r.aire){for(const s of[-1,1])add(m.cromo,entre(V(...pt[fin].slice(0,2),0).add(V(s*w*.9,-.2,0)),en(fin,s*w*.9,.02).add(V(0,-.2,0)),.08));}
      /* Soportes, solo donde no estorban */
      let u=-9;for(let i=0;i<N;i+=6){const q=pt[i];if(q[2]<1.6||i-u<Math.round(6/r.ds))continue;const s=[1,-1].find(s=>{const p=en(i,s*w,0);return p.y>36.9||p.x<.5||p.x>20&&p.x<20.5||(p.x>2.2&&p.x<3&&p.y>30)});if(s===undefined)continue;u=i;const p=en(i,s*(i>hi?.75:w),0);add(m.cromo,cil(.07,.07,p.z,p.x,p.y,0,10))}}

    for(const p of K.lista)piezas[p.t]?.(p);

    /* Pantalla de puntos y cristal trasero, inclinados hacia quien juega */
    const atras=new X.Group();atras.position.set(11,43.6,1.2);atras.rotation.x=-.62;sc.add(atras);
    const at=(g,mat,s)=>{const q=malla(g,mat,{en:atras});q.castShadow=false;return q};
    at(caja(24.6,1,6.2,0,.52,2.4),m.caja);at(une(marco([V(-9.2,-.02,.3),V(9.2,-.02,.3),V(9.2,-.02,4.9),V(-9.2,-.02,4.9),V(-9.2,-.02,.3)],.08)),m.cromo);
    E.dmd=new X.CanvasTexture(E.dmdLienzo=lienzo(128,32));E.dmd.minFilter=E.dmd.magFilter=X.NearestFilter;E.dmd.generateMipmaps=false;E.basura.push(E.dmd);
    const md=new X.ShaderMaterial({uniforms:{t:{value:E.dmd}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 u;uniform sampler2D t;void main(){vec2 p=u*vec2(128.,32.);float v=texture2D(t,(floor(p)+.5)/vec2(128.,32.)).r;vec2 q=fract(p)-.5;float w=max(fwidth(p.x),fwidth(p.y));float k=smoothstep(.46+w*.35,.46-w*.35,length(q));k=mix(k,.72,smoothstep(.35,.8,w));vec3 c=mix(vec3(.05,.016,.004),vec3(2.1,.72,.1),v);gl_FragColor=vec4(c*k,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});E.basura.push(md);
    at(new X.PlaneGeometry(17.6,4.4).rotateX(PI/2).translate(0,-.05,2.6),md);
    {const c=lienzo(64,64),g=c.getContext('2d');g.fillStyle='#1b1c20';g.fillRect(0,0,64,64);g.fillStyle='#000';for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.beginPath();g.arc(4+i*8+(j%2)*4,4+j*8,2.6,0,TAU);g.fill()}const t=tex(c);for(const s of[-1,1]){at(new X.CircleGeometry(1.15,32).rotateX(PI/2).translate(s*10.7,-.03,2.6),M({map:t,roughness:.5}));at(new X.TorusGeometry(1.18,.09,8,40).rotateX(PI/2).translate(s*10.7,-.03,2.6),m.cromo)}}
    const ct=tex(pintaCartel(J,l));at(caja(24.6,1.2,16.4,0,.6,13.8),m.caja);const mc=M({map:ct,color:new X.Color(1.15,1.15,1.15)},X.MeshBasicMaterial);at(new X.PlaneGeometry(23.2,14.5).rotateX(PI/2).translate(0,-.06,13.8),mc);at(une(marco([V(-11.7,-.03,6.45),V(11.7,-.03,6.45),V(11.7,-.03,21.15),V(-11.7,-.03,21.15),V(-11.7,-.03,6.45)],.12)),m.cromo);

    /* Luces del tablero encendidas: un solo dibujo repetido por forma */
    E.luces=['punto','flecha'].map(t=>{const l=L.filter(q=>q.t===t),c=lienzo(256,256),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);const d=g.createRadialGradient(128,128,20,128,128,128);d.addColorStop(0,'rgba(255,255,255,.42)');d.addColorStop(.42,'rgba(255,255,255,.1)');d.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=d;g.fillRect(0,0,256,256);
      const k=256/5;g.save();if(t==='flecha')flecha(g,128,128,k);else circ(g,128,128,k);g.clip();const q=g.createRadialGradient(128,128,0,128,128,k*1.2);q.addColorStop(0,'#fff');q.addColorStop(1,'#9a9a9a');g.fillStyle=q;g.fillRect(0,0,256,256);g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=2;for(let i=0;i<16;i++){const a=i*TAU/16;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*90,128+Math.sin(a)*90);g.stroke()}g.restore();
      const o=new X.InstancedMesh(new X.PlaneGeometry(5,5),M({map:tex(c),transparent:true,blending:X.AdditiveBlending,depthWrite:false,toneMapped:false},X.MeshBasicMaterial),l.length);o.renderOrder=2;o.frustumCulled=false;const mm=new X.Matrix4();l.forEach((q,i)=>{q.col=new X.Color(q.c);q.v=0;o.setMatrixAt(i,mm.makeScale(q.r,q.r,1).setPosition(q.x,q.y,.02));o.setColorAt(i,new X.Color(0,0,0))});sc.add(o);E.oculta.push(o);E.basura.push(o.geometry);return{o,l}});

    for(const[mat,g]of fijo){const q=malla(une(g),mat,{sombra:mat!==m.cristal&&mat!==m.rampa});if(mat.transparent)q.renderOrder=5}

    /* Luces de la sala */
    const key=new X.DirectionalLight('#fff1dc',1.5);key.position.set(3,12,40);key.target.position.set(11,21,0);key.castShadow=true;key.shadow.mapSize.setScalar(movil?1536:2048);Object.assign(key.shadow.camera,{left:-15,right:15,top:24,bottom:-26,near:10,far:70});key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.radius=3;sc.add(key,key.target);E.key=key;
    sc.add(new X.HemisphereLight('#dfe8ff','#2a1c14',.28));
    const fl=E.fl0=new X.PointLight('#fff',0,16,1.6);fl.position.set(10,30,4);sc.add(fl);E.flash=0;

    /* Bola de acero: refleja la mesa de verdad (una foto en cubo, corregida con la posición de la bola) */
    E.cubo=new X.WebGLCubeRenderTarget(movil?256:512,{type:X.HalfFloatType,generateMipmaps:true,minFilter:X.LinearMipmapLinearFilter});E.basura.push(E.cubo);
    const mb=E.mb=new X.ShaderMaterial({uniforms:{c:{value:E.cubo.texture},o:{value:V(10.3,19,2.4)}},
      vertexShader:'varying vec3 n,w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(position);gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:'varying vec3 n,w;uniform samplerCube c;uniform vec3 o;void main(){vec3 N=normalize(n),v=normalize(w-cameraPosition),r=reflect(v,N);vec3 a=(vec3(23.,45.,16.)-w)/r,b=(vec3(-1.,-3.,0.)-w)/r,m=max(a,b);float t=min(min(m.x,m.y),m.z);vec3 d=w+r*t-o;vec3 k=textureCube(c,d).rgb;float f=pow(1.-max(dot(-v,N),0.),4.);k=k*mix(vec3(.86,.88,.91),vec3(1.),f);float s=pow(max(dot(r,normalize(vec3(-.22,-.2,1.))),0.),260.);float s2=pow(max(dot(r,normalize(vec3(.35,-.1,.9))),0.),420.);k+=vec3(5.)*s+vec3(2.4,2.5,2.8)*s2;k*=.55+.45*smoothstep(-1.,.1,N.z);gl_FragColor=vec4(k,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});E.basura.push(mb);
    E.gb=new X.SphereGeometry(R,40,28);E.basura.push(E.gb);E.bolas=[];
    {const c=lienzo(64,64),g=c.getContext('2d');halo(g,32,32,32,'rgba(0,0,0,.95)');E.ms=M({map:tex(c),transparent:true,depthWrite:false},X.MeshBasicMaterial);E.gs=new X.PlaneGeometry(1.9,1.9);E.basura.push(E.gs)}

    for(const a of E.anim)a(0,.016);sombra();
    sc.updateMatrixWorld(true);const cc=new X.CubeCamera(.3,120,E.cubo);cc.position.set(10.3,19,2.4);sc.add(cc);const fo=sc.background;sc.background=env.texture;ren.toneMapping=X.NoToneMapping;enciende(0,true);cc.update(ren,sc);sc.background=fo;ren.toneMapping=X.ACESFilmicToneMapping;sc.remove(cc);
    tam()}

  function fondoSala(T){const c=lienzo(512,512),g=c.getContext('2d'),az=dado(21);const d=g.createLinearGradient(0,0,0,512);d.addColorStop(0,'#0a0b12');d.addColorStop(1,'#050507');g.fillStyle=d;g.fillRect(0,0,512,512);for(let i=0;i<26;i++){halo(g,az()*512,az()*430,18+az()*60,T.sala[i%2],.25+az()*.3)}g.fillStyle='rgba(4,4,8,.2)';g.fillRect(0,0,512,512);return c}
  const sombra=()=>{ren.shadowMap.needsUpdate=true};

  /* Encuadre: la mesa entera, de los raíles delanteros a la pantalla de puntos */
  let W=1,H=1,margen=[0,0,0,0];
  function tam(w=cv.clientWidth,h=cv.clientHeight,mg){if(mg)margen=mg;W=Math.max(w,1);H=Math.max(h,1);if(!E)return;
    const dpr=Math.min(devicePixelRatio||1,calidad>1?2:calidad?1.75:1.15);ren.setPixelRatio(opc.dpr||dpr);ren.setSize(W,H,false);const q=ren.getDrawingBufferSize(new X.Vector2());refl.setSize(Math.ceil(q.x/2),Math.ceil(q.y/2));
    const[mt,mr,mb,ml]=margen,w2=W-ml-mr,h2=H-mt-mb,asp=w2/h2,el=lim(66-(asp-.46)*32,52,66)*PI/180,at=.62;
    const top=5.55,P=[[-.9,-3.9,3.2],[22.9,-3.9,3.2],[-.9,-3.9,0],[-1.3,43.6+Math.sin(at)*top,1.2+Math.cos(at)*top],[23.3,43.6+Math.sin(at)*top,1.2+Math.cos(at)*top]].map(p=>V(...p));
    cam.aspect=W/H;const dir=V(0,-Math.cos(el),Math.sin(el)),c=V(11,19,0);cam.fov=27;let D=90;cam.clearViewOffset();
    const mide=()=>{cam.position.copy(c).addScaledVector(dir,D);cam.lookAt(c);cam.updateProjectionMatrix();cam.updateMatrixWorld();let a=9,b=-9,x=0;for(const p of P){const q=p.clone().project(cam);a=Math.min(a,q.y);b=Math.max(b,q.y);x=Math.max(x,Math.abs(q.x))}return[a,b,x]};
    for(let i=0;i<14;i++){const[a,b,x]=mide(),k=Math.max(x/(w2/W),(b-a)/2/(h2/H));D*=k;c.y+=(a+b)/2*D*Math.tan(cam.fov*PI/360)/Math.sin(el)*.9}
    mide();cam.setViewOffset(W,H,(mr-ml)/2,(mb-mt)/2,W,H);cam.updateProjectionMatrix();E.quieto=cam.position.clone();sombra()}

  const vc=new X.PerspectiveCamera();
  function espejo(){vc.copy(cam);vc.up.set(0,0,-1);
    const p=cam.position,f=V(0,0,-1).applyQuaternion(cam.quaternion);vc.position.set(p.x,p.y,-p.z);const m=new X.Matrix4().lookAt(vc.position,vc.position.clone().add(V(f.x,f.y,-f.z)),V(0,0,-1).multiplyScalar(1));vc.quaternion.setFromRotationMatrix(m);vc.updateMatrixWorld(true);vc.projectionMatrix.copy(cam.projectionMatrix);vc.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    E.uM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    const o=E.oculta.map(q=>q.visible);E.oculta.forEach(q=>q.visible=false);for(const b of E.bolas)b.s.visible=false;const bg=E.sc.background;E.sc.background=E.negro??=new X.Color(0,0,0);ren.toneMapping=X.NoToneMapping;ren.setRenderTarget(refl);ren.clear();ren.render(E.sc,vc);ren.setRenderTarget(null);ren.toneMapping=X.ACESFilmicToneMapping;E.sc.background=bg;E.oculta.forEach((q,i)=>q.visible=o[i]);for(const b of E.bolas)b.s.visible=b.m.visible}

  /* Qué luces están encendidas ahora */
  function enciende(t,todo){const J=E.J,c=new X.Color(),pu=Math.sin(t*9)>0,fi=t-J.destello<1.1&&J.destello>0,apaga=J.falta||J.fase==='fin';let n=0;
    for(const{o,l}of E.luces){l.forEach((q,i)=>{n++;let v=0;
        if(q.q)v=J.hechas.has(q.q.id)?1:pu||J.m[q.q.id]===0&&Math.sin(t*4+q.x)>0?.75:.06;
        else if(q.bono)v=J.x>=q.bono?1:0;else if(q.salva)v=J.M.t<J.salva?(pu?1:.05):0;
        else if(q.p)v=q.p.luz?1:Math.max(.12,1-(t-(q.p.t??-9))*3);else if(q.diana)v=t-(q.diana.eco??-9)<.5?1:.35;
        if(J.fase==='saque'||J.multi)v=Math.max(v*.7,Math.sin(t*7-q.y*.42)>.55?1:0);
        if(fi)v=Math.sin(t*30+n*1.7)>0?1:.1;if(apaga)v=0;if(todo)v=.6;
        q.v+=(v-q.v)*(todo?1:.35);o.setColorAt(i,c.copy(q.col).multiplyScalar(q.v*1.15))});o.instanceColor.needsUpdate=true}}

  let cu=0;
  function pinta(dt){if(!E)return;const J=E.J,t=J.M.t;cu++;for(const a of E.anim)a(t,dt);
    J.M.bolas.forEach((b,i)=>{let q=E.bolas[i];if(!q){q=E.bolas[i]={m:new X.Mesh(E.gb,E.mb),s:new X.Mesh(E.gs,E.ms)};q.m.castShadow=true;q.s.renderOrder=1;E.sc.add(q.m,q.s)}
      const h=b.modo==='hoyo'?Math.min((t-b.th)*7,1.7):0;q.m.visible=!(b.modo==='hoyo'&&(b.h.zona?t-b.th>.35:h>1.6));q.s.visible=q.m.visible&&!h;let x=b.x,y=b.y;if(b.modo==='hoyo'&&!b.h.zona){x=b.h.x;y=b.h.y}else if(b.modo==='hoyo')y=Math.min(b.y+(t-b.th)*5,36);
      q.m.position.set(x,y,b.z-(b.modo==='hoyo'&&b.h.zona?0:h));const k=1+Math.max(0,b.z-R)*.35;q.s.position.set(x+.1+(b.z-R)*.15,y-.06+(b.z-R)*.15,.03);q.s.scale.setScalar(k);q.s.material=E.ms});
    for(let i=J.M.bolas.length;i<E.bolas.length;i++)E.bolas[i].m.visible=E.bolas[i].s.visible=false;
    enciende(t);
    const fi=J.destello>0?Math.max(0,1-(t-J.destello)*1.1):0;E.flash*=Math.exp(-dt*9);E.fl0.intensity=E.flash*140;
    const ap=J.falta?.25:1;E.mt.lightMapIntensity+=(3.1*ap*(1+fi*.5*Math.sin(t*26))-E.mt.lightMapIntensity)*.3;
    /* Sacudida de la máquina al empujarla */
    const g=t-(J.golpeMesa??-9),s=g<.4?Math.sin(g*38)*Math.exp(-g*9)*.55:0;cam.position.copy(E.quieto);cam.position.x-=(J.gx||0)*s;cam.position.y-=(J.gy||0)*s;cam.updateMatrixWorld();
    if(calidad>0||cu%2===0)sombra();
    if(calidad>0?cu%(calidad>1?1:3)===0:cu===1)espejo();
    ren.render(E.sc,cam)}
  const destella=(x,y,c)=>{if(!E)return;E.fl0.position.set(x,y,3.4);E.fl0.color.set(c);E.flash=1};
  function limpia(){for(const b of E.basura)b.dispose?.();ren.renderLists.dispose();E=null}
  return{monta,pinta,tam,destella,get E(){return E},ren,cam,baja(){if(calidad>0){calidad--;tam()}},get calidad(){return calidad},set carga(v){if(E)E.carga=v},dmd(){E.dmd.needsUpdate=true;return E.dmdLienzo}}}
