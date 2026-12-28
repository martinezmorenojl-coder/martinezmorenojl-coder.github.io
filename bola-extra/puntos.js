/* ---------- Pantalla de puntos: 128 × 32 ---------- */
/* Letra de 8×12 píxeles para el lienzo, sacada de Press Start 2P (licencia OFL). Una fila por par hexadecimal. */
const LETRA={"A": "0000386cc6c6fec6c6000000",
"B": "0000fcc6c6fcc6c6fc000000",
"C": "00003c66c0c0c0663c000000",
"D": "0000f8ccc6c6c6ccf8000000",
"E": "0000fec0c0fcc0c0fe000000",
"F": "0000fec0c0fcc0c0c0000000",
"G": "00003e60c0cec6663e000000",
"H": "0000c6c6c6fec6c6c6000000",
"I": "00007e18181818187e000000",
"J": "00000606060606c67c000000",
"K": "0000c6ccd8f0f8dcce000000",
"L": "00006060606060607e000000",
"M": "0000c6eefed6d6c6c6000000",
"N": "0000c6e6f6decec6c6000000",
"O": "00007cc6c6c6c6c67c000000",
"P": "0000fcc6c6c6fcc0c0000000",
"Q": "00007cc6c6c6decc7a000000",
"R": "0000fcc6c6cef8dcce000000",
"S": "00007cc6c07c06c67c000000",
"T": "00007e181818181818000000",
"U": "0000c6c6c6c6c6c67c000000",
"V": "0000c6c6c6ee7c3810000000",
"W": "0000d6d6d6d6feee44000000",
"X": "0000c6c66c386cc6c6000000",
"Y": "00006666663c181818000000",
"Z": "0000fe0e1c3870e0fe000000",
"0": "0000384cc6c6c66438000000",
"1": "00001838181818187e000000",
"2": "00007cc60e3c78e0fe000000",
"3": "00007e0c183c06c67c000000",
"4": "00001c3c6cccfe0c0c000000",
"5": "0000fcc0fc0606c67c000000",
"6": "00003c60c0fcc6c67c000000",
"7": "0000fec60c18303030000000",
"8": "000078c4e4789e867c000000",
"9": "00007cc6c67e060c78000000",
"Á": "0c18386cc6c6fec6c6000000",
"É": "0c18fec0c0fcc0c0fe000000",
"Í": "0c187e18181818187e000000",
"Ó": "0c187cc6c6c6c6c67c000000",
"Ú": "0c18c6c6c6c6c6c67c000000",
"Ñ": "7600c6e6f6decec6c6000000",
"¡": "000018001818383838000000",
"!": "000038383830300030000000",
"¿": "000038003860c6fe7c000000",
"?": "00007cfec60c380038000000",
".": "000000000000003030000000",
",": "000000000000003030600000",
":": "000000303000303000000000",
"+": "00000018187e181800000000",
"-": "00000000007e000000000000",
"'": "000030303000000000000000",
"/": "000002040810204080000000",
"%": "000062a4c810264a8c000000"};
const anchoDe=q=>q===' '?5:'.,:\'!¡'.includes(q)?5:8;
function letras(g,s,x,y,e=1,donde=1){s=String(s).toUpperCase();const w=[...s].reduce((a,q)=>a+anchoDe(q)*e,0);x=Math.round(donde===1?x-w/2:donde===2?x-w:x);
  for(const q of s){const h=LETRA[q];if(h){const c='.,:\'!¡'.includes(q)?-2:0;for(let f=0;f<12;f++){const v=parseInt(h.substr(f*2,2),16);for(let i=0;i<8;i++)if(v>>(7-i)&1)g.fillRect(x+(i+c)*e,y+f*e,e,e)}}x+=anchoDe(q)*e}}
const mide=s=>[...String(s).toUpperCase()].reduce((a,q)=>a+anchoDe(q),0);
function creaPantalla(){
  let cola=[],act=null,reloj=0;
  const P={lema(txt,sub,fuerte){const n={txt,sub,fuerte,d:fuerte?1.9:1.1};if(act&&!act.fuerte||!act){act=n;act.t=reloj;cola=cola.filter(q=>q.fuerte)}else if(fuerte){cola=[...cola,n].slice(-2)}},
    borra(){cola=[];act=null},
    pinta(g,dt,J,tx){reloj+=dt;g.fillStyle='#000';g.fillRect(0,0,128,32);g.fillStyle='#fff';
      if(act&&reloj-act.t>act.d){act=cola.shift()||null;if(act)act.t=reloj}
      if(act){const k=reloj-act.t,e=mide(act.txt)<=62?2:1,ac=e===2&&/[ÁÉÍÓÚÑ]/i.test(act.txt)?3:0;
        if(act.fuerte){/* bola que barre la pantalla y rayos de fondo */
          g.fillStyle='#3a3a3a';for(let i=0;i<10;i++){const a=i*Math.PI/5+k*1.5;for(let r=20;r<70;r+=2)g.fillRect(64+Math.cos(a)*r|0,16+Math.sin(a)*r*.7|0,1,1)}
          g.fillStyle='#000';const w=Math.min(mide(act.txt)*e+8,128);g.fillRect(64-w/2,0,w,32);g.fillStyle='#fff'}
        const x=k<.18?-90+k/.18*154:64;if(act.sub){if(e===2){if(!(act.fuerte&&k<.7&&(k*12|0)%2))letras(g,act.txt,x,ac-3,2);letras(g,act.sub,64,20+(ac?1:0))}else{if(!(act.fuerte&&k<.7&&(k*12|0)%2))letras(g,act.txt,x,2);letras(g,act.sub,64,17)}}else letras(g,act.txt,x,e===2?4+(ac?1:0):10,e);
        if(act.fuerte&&k<.45){const bx=k/.45*150-10;for(let y=-9;y<=9;y++){const w=Math.sqrt(81-y*y)|0;g.fillRect(bx-w,16+y,w*2,1)}g.fillStyle='#000';g.fillRect(bx+9,0,128,32)}
        return}
      const p=num(J.puntos);letras(g,p,64,mide(p)<=64?-2:5,mide(p)<=64?2:1);
      const parp=(reloj*2|0)%2;
      if(J.fase==='saque')letras(g,parp?tx.lanza:tx.bola+' '+J.bola,64,20);
      else if(J.fase==='fin')letras(g,parp?tx.fin:p,64,20);
      else{letras(g,tx.bola+' '+J.bola,2,20,1,0);letras(g,J.multi?'X2':J.x>1?tx.prima+' X'+J.x:'',126,20,1,2)}}};
  return P}
