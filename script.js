// Edita los títulos, textos y archivos de cada día aquí abajo.
// Guarda fotos, videos y audios dentro de la carpeta media/.
const surprises = [
 {title:'Un comienzo bonito',type:'text',text:'Quería empezar este calendario diciéndote lo feliz que me hace tenerte en mi vida por el momento no es el que desesas pero en un futuro no muy lejano lo tendras Te Amo mucho Mi amor att: Joshua. ❤️'},
 {title:'Una foto nuestra',type:'image',file:'Foto1.jpg',text:'esta es una de mis fotos favoritas junto a ti, te he conocido tanto q se que apesar de cómo puedo llegar a ser de jodoncito siempre me vas a saber tratar te prometo que ante toda situación que podamos llegar a pasar me has enseñado cosas que aunque yo las viera como bobadas tú me muestras q es mejor siempre estar hablando y no dejar q las cosas se resuelvan “solas” te quiero decir que te amo demasiado, sé que no te he pedido q seas mi novia oficialmente y quiero que sepas que eso prontamente va a cambiar, mi papá, mi mamá y mi hermano se que te van a recibir con las mejores actitudes, eres una niña de la cual siempre me pone orgulloso tenerte en mi vida, gracias por tenerme paciencia y siempre te amaré.'},
 {title:'Carta #1',type:'text',text:'Mi amor,\n\n(Escribe aquí tu carta, sin prisa. Puedes separar párrafos.)\n\nTe quiero muchísimo. ❤️'},
 {title:'Una canción',type:'audio',file:'Feliz me siento letra - Gunda Merced (Salsa Fever) (Frases en Salsa)(mp3j.cc).mp3',text:'Esta canción me hace pensar en ti.'},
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
