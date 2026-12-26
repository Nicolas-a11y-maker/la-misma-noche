// La base (cuartel, mando, taller y muelle), el ropero, el encendido del submarino y la mira de torpedos. Usa lo que definen index.html, nave.js y consola.js

/* ---------- La ropa ---------- */
const KEYR='misma-noche-ropa',GORRO=['GORRA','BOINA','LANA','CASCO','NADA'],CHAQ=[['ABRIGO','#c9843f','#8a5426'],['MARINA','#34508a','#1f3260'],['CUERO','#4a3a3e','#2a2024'],['VERDE','#5f7a48','#3c4f30'],['GALA','#e6e0d8','#a8a0a8'],['RAYAS','#34508a','#1f3260']],PANT=[['NEGRO','#241b2b'],['AZUL','#2b3f70'],['CAQUI','#8a7650'],['GRIS','#66646e']],DETALLE=['NADA','BUFANDA','GAFAS','BARBA','MEDALLA'];
const FILAS=[['CABEZA',GORRO],['ARRIBA',CHAQ.map(c=>c[0])],['ABAJO',PANT.map(c=>c[0])],['EXTRA',DETALLE]];
let traje=[0,0,0,0],vestido=false;
function cargaRopa(){const v=leeL(KEYR,null);vestido=!!v;traje=FILAS.map(([,l],i)=>Number.isInteger(v?.[i])&&l[v[i]]?v[i]:0);viste()}
function viste(){const[a,b,c,d]=traje;ROPA.yo=[CHAQ[b][1],CHAQ[b][2],'#e8b48c','#2b3a5a',PANT[c][1],a,d,b==5]}
function sombrero(x,Y,d,q){const v=d>0?1:-6;if(q==0){R(x-4,Y-30,8,2,'#dcc3c4');R(x+v,Y-27,5,1,'#0a0a14')}if(q==1){R(x-5,Y-31,10,3,'#8f2a3c');R(x-4,Y-32,6,1,'#c8385a')}if(q==2){R(x-4,Y-32,8,5,'#2f6a5c');R(x-4,Y-28,8,1,'#7de0a0')}if(q==3){R(x-4,Y-33,8,2,'#6d7656');R(x-5,Y-31,10,3,'#5a6248');R(x-6,Y-28,12,1,'#333a28')}if(q==5){R(x-5,Y-32,10,3,'#1c2036');R(x-4,Y-29,8,1,'#ffc27a');R(x+v,Y-28,5,1,'#0a0a14')}}
function adorno(x,Y,d,q,h){if(q==1){R(x-4,Y-20,8,3,'#c8385a');R(x-d*4-1,Y-18,2,7,'#a0284a')}if(q==2){R(d>0?x:x-4,Y-26,5,3,'#0a0a14');R(d>0?x+1:x-3,Y-25,3,1,'#9fe0ff')}if(q==3){R(d>0?x-1:x-3,Y-22,5,2,h);R(d>0?x-2:x+1,Y-24,2,3,h)}if(q==4){R(x+d,Y-17,2,2,'#c8385a');R(x+d,Y-15,2,2,'#ffd86a')}}
function tocaRopa(x,y){const[a,b]=NB(),X=x-a,i=Math.floor((y-b-6)/27);if(X<0||X>176||i<0||i>3)return;const n=FILAS[i][1].length;traje[i]=mod(traje[i]+(X<88?-1:1),n);viste();guardaL(KEYR,traje);vestido=true;snd.papel()}
function drawRopero(){fondo2('');const[a,b]=NA(),[x,y]=NB();caja(a,b,176,118);caja(x,y,176,118);
 // casillero abierto con espejo
 R(a+8,b+8,58,102,'#0a0c0a');R(a+9,b+9,56,100,'#46606a');R(a+12,b+12,50,94,'#1b2a32');R(a+12,b+20,50,2,'#8a9482');CHAQ.forEach(([,c,o],i)=>{const X=a+15+i*8,d=traje[1]==i?5:0;R(X+2,b+22,1,4,'#dcd2b0');P([[X,b+27+d],[X+6,b+27+d],[X+7,b+58+d],[X-1,b+58+d]],c);R(X,b+29+d,2,28,o)});R(a+12,b+72,50,2,'#8a9482');PANT.forEach(([,c],i)=>{R(a+15+i*12,b+82-(traje[2]==i?4:0),10,6,c);R(a+15+i*12,b+82-(traje[2]==i?4:0),10,1,'#ffffff40')});
 R(a+74,b+8,94,102,'#0a0c0a');R(a+75,b+9,92,100,'#c9843f');R(a+78,b+12,86,94,'#5b7c8a');P([[a+78,b+60],[a+126,b+12],[a+142,b+12],[a+78,b+76]],'#6f93a0');R(a+78,b+98,86,8,'#3f5862');C.save();C.beginPath();C.rect(a+78,b+12,86,94);C.clip();C.translate(a+121,b+102);C.scale(2.7,2.7);persona(0,0,1,0,'yo');C.restore();
 FILAS.forEach(([t,l],i)=>{const Y=y+6+i*27;txt(t,x+88-tw(t)/2,Y+1,'#dcd2b0');R(x+36,Y+9,104,14,'#0a0c0a');R(x+37,Y+10,102,12,'#1c1410');const q=l[traje[i]];txt(q,x+88-tw(q)/2,Y+13,'#ffc27a');plate(x+7,Y+2,26,22,'#8f4354','#e0708a','#4a1c28');plate(x+143,Y+2,26,22,'#8f4354','#e0708a','#4a1c28');flecha(x+20,Y+13,-1,'#fff0e0');flecha(x+156,Y+13,1,'#fff0e0')})}

/* ---------- Caminar por la base ---------- */
const BW=1190,BP=130,LUGAR={cuartel:[60,'CUARTEL'],ropero:[216,'ROPERO'],mando:[338,'MANDO'],taller:[560,'TALLER'],muelle:[905,'SUB 227']};
// gente de la base: [ropa, dónde, cuánto camina, qué dice]
const TROPA=[['SOL',150,10,'Dormí dos horas. Ya es algo.'],['MEC',486,0,'Con chatarra te mejoro lo que quieras.'],['SOL',690,34,'El 309 volvió anoche. Sin un solo torpedo.'],['MAR',800,26,'Arriba hay niebla. Buena suerte.'],['SOL',1075,30,'Hoy salen tres submarinos. Ustedes van primero.']];
const enTropa=i=>{const[,x,r]=TROPA[i],u=T*.35/(r?r/30:1)+i*2;return[x+Math.sin(u)*r,Math.cos(u)>0?1:-1,r&&Math.abs(Math.cos(u))>.25?T*8:0]};
function informe(){S.st='base';S.t=0;S.sale=S.sube=0;S.lista=0;S.enc=0;S.pan=null;va2=null;manda=0;red=0;yo={x:60,p:0,m:1,a:0,esc:0};calla();pone('',0);snd.sirena(0);zones()}
const metaBase=()=>S.sale||S.sube?null:[LUGAR[S.lista?'muelle':vestido?'mando':'ropero'][0],0];
function accBase(){if(S.sale||S.sube)return[];const l=[],c=(k,r=24)=>Math.abs(yo.x-LUGAR[k][0])<r;if(c('ropero'))l.push(['ROPA',()=>{vestido=true;S.pan='ropero';snd.slide();pone('',0);zones()}]);if(c('mando',34))l.push(['MISION',ordenes]);if(c('taller',34))l.push(['TALLER',taller]);
 if(c('muelle',34))l.push(['SUBIR',()=>{if(!S.lista)return pone('Primero pide la misión en MANDO.',2.4,'mal');S.sube=.01;va2=null;manda=0;snd.lever();zones()}]);
 const i=TROPA.findIndex((_,i)=>Math.abs(enTropa(i)[0]-yo.x)<16);if(i>=0&&l.length<2)l.push(['HABLAR',()=>{snd.clic();pone(TROPA[i][3],3.2)}]);return l}
function ordenes(){const l=plan(S.n,S.d),o=l.filter(t=>TRABAJO[t]).map(t=>TRABAJO[t]);habla(MISION[S.d][1]);cuadro(`Misión ${S.d+1} de ${DIAS.length}: ${MISION[S.d][0]}`,`${GUERRA[S.d]} ${MISION[S.d][1]} Hay que ${o.length>1?o.slice(0,-1).join(', ')+' y '+o.at(-1):o[0]}. Tienes ${hora(plazo())} en el punto.${S.b.regla?' Hoy: '+REGLAS[S.b.regla]:''}`,[['Aceptar',()=>{S.lista=1;snd.sello()}]])}
const taller=()=>cuadro('Taller',`Chatarra: ${S.b.chat}`,[...mejoras(taller),['Volver',()=>{}]]);
function pasoBase(dt){if(!$('cuadro').hidden)return;if(S.sale){if((S.sale+=dt)>2.6){S.sale=0;S.st='sub';abre('ida')}return}
 if(S.sube){if((S.sube+=dt)>1){S.sube=0;aBordo();abre('ida')}return}
 if(S.pan){if(sayT<=0)pone('Toca las flechas y elige tu ropa.',-3,'pista');return}
 caminar(dt);const n=S.nz;S.nz=accBase().map(a=>a[0]).join();if(n!=S.nz)zones();if(cada(7,dt))snd.clunk();if(cada(4.3,dt)&&Math.abs(yo.x-486)<220)snd.brasa();
 if(sayT<=0){const t=S.lista?'Ve al MUELLE y sube al SUB 227.':vestido?'El comandante te espera en MANDO.':'Es temprano. Ve al ROPERO y vístete.';if($('say').textContent!=t)pone(t,-3,'pista')}}

/* ---------- Dibujo de la base ---------- */
let BL=null;const uboot=(x,y,w,n,c,q)=>{const k=w/200,p=l=>l.map(([a,b])=>[x+a*k,y+b*k]);P(p([[-100,-2],[-84,-13],[84,-13],[100,-5],[88,10],[-90,10]]),'#0a0a14');P(p([[-97,-2],[-83,-11],[83,-11],[96,-5],[86,8],[-88,8]]),c);P(p([[-83,-11],[83,-11],[92,-6],[-90,-6]]),q);P(p([[-18,-12],[-14,-36],[16,-36],[22,-12]]),'#0a0a14');P(p([[-15,-12],[-12,-34],[14,-34],[18,-12]]),c);R(x-12*k,y-34*k,26*k,2,q);R(x+2*k,y-50*k,2,15*k,'#0a0a14');R(x+2*k,y-50*k,5,2,'#0a0a14');txt(n,x-tw(n)/2+1,y-27*k,'#dcd2b0');Li(x-90*k,y-12*k,x-12*k,y-33*k,'#0a0a14');Li(x+92*k,y-10*k,x+14*k,y-33*k,'#0a0a14');R(x+44*k,y-19*k,20*k,2,'#0a0a14');R(x+48*k,y-18*k,8*k,7*k,'#0a0a14');for(let i=0;i<w/9;i++)R(x-84*k+i*8,y-2*k,2,1,'#0a0a1480')};
function pintaBase(){const T0=34,muro=(a,b,c)=>{for(let i=T0;i<BP;i+=3)R(a,i,b-a,3,mezcla(c,'#120e1a',.12+.5*Math.abs(i-86)/60));speck(a,T0,b-a,BP-T0,(b-a),[mezcla(c,'#120e1a',.4),mezcla(c,'#ffffff',.08)],a,6)},rot=(t,x)=>{R(x,T0+8,tw(t)+8,12,'#120c18');txt(t,x+4,T0+11,'#ffc27a')};
 muro(10,250,'#5e5668');muro(254,440,'#5a6656');muro(444,620,'#66584c');muro(624,BW-10,'#4a5268');
 // techo de cemento
 R(0,T0-14,BW,14,'#0d0b16');R(0,T0-13,BW,11,'#6a6674');R(0,T0-13,BW,2,'#9a96a4');speck(0,T0-11,BW,8,500,['#575362','#7d7988'],3,7);for(let i=20;i<BW;i+=46)R(i,T0-13,1,11,'#3a3646');for(const x of[0,250,440,620,BW-10]){R(x,T0,x?x>1000?10:4:10,BP-T0,'#0d0b16');R(x+1,T0,x&&x<1000?2:8,BP-T0,'#7d7988')}for(const x of[250,440,620]){R(x-1,BP-42,6,42,'#120e1a')}
 rot('CUARTEL',18);rot('MANDO',262);rot('TALLER',452);rot('MUELLE',632);
 // cuartel: literas y casilleros
 for(const x of[26,88])for(const y of[78,104]){R(x,y,54,3,'#2b2231');R(x+2,y-5,50,5,y>90?'#5f7a48':'#8f4354');R(x+2,y-7,12,5,'#dcc3c4');R(x,y-20,2,BP-y+20,'#2b2231');R(x+53,y-20,2,BP-y+20,'#2b2231')}P([[36,70],[44,68],[72,70],[74,73],[34,73]],'#5f7a48');O(33,69,3,'#e0b090');for(let i=0;i<4;i++){const x=186+i*15;plate(x,72,14,BP-72,i==2?'#8f4354':'#46606a',i==2?'#e0708a':'#7c9aa4','#22323a');for(let j=0;j<3;j++)R(x+3,78+j*3,8,1,'#1b2a32');R(x+10,98,2,5,'#dcd2b0')}R(156,60,20,26,'#e4d4b4');R(156,60,20,6,'#c8385a');
 // mando: mapa, mesa del comandante y radio
 R(300,48,84,50,'#0a0c0a');R(302,50,80,46,'#3f6a7a');P([[302,50],[326,50],[318,64],[330,74],[312,96],[302,96]],'#b5a184');P([[362,96],[356,82],[370,70],[382,72],[382,96]],'#b5a184');for(let i=1;i<6;i++)R(302+i*14,50,1,46,'#5a8696');for(let i=1;i<4;i++)R(302,50+i*12,80,1,'#5a8696');for(const[x,y]of[[338,62],[350,78],[344,90]]){R(x,y,3,3,'#c8385a')}Li(322,86,339,64,'#ffc27a');Li(339,64,351,80,'#ffc27a');
 R(312,108,54,4,'#94603a');R(314,112,50,BP-112,'#6a4a30');R(318,115,18,12,'#543820');R(342,115,18,12,'#543820');R(320,104,12,4,'#e4d4b4');R(350,100,2,8,'#2b2231');P([[345,100],[357,100],[354,95],[348,95]],'#2f8a6c');plate(398,84,34,26,'#4c564a','#8a9482','#1a1e18');for(let i=0;i<3;i++)O(405+i*10,91,3,'#e8b45c');R(402,99,26,6,'#0c1c14');R(396,110,38,3,'#6a4a30');R(398,113,3,BP-113,'#3d2a35');R(429,113,3,BP-113,'#3d2a35');R(268,62,16,30,'#a0284a');R(268,62,16,2,'#ffc27a');O(276,76,4,'#ffc27a');
 // taller: torpedo en su carro, motor y herramientas
 R(452,58,70,28,'#4a3a30');for(let i=0;i<7;i++){R(457+i*9,62,2,14+i%3*4,'#b9c4cc');R(455+i*9,62,6,3,'#8a9482')}R(532,104,78,10,'#0a0c0a');R(533,105,76,8,'#7c8a94');R(533,105,76,3,'#c9d4dc');P([[609,105],[617,109],[609,113]],'#c8385a');R(530,101,4,16,'#c9843f');for(const x of[546,594]){R(x-6,115,12,3,'#3d2a35');O(x,123,6,'#0a0c0a');O(x,123,4,'#6a6674')}plate(536,66,46,30,'#46505c','#7c8a94','#1b2632');for(let i=0;i<3;i++)R(541+i*13,71,9,12,'#1b2632');R(540,88,38,3,'#c9843f');R(576,60,2,8,'#0a0c0a');R(456,108,34,4,'#94603a');R(458,112,3,BP-112,'#5a3a26');R(485,112,3,BP-112,'#5a3a26');R(462,101,10,7,'#c8385a');
 // muelle: tres dársenas, cada una con su submarino
 for(let i=0;i<3;i++){const a=640+i*182,b=a+168;R(a,56,b-a,68,'#141a34');for(let j=0;j<12;j++)R(a,56+j*3,b-a,3,mezcla('#3a4272','#141a34',j/12));R(a,56,b-a,2,'#8d93b8');P([[a,56],[a+12,56],[a,72]],'#4a5268');P([[b,56],[b-12,56],[b,72]],'#4a5268');R(a,110,b-a,16,'#1c2450');txt('0'+(i+1),a+6,76,'#8d93b8')}
 uboot(724,111,146,'114','#3a4a52','#5b6f76');uboot(1088,111,146,'309','#4a4440','#75695f');for(const x of[626,812,994]){R(x,50,12,BP-50,'#0d0b16');R(x+1,50,10,BP-50,'#7d7988');R(x+1,50,2,BP-50,'#a8a4b2');R(x+1,100,10,4,'#c9843f')}
 // suelo y agua de adelante
 R(0,BP,BW,3,'#a8a4b2');R(0,BP+3,BW,12,'#4c485a');for(let i=0;i<BW;i+=26)R(i,BP+3,1,12,'#332f40');for(let i=628;i<BW;i+=16)P([[i,BP+3],[i+8,BP+3],[i+4,BP+7],[i-4,BP+7]],'#ffc27a');R(0,BP+15,BW,45,'#15122a');speck(0,BP+15,BW,45,500,['#1e1a38','#100d20'],7,9);for(const x of[660,770,850,980,1040,1140]){R(x,BP-6,7,6,'#0a0a14');R(x-1,BP-8,9,3,'#3a3646')}
 for(const[x,y,w,h]of[[1150,114,20,16],[1156,100,14,14],[606,118,12,12]]){plate(x,y,w,h,'#6d7656','#9aa67c','#333a28');R(x+3,y+h/2,w-6,1,'#333a28')}
 for(const x of[130,346,530,724,905,1088]){R(x-7,T0,14,3,'#0a0a14');R(x-5,T0+3,10,2,'#fff0c0')}}
function drawBase(){for(let i=0;i<H;i+=3)R(0,i,W,3,mezcla('#1a1438','#77508c',clamp(i/(NY()+40))));for(let i=0;i<30;i++)R(rnd(i)*W,rnd(i+5)*(NY()+18),1,1,'#d8c8f0');const x0=NX(),y0=NY(),l=T*.25;
 for(const[p,q]of[[.2,1],[.75,-1]]){const X=W*p,a=Math.sin(l*q+p*9)*.5;C.globalAlpha=.1;P([[X,y0+20],[X+Math.sin(a)*160-16,y0+20-Math.cos(a)*160],[X+Math.sin(a)*160+16,y0+20-Math.cos(a)*160]],'#fff0c0');C.globalAlpha=1}
 R(0,y0+NH-1,W,H,'#15122a');BL??=layer(BW,NH,pintaBase);C.save();C.translate(-x0,y0);C.drawImage(BL,0,0);txt(cur().hoy,160,72,INK);
 // agua, el 227 y la grúa que lleva un torpedo
 {const u=S.sale||0,X=905+u*u*46;C.save();if(!u){C.beginPath();C.rect(824,50,168,80);C.clip()}uboot(X,110+Math.sin(T)*.8,152,'227','#2f5a58','#5b8a82');if(u)for(let i=0;i<16;i++)R(X-80-rnd(i)*50*u,114+rnd(i+4)*10,8,1,'#cfe0ff');C.restore()}
 for(let i=0;i<60;i++){const X=640+i%3*182+mod(rnd(i)*168+T*4,160);R(X,116+rnd(i+9)*9,6,1,i%4?'#5a68a8':'#c9a06a')}
 {const X=905+Math.sin(T*.22)*220;R(630,40,BW-650,3,'#0a0a14');R(X-9,38,18,8,'#c9843f');R(X-9,38,18,2,'#ffc27a');R(X,46,1,14,'#0a0a14');R(X-20,60,40,6,'#0a0c0a');R(X-19,61,38,4,'#7c8a94');P([[X+20,60],[X+25,63],[X+20,66]],'#c8385a')}
 if(!S.sale){R(896,112,16,19,'#0a0a14');R(897,113,14,17,'#8a6a4a');for(let i=0;i<4;i++)R(897,115+i*4,14,1,'#4a3626')}
 // comandante, radista, mecánico con chispas y pelotón
 persona(338,BP-14,yo.x<338?-1:1,0,'JEFE');R(312,BP-22,54,4,'#94603a');R(314,BP-18,50,18,'#6a4a30');R(318,BP-15,18,12,'#543820');R(342,BP-15,18,12,'#543820');R(320,BP-26,12,4,'#e4d4b4');persona(392,BP,1,0,'MAR');
 TROPA.forEach(([k],i)=>{const[x,d,a]=enTropa(i);persona(x,BP,d,a,k)});if(T%3<1.4){for(let i=0;i<8;i++){const u=(T*2.4+i/8)%1;R(494+u*14*(rnd(i)+.3),BP-14+u*u*14-rnd(i+3)*4,1,1,i%2?'#fff0a0':'#ff9a3c')}C.globalCompositeOperation='lighter';glow(495,BP-12,26,'#9fc8ff',.5+rnd(T*20|0)*.5);C.globalCompositeOperation='source-over'}
 for(let i=0;i<4;i++){const u=mod(T*16+i*13,1100),X=u<550?640+u:1190-(u-550);persona(X,BP+11,u<550?1:-1,T*8+i*.2,'SOL')}
 if(!S.sale)NOMBRES.filter(n=>S.b.preso!=n).forEach((n,i)=>persona(862+i*16,BP,1,0,n));
 if(!S.sale){const u=S.sube||0,y=BP-u*18;if(u<.8)persona(mix(yo.x,904,clamp(u*3)),y,yo.m,u?T*10:yo.a,'yo');if(va2){const q=T%.6<.3?0:1;R(va2.x-4,BP+1,9,1+q,'#ffc27a')}}
 C.globalCompositeOperation='lighter';for(const x of[130,346,530,724,905,1088])glow(x,40,60,'#7a6038',.55);C.globalCompositeOperation='source-over';const m=metaBase();if(m&&T%.7<.5){const y=BP-(S.lista?66:46)+Math.sin(T*6)*2;flecha(m[0],y,1,'#0a0a14',1);flecha(m[0],y-1,1,'#ffe0a0',1)}
 C.restore();if(!S.sale&&!S.sube)controles()}

/* ---------- Encender el submarino ---------- */
let en=null;const ENC=[['BATERIA','Está apagado. Levanta la tapa roja de BATERIA.'],['CIRCUITOS','Mantén cada interruptor hasta que prenda su luz.'],['DIESEL','Gira la llave DIESEL a la izquierda para abrir.'],['AIRE','Mantén la palanca AIRE. Suelta en el verde.'],['ARRANCA','Mantén el botón ARRANCA hasta que prenda.']];
const empieza2=()=>{en={i:0,tapa:0,c:[0,0,0],u:0,val:1,aire:0,rpm:0,luz:0,que:'',fin:0}};
function sigueEn(){en.i++;en.que='';snd.timbre()}
function tocaEn(x,y){const[a,b]=NB(),X=x-a,Y=y-b,[c,d]=NA(),u=Math.floor((x-c-94)/25),q=u>=0&&u<3&&y>d+80&&y<d+118;if(en.fin||!q&&(X<0||X>176||Y<0||Y>118))return;const k=q?1:X<48?0:X<102?2:X<130?3:4;if(k!=en.i){snd.clic();return pone(k<en.i?'Eso ya está. '+ENC[en.i][1]:'Primero: '+ENC[en.i][0]+'.',2,'mal')}sayT=0;
 if(k==0&&!en.tapa){en.tapa=1;return snd.lever()}if(k==1){if(en.c[u]>=1)return snd.clic();en.u=u;en.que='cir';return snd.toma()}if(k==0){en.luz=1;snd.lamp();snd.clunk();return sigueEn()}if(k==2){en.que='val';return agarra(x,y,a+76,b+52,20)}en.que=k==3?'aire':'arr';snd.lever()}
function mueveEn(x,y){if(en.que!='val')return;const o=en.val;en.val=clamp(o+giro(x,y)/(TAU*1.2));if((o*14|0)!=(en.val*14|0)){snd.ratchet();snd.bomba()}if(en.val<.08){en.val=0;snd.clunk();sigueEn()}}
function sueltaEn(){if(en.que=='aire'&&en.aire>=.62&&en.aire<=.88){snd.clunk();sigueEn()}if(en.que=='cir'&&en.c[en.u]<1){en.c[en.u]=0;snd.clic()}en.que=''}
function pasoEn(dt){if(en.fin){if(cada(.16,dt))snd.motorcito();if(T-en.fin>1.6){en=null;S.pan=null;S.enc=1;S.st='base';S.sale=.01;snd.sirena(0);pone('',0);zones()}return}
 if(en.que=='cir'&&(en.c[en.u]+=dt*2.2)>=1){en.c[en.u]=1;en.que='';snd.lamp();destello.push({x:NA()[0]+106+en.u*25,y:NA()[1]+84,t:T});if(en.c.every(v=>v>=1))sigueEn()}
 if(en.que=='aire'){en.aire+=dt*.42;if(cada(.13,dt))snd.brasa();if(en.aire>1){en.aire=0;en.que='';snd.grave();pone('Mucho aire. Suelta cuando llegue al verde.',2.4,'mal')}}else if(en.i==3)en.aire=Math.max(0,en.aire-dt*.12);
 if(en.que=='arr'){en.rpm+=dt*.45;shake=Math.max(shake,.12);if(cada(mix(.42,.14,en.rpm),dt))snd.motorcito();if(en.rpm>=.85){en.fin=T;en.que='';shake=.5;snd.motor();snd.good();marca('MOTOR EN MARCHA');tagT=1.6}}else en.rpm=Math.max(0,en.rpm-dt*.5);
 if(sayT<=0){const t=en.tapa&&!en.i?'Ahora sube el interruptor BATERIA.':ENC[en.i][1];if($('say').textContent!=t)pone(t,-3,'pista')}}
function drawEnciende(){fondo2('');const[a,b]=NA(),[x,y]=NB(),f=en.fin;caja(a,b,176,118);caja(x,y,176,118);
 R(a+6,b+8,80,102,'#0a0c0a');papelito(a+8,b+10,76,98,'#e4d4b4');txt('ENCENDER',a+14,b+15,'#8f4354');ENC.forEach(([t],i)=>{const h=i<en.i||f,Y=b+30+i*16;R(a+13,Y,8,8,INK);R(a+14,Y+1,6,6,h?'#2f8a6c':i==en.i?'#ffd08a':'#e4d4b4');txt(t,a+25,Y+1,h?'#2f8a6c':i==en.i?INK:'#9a8a7a')});
 aguja(a+94,b+9,74,22,en.luz*.78,'VOLTIOS',en.luz);aguja(a+94,b+34,74,22,en.aire,'AIRE',en.luz,[.62,.88]);aguja(a+94,b+59,74,22,f?.86+Math.sin(T*30)*.03:en.rpm+(en.rpm?rnd(T*20|0)*.05:0),'VUELTAS',en.luz);
 for(let i=0;i<3;i++){const X=a+95+i*25,v=en.c[i],p=Math.round(muelle('c'+i,v>=1||en.que=='cir'&&en.u==i?-1:1)*7);plate(X,b+86,23,26,'#b5a184','#dcd2b0','#5a4c38');foco(X+18,b+91,'#7dff9a',v>=1||v>0&&T%.12<.06);R(X+6,b+92,7,15,K);P([[X+8,b+99],[X+11,b+99],[X+13,b+99+p],[X+6,b+99+p]],'#dcdcd0');O(X+9.5,b+99+p,3,'#f6eee4')}
 interruptor(x,y,!en.luz?0:1);tapaRoja(x+12,y+20,32,68,muelle('tapa',en.tapa));placa('BATERIA',x+28,y+96);valvula(x+76,y+52,en.val*TAU*1.2);placa('DIESEL',x+76,y+96);
 {const d=Math.round(muelle('aire',en.que=='aire'?34:0));R(x+113,y+16,12,72,'#0a0c0a');R(x+114,y+17,10,70,'#1a1e18');R(x+117,y+28+d,4,56-d,'#8a9482');R(x+107,y+22+d,24,13,'#0a0c0a');R(x+108,y+23+d,22,11,d?'#ffc27a':'#c8385a');R(x+108,y+23+d,22,2,'#f08a9a');placa('AIRE',x+119,y+106)}
 {const d=en.que=='arr'?2:0;O(x+152,y+50,20,'#0a0c0a');O(x+152,y+50,18,'#b5a184');O(x+152,y+50+d,14,'#5a1028');O(x+152,y+48+d,13,en.i==4&&T%.6<.3?'#ff6a86':'#c8385a');O(x+148,y+44+d,4,'#f08a9a');foco(x+152,y+20,'#7dff9a',f);placa('ARRANCA',x+150,y+84)}
 if(!en.luz){C.globalAlpha=.55;R(0,BANDA,W,H,'#05040c');C.globalAlpha=1;C.globalCompositeOperation='lighter';glow(x+28,y+54,60,'#6a4a30',.8);C.globalCompositeOperation='source-over'}
 if(!en.que&&!f)marco(...[[x+4,y+12,46,94],[a+93,b+84,76,30],[x+52,y+28,48,48],[x+104,y+12,30,80],[x+130,y+28,44,44]][en.i])}

/* ---------- La mira: apuntar como en un periscopio de verdad ---------- */
const PA=()=>{const h=desk.land?Math.min(164,H-48):clamp(H-202,104,164);return desk.land?[(W>>1)-180,Math.max(42,(H-h)/2+10|0),176,h]:[(W-176)>>1,72,176,h]},PB=()=>{const[x,y,,h]=PA();return desk.land?[x+184,y+((h-118)>>1)]:[x,y+h+4]};
const ZO=1.15,LEJOS=s=>540/s.k,metros=()=>500+tb.d*900,NOMBRE={mercante:'MERCANTE',destructor:'DESTRUCTOR',hospital:'HOSPITAL'};
const enMira=()=>tb.s.find(s=>!s.m&&Math.abs(vuelta(s.x,tb.a))<24),error=()=>metros()/LEJOS(tb.f)-1,medido=()=>tb.f&&Math.abs(error())<.05;
function ordenT(){if(tb.fin||tb.tp)return['',tb.tp?'Torpedo en el agua...':''];if(!tb.f){const s=enMira();return!s||s.q=='hospital'?['ver',s?'Tiene una cruz: es un hospital. Busca otro.':'Arrastra la mira hasta un barco.']:['fijar','Es un '+NOMBRE[s.q].toLowerCase()+'. Toca FIJAR.']}
 if(tb.f.q=='hospital')return['ver','Es un hospital. Arrastra la mira a otro barco.'];if(!medido())return['d',`Gira DISTANCIA a la ${error()>0?'izquierda':'derecha'} hasta la punta del mástil.`];
 return tb.tu.some(t=>t.ab)?!tb.tapa?['tapa','Levanta la tapa roja.']:['fue','Todo listo. ¡FUEGO!']:tb.tu.some(t=>t.c>=1)?['tubo','Bien medido. Abre un TUBO.']:['','Cargando los tubos...']}
function tocaMira(x,y){const[a,b,w,h]=PA(),[c,d]=PB(),X=x-c,Y=y-d;tb.que='';if(tb.fin)return 0;if(x>=a&&x<a+w&&y>=b&&y<b+h){tb.que='ver';return tb.a}
 if(X>=4&&X<88&&Y>=18&&Y<40){const s=enMira();if(!s){snd.clic();pone('No hay ningún barco en el centro.',1.8,'mal');return 0}tb.f=s;snd.clunk();snd.ping(.6);sayT=0;return 0}if(X>=4&&X<88&&Y>=40&&Y<118){tb.que='d';agarra(x,y,c+46,d+72,22);return 0}
 if(X>=90&&X<174&&Y>=4&&Y<58){const t=tb.tu[clamp((X-91)/20.5|0,0,3)];if(t.c<1){snd.clic();pone('Ese tubo está vacío.',1.6,'mal')}else{for(const o of tb.tu)if(o!=t)o.ab=0;t.ab=t.ab?0:1;snd.lever();snd.bomba()}}return 0}
function mueveMira(dx,x,y,s){if(tb.fin)return;if(tb.que=='ver'){if(tb.f&&Math.abs(dx)>10){tb.f=null;snd.clic()}if(!tb.f)tb.a=mod(s-dx/ZO,500)}if(tb.que=='d'){const o=tb.d,q=medido();tb.d=clamp(o+giro(x,y)/(TAU*1.5)*(q?.5:1));if((o*40|0)!=(tb.d*40|0))snd.ratchet();tope(o,tb.d);if(!q&&medido())snd.timbre()}}
function dispara(){if(!tb||tb.tp||tb.fin)return;const t=tb.tu.find(t=>t.ab);if(!tb.f||!t){snd.clic();return pone(tb.f?'Primero abre un TUBO.':'Primero fija un barco.',1.8,'mal')}if(!tb.tapa){tb.tapa=1;return snd.lever()}S.b.torp--;tb.tapa=t.ab=t.c=0;tb.tp={s:tb.f,e:error(),t:0,v:metros()/520};snd.clunk();snd.torpedo()}
function pasoTubos(dt){tb.t+=dt;for(const s of tb.s)if(!s.m)s.x=mod(s.x+s.v*dt,500);if(tb.f&&!tb.f.m)tb.a=tb.f.x;if(tb.fin){if(T-tb.fin>2.4){const g=tb.gana;cierra();if(!g)choque();if(S.mode=='juego')hecho()}return}
 // solo se recarga un tubo a la vez, y si quedan torpedos
 {const t=tb.tu.find(t=>t.c<1);if(t&&tb.tu.filter(t=>t.c>=1).length<S.b.torp&&(t.c+=dt/((7-S.b.niv.tubos*1.4)*(roto('tubos')?1.6:1)*(flojo('PARDO')?1.4:1)))>=1){t.c=1;snd.clunk()}}
 if(tb.tp&&(tb.tp.t+=dt/tb.tp.v)>=1){const{s,e}=tb.tp;tb.tp=null;if(Math.abs(e)<.05){s.m=T;tb.f=null;snd.boom(1);flash=.7;shake=.6;if(s.q=='hospital'){S.b.p.h++;suma('moral',-20);suma('alerta',15);pone('Era un barco hospital.',3,'mal')}else{tb.ok++;S.b.hund++;S.b.chat+=s.q=='destructor'?4:3;habla('¡Le dimos!');pone('¡Le dimos!',1.6)}}else{tb.agua=T;suma('alerta',4);habla('¡Fallamos!');pone(e<0?'Quedó corto. Sube la DISTANCIA.':'Pasó de largo. Baja la DISTANCIA.',2.2,'mal')}}
 if(tb.ok>=tb.meta){if(!tb.tp){tb.fin=T;tb.gana=1;suma('alerta',8);suma('moral',8)}}else if(tb.t>tb.lim||S.b.torp<1&&!tb.tp){tb.fin=T;pone(tb.t>tb.lim?'Nos vieron. ¡Abajo!':'Sin torpedos. ¡Abajo!',2,'mal');suma('alerta',12)}else if(sayT<=0){const t=ordenT()[1];if($('say').textContent!=t)pone(t,-3,'pista')}}
function drawTubos(){fondo2('');const[a,b,w,h]=PA(),[x,y]=PB(),X=a+w/2,Y=b+h/2,r=h/2-6,hz=Y+r*.2+Math.sin(T*1.1)*1.2,p=ordenT();caja(a,b,w,h);caja(x,y,176,118);
 O(X,Y,r+4,'#0a0c0a');O(X,Y,r+2,'#8a9482');O(X,Y,r,'#0a0c0a');C.save();C.beginPath();C.arc(X,Y,r-1,0,TAU);C.clip();
 for(let i=Y-r;i<hz;i+=3)R(X-r,i,r*2,3,mezcla('#2a2048','#b06a8e',clamp((i-Y+r)/(hz-Y+r))));for(let i=0;i<30;i++)R(X+vuelta(rnd(i)*500,tb.a)*ZO,Y-r+rnd(i+9)*r*.8,1,1,'#d8c8f0');
 for(const s of tb.s){const q=vuelta(s.x,tb.a)*ZO,A=X+q;if(Math.abs(q)>r+60)continue;const m=s.m?T-s.m:0,k=s.k*ZO;C.save();if(m){C.beginPath();C.rect(X-r,Y-r,r*2,hz-Y+r+3);C.clip();C.translate(A,hz+m*13);C.rotate(m*.16)}else C.translate(A,hz);const f=s.q=='hospital';if(m<4)barco(0,0,s.q=='destructor'?2:1,k,f?'#d8d0e0':s.q=='destructor'?'#120e20':'#2a2030',f?'#c8385a':'#7a3a52');if(f){R(-1,-10*k-1,3,7,'#c8385a');R(-3,-10*k+1,7,3,'#c8385a')}C.restore();if(m&&m<1.2){C.globalCompositeOperation='lighter';glow(A,hz-8,20+m*50,'#ff7a40',1-m*.8);C.globalCompositeOperation='source-over';for(let i=0;i<12;i++)O(A+(rnd(i)-.5)*40*m,hz-10-m*46*rnd(i+4)+m*m*30,2,'#ffb070')}}
 for(let i=hz;i<Y+r;i+=3)R(X-r,i,r*2,3,mezcla('#4a4590','#12143a',(i-hz)/(Y+r-hz)));for(let i=0;i<46;i++){const u=rnd(i+30)**2;R(X-r+mod(rnd(i)*500-tb.a*(1+u)*ZO+T*5,r*2+12)-8,hz+2+u*(Y+r-hz),4+u*8,1,i%3?'#5d58a8':'#9a90d8')}
 if(tb.tp)for(let i=0;i<16;i++){const q=clamp(tb.tp.t-i*.03),A=1-(1-q)**1.8;O(X+Math.sin(i+T*9),mix(Y+r,hz+3,A),(1-q)*3+.6,i?'#9ab0f0':'#ffffff')}if(T-(tb.agua??-9)<.9){const u=(T-tb.agua)/.9;for(let i=0;i<10;i++)R(X+(rnd(i)-.5)*22,hz+4-Math.sin(u*Math.PI)*20*rnd(i+5),2,3,'#cfe0ff')}
 // retícula: cruz, marcas de grados y la línea del telémetro
 C.globalAlpha=.75;R(X-r,hz,r-8,1,K);R(X+8,hz,r,1,K);R(X,Y-r,1,r*2,'#0a0a1490');for(let i=-9;i<10;i++){R(X+i*10,hz-(i%3?2:5),1,i%3?5:11,K)}for(let i=1;i<9;i++)R(X-(i%2?2:4),hz-i*7,i%2?5:9,1,K);C.globalAlpha=1;
 if(tb.f&&!tb.f.m){const ok=medido(),c=ok?'#7dff9a':'#ffc27a',L=hz-44*540/metros()*ZO;R(X-r*.62,L,r*1.24,1,c);R(X-r*.62,L-2,1,5,c);R(X+r*.62,L-2,1,5,c);const n=30*tb.f.k*2;for(const s of[-1,1]){R(X+s*n-(s>0?5:0),hz-44*tb.f.k*ZO-6,6,1,c);R(X+s*n,hz-44*tb.f.k*ZO-6,1,6,c);R(X+s*n-(s>0?5:0),hz+8,6,1,c);R(X+s*n,hz+3,1,6,c)}}
 else if(!tb.fin){const s=tb.s.filter(s=>!s.m&&s.q!='hospital').sort((a,b)=>Math.abs(vuelta(a.x,tb.a))-Math.abs(vuelta(b.x,tb.a)))[0];if(s&&!enMira()&&T%.7<.5){const d=Math.sign(vuelta(s.x,tb.a));flecha(X+d*(r-12),hz-16,d,'#ff8a9a')}}
 C.restore();for(let i=0;i<36;i++){const q=i*TAU/36-tb.a*TAU/500;R(X+Math.cos(q)*(r+1)-.5,Y+Math.sin(q)*(r+1)-.5,i%3?1:2,i%3?1:2,i?INK:'#c8385a')}
 visor('RUMBO',String(Math.round(tb.a*.72)%360).padStart(3,'0'),a+5,b+5);visor('HUNDE',String(tb.meta-tb.ok),a+131,b+5,'#ff8a9a');visor('METROS',tb.f?String(Math.round(metros())):'- -',a+5,b+h-26,'#8fd0ff');{const u=Math.max(0,tb.lim-tb.t);visor('TIEMPO',String(Math.ceil(u)),a+131,b+h-26,u<15&&T%.4<.2?'#ffffff':'#7de0a0')}
 // cálculo de tiro
 const s=tb.f&&!tb.f.m?tb.f:enMira(),n=s?NOMBRE[s.q]:'NADA';R(x+7,y+6,80,12,'#0a0c0a');R(x+8,y+7,78,10,'#1c1410');txt(n,x+47-tw(n)/2,y+9,s?.q=='hospital'?'#ff7c8c':'#ffc27a');{const d=tecla(x+7,y+20,80,18,tb.f?'#2f6a4c':'#8f4354',tb.f?'#7de0a0':'#e0708a','#1a1e18'),t=tb.f?'FIJADO':'FIJAR';txt(t,x+47-tw(t)/2,y+25+d,'#fff0e0')}
 perilla(x+46,y+72,21,0,tb.que=='d',tb.d*TAU*1.5);placa('DISTANCIA',x+46,y+104);foco(x+80,y+50,'#7dff9a',medido());
 tb.tu.forEach((t,i)=>{const A=x+91+i*20.5|0;R(A,y+7,18,46,'#0a0c0a');R(A+1,y+8,16,44,'#6a7478');O(A+9,y+21,7,'#0a0c0a');O(A+9,y+21,6,t.ab?'#0c1430':'#a9b4b8');if(!t.ab){R(A+4,y+20,11,2,'#4c5a64');R(A+8,y+16,2,11,'#4c5a64')}else O(A+9,y+21,3,'#c8385a');R(A+4,y+31,10,4,'#0a0c0a');R(A+5,y+32,8*clamp(t.c),2,t.c>=1?'#7de0a0':'#ffc27a');txt(String(i+1),A+7,y+40,t.ab?'#ffc27a':'#0a0c0a')});
 {const l=medido()&&tb.tu.some(t=>t.ab)&&!tb.tp;R(x+91,y+60,80,50,'#0a0c0a');for(let i=0;i<10;i++)P([[x+92+i*8,y+61],[x+96+i*8,y+61],[x+92+i*8,y+65],[x+92+i*8-Math.min(4,i*8),y+65]],'#ffc27a');const d=tb.tapa?tecla(x+95,y+67,72,38,l?T%.5<.25?'#ff5a6a':'#c8385a':'#5a2a38',l?'#ffb0b8':'#8f4354','#3a1220'):(plate(x+95,y+67,72,40,'#5a2a38','#8f4354','#3a1220'),0);txt('FUEGO',x+131-tw('FUEGO',2)/2,y+78+d,l?'#fff':'#c9a0a8',2);tapaRoja(x+94,y+66,74,42,muelle('fue',tb.tapa?1:0))}
 const q={fijar:[x+5,y+19,84,22],d:[x+18,y+44,56,58],tubo:[x+90,y+5,82,50],fue:[x+90,y+59,82,52],tapa:[x+90,y+59,82,52]}[p[0]];if(q)marco(...q)}
