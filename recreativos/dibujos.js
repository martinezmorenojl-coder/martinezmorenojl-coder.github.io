/* ---------- Personajes y objetos ---------- */
const CAB=['.....hhhhh......','....hhhhhhh.....','....hhssss......','....hsssksk.....','....hsssssss....','.....sssss......'];
const TOR={q:['....rrwrwrr.....','...rrrwrwrrr....','...srrwrwrrs....','...ssrwrwrss....'],c:['....rrwrwrr.....','..srrrwrwrrrss..','..ssrrwrwrr.ss..','.....rwrwr......'],s:['.ss.rrwrwrr.ss..','..rrrrwrwrrrr...','....rrwrwrr.....','.....rwrwr......']};
const PIE={q:['.....bbbbb......','.....bbbbbb.....','.....ss.ss......','.....ww.ww......','.....ww.ww......','.....kkk.kkk....'],a:['.....bbbbbb.....','....bbbbbbbb....','...ss....sss....','..www.....ww....','.kww......wwk...','.kk........kk...'],b:['.....bbbbb......','......bbbb......','......sss.......','.....wwss.......','....kww.ww......','....k...kkk.....'],s:['.....bbbbbbb....','....bbbbbbbss...','...sss...sww....','..ww......kk....','.kww............','.k..............']};
const D={};
const futb=(t,p)=>dib([...CAB,...TOR[t],...PIE[p]]);
D.f={q:futb('q','q'),a:futb('c','a'),b:futb('q','b'),s:futb('s','s'),
  e:dib(['.....hhhhh......','....hhhhhhh.ss..','....hhhhhhh.ss..','....hhhhhhh.rr..','.....hhhhh.rr...','......sss.rr....','....rrwrwrrr....','...rrrwrwrr.....','..rr.rwrwr......','..ss.rwrwr......','.....bbbbb......','.....bbbbb......','.....ss.ss......','.....ww.ww......','....kww.ww......','....kk..kk......']),
  m:dib(['................','................','................','................','................','................','................','.y....y....y....','................','.hhh............','hhhhs.rrrr......','hkskssrwwwbbbswk','hsssssrrrrbbbswk','hsksssrwwwbbsswk','.ssss.rrrrbbwwkk','................'])};
/* Baloncesto: 16 × 24, piel más oscura, cinta y camiseta naranja */
const BC=['....hhhhhhh.....','...hhhhhhhhh....','...wwwwwwwww....','...hSSSSSS......','...hSSSkSk......','...SSSSSSSS.....','....SSSwww......','.....SSSS.......'];
const BT={q:['....ooSSoo......','...SooowooS.....','...SoowwooS.....','...SooowooS.....','...SooowooSS....','....oooooo......','....wwwwww......'],s:['....ooSSoo.SS...','...SooowooSS....','..SSoowwoo......','..S.ooowoo......','....ooowoo......','....oooooo......','....wwwwww......']};
const BP={q:['....oooooo......','....oooooo......','....oo.ooo......','....SS..SS......','....SS..SS......','....ww..ww......','....ww..ww......','....kkk.kkk.....','....rrr.rrr.....'],a:['....ooooooo.....','...oooooooo.....','..ooo...ooo.....','..SS.....SSS....','.SS........SS...','ww..........ww..','kww.........wk..','kr..........kkr.','r............rr.'],b:['....oooooo......','....oooooo......','.....ooooo......','.....SSSS.......','.....SSSS.......','....ww.SS.......','...kww.ww.......','...kr..kkk......','...r...rrr......'],s:['....ooooooo.....','...ooooooooo....','..ooo....oSS....','..SS.....SS.....','.SS.....ww......','kww.....kkk.....','krw.....rrr.....','r...............','................']};
const bal=(t,p,c)=>dib([...BC,...BT[t],...BP[p]],c);
D.b={};D.B={};for(const[k,t,p]of[['q','q','q'],['a','q','a'],['b','q','b'],['s','s','s']]){D.b[k]=bal(t,p);D.B[k]=bal(t,p,{o:'y',w:'r'})}
D.b.m=dib([...BC.slice(0,4),'...hSkSkS......','...SSSSSSSS.....','....SSkkS.......','.....SSSS.......','.SS.ooSSoo.SS...','..SSooowooSS....','....oowwoo......','....ooowoo......','....ooowoo......','....oooooo......','....wwwwww......',...BP.s]);
D.balonF=[dib(['...kkkkk...','..kwwwwwk..','.kwwkkwwwk.','kwwkkkkwwwk','kwwwkkwwwkk','kwwwwwwwwkk','kkwwwwwkwwk','kkkwwwkkkwk','.kkwwwwkwk.','..kwwwwwk..','...kkkkk...'])];
{const c=D.balonF[0];for(let i=1;i<4;i++){const n=lienzo(11,11),g=n.getContext('2d');g.translate(5.5,5.5);g.rotate(i*Math.PI/2);g.drawImage(c,-5.5,-5.5);D.balonF.push(espejo(n))}}
D.balonB=dib(['...kkkk...','..kookok..','.kooookok.','koookooook','kkkkkkkkkk','kooookoook','kOoookoook','.kOookook.','..kOkOok..','...kkkk...']);
D.copa=dib(['..yyyyyyyyyy..','yyywyyyyyYYyyy','y.ywyyyyyYYy.y','y.ywyyyyyYYy.y','yyywyyyyyYYyyy','..ywyyyyyYYy..','...yyyyyyYY...','....yyyyYY....','......yY......','......yY......','.....yyYY.....','....TTTTTT....','...tttttttT...','...tttttttT...']);
D.bandera=dib(['wrrrrr...','wrrrrrrr.','wrrrrrrrr','wrrrrrr..','wrrr.....','w........','w........','w........','w........','w........','w........','wm.......']);
D.botas=dib(['..yyy.......','..ywy.......','..yyyY......','..yyyyyyy...','..yywywyyyy.','..yyyyyyyyyY','..YYYYYYYYYY','..k..k..k.k.']);
D.cromo=dib(['wwwwwwww','wccccccw','wcchhccw','wccssccw','wcrrrrcw','wcrrrrcw','wyyyyyyw','wwwwwwww']);
const TARJ=['.yyyyyyyyy.','.ywyyyyyyy.','.ykkyyykky.','.ykwkykwky.','.yywyyywyy.','.yyyyyyyyy.','.yykkkkkyy.','.yykyyykyy.','.yyyyyyyyY.','.YYYYYYYYY.'];
D.tarjA=['..k.....k..|.kk.....kk.','...k...k...|...kk.kk...'].map(p=>dib([...TARJ,...p.split('|')]));
D.tarjR=['..k.....k..|.kk.....kk.','...k...k...|...kk.kk...'].map(p=>dib([...TARJ,...p.split('|')],{y:'r',Y:'R',k:'w'}));
const PITO=['...kk...........','..kccck.........','...kkkkkkkkkkk..','..kcwwwcccccck..','.kcwccccccckkk..','.kcckwckwckk....','.kcckkckkcck....','.kcccccccccck...','.kbckkkkkcbk....','..kbbbbbbbk.....','...kkkkkkk......'];
D.pito=['...rr...rr......|..rrr..rrr......','....rrr.rr......|.....rrrrr......'].map(p=>dib([...PITO,...p.split('|')]));
D.pitoX=dib(['................','..kkkkkkkkkkkk..','.kcwwccccccccck.','.kbbbbbbbbbbbbk.','..rrr....rrr....']);
D.zapa=dib(['...kkkkk........','..krrrrrk.......','..krwrrrrk......','..krrkwrrwk.....','..krrkkrrrwkk...','.kkrrrrrwrrrrkk.','.krrrkkkrrwrrwwk','.krrrrrrrrrrwwwk','.kwwwwwwwwwwwwwk','.kkkkkkkkkkkkkk.','...k.k...k.k....','..k.k.k.k.k.....']);
D.zapaX=dib(['.kkkkkkkkkkkkkk.','krrrkkrrrwrrwwwk','kwwwwwwwwwwwwwwk','.kkkkkkkkkkkkkk.']);
D.mano=dib(['......kkk.......','.....kyyyk......','.....kyyyk......','.....kyyyk......','.....kyyyk.kk...','.....kyyykkyyk..','..kkkkyyyyyyyyk.','.kyyyyyyyyyyyyk.','.kyywyyyyyykkyk.','.kyyyykkyyyyyyk.','.kyyyyyyyyykkyk.','..kyyyyyyyyyyk..','..kyyyyyyyyyk...','...kYYYYYYYk....','...kYYYYYYYk....','...krrrrrrrk....','...krrrrrrrk....','...kYYYYYYYk....','...kYYYYYYYk....','...kYYYYYYYk....']);
D.bebida=dib(['...kkkk...','...kwwk...','..kkkkkk..','..kggggk..','.kgwggggk.','.kgwyyggk.','.kggyygGk.','.kgyyyyGk.','.kggyyGGk.','.kggyggGk.','.kgyggGGk.','..kkkkkk..']);
D.corazon=dib(['.rr.rr.','rwrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...']);
D.caraF=dib(CAB.map(f=>f.slice(3,12)));D.caraB=dib(BC.slice(0,7).map(f=>f.slice(2,12)));
/* El portero gigante: brazos abajo (q), balón en alto (a) */
D.jefe={};for(const po of['q','a','r']){const c=lienzo(48,56),g=c.getContext('2d'),r=(q,x,y,w,h)=>rec(g,q,x+2,y+12,w,h);
  r('k',9,39,11,5);r('k',25,39,11,5);r('w',9,43,11,1);r('w',25,43,11,1);r('l',11,33,7,6);r('l',27,33,7,6);r('L',16,33,2,6);r('L',32,33,2,6);
  r('k',10,26,25,8);r('M',11,27,3,6);r('l',8,13,28,14);r('L',31,14,5,13);r('L',8,24,28,3);r('k',19,17,3,2);r('k',21,15,3,9);r('k',19,23,7,2);
  if(po==='a'){r('l',2,0,7,18);r('l',35,0,7,18);r('L',39,2,3,15);r('w',2,-8,9,9);r('w',33,-8,9,9);r('m',2,-2,9,2);r('m',33,-2,9,2)}
  else if(po==='q'){r('l',2,14,7,15);r('l',35,14,7,15);r('L',39,16,3,13);r('w',0,27,9,9);r('w',35,27,9,9);r('m',0,27,9,2);r('m',35,27,9,2)}
  else{r('l',1,14,8,7);r('l',35,2,7,16);r('w',-2,9,8,9);r('w',35,-6,9,9)}
  r('s',14,0,16,13);r('S',27,2,3,9);r('h',13,-3,18,5);r('h',13,1,3,6);r('h',28,1,3,6);r('h',14,9,16,5);r('S',20,6,4,3);r('k',19,10,6,2);r('w',20,10,4,1);
  r('w',16,4,5,3);r('w',23,4,5,3);r('k',18,4,2,3);r('k',24,4,2,3);r('h',15,2,6,2);r('h',23,2,6,2);D.jefe[po]=espejo(c)}
/* ---------- Tenis, aguador y fútbol americano ---------- */
{const f=(t,p,c)=>dib([...CAB,...TOR[t],...PIE[p]],c),te={h:'y',r:'w',b:'w',w:'c'},ag={h:'g',r:'c',b:'o'};
D.ten={q:f('s','q',te),a:f('s','a',te),b:f('s','b',te),s:f('s','s',te)};D.caraT=dib(CAB.map(x=>x.slice(3,12)),te);
const esp=['.....ggggg......','....ggggggg.....','....ggggggg.....','....ggggggg.....','.....sssss......','......sss.......','....ccwcwcc.....','...cccwcwccc....','...scwwwwwcs....','...scwwwwwcs....','.....ooooo......','.....ooooo......','.....ss.ss......','.....ww.ww......','.....ww.ww......','.....kk.kk......'];
D.agu={q:f('q','q',ag),a:f('c','a',ag),e:dib(esp),m:dib(['................','................','................','................','................','................','................','....y...y...y...','................','.ggg............','ggggs.cccc......','gkgksscwwwooosk.','gssssscccoooosk.','gkgksscwwwooosk.','.ssss.cccc......','................'])};D.caraA=dib(CAB.map(x=>x.slice(3,12)),ag);
D.sed={q:f('q','q',{r:'y',b:'k'}),s:f('s','s',{r:'y',b:'k'})}}
D.botella=dib(['.rr.','.ww.','cccc','cwcc','cwcc','cccc','.cc.']);D.gota=dib(['..b..','..b..','.bcb.','.bbb.','..b..']);
D.ciclo=[0,1].map(i=>['r','y','g','p'].map(q=>dib(['............kkk.........','...........aaaak........','...........aassk........','........aaaasss.........','......aaaaaa............','.....kkaaa..sss.........','....kkkk.k....skk.......',i?'.......kkk....k.........':'......k.kk....k.........','..kkkk.k'+(i?'k.':'.k')+'k..kkkkk....','.k....kaa'+(i?'k.':'.k')+'.aak...k...','k..mm..kaaaaak..mm.k....','k..mm..k.'+(i?'wk':'kw')+'..k..mm.k....','.k....k.......k...k.....','..kkkk.........kkkk.....'].map(f=>f.slice(0,22)),{a:q})));
D.moto=dib(['..............kkkk........','.............kbbbbk.......','.............kbcccck......','.........kkkkkbbbbk.......','........kbbbbbbkkk........','........kbbbbbbbssk.......','..kkkkkkkkbbbbkk.kkk......','..krrrrrrrkkkkkrrrrkwk....','..kkkrrrrrrwwrrrrrrrkk....','..kkkkkrrrmmmmrrrkkkkk....','.kmmmmkkkmmmmmmkkmmmmk....','.kmkkmk.kkkkkkk.kmkkmk....','.kmmmmk.........kmmmmk....','..kkkk...........kkkk.....']);
D.coche=[['w','m','r'],['y','Y','b']].map(([a,b,c])=>{const l=lienzo(36,15),g=l.getContext('2d'),r=(...z)=>rec(g,...z);r('k',8,0,18,2);r('m',10,-1,3,3);r('k',7,2,21,6);r('c',9,3,8,4);r('c',18,3,8,4);r('k',0,6,36,7);r(a,1,7,34,5);r(b,1,11,34,1);r(c,1,8,20,2);r('y',33,8,2,2);for(const x of[5,24]){r('k',x,9,7,6);r('m',x+2,11,3,2)}return espejo(l)});
const CASC=['....aaaaaa....','..aaaaaaaaaa..','.aawwaaaaaaaa.','.aaaaaaakkkka.','aaaaaaakwwkwwk','aaaaaaakwkkwkk','aaakaaassssssm','aaaaaaammmmmmm','.aaaaaasssssm.','..aaaaammmmm..'];
const cas=c=>['...kk....kk...|...kkk...kkk..','....kkk.kk....|.....kkkk.....'].map(p=>dib([...CASC,...p.split('|')],c));
D.def=[{a:'r'},{a:'p'},{a:'c'},{a:'o'},{a:'b',w:'c',s:'B'},{a:'w',w:'r',s:'m'}].map(cas);
const QB=['....yyyyyy....','..yyyyyyyyyy..','.yywwwwwwyyyy.','yyyyyyyyykkkky','yyyyyyyykskksk','yyykyyyysssssw','.yyyyyywwwwwww','..kyyyysssstt.','.kwwwwwwwttttt','..kwwwww..tt..'];
D.qb=['...kk....kk...|..kkk....kkk..','....kkkkk.....|.....kkkk.....'].map(p=>dib([...QB,...p.split('|')]));D.caraQ=dib(QB.slice(0,8).map(f=>f.slice(3,14)));
D.oro=dib(['...kkkkk...','.kkyyyyykk.','kywwyyyyyyk','kywyyyykkkk','kyyyyyyk...','kyykyyykkkk','kYyyyyyk..k','.kYYYYykkkk','..kkkkkk...']);
