/* Convierte la web en aplicación: guarda todo para jugar sin conexión y enseña a instalarla. */
{
const raiz=new URL('.',document.currentScript.src).href;
if('serviceWorker'in navigator)navigator.serviceWorker.register(raiz+'sw.js',{scope:raiz}).catch(()=>{});
/* El iPhone puede dejar la app abierta varios días: las páginas con reto diario se recargan al cambiar la fecha */
if(document.documentElement.hasAttribute('data-diario')){const d=new Date().toDateString();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&new Date().toDateString()!==d)location.reload()})}
/* Aviso para instalarla: solo en la portada y si se ha abierto en el navegador */
const caja=document.getElementById('instala');
if(caja){const app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;caja.hidden=app;
  const b=document.getElementById('instalar');addEventListener('beforeinstallprompt',e=>{e.preventDefault();caja.classList.add('boton');b.onclick=()=>e.prompt()});
  addEventListener('appinstalled',()=>{caja.hidden=true})}
}
