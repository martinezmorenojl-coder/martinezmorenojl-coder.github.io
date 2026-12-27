/* Idioma de la serie: español (base) o inglés. Se carga antes que los demás guiones, en la portada y en los juegos.
   Orden: el que pide el enlace (#idioma-en), el elegido otras veces y, si no hay ninguno, el del navegador. */
let EN=(()=>{const h=/^#idioma-(en|es)$/.exec(location.hash);if(h)return h[1]==='en';
  let v=null;try{v=localStorage.getItem('tocas-idioma')}catch(e){}
  return v==='en'||v==='es'?v==='en':/^en/i.test(navigator.language||'')})();
const tr=(es,en)=>EN?en:es;
const pl=(n,a,b)=>n+' '+(n===1?a:b);
