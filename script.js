// Edita los títulos, textos y archivos de cada día aquí abajo.
// Guarda fotos, videos y audios dentro de la carpeta media/.
const surprises = [
 {title:'Un comienzo bonito',type:'text',text:'Quería empezar este calendario diciéndote lo feliz que me hace tenerte en mi vida por el momento no es el que desesas pero en un futuro no muy lejano lo tendras Te Amo mucho Mi amor att: Joshua. ❤️'},
 {title:'Una foto nuestra',type:'image',file:'Foto1.jpg',text:'esta es una de mis fotos favoritas junto a ti, te he conocido tanto q se que apesar de cómo puedo llegar a ser de jodoncito siempre me vas a saber tratar te prometo que ante toda situación que podamos llegar a pasar me has enseñado cosas que aunque yo las viera como bobadas tú me muestras q es mejor siempre estar hablando y no dejar q las cosas se resuelvan “solas” te quiero decir que te amo demasiado, sé que no te he pedido q seas mi novia oficialmente y quiero que sepas que eso prontamente va a cambiar, mi papá, mi mamá y mi hermano se que te van a recibir con las mejores actitudes, eres una niña de la cual siempre me pone orgulloso tenerte en mi vida, gracias por tenerme paciencia y siempre te amaré.'},
 {title:'Carta #1',type:'text',text:'Hola, amorcito de mi vida. ❤️ En estas cartas quiero decirte lo mucho que te amo, lo feliz que soy estando a tu lado y lo bonito que se siente compartir cada día contigo. Aunque no nos veamos todos los días, quiero que sepas que en mi corazoncito siempre estás presente, que constantemente estoy pensando en ti, en tus besos, en tus cariños y en cada uno de esos momentos tan lindos que compartimos. No importa cuánto tiempo pase sin verte, siempre encuentro una razón para extrañarte y desear tenerte cerquita. Quisiera también decirte lo orgulloso que estoy de ti y lo enamorado que me tienes. Cada día que pasa encuentro algo nuevo que me hace quererte todavía más. Estoy muy orgulloso de la niña que eres, de todo lo que has logrado y de todo lo que has dejado atrás. Terminaste una etapa tan importante como el colegio, demostrando que eres una niña capaz de cumplir todas sus metas, que siempre está pendiente de sus cosas y que, cuando se propone algo, puede conseguirlo. Ahora viene una etapa nueva, la universidad, con esa carrera que tanto te gusta y que tanto quieres estudiar. Sé lo importante que será para ti y lo atenta que debes estar con cada cosa que hagas. Por eso Débora te quiere dar el lapicero que graba JAJAJAJA. Espero que esta nueva etapa esté llena de cosas bonitas, aprendizajes y muchísimos logros, porque de verdad deseo verte cumplir cada uno de tus sueños y estar ahí para celebrar contigo cada pequeño y gran logro.También estoy muy orgulloso de lo cariñosa que eres, de cómo tratas a tu familia, a tus amigos y a tu hermanito. Me encanta esa forma tan bonita que tienes de demostrarles cariño a las personas que quieres. Me encanta verte feliz, verte reír y saber que, incluso cuando los pelaos te están molestando, siempre encuentras la manera de estar contenta JAJAJA. Me encanta cada pequeño detalle de tu personalidad, hasta lo copiona que puedes llegar a ser en los exámenes de física. Quiero que nunca dudes de lo especial que eres para mí. Me haces muy feliz con cosas tan sencillas como un mensajito, una llamada, un beso o simplemente compartir un ratito contigo. No sabes lo mucho que valoro cada momento a tu lado y lo agradecido que estoy de tener a una persona tan bonita en mi vida. Espero poder seguir acompañándote en cada etapa, apoyarte cuando las cosas se pongan difíciles y recordarte siempre lo capaz y maravillosa que eres. Créeme que estos detalles, aunque por ahora no haya podido darte uno de verdad, los hago con muchísimo amor. Espero que algún día pueda darte ese detalle que tanto te mereces y muchísimas cosas más, porque si algo tengo claro es que me encanta verte feliz y poder hacerte sentir lo amada que eres. Te amo muchísimo, mi vida hermosa. Nunca olvides lo orgulloso que estoy de ti y lo feliz que me hace tenerte en mi vida. ❤️ Att: Tu bebé.'},
 {title:'Una canción',type:'audio',file:'Feliz me siento letra - Gunda Merced (Salsa Fever) (Frases en Salsa)(mp3j.cc).mp3',text:'Esta canción no se que dia la escuche y me encanto tanto porque habla de una persona la cual esta enamorado de su enaomrada y creeme que me senti muy identificado y ahora la escucho y en cada momento siempre pienso en ti.'},
 {title:'Un recuerdo en video',type:'video',file:'media/video1.mp4',text:'Un pedacito de nosotros.'},
 {title:'Un mensajito',type:'text',text:'Espero que hoy te acuerdes de lo increíble y especial que eres.'},
 {title:'Una foto que adoro',type:'image',file:'media/foto2.jpg',text:'Esta foto tiene un lugar especial en mi corazón.'},
 {title:'Un audio mío',type:'audio',file:'media/audio1.mp3',text:'Escúchame cuando quieras sentirme cerquita.'},
 {title:'Razón #1',type:'text',text:'Me encanta tu forma de hacer que hasta los días normales sean especiales.'},
 {title:'Nuestro video',type:'video',file:'media/video2.mp4',text:'❤️'},
 {title:'Carta #2',type:'text',text:'Escribe otra carta aquí: algo que agradezcas, un recuerdo o una promesa.'},
 {title:'Una fotico',type:'image',file:'media/foto3.jpg',text:'Otro recuerdo para guardar.'},
 {title:'Razón #2',type:'text',text:'Me encanta poder ser yo mismo contigo.'},
 {title:'Una canción para nosotros',type:'audio',file:'media/cancion2.mp3',text:'❤️'},
 {title:'Un video especial',type:'video',file:'media/video3.mp4',text:'Lo guardaré siempre.'},
 {title:'Carta #3',type:'text',text:'Una carta para recordarte lo mucho que te amo.'},
 {title:'Foto sorpresa',type:'image',file:'media/foto4.jpg',text:'¿Te acuerdas de este día?'},
 {title:'Razón #3',type:'text',text:'Tu sonrisa es de mis cosas favoritas en el mundo.'},
 {title:'Un audio',type:'audio',file:'media/audio2.mp3',text:'Un audio para ti.'},
 {title:'Un recuerdo',type:'image',file:'media/foto5.jpg',text:'Me gustaría repetir este momento mil veces.'},
 {title:'Carta #4',type:'text',text:'Ya casi llega Navidad, pero mi regalo favorito sigue siendo compartir momentos contigo.'},
 {title:'Video',type:'video',file:'media/video4.mp4',text:'Un recuerdo nuestro.'},
 {title:'Casi Navidad',type:'text',text:'Gracias por acompañarme, por quererme y por crear recuerdos conmigo. ❤️'},
 {title:'Feliz Navidad ❤️',type:'text',text:'Feliz Navidad, mi amor. Espero que este pequeño calendario te haya hecho sonreír. Te quiero muchísimo y deseo que sigamos creando recuerdos, riéndonos y acompañándonos. ❤️'}
];

const calendar=document.getElementById('calendar'),modal=document.getElementById('modal');
const today=new Date();
// Para probar todos los días antes de diciembre, cambia PREVIEW a true. En diciembre,
// las puertas se abren según el día del mes. Fuera de diciembre se muestran cerradas.
const PREVIEW=false;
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
