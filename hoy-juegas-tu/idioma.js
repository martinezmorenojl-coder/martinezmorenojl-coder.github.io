/* Idioma de la serie: español (base) o inglés. Se carga antes que los demás guiones, en la portada y en los juegos.
   Orden: el que pide la portada (#idioma-en), el elegido otras veces y, si no hay ninguno, el del navegador. */
let EN=(()=>{const h=/^#idioma-(en|es)$/.exec(location.hash);if(h)return h[1]==='en';
  let v=null;try{v=localStorage.getItem('serie-idioma')}catch(e){}
  return v==='en'||v==='es'?v==='en':/^en/i.test(navigator.language||'')})();
/* Puesto en una clasificación: 1.º, 2.º… o 1st, 2nd… */
const puestoN=n=>{n=Number(n);if(!EN)return n+'.º';const d=n%100;return n+(d>10&&d<14?'th':['th','st','nd','rd'][n%10]||'th')};
/* Textos fijos de los juegos: el inglés va en data-en (contenido) y data-en-label (aria-label) */
if(EN){
  const r=document.documentElement;r.lang='en';
  if(r.dataset.serie){r.dataset.serie='You’re Up Today';document.title=r.dataset.titleEn}
  document.querySelectorAll('[data-en]').forEach(e=>{e.innerHTML=e.dataset.en});
  document.querySelectorAll('[data-en-label]').forEach(e=>e.setAttribute('aria-label',e.dataset.enLabel));
}
