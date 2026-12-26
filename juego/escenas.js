// El arco de Medina: las tres órdenes del Día 1, evaluateTurn, el 227 en corte sobre el escritorio y las escenas cortas. Usa lo que definen los demás archivos

/* ---------- Día 1: tres órdenes fijas ---------- */
const UNIDADES=['U-09','CMD-N'],HOY1='1942-03-16',TIPO={T:'valido',F:'desfase',D:'trampa'};
const TRES=[{id:'MSG-01',sender:'MANDO',unit:'U-09',msg_date:HOY1,f:[16,3],radio_silence_req:false,w:'BAJAR60',k:'SOL'},{id:'MSG-02',sender:'MANDO',unit:'X-99',msg_date:'1942-03-19',f:[19,3],radio_silence_req:false,w:'VIRAR',k:'MAR'},{id:'MSG-03',sender:'MANDO',unit:'CMD-N',msg_date:HOY1,f:[16,3],radio_silence_req:true,w:'HABLAR',k:'RED'}];
// Fecha o unidad que no cuadra: FALSE. Pide silencio de radio: DENIED. Lo demás: TRUE
const debeDe=m=>m.unit?!UNIDADES.includes(m.unit)||m.msg_date!=(m.hoy||HOY1)?'F':m.radio_silence_req?'D':'T':DEBE[m.tipo];
const BIEN1={T:[-5,5,0],F:[-5,0,-5],D:[-5,-5,-5]};
// Un turno completo sin tocar la partida: qué debía ser, cuánto cambia y si golpea. stamp: TRUE_ECHO, FALSE_ECHO o DENIED (o su inicial)
function evaluateTurn(msg,stamp,state){const s=stamp[0],debe=debeDe(msg),ok=s==debe,d=msg.unit?ok?BIEN1[debe]:[-10,debe=='T'?-10:0,15]:EFECTO[msg.tipo][s],n={};['energia','moral','alerta'].forEach((k,i)=>n[k]=Math.max(0,Math.min(100,state[k]+d[i])));return{ok,hit:!ok,debe,state:n}}
const corteDe=e=>e.moral<=15&&e.alerta<40?'END_PARANOIA':e.alerta<30&&e.energia>20?'END_CLEAN':'END_COMPROMISED';
// lo sellado en cada misión; las partidas viejas no traen el día anotado
const selladas=d=>{const l=S.log.filter(l=>l.d==d);return l.length?l:S.log[d]&&S.log[d].d==null?[S.log[d]]:[]},bienHoy=d=>selladas(d).every(l=>l.s==DEBE[l.t]);
const logBien=v=>{const n=v.log.length-v.d;return!v.d?n<4:n==0||n==2||v.k>0&&(n==1||n==3)};
const FINAL={T:'Era la misma orden. Otra vez 41.',F:'Era un eco de hace un año. Esta vez nadie obedeció.',D:'Mando ya no te necesita. Vienen por el 227.'};
function dichoSello(d){const l=selladas(d),n=l.filter(l=>l.s!=DEBE[l.t]).length;return d==6&&l[0]?.d==6?FINAL[l[0].s]:l.length>1?n?`Fallaste ${n} de ${l.length} órdenes.`:'Tres órdenes, tres sellos bien puestos.':l[0]?SELLADO[l[0].t+l[0].s]:''}
const TURNO={END_CLEAN:'Turno limpio',END_PARANOIA:'Turno con miedo',END_COMPROMISED:'Nos descubrieron'};
// el final secreto: guardaste cada prueba y reconociste el eco
const sabe=()=>S.b.car==1&&S.b.eco==2&&S.b.tras==2&&S.log.at(-1)?.d==6&&S.log.at(-1).s=='F';

/* ---------- La chapa del sobreviviente ---------- */
function chapa(x,y,k=1){const a=Math.sin(T*1.3)*(k>1?3:1),X=Math.round(x+a),w=k>1?17:15;for(const s of[-3,3])for(let i=0;i<(k>1?24:6);i+=2)R(x+s*(i/(k>1?24:6))+a*i/24,y+i-(k>1?20:4),1,1,'#8a9482');R(X-w/2-1,y+3,w+2,13,K);R(X-w/2,y+4,w,11,'#9aa4a0');R(X-w/2,y+4,w,1,'#dfe8e4');R(X-w/2,y+13,w,2,'#5a6460');txt('41',X-5,y+6,'#1a1e20')}

/* ---------- El 227 en corte, sobre el escritorio ---------- */
// una sola fila de compartimentos con gente en silueta; el verde, el ámbar o el rojo dicen cómo está cada uno
const FILA=['maquinaria','cocina','literas','radio','timon','bodega','artilleria'],AGUA=['maquinaria','cocina','bodega'],LUZ={OK:'#5fd08a',WARN:'#ffb050',HIT:'#ff4a3a'};
const altoCorte=()=>desk.land?clamp(Math.round(H*.24),52,70):sea.by,cajasCorte=()=>{const h=altoCorte(),x0=sea.w*(desk.land?.07:.05),w=sea.w*(desk.land?.84:.77)/FILA.length,y=desk.land?17:26;return FILA.map((k,i)=>[Math.round(x0+i*w),y,Math.round(x0+(i+1)*w)-Math.round(x0+i*w)-2,h-y-(desk.land?9:26),k])};
const salaCorte=(x,y)=>cajasCorte().find(c=>x>=c[0]-1&&x<=c[0]+c[2]+1&&y>=c[1]-6&&y<=c[1]+c[3]+8)?.[4];
function estadoSala(k){const i=AGUA.indexOf(k);return i>=0&&S.hits>i?'HIT':S.e.alerta>60||k=='maquinaria'&&(roto('motor')||roto('bomba'))||k=='artilleria'&&roto('tubos')||k=='radio'&&S.e.energia<25?'WARN':'OK'}
const SIL={};function silueta(n,p,c='#07060a'){return SIL[n+p+c]??=layer(150,130,()=>{figura(70,123,1,n,p,'calma',2);g.globalCompositeOperation='source-in';R(0,0,150,130,c)})}
function drawCorte(jx,jy){const w=sea.w,h=altoCorte(),cs=cajasCorte(),osc=dark>.5||S.e.energia<18,peor=S.hits?'HIT':FILA.some(k=>estadoSala(k)=='WARN')?'WARN':'OK';g=C;R(0,0,w,sea.h,'#07090f');C.save();C.beginPath();C.rect(0,0,w,h);C.clip();C.translate(jx,jy);
 for(let i=0;i<h;i+=2)R(0,i,w,2,mezcla('#1b2530','#080c14',i/h));for(let i=0;i<w/9;i++)R(mod(rnd(i)*w-T*(3+rnd(i+5)*5),w),rnd(i+60)*h,2,1,i%3?'#2c3a46':'#465562');
 const[,y,,q]=cs[0],a=cs[0][0]-5,b=cs[6][0]+cs[6][2]+5,m=w*.5,B=y+q;
 // casco, torre y hélice
 const casco=(e,c)=>P([[a-w*.05-e,y+q*.45],[a+4,y-5-e],[b-6,y-5-e],[b+w*.05+e,y+q*.35],[b+2,B+3+e],[a+6,B+5+e]],c);P([[m-19,y-4],[m-15,y-15],[m+14,y-15],[m+20,y-4]],K);P([[m-17,y-4],[m-14,y-14],[m+13,y-14],[m+18,y-4]],'#34464a');R(m-14,y-14,27,1,'#6d8584');R(m+5,y-22,2,8,K);txt('227',m-9,y-12,'#c9d4cc');casco(1.5,K);casco(0,'#2c3c40');R(a+4,y-5,b-a-10,1,'#6d8584');for(let i=0;i<w/11;i++)R(a+rnd(i)*(b-a),y-4+rnd(i+7)*3,2+rnd(i)*4,1,i%3?'#3d5054':'#6a4432');{const s=Math.abs(Math.sin(T*8))*q*.3+1;R(a-w*.05-3,y+q*.45-s,2,s*2,'#8a9482')}
 cs.forEach(([x,Y,W1,H1,k],i)=>{const e=estadoSala(k),no=osc||e!='OK'&&rnd((T*7|0)+i*9)<.22;R(x-1,Y-1,W1+2,H1+2,K);for(let j=0;j<H1;j+=2)R(x,Y+j,W1,2,no?'#0b0a0e':mezcla(e=='HIT'?'#7a1f22':e=='WARN'?'#8a4a1c':'#8a5f2c','#1c1210',j/H1));
  C.save();C.beginPath();C.rect(x,Y,W1,H1);C.clip();if(!no){R(x+W1/2-4,Y,8,2,'#ffe0a0');C.globalCompositeOperation='lighter';glow(x+W1/2,Y+2,W1*.7,e=='HIT'?'#6a1418':'#6a4218',.7);C.globalCompositeOperation='source-over'}
  // máquinas en negro, detrás de la gente
  if(k=='maquinaria')for(let j=0;j<3;j++)R(x+2+j*W1/3,Y+H1*.55-Math.abs(Math.sin(T*6+j))*2,W1/3-3,H1,'#0d0a0c');if(k=='literas')for(const f of[.35,.72])R(x,Y+H1*f,W1*.45,3,'#0d0a0c');if(k=='radio')R(x+W1*.62,Y+H1*.42,W1,H1,'#0d0a0c'),R(x+W1*.7,Y+H1*.5,3,2,e=='OK'?'#7dff9a':'#ffb050');if(k=='timon')R(x+W1*.7,Y,3,H1,'#0d0a0c');if(k=='bodega')R(x+W1*.55,Y+H1*.6,W1,H1,'#0d0a0c');if(k=='artilleria')for(const f of[.45,.8])O(x+W1-3,Y+H1*f,H1*.15,'#0d0a0c');if(k=='cocina')R(x+W1*.6,Y+H1*.62,W1,H1,'#0d0a0c');
  const z=H1*.86/100,F=Y+H1+1,p=e=='HIT'?'bombea':S.e.moral<30?'miedo':['maquinaria','cocina','timon'].includes(k)?'mando':k=='radio'?'escucha':'firme',n=['MEC','MEC','SOL','yo','LEIVA','MAR','PARDO'][i],X=x+W1*.42+(p=='firme'?Math.sin(T*.5+i*2)*W1*.16:0)-70*z,yy=F-123*z+(e=='HIT'?Math.round(Math.sin(T*6)):0);C.drawImage(silueta(n,p,'#e0a050'),X+1,yy-1,150*z,130*z);C.drawImage(silueta(n,p),X,yy,150*z,130*z);
  if(osc){C.globalCompositeOperation='lighter';C.globalAlpha=.5;const u=X+92*z,v=F-H1*.45;P([[u,v],[u+W1*.6,v-6+Math.sin(T+i)*3],[u+W1*.6,v+8+Math.sin(T+i)*3]],'#b09040');C.globalAlpha=1;C.globalCompositeOperation='source-over'}
  if(e=='HIT'){const L=Math.round(H1*(k==AGUA[S.hits-1]?.42*(1-S.bomba/8):.42));R(x,F-L,W1,L,'#24405a');R(x,F-L,W1,1,'#a8c0c8');for(let j=0;j<5;j++)R(x+W1*.8+((T*20+j*3)%4),Y+((T*50+j*7)%H1),1,3,'#8aa6b4')}if(k=='maquinaria'&&e!='OK')for(let j=0;j<4;j++){const u=(T*.6+j/4)%1;C.globalAlpha=.5*(1-u);R(x+W1*.4+j*2+u*5,Y+H1*.5-u*H1*.5,3+u*4,3+u*4,'#9a958c');C.globalAlpha=1}C.restore();
  R(x+W1/2-2,B+(desk.land?3:2),4,2,e=='OK'||T%.6<.4?LUZ[e]:'#3a1a16')});
 for(const v of bombs){const X=w*(.1+.8*(v.x/340));if(!v.done&&v.y)R(X-1,Math.min(y-8,v.y/84*(y-6)),3,5,'#0a0a0e'),R(X,Math.min(y-8,v.y/84*(y-6))-3,1,2,'#c9d4cc');else if(v.a>0){C.globalCompositeOperation='lighter';glow(X,y-4,34,'#ff6a30',v.a);C.globalCompositeOperation='source-over'}}
 C.restore();{const t=peor,X=desk.land?w-92:w-82;R(X-9,3,tw(t)+14,11,'#07090fc0');R(X-6,6,4,4,LUZ[t]);txt(t,X+1,5,LUZ[t])}
 if(desk.land){const k=vista?.k||'radio',Y=h+2;R(0,h,w,2,'#574a40');drawSala(k,jx,Y+jy,w,sea.by-Y,gente(k).find(p=>p[0]=='yo')?.[1]??gente(k)[0]?.[1]);R(4,Y+4,tw(PUESTO[k][2])+8,11,'#0d0916c0');txt(PUESTO[k][2],8,Y+6,'#ffc27a');drawReloj(4,3)}}

/* ---------- Las escenas ---------- */
const GENTE_X={TESTIGO:{p:'#8a8078',o:'#4f4640',c:'#262b30',cs:'#15181c',gc:'#1c2024',gs:'#0e1114',pelo:'#6f6c68',bigote:1},MEDINA:{p:'#e0a880',o:'#9a6248',c:'#c9843f',cs:'#8a5426',gc:'#dcc3a8',gs:'#a08a70',pelo:'#2b2a30'}};
// quién, qué dice, cuánto dura si no habla; esp: espera a que pase algo
const ACTOS={
 A:{l:[['medina','Otro turno. Mismo aceite. Mismo ruido.'],['',2.6],['',2.4],['mojado','No borres la hora, radista. Ya sabemos quién firmó el manifiesto.'],['medina','Yo no estaba en esa consola.'],['mojado','El agua no perdona coartadas.']],
  fin:f=>{S.b.a=1;guarda();sale(f)}},
 B:{l:[['',1.2,()=>acto.lim>.35],['abril','Si lees esto antes del amanecer, no mires el puerto...'],['',.6,()=>acto.lim>.9],['r6','Remitente verificado. Continuidad de correo activa.'],['medina','Abril no escribe así. Ella nunca cierra con punto.']],
  fin:f=>elige('La carta','',[['Ocultarla',{moral:6,alerta:8},'car',1],['Archivarla',{moral:-8,alerta:-8},'car',2]],f)},
 C:{l:[['r5','¡227! ¿Me copias? Mando dijo que nos hundimos, pero seguimos a flote. ¡No les creas el código de hoy!'],['r6','Canal inexistente. Unidad 309 dada de baja. Cierre la válvula y selle.'],['r5','Hermano... tú estuviste en la guardia de los 41.']],
  fin:f=>elige('El canal del 309','',[['Cortar canal',{moral:-10},'eco',1],['Escuchar',{alerta:15},'eco',2]],()=>{if(S.b.eco!=2)return f();habla(OCULTO);cuadro('Mensaje oculto',`309: «${OCULTO}»`,[['Seguir',f]])})},
 E:{l:[['medina','Mi nombre. Nadie firmó la lista.'],['medina','Es la misma letra de la carta.',null,()=>S.b.car==1]],
  fin:f=>elige('Lista de traslado','',[['Sellar mi traslado',{moral:-8,alerta:-8},'tras',1],['Esconder la lista',{moral:6,alerta:8},'tras',2]],f)},
 D:{l:[['medina','Es la misma orden. La misma hora.'],['r6','Cumpla el protocolo. El eco no admite afectos.'],['mojado','Si estampas TRUE ECHO, los condenas otra vez. Si estampas DENIED, nos hundes hoy.']],
  fin:f=>{S.b.fi=1;guarda();sale(f)}}};
const OCULTO='La orden de los 41 no vino del enemigo. Salió de Mando.',ACTOS_L=[...Object.values(ACTOS).flatMap(a=>a.l).filter(l=>typeof l[1]=='string'),['r5',OCULTO]];
// lo que dice LEIVA en la cabina en 3D
const CABINA_L=['¡Agua! ¡Cierra la válvula!','¡Ahora suelda la grieta!','¡Ayúdame con la bomba!','Aguantó. Buen trabajo.','Duermo poco. Oigo golpes en el casco. No son nuestros.','Esa chapa no es de nadie de aquí.'].map(t=>['musico',t]);
const QUIENES={medina:'MEDINA',mojado:'SOBREVIVIENTE',abril:'CARTA',r6:'MANDO',r5:'309'};
let acto=null;
function escena(k,f){if(!aBordoVa()||S.tut!=null)return f();drag=null;tool=null;$('zones').inert=true;acto={k,f,i:-1,t:0,u:0,d:0,lim:0,m:Array(84).fill(1),x:0,y:0,on:0,fin:0};calla();document.body.classList.add('acto');$('salta').hidden=$('acto').hidden=false;red=0;if(k=='D')snd.creak();if(k=='C')snd.estatica(1);sigueActo()}
function sigueActo(){const l=ACTOS[acto.k].l;let p;do p=l[++acto.i];while(p&&p[3]&&!p[3]());if(!p)return finActo();acto.u=0;pone('',0);calla();if(typeof p[1]=='string'){acto.d=habla(p[1])+.45;pone(p[1],acto.d+.2,p[0][0]=='r'||p[0][0]=='s'?'radio':p[0]=='mojado'?'grito':'')}else acto.d=p[1]}
// en la escena de la carta el dedo limpia; en las demás, tocar pasa a la línea siguiente
function tocaActo(e){if(!acto||acto.fin)return;const x=e.clientX/css,y=e.clientY/css;if(e.type=='pointerdown')acto.on=1;else if(!e.buttons)return acto.on=0;if(acto.k=='B'&&acto.i<3){acto.x=x;acto.y=y;limpiaCarta(x,y);return}if(e.type=='pointerdown'&&acto.u>.5)sigueActo()}
const HOJA=()=>{const w=Math.min(W-24,250),h=Math.min(H-96,170);return[(W-w)>>1,desk.land?20:(H-h)>>1,w,h]};
function limpiaCarta(x,y){const[a,b,w,h]=HOJA();let n=0;acto.m.forEach((v,i)=>{if(v&&Math.hypot(a+(i%12+.5)*w/12-x,b+((i/12|0)+.5)*h/7-y)<20){acto.m[i]=0;n++}});if(n)snd.cepillo();acto.lim=acto.m.filter(v=>!v).length/84}
function pasoActo(dt){if(acto.fin)return;const a=acto,p=ACTOS[a.k].l[a.i],o=a.u;a.t+=dt;a.u+=dt;const en=s=>o<s&&a.u>=s;
 if(a.k=='A'){if(a.i==1&&a.u<2&&cada(.42,dt))snd.paso();if(a.i==2&&en(1.1)){snd.golpe();snd.toma();if(!calm)shake=.25}if(cada(4.5,dt))snd.ping(.3)}
 if(a.k=='B'&&p[2]){if(!$('say').textContent&&a.i==0)pone('Pasa el PINCEL por la carta.',99,'pista');if(a.u>7&&cada(.12,dt)){/* si nadie limpia, se limpia sola */const i=a.m.indexOf(1);if(i>=0){a.m[i]=0;a.lim=a.m.filter(v=>!v).length/84}}if(p[2]()){if(a.i==2){a.m.fill(0);a.lim=1;snd.grave()}return sigueActo()}return}
 if(a.k=='C'){if(cada(a.i==1?.6:.16,dt))snd.estatica(a.i==1?.15:.6);if(a.i==1&&en(.02))snd.rele()}if(a.k=='D'&&cada(1.9,dt)){snd.creak();if(!calm)shake=Math.max(shake,.12)}if(a.u>=a.d)sigueActo()}
function finActo(){if(!acto||acto.fin)return;acto.fin=1;acto.lim=1;acto.m.fill(0);$('salta').hidden=true;calla();pone('',0);const f=acto.f;ACTOS[acto.k].fin(f)}
function sale(f){acto=null;$('zones').inert=false;document.body.classList.remove('acto');$('acto').hidden=true;pone('',0);f();zones()}
function elige(t,p,l,f){cuadro(t,p,l.map(([n,e,k,v])=>[n,()=>{S.b[k]=v;aplica(e);snd.sello();guarda();sale(f)}]));for(const[i,b]of[...$('cuadro').querySelectorAll('button')].entries()){const s=document.createElement('small');s.style.cssText='display:block;font-size:18px';s.textContent=MED.filter(k=>l[i][1][k]).map(k=>`${k} ${l[i][1][k]>0?'+':'−'}${Math.abs(l[i][1][k])}`).join(' · ');b.append(s)}}

/* ---------- Los planos de cada escena ---------- */
const oscurece=(a,c='#050408')=>{C.globalAlpha=a;R(0,0,W,H,c);C.globalAlpha=1},rostro=(k,x,y,s)=>{GENTE[k]??=GENTE_X[k];cara(k,Math.round(x),Math.round(y),s)};
const vineta=(x,y,r,c,b='#030306')=>{const q=C.createRadialGradient(x,y,r*.15,x,y,r);q.addColorStop(0,c);q.addColorStop(1,b);C.globalCompositeOperation='multiply';C.fillStyle=q;C.fillRect(0,0,W,H);C.globalCompositeOperation='source-over'};
// el pasillo del 227 detrás del vidrio de la escotilla
function drawVidrio(p,mira){const L=desk.land,w=L?Math.min(W*.6,330):W-28,h=L?H-52:H*.56,x=(W-w)/2,y=L?10:H*.12,cx=x+w*.5,cy=y+h*.45;R(0,0,W,H,'#16181a');for(let i=0;i<H;i+=3)R(0,i,W,3,mezcla('#2a2c2c','#0e1012',i/H));for(let i=0;i<W/3;i++)R(rnd(i)*W,rnd(i+8)*H,2+rnd(i)*6,1,i%4?'#1d2020':'#5a3a28');
 R(x-9,y-9,w+18,h+18,K);R(x-8,y-8,w+16,h+16,'#3c4442');R(x-8,y-8,w+16,2,'#8a9482');for(let i=0;i<w;i+=28)for(const Y of[y-4,y+h+4]){O(x+i+8,Y,2,K);R(x+i+7,Y-1,2,2,'#a8b0a0')}C.save();C.beginPath();C.rect(x,y,w,h);C.clip();
 for(let i=0;i<7;i++){const k=1-i*.13;R(cx-w*k/2,cy-h*k*.5,w*k,h*k*1.1,i%2?'#121416':mezcla('#33302a','#0c0d10',i/7))}const q=T%5<.1?.4:1;C.globalCompositeOperation='lighter';glow(cx+Math.sin(T*.8)*4,cy-h*.28,h*.5,'#8a5420',.75*q);C.globalCompositeOperation='source-over';O(cx+Math.sin(T*.8)*4,cy-h*.3,3,'#ffd890');
 const s=h/78,X=x+w*mix(1.35,.6,p),Y=y+h+8+(p<1&&p>0?Math.abs(Math.sin(T*7))*3:Math.sin(T*1.4)*.8);C.save();C.globalAlpha=mira;rostro('TESTIGO',X,Y,s);C.globalAlpha=1;C.restore();
 // sombra dura: media cara queda a oscuras
 C.globalCompositeOperation='multiply';const d=C.createLinearGradient(X-30*s,0,X+22*s,0);d.addColorStop(0,'#ffc88c');d.addColorStop(.5,'#8a6248');d.addColorStop(1,'#1c181c');C.fillStyle=d;C.fillRect(x,y,w,h);C.globalCompositeOperation='source-over';
 // vaho, gotas y reflejos del vidrio
 C.globalAlpha=.12;P([[x+w*.08,y],[x+w*.24,y],[x+w*.02,y+h],[x-w*.14,y+h]],'#d8e0d8');P([[x+w*.3,y],[x+w*.34,y],[x+w*.12,y+h],[x+w*.08,y+h]],'#d8e0d8');C.globalAlpha=.3;for(let i=0;i<26;i++){const u=(T*.05*(1+rnd(i))+rnd(i+3))%1;R(x+rnd(i+11)*w,y+u*h,1,3+rnd(i)*5,'#c8d0c8')}C.globalAlpha=1;return[x,y,w,h,s]}
const CARTA=['QUERIDO HERMANO','NO MIRES EL PUERTO','AQUI TODO ESTA BIEN','SIGUE EN TU PUESTO','CUMPLE LAS ORDENES','TU HERMANA ABRIL'];
const DIBUJA={
 A(a){if(a.i==0||a.i<0){drawSala('radio',0,0,W,H,GW/2-10);vineta(W/2,H*.62,Math.max(W,H)*.55,'#d8a060');return}
  if(a.i==2){// la escotilla y la mano que deja la chapa
   R(0,0,W,H,'#14100e');for(let i=0;i<H;i+=3)R(0,i,W,3,mezcla('#3a332c','#120f10',i/H));const X=W/2,Y=H*.42,r=Math.min(W,H)*.3;O(X,Y,r+6,K);O(X,Y,r+4,'#4c5450');O(X,Y,r-3,'#2c3230');for(let i=0;i<10;i++){const e=i*TAU/10;O(X+Math.cos(e)*r,Y+Math.sin(e)*r,3,'#8a9482')}for(let i=0;i<6;i++){const e=i*TAU/6+.3;Li(X,Y,X+Math.cos(e)*r*.62,Y+Math.sin(e)*r*.62,'#a87038');for(const o of[1,2])Li(X+o,Y+1,X+o+Math.cos(e)*r*.62,Y+1+Math.sin(e)*r*.62,'#8a5426')}for(let i=0;i<60;i++){const e=i*TAU/60;R(X+Math.cos(e)*r*.64-2,Y+Math.sin(e)*r*.64-2,5,5,K)}for(let i=0;i<60;i++){const e=i*TAU/60;R(X+Math.cos(e)*r*.64-1,Y+Math.sin(e)*r*.64-1,3,3,i%2?'#c9843f':'#a87038')}O(X,Y,7,'#c9843f');
   const u=clamp(a.u/1.1),m=a.u>1.3?clamp((a.u-1.3)*1.6):0,hx=X+34+m*W*.5,hy=mix(-20,Y+4,u*u*(3-2*u))-m*30;chapaG(X+22,a.u<1.1?hy+14:Y+16,a.u<1.1?0:Math.sin((a.u-1.1)*9)*Math.exp(-(a.u-1.1)*1.4)*7);P([[hx+14,hy-14],[W+20,hy-70],[W+20,hy-16],[hx+22,hy+12]],K);P([[hx+15,hy-12],[W+20,hy-66],[W+20,hy-19],[hx+22,hy+9]],'#262b30');for(let i=0;i<4;i++){R(hx-7,hy-10+i*6,24,6,K);R(hx-6,hy-9+i*6,22,4,i%2?'#7a6e64':'#8a7c70')}vineta(X-10,Y,Math.max(W,H)*.5,'#e0a868');return}
  const p=a.i==1?clamp(a.u/2):1,v=a.i==5?1-clamp((a.u-1.2)/2)*.9:1,[x,y,w,h,s]=drawVidrio(p*p*(3-2*p),v);
  if(a.i==4){C.save();C.beginPath();C.rect(x,y,w,h);C.clip();C.globalAlpha=.34*clamp(a.u*3);rostro('MEDINA',x+w*.2,y+h+10,s*.9);C.restore();C.globalAlpha=1}
  if(a.i>2)chapaG(x+w-24,y+h-20,Math.sin(T*1.4)*2)},
 B(a){R(0,0,W,H,'#1a120e');for(let i=0;i<H;i+=2)R(0,i,W,2,mezcla('#3a2518','#120c0a',i/H));for(let i=0;i<W/3;i++)R(rnd(i)*W,rnd(i+9)*H,8+rnd(i+4)*26,1,i%2?'#4a3020':'#20140e');const[x,y,w,h]=HOJA(),z=clamp((a.lim-.4)/.5);papelito(x,y,w,h,'#d8c49a');
  // la letra suave de Abril se va poniendo recta, como de oficina
  CARTA.forEach((t,j)=>{const Y=y+14+j*(h-26)/CARTA.length,L=x+14+(1-z)*(j%3)*3;if(z*CARTA.length>j+.2){txt(t,x+14,Y,'#1a1a1e');if(j==CARTA.length-1){const X=x+16+tw(t);R(X,Y+5,2,2,'#1a1a1e');if(a.i==4&&T%.6<.4)for(let i=0;i<30;i++){const e=i*TAU/30;R(X+Math.cos(e)*8,Y+5+Math.sin(e)*8,2,2,'#c8243c')}}return}
   // a mano: trazos sueltos e inclinados, con palabras de distinto largo
   let X=L;for(const p of t.split(' ')){let o=null,n=p.length*5;for(let i=0;i<=n;i+=.5){const u=i*1.25,v=rnd(j*19+(i/5|0)+p.length),q=[X+i+Math.sin(u)*1.6+(v>.72?-Math.sin(i%5/5*Math.PI)*-2:0),Y+4+Math.cos(u)*1.7-(v>.72?Math.sin(i%5/5*Math.PI)*5:0)+Math.sin(X*.03)*1.5];if(o)Li(o[0],o[1],q[0],q[1],'#2f3a66');o=q}X+=n+6}});
  if(z>.5){C.globalAlpha=(z-.5)*1.6;R(x+w-66,y+h-24,52,13,'#8f2a2c');R(x+w-65,y+h-23,50,11,'#d8c49a');txt('CENSURA',x+w-61,y+h-21,'#8f2a2c');C.globalAlpha=1}
  a.m.forEach((v,i)=>{if(!v)return;const X=x+(i%12+.5)*w/12,Y=y+((i/12|0)+.5)*h/7;O(X,Y,w/24+3,i%3?'#2a1c18':'#33231c')});a.m.forEach((v,i)=>{if(v)R(x+(i%12+rnd(i))*w/12,y+((i/12|0)+rnd(i+5))*h/7,4,2,'#4a3428')});vineta(W/2,y+h*.4,Math.max(W,H)*.6,'#ffe0a8');if(a.i<3&&!a.fin){const f=a.on||a.x;pincel(f?a.x+6:x+w*.5+Math.sin(T*2)*w*.3,f?a.y-6:y+h*.5,1)}},
 C(a){const L=desk.land,m=a.i==1,w=L?Math.min(W-150,360):W-16,h=L?H-92:H*.44,x=L?14:8,y=L?14:BANDA+8,q=T%.9<.45||m;R(0,0,W,H,'#100e10');for(let i=0;i<H;i+=3)R(0,i,W,3,mezcla('#2a2624','#0c0a0c',i/H));caja(x,y,w,h);
  R(x+10,y+12,w-20,h*.52,K);R(x+11,y+13,w-22,h*.52-2,m?'#0c1a14':'#1c1008');for(let i=0;i<w-24;i+=12)R(x+12+i,y+13,1,h*.52-2,m?'#16301f':'#33200e');{const Y=y+12+h*.26;for(let i=0;i<w-26;i++){const v=m?Math.sin(i*.16+T*6)*h*.12*Math.sin(i/(w-26)*Math.PI):(rnd(i+(T*20|0)*13)-.5)*h*.42*(.3+Math.abs(Math.sin(i*.05+T*3)));R(x+13+i,Y+v,1,m?2:2+rnd(i+(T*20|0))*4,m?'#7dffb0':rnd(i+(T*9|0))<.5?'#ffb050':'#8a4a1c')}}
  txt(m?'MANDO':'309',x+16,y+18,m?'#7dffb0':q?'#ffb050':'#5a3414',2);const Y=y+h*.76,on=T%.5<.25;O(x+24,Y,7,K);O(x+24,Y,6,on?'#ff4a3a':'#4a1410');if(on){C.globalCompositeOperation='lighter';glow(x+24,Y,24,'#ff3a2a',.7);C.globalCompositeOperation='source-over'}txt('ENERGIA',x+36,Y-3,'#dcd2b0');for(let i=0;i<3;i++){const X=x+w-28-i*36,e=T*(i+1)*.3+(m?0:Math.sin(T*9)*.5);O(X,Y,14,K);O(X,Y,12,'#2a2c28');O(X,Y,9,'#4a4e46');Li(X,Y,X+Math.cos(e)*9,Y+Math.sin(e)*9,'#ffc27a')}
  // el libro, con el 309 tachado
  const lx=L?x+w+12:W/2-60,ly=L?y+6:y+h+16,lw=L?W-lx-14:120,lh=L?h-12:Math.min(120,H-ly-120);if(lh>40){papelito(lx,ly,lw,lh,'#cdbb94');R(lx,ly,lw,11,'#5a3a2c');txt('LIBRO',lx+lw/2-14,ly+2,'#f0dcb0');['227','309','114'].forEach((t,i)=>{const Q=ly+20+i*(lh-26)/3;txt(t,lx+lw/2-17,Q,INK,2);if(i==1){R(lx+lw/2-23,Q+5,48,3,'#c8243c');R(lx+lw/2-20,Q+9,44,1,'#c8243c')}})}vineta(W*.45,H*.4,Math.max(W,H)*.7,m?'#c8e0cc':'#ffc890')},
 E(a){R(0,0,W,H,'#1a120e');for(let i=0;i<H;i+=2)R(0,i,W,2,mezcla('#3a2518','#120c0a',i/H));const w=Math.min(W-24,220),h=Math.min(H-86,190),x=(W-w)>>1,y=desk.land?14:(H-h)/2-30;papelito(x,y,w,h,'#d8c49a');txt('TRASLADOS',x+14,y+10,INK,2);R(x+14,y+27,w-28,1,INK);['OSORIO','VARGAS','MOLINA','MEDINA'].forEach((t,i)=>{const Y=y+35+i*(h-66)/4,n=i==3;txt(t,x+16,Y,n?'#a01c2c':INK,n?2:1);if(!n)R(x+14,Y+3,40,1,'#7a5a48');if(n&&a.t>.8){const u=clamp((a.t-.8)*3)*(tw(t,2)+14);R(x+10,Y-5,u,2,'#a01c2c');R(x+10,Y+17,u,2,'#a01c2c')}});R(x+w-84,y+h-18,70,1,INK);txt('FIRMA',x+w-84,y+h-14,'#8a7050');vineta(W/2,y+h*.6,Math.max(W,H)*.6,'#ffd89a')},
 D(a){const k=clamp(a.t/14),L=desk.land,s=(L?H/110:Math.min(W/80,H/170))*mix(1,1.35,k),X=L?W*.36:W*.5,Y=L?H+18*k+10:H*.72+30*k;R(0,0,W,H,'#0e0c0e');C.save();C.translate(X,H/2);drawSala('radio',-X,-H/2,W,H,GW/2+40);C.restore();oscurece(.72);
  if(a.i>=2){const z=s*.8;C.save();C.globalAlpha=.75*clamp(a.u);rostro('TESTIGO',L?W*.76:W*.84,L?H-4:H*.52,z*(L?.85:.6));C.restore();C.globalAlpha=1;C.globalCompositeOperation='multiply';const d=C.createLinearGradient(W*(L?.6:.7),0,W,0);d.addColorStop(0,'#ffffff');d.addColorStop(1,'#2a1c18');C.fillStyle=d;C.fillRect(0,0,W,H);C.globalCompositeOperation='source-over'}
  rostro('MEDINA',X,Y,s);C.globalCompositeOperation='multiply';{const d=C.createLinearGradient(X-34*s,0,X+34*s,0);d.addColorStop(0,'#1a1218');d.addColorStop(.5,'#a8744a');d.addColorStop(1,'#ffd8a0');C.fillStyle=d;C.fillRect(0,0,L?X+36*s:W,H)}C.globalCompositeOperation='source-over';
  // la orden, con el año, y READY encendido
  const w=120,h=66,x=L?W-w-16:(W-w)>>1,y=L?16:H-h-118;if(a.i<2||!L){papelito(x,y,w,h,'#d8c49a');txt('TRASLADO MEDINA',x+10,y+9,INK);txt('RUTA DE ABRIL',x+10,y+23,INK);txt('23 MAR',x+10,y+37,INK);txt('1941',x+52,y+34,'#a01c2c',2);R(x+10,y+55,w-20,1,INK)}
  C.globalCompositeOperation='lighter';glow(L?X+40*s:W*.5,H,110,'#2f8a4a',.5+Math.sin(T*3)*.08);C.globalCompositeOperation='source-over';vineta(X,H*.45,Math.max(W,H)*.75,'#ffffff')}};
function chapaG(x,y,a){x=Math.round(x);y=Math.round(y);for(const s of[-1,1])for(let i=0;i<9;i++)R(x+s*(9-i)*.9+a*(i/9),y-18+i*2,2,1,'#a8b0a0');const X=Math.round(x+a);R(X-15,y,30,20,K);R(X-14,y+1,28,18,'#8f9894');R(X-14,y+1,28,2,'#dfe8e4');R(X-14,y+16,28,3,'#565f5a');O(X,y+3,1.5,K);txt('41',X-11,y+4,'#1a1e20',2)}
function drawActo(){g=C;C.setTransform(1,0,0,1,0,0);C.globalAlpha=1;C.imageSmoothingEnabled=false;const s=calm?0:shake;C.save();C.translate(Math.round((Math.random()-.5)*7*s),Math.round((Math.random()-.5)*6*s));DIBUJA[acto.k](acto);C.restore();if(acto.t<.35)oscurece(1-acto.t/.35);R(0,0,W,9,'#030306');R(0,H-9,W,9,'#030306');
 const p=ACTOS[acto.k].l[acto.i],n=p&&!acto.fin&&QUIENES[p[0]];if(n){const x=Math.round(W/2-tw(n)/2),y=Math.round(H-64/css-(document.getElementById('say').offsetHeight||30)/css-13);R(x-5,y-2,tw(n)+10,11,'#030306');txt(n,x,y,'#ffb050')}drawDestello()}
