/* Los doce retos de la serie. Lo usan la portada y cada juego: aquí se cambian nombres, variantes del día y resultados.
   g: género [es,en] · e: emoji para compartir · v: variantes que rotan por día [es,en] · fin(p): resultado guardado, en texto */
const RETOS=[
 {id:'a-golpe-de-baqueta',es:'A golpe de baqueta',en:'Drum Roll',g:['Batería','Drums'],e:'🥁',
  v:[['Rock de garaje','Garage rock'],['Disco de madrugada','Late-night disco'],['Bossa de azotea','Rooftop bossa'],['Funk del barrio','Neighbourhood funk'],['Reggae de playa','Beach reggae'],['Marcha de fiesta','Festival march'],['Surf de gasolinera','Gas station surf']],fin:p=>p+' %'},
 {id:'canon-de-luz',es:'Cañón de luz',en:'Follow Spot',g:['Musical','Musical'],e:'🔦',
  v:[['El puerto de las sirenas','Mermaid Harbour'],['Azoteas de París','Paris Rooftops'],['La feria del bosque','The Forest Fair'],['Un tranvía a la luna','A Tram to the Moon']],fin:p=>p+' %'},
 {id:'cuerda-floja',es:'Cuerda floja',en:'Loose Strings',g:['Guitarra','Guitar'],e:'🎸',
  v:[['Afinación estándar','Standard tuning'],['Re grave','Drop D'],['Sol abierto','Open G'],['Re abierto','Open D'],['Re-La-Re-Sol-La-Re','DADGAD']],fin:p=>tr(pl(p,'punto','puntos'),pl(p,'point','points'))},
 {id:'cambio-de-vestuario',es:'Cambio de vestuario',en:'Quick Change',g:['Musical','Musical'],e:'🎭',
  v:[['Noche de estreno','Opening night'],['Función doble','Double bill'],['Gala benéfica','Charity gala'],['Última función','Closing night'],['Ensayo general','Dress rehearsal']],fin:p=>tr(pl(p,'cambio','cambios'),pl(p,'change','changes'))},
 {id:'do-de-pecho',es:'Do de pecho',en:'The High C',g:['Canto lírico','Opera'],e:'🎤',
  v:[['«La donna è mobile», de Verdi','“La donna è mobile”, by Verdi'],['La habanera de «Carmen», de Bizet','The Habanera from “Carmen”, by Bizet'],['El himno de la alegría, de Beethoven','The Ode to Joy, by Beethoven'],['La canción de cuna de Brahms','Brahms’ Lullaby'],['El largo del «Nuevo Mundo», de Dvořák','The “New World” Largo, by Dvořák']],fin:p=>p+' %'},
 {id:'muro-de-sonido',es:'Muro de sonido',en:'Wall of Sound',g:['De gira','On tour'],e:'🔊',
  v:[['Festival de la Dehesa','Meadow Festival'],['Playa del Candil','Lantern Beach'],['Plaza de los Naranjos','Orange Tree Square'],['Estadio del Norte','North Stadium']],fin:p=>tr(pl(p,'altavoz','altavoces'),pl(p,'speaker','speakers'))},
 {id:'claque-bajo-la-lluvia',es:'Claqué bajo la lluvia',en:'Tap in the Rain',g:['Musical','Musical'],e:'☔',
  v:[['Calle del Farol','Lamplight Lane'],['Bulevar de los Teatros','Theatre Boulevard'],['Paseo del Tranvía','Tramway Walk'],['Callejón del Gato','Cat Alley']],fin:p=>p+' %'},
 {id:'a-primera-vista',es:'A primera vista',en:'At First Sight',g:['Piano','Piano'],e:'🎹',
  v:[['Melodía secreta n.º 1','Secret tune no. 1'],['Melodía secreta n.º 2','Secret tune no. 2'],['Melodía secreta n.º 3','Secret tune no. 3'],['Melodía secreta n.º 4','Secret tune no. 4'],['Melodía secreta n.º 5','Secret tune no. 5'],['Melodía secreta n.º 6','Secret tune no. 6'],['Melodía secreta n.º 7','Secret tune no. 7'],['Melodía secreta n.º 8','Secret tune no. 8']],fin:p=>tr(pl(p,'nota','notas'),pl(p,'note','notes'))},
 {id:'en-volandas',es:'En volandas',en:'Crowd Surf',g:['Rock','Rock'],e:'🤘',
  v:[['Sala Trueno','Thunder Hall'],['Pabellón Eléctrico','Electric Arena'],['La Nave Roja','The Red Warehouse'],['Teatro Relámpago','Lightning Theatre']],fin:p=>tr(pl(p,'punto','puntos'),pl(p,'point','points'))},
 {id:'cinco-seis-siete-ocho',es:'Cinco, seis, siete, ocho',en:'Five, Six, Seven, Eight',g:['Musical','Musical'],e:'💃',
  v:[['Número de apertura','Opening number'],['Fantasía de claqué','Tap fantasy'],['Final de primer acto','Act one finale'],['Gran final con escalera','Grand staircase finale']],fin:p=>tr(pl(p,'paso','pasos'),pl(p,'step','steps'))},
 {id:'cuadra-la-mezcla',es:'Cuadra la mezcla',en:'In the Mix',g:['Pinchadiscos','DJ'],e:'🎧',
  v:[['Sesión de house','House set'],['Sesión de disco','Disco set'],['Sesión de tecno','Techno set'],['Sesión de electro','Electro set']],fin:p=>tr(pl(p,'punto','puntos'),pl(p,'point','points'))},
 {id:'a-compas',es:'A compás',en:'Twelve Beats',g:['Flamenco','Flamenco'],e:'👏',
  v:[['Palmas por soleá','Clapping a soleá'],['Palmas por alegrías','Clapping alegrías'],['Palmas por bulerías','Clapping bulerías'],['Palmas por guajiras','Clapping guajiras'],['Palmas por seguiriya','Clapping a seguiriya']],fin:p=>p+' %'}];
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d};
const numDia=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
/* La variante del día es la misma para todo el mundo */
const variante=(r,d)=>numDia(d)%r.v.length;
const nombre=r=>EN?r.en:r.es, genero=r=>r.g[EN?1:0], reto=(r,d)=>r.v[variante(r,d)][EN?1:0];
const leer=id=>{let d={};try{d=JSON.parse(localStorage.getItem('tocas-'+id)||'{}')}catch(e){}
  if(!d||typeof d!=='object')d={};if(!d.days||typeof d.days!=='object')d.days={};d.best=Number(d.best)||0;return d};
