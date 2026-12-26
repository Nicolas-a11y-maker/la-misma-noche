// Consolas técnicas: el puente (salir al punto y volver) y el taller de reparación. Usa lo que definen index.html y nave.js
// Girar con el dedo en círculo, o arrastrar en recta: a la derecha o arriba sube. Devuelve radianes
let rd=null;
const agarra=(x,y,cx,cy,r,m='')=>rd={x,y,cx,cy,r,m};
function giro(x,y){if(!rd)return 0;const dx=x-rd.x,dy=y-rd.y,ax=rd.x-rd.cx,ay=rd.y-rd.cy,l=Math.hypot(dx,dy);
 if(!rd.m){if(l<2)return 0;const r=Math.hypot(ax,ay);rd.m=r>rd.r*.35&&Math.abs(ax*dy-ay*dx)/r>l*.55?'g':'l'}
 const d=rd.m=='g'?mod(Math.atan2(y-rd.cy,x-rd.cx)-Math.atan2(ay,ax)+Math.PI,TAU)-Math.PI:rd.m=='h'?dx/rd.r:(dx-dy)/rd.r;rd.x=x;rd.y=y;return d}
// Dos cajas de mandos: una al lado de la otra, o una sobre otra
const CY=h=>42+Math.max(0,(H-46-h)>>1),NY0=()=>S.pan=='timon'?42:CY(118),NA=()=>desk.land?[(W>>1)-180,NY0()]:[(W-176)>>1,72],NB=()=>desk.land?[(W>>1)+4,NY0()]:[(W-176)>>1,194];
const visor=(t,v,x,y,c='#ffc27a')=>{txt(t,x,y,'#dcd2b0');R(x,y+9,40,11,'#0a0c0a');R(x+1,y+10,38,9,'#1c1410');txt(v,x+37-tw(v),y+11,c)};
function marco(x,y,w,h){if(T%.8<.55){for(const A of[x-1,x+w-5])for(const B of[y-1,y+h-1])R(A,B,6,2,'#ffc27a');for(const A of[x-1,x+w-1])for(const B of[y-1,y+h-5])R(A,B,2,6,'#ffc27a')}}

/* ---------- Misiones ---------- */
const MISION=[['Primera salida','Ve al punto y espera la orden.'],['Voces en el agua','Alguien usa nuestra radio. Averigua quién.'],['Niebla','Nadie ve nada arriba. Tampoco ellos.'],['Cacería','Van tras el 227. Dispara primero.'],['Mar de minas','El punto está rodeado. Ve despacio.'],['Alguien a bordo','Uno de los tuyos habla con ellos.'],['Última orden','Una más y vuelves a casa.']];
const TRABAJO={orden:'descifrar la orden',sintonia:'escuchar la radio',morse:'copiar el morse',combate:'hundir barcos'};
function informe(){const l=plan(S.n,S.d),o=l.filter(t=>TRABAJO[t]).map(t=>TRABAJO[t]);S.st='base';S.t=9;S.sale=0;calla();pone('',0);zones();
 cuadro(`Misión ${S.d+1} de ${DIAS.length}: ${MISION[S.d][0]}`,`${MISION[S.d][1]} En el punto: ${o.length>1?o.slice(0,-1).join(', ')+' y '+o.at(-1):o[0]}. Luego vuelve a la base.`,[['Zarpar',()=>{S.sale=.01;snd.sirena(0);snd.bomba()}],['Taller',taller]])}
const taller=()=>cuadro('Taller',`Chatarra: ${S.b.chat}`,[...mejoras(taller),['Volver',informe]]);
function pasoBase(dt){if(S.sale&&(S.sale+=dt)>2){S.sale=0;aBordo();abre('ida')}}

/* ---------- El puente ---------- */
const TEL=['PARA','LENTA','MEDIA','TODA'],VEL=[0,16,28,44],SONAR=130,OIDO=78,TY=i=>90-i*24;
const RUTA=[['mina','caja'],['mina','caja','roca'],['mina','mina','caja'],['barco','mina','caja'],['roca','mina','mina','caja'],['barco','roca','caja','mina'],['barco','mina','roca','mina','caja']];
function navega(ida){const b=S.b,{az}=azar(S.n*41+S.d*23+(ida?3:9)),q=RUTA[S.d],corta=!ida&&b.atajo,L=corta?430:620,a=(az()<.5?-1:1)*(.5+az()*.6),N=q.length+(corta?2:0),o=[];
 // cada cosa va cerca de la ruta, con sitio de sobra para rodearla
 for(let i=0;i<N;i++){const t=q[(i+(ida?0:1))%q.length],d=L*(.24+.68*i/N),l=(az()-.5)*(t=='caja'?46:t=='mina'?24:14);o.push({q:t,x:Math.sin(a)*d+Math.cos(a)*l,y:-Math.cos(a)*d+Math.sin(a)*l,v:t=='mina'&&b.aviso?1e9:-99,t:0,m:az()*TAU})}
 nav={ida,x:0,y:0,h:0,r:0,g:0,v:0,tel:0,prof:0,pd:0,o,tx:Math.sin(a)*L,ty:-Math.cos(a)*L,ping:-9,inv:0,t:0,k:''}}
const dista=o=>Math.hypot(o.x-nav.x,o.y-nav.y),lado=(x,y)=>mod(Math.atan2(x-nav.x,nav.y-y)-nav.h+Math.PI,TAU)-Math.PI;
const oido=o=>!o.ya&&(dista(o)<OIDO||T-o.v<9&&dista(o)<SONAR||o.v>1e8);
// Qué mando toca ahora y por qué: [mando, texto]
function orden(){const v=nav.o.filter(oido),b=v.find(o=>o.q=='barco'&&dista(o)<OIDO);if(b){if(nav.pd<60)return['pd','¡Barco encima! Baja la palanca METROS a 60.'];if(nav.tel>2)return['tel','Haces ruido. Baja las MAQUINAS a MEDIA.'];if(nav.prof<55)return['','Bajando...']}
 if(!nav.tel)return['tel','Sube la palanca MAQUINAS a MEDIA.'];
 const f=v.filter(o=>(o.q=='mina'||o.q=='roca'&&nav.prof>35)&&dista(o)<62&&Math.abs(lado(o.x,o.y))<(o.q=='roca'?.6:.42)).sort((a,b)=>dista(a)-dista(b))[0];if(f)return f.q=='roca'?['pd','¡Rocas al frente! Sube a 30 metros, o gira.']:['tim',`¡Mina al frente! Gira a la ${lado(f.x,f.y)>0?'izquierda':'derecha'}.`];
 if(b)return['','Callados. Ya casi pasan.'];if(Math.abs(lado(nav.tx,nav.ty))>.22&&!v.some(o=>o.q=='mina'&&dista(o)<40))return['tim','Gira el TIMON hasta poner la marca amarilla arriba.'];return['',nav.t<14?'Buen rumbo. PING muestra más lejos, pero hace ruido.':'Buen rumbo.']}
function pasoTimon(dt){nav.t+=dt;const m=VEL[nav.tel]*(1+S.b.niv.motor*.12)*(roto('motor')?.7:1)*(flojo('LEIVA')?.88:1);nav.v+=(m-nav.v)*Math.min(1,dt*1.3);if(nav.k!='tim')nav.r*=1-Math.min(1,dt*3.5);nav.h+=nav.r*dt*.95*clamp(nav.v/14);nav.x+=Math.sin(nav.h)*nav.v*dt;nav.y-=Math.cos(nav.h)*nav.v*dt;nav.prof+=clamp(nav.pd-nav.prof,-dt*13,dt*13);nav.inv-=dt;
 if(nav.tel==3){suma('energia',-dt*.7);suma('alerta',dt*.6)}if(nav.v>4&&cada(1.6-nav.v/44,dt))snd.motorcito();
 let peligro=0;for(const o of nav.o){if(o.ya)continue;if(o.q=='barco'){o.x+=Math.cos(o.m)*5*dt;o.y+=Math.sin(o.m)*5*dt}const d=dista(o);
  if(o.q=='caja'&&d<15){o.ya=1;S.b.chat+=2;snd.timbre();marca('MAS 2 CHATARRA')}
  if(o.q=='mina'&&d<11&&nav.inv<=0){o.ya=1;nav.inv=2;choque();if(!nav)return}
  if(o.q=='roca'&&d<18&&nav.prof>35&&nav.inv<=0){nav.inv=3;nav.v=4;choque();if(!nav)return}
  if(o.q=='barco'){if(d<58&&(nav.prof<50||nav.tel>2)){peligro=1;o.t+=dt;if(o.t>5.5&&nav.inv<=0){o.t=0;nav.inv=3;choque();if(!nav)return}}else o.t=Math.max(0,o.t-dt);if(d<OIDO&&cada(1.1,dt))snd.ping(1)}
  if(o.q=='mina'&&d<45)peligro=1}
 nav.pel=peligro;if(sayT<=0){const t=orden()[1];if($('say').textContent!=t)pone(t,-3,'pista')}
 if(Math.hypot(nav.tx-nav.x,nav.ty-nav.y)<24){if(!nav.ida)return llegaBase();cierra();snd.timbre();hecho();marca('EN EL PUNTO');tagT=2.4;pone('Llegamos al punto. Quédate atento.',2.6)}}
function tocaNav(x,y){const[a,b]=NB(),X=x-a,Y=y-b;nav.k='';if(Math.hypot(X-94,Y-50)<37){nav.k='tim';agarra(x,y,a+94,b+50,32);return}
 if(X>=0&&X<56&&Y>=0&&Y<118){nav.k='tel';return palancaNav(Y)}if(X>132&&X<=176&&Y>=0&&Y<118){nav.k='pd';return palancaNav(Y)}
 if(Math.abs(X-94)<30&&Y>90&&Y<118){nav.ping=T;suma('alerta',3);snd.ping(1);for(const o of nav.o)if(dista(o)<SONAR)o.v=Math.max(o.v,T)}}
function palancaNav(Y){const i=clamp(Math.round((90-Y)/24),0,3);if(nav.k=='tel'){if(i!=nav.tel){nav.tel=i;snd.timbre();snd.clunk();marca(TEL[i])}}else{const d=90-i*30;if(d!=nav.pd){nav.pd=d;snd.lever();snd.bomba();marca(d+' METROS')}}}
function mueveNav(x,y){if(nav.k=='tim'){const o=nav.g;nav.g+=giro(x,y);nav.r=clamp(nav.r+(nav.g-o)*.75,-1,1);if((o*4|0)!=(nav.g*4|0))snd.ratchet()}else if(nav.k)palancaNav(y-NB()[1])}
// Ventana al mar: el submarino de lado, a su profundidad, y lo que pasa cerca
function ventana(){const y=(desk.land?NB()[1]:194)+122,h=Math.min(90,H-y-6),w=desk.land?360:176,x=(W-w)>>1;if(h<34)return;R(x,y,w,h,'#0a0c0a');R(x+1,y+1,w-2,h-2,'#8a9482');const a=x+3,b=y+3,p=w-6,q=h-6,sup=b+8;C.save();C.beginPath();C.rect(a,b,p,q);C.clip();for(let i=0;i<q;i+=2)R(a,b+i,p,2,mezcla('#4a4590','#0c0e2c',i/q));R(a,b,p,8,'#7a5a94');nav.mar=(nav.mar||0)+nav.v*.02;
 for(let i=0;i<p/7;i++)R(a+mod(i*7-nav.mar*9,p+7)-7,sup-(Math.sin(T*2+i)>0?1:0),5,1,'#b7a8e0');for(let i=0;i<24;i++)R(a+mod(rnd(i)*p-nav.mar*(5+rnd(i+3)*9),p),sup+4+rnd(i+8)*(q-10),1,1,'#8d93d0');for(let i=0;i<p;i+=3)R(a+i,b+q-4-Math.sin((i+nav.mar*14)*.06)*2,3,9,'#0a0a1c');
 const Y=sup+2+nav.prof/90*(q-22);for(const o of nav.o){if(!oido(o)||dista(o)>70)continue;const l=lado(o.x,o.y),X=a+p*.4+Math.cos(l)*dista(o)*1.3;if(o.q=='barco'){barco(X,sup,1,.45,'#120e20','#7a3a52');if(o.t>4)R(X-1,sup+(o.t-4)*(Y-sup)/1.5,4,5,'#0a0a14')}if(o.q=='mina'){R(X,Y+4,1,q,'#0a0a14');O(X,Y,4,'#0a0a14');O(X,Y,3,'#5a3858')}if(o.q=='roca')P([[X-14,b+q],[X-3,sup+q*.42],[X+12,b+q]],'#0a0a18')}
 mini(a+p*.4,Y,64,clamp((nav.pd-nav.prof)*.012,-.2,.2));C.restore()}
function drawTimon(){fondo2('');ventana();const[a,b]=NA(),[x,y]=NB(),X=a+56,Y=b+59,k=48/SONAR,p=orden();caja(a,b,176,118);caja(x,y,176,118);
 // sonar: arriba es la proa; el mundo gira alrededor
 O(X,Y,53,'#0a0c0a');O(X,Y,51,'#8a9482');O(X,Y,49,'#08160f');for(const r of[16,32,48])for(let i=0;i<r*3;i++){const q=i/(r*3)*TAU;R(X+Math.cos(q)*r,Y+Math.sin(q)*r,1,1,'#1d4a35')}R(X-48,Y,97,1,'#143425');R(X,Y-48,1,97,'#143425');
 for(let i=0;i<12;i++){const q=i*TAU/12-nav.h-Math.PI/2;R(X+Math.cos(q)*46-.5,Y+Math.sin(q)*46-.5,2,2,i?'#4fd08a':'#ffffff')}
 const w=T*1.9%TAU;for(let i=0;i<14;i++){C.globalAlpha=(1-i/14)*.5;const q=w-i*.05-Math.PI/2;Li(X,Y,X+Math.cos(q)*48,Y+Math.sin(q)*48,'#3fae74')}C.globalAlpha=1;{const u=(T-nav.ping)/1.1;if(u<1)for(let i=0;i<90;i++){const q=i*TAU/90;R(X+Math.cos(q)*48*u,Y+Math.sin(q)*48*u,1,1,'#a8ffc8')}}
 for(const o of nav.o){if(!oido(o))continue;const d=dista(o)*k,q=lado(o.x,o.y);if(d>47)continue;const u=mod(w-q,TAU)/TAU,A=X+Math.sin(q)*d,B=Y-Math.cos(q)*d;C.globalAlpha=1-u*.55;if(o.q=='mina'){O(A,B,3,'#ff5a4a');for(const[e,f]of[[-4,0],[4,0],[0,-4],[0,4]])R(A+e,B+f,1,1,'#ff5a4a')}if(o.q=='roca')P([[A-6,B+5],[A,B-6],[A+6,B+5]],nav.prof>35?'#ff9a3c':'#8a7a4a');if(o.q=='caja'){R(A-3,B-3,6,6,'#ffd890');R(A-2,B-2,4,4,'#a8703a')}if(o.q=='barco'){P([[A-8,B-2],[A+8,B-2],[A+5,B+3],[A-6,B+3]],'#ff5a4a');R(A-2,B-6,4,4,'#ff5a4a')}C.globalAlpha=1}
 {const q=lado(nav.tx,nav.ty),d=Math.hypot(nav.tx-nav.x,nav.ty-nav.y)*k,r=Math.min(46,d),A=X+Math.sin(q)*r,B=Y-Math.cos(q)*r;O(A,B,5,'#0a0c0a');O(A,B,4,T%.6<.4?'#ffc27a':'#a8703a');if(d<46){const t=nav.ida?'PUNTO':'BASE';txt(t,A-tw(t)/2,B+7,'#ffc27a')}}
 P([[X,Y-7],[X+3,Y+5],[X-3,Y+5]],'#d8ffe8');P([[X-3,Y-52],[X+3,Y-52],[X,Y-46]],'#ffffff');
 visor('RUMBO',String(Math.round(mod(nav.h,TAU)*360/TAU)%360).padStart(3,'0'),a+116,b+7);visor('NUDOS',String(Math.round(nav.v/2)),a+116,b+29);visor('METROS',String(Math.round(nav.prof)),a+116,b+51,'#8fd0ff');visor('FALTA',String(Math.round(Math.hypot(nav.tx-nav.x,nav.ty-nav.y)*10)),a+116,b+73,'#7de0a0');foco(a+120,b+104,'#ff5a4a',nav.pel&&T%.5<.3);txt('PELIGRO',a+127,b+101,'#dcd2b0');
 // máquinas y profundidad: dos palancas con muescas
 const pal=(px,l,i,on,c)=>{R(px-4,y+12,8,86,'#0a0c0a');R(px-3,y+13,6,84,'#1a1e18');for(let j=0;j<4;j++){R(px-8,y+TY(j)+4,4,1,'#dcd2b0');const t=l[j];txt(t,px+(px>x+90?-12-tw(t):8),y+TY(j)+1,j==i?'#ffc27a':'#a9ac98')}const q=y+TY(i)+4;R(px-9,q-5,18,11,'#0a0c0a');R(px-8,q-4,16,9,on?'#ffc27a':'#c8385a');R(px-8,q-4,16,2,'#f08a9a')};
 pal(x+15,TEL,nav.tel,nav.k=='tel');pal(x+161,['90','60','30','0'],3-nav.pd/30,nav.k=='pd');placa('MAQUINAS',x+30,y+105);placa('METROS',x+152,y+105);
 // rueda del timón
 {const c=x+94,d=y+50,h=nav.k=='tim'?nav.g:nav.r*1.3;nav.g=nav.k=='tim'?nav.g:nav.r*1.3;O(c,d+2,33,'#0a0c0a');for(let i=0;i<8;i++){const q=i*TAU/8+h;Li(c,d,c+Math.cos(q)*35,d+Math.sin(q)*35,'#6a4a30');Li(c+1,d,c+1+Math.cos(q)*35,d+Math.sin(q)*35,'#94603a');O(c+Math.cos(q)*34,d+Math.sin(q)*34,2.5,i?'#c9843f':'#ffe0a0')}for(let i=0;i<120;i++){const q=i*TAU/120;R(c+Math.cos(q)*26-2,d+Math.sin(q)*26-2,4,4,i%15<2?'#e8a860':'#a8703a')}O(c,d,7,'#0a0c0a');O(c,d,6,'#c9843f');O(c-1,d-1,3,'#ffe0a0')}
 for(let i=-4;i<5;i++)R(x+94+i*7,y+7-Math.abs(i),1,3,'#dcd2b0');R(x+93+nav.r*28,y+4,3,6,'#ff5a4a');
 plate(x+72,y+94,44,18,T-nav.ping<.3?'#e0708a':'#8f4354','#e0708a','#4a1c28');txt('PING',x+94-tw('PING')/2,y+99,'#fff0e0');
 if(p[0]=='tel')marco(x+4,y+8,52,92);if(p[0]=='pd')marco(x+134,y+8,38,92);if(p[0]=='tim')marco(x+59,y+14,70,72);}

/* ---------- El taller: cada sistema se arregla distinto ---------- */
const PASOS={motor:['corta','saca','mete','aprieta','da'],bomba:['cierra','saca','mete','aprieta','abre'],tubos:['cierra','suelda','aprieta','abre']},PIEZA={motor:'BUJIA',bomba:'JUNTA',tubos:'TUBO'};
const PASOT={corta:['CORTA LUZ','Corta la luz: toca el interruptor.'],da:['PRUEBA','Todo firme. Prende la luz otra vez.'],cierra:['CIERRA','Hay presión. Gira la VALVULA a la derecha hasta cerrarla.'],abre:['PRUEBA','Todo firme. Gira la VALVULA a la izquierda para abrir.'],saca:['SACA','Saca la pieza quemada: arrástrala afuera.'],mete:['CAMBIA','Arrastra la pieza nueva del cajón al hueco.'],suelda:['SUELDA','Pasa el dedo despacio por toda la grieta.'],aprieta:['APRIETA','Gira cada perno a la derecha hasta el verde.']};
const PERNOS=[[74,26],[154,26],[74,92],[154,92]],HUECO=[114,59],GRIETA=[[88,50],[96,62],[104,54],[113,66],[122,55],[131,64],[140,57]],bien=v=>v>=.8&&v<=1;
const paso1=()=>PASOS[rep.k][rep.i],hacer=()=>rep.fin?'':rep.p.some(v=>v>1)?'Muy apretado. Devuélvelo un poco a la izquierda.':PASOT[paso1()][1];
function arregla(k){const{az}=azar(S.n*17+S.d*5+k.length);rep={k,i:0,sw:1,val:0,p:PERNOS.map(()=>.12+az()*.3),pz:null,s:Array(13).fill(0),u:0,g:0,que:''}}
function sigueRep(){rep.i++;snd.timbre();if(rep.i>=PASOS[rep.k].length){rep.i--;rep.fin=T;S.b.rota=S.b.rota.filter(k=>k!=rep.k);marca('FUNCIONA');snd.good()}}
const cajon=()=>{const[a,b]=NA();return[a+144,b+101]},hueco=()=>{const[a,b]=NB();return[a+HUECO[0],b+HUECO[1]]};
function tocaRep(x,y){const[a,b]=NB(),X=x-a,Y=y-b,t=paso1(),no=()=>{snd.clic();pone('Primero: '+PASOT[t][1][0].toLowerCase()+PASOT[t][1].slice(1),2.4,'mal')},cerca=([p,q],r)=>Math.hypot(x-p,y-q)<r;rep.que='';if(rep.fin)return;
 if(X>=0&&X<56&&Y>14&&Y<104){if(rep.k=='motor'){if(t!='corta'&&t!='da')return no();rep.sw=rep.sw?0:1;rep.sw?snd.lamp():snd.apaga();snd.clunk();return sigueRep()}if(t!='cierra'&&t!='abre')return no();rep.que='val';return agarra(x,y,a+28,b+56,20)}
 const i=PERNOS.findIndex(([p,q])=>Math.hypot(X-p,Y-q)<17);if(i>=0){if(t!='aprieta')return no();rep.que='perno';rep.u=i;return agarra(x,y,a+PERNOS[i][0],b+PERNOS[i][1],12)}
 if(cerca(cajon(),26)&&rep.k!='tubos'||cerca(hueco(),24)&&t!='suelda'){if(t=='saca'&&cerca(hueco(),24)||t=='mete'&&cerca(cajon(),26)){rep.que='pieza';rep.pz=[x,y];snd.toma();return}return no()}
 if(t=='suelda'&&X>60&&Y>34&&Y<84){rep.que='sopla';rep.l=[X,Y];solda(X,Y)}}
function solda(X,Y){if(Math.abs(Y-59)>22)return;const i=Math.round((X-88)/52*12);if(i<0||i>12)return;rep.f=[X,Y,T];if(!rep.s[i]){rep.s[i]=1;snd.brasa();for(let j=0;j<4;j++)chispa.push({x:X,y:Y,vx:(Math.random()-.5)*60,vy:-20-Math.random()*40,l:.6,c:'#fff0a0'})}if(rep.s.every(v=>v)){rep.que='';sigueRep()}}
function mueveRep(x,y){const[a,b]=NB();if(rep.fin)return;if(rep.que=='pieza')rep.pz=[x,y];if(rep.que=='sopla'){const l=rep.l,X=x-a,Y=y-b,n=Math.ceil(Math.abs(X-l[0])/3)||1;for(let q=1;q<=n&&rep.que;q++)solda(mix(l[0],X,q/n),mix(l[1],Y,q/n));rep.l=[X,Y]}
 if(rep.que=='val'){const o=rep.val;rep.val=clamp(o+giro(x,y)/(TAU*1.2));if((o*14|0)!=(rep.val*14|0)){snd.ratchet();if(rep.val<.9)snd.bomba()}if(paso1()=='cierra'?rep.val>.98:rep.val<.08){rep.que='';snd.clunk();sigueRep()}}
 if(rep.que=='perno'){const i=rep.u,o=rep.p[i],n=clamp(o+giro(x,y)/(TAU*1.4),0,1.3);rep.p[i]=n;if((o*14|0)!=(n*14|0))snd.ratchet();if(!bien(o)&&bien(n))snd.clunk()}}
function sueltaRep(){if(rep.que=='pieza'){const[x,y]=rep.pz,[a,b]=hueco(),d=Math.hypot(x-a,y-b),t=paso1();rep.pz=null;if(t=='saca'&&d>26||t=='mete'&&d<24){snd.clunk();sigueRep()}else snd.clic()}else if(rep.que=='perno'&&rep.p.every(bien))sigueRep();rep.que=''}
function pasoAveria(){if(!rep.fin&&sayT<=0){const t=hacer();if($('say').textContent!=t)pone(t,-3,'pista')}if(rep.fin&&T-rep.fin>1.3){cierra();S.b.chat++;if(S.av&&tarea()=='averia')hecho();else guarda()}}
// La pieza: vieja quemada o nueva
function pieza(x,y,k,v){const c=v?['#3a2a26','#5a3a30','#1a1210']:['#c9ccd0','#ffffff','#7c8a94'];if(k=='motor'){R(x-5,y-12,10,24,'#0a0c0a');R(x-4,y-11,8,9,v?'#6a4a3a':'#f0e2c4');R(x-4,y-2,8,5,c[2]);R(x-3,y+3,6,8,c[0]);R(x-3,y+3,2,8,c[1])}else{O(x,y,13,'#0a0c0a');O(x,y,12,c[0]);O(x-2,y-2,9,c[1]);O(x,y,7,'#0a0c0a');O(x,y,6,'#23281f');for(let i=0;i<6;i++){const q=i*TAU/6;R(x+Math.cos(q)*9-1,y+Math.sin(q)*9-1,2,2,c[2])}}}
function drawAveria(){fondo2('');const[a,b]=NA(),[x,y]=NB(),k=rep.k,l=PASOS[k],t=rep.fin?'':paso1(),con=k=='motor'?rep.sw:1-rep.val;caja(a,b,176,118);caja(x,y,176,118);
 // lista de pasos
 R(a+6,b+8,96,102,'#0a0c0a');papelito(a+8,b+10,92,98,'#e4d4b4');txt(SIST[k][0].toUpperCase(),a+14,b+15,'#8f4354');l.forEach((p,i)=>{const h=i<rep.i||rep.fin,Y=b+30+i*15;R(a+14,Y,8,8,INK);R(a+15,Y+1,6,6,h?'#2f8a6c':i==rep.i?'#ffd08a':'#e4d4b4');txt(PASOT[p][0],a+27,Y+1,h?'#2f8a6c':i==rep.i?INK:'#9a8a7a')});
 // relojes: presión o corriente, y fuerza del perno
 aguja(a+112,b+10,56,34,con*(rep.fin?.6:.92)+rnd(T*10|0)*.04*con,k=='motor'?'LUZ':'PRESION',1);aguja(a+112,b+50,56,34,rep.p[rep.u]/1.3,'FUERZA',1,[.61,.78]);
 R(a+112,b+90,56,22,'#0a0c0a');R(a+113,b+91,54,20,'#2b2a22');const nueva=k!='tubos'&&['saca','mete','corta','cierra'].includes(t);if(nueva&&!(t=='mete'&&rep.pz)){C.save();C.translate(a+144,b+101);C.rotate(k=='motor'?Math.PI/2:0);C.scale(.8,.8);pieza(0,0,k,0);C.restore()}else if(k!='tubos'&&!nueva)txt('VACIO',a+125,b+98,'#6a6658');else if(k=='tubos')txt('SOPLETE',a+119,b+98,'#c9843f');
 // interruptor o válvula
 if(k=='motor'){R(x+14,y+22,28,64,'#0a0c0a');R(x+15,y+23,26,62,'#b5a184');R(x+24,y+34,8,40,'#0a0c0a');const u=rep.sw?-1:1;P([[x+25,y+54],[x+31,y+54],[x+32,y+54+u*22],[x+24,y+54+u*22]],'#dcdcd0');O(x+28,y+54+u*22,7,'#0a0c0a');O(x+28,y+54+u*22,6,'#c8385a');O(x+26,y+52+u*22,2,'#f08a9a');txt('1',x+17,y+26,INK);txt('0',x+17,y+76,INK);foco(x+28,y+14,'#ff5a4a',rep.sw);placa('LUZ',x+28,y+96)}
 else{const q=rep.val*TAU*1.2,c=x+28,d=y+56;R(c-5,y+14,10,90,'#0a0c0a');R(c-4,y+14,8,90,'#7c6a4a');R(c-4,y+14,2,90,'#c09a6a');O(c,d,21,'#0a0c0a');for(let i=0;i<60;i++){const e=i*TAU/60;R(c+Math.cos(e)*18-2,d+Math.sin(e)*18-2,4,4,'#c8385a')}for(let i=0;i<5;i++){const e=q+i*TAU/5;Li(c,d,c+Math.cos(e)*18,d+Math.sin(e)*18,'#f08a9a');O(c+Math.cos(e)*18,d+Math.sin(e)*18,3,i?'#7a1f3c':'#ffe0a0')}O(c,d,5,'#0a0c0a');O(c,d,4,'#e8c46a');placa('VALVULA',x+30,y+106)}
 // la máquina abierta
 R(x+58,y+8,112,102,'#0a0c0a');R(x+59,y+9,110,100,'#6a7478');R(x+61,y+11,106,96,'#454f54');R(x+61,y+11,106,2,'#9aa6aa');for(let i=0;i<5;i++)R(x+88,y+16+i*4,52,2,'#2b3236');for(let i=0;i<4;i++)R(x+88,y+92+i*4,52,2,'#2b3236');Li(x+61,y+59,x+86,y+59,'#c9843f');Li(x+142,y+59,x+167,y+59,'#c9843f');
 const[hx,hy]=hueco();if(k=='tubos'){R(x+62,y+42,104,34,'#0a0c0a');R(x+62,y+44,104,30,'#7c8a94');R(x+62,y+46,104,6,'#b9c4cc');R(x+62,y+68,104,5,'#4c5a64');GRIETA.slice(1).forEach((p,i)=>{const q=GRIETA[i];Li(x+q[0],y+q[1],x+p[0],y+p[1],'#0a0c0a');Li(x+q[0],y+q[1]+1,x+p[0],y+p[1]+1,'#0a0c0a')});rep.s.forEach((v,i)=>{if(!v)return;const X=88+i*52/12,j=Math.min(5,i/2|0),p=GRIETA[j],q=GRIETA[j+1],u=clamp((X-p[0])/(q[0]-p[0]));O(x+X,y+mix(p[1],q[1],u),4,'#e8b45c');O(x+X-1,y+mix(p[1],q[1],u)-1,2,'#ffe0a0')})}
 else{O(hx,hy,22,'#0a0c0a');O(hx,hy,20,'#2b3236');O(hx,hy,16,'#15191b');if(!(t=='saca'&&rep.pz)&&t!='mete')pieza(hx,hy,k,['corta','cierra','saca'].includes(t))}
 PERNOS.forEach(([p,q],i)=>{const X=x+p,Y=y+q,v=rep.p[i],e=v*TAU*1.4,ok=bien(v);O(X,Y,14,'#0a0c0a');O(X,Y,13,'#2b3236');for(let j=0;j<26;j++){const u=j/26*1.3,n=u*TAU*.75-Math.PI*1.25;if(u<=v||u>=.8&&u<=1)R(X+Math.cos(n)*12-1,Y+Math.sin(n)*12-1,2,2,u<=v?v>1?'#ff5a4a':ok?'#7de0a0':'#ffc27a':'#2f6a4c')}P([0,1,2,3,4,5].map(j=>[X+Math.cos(e+j*TAU/6)*8,Y+Math.sin(e+j*TAU/6)*8]),ok?'#a9d0b8':'#c9843f');Li(X,Y,X+Math.cos(e)*6,Y+Math.sin(e)*6,'#0a0c0a');if(rep.que=='perno'&&rep.u==i&&rd){const n=Math.atan2(rd.y-Y,rd.x-X);Li(X,Y,X+Math.cos(n)*30,Y+Math.sin(n)*30,'#dcdcd0');Li(X+1,Y,X+1+Math.cos(n)*30,Y+Math.sin(n)*30,'#8a9482');O(X+Math.cos(n)*30,Y+Math.sin(n)*30,4,'#dcdcd0')}});
 if(!rep.fin&&con>.1)for(let j=0;j<6;j++){const u=(T*.9+j/6)%1;C.globalAlpha=(1-u)*.45*con;O(hx+Math.sin(j*3)*14+u*8,hy-u*44,3+u*8,'#dcd4ff')}C.globalAlpha=1;
 for(const c of chispa){C.globalAlpha=clamp(c.l*2);R(x+c.x,y+c.y,2,2,c.c)}C.globalAlpha=1;if(rep.que=='sopla'&&rep.f&&T-rep.f[2]<.2){C.globalCompositeOperation='lighter';glow(x+rep.f[0],y+rep.f[1],26,'#bfe0ff',1);C.globalCompositeOperation='source-over'}
 if(rep.pz)pieza(rep.pz[0],rep.pz[1],k,t=='saca');
 if(!rep.que){if(['corta','da','cierra','abre'].includes(t))marco(x+4,y+10,52,94);if(t=='saca')marco(hx-20,hy-20,40,40);if(t=='mete')marco(a+112,b+90,56,22);if(t=='suelda')marco(x+84,y+42,60,34);if(t=='aprieta'){const i=rep.p.findIndex(v=>!bien(v));if(i>=0)marco(x+PERNOS[i][0]-14,y+PERNOS[i][1]-14,28,28)}}}
