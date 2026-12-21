'use strict';
(() => {
const $ = (id) => document.getElementById(id);
const KEY = 'lugarcito-bonito-v1';
const defaults = { theme: 'dark', mood: '', moodDate: '', letters: [], gifts: [], flowers: [], stars: [], journal: [] };
let data = { ...defaults };
let storageOk = true;
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
  if (saved && typeof saved === 'object') data = { ...defaults, ...saved };
} catch { storageOk = false; }
for (const key of ['letters','gifts','flowers','stars','journal']) if (!Array.isArray(data[key])) data[key] = [];
let toastTimer;
function toast(message) {
  $('toast').textContent = message; $('toast').classList.add('show'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2800);
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); }
  catch { storageOk = false; toast('No fue posible guardar en este dispositivo.'); }
}
const dateKey = () => { const d = new Date(); return [d.getFullYear(), d.getMonth()+1,d.getDate()].join('-'); };
const dates = new Intl.DateTimeFormat('es-MX', {day:'numeric',month:'long'});
const dateFull = new Intl.DateTimeFormat('es-MX', {day:'numeric',month:'long',year:'numeric'});
const quotes = [
'No todos los días tienen que ser extraordinarios. Algunos son bonitos porque simplemente son tuyos.',
'Hay momentos pequeños que, sin hacer ruido, le devuelven color al mundo.',
'No tienes que llegar a ningún lado para disfrutar del camino.',
'Las cosas lindas también ocurren en días que parecían comunes.',
'Tu presencia importa incluso cuando no tienes palabras para explicar cómo te sientes.',
'Un café, una canción y un poquito de tiempo para ti también cuentan como un buen plan.',
'Descansar es una forma amable de continuar.',
'No necesitas que todo esté resuelto para permitirte una sonrisa.',
'La vida también se construye con pausas, no solo con pasos.',
'Tu valor no depende de cuánto alcances a hacer hoy.',
'Si hoy fue difícil, quizá mañana te encuentre con una luz diferente.',
'A veces, la mejor compañía comienza cuando te permites disfrutar de la tuya.',
'Que nunca te falten canciones que te hagan sentir en casa.',
'Una flor no tiene prisa por florecer, y aun así encuentra su momento.',
'Hay días para avanzar y días para mirar el cielo. Ambos están bien.',
'No tienes que explicarle a nadie la alegría que encuentras en las cosas sencillas.',
'Lo bonito de empezar de nuevo es que no tienes que hacerlo todo de una vez.',
'Que la ternura que le regalas al mundo también regrese a ti.',
'No todas las preguntas requieren una respuesta inmediata.',
'También mereces recibir el cariño que sabes dar.',
'La felicidad a veces cabe en una mesa pequeña y una tarde sin prisa.',
'Permítete descubrir algo hermoso sin buscarle una razón.',
'Hay silencios que no están vacíos: están llenos de calma.',
'Puede que hoy no sea perfecto, pero todavía puede tener un momento bonito.',
'Si necesitas un descanso, aquí hay un pequeño espacio para ti.',
'La magia no siempre aparece de golpe; también llega en forma de detalles.',
'El mundo es grande y tú puedes recorrerlo a tu propio ritmo.',
'No olvides celebrar las veces que elegiste seguir intentándolo.',
'Cuidarte no es un premio por hacer las cosas bien; es parte del camino.',
'Qué bonito que existan cosas que todavía puedan sorprenderte.',
'Que encuentres una pequeña razón para quedarte un instante más bajo el cielo.'
];
function setDailyQuote() {
 const now = new Date(); const day = Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
 $('today-date').textContent = dates.format(now);
 $('daily-quote').textContent = '“' + quotes[((day % quotes.length)+quotes.length)%quotes.length] + '”';
}
setDailyQuote();
async function copyText(value) {
  try { await navigator.clipboard.writeText(value); toast('¡Copiado!'); }
  catch { const t = document.createElement('textarea'); t.value=value; t.style.position='fixed'; t.style.opacity='0'; document.body.append(t); t.select(); let done=false; try { done=document.execCommand('copy'); } catch {} t.remove(); toast(done?'¡Copiado!':'No se pudo copiar automáticamente.'); }
}
$('copy-quote').addEventListener('click',()=>copyText($('daily-quote').textContent));
const moods = {
 feliz:'Qué bonito que hoy tengas una razón para sonreír. Guárdala, aunque sea pequeñita; los días felices también merecen que nos detengamos a disfrutarlos.',
 calma:'Quédate un ratito en esa calma. No tienes que llenarla de tareas ni buscar una explicación. A veces, estar bien es suficiente.',
 triste:'No tienes que fingir una sonrisa. Date permiso de sentir lo que sientes y de ir despacio. Si necesitas hablar, también está bien acercarte a alguien de confianza.',
 cansado:'Hoy puedes bajar el ritmo. No eres una máquina y no necesitas terminar todo de una vez. Un descanso también es un momento valioso.',
 nervios:'No necesitas resolver todas las preguntas hoy. Prueba elegir una sola cosa que esté a tu alcance, o deja que este momento sea simplemente una pausa.',
 nostalgia:'A veces un recuerdo trae muchas emociones a la vez. Puedes agradecer lo que fue bonito y seguir haciendo espacio para cosas nuevas.'
};
function renderMood() {
  const valid = data.moodDate===dateKey() && moods[data.mood];
  document.querySelectorAll('.mood').forEach(b=>b.setAttribute('aria-pressed',String(!!valid&&b.dataset.mood===data.mood)));
  if(valid) $('mood-message').querySelector('p').textContent=moods[data.mood];
}
document.querySelectorAll('.mood').forEach(b=>b.addEventListener('click',()=>{data.mood=b.dataset.mood;data.moodDate=dateKey();save();renderMood();}));
renderMood();
const letters = [
 {title:'Necesites descansar',sub:'Para los días largos',icon:'🌙',color:'#c7b6d9',text:'Hola.\n\nSé que a veces uno siente que siempre debería estar haciendo algo. Pero aquí no tienes que cumplir con ninguna lista.\n\nPuedes soltar los hombros, tomar agua, escuchar una canción y descansar. Lo que queda pendiente puede esperar un momento.\n\nQue esta noche encuentres un espacio donde no tengas que demostrar nada.'},
 {title:'Dudes de ti',sub:'Un recordatorio amable',icon:'🌻',color:'#e4c48e',text:'Si hoy te estás comparando con otras personas, recuerda que cada quien tiene un camino diferente.\n\nHas aprendido muchas cosas que antes parecían imposibles. Habrá otras que todavía no sepas hacer, y eso es parte de crecer.\n\nNo necesitas ser perfecto para reconocer lo que ya has hecho.'},
 {title:'Quieras sonreír',sub:'Un poquito de alegría',icon:'☀️',color:'#f0bc9d',text:'Imagina el olor del pan recién hecho, tus canciones favoritas y una tarde en la que no tienes que mirar el reloj.\n\nTal vez un animalito haciendo una tontería o una conversación que se vuelve risa sin saber cómo.\n\nHoy te deseo una de esas pequeñas cosas que se convierten en una gran sonrisa.'},
 {title:'Extrañes a alguien',sub:'Para la nostalgia',icon:'💌',color:'#d9adaa',text:'Hay personas y momentos que nos acompañan incluso cuando están lejos.\n\nExtrañar no te obliga a volver atrás ni a entender todos los sentimientos. Puedes recordar con cariño y a la vez seguir creando tu propia historia.\n\nOjalá hoy encuentres algo que te reconforte.'},
 {title:'Sea un gran día',sub:'Para celebrarte',icon:'✨',color:'#d5cf9e',text:'¡Qué alegría!\n\nCelebra lo bueno sin sentir que tienes que justificar por qué te hace feliz. A veces una noticia, una decisión, una comida o un ratito de paz merece una celebración.\n\nGuarda este momento. Es parte de tu historia.'},
 {title:'Te haga falta cariño',sub:'Una carta sin condiciones',icon:'♡',color:'#c8a3b5',text:'Hoy quiero dejarte un recordatorio: no debes ganarte cada muestra de cariño.\n\nPuedes ser fuerte, independiente y capaz, y aun así aceptar palabras bonitas, compañía o un abrazo cuando lo desees.\n\nLa ternura también puede encontrar un espacio en tu vida.'},
 {title:'Quieras comenzar de nuevo',sub:'Un paso a la vez',icon:'🌱',color:'#bdd1ad',text:'No necesitas que sea lunes, enero o una fecha especial.\n\nPuedes empezar con una acción sencilla, cambiar de idea, volver a intentar algo o darte tiempo para decidir. Nadie tiene todas las respuestas.\n\nQue tu próximo paso sea uno que te acerque a lo que te importa.'},
 {title:'Necesites tranquilidad',sub:'Sin ruido ni prisa',icon:'🍃',color:'#b2c8be',text:'Por un momento, escucha lo que ocurre a tu alrededor. La luz, los sonidos y el lugar en el que estás.\n\nNo hace falta que tengas una respuesta para cada preocupación. Puedes hacer una pausa, reconocer lo que sientes y decidir qué atender después.\n\nAquí no tenemos prisa.'},
 {title:'Simplemente estés aquí',sub:'Sin motivo especial',icon:'✦',color:'#b7c8dc',text:'Hola, persona bonita.\n\nQuizá abriste esta carta por curiosidad. Me alegra que hayas encontrado este pequeño lugar.\n\nOjalá te lleves una sonrisa, una idea, una canción o un poquito de calma. No tienes que dejar nada a cambio.'}
];
const gifts=[
 {title:'Un rayito de sol',icon:'🌞',color:'#e5bc6d24',text:'Una invitación a salir a sentir un poquito de luz, si se te antoja. También vale disfrutarla desde la ventana, con tu bebida favorita y un momento de silencio.'},
 {title:'Una canción pendiente',icon:'🎶',color:'#b6a0d62a',text:'Hoy tienes un vale simbólico para poner esa canción que siempre te devuelve buenos recuerdos. Escúchala sin hacer nada más. Este momento es tuyo.'},
 {title:'Una tarde libre',icon:'☕',color:'#d2a78429',text:'Un vale simbólico para dedicarte un rato sin culpa: leer, caminar, ver una película, comer algo rico o hacer absolutamente nada.'},
 {title:'Un pensamiento bonito',icon:'🌷',color:'#dca7b630',text:'Es posible que hoy alguien recuerde una palabra amable que dijiste, una risa que compartieron o la manera en que hiciste que se sintiera. Los pequeños gestos tienen su propia historia.'}
];
const modal=$('modal');
let focusBefore;
function showModal({icon,eyebrow,title,text,action='Cerrar con cariño ♡'}) {
 focusBefore=document.activeElement;
 $('modal-icon').textContent=icon; $('modal-eyebrow').textContent=eyebrow; $('modal-title').textContent=title; $('modal-body').textContent=text; $('modal-ok').textContent=action;
 if(!modal.open) modal.showModal();
}
function closeModal(){if(modal.open) modal.close();}
$('modal-ok').addEventListener('click',closeModal);$('close-modal').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}});
modal.addEventListener('close',()=>{if(focusBefore?.isConnected)focusBefore.focus();});
// Rincón adicional mostrado solamente al visitar el enlace de detalle.
// No es un mecanismo de autenticación: el contenido es parte del sitio público.
const secret=$('secret-rincon');
const detailParams=new URLSearchParams(window.location.search);
if(secret && detailParams.get('detalle')==='luz-de-diciembre'){
  secret.hidden=false;
  $('secret-button').addEventListener('click',()=>{
    secret.classList.remove('revealed');
    void secret.offsetWidth;
    secret.classList.add('revealed');
    showModal({icon:'🌷✨',eyebrow:'Una lucecita para ti',title:'Gracias por hacer este lugar más bonito',text:'Hay quienes llegan a un lugar y, casi sin darse cuenta, dejan un poquito de luz.\n\nGracias por tomarte el tiempo de verlo, imaginar algo distinto y compartir tus ideas conmigo. Este rincón ahora tiene un pequeño pedacito de tu creatividad.\n\nOjalá cada vez que regreses encuentres algo que te abrace el corazón y te recuerde lo bonito que es ser tú.\n\nEsta flor y esta carta son especialmente para ti. ♡',action:'Guardar esta lucecita ♡'});
  });
}
function renderLetters(){
 const grid=$('letter-grid');grid.replaceChildren();
 letters.forEach((l,i)=>{
  const b=document.createElement('button');b.className='letter'+(data.letters.includes(i)?' opened':'');b.type='button';
  b.innerHTML='<span class="envelope" aria-hidden="true"><span>♡</span></span><span class="textpart"><strong></strong><small></small></span><span class="arrow" aria-hidden="true">›</span>';
  b.querySelector('.envelope').style.setProperty('--paper',l.color);b.querySelector('strong').textContent=l.title;b.querySelector('small').textContent=data.letters.includes(i)?'Volver a leer':l.sub;
  b.addEventListener('click',()=>{if(!data.letters.includes(i)){data.letters.push(i);save();b.classList.add('opened');b.querySelector('small').textContent='Volver a leer';updateProgress();}showModal({icon:l.icon,eyebrow:'Una carta para ti',title:l.title,text:l.text});});grid.append(b);
 });updateProgress();
}
function renderGifts(){
 const grid=$('gift-grid');grid.replaceChildren();
 gifts.forEach((g,i)=>{
  const b=document.createElement('button');b.className='gift';b.innerHTML='<span class="gift-icon" aria-hidden="true"></span><strong></strong><small></small>';b.querySelector('.gift-icon').textContent=data.gifts.includes(i)?g.icon:'🎁';b.querySelector('.gift-icon').style.setProperty('--gift-bg',g.color);b.querySelector('strong').textContent=g.title;b.querySelector('small').textContent=data.gifts.includes(i)?'Volver a abrir':'Abrir regalo';
  b.addEventListener('click',()=>{if(!data.gifts.includes(i)){data.gifts.push(i);save();b.querySelector('.gift-icon').textContent=g.icon;b.querySelector('small').textContent='Volver a abrir';updateProgress();}showModal({icon:g.icon,eyebrow:'Un pequeño regalo',title:g.title,text:g.text});});grid.append(b);
 });updateProgress();
}
function updateProgress(){ $('letters-progress').textContent=data.letters.length+'/'+letters.length+' abiertas';$('gifts-progress').textContent=data.gifts.length+'/'+gifts.length+' descubiertos';}
renderLetters();renderGifts();
// Abrir el rincón correspondiente cuando se llega desde la navegación o un enlace.
function openActivity(id) {
 const activity = document.getElementById(id);
 if(activity?.matches('details.activity')) activity.open = true;
}
function expandHash() {
 const id=window.location.hash.slice(1);
 if(id) openActivity(id);
}
document.querySelectorAll('nav a[href^="#"]').forEach(link=>link.addEventListener('click',()=>openActivity(link.hash.slice(1))));
window.addEventListener('hashchange',expandHash);
expandHash();

const flowerTypes=['🌷','🌻','🌼','🌸','🪻','🌺','💐'];
const gardenMessages=['Una pequeña cosa buena acaba de florecer.','Hasta los días nublados pueden tener flores.','Cuida este jardín como cuidas tus momentos.','Cada flor cuenta una historia pequeña.','Qué bonito que hayas guardado este instante.'];
function renderGarden(){
 const plot=$('garden-plot');plot.querySelectorAll('.flower').forEach(x=>x.remove());
 data.flowers.slice(-24).forEach(f=>{
  const el=document.createElement('span');el.className='flower';el.textContent=f.icon;el.style.left=f.x+'%';el.style.bottom=f.y+'%';el.style.zIndex=String(f.z);el.setAttribute('aria-hidden','true');plot.append(el);
 });
 $('garden-count').textContent=data.flowers.length+(data.flowers.length===1?' flor plantada':' flores plantadas');
}
$('plant').addEventListener('click',()=>{
 if(data.flowers.length>=500){toast('¡Tu jardín está lleno de momentos!');return;}
 const n=data.flowers.length;data.flowers.push({icon:flowerTypes[n%flowerTypes.length],x:7+Math.random()*80,y:9+Math.random()*24,z:1+Math.floor(Math.random()*8)});save();renderGarden();$('garden-caption').textContent=gardenMessages[n%gardenMessages.length];
});renderGarden();
const stars=[
 [12,26,'No olvides hacer espacio para aquello que te hace feliz.'],
 [31,15,'Tú también mereces los detalles bonitos que ofreces.'],
 [52,39,'A veces estar aquí, en este instante, es suficiente.'],
 [75,19,'Puedes cambiar de opinión y seguir siendo tú.'],
 [89,52,'Hay cosas buenas que aún no conoces.'],
 [21,72,'No tienes que atravesar cada momento sin compañía.'],
 [65,77,'Que esta noche te encuentre en paz, aunque sea un poquito.'],
 [42,83,'Tu historia no termina en un día difícil.']
];
function renderStars(){
 const sky=$('sky');sky.replaceChildren();
 stars.forEach(([x,y,t],i)=>{const b=document.createElement('button');b.className='star';b.textContent=i%2===0?'✦':'✧';b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label','Descubrir estrella '+(i+1));b.setAttribute('aria-pressed',String(data.stars.includes(i)));
 b.addEventListener('click',()=>{if(!data.stars.includes(i)){data.stars.push(i);save();}b.setAttribute('aria-pressed','true');$('star-note').textContent='✦ '+t;updateStars();});sky.append(b);});updateStars();
}
function updateStars(){$('star-progress').textContent=data.stars.length+' de '+stars.length+' estrellas descubiertas';}
renderStars();
$('reset-progress').addEventListener('click',()=>{
  if(!window.confirm('¿Quieres reiniciar tu progreso? Se eliminarán las marcas de cartas, regalos y estrellas descubiertas, y todas las flores plantadas en este navegador. Tu diario, tema y estado de ánimo se conservarán.')) return;
  data.letters=[]; data.gifts=[]; data.flowers=[]; data.stars=[];
  save();
  renderLetters(); renderGifts(); renderGarden(); renderStars();
  $('garden-caption').textContent='Todo comienza con una semillita.';
  $('star-note').textContent='✦ Cualquier noche tiene su pequeña luz.';
  if(storageOk)toast('Progreso reiniciado. ¡Puedes volver a descubrirlo todo! ♡');
});
const textarea=$('journal-text');
textarea.addEventListener('input',()=>$('journal-count').textContent=textarea.value.length+'/800');
$('journal-form').addEventListener('submit',e=>{
 e.preventDefault();const value=textarea.value.trim();if(!value)return;
 if(data.journal.length>=150){toast('El diario está lleno; elimina un recuerdo para guardar otro.');return;}
 data.journal.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),date:new Date().toISOString(),text:value});save();textarea.value='';$('journal-count').textContent='0/800';renderJournal();if(storageOk)toast('Recuerdo guardado ♡');
});
function renderJournal(){
 const root=$('journal-entries');root.replaceChildren();
 data.journal.forEach(entry=>{const item=document.createElement('article');item.className='entry';const content=document.createElement('div');const date=document.createElement('time');date.dateTime=entry.date;const when=new Date(entry.date);date.textContent=Number.isNaN(+when)?'Recuerdo':dateFull.format(when);const text=document.createElement('p');text.textContent=entry.text;content.append(date,text);const del=document.createElement('button');del.className='delete';del.type='button';del.textContent='×';del.setAttribute('aria-label','Eliminar recuerdo');del.addEventListener('click',()=>{if(window.confirm('¿Eliminar este recuerdo de tu diario?')){data.journal=data.journal.filter(x=>x.id!==entry.id);save();renderJournal();}});item.append(content,del);root.append(item);});
}
renderJournal();
$('hug-button').addEventListener('click',()=>showModal({icon:'🫂',eyebrow:'Un abrazo virtual',title:'Aquí tienes un abrazo.',text:'No importa si hoy ha sido un día bonito o complicado.\n\nEsto no sustituye un abrazo de alguien querido, pero ojalá te recuerde que está bien necesitar cariño, compañía o un ratito de pausa.\n\nCuídate mucho, persona bonita.'}));
function theme() {
 const light=data.theme==='light';document.documentElement.dataset.theme=light?'light':'dark';$('theme-toggle').textContent=light?'☾':'☀';$('theme-toggle').setAttribute('aria-label',light?'Cambiar a modo oscuro':'Cambiar a modo claro');document.querySelector('meta[name="theme-color"]').content=light?'#f9f5eb':'#101621';
}
$('theme-toggle').addEventListener('click',()=>{data.theme=data.theme==='light'?'dark':'light';save();theme();});theme();
let breathTimer=null, breathStart=0;
function resetBreath(done=false) {
 clearInterval(breathTimer);breathTimer=null;$('breath-circle').className='breath-circle';$('breath-time').textContent=done?'00:00':'01:00';$('breath-label').textContent=done?'Gracias por hacer una pausa.':'Sin prisa.';$('breath-description').textContent=done?'Puedes volver cuando quieras.':'No necesitas hacerlo perfectamente. Si te resulta incómodo, puedes detenerte.';$('breath-button').textContent=done?'Repetir pausa':'Comenzar pausa';
}
function tickBreath() {
 const elapsed=Math.floor((Date.now()-breathStart)/1000);
 if(elapsed>=60){resetBreath(true);return;}
 const remaining=60-elapsed;$('breath-time').textContent='00:'+String(remaining).padStart(2,'0');if(remaining===60)$('breath-time').textContent='01:00';
 const inhale=elapsed%10<4;$('breath-label').textContent=inhale?'Inhala suavemente.':'Exhala lentamente.';$('breath-description').textContent='Ajusta el ritmo a lo que resulte cómodo para ti.';$('breath-circle').className='breath-circle '+(inhale?'expand':'contract');
}
$('breath-button').addEventListener('click',()=>{if(breathTimer){resetBreath();return;}breathStart=Date.now();$('breath-button').textContent='Detener pausa';tickBreath();breathTimer=setInterval(tickBreath,200);});
// Ambiente instrumental original, sintetizado localmente; se inicia solo al pulsar el botón.
let audio=null, master=null, audioInterval=null, audioOn=false, chordIndex=0;
const chords=[[130.81,196,261.63,329.63],[110,164.81,261.63,329.63],[87.31,130.81,174.61,261.63],[98,146.83,196,293.66]];
function playChord(){
 if(!audioOn||!audio||!master)return;
 const now=audio.currentTime;const chord=chords[chordIndex++%chords.length];
 chord.forEach((frequency,i)=>{
  const osc=audio.createOscillator();const gain=audio.createGain();osc.type=i===0?'sine':'triangle';osc.frequency.value=frequency;gain.gain.setValueAtTime(0.0001,now+i*.3);gain.gain.exponentialRampToValueAtTime(.035/(i+1),now+2+i*.3);gain.gain.exponentialRampToValueAtTime(.0001,now+8+i*.3);osc.connect(gain);gain.connect(master);osc.start(now+i*.3);osc.stop(now+8.2+i*.3);
 });
}
async function toggleAudio(){
 if(audioOn){audioOn=false;clearInterval(audioInterval);if(master&&audio){master.gain.setTargetAtTime(.0001,audio.currentTime,.1);const old=audio;setTimeout(()=>old.close().catch(()=>{}),350);}audio=null;master=null;}
 else {
  try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('no audio');audio=new AC();await audio.resume();master=audio.createGain();master.gain.value=.55;master.connect(audio.destination);audioOn=true;playChord();audioInterval=setInterval(playChord,7000);}
  catch{audioOn=false;toast('No se pudo iniciar el sonido.');}
 }
 $('sound-toggle').setAttribute('aria-pressed',String(audioOn));$('sound-toggle').setAttribute('aria-label',audioOn?'Silenciar sonido ambiental':'Activar sonido ambiental');if(audioOn)toast('Sonido ambiental activado');
}
$('sound-toggle').addEventListener('click',toggleAudio);
if(!storageOk)toast('El almacenamiento local está deshabilitado.');
})();
