/* ---------- Personajes y objetos ----------
   Los cuerpos se montan con cabeza, torso y piernas; tinta() cambia los colores de una pieza. */
const D={};
const tinta=(filas,c)=>filas.map(f=>[...f].map(q=>c[q]||q).join(''));
const TOR={q:['....rrwrwrr.....','...rrrwrwrrr....','...srrwrwrrs....','...ssrwrwrss....'],c:['....rrwrwrr.....','..srrrwrwrrrss..','..ssrrwrwrr.ss..','.....rwrwr......'],s:['.ss.rrwrwrr.ss..','..rrrrwrwrrrr...','....rrwrwrr.....','.....rwrwr......']};
const PIE={q:['.....bbbbb......','.....bbbbbb.....','.....bb.bb......','.....bb.bb......','.....bb.bb......','.....kkk.kkk....'],a:['.....bbbbbb.....','....bbbbbbbb....','...bb....bbb....','..bbb.....bb....','.kbb......bbk...','.kk........kk...'],b:['.....bbbbb......','......bbbb......','......bbb.......','.....bbbb.......','....kbb.bb......','....k...kkk.....'],s:['.....bbbbbbb....','....bbbbbbbbb...','...bbb...bbb....','..bb......kk....','.kbb............','.k..............']};
/* De espaldas en la escalera, y en el suelo tras perder una vida */
const ESP=['......sss.rr....','....rrwrwrrr....','...rrrwrwrr.....','..rr.rwrwr......','..ss.rwrwr......','.....bbbbb......','.....bbbbb......','.....bb.bb......','.....bb.bb......','....kbb.bb......','....kk..kk......'];
const cuerpo=(cab,esp,tumba,ro)=>{const f=(t,p)=>dib([...cab,...tinta(TOR[t],ro),...tinta(PIE[p],ro)]);return{q:f('q','q'),a:f('c','a'),b:f('q','b'),s:f('s','s'),e:dib([...esp,...tinta(ESP,ro)]),m:dib([...tumba.slice(0,9),...tumba.slice(9).map(l=>l.slice(0,6)+tinta([l.slice(6)],ro)[0])])}};
const ESTRE=['................','................','................','................','................','................','................','.y....y....y....','................'];
/* Cantante con coleta */
D.t=cuerpo(['.....ooooo......','....ooooooo.....','.oo.oossss......','ooooossksk......','.oo.osssssss....','.....sssss......'],['.....ooooo......','....ooooooo.ss..','....ooooooo.ss..','....oOoooOo.rr..'.replace('rr','cc'),'.....ooooo.cc...'],
  [...ESTRE,'.ooo............','oooos.rrrr......','okskssrwwwbbbbbk','osssssrrrrbbbbbk','osksssrwwwbbbbbk','.ssss.rrrrbbbbkk','................'],{r:'c',w:'w',b:'B'});
D.caraT=dib(['..ooooo..','.ooooooo.','.oossss..','oossksk..','.osssssss','..sssss..']);
/* Utilero con gorra */
D.uti=cuerpo(['.....rrrrr......','....rrrrrrrr....','....hhssss......','....hsssksk.....','....hsssssss....','.....sssss......'],['.....rrrrr......','....rrrrrrr.ss..','....hhhhhhh.ss..','....hhhhhhh.gg..','.....sssss.gg...'],
  [...ESTRE,'.rrr............','rrhhs.rrrr......','rkskssrwwwbbbbbk','rsssssrrrrbbbbbk','rsksssrwwwbbbbbk','.ssss.rrrrbbbbkk','................'],{r:'g',w:'y',b:'M'});
D.caraU=dib(['..rrrrr..','.rrrrrrrr','.hhssss..','.hsssksk.','.hsssssss','..sssss..']);
/* Músicos de etiqueta */
{const m=cuerpo(['.....hhhhh......','....hhhhhhh.....','....hhssss......','....hsssksk.....','....hsssssss....','.....sssss......'],['','','','',''],[...ESTRE,'','','','','','',''],{r:'M',w:'w',b:'M'});D.mus={q:m.q,s:m.s}}
/* Guitarrista: 16 × 24, cresta roja y gafas de sol */
const RC=['.....rrrr.......','....rrrrrr......','...rrrhhhh......','...rrhssss......','...r.hkkskk.....','.....ssssss.....','.....sswww......','......sss.......'];
const RT={q:['....bbssbb......','...sbbcbbs......','...sbbccbs......','...sbbcbbs......','...sbbcbbss.....','....bbbbbb......','....kkkkkk......'],s:['....bbssbb.ss...','...sbbcbbss.....','..ssbbccbb......','..s.bbcbb.......','....bbcbbb......','....bbbbbb......','....kkkkkk......']};
const RP={q:['....MMMMMM......','....MMMMMM......','....MM.MMM......','....MM..MM......','....MM..MM......','....MM..MM......','....MM..MM......','....rrr.rrr.....','....www.www.....'],a:['....MMMMMMM.....','...MMMMMMMM.....','..MMM...MMM.....','..MM.....MMM....','.MM........MM...','MM..........MM..','rMM.........Mr..','rw..........rrw.','w............ww.'],b:['....MMMMMM......','....MMMMMM......','.....MMMMM......','.....MMMM.......','.....MMMM.......','....MM.MM.......','...rMM.MM.......','...rw..rrr......','...w...www......'],s:['....MMMMMMM.....','...MMMMMMMMM....','..MMM....MMM....','..MM.....MM.....','.MM.....MM......','rMM.....rrr.....','rrw.....www.....','w...............','................']};
D.r={};D.R={};for(const[k,t]of[['q','q'],['a','q'],['b','q'],['s','s']]){D.r[k]=dib([...RC,...RT[t],...RP[k]]);D.R[k]=dib([...RC,...tinta(RT[t],{b:'y',c:'r'}),...RP[k]])}
D.r.m=dib([...RC.slice(0,5),'.....ssssss.....','.....sskks......','......sss.......','.ss.bbssbb.ss...','..ssbbcbbbss....',...RT.s.slice(2),...RP.s]);D.caraR=dib(RC.slice(0,7).map(f=>f.slice(2,12)));
const GUIT=['............ww..','..rr.......tww..','.rrrr.r...tt....','rrwrrrr.tt......','rrwwrrtt........','rrrwrrr.........','.rrrrrr.........','..rr.rr.........'];
D.guit=dib(GUIT);D.guitO=dib(GUIT,{r:'y',w:'r'});
/* Disco que rueda: cuatro giros */
D.disco=[dib(['...mmmmm...','..mkkkkkm..','.mkkkkwwkm.','mkkkkkkwkkm','mkkkyyykkkm','mkkkyryrkkm'.replace('yryr','yryk'),'mkkkyyykkkm','mkkwkkkkkkm','.mkwwkkkkm.','..mkkkkkm..','...mmmmm...'])];
{const c=D.disco[0];for(let i=1;i<4;i++){const n=lienzo(11,11),g=n.getContext('2d');g.translate(5.5,5.5);g.rotate(i*Math.PI/2);g.drawImage(c,-5.5,-5.5);D.disco.push(espejo(n))}}
D.micro=dib(['.....yyyy.....','....ywwyyY....','...ywyyyyyY...','...yyYyYyYY...','...yYyYyYyY...','....yyYyYY....','....rrrrrr....','.....yyYY.....','.....yyYY.....','......yY......','......yY......','......yY......','....YYYYYY....','...YYYYYYYY...']);
D.saco=dib(['...tt....','..t..t...','..t..t...','...tt....','..kttk...','.kwwwwk..','kwwwwwmk.','kwwrrwmk.','kwwrrwmk.','kwwwwwmk.','.kmmmmk..','..kkkk...']);
D.claque=dib(['.yyy........','yyyyy.......','ywykyy......','yywyyyyy....','yyyywyyyyy..','yyyyyyyyyyy.','YYYYYYYYYYY.','ww....wwwww.']);
D.entrada=dib(['yyyyyyyyyyyy','ykkykkkkkkyy','.yyyyyyyyyw.','.ykkkkyykkw.','yyyyyyyyyyyy','YYYYYYYYYYYY']);
const TOM=['....g.g....','..ggggGg...','..rrggrrr..','.rwrrrrrrr.','.rkkrrrkkr.','rrkwrrrwkrr','rrrrrrrrrrr','rrrkkkkkrrr','.rrkrrrkrr.','..RRRRRRR..'],PASO=['...k...k...|..kk...kk..','....k.k....|....kkkk...'];
D.tomR=PASO.map(p=>dib([...TOM,...p.split('|')],{k:'w'}));D.tomV=PASO.map(p=>dib([...TOM,...p.split('|')],{r:'l',R:'L',g:'t',G:'T',k:'w'}));
/* Metrónomo con patas; el péndulo se dibuja aparte */
const MET=['......kkkk......','.....ktttTk.....','.....kwwwwk.....','....ktwwwwTk....','....ktwwwwTk....','...ktwkwwkwTk...','...ktwkwwkwTk...','..kttwwwwwwtTk..','..kyyyyyyyyyYk..','..kkkkkkkkkkkk..'];
D.metro=['...kk...kk......|..kkk..kkk......','....kkk.kk......|.....kkkkk......'].map(p=>dib([...MET,...p.split('|')]));
D.metroX=dib(['..kkkkkkkkkkkk..','.kttwwwwwwwwtTk.','.kyyyyyyyyyyyYk.','..kkkkkkkkkkkk..']);
/* Acordeón saltarín: estirado, encogido y aplastado */
const ACO=['..kkkkkkkkkkkk..','.krrrrrrrrrrrrk.','.krwwkrrrwwkrrk.','.krwkkrrrwkkrrk.','.kRRRRRRRRRRRRk.'],FUE=['..kwRwRwRwRwRk..','...kRwRwRwRwk...'],TEC=['.kwwkwwkwwkwwwk.','.kwwwwwwwwwwwwk.','..kkkkkkkkkkkk..'];
D.acor=dib([...ACO,...FUE,...FUE,...FUE,...TEC]);D.acorB=dib([...ACO,...FUE,...TEC]);D.acorX=dib(['..kkkkkkkkkkkk..','.krrrrrrrrrrrrk.',...TEC]);
/* Saxofón que asoma del altavoz */
D.sax=dib(['...kkkkk......','..kyyyyyk.....','.kywkywkyk....','kkykkykkyk....','kkkkkyyyyk....','....kkyyyk....','.....kyyYk....','.....kywYk.kkk','.....kyyYkkyyk','.....kywYkyyyk','.....kyyYkyYk.','.....kywYkyYk.','.....kyyYyyYk.','.....kyyyyyYk.','.....kkyyYYk..','......kyyYk...','......kyyYk...','......kyyYk...','......kyyYk...','......kyyYk...']);
D.pua=dib(['.kkkkkkkk.','kyyyyyyyyk','kywwyyyyYk','kywyrryyYk','kyyyrryyYk','.kyyyyyYk.','.kyyyyyYk.','..kyyyYk..','..kyyyYk..','...kyYk...','....kk....']);
D.nota=dib(['..kkkkkkkk','..kyyyyyyk','..kyyyyyyk','..kykkkkyk','..kyk..kyk','.kkyk.kkyk','kyyykkyyyk','kyyykkyyyk','.kkk..kkk.']);
D.notita=dib(['..ww.','..w.w','..w..','www..','www..']);D.corazon=dib(['.rr.rr.','rwrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...']);
/* El tenor gigante: brazos abajo (q), disco en alto (a), quejándose (r) */
D.tenor={};for(const po of['q','a','r']){const c=lienzo(48,56),g=c.getContext('2d'),r=(q,x,y,w,h)=>rec(g,q,x+2,y+12,w,h);
  r('k',8,39,12,5);r('k',24,39,12,5);r('M',11,32,8,8);r('M',25,32,8,8);
  /* frac abierto sobre camisa blanca y barriga */
  r('m',7,13,30,22);r('M',8,13,28,21);r('w',15,13,14,20);r('#d9d0c0',15,30,14,3);r('M',12,33,4,6);r('M',28,33,4,6);r('k',21,18,2,2);r('k',21,23,2,2);r('k',21,28,2,2);r('r',9,27,5,2);
  const br=(x,y,h)=>{r('m',x-1,y,9,h);r('M',x,y,7,h)};
  if(po==='a'){br(1,0,17);br(36,0,17);r('w',1,-2,7,2);r('w',36,-2,7,2);r('s',2,-8,7,7);r('s',35,-8,7,7)}
  else if(po==='q'){br(1,14,14);br(36,14,14);r('w',1,28,7,2);r('w',36,28,7,2);r('s',1,30,7,6);r('s',36,30,7,6)}
  else{br(1,12,9);br(36,2,16);r('s',0,8,7,6);r('s',36,-5,7,7)}
  /* cabeza: calva con patillas, bigote y perilla, pajarita */
  r('s',13,-2,18,15);r('#ffd9b0',16,-1,8,3);r('S',28,1,3,10);r('h',12,3,3,8);r('h',29,3,3,8);r('w',16,3,5,4);r('w',23,3,5,4);r('k',18,4,2,3);r('k',24,4,2,3);r('h',15,1,6,2);r('h',23,1,6,2);
  r('S',20,6,4,3);r('h',14,9,7,2);r('h',23,9,7,2);if(po==='a'){r('k',18,10,8,5);r('r',20,13,4,2);r('h',19,15,6,2)}else{r('k',19,11,6,1);r('h',19,12,6,3)}
  r('r',16,po==='a'?17:15,5,4);r('r',23,po==='a'?17:15,5,4);r('R',21,po==='a'?18:16,2,2);D.tenor[po]=espejo(c)}
/* ---------- Orquesta ---------- */
D.funda=dib(['..kkkk...','.kttttk..','kttttttkk','kttttttyk','kttttttkk','.kkkkkk..']);
/* tambor, contrabajo, trompeta, violín y flauta, en el orden de los atriles */
D.ins=[['tt.....tt','..tt.tt..','.kkkkkkk.','.kwwwwwk.','.krrrrrk.','.krykyrk.'.replace('kyr','ryr'),'.krrrrrk.','.kkkkkkk.'],['....k....','....k....','....k....','...ttt...','..ttttt..','...tkt...','..ttttt..','.tttkttt.','..ttttt..'],['........Y','.k.k.k.YY','YYYYYYYYY','.Y...Y.YY','.YYYYY..Y'],['.......kk','......kk.','...tttk..','..ttkt...','.ttktt...','.tttttt..','..tttt...'],['.......MM','.....MmM.','...MmM...','.MmM.....','MmM......']].map(f=>dib(f));
/* Tráfico de la avenida */
D.baul=[0,1].map(i=>dib(['...hhh................','...hsk................','...sss...kkkkkkkkkkkk.','..yyyy...kMMMMMMMMMMk.','..yyyyssskMrrMMMMrrMk.','..yyy....kMMMMwwMMMMk.','..yyy....kMMMwwwwMMMk.','..bbb....kMrrMwwMrrMk.','..b.b....kMMMMMMMMMMk.',i?'.bb.b....kkkkkkkkkkkk.':'..b.bb...kkkkkkkkkkkk.',i?'.k...k....kk......kk..':'..k..k....kk......kk..']));
D.moto=dib(['..............kkkk........','.............krrrrk.......','.............krcccck......','.........kkkkkrrrrk.......','........kwwwwwwkkk........','........kwwwwwwwssk.......','..kkkkkkkkbbbbkk.kkk......','..kccccccckkkkkcccckwk....','..kkkccccccwwccccccckk....','..kkkkkcccmmmmccckkkkk....','.kmmmmkkkmmmmmmkkmmmmk....','.kmkkmk.kkkkkkk.kmkkmk....','.kmmmmk.........kmmmmk....','..kkkk...........kkkk.....'].map(f=>f.slice(0,24)));
D.taxi=[['y','Y'],['w','m']].map(([a,b])=>{const l=lienzo(36,15),g=l.getContext('2d'),r=(...z)=>rec(g,...z);r('k',14,0,9,3);r('l',15,1,7,2);r('k',7,2,22,6);r('c',9,3,8,4);r('c',19,3,8,4);r('k',0,6,36,7);r(a,1,7,34,5);r(b,1,11,34,1);for(let x=4;x<30;x+=4)r('k',x,8+(x/4%2),2,1);r('w',33,8,2,2);r('r',1,8,1,2);for(const x of[5,24]){r('k',x,9,7,6);r('m',x+2,11,3,2)}return espejo(l)});
D.bus=[['r','R','y'],['b','B','p']].map(([a,b,d])=>{const l=lienzo(56,16),g=l.getContext('2d'),r=(...z)=>rec(g,...z);r('k',0,0,56,14);r(a,1,1,54,12);r(b,1,11,54,2);for(let x=3;x<48;x+=8)r('c',x,3,6,4);r('w',50,3,5,5);r(d,3,8,44,2);r('w',54,10,1,2);for(const x of[7,40]){r('k',x,10,9,6);r('m',x+3,12,3,2)}return espejo(l)});
/* Instrumentos que flotan en el canal */
{let l=lienzo(86,14),g=l.getContext('2d'),r=(...z)=>rec(g,...z);r('k',0,1,86,12);r('T',1,2,84,10);r('t',1,2,84,2);r('w',4,5,78,6);for(let x=4,i=1;x<80;x+=5,i++){r('m',x+4,5,1,6);if(i%7&&i%7!==3)r('k',x+3,5,3,4)}D.piano=espejo(l);
l=lienzo(58,14);g=l.getContext('2d');r('k',34,5,24,4);r('T',34,6,20,2);r('t',53,3,4,8);r('k',0,2,14,10);r('k',2,0,12,14);r('k',12,3,10,8);r('k',20,1,15,12);r('t',1,3,13,8);r('t',3,1,10,12);r('t',12,4,10,6);r('t',21,2,13,10);r('o',3,2,8,1);r('o',22,3,10,1);r('T',9,6,2,2);r('k',14,4,4,1);r('k',14,9,4,1);for(const y of[6,8])r('w',10,y-(y>7?1:0),40,1);D.bajo=espejo(l);
l=lienzo(38,12);g=l.getContext('2d');r('k',22,4,16,4);r('T',22,5,13,2);r('O',34,3,3,6);r('k',0,1,10,10);r('k',8,3,7,6);r('k',13,0,10,12);r('o',1,2,8,8);r('o',8,4,7,4);r('o',14,1,8,10);r('w',6,5,26,1);r('w',6,7,26,1);r('k',10,3,2,1);r('k',10,8,2,1);D.viol=espejo(l)}
/* ---------- Laberinto ---------- */
const AUR=['....rrrrrr....','..rryyyyyyrr..','..ryyyyyyyyr..','.rryyyywkywk..','rrrryyywkywk..','rrrryyyyyyyyy.','rrrryyyyyyyyy.','.rryyyyykkky..','..yyyyyyyyyy..','...yyyyyyyy...'];
D.auri=['...kk....kk...|..www....www..','....kkkkk.....|.....wwww.....'].map(p=>dib([...AUR,...p.split('|')],{k:'k'}));D.caraA=dib(AUR.slice(0,9).map(f=>f.slice(1,13)).filter((f,i)=>i!==5));
/* Los cuatro silencios: cubos con gorro de dormir y su signo en la tripa (redonda, blanca, corchea y negra) */
const SIL=['.....www......','..aaaaaaaa....','kkkkkkkkkkkkkk','kaaaaaaaaaaaak','kawwkaaaawwkak','kaaaaaaaaaaaak'],SIG=[['kakkkkkkkkkkak','kaaakkkkkkaaak','kaaakkkkkkaaak'],['kaaakkkkkkaaak','kaaakkkkkkaaak','kakkkkkkkkkkak'],['kaaakkaaakaaak','kaaakkkkkkaaak','kaaaaaaakkaaak'],['kaaaakkaaaaaak','kaaaaaakkaaaak','kaaaakkaaaaaak'],['kaaaaaaaaaaaak','kaakkaakkaakak','kaaaakkaakkaak']];
D.sil=[[0,{a:'r'}],[1,{a:'p'}],[2,{a:'c'}],[3,{a:'l'}],[4,{a:'b',k:'c'}],[4,{a:'w',k:'r',w:'k'}]].map(([s,c])=>['..kkk....kkk..','...kkk..kkk...'].map(p=>dib([...SIL,...SIG[s],'kaaaaaaaaaaaak','kkkkkkkkkkkkkk',p.replace(/k/g,'m')],c)));
D.diapa=dib(['.yy...yy.','.wy...wy.','.wy...wy.','.yy...yy.','.yy...yy.','.yyy.yyy.','..yyyyy..','....y....','....y....','....Y....','...YYY...']);
