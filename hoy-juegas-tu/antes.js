/* Se ejecuta antes del juego: el sonido encendido o apagado es común a toda la serie. */
{
const KEY=document.documentElement.dataset.key;
try{const m=localStorage.getItem('serie-mute');if(m!==null){const d=JSON.parse(localStorage.getItem(KEY)||'{}');d.mute=m==='1';localStorage.setItem(KEY,JSON.stringify(d))}}catch(e){}
try{const c=navigator.clipboard,w=c.writeText.bind(c);c.writeText=t=>w(t+'\n'+document.documentElement.dataset.serie)}catch(e){}
}
/* El móvil para el sonido al bloquear la pantalla o cambiar de aplicación: el siguiente toque lo reanuda. */
{
const A=window.AudioContext||window.webkitAudioContext;
if(A){const l=[];window.AudioContext=class extends A{constructor(...a){super(...a);l.push(this)}};
const r=()=>l.forEach(c=>{if(c.state!=='running'&&c.state!=='closed')c.resume().catch(()=>{})});
for(const t of['touchend','pointerup','click','keydown'])addEventListener(t,r,true)}
}
