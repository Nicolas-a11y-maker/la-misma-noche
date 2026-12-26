// El submarino por dentro: se camina de un puesto a otro. Usa lo que define index.html; naves() se llama antes de medir la pantalla
let ABORDO=1; // la prueba lo apaga para jugar solo el escritorio
const aBordoVa=()=>!S.inf&&ABORDO;
const NW=520,NH=190,PISO=[98,162],ESCALAS=[152,362];
const PUESTO={literas:[95,0,'LITERAS'],radio:[208,0,'RADIO'],timon:[312,0,'TIMON'],artilleria:[425,0,'ARTILLERIA'],maquinaria:[112,1,'MAQUINARIA'],cocina:[305,1,'COCINA'],bodega:[415,1,'BODEGA']};
const OFICIO={RUIZ:'maquinaria',PARDO:'artilleria',LEIVA:'timon'},NOMBRES=Object.keys(OFICIO);
const SIST={motor:['Motor','más rápido'],casco:['Casco','aguanta un golpe más'],tubos:['Tubos','recarga antes, 2 torpedos más'],bomba:['Bomba','saca el agua antes']},COSTO=[3,5,8];
// Lo que pasa cada día; al final siempre se vuelve a la base
const PLAN0=[['orden','averia'],['sintonia','orden','combate'],['trato','morse','fuego','orden'],['combate','orden','averia'],['sintonia','trato','orden','combate'],['fuego','morse','orden','trato'],['combate','averia','orden']];
function plan(n,d){if(!n)return PLAN0[d];const{az,mez}=azar(n*61+d*19+5),l=mez(['sintonia','morse','combate','averia','fuego','trato']).slice(0,2+(az()*2|0));l.splice(az()*(l.length+1)|0,0,'orden');return l}
const tarea=()=>plan(S.n,S.d)[S.k]||'base',LLAMA={orden:['radio','Llegó una orden. Ve a la RADIO.'],sintonia:['radio','Hay una voz perdida. Ve a la RADIO.'],morse:['radio','Alguien manda morse. Ve a la RADIO.'],combate:['artilleria','¡Barcos arriba! Ve a ARTILLERIA.'],averia:['maquinaria','Algo se rompió. Ve a MAQUINARIA.'],base:['timon','Misión cumplida. Ve al TIMON para volver a la base.']};
const GRITO={combate:'¡Barcos arriba! ¡A los torpedos!',averia:'¡Jefe! ¡Se rompió una máquina!',fuego:'¡Fuego! ¡Fuego a bordo!',base:'Terminamos. Volvemos a la base.'};
// e: lo que pasa ya; l: lo que vuelve dos días después
const TRATOS=[{q:'RUIZ',t:'Escondí una botella. No se lo digas a nadie.',o:[['Callar',{moral:6},'Ruiz se emborrachó y rompió el motor.',{rompe:'motor'}],['Quitársela',{moral:-6},'Ruiz, ya sobrio, juntó chatarra para ti.',{chat:4}]]},
 {q:'PARDO',t:'Mi hermano va en uno de esos barcos. Tengo miedo.',o:[['Que descanse',{moral:8,duerme:'PARDO'},'Pardo te da dos torpedos que tenía escondidos.',{torp:2}],['Que trabaje',{chat:2,cansa:'PARDO'},'Pardo no apretó bien los tubos. Se rompieron.',{rompe:'tubos'}]]},
 {q:'LEIVA',t:'Conozco un atajo a la base. Pero tiene más minas.',o:[['Tomarlo',{atajo:1,chat:2},'Leiva vendió el mapa del atajo. Hay más chatarra.',{chat:3}],['Ir seguro',{moral:4},'El atajo ya no existe. Leiva te da las gracias.',{moral:10}]]},
 {q:'RUIZ',t:'Quiero oír a mi hija por la radio. Un minuto, nada más.',o:[['Dejarlo',{moral:12,alerta:18},'La hija de Ruiz avisó dónde están las minas.',{aviso:1}],['Negarlo',{moral:-10},'Alguien dañó la bomba anoche.',{rompe:'bomba'}]]}];
const FIJO=['timon','combate']; // de aquí no se sale a la mitad
const cans=()=>Object.fromEntries(NOMBRES.map(n=>[n,{c:15,d:0}]));
// Barco nuevo, o el guardado con cada dato revisado
function nuevoB(v){const n=(x,a,b,z)=>Number.isFinite(x)?clamp(x,a,b):z;v=v||{};const g=cans();for(const k of NOMBRES)g[k]={c:n(v.g?.[k]?.c,0,100,15),d:v.g?.[k]?.d?1:0};const niv={};for(const k in SIST)niv[k]=n(v.niv?.[k],0,3,0)|0;
 return{chat:n(v.chat,0,999,0)|0,torp:n(v.torp,0,20,6)|0,hund:n(v.hund,0,999,0)|0,nt:n(v.nt,0,99,0)|0,esc:n(v.esc,0,3,0)|0,niv,rota:(Array.isArray(v.rota)?v.rota:[]).filter(k=>k!='casco'&&SIST[k]),g,luego:(Array.isArray(v.luego)?v.luego:[]).filter(l=>l&&TRATOS[l.i]?.o[l.o]&&Number.isInteger(l.d)),atajo:v.atajo?1:0,aviso:v.aviso?1:0,cafe:v.cafe?1:0,preso:NOMBRES.includes(v.preso)?v.preso:''}}
const roto=k=>S.b.rota.includes(k),flojo=n=>S.b.preso==n||S.b.g[n].d||S.b.g[n].c>70;

/* ---------- La vida a bordo ---------- */
let yo={x:95,p:0,m:1,a:0,esc:0},va2=null,manda=0,fg=null,nav=null,tb=null,rep=null,mo=null,di=null,esperaT=0,pul=0,chispa=[],hechoT=0;
function comienza(){aBordoVa()?aBordo():llegada()}
function aBordo(){S.st='sub';S.pan=null;pow=motor=musica=0;red=0;tiltA=0;va2=null;manda=0;fg=null;ev=null;bombs=[];esperaT=1.2;S.av=0;if(!S.k){yo={x:95,p:0,m:1,a:0,esc:0}}calla();pone('',0);zones();
 const l=S.b.luego.find(l=>l.d<=S.d);if(l){S.b.luego=S.b.luego.filter(x=>x!=l);const o=TRATOS[l.i].o[l.o];aplica(o[3]);guarda();habla(o[2]);cuadro('',o[2],[['Seguir',()=>{}]])}}
function aplica(f){for(const k of MED)if(f[k])suma(k,f[k]);const b=S.b;if(f.chat)b.chat+=f.chat;if(f.torp)b.torp=Math.min(20,b.torp+f.torp);if(f.rompe&&!roto(f.rompe))b.rota.push(f.rompe);if(f.duerme)b.g[f.duerme].d=1;if(f.cansa)b.g[f.cansa].c=90;if(f.atajo)b.atajo=1;if(f.aviso)b.aviso=1}
// Una tarea terminada: la gente se cansa y se guarda la partida
function hecho(){const en=LLAMA[tarea()]?.[0];for(const n of NOMBRES)if(!S.b.g[n].d)S.b.g[n].c=Math.min(100,S.b.g[n].c+(OFICIO[n]==en?26:9));S.k++;while(tarea()=='trato'&&(S.b.nt>=TRATOS.length||S.b.preso==TRATOS[S.b.nt].q))S.k++;S.av=0;esperaT=2.2;guarda();zones()}
function avisa(){S.av=1;const t=tarea();snd.sirena(t=='combate'||t=='fuego');if(t=='averia'&&!S.b.rota.length)S.b.rota.push(['motor','bomba','tubos'][(S.n+S.d)%3]);if(t=='fuego')fg={...[{x:285,p:1,en:'la COCINA'},{x:395,p:1,en:'la BODEGA'},{x:70,p:0,en:'las LITERAS'}][(S.n+S.d)%3],v:1};if(GRITO[t]){habla(GRITO[t])}marca(t=='base'?'A LA BASE':t=='fuego'?'FUEGO':t=='combate'?'ALARMA':'AVISO');tagT=1.6}
function meta(){if(!S.av)return null;const t=tarea();if(t=='fuego')return fg&&[fg.x,fg.p];if(t=='trato'){const p=lugarDe(TRATOS[S.b.nt].q);return[p[0],p[1]]}return PUESTO[LLAMA[t][0]]}
function dicho(){const t=tarea();if(!S.av)return'';if(t=='fuego')return'¡Fuego en '+fg.en+'! Corre y apágalo.';if(t=='trato')return TRATOS[S.b.nt].q+' quiere hablarte.';return LLAMA[t][1]}
function lugarDe(n){const i=NOMBRES.indexOf(n);if(S.b.preso==n)return[455,1,1];if(S.b.g[n].d)return[66+i*17,0,2];const[x,p]=PUESTO[OFICIO[n]];return[x+[42,-28,26][i]+Math.sin(T*.35+i*2)*9,p,0]}
const FUGA=[395,250,190]; // por dónde entra el agua, siempre abajo
function acciones(){const l=[],t=S.av&&tarea(),cerca=(x,p,r=17)=>!yo.esc&&yo.p==p&&Math.abs(yo.x-x)<r;
 if(fg&&cerca(fg.x,fg.p,26))l.push(['APAGAR',apaga]);
 for(let i=0;i<S.hits;i++)if(cerca(FUGA[i],1,22)){l.push(['BOMBEAR',achica]);break}
 const pide=t&&t!='fuego'&&t!='trato'?LLAMA[t][0]:'',ab=k=>{const[x,p]=PUESTO[k];return cerca(x,p,24)};
 if(pide&&ab(pide))l.push([{orden:'DESCIFRAR',sintonia:'ESCUCHAR',morse:'MORSE',combate:'DISPARAR',averia:'ARREGLAR',base:'NAVEGAR'}[t],()=>abre(t)]);
 for(const n of NOMBRES){const[x,p,e]=lugarDe(n);if(e!=2&&cerca(x,p,15))l.push(['HABLAR',()=>charla(n)])}
 if(ab('maquinaria')&&pide!='maquinaria')l.push(['MAQUINAS',maquinaria]);if(ab('literas'))l.push(['DESCANSO',literas]);if(ab('cocina')&&!S.b.cafe)l.push(['CAFE',()=>{S.b.cafe=1;for(const n of NOMBRES)S.b.g[n].c=Math.max(0,S.b.g[n].c-25);suma('moral',6);snd.timbre();pone('Café para todos.',2)}]);
 if(ab('radio')&&!pide)l.push(['RADIO',()=>pone('Silencio en la radio.',2)]);if(ab('artilleria')&&pide!='artilleria')l.push(['MIRAR',()=>pone(`Nadie arriba. Quedan ${S.b.torp} torpedos.`,2.4)]);if(ab('timon')&&pide!='timon')l.push(['TIMON',()=>pone('Primero termina la misión.',2)]);return l.slice(0,2)}
function apaga(){fg.v-=.17;snd.bomba();for(let i=0;i<9;i++)chispa.push({x:fg.x+(Math.random()-.5)*24,y:PISO[fg.p]-6-Math.random()*22,vx:0,vy:-16,l:.8,c:'#b9c4dc'});if(fg.v<=0){fg=null;snd.timbre();marca('APAGADO');suma('moral',5);S.b.chat++;hecho()}}
function achica(){S.bomba+=(roto('bomba')?.6:1)+S.b.niv.bomba*.6;snd.bomba();if(S.bomba>=6){S.bomba=0;S.hits--;marca('SECO');snd.timbre();guarda()}}
// Un golpe al casco: el blindaje se gasta primero
function choque(){shake=1;flash=.9;snd.boom(1);if(S.b.esc>0){S.b.esc--;marca('EL CASCO AGUANTA');return}S.hits++;suma('moral',-6);if(S.hits>2){S.pan=null;nav=tb=null;fin()}else frase('agua')}

/* ---------- Conversaciones y listas ---------- */
function cuadro(t,p,bs){const c=$('cuadro'),add=(k,x,q)=>{const e=document.createElement(k);if(x)e.textContent=x;if(q)e.className=q;return e};c.textContent='';if(t)c.append(add('h2',t));if(p)c.append(add('p',p));bs.forEach(([x,f,no],i)=>{const b=add('button',x,i==0&&!no&&bs.length<4?'go':'sec');b.disabled=!!no;b.onclick=()=>{c.hidden=true;f();zones()};c.append(b)});manda=0;va2=null;c.hidden=false;c.querySelector('button:not(:disabled)')?.focus({preventScroll:true})}
function charla(n){const g=S.b.g[n],t=S.av&&tarea()=='trato'&&TRATOS[S.b.nt];if(t&&t.q==n){habla(t.t);return cuadro(n,t.t,t.o.map(([x,f],o)=>[x,()=>{aplica(f);S.b.luego.push({i:S.b.nt,o,d:Math.min(6,S.d+2)});S.b.nt++;calla();hecho()}]))}
 if(S.b.preso==n)return cuadro(n,'No fui yo.',[['Dejarlo ahí',()=>{}]]);cuadro(n,g.c>70?'No puedo más. Se me cierran los ojos.':g.c>40?'Cansado, pero aguanto.':'Todo bien, jefe.',[['A dormir',()=>{g.d=1}],['Sigue',()=>{}]])}
function literas(){cuadro('Descanso','Dormido se repone, pero su puesto va más lento.',NOMBRES.filter(n=>S.b.preso!=n).map(n=>{const g=S.b.g[n];return[`${n} · cansancio ${g.c|0} · ${g.d?'despertar':'a dormir'}`,()=>{g.d=g.d?0:1;literas()}]}).concat([['Cerrar',()=>{}]]))}
const mejoras=vuelve=>Object.entries(SIST).map(([k,[t,q]])=>{const v=S.b.niv[k],c=COSTO[v];return v>2?[`${t} · al máximo`,()=>{},1]:[`${t} ${v} → ${v+1} · ${c} chatarra · ${q}`,()=>{S.b.chat-=c;S.b.niv[k]++;if(k=='casco')S.b.esc++;if(k=='tubos')S.b.torp+=2;snd.lever();snd.timbre();guarda();vuelve()},S.b.chat<c]});
function maquinaria(){cuadro('Maquinaria',`Chatarra: ${S.b.chat}`,[...S.b.rota.map(k=>[`Arreglar ${SIST[k][0].toLowerCase()} · ROTO`,()=>abre('averia',k)]),...mejoras(maquinaria),['Cerrar',()=>{}]])}
function llegaBase(){nav=null;S.pan=null;if(S.d>=DIAS.length-1)return fin();S.d++;S.k=0;const b=S.b;S.hits=0;b.torp=Math.max(b.torp,6+b.niv.tubos*2);b.esc=b.niv.casco;b.atajo=b.aviso=b.cafe=0;for(const n of NOMBRES)b.g[n]={c:8,d:0};suma('energia',30);suma('moral',8);S.e.alerta=Math.min(S.e.alerta,25);b.chat+=2;S.st='base';S.t=0;pone('',0);snd.good();guarda();zones();enBase()}
function enBase(){cuadro('La base',`Día ${S.d} terminado. Todos durmieron. Chatarra: ${S.b.chat}`,[...mejoras(enBase),['Zarpar',()=>{amanece()}]])}

/* ---------- Los puestos que no son el escritorio ---------- */
function abre(t,k){manda=0;va2=null;if(t=='orden')return llegada();S.pan=t=='base'?'timon':t;const b=S.b;pone('',0);snd.slide();
 if(t=='averia'){k=k||b.rota[0];if(!k){S.pan=null;return hecho()}rep={k,p:[0,0,0,0],i:-1}}
 if(t=='combate'){const{az}=azar(S.n*83+S.d*7+S.k),n=S.d>2?2:1;tb={a:0,s:[],t:0,rec:0,tp:null,meta:n,ok:0,lim:42};for(let i=0;i<n+1;i++)tb.s.push({x:60+i*150+az()*40,v:(az()<.5?-1:1)*(9+az()*7+S.d),k:.5+az()*.22,q:i<n?(i%2?'destructor':'mercante'):S.d>1?'hospital':'mercante',m:0})}
 if(t=='base'){const{az}=azar(S.n*41+S.d*23+9),paso=b.atajo?66:98,N=Math.max(5,8+S.d-(b.atajo?1:0)-(b.aviso?3:0));nav={x:0,y:.5,ty:.5,o:[],inv:0};const q=[['mina','mina','caja'],['mina','caja','roca'],['mina','hielo','caja','mina'],['carga','mina','caja'],['roca','hielo','caja','mina'],['carga','mina','roca','caja'],['carga','hielo','mina','mina','caja']][S.d];for(let i=0;i<N;i++)nav.o.push({q:q[i%q.length],x:230+i*paso+az()*24,y:.12+az()*.76,t:0});nav.L=230+N*paso+130}
 if(t=='morse'){const w=['MINAS','NIEBLA','NORTE'][(S.n+S.d)%3].slice(0,5);mo={w,i:0,b:'',d:0,on:0}}
 if(t=='sintonia'){const{az}=azar(S.n*29+S.d*11+S.k),q=az()<.5?'valido':'trampa';di={f:.15+az()*.7,v:.5,t:0,q};if(Math.abs(di.f-.5)<.12)di.f=.8}
 zones()}
function cierra(){S.pan=null;nav=tb=rep=mo=di=null;calla();zones()}
const MORSE={M:'--',I:'..',N:'-.',A:'.-',S:'...',E:'.',B:'-...',L:'.-..',O:'---',R:'.-.',T:'-'};
function pulsa(on){if(!mo||mo.fin)return;if(on){mo.on=T||.001;snd.pip(.09);return}if(!mo.on)return;const l=T-mo.on>.24;mo.on=0;if(l)snd.pip(.2);signo(l?'-':'.')}
function signo(c){const m=MORSE[mo.w[mo.i]];mo.b+=c;if(!m.startsWith(mo.b)){mo.b='';mo.mal=T;snd.clic()}else if(m==mo.b){mo.b='';mo.i++;snd.timbre();if(mo.i==mo.w.length){mo.fin=T;if(mo.w=='MINAS')S.b.aviso=1;S.b.chat+=2;suma('moral',5)}}}
function dispara(){if(!tb||tb.tp||tb.rec>0||tb.fin)return;if(S.b.torp<1)return snd.clic();S.b.torp--;tb.tp={x:tb.a,t:0};tb.rec=(2.6-S.b.niv.tubos*.45)*(roto('tubos')?1.6:1)*(flojo('PARDO')?1.4:1);snd.clunk();snd.torpedo()}
const vuelta=(a,b)=>mod(a-b+250,500)-250;
function gira2(x,y,q){const[a,b]=q,n=Math.atan2(y-b,x-a);if(rep.i>=0&&rep.ang!=null){const d=mod(n-rep.ang+Math.PI,TAU)-Math.PI,o=rep.p[rep.i];rep.p[rep.i]=Math.min(1,o+Math.abs(d)/(TAU*1.4));if((o*12|0)!=(rep.p[rep.i]*12|0))snd.ratchet();if(o<1&&rep.p[rep.i]>=1){snd.clunk();listoPerno()}}rep.ang=n}
function listoPerno(){if(rep.p.every(v=>v>=1)&&!rep.fin){rep.fin=T;S.b.rota=S.b.rota.filter(k=>k!=rep.k);snd.timbre()}}
const PERNO=i=>[W/2+(i%2?38:-38),H/2+(i>1?36:-36)];

function naves(){
 const hold=(k,t,v)=>{const b=zone(k,t);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);manda=v;va2=null};b.onpointerup=b.onpointercancel=()=>{if(manda==v)manda=0};b.onclick=e=>{if(!e.detail)va2={x:clamp(yo.x+v*40,58,462),p:yo.p}}};
 zone('nv','Submarino: toca a dónde caminar');Z.nv.onpointerdown=e=>{const q=NY(),x=e.clientX/css+NX(),y=e.clientY/css-q;va2={x:clamp(x,58,462),p:y>105?1:0};manda=0};
 hold('iz','Caminar a la izquierda',-1);hold('de','Caminar a la derecha',1);zone('su','Cambiar de piso',()=>{const x=ESCALAS.reduce((a,b)=>Math.abs(b-yo.x)<Math.abs(a-yo.x)?b:a);if(!yo.esc)va2={x,p:1-yo.p}});
 for(const i of[0,1])zone('ac'+i,'Acción',()=>{if(!yo.esc){acciones()[i]?.[1]();zones()}});
 movible('lam','Puesto',{ini:(x,y)=>{x+=OX();y+=OY();if(S.pan=='timon'&&nav)nav.ty=clamp((y-MAR0())/(MAR1()-MAR0()));if(S.pan=='morse')pulsa(1);if(S.pan=='sintonia')return di.v;if(S.pan=='averia'){rep.i=[0,1,2,3].findIndex(i=>Math.hypot(x-PERNO(i)[0],y-PERNO(i)[1])<30);rep.ang=null}return tb?tb.a:0},
  mueve:(dx,dy,x,y,s)=>{x+=OX();y+=OY();if(S.pan=='timon'&&nav)nav.ty=clamp((y-MAR0())/(MAR1()-MAR0()));if(S.pan=='combate'&&tb)tb.a=mod(s-dx*1.1,500);if(S.pan=='sintonia'&&di&&!di.fin)di.v=clamp(s+dx/170);if(S.pan=='averia'&&rep&&rep.i>=0)gira2(x,y,PERNO(rep.i))},fin:()=>{if(S.pan=='morse')pulsa(0);if(rep)rep.i=-1}},'grab');
 Z.lam.tecla=(x,y)=>{if(nav)nav.ty=clamp(nav.ty+y*.12);if(tb){if(x)tb.a=mod(tb.a+x*8,500);else if(!y)dispara()}if(di&&!di.fin)di.v=clamp(di.v+x*.02);if(rep&&!x&&!y){const i=rep.p.findIndex(v=>v<1);if(i>=0){rep.p[i]=1;snd.clunk();listoPerno()}}if(mo&&!mo.fin&&(x||!y))signo(x?'-':'.')};
 zone('fue','Fuego: lanzar torpedo',dispara);$('sale').onclick=()=>cierra();
 const T2={ArrowLeft:-1,ArrowRight:1};addEventListener('keydown',e=>{if(S.mode!='juego'||S.st!='sub'||S.pan||!$('cuadro').hidden||!$('ajustes').hidden)return;if(T2[e.key]){manda=T2[e.key];va2=null}else if(e.key=='ArrowUp'&&yo.p||e.key=='ArrowDown'&&!yo.p)Z.su.onpointerdown(e);else if(e.key=='Enter'&&e.target==document.body)Z.ac0.onpointerdown(e)});addEventListener('keyup',e=>{if(T2[e.key]==manda)manda=0})}
function naveZonas(V){const J=S.mode=='juego'&&S.st=='sub',w=J&&!S.pan;document.body.classList.toggle('sub',S.mode=='juego'&&(S.st=='sub'||S.st=='base'));for(const k of['nv','iz','de','su'])V(k,w);const l=w?acciones():[];for(const i of[0,1]){V('ac'+i,!!l[i]);if(l[i])Z['ac'+i].setAttribute('aria-label',l[i][0])}V('lam',J&&!!S.pan);V('fue',J&&S.pan=='combate');$('sale').hidden=!(J&&S.pan&&!FIJO.includes(S.pan))}
const CT=()=>desk.land?0:78,NX=()=>desk.land?Math.round(clamp(yo.x-W/2,-130,Math.max(-130,NW-W+100))):W>=NW?-((W-NW)>>1):Math.round(clamp(yo.x-W/2,0,NW-W)),NY=()=>desk.land?H-NH:Math.round(BANDA+24+Math.max(0,(H-CT()-BANDA-24-NH)/2)),MAR0=()=>64,MAR1=()=>H-42;
function naveMedidas(px){const y=H-(desk.land?46:62),h=desk.land?42:54,a=desk.land?46:38,u=desk.land?34:28;px('nv',0,0,W,H-CT());px('iz',4,y,a,h);px('de',8+a,y,a,h);px('su',12+a*2,y,u,h);const b=W-(16+a*2+u)-6,w=Math.min(b,96);px('ac0',W-w-4,y,w,h);px('ac1',W-w-4,y-30,w,28);px('lam',0,0,W,H);px('fue',W/2-34,H-54,68,48)}

function caminar(dt){const v=66*(S.hits>1&&yo.p?.7:1);if(yo.esc){yo.esc+=dt*1.7;if(yo.esc>=1){yo.p=1-yo.p;yo.esc=0;zones()}return}let d=manda;if(!d&&va2){let x=va2.x;if(va2.p!=yo.p)x=ESCALAS.reduce((a,b)=>Math.abs(b-yo.x)+Math.abs(b-va2.x)<Math.abs(a-yo.x)+Math.abs(a-va2.x)?b:a);if(Math.abs(x-yo.x)<=v*dt+.5){yo.x=x;if(va2.p!=yo.p){yo.esc=.01;snd.clunk()}else va2=null}else d=Math.sign(x-yo.x)}
 if(d){yo.m=d;yo.x=clamp(yo.x+d*v*dt,58,462);const a=yo.a;yo.a+=dt*11;if((a/Math.PI|0)!=(yo.a/Math.PI|0))snd.paso()}else yo.a=0}
function pasoNave(dt){if(!$('cuadro').hidden)return;chispa=chispa.filter(c=>{c.x+=c.vx*dt;c.y+=c.vy*dt;return(c.l-=dt)>0});
 if(S.pan){({timon:pasoTimon,combate:pasoTubos,averia:pasoAveria,morse:pasoMorse,sintonia:pasoDial})[S.pan](dt);return}
 caminar(dt);const n=S.nz;S.nz=acciones().map(a=>a[0]).join();if(n!=S.nz)zones();
 suma('energia',dt*(roto('motor')?-.35:.9)-dt*.3*S.hits);suma('alerta',-dt*.35);suma('moral',-dt*.04);if(fg){fg.v=Math.min(2,fg.v+dt*.03);suma('energia',-dt*fg.v);if(cada(.35,dt))snd.brasa()}
 for(const k of NOMBRES){const g=S.b.g[k];if(g.d&&(g.c-=dt*4)<=5){g.c=5;g.d=0;pone(k+' ya descansó.',2)}}
 if(!S.av&&(esperaT-=dt)<=0)avisa();if(S.av&&meta()&&cada(3.2,dt)&&tarea()!='base')snd.aviso();
 if(sayT<=0){const t=S.hits&&S.av&&T%9<3?'Entra agua abajo. Ve y bombea.':S.n||S.d||S.k||T%8>3.4?dicho():'Toca a dónde quieres caminar.';if($('say').textContent!=t)pone(t,-3,'pista')}}
function pasoTimon(dt){const v=52*(1+S.b.niv.motor*.16)*(roto('motor')?.75:1)*(flojo('LEIVA')?.88:1);nav.x+=v*dt;nav.y+=clamp(nav.ty-nav.y,-dt*.75,dt*.75);nav.inv-=dt;const sx=Math.min(54,W*.28),Y=mix(MAR0(),MAR1(),nav.y),alto=MAR1()-MAR0();
 for(const o of nav.o){const X=o.x-nav.x+sx;if(o.ya||X>W+30)continue;let y=mix(MAR0(),MAR1(),o.y),toca=false;if(o.q=='mina'){y+=Math.sin(T*1.6+o.x)*7;toca=Math.abs(X-sx)<34&&Math.abs(y-Y)<15}if(o.q=='caja')toca=Math.abs(X-sx)<34&&Math.abs(y-Y)<17;const h=alto*(.28+o.y*.3);if(o.q=='roca')toca=Math.abs(X-sx)<30&&Y>MAR1()+18-h;if(o.q=='hielo')toca=Math.abs(X-sx)<30&&Y<MAR0()-14+h;if(o.q=='carga'){o.t+=dt;const c=MAR0()-14+o.t*46;if(c>=y&&!o.bum){o.bum=T;snd.boom(0);shake=.4;toca=Math.abs(X-sx)<42&&Math.abs(y-Y)<30;if(!toca)continue}else if(!toca)continue}
  if(toca){if(o.q=='caja'){o.ya=1;S.b.chat+=2;snd.timbre();marca('MAS 2 CHATARRA')}else if(nav.inv<=0){nav.inv=1.6;if(o.q=='mina')o.ya=1;o.bum=T;choque();if(!nav)return}}}
 if(nav.x>=nav.L)llegaBase()}
function pasoTubos(dt){tb.t+=dt;tb.rec-=dt;for(const s of tb.s)if(!s.m)s.x=mod(s.x+s.v*dt,500);if(tb.fin){if(T-tb.fin>2){const g=tb.gana;cierra();if(!g)choque();if(S.mode=='juego')hecho()}return}
 if(tb.tp&&(tb.tp.t+=dt/1.5)>=1){const x=tb.tp.x,s=tb.s.find(s=>!s.m&&Math.abs(vuelta(s.x,x))<34*s.k+3);tb.tp=null;if(s){s.m=T;snd.boom(1);flash=.7;shake=.6;if(s.q=='hospital'){suma('moral',-20);suma('alerta',15);pone('Era un barco hospital.',3,'mal')}else{tb.ok++;S.b.hund++;S.b.chat+=s.q=='destructor'?4:3;habla('¡Le dimos!');pone('¡Le dimos!',1.6)}}else{suma('alerta',4);habla('¡Fallamos!');pone('¡Fallamos!',1.4,'mal')}}
 if(tb.ok>=tb.meta){tb.fin=T;tb.gana=1;suma('alerta',8);suma('moral',8)}else if(tb.t>tb.lim||S.b.torp<1&&!tb.tp){tb.fin=T;pone(tb.t>tb.lim?'Nos vieron. ¡Abajo!':'Sin torpedos. ¡Abajo!',2,'mal');suma('alerta',12)}}
function pasoAveria(){if(rep.fin&&T-rep.fin>1){cierra();S.b.chat++;if(S.av&&tarea()=='averia')hecho();else guarda()}}
function pasoMorse(dt){if(mo.fin&&T-mo.fin>2.4){cierra();hecho()}}
function pasoDial(dt){const d=Math.abs(di.v-di.f);if(di.fin){if(T-di.fin>di.dur)eligeVoz();return}if(cada(.11,dt))snd.estatica(clamp(d*3+.08));if(d<.025){if((di.t+=dt)>.7){di.v=di.f;di.fin=T;di.dur=frase(di.q)+.6}}else di.t=0}
function eligeVoz(){const q=di.q,r=v=>()=>{cierra();if(v==q){suma('moral',8);suma('alerta',-8);S.b.chat+=2;marca('ACERTASTE');snd.timbre()}else if(q=='trampa'){pone('Era una trampa. Ya vienen.',2.5,'mal');suma('alerta',18);choque()}else{pone('Era Mando de verdad.',2.5,'mal');suma('moral',-12)}if(S.mode=='juego')hecho()};
 cuadro('¿Quién habla?','«'+FRASES[q][usadas[q]%FRASES[q].length]+'» Mando pide confirmar. El enemigo pide obedecer sin mirar.',[['Es Mando',r('valido')],['Es una trampa',r('trampa')]])}

/* ---------- Dibujo del interior ---------- */
let LN=null;
const SALA=[[50,152,0,'#6d5148','LITERAS'],[156,257,0,'#54665c','RADIO'],[261,362,0,'#9a746c','TIMON'],[366,470,0,'#7d6670','ARTILLERIA'],[50,250,1,'#5b5560','MAQUINARIA'],[254,356,1,'#8d6a62','COCINA'],[360,470,1,'#4d5668','BODEGA']];
function pintaNave(){const casco=[[8,96],[26,62],[60,44],[120,40],[440,40],[482,48],[508,72],[516,104],[506,138],[478,162],[440,172],[90,172],[44,160],[18,130]];
 for(const[a,b]of[[-2,0],[2,0],[0,-2],[0,2]])P(casco.map(([x,y])=>[x+a,y+b]),'#0a0a14');
 // torre, periscopio y cañón
 P([[270,42],[276,14],[336,12],[346,24],[352,42]],'#0a0a14');P([[273,42],[278,17],[334,15],[343,26],[349,42]],'#2e454c');P([[273,42],[278,17],[292,17],[290,42]],'#46646a');R(276,20,62,2,'#1b2a32');txt('227',300,25,'#9fb7ba',1);R(308,0,3,14,'#0a0a14');R(308,0,9,3,'#0a0a14');R(326,4,1,10,'#0a0a14');
 for(let i=0;i<9;i++)R(172+i*11,28,1,13,'#0a0a14');R(172,28,92,1,'#0a0a14');R(392,29,14,12,'#0a0a14');R(394,31,9,8,'#46646a');R(404,29,32,3,'#0a0a14');
 P(casco,'#2f474e');P([[26,62],[60,44],[120,40],[440,40],[482,48],[500,66],[440,46],[120,46]],'#5b7c7e');P([[18,130],[44,160],[90,172],[440,172],[478,162],[506,138],[474,154],[440,164],[90,164],[48,152]],'#1a2a34');
 speck(20,44,480,124,420,['#3b565c','#253a43','#6d4a44','#4c6d70'],4,6);R(1,78,5,36,'#0a0a14');R(6,92,12,7,'#46646a');P([[14,66],[34,50],[36,66],[18,82]],'#0a0a14');
 P([[40,56],[48,43],[472,43],[482,56],[484,104],[478,156],[470,167],[50,167],[42,154]],'#0a0a14');
 for(const[a,b,p,c,t]of SALA){const y=PISO[p]-51;for(let i=0;i<51;i+=3)R(a,y+i,b-a,3,mezcla(c,'#17111d',.1+.45*Math.abs(i-18)/33));speck(a,y,b-a,50,(b-a)/2|0,[mezcla(c,'#17111d',.4),mezcla(c,'#ffffff',.08)],a,4);for(let i=a+12;i<b;i+=26)R(i,y,2,51,mezcla(c,'#17111d',.55));
  R(a,y,b-a,3,'#241b2b');R(a,y+4,b-a,2,'#7c6877');R(a,y+4,b-a,1,'#a98f9b');const e=ESCALAS.some(x=>Math.abs(x-a)<16)?16:3;R(a+e,y+8,tw(t)+6,11,'#120c18');txt(t,a+e+3,y+10,'#ffc27a');R(a,PISO[p],b-a,2,'#a98f9b');R(a,PISO[p]+2,b-a,3,'#40303a');for(let i=a;i<b;i+=5)R(i,PISO[p]+3,2,2,'#1a1220')}
 for(const[x,p]of[[152,0],[257,0],[362,0],[250,1],[356,1]]){const y=PISO[p]-51;R(x,y,4,52,'#33455a');R(x,y,1,52,'#6d87a0');R(x,y+18,4,33,'#1b2632')} // puertas abiertas
 for(const x of ESCALAS){R(x-9,97,20,8,'#0d0916');for(const a of[-7,7]){R(x+a,60,2,103,'#c9b6cc');R(x+a+1,60,1,103,'#574858')}for(let y=64;y<162;y+=7)R(x-6,y,14,2,'#a98f9b')}
 // literas
 for(const y of[70,86]){R(58,y,60,3,'#2b2231');R(58,y-4,58,4,'#8f4354');R(58,y-6,12,4,'#dcc3c4')}R(57,58,2,40,'#2b2231');R(118,58,2,40,'#2b2231');
 // radio: la OBSCURA
 R(184,82,52,3,'#3d2a35');R(186,85,3,13,'#2b2231');R(231,85,3,13,'#2b2231');plate(192,64,32,18,'#3d3243','#574858','#191220');R(195,67,14,5,'#1c2a26');R(196,68,12,3,'#7de0a0');for(let i=0;i<8;i++)R(195+i*3,75,2,2,'#dcc3c4');O(218,70,3,'#c8385a');R(228,68,10,14,'#2b2231');R(230,70,6,4,'#ffc27a');
 // timón, periscopio, relojes
 R(296,48,4,50,'#2b2231');R(292,72,12,8,'#46646a');R(289,75,18,2,'#a98f9b');for(const[a,b]of[[330,64],[343,70],[330,78]]){O(a,b,6,'#120c18');O(a,b,5,'#dcc3c4');Li(a,b,a+3,b-3,'#c8385a')}
 // tubos de torpedo
 for(const y of[66,84]){R(404,y-5,40,9,'#120c18');R(405,y-4,38,7,'#7c8a94');R(405,y-4,38,2,'#b9c4cc');P([[443,y-4],[450,y],[443,y+3]],'#c8385a');R(402,y-5,3,9,'#c9843f')}for(const y of[70,87]){O(464,y,8,'#120c18');O(464,y,7,'#46646a');O(464,y,4,'#1b2a32');O(464,y,1,'#a98f9b')}
 // motores
 for(const x of[72,166]){plate(x,133,74,29,'#46505c','#7c8a94','#1b2632');R(x+4,150,66,3,'#c9843f');for(let i=0;i<4;i++)R(x+6+i*17,137,11,10,'#1b2632')}R(60,118,190,3,'#c9843f');R(60,118,190,1,'#ffb070');
 // cocina y bodega
 plate(276,141,34,21,'#40303a','#7c6877','#191220');R(280,146,12,9,'#120c18');R(282,148,8,5,'#d8803c');R(296,136,10,5,'#a98f9b');R(280,134,9,7,'#574858');R(322,146,26,3,'#8a6a5a');R(326,149,3,13,'#40303a');R(342,149,3,13,'#40303a');for(let i=0;i<4;i++)R(318+i*9,126,2,5+i%2*2,'#dcc3c4');
 for(const[x,y,w,h]of[[374,144,20,18],[396,150,14,12],[378,130,14,14],[428,146,17,16]]){plate(x,y,w,h,'#8a6a4a','#c09a6a','#4a3626');Li(x+2,y+2,x+w-3,y+h-3,'#5a4430')}for(let i=0;i<5;i++)R(446+i*5,120,2,42,'#7c6877')}
// Gente de pie, de lado: d mira, a camina
const ROPA={yo:['#c9843f','#8a5426','#e8b48c','#2b3a5a'],RUIZ:['#46606a','#2c414a','#c88a68','#2a1c1c'],PARDO:['#6d5a70','#3a2e3e','#e0b090','#8a4a2c'],LEIVA:['#4a6a48','#2e3c30','#9a6248','#141016']};
function persona(x,y,d,a,k,pose){const[c,o,p,h]=ROPA[k];x=Math.round(x);y=Math.round(y);if(pose==2){R(x-11,y-6,18,5,c);R(x-11,y-3,18,2,o);R(x+6,y-7,7,6,p);R(x+7,y-8,7,3,h);return}
 const s=Math.sin(a)*5,b=Math.abs(Math.cos(a))*(a?1:0),Y=y-Math.round(b);for(const[q,t]of[[-s,'#17111d'],[s,'#241b2b']]){P([[x-2,Y-11],[x+2,Y-11],[x+q+2,y-2],[x+q-1,y-2]],t);R(x+q-1+(d<0?-1:0),y-2,5,2,'#0a0a14')}
 P([[x-d,Y-19],[x-d+3,Y-19],[x-s*.8+2,Y-9],[x-s*.8-1,Y-9]],o);R(x-5,Y-20,10,11,'#17111d');R(x-4,Y-20,8,10,c);R(d>0?x-4:x+2,Y-20,2,10,o);R(x-4,Y-11,8,1,'#17111d');P([[x-1,Y-18],[x+2,Y-18],[x+s*.8+d*2+1,Y-9],[x+s*.8+d*2-2,Y-9]],o);R(x+s*.8+d*2-1,Y-9,3,2,p);
 R(x-4,Y-28,8,8,'#17111d');R(x-3,Y-27,7,7,p);R(x+(d>0?2:-2),Y-24,1,2,'#17111d');R(x+(d>0?4:-4),Y-23,1,2,p);R(x-4,Y-29,8,3,h);R(d>0?x-4:x+2,Y-27,2,3,h);if(k=='yo'){R(x-4,Y-30,8,2,'#dcc3c4');R(x+(d>0?1:-6),Y-27,5,1,'#0a0a14')}}
const boton=(x,y,w,h,t,on)=>{plate(x,y,w,h,on?'#8f4354':'#33283a',on?'#e0708a':M[4],K);txt(t,x+w/2-tw(t)/2,y+h/2-3,on?'#fff0e0':'#dcc3c4')};
const flecha=(x,y,d,c,v)=>v?P([[x-6,y-d*4],[x+6,y-d*4],[x,y+d*5]],c):P([[x-d*4,y-7],[x-d*4,y+7],[x+d*6,y]],c);
function mar(){C.drawImage(waterL,0,60,4,260,0,0,W,H);for(let i=0;i<40;i++)R(mod(rnd(i)*W-T*(4+rnd(i+5)*7)-(nav?nav.x*(.3+rnd(i)*.5):0),W),mod(rnd(i+60)*H-T*2,H),1,1,i%3?'#4a4f94':'#7d83c4')}
function drawNave(){g=C;C.setTransform(1,0,0,1,0,0);C.imageSmoothingEnabled=false;C.globalAlpha=1;const s=calm?0:shake,jx=Math.round((Math.random()-.5)*7*s),jy=Math.round((Math.random()-.5)*6*s);LN??=layer(NW,NH,pintaNave);
 if(S.st=='base')drawBase();else if(S.pan)({timon:drawTimon,combate:drawTubos,averia:drawAveria,morse:drawMorse,sintonia:drawDial})[S.pan]();else{mar();C.save();C.translate(jx-NX(),jy+NY());C.drawImage(LN,0,0);dentro();C.restore();controles()}
 if(flash>0&&!calm){C.globalAlpha=flash*.35;R(0,0,W,H,'#ff5a7a');C.globalAlpha=1}medidas();if(tagT>0){const w=tw(tag)+12,X=Math.round(W/2-w/2),Y=desk.land?33:58;R(X,Y,w,15,'#0d0916');txt(tag,X+6,Y+4,'#fff8f0')}}
function medidas(){banda(0,W-52/css|0);if(S.pan&&S.pan!='combate')return;const y=BANDA+3,t=`CHATARRA ${S.b.chat}`;R(2,y,tw(t)+7,11,'#0d0916b0');txt(t,5,y+2,'#ffc27a');const u=`TORP ${S.b.torp}`,x=tw(t)+13;R(x,y,tw(u)+7,11,'#0d0916b0');txt(u,x+3,y+2,'#dcc3c4')}
function dentro(){const t=S.av&&tarea();for(const x of[72,166])for(let i=0;i<4;i++){const k=roto('motor')?4:4+Math.sin(T*9+i*1.6+x)*3;R(x+7+i*17,138+k-3,9,5,'#a98f9b');R(x+11+i*17,133-3+k,2,6,'#7c6877')}if(roto('motor'))for(let i=0;i<3;i++){const u=(T*.8+i*.33)%1;C.globalAlpha=(1-u)*.5;O(100+i*3+u*5,134-u*20,3+u*5,'#8d7b92');C.globalAlpha=1}
 // timón que gira
 for(let i=0;i<8;i++){const a=i*TAU/8+Math.sin(T*.6)*.5;Li(312,80,312+Math.cos(a)*11,80+Math.sin(a)*11,'#6a4a30')}for(let i=0;i<26;i++){const a=i*TAU/26;R(312+Math.cos(a)*9-1,80+Math.sin(a)*9-1,2,2,'#c9843f')}O(312,80,2,'#ffc27a');
 if(t&&LLAMA[t]?.[0]=='radio'&&T%.7<.4)O(233,62,3,'#ff5a6a');for(let i=0;i<S.b.torp&&i<6;i++)R(376+i*4,92,3,6,'#c8385a');
 for(const n of NOMBRES){const[x,p,e]=lugarDe(n),m=S.b.g[n];persona(x,PISO[p]-(e==2?NOMBRES.indexOf(n)%2*16+7:0),e?-1:Math.cos(T*.35+NOMBRES.indexOf(n)*2)>0?1:-1,e?0:T*3,n,e);if(e==2||m.c>70)txt('Z',x+6,PISO[p]-36-(e?-10:0)-(T*5%6),'#b9a3d0');if(t=='trato'&&TRATOS[S.b.nt].q==n&&T%.8<.55){R(x-4,PISO[p]-46,9,12,'#ffc27a');R(x,PISO[p]-44,2,5,INK);R(x,PISO[p]-37,2,2,INK)}}for(let i=0;i<5;i++)if(S.b.preso)R(438+i*8,111,2,51,'#a98f9b');
 // agua y fuego
 if(S.hits){const h=S.hits*8;C.globalAlpha=.6;R(50,162-h,420,h,'#3f58a8');C.globalAlpha=.9;for(let i=0;i<53;i++)R(50+i*8,161-h+(Math.sin(T*3+i)>0?0:1),5,1,'#b7c8ff');for(let i=0;i<S.hits;i++)for(let j=0;j<9;j++){const u=(T*1.6+j/9)%1;R(FUGA[i]+u*14,122+u*u*(38-h),2,3,'#cfe0ff')}C.globalAlpha=1}
 if(fg)for(let i=0;i<26*Math.min(1.5,fg.v)+6;i++){const u=(T*(1+rnd(i))+rnd(i+9))%1,x=fg.x+(rnd(i+3)-.5)*44*Math.min(1.3,fg.v+.3),r=(1-u)*5*Math.min(1.3,.5+fg.v);O(x,PISO[fg.p]-3-u*32,r,u<.35?'#fff0a0':u<.65?'#ff9a3c':'#c8385a')}
 for(const c of chispa){C.globalAlpha=clamp(c.l);O(c.x,c.y,2+(1-c.l)*3,c.c)}C.globalAlpha=1;
 {const e=yo.esc,y=e?mix(PISO[yo.p],PISO[1-yo.p],e):PISO[yo.p];persona(yo.x,y,yo.m,e?e*18:yo.a,'yo');if(va2&&!e){const u=T%.6<.3?0:1;R(va2.x-4,PISO[va2.p]+1,9,1+u,'#ffc27a')}}
 C.globalCompositeOperation='lighter';for(const[a,b,p]of SALA)glow((a+b)/2,PISO[p]-48,46,S.hits>1||fg?'#7a1f3c':'#7a5a38',S.e.energia<20&&rnd(T*9|0)<.3?.1:.5);if(fg)glow(fg.x,PISO[fg.p]-14,60,'#ff7a30',.6);C.globalCompositeOperation='source-over';
 const m=meta();if(m&&T%.7<.5){const y=PISO[m[1]]-(t=='trato'?56:44);flecha(m[0],y+Math.sin(T*6)*2,1,'#0a0a14',1);flecha(m[0],y-1+Math.sin(T*6)*2,1,'#ffe0a0',1)}}
function controles(){const m=meta(),x0=NX();if(m){const X=m[0]-x0,y=NY()+PISO[m[1]]-24;if(X<6||X>W-6){const d=X<6?-1:1;O(d<0?12:W-13,y,10,'#0d0916');flecha(d<0?12:W-13,y,d,T%.7<.45?'#ffc27a':'#8a5426')}}
 if(!desk.land){R(0,H-CT(),W,CT(),'#1a1220');R(0,H-CT(),W,1,'#8d7b92')}const r=k=>rz(k).map(Math.round),b=(k,on)=>{const[x,y,w,h]=r(k);C.globalAlpha=desk.land?.85:1;plate(x,y,w,h,on?'#8f4354':'#33283a',M[4],K);C.globalAlpha=1;return[x+w/2,y+h/2]};
 for(const[k,d]of[['iz',-1],['de',1]]){const[x,y]=b(k,manda==d);flecha(x,y,d,'#f3dfd3')}{const c=ESCALAS.some(e=>Math.abs(e-yo.x)<60),[x,y]=b('su');flecha(x,y,yo.p?-1:1,c?'#ffc27a':'#7c6877',1)}acciones().forEach(([t],i)=>{if(Z['ac'+i].hidden)return;const[x,y,w,h]=r('ac'+i);boton(x,y,w,h,t,!i)})}
// Un submarino pequeño para el mar abierto
function mini(x,y,w,t=0){C.save();C.translate(x,y);C.rotate(t);C.drawImage(subL,-w/2,-w*.15,w,w*.26);C.restore()}
const pinta=(x,y,r)=>{for(let i=0;i<8;i++){const a=i*TAU/8;R(x+Math.cos(a)*(r+2)-1,y+Math.sin(a)*(r+2)-1,3,3,'#0a0a14')}O(x,y,r,'#0a0a14');O(x,y,r-1,'#3a3858');O(x-2,y-2,r/3|0,'#8d8ab0')};
function drawTimon(){mar();const a=MAR0(),b=MAR1(),sx=Math.min(54,W*.28);R(0,0,W,a-14,'#3c2c60');for(let i=0;i<14;i++)R(rnd(i)*W,rnd(i+7)*(a-18),1,1,'#d8c8f0');for(let i=0;i<W/8;i++)R(mod(i*8-nav.x,W+8)-8,a-14+(Math.sin(T*2+i)>0?0:1),6,1,'#b7a8e0');for(let x=0;x<W;x+=4){const y=b+20+Math.sin((x+nav.x)*.05)*4+Math.sin((x+nav.x)*.021)*5;R(x,y,4,H-y,'#0c0c26')}
 for(const o of nav.o){const X=o.x-nav.x+sx;if(X<-40||X>W+40)continue;let y=mix(a,b,o.y);const h=(b-a)*(.28+o.y*.3);if(o.bum&&T-o.bum<.5){C.globalCompositeOperation='lighter';glow(X,y,20+(T-o.bum)*90,'#ff7a50',1-(T-o.bum)*2);C.globalCompositeOperation='source-over'}if(o.ya||o.q=='carga'&&o.bum)continue;
  if(o.q=='mina'){y+=Math.sin(T*1.6+o.x)*7;for(let q=y+10;q<b+18;q+=5)R(X,q,1,3,'#0a0a14');pinta(X,y,8);if(T%1<.2)R(X,y-1,2,2,'#ff5a6a')}
  if(o.q=='caja'){y+=Math.sin(T*2+o.x)*3;C.globalCompositeOperation='lighter';glow(X,y,20,'#7a5a20',.8);C.globalCompositeOperation='source-over';plate(X-7,y-7,14,14,'#8a6a4a','#c09a6a','#4a3626');Li(X-5,y-5,X+4,y+4,'#ffc27a')}
  if(o.q=='roca'){P([[X-26,H],[X-15,b+18-h*.6],[X-4,b+18-h],[X+9,b+18-h*.85],[X+18,b+18-h*.4],[X+28,H]],'#0a0a18');P([[X-15,b+18-h*.6],[X-4,b+18-h],[X+1,b+18-h*.9],[X-8,b+18-h*.4]],'#2a2c54')}
  if(o.q=='hielo'){P([[X-30,a-20],[X-18,a-14+h*.5],[X-3,a-14+h],[X+10,a-14+h*.7],[X+28,a-20]],'#8fa8d8');P([[X-30,a-20],[X-18,a-14+h*.5],[X-3,a-14+h],[X-6,a-20]],'#cfe0ff')}
  if(o.q=='carga'){barco(X,a-13,1,.42,'#120e20','#7a3a52');const c=a-14+o.t*46;if(o.t){R(X-3,c-4,7,9,'#0a0a14');R(X-2,c-3,5,2,'#c8385a')}if(T%.4<.25)R(X-4,y,9,1,'#ff5a6a')}}
 const y=mix(a,b,nav.y);if(!(nav.inv>0&&T%.2<.1))mini(sx,y,68,clamp((nav.ty-nav.y)*1.2,-.3,.3));for(let i=0;i<5;i++){const u=(T*2+i/5)%1;C.globalAlpha=1-u;R(sx-36-u*22,y+Math.sin(i*3+T)*3,2,2,'#cfe0ff')}C.globalAlpha=1;
 if(nav.L-nav.x<W){const X=nav.L-nav.x+sx+18;R(X,a-34,60,H,'#1a1220');R(X,a-34,3,H,'#ffc27a');txt('BASE',X+8,a+20,'#ffc27a',2)}
 R(10,H-13,W-20,5,'#0d0916');R(11,H-12,(W-22)*clamp(nav.x/nav.L),3,'#7de0a0');txt('BASE',W-34,H-23,'#dcc3c4');if(nav.x<130&&T%1<.7){const t='ARRASTRA ARRIBA O ABAJO';txt(t,W/2-tw(t)/2,H-34,'#ffc27a')}}
function drawTubos(){const h=Math.round(H*.45);for(let i=0;i<h;i+=3)R(0,i,W,3,mezcla('#2a2048','#a0608e',i/h));for(let i=0;i<30;i++)R(mod(rnd(i)*500-tb.a,500)/500*W*1.6,rnd(i+9)*h*.7,1,1,'#d8c8f0');
 for(const s of tb.s){const X=vuelta(s.x,tb.a)+W/2;if(X<-60||X>W+60)continue;const m=s.m?T-s.m:0,y=h+2+Math.sin(T+s.x)*1;C.save();if(m){C.beginPath();C.rect(0,0,W,h+3);C.clip();C.translate(X,y+m*13);C.rotate(m*.16)}else C.translate(X,y);const f=s.q=='hospital';if(m<4)barco(0,0,s.q=='destructor'?2:1,s.k,f?'#d8d0e0':s.q=='destructor'?'#120e20':'#2a2030',f?'#c8385a':'#7a3a52');if(f){R(-1,-10*s.k-1,3,7,'#c8385a');R(-3,-10*s.k+1,7,3,'#c8385a')}C.restore();if(m&&m<1.2){C.globalCompositeOperation='lighter';glow(X,h-8,20+m*50,'#ff7a40',1-m*.8);C.globalCompositeOperation='source-over';for(let i=0;i<12;i++)O(X+(rnd(i)-.5)*40*m,h-10-m*46*rnd(i+4)+m*m*30,2,'#ffb070')}}
 for(let i=0;i<H-h;i+=3)R(0,h+i,W,3,mezcla('#4a4590','#12143a',i/(H-h)));for(let i=0;i<70;i++){const u=rnd(i+30)**2;R(mod(rnd(i)*500-tb.a*(1+u)+T*5,W+20)-10,h+u*(H-h),5+u*9,1,i%3?'#5d58a8':'#9a90d8')}
 if(tb.tp){const u=tb.tp.t,X=vuelta(tb.tp.x,tb.a)+W/2;for(let i=0;i<14;i++){const q=clamp(u-i*.03),y=mix(H-60,h+3,1-(1-q)**1.8);O(mix(W/2,X,q)+Math.sin(i+T*9),y,(1-q)*3+.6,i?'#9ab0f0':'#ffffff')}}
 // el lente del periscopio
 const r=Math.max(W,H)*.75,cx=W/2,cy=h;C.globalAlpha=.7;R(0,h,W/2-12,1,K);R(W/2+12,h,W/2,1,K);R(W/2,h-60,1,48,K);for(let i=-8;i<9;i++)R(cx+i*11,h-3,1,6,K);C.globalAlpha=1;for(const a of[-1,1]){R(cx+a*18-(a>0?0:6),h-20,6,1,'#ffc27a');R(cx+a*18,h-20,1,6,'#ffc27a')}
 if(!tb.s.some(s=>!s.m&&s.q!='hospital'&&Math.abs(vuelta(s.x,tb.a))<W/2)){const s=tb.s.find(s=>!s.m&&s.q!='hospital');if(s&&T%.7<.5)flecha(vuelta(s.x,tb.a)>0?W-12:12,h,Math.sign(vuelta(s.x,tb.a)),'#ff5a6a')}
 const u=clamp(1-tb.t/tb.lim);R(8,BANDA+18,W-16,5,'#0d0916');R(9,BANDA+19,(W-18)*u,3,u<.3&&T%.4<.2?'#fff0e0':'#c8385a');const l=tb.rec<=0&&!tb.tp&&S.b.torp>0,[x,y,w,q]=rz('fue').map(Math.round);boton(x,y,w,q,l?'FUEGO':'CARGANDO',l);const t=`HUNDE ${tb.meta-tb.ok}`;txt(t,W/2-tw(t)/2,H-64,'#ffc27a');if(tb.t<6){const t='DISPARA UN POCO ADELANTE';txt(t,W/2-tw(t)/2,h+30,'#f3dfd3')}}
const fondoPan=()=>{steel(W,H);g.globalAlpha=.35;R(0,0,W,H,K);g.globalAlpha=1};let FP=null;
function fondo2(t){if(!FP||FP.width!=W||FP.height!=H)FP=layer(W,H,fondoPan);C.drawImage(FP,0,0);txt(t,W/2-tw(t)/2,desk.land?H-12:H-76,'#ffc27a')}
function drawAveria(){fondo2(rep.fin?'LISTO':'GIRA CADA PERNO CON EL DEDO');const x=W/2,y=H/2;O(x,y,66,K);O(x,y,64,'#46505c');O(x,y,62,'#5b6672');O(x,y,20,K);O(x,y,18,'#2b3440');const t=SIST[rep.k][0].toUpperCase();txt(t,x-tw(t)/2,y-3,'#ffc27a');
 for(let i=0;i<4;i++){const[a,b]=PERNO(i),v=rep.p[i];O(a,b,14,K);O(a,b,13,'#33283a');for(let j=0;j<24*v;j++){const q=j/24*TAU-Math.PI/2;R(a+Math.cos(q)*12-1,b+Math.sin(q)*12-1,2,2,v>=1?'#7de0a0':'#ffc27a')}const q=v*TAU*1.4;P([0,1,2,3,4,5].map(j=>[a+Math.cos(q+j*TAU/6)*8,b+Math.sin(q+j*TAU/6)*8]),v>=1?'#a98f9b':'#c9843f');Li(a,b,a+Math.cos(q)*6,b+Math.sin(q)*6,K);if(v<1)for(let j=0;j<3;j++){const u=(T*1.1+j/3+i*.2)%1;C.globalAlpha=(1-u)*(1-v)*.5;O(a+(i%2?1:-1)*u*22,b-u*24,3+u*7,'#dcd4ff');C.globalAlpha=1}if(rep.i==i){const n=rep.ang??0;Li(a,b,a+Math.cos(n)*26,b+Math.sin(n)*26,'#f3dfd3');O(a+Math.cos(n)*26,b+Math.sin(n)*26,3,'#f3dfd3')}}}
function drawMorse(){fondo2(mo.fin?'':'TOCA CORTO   MANTEN LARGO');const x=W/2,y=H/2,n=mo.w.length;papelito(x-80,y-74,160,62,'#c9b6cc');[...mo.w].forEach((c,i)=>{const X=x-n*13+i*26;R(X+2,y-68,22,22,i<mo.i?'#2f8a6c':i==mo.i?'#ffd08a':'#a98f9b');if(i<=mo.i)txt(c,X+8,y-65,i<mo.i?'#fff':INK,2)});
 if(!mo.fin){const m=MORSE[mo.w[mo.i]],w=[...m].reduce((a,c)=>a+(c=='.'?12:26),0);let X=x-w/2,mal=T-(mo.mal??-9)<.35;[...m].forEach((c,i)=>{const q=mal?'#c8385a':i<mo.b.length?'#2f8a6c':INK;R(X+2,y-34,c=='.'?8:22,8,q);X+=c=='.'?12:26})}
 const d=mo.on?4:0;O(x,y+40,34,K);O(x,y+38,32,'#2b2231');O(x,y+34+d,26,K);O(x,y+32+d,25,mo.on?'#ffc27a':'#c8385a');O(x-6,y+25+d,7,mo.on?'#fff0c0':'#e0708a');if(mo.on){C.globalCompositeOperation='lighter';glow(x,y+32,70,'#ffb050',.6);C.globalCompositeOperation='source-over'}
 if(mo.fin){const t={MINAS:'SABES DONDE ESTAN LAS MINAS',NIEBLA:'HAY NIEBLA ARRIBA. BIEN',NORTE:'TODOS VAN AL NORTE'}[mo.w];txt(t,x-tw(t)/2,y-32,'#7a3548')}}
function drawDial(){fondo2('ARRASTRA HASTA OIR CLARO');const x=W/2,y=H/2+(desk.land?14:0),d=Math.abs(di.v-di.f),lim=clamp(1-d*5);plate(x-84,y-70,168,64,'#0d1a16',M[4],K);for(let i=0;i<160;i++){const r=(rnd(i+(T*20|0)*7)-.5)*44*(1-lim),o=Math.sin(i*.16+T*7)*17*Math.sin(i*.05+T*2)*(.15+lim);R(x-80+i,y-38+r+o,1,2,lim>.8?'#7de0a0':'#3f8a68')}
 plate(x-84,y+6,168,40,'#dcc3c4','#f3dfd3','#7c6877');for(let i=0;i<=32;i++)R(x-78+i*4.9,y+12,1,i%4?6:11,INK);for(let i=0;i<5;i++)txt(4+i*3,x-80+i*36,y+27,'#7a5a68');const X=x-78+di.v*156;R(X-1,y+8,3,34,'#c8385a');O(X,y+58,11,K);O(X,y+58,10,'#8f4354');O(X-3,y+55,3,'#e0708a');const t=lim>.95?'CLARO':lim>.4?'CERCA':'LEJOS';txt(t,x-tw(t)/2,y-86,lim>.95?'#7de0a0':'#ffc27a')}
function drawBase(){const y=Math.round(H*(desk.land?.6:.3));for(let i=0;i<y;i+=3)R(0,i,W,3,mezcla('#1a1438','#77508c',i/y));for(let i=0;i<30;i++)R(rnd(i)*W,rnd(i+5)*y*.7,1,1,'#d8c8f0');for(let i=0;i<7;i++){const x=i*W/6-10;R(x,y-26-rnd(i)*24,24,60,'#120e20');for(let j=0;j<4;j++)if(rnd(i*9+j)>.4)R(x+4+j%2*9,y-22+(j>>1)*8,3,3,'#ffc27a')}R(W*.78,y-70,3,70,'#0a0a14');R(W*.5,y-70,W*.36,3,'#0a0a14');Li(W*.55,y-67,W*.55,y-42,'#0a0a14');
 R(0,y,W,H,'#1a1c44');for(let i=0;i<60;i++)R(mod(rnd(i)*W+T*4,W),y+2+rnd(i+9)*(H-y),7,1,i%4?'#34386e':'#c98a5a');mini(W/2,y+3+Math.sin(T)*1,Math.min(W*.86,230));C.globalAlpha=.85;R(0,y+14,W,22,'#1a1c44');C.globalAlpha=1;R(0,y+16,W,4,'#6a4a3a');for(let i=0;i<W;i+=14)R(i,y+20,3,14,'#3a2a2a');['yo',...NOMBRES.filter(n=>S.b.preso!=n)].forEach((n,i)=>{const u=Math.min(1,S.t*.35-i*.18);if(u>0)persona(mix(W*.3,W*.62+i*15,u),y+16,1,u<1?T*10:0,n)})}
