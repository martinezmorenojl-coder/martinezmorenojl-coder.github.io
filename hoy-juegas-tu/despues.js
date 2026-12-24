/* Se ejecuta después del juego: botones para volver a la portada y pasar al siguiente reto. */
{
const $=i=>document.getElementById(i),KEY=document.documentElement.dataset.key,home=$('home'),over=$('over');
const send=m=>parent.postMessage({serie:m},'*');
$('snd').addEventListener('click',()=>{try{localStorage.setItem('serie-mute',JSON.parse(localStorage.getItem(KEY)||'{}').mute?'1':'0')}catch(e){}});
const b=document.createElement('button');b.id='serie';b.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'+(EN?'All games':'Todos los juegos');b.onclick=()=>send('portada');document.body.append(b);
const n=document.createElement('div');n.id='sig';n.innerHTML='<button class="sig" hidden></button><button class="all">'+(EN?'All games':'Todos los juegos')+'</button>';
const s=n.firstChild;s.onclick=()=>send('siguiente');n.lastChild.onclick=()=>send('portada');over.querySelector('.card').append(n);
addEventListener('message',e=>{if(e.source!==parent||!e.data||typeof e.data.siguiente!=='string')return;s.hidden=!e.data.siguiente;s.textContent=(EN?'Next challenge: ':'Siguiente reto: ')+e.data.siguiente});
let was=false;/* Mismas iniciales de los días en los doce juegos */
const dias=()=>[...$('week').children].forEach((x,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);if(x.firstChild)x.firstChild.textContent=(EN?'SMTWTFS':'DLMXJVS')[d.getDay()]});
const look=()=>{b.hidden=home.hidden;if(!home.hidden)dias();const o=!over.hidden;if(o&&!was)over.scrollTop=0;if(o)send('fin');was=o};
const mo=new MutationObserver(look);for(const x of[home,over])mo.observe(x,{attributes:true,attributeFilter:['hidden']});look();
}
