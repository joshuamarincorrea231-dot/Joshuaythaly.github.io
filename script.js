// Edita los títulos, textos y archivos de cada día aquí abajo.
// Guarda fotos, videos y audios dentro de la carpeta media/.
const surprises = [
 {title:'Un comienzo bonito',type:'text',text:'Quería empezar este calendario diciéndote lo feliz que me hace tenerte en mi vida por el momento no es el que desesas pero en un futuro no muy lejano lo tendras Te Amo mucho Mi amor att: Joshua. ❤️'},
 {title:'Una foto nuestra',type:'image',file:'Foto1.jpg',text:'esta es una de mis fotos favoritas junto a ti, te he conocido tanto q se que apesar de cómo puedo llegar a ser de jodoncito siempre me vas a saber tratar te prometo que ante toda situación que podamos llegar a pasar me has enseñado cosas que aunque yo las viera como bobadas tú me muestras q es mejor siempre estar hablando y no dejar q las cosas se resuelvan “solas” te quiero decir que te amo demasiado, sé que no te he pedido q seas mi novia oficialmente y quiero que sepas que eso prontamente va a cambiar, mi papá, mi mamá y mi hermano se que te van a recibir con las mejores actitudes, eres una niña de la cual siempre me pone orgulloso tenerte en mi vida, gracias por tenerme paciencia y siempre te amaré.'},
 {title:'Carta #1',type:'text',text:'Hola, amorcito de mi vida. ❤️ En estas cartas quiero decirte lo mucho que te amo, lo feliz que soy estando a tu lado y lo bonito que se siente compartir cada día contigo. Aunque no nos veamos todos los días, quiero que sepas que en mi corazoncito siempre estás presente, que constantemente estoy pensando en ti, en tus besos, en tus cariños y en cada uno de esos momentos tan lindos que compartimos. No importa cuánto tiempo pase sin verte, siempre encuentro una razón para extrañarte y desear tenerte cerquita. Quisiera también decirte lo orgulloso que estoy de ti y lo enamorado que me tienes. Cada día que pasa encuentro algo nuevo que me hace quererte todavía más. Estoy muy orgulloso de la niña que eres, de todo lo que has logrado y de todo lo que has dejado atrás. Terminaste una etapa tan importante como el colegio, demostrando que eres una niña capaz de cumplir todas sus metas, que siempre está pendiente de sus cosas y que, cuando se propone algo, puede conseguirlo. Ahora viene una etapa nueva, la universidad, con esa carrera que tanto te gusta y que tanto quieres estudiar. Sé lo importante que será para ti y lo atenta que debes estar con cada cosa que hagas. Por eso Débora te quiere dar el lapicero que graba JAJAJAJA. Espero que esta nueva etapa esté llena de cosas bonitas, aprendizajes y muchísimos logros, porque de verdad deseo verte cumplir cada uno de tus sueños y estar ahí para celebrar contigo cada pequeño y gran logro.También estoy muy orgulloso de lo cariñosa que eres, de cómo tratas a tu familia, a tus amigos y a tu hermanito. Me encanta esa forma tan bonita que tienes de demostrarles cariño a las personas que quieres. Me encanta verte feliz, verte reír y saber que, incluso cuando los pelaos te están molestando, siempre encuentras la manera de estar contenta JAJAJA. Me encanta cada pequeño detalle de tu personalidad, hasta lo copiona que puedes llegar a ser en los exámenes de física. Quiero que nunca dudes de lo especial que eres para mí. Me haces muy feliz con cosas tan sencillas como un mensajito, una llamada, un beso o simplemente compartir un ratito contigo. No sabes lo mucho que valoro cada momento a tu lado y lo agradecido que estoy de tener a una persona tan bonita en mi vida. Espero poder seguir acompañándote en cada etapa, apoyarte cuando las cosas se pongan difíciles y recordarte siempre lo capaz y maravillosa que eres. Créeme que estos detalles, aunque por ahora no haya podido darte uno de verdad, los hago con muchísimo amor. Espero que algún día pueda darte ese detalle que tanto te mereces y muchísimas cosas más, porque si algo tengo claro es que me encanta verte feliz y poder hacerte sentir lo amada que eres. Te amo muchísimo, mi vida hermosa. Nunca olvides lo orgulloso que estoy de ti y lo feliz que me hace tenerte en mi vida. ❤️ Att: Tu bebé.'},
 {title:'Una canción',type:'audio',file:'Lalo Ebratt, Trapical - Mocca.mp3',text:'Una cancion q me recuerda mucho a ti pq alguien para grabando tiktoks connnnn ella y no la quiere soltar, capaz el Lalo Ebratt volvio a comer pq youtube le pago otra vez, te amo mi "tutututu me encantas mas q el chocolate tas pasaaa"'},
 {title:'Un recuerdo en video',type:'video',file:'besandola .mp4',text:'Un pedacito de nosotros.'},
 {title:'Un Pequeño Cupon Que Te Hace Falta',type:'image',file:'cupon-de-abrazos-.jpg'},
 {title:'Una foto que adoro',type:'image',file:'Foto2.jpg',text:'Esta foto tiene un lugar especial en mi corazón y tambien en mi mente JAJAJAJA.'},
 {title:'Un audio mío',type:'audio',file:'Para-mi-bebe.mp3',text:'Escúchame cuando quieras sentirme amada osea siempre AAJAJ t amuu.'},
 {title:'Razónes Para Estar Dia A Dia Contigo',type:'image',file:'matchaaa.jpeg',text:'Me encanta estar contigo, porque simplemente a tu lado soy feliz. Eres esa niña tan hermosa que, a pesar de cualquier cosa que pase o de lo difícil que se pueda poner el día, siempre encuentra la manera de reírse. Me encanta lo risueña que eres, porque esa sonrisa tuya tiene algo que hace que todo se sienta mejor. Aunque a veces seas un poquito reservada o sequita JAJAJA, yo sé lo amorosa que puedes llegar a ser y lo bonito que es cuando me demuestras todo ese cariño. Amo tus besitos, tus caricias, tus abrazos y cada cosita que haces conmigo, porque hasta los detalles más pequeños tuyos significan muchísimo para mí. Quiero que siempre tengas presente que mi amor por ti no se queda solamente en palabras, porque me gusta demostrártelo de todas las maneras posibles, ya sea con un detallito, una cartita o cualquier cosita que pueda hacer para sacarte una sonrisa. Siempre voy a buscar la manera de hacerte sentir querida y de cuidar esto tan bonito que tenemos. Me encanta cada salida contigo, cada momento que compartimos, cada risa y hasta esas pqñas rabiecitas que a veces agarras conmigo JAJAJA. Porque al final todo hace parte de nosotros y de lo que vamos construyendo juntos. Cada experiencia, por pequeña que sea, me gusta vivirla contigo. Y bueno, aunque hoy probamos ese matcha que sinceramente no me gustó para nada, yo digo que mejor hubiéramos comprado un nevado de chocolate JAJAJA. Pero bueno, hasta esos pequeños planes que no salen como esperamos me encanta compartirlos contigo. ¿Qué más me encanta de ti? JMMMM, la verdad es que podría pasarme muchísimo tiempo escribiendo sobre todas las cositas que me gustan de ti, pero creo que nunca terminaría. Me encanta tu forma de ser, tu personalidad, tus ocurrencias, tu manera de reírte, cómo me tratas y hasta esas pequeñas cositas que quizás tú ni notas, pero que yo sí. Sé que nadie es perfecto y que todos tenemos nuestras cositas, pero eso no cambia absolutamente nada de lo que siento por ti. Al contrario, quiero seguir conociéndote, aprendiendo de ti y descubriendo cada día algo nuevo que me haga quererte todavía más. Simplemente me encantas tú, con todo lo que eres, y espero poder seguir demostrándote lo mucho que te amo en cada oportunidad que tenga. ❤️.'},
 {title:'Nuestro video',type:'video',file:'WhatsApp Video 2026-12-02 at 6.04.04 PM.mp4',text:'el primer video que te hice para q veas q te amo mucho ❤️'},
 {title:'Carta #2',type:'text',text:'Hola, mi niña hermosa. ❤️ Quería hacer este espacio pa’ decirte algo que ojalá nunca se te olvide: estoy demasiado orgulloso de ti. Y no solo por lo grande que has logrado, sino por cada esfuerzo chiquito que haces todos los días, por cómo vas creciendo y por esa fuerza tan bonita que tienes pa’ seguir adelante incluso cuando las cosas se ponen pesadas. Me encanta verte cumplir tus metas y ver todo lo que eres capaz de hacer. A veces quisiera que te vieras como yo te veo, pa’ que entendieras lo increíble que eres y lo afortunado que me siento de tenerte conmigo. Quiero que sepas que te admiro un montón. Me alegra y me enorgullece que hayas cerrado una etapa tan importante y que ya estés lista pa’ arrancar otra llena de retos, cosas nuevas por aprender y oportunidades. Yo sé que en la universidad van a haber días buenos, días pesados, estrés y seguro mil quejas JAJAJAJA, pero tú tienes todo pa’ sacar eso adelante. Nunca dudes de lo inteligente que eres ni de lo lejos que puedes llegar. Aquí voy a estar siempre, celebrando tus triunfos, acompañándote en los días difíciles y recordándote lo valiosa que eres cuando se te pase. Y hablando de detalles, este calendario de adviento para mí significa mucho. Capaz pa’ ti son solo cartitas, fotos, canciones, videos o cositas, pero detrás de cada cosa hay tiempo, cariño y muchas ganas de sacarte una sonrisa. Quería buscarte una forma distinta de mostrarte cuánto te quiero, regalarte un pedacito de nosotros cada día y hacerte sentir especial aunque no estemos pegados todo el tiempo. Puede que no sea el regalo más gigante del mundo, pero está hecho de corazón. Si algo quiero que tengas claro es que a mí me nace hacer cositas por ti. No por obligación, sino porque me gusta verte bien y porque contigo siempre me dan ganas de inventar algo bonito. Así como me puse a armar este calendariocito, quiero seguir teniendo ideas, detalles, sorpresas y formas de mostrarte que por ti vale la pena esforzarse. Nunca creas que tienes que conformarte con sentirte querida a ratos. A mí me gusta demostrártelo en los detalles chiquitos, en lo que te digo, en el tiempo que te doy y en cada cosa que pienso pa’ ti. Te amo un montón, mi amor. Y aunque a veces sea un jodón, te moleste por bobadas o te haga renegar JAJAJAJA, nunca dudes de lo importante que eres pa’ mí. Me encanta tu risa, tus ocurrencias, tus cariños, tus enojos y hasta esas cositas mínimas que ni te das cuenta, pero que a mí me hacen quererte más cada día. Quiero verte cumplir lo que sueñas, verte graduarte, celebrar tus logros, conocer lugares nuevos juntos y armar recuerdos que después miremos y digamos «JAJAJAJA, ¿te acuerdas de esto?». Quiero estar ahí en lo que venga, y que sepas que no tienes que tenerlo todo resuelto ya pa’ sentirte orgullosa. Estás creciendo y armando tu camino, y eso ya es un montón. Gracias por dejarme estar en tu vida, por tu paciencia, por tus cariños y por dejarme conocerte así de bonito. Ojalá este calendario te haya mostrado aunque sea un poquito de lo que siento, y que cada vez que abras algo ahí te acuerdes de que hay alguien que te ama mucho y que siempre busca cómo hacerte sonreír. Nunca dejes de creer en ti, mi niña. Yo creo en ti con los ojos cerrados, en lo que sabes hacer, en tus sueños y en la mujer tan bacana que vas a ser. Estoy orgulloso de ti hoy, de quién eres y de todo lo que viene. TE AMO MUCHÍSIMO, MI VIDA. ❤️ Y tenlo por seguro: todavía me faltan un montón de cartitas, sorpresas, locuras y detalles por inventar pa’ ti. Esto es apenas un abrebocas de todo lo bonito que quiero vivir contigo. Att: Tu bebé, el que está perdidamente enamorado de ti. ❤️.'},
 {title:'Una fotico',type:'image',file:'Fotos-juntos-s.jpg',text:'Un pqño collage q hice donde salimos ambos, me encantoooo .'},
 {title:'Retoooo',type:'text',text:'te reto a que me mandes un video diciendo lo mucho que me amas y cantando el pollito pío.'},
 {title:'Una canción para nosotros',type:'audio',file:'Feliz me siento letra - Gunda Merced (Salsa Fever) (Frases en Salsa)(mp3j.cc).mp3',text:'Esta canción no se que dia la escuche y me encanto tanto porque habla de una persona la cual esta enamorado de su enaomrada y creeme que me senti muy identificado y ahora la escucho y en cada momento siempre pienso en ti.❤️'},
 {title:'Un video especial',type:'video',file:'ezyZip.mp4',text:'Cada dia contigo, me doy cuenta que te amo mas y mas cada momento q comparto contigo es muy especial, verte reir me pone demasiado contento puesto a que se que cada dia q estoy contigo lo puedes pasar bien, que cada acto que hago por bien es bien aceptado por ti con esa sonrisa que me encanta, verte compartir momentos conmigo cada dia que podemos salir o hasta haciendo planes en la casa me encantan no me importan si sea lo mas basico de esta vida quiero que sepass que mientras este junto a ti cualquier cosa sera unica, este diciembre es primera vez que lo comparto asi, he visto que contigo puedo salir de mi zona de conford y seras con la unica niña que vivire mis diciembres. Te amo mi reina'},
 {title:'Top 5 Cosas Que Me Encantan De Ti',type:'text',text:'1) tu sonrisa 2) tus cachetes 3)tus labios 4) tu carisma 5) lo hermosa que eres.'},
 {title:'Foto sorpresa',type:'image',file:'WhatsApp-Image-2026-12-02-at-5.55.48-PM (1).jpg',text:'¿Te acuerdas de este día que alguiennnn llamada thaliana se daño el regalo?'},
 {title:'Lista De Sueños Contigo',type:'text',text:'una lista de sueños juntos 1) viajar 2) tener un hijito  3) vivir por allá en el monte NAKAKAKAK 4) poder regalarte tu jorgueeee 5) amarte siempre'},
 {title:'Un Pequeño Regalo Para Ti',type:'image',file:'cupon-de-los-50mil.jpg',text:'Un pequeño regalo de lo que te mereces mi amor, escribeme y te los transfiero.'},
 {title:'Un recuerdo',type:'image',file:'recuerdoo.jpg',text:'Me gustaría repetir este momento mil veces y se que prontoo vendran mas JAJAJA.'},
 {title:'Cartita ',type:'text',text:'Ya casi llega Navidad, pero mi regalo favorito sigue siendo compartir momentos contigo.'},
 {title:'Video',type:'video',file:'WhatsApp Video 2026-12-02 at 6.06.43 PM.mp4',text:'Un recuerdo donde alguien dijo que no me iba a dar el beso pq la estaba grabando.'},
 {title:'Casi Navidad',type:'text',text:'Gracias por acompañarme, por quererme y por crear recuerdos conmigo. ❤️'},
 {title:'Feliz Navidad Y Cupon De Regalo De Navidad❤️',type:'image',file:'Regalo-de-navidad.jpg',text:'Feliz Navidad, mi amor. Espero que este pequeño calendario te haya hecho sonreír. Te quiero muchísimo y deseo que sigamos creando recuerdos, riéndonos, acompañándonos y te dejo un pqñoo cuponcito para el regalo que te planee para este dia especial. ❤️'}
];

const calendar=document.getElementById('calendar'),modal=document.getElementById('modal');
const welcomeScreen=document.getElementById('welcomeScreen'),mainCalendar=document.getElementById('mainCalendar'),enterCalendarBtn=document.getElementById('enterCalendarBtn');
const today=new Date();
const PREVIEW=false;

if(enterCalendarBtn&&welcomeScreen&&mainCalendar){
 enterCalendarBtn.addEventListener('click',()=>{
  welcomeScreen.classList.add('hidden');
  mainCalendar.classList.remove('hidden');
  window.scrollTo({top:0,behavior:'instant'});
 });
}

for(let day=1;day<=24;day++){
 const btn=document.createElement('button');btn.className='door';btn.textContent=day;
 const unlocked=PREVIEW||(today.getMonth()===11&&today.getDate()>=day);
 if(!unlocked){btn.classList.add('locked');btn.textContent='🔒';btn.title='Esta sorpresa se abre el '+day+' de diciembre';}
 else {btn.addEventListener('click',()=>openDay(day));}
 calendar.appendChild(btn);
}

function openDay(day){
 const s=surprises[day-1];document.getElementById('dayLabel').textContent=`DÍA ${day} · DICIEMBRE`;
 document.getElementById('title').textContent=s.title;const c=document.getElementById('content');c.innerHTML='';
 if(s.type==='text'){const p=document.createElement('p');p.textContent=s.text;c.appendChild(p)}
 if(s.type==='image'){const img=document.createElement('img');img.src=s.file;img.alt='Recuerdo';c.appendChild(img);if(s.text){const p=document.createElement('p');p.textContent=s.text;c.appendChild(p)}}
 if(s.type==='audio'){const a=document.createElement('audio');a.controls=true;a.src=s.file;c.appendChild(a);const p=document.createElement('p');p.textContent=s.text;c.appendChild(p)}
 if(s.type==='video'){const v=document.createElement('video');v.controls=true;v.src=s.file;c.appendChild(v);const p=document.createElement('p');p.textContent=s.text;c.appendChild(p)}
 modal.classList.remove('hidden');
}

document.getElementById('close').addEventListener('click',()=>modal.classList.add('hidden'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.add('hidden')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.add('hidden')});

// --- Contador Regresivo ---
function actualizarContadorSiguienteDia(){
 const ahora=new Date();
 const manana=new Date(ahora);
 manana.setDate(ahora.getDate()+1);
 manana.setHours(0,0,0,0);
 const diferencia=manana-ahora;
 const h=String(Math.floor((diferencia/(1000*60*60))%24)).padStart(2,'0');
 const m=String(Math.floor((diferencia/(1000*60))%60)).padStart(2,'0');
 const s=String(Math.floor((diferencia/1000)%60)).padStart(2,'0');
 const el=document.getElementById('countdown');
 if(el){el.innerText=`🔒 Falta ${h}h ${m}m ${s}s para la siguiente sorpresa`;}
}
setInterval(actualizarContadorSiguienteDia,1000);
actualizarContadorSiguienteDia();

// --- Efecto Nieve Cayendo (Canvas) ---
const canvas = document.getElementById('snowCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const numFlakes = 45;
  const flakes = Array.from({ length: numFlakes }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.5 + 0.8,
    speedY: Math.random() * 0.8 + 0.3,
    speedX: Math.random() * 0.4 - 0.2,
    opacity: Math.random() * 0.5 + 0.3
  }));

  function renderSnow() {
    ctx.clearRect(0, 0, width, height);
    flakes.forEach(f => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(184, 125, 40, ${f.opacity * 0.55})`;
      ctx.fill();

      f.y += f.speedY;
      f.x += f.speedX;

      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;
    });
    requestAnimationFrame(renderSnow);
  }
  renderSnow();
}
