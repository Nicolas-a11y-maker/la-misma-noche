// Reglas de los sellos: las órdenes fijas del Día 1, qué sello pide cada una y cómo queda el turno. Y quién dice cada frase
const UNIDADES=['U-09','CMD-N'],HOY1='1942-03-16';
const TRES=[{id:'MSG-01',sender:'MANDO',unit:'U-09',msg_date:HOY1,f:[16,3],radio_silence_req:false,w:'BAJAR60',k:'SOL'},{id:'MSG-02',sender:'MANDO',unit:'X-99',msg_date:'1942-03-19',f:[19,3],radio_silence_req:false,w:'VIRAR',k:'MAR'},{id:'MSG-03',sender:'MANDO',unit:'CMD-N',msg_date:HOY1,f:[16,3],radio_silence_req:true,w:'HABLAR',k:'RED'}];
// Fecha o unidad que no cuadra: FALSE. Pide silencio de radio: DENIED. Lo demás: TRUE
const debeDe=m=>!UNIDADES.includes(m.unit)||m.msg_date!=(m.hoy||HOY1)?'F':m.radio_silence_req?'D':'T';
const BIEN1={T:[-5,5,0],F:[-5,0,-5],D:[-5,-5,-5]};
// Un turno completo sin tocar la partida: qué debía ser, cuánto cambia y si golpea. stamp: TRUE_ECHO, FALSE_ECHO o DENIED (o su inicial)
function evaluateTurn(msg,stamp,state){const s=stamp[0],debe=debeDe(msg),ok=s==debe,d=ok?BIEN1[debe]:[-10,debe=='T'?-10:0,15],n={};['energia','moral','alerta'].forEach((k,i)=>n[k]=Math.max(0,Math.min(100,state[k]+d[i])));return{ok,hit:!ok,debe,state:n}}
const corteDe=e=>e.moral<=15&&e.alerta<40?'END_PARANOIA':e.alerta<30&&e.energia>20?'END_CLEAN':'END_COMPROMISED';
const FINAL={T:'Era la misma orden. Otra vez 41.',F:'Era un eco de hace un año. Esta vez nadie obedeció.',D:'Mando ya no te necesita. Vienen por el 227.'};
const TURNO={END_CLEAN:'Turno limpio',END_PARANOIA:'Turno con miedo',END_COMPROMISED:'Nos descubrieron'};

// la voz con que se graba cada nombre (voces.py); las frases se sacan del propio juego: narrado() en juego.js
const VOZ={LEIVA:'musico',MOLINA:'molina',PARDO:'pardo',RUIZ:'ruiz',OSORIO:'jefe',VARGAS:'vargas',DIAZ:'diaz',SOTO:'soto',MEDINA:'medina',MANDO:'r6','309':'r5',SOBREVIVIENTE:'mojado',ABRIL:'abril',FLOTA:'r8','':'n'};
