// La guerra detrás de cada misión: contexto, plazo, órdenes que se contradicen, averías en cadena, el parte final y la regla del día siguiente
const GUERRA=['Un convoy con 400 heridos cruza esta noche. Si lo hallan, no llega nadie.','Perdimos tres submarinos este mes. Alguien da nuestra posición por radio.','Sacan a la gente de una ciudad en llamas. La niebla los tapa por poco tiempo.','Un destructor hundió al SUB 088. Ahora nos busca a nosotros.','El enemigo llenó de minas el paso del barco hospital.','Anoche alguien llamó al enemigo desde este submarino.','Se habla de rendición. Unos mandos quieren parar y otros no.'];
// Dos voces y dos salidas: [botón, efecto, qué se cuenta después, quién desconfía]
const CONTRA=[null,
 {a:['MANDO','Apaguen todo y no se muevan.'],b:['FLOTA','Salgan de ahí ahora mismo.'],o:[['Quedarnos quietos',{energia:-10,alerta:-12},'Te quedaste quieto y otro barco pagó. PARDO no te habla.','PARDO'],['Salir ya',{alerta:12,chat:2},'Desobedeciste a Mando y saliste. LEIVA cree que fue por miedo.','LEIVA']]},
 {a:['MANDO','Dejen los botes. Regresen.'],b:['PUERTO','Hay niños en los botes. Ayuden.'],o:[['Dejar los botes',{moral:-14,alerta:-8},'Dejaste los botes. RUIZ no te mira a los ojos.','RUIZ'],['Ayudar',{moral:12,alerta:14},'Sacaste a los niños del agua. PARDO dice que nos vieron por eso.','PARDO']]},
 {a:['MANDO','Guarden los torpedos.'],b:['FLOTA','Disparen todo lo que tengan.'],o:[['Guardarlos',{torp:1,moral:-6},'Guardaste los torpedos. PARDO quería vengar al SUB 088.','PARDO'],['Disparar',{torp:-2,alerta:-12},'Gastaste dos torpedos en la niebla. RUIZ dice que fue por nada.','RUIZ']]},
 {a:['MANDO','Crucen por el norte.'],b:['HOSPITAL','El norte tiene minas. Vengan por el sur.'],o:[['Ir por el norte',{rompe:'bomba',alerta:-6},'Obedeciste a Mando y una mina rozó la bomba. LEIVA te lo había dicho.','LEIVA'],['Ir por el sur',{moral:6,alerta:10},'Creíste en el barco hospital y era verdad. Mando pide explicaciones.','']]},
 {a:['MANDO','Revisen las cosas de todos.'],b:['LEIVA','Si nos revisan, nadie te va a seguir.'],o:[['Revisar',{moral:-12,alerta:-12,chat:2},'Revisaste sus cosas. LEIVA no te lo perdona.','LEIVA'],['Confiar',{moral:12,alerta:10},'No revisaste a nadie. RUIZ duerme con un ojo abierto.','RUIZ']]},
 {a:['MANDO','La guerra sigue. Hundan todo.'],b:['FLOTA','Se firmó la paz. No disparen.'],o:[['Seguir la guerra',{torp:2,moral:-12},'Seguiste en guerra. LEIVA guardó su gorra en un cajón.','LEIVA'],['No disparar',{moral:12,alerta:-8},'Bajaste las armas antes que nadie. Mando no lo va a olvidar.','']]}];
const REGLAS={silencio:'silencio de radio. El PING hace el triple de ruido.',apuro:'menos tiempo para cada misión.',repuestos:'faltan repuestos. Mejorar cuesta 2 más.',doble:'doble guardia. Nadie puede dormir.',luz:'ahorro de luz. La energía carga a la mitad.',premio:'doble ración. El café rinde el doble.'};
const SELLADO={validoT:'La orden era real: el convoy pasó completo.',validoF:'La orden era real y la ignoraste. El convoy no llegó.',validoD:'Negaste una orden real. Mando te buscó toda la noche.',desfaseT:'Obedeciste una orden vieja y caíste en medio de ellos.',desfaseF:'Nadie cayó en la orden vieja.',desfaseD:'Contestaste una orden vieja. Ahora conocen tu clave.',trampaT:'La orden era de ellos. Los llevaste hasta los tuyos.',trampaF:'No caíste en la trampa, pero siguen ahí arriba.',trampaD:'Descubriste la trampa. Bombardearon agua vacía.'};
const parte0=v=>{const n=(x,b)=>Number.isInteger(x)?clamp(x,0,b):0;return{g:n(v?.g,9),t:n(v?.t,1),c:n(v?.c,2),h:n(v?.h,9),k:n(v?.k,1)}},rige=k=>S.b.regla==k;

/* ---------- El plazo: la ventana para hacer el trabajo ---------- */
const MINUTO={orden:170,sintonia:80,morse:70,combate:110,averia:80,fuego:45,trato:40,contra:45};
const plazo=()=>Math.round((40+(S.d?0:240)+plan(S.n,S.d).reduce((s,t)=>s+MINUTO[t],0))*(rige('apuro')?.75:1)),hora=s=>(s=Math.ceil(s),(s/60|0)+':'+String(s%60).padStart(2,'0'));
const corre=()=>S.mode=='juego'&&S.tut==null&&!acto&&!S.inf&&S.b.reloj>0&&(S.st=='sub'&&S.k>0&&tarea()!='base'||S.st=='mesa');
function pasoReloj(dt){if(!corre()||!$('cuadro').hidden)return;const o=S.b.reloj;S.b.reloj=Math.max(0,o-dt);for(const s of[60,20])if(o>s&&S.b.reloj<=s){marca(s==60?'QUEDA UN MINUTO':'QUEDAN 20 SEGUNDOS');tagT=2;snd.sirena(0)}if(!S.b.reloj){S.b.p.t=1;S.e.alerta=Math.min(92,S.e.alerta+22);suma('moral',-6);snd.grave();marca('SE ACABO EL TIEMPO');tagT=2.4;pone('Llegamos tarde. Ya nos buscan.',3,'mal')}}
const drawReloj=(x,y)=>{if(!(S.b.reloj>0)||!corre()&&S.st!='ev'&&S.st!='llega')return;const t=hora(S.b.reloj),m=S.b.reloj<30;R(x,y,tw(t)+7,11,m&&T%.6<.3?'#c8385a':'#0d0916b0');txt(t,x+4,y+2,m?'#fff0e0':'#ffc27a')};

/* ---------- Dos mandos a la vez ---------- */
function contra(){const c=CONTRA[S.d],id=S.con=(S.con||0)+1;S.pan=null;const d=habla(c.a[1]);setTimeout(()=>{if(S.con==id&&!$('cuadro').hidden)habla(c.b[1])},d*1000+250);
 cuadro('Dos órdenes a la vez',`${c.a[0]}: «${c.a[1]}» ${c.b[0]}: «${c.b[1]}»`,c.o.map(([t,f],i)=>[t,()=>{S.con++;calla();S.b.p.c=i+1;aplica(f);snd.sello();if(f.rompe)golpeT=T;hecho();pone('Hecho. Alguien no va a estar de acuerdo.',2.6)}]))}

/* ---------- Averías en cadena ---------- */
let cad=0;function cadena(dt){const b=S.b;if(!b.rota.length||b.rota.length>2||b.p.k||S.k<1){cad=0;return}if((cad+=dt)<50)return;cad=0;b.p.k=1;const k=['motor','bomba','tubos'].find(k=>!roto(k));b.rota.push(k);golpeT=T;shake=.6;snd.boom(0);marca('OTRA AVERIA');tagT=1.8;pone(`La falla pasó a otro lado: ${SIST[k][0].toLowerCase()}.`,3,'mal');guarda()}
// Un golpe que entra: parche nuevo y alguien herido
function herida(){const b=S.b;golpeT=T;if(S.tut!=null)return;b.p.g++;b.cic=Math.min(9,b.cic+1);b.her=NOMBRES[(S.d+b.p.g)%3];if(b.preso==b.her)b.her=NOMBRES.find(n=>n!=b.preso)}

/* ---------- El parte: qué pasó, quién desconfía, qué quedó dañado y qué cambia mañana ---------- */
function parte(){const b=S.b,p=b.p,E=S.e,l=S.log.at(-1),bien=bienHoy(S.d),q=[];S.turno=TURNO[corteDe(E)];if(l)q.push(dichoSello(S.d));const c=p.c&&CONTRA[S.d]?.o[p.c-1];b.desc=p.h?'PARDO':c?.[3]||(p.g?'RUIZ':'');if(b.preso==b.desc)b.desc='';
 if(p.h)q.push('Hundiste un barco hospital y PARDO no lo olvida.');else if(c)q.push(c[2]);else q.push(!bien?'El comandante pidió tu expediente.':b.desc?'RUIZ dice que arriesgas el barco.':'La tripulación confía en ti.');
 const ro=b.rota.map(k=>SIST[k][0].toLowerCase()),d=[p.t&&'Llegaste tarde.',p.g&&`${b.her} salió herido y el casco lleva parche nuevo.`,ro.length&&'Sigue roto: '+ro.join(', ')+'.'].filter(Boolean);q.push(d.length?d.join(' '):'El barco volvió entero.');if(!p.g)b.her='';
 const r=[(p.t||!bien)&&'apuro',(E.alerta>55||p.g)&&'silencio',ro.length&&'repuestos',E.energia<45&&'luz',E.moral<45&&'doble',['premio','luz','silencio','doble','repuestos','premio','luz'][S.d],'premio','silencio'].filter(k=>k&&k!=b.regla);b.regla=r[0];if(S.d<DIAS.length-1)q.push('Mañana: '+REGLAS[b.regla]);b.p=parte0();b.reloj=0;return q.join(' ')}
