// Juega turnos enteros por las zonas táctiles, bien y mal, y saca capturas. Uso: node herramientas/prueba.js [carpeta]
const {chromium}=require('playwright'),assert=require('assert'),out=process.argv[2]||'.';
(async()=>{const b=await chromium.launch(),errs=[],vistas=new Set(),reac=new Set();
 const open=async(w,h,d)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:d});p.on('pageerror',e=>errs.push(e.stack));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));await p.goto('file://'+__dirname+'/../juego/index.html');await p.waitForTimeout(300);p.foto=n=>p.screenshot({path:`${out}/${n}.png`});return p};
 const run=(p,s)=>p.evaluate(s=>{for(let i=0;i<s*30;i++)step(1/30);draw()},s);
 const hasta=async(p,f)=>{for(let i=0;i<90;i++){if(await p.evaluate(f))return;await run(p,.3);await p.waitForTimeout(15)}assert(0,'atascado: '+f+' en '+await p.evaluate(()=>S.st+S.i))};
 const zona=(p,k)=>p.evaluate(k=>{const e=Z[k];if(e.hidden)throw Error('oculta '+k);const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;if(document.elementFromPoint(x,y)!=e)throw Error('tapada '+k+' por '+document.elementFromPoint(x,y).getAttribute('aria-label'));return[x,y]},k);
 const toca=async(p,k)=>p.mouse.click(...await zona(p,k));
 const arrastra=async(p,k,dx,dy)=>{const[x,y]=await zona(p,k),c=await p.evaluate(()=>css);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx*c/2,y+dy*c/2);await p.mouse.move(x+dx*c,y+dy*c);await p.mouse.up()};
 // gira una perilla d radianes alrededor de su centro
 const arco=async(p,k,d,[cx,cy],r)=>{const n=Math.ceil(Math.abs(d)/.5)||1;await zona(p,k);await p.mouse.move(cx,cy-r);await p.mouse.down();for(let i=1;i<=n;i++)await p.mouse.move(cx+Math.sin(d*i/n)*r,cy-Math.cos(d*i/n)*r);await p.mouse.up()};
 const dial=async p=>{const[c,d]=await p.evaluate(()=>[[(OX()+36)*css,(OY()+LY.k+3+(LY.B-LY.k)/2)*css],(cur().sig-frec)/.085]);await arco(p,'dial',d,c,await p.evaluate(()=>14*css))};
 const palanca=(p,si)=>arrastra(p,'pal',si?-30:30,0);
 const sella=async(p,i)=>{await arrastra(p,'sello'+i,(1-i)*20,10);assert.equal(await p.evaluate(()=>stamp),null,'sellar fuera del papel no decide');await run(p,1);await p.waitForTimeout(20);await arrastra(p,'sello'+i,30-i*50,-70);assert.equal(await p.evaluate(()=>stamp&&stamp.i),i,'el sello decide')};
 const descifra=async(p,n)=>{await hasta(p,()=>S.st=='cifra');await run(p,.8);await p.waitForTimeout(20);const k=await p.evaluate(()=>cz.k);vistas.add(k);if(n)await p.foto(n+'_'+k);
  if(k=='rotores')for(let i=0;i<3;i++){assert.equal(await p.evaluate(()=>cz.ok),0);let d=await p.evaluate(i=>-(((cz.k3[i]+13)%26)-13)*13,i);while(d){const q=Math.max(-52,Math.min(52,d));await arrastra(p,'rot'+i,0,q);d-=q}if(i==1&&n){await run(p,.1);await p.foto(n+'_rot2')}}
  if(k=='pedazos')for(let i=0;i<4;i++){const d=await p.evaluate(i=>cz.p[i]&&!cz.p[i].ok&&[cz.p[i].hx-cz.p[i].x,34-cz.p[i].y],i);if(d)await arrastra(p,'pe'+i,...d)}
  if(k=='lente'){await arrastra(p,'lupa',...await p.evaluate(()=>[cz.x-cz.lx,cz.y-cz.ly]));await run(p,1)}
  assert.equal(await p.evaluate(()=>cz.ok),1,'descifrado '+k)};
 const antes=async(p,abre)=>{for(let j=0;j<4;j++){await hasta(p,()=>['llega','sintoniza','visita','hoja'].includes(S.st));await run(p,1.2);const st=await p.evaluate(()=>S.st);if(st=='visita'){const k=await p.evaluate(()=>vis.k);if(k=='lucia')await p.foto('visita');await palanca(p,abre(k));await hasta(p,()=>!vis);continue}if(st=='hoja'){await toca(p,'pasa');continue}return}};
 const arregla=async(p,n)=>{const k=await p.evaluate(()=>{while(S.av&&!av&&S.st=='sintoniza')step(1/30);draw();return av&&av.k});if(!k)return;vistas.add(k);await run(p,.6);await p.waitForTimeout(20);if(n)await p.foto(n+'_'+k);
  if(k=='vidrio'){for(const i of[1,0])await arrastra(p,'tb'+i,...await p.evaluate(i=>[-av.tb[i].x,-av.tb[i].y],i));for(let i=0;i<4;i++)for(let j=0;j<2;j++)await toca(p,'cl'+i)}
  if(k=='agua')await arco(p,'valv',Math.PI*2.6,await p.evaluate(()=>[Q.cx*css,Q.cy*css]),await p.evaluate(()=>Q.rm*.8*css));
  if(k=='aceite'){const m=await zona(p,'ace');await p.mouse.move(...m);await p.mouse.down();await run(p,3);await p.mouse.up();assert.equal(await p.evaluate(()=>av&&av.k),'aceite','derramar no arregla');await p.mouse.down();await p.evaluate(()=>{while(av.p<.85)step(1/30)});await p.mouse.up()}
  await hasta(p,()=>!av&&!tapa.on)};
 // Un mensaje entero: i es el sello (0 aprobar, 1 rechazar, 2 ignorar)
 const turno=async(p,i,n,abre=()=>1)=>{const f=async k=>n&&p.foto(n+k);await antes(p,abre);await hasta(p,()=>S.st=='sintoniza');await arregla(p,n);await run(p,.4);await f(1);
  await dial(p);await run(p,.6);await hasta(p,()=>S.st=='recibe');await run(p,1);await f(2);await descifra(p,n);await hasta(p,()=>S.st=='juicio');await run(p,1.6);
  await toca(p,'d2');await toca(p,'d2');assert.equal(await p.evaluate(()=>S.ma[2]),2);await toca(p,'h1');assert.equal(await p.evaluate(()=>hoja2),1);await run(p,.1);await f(4);await toca(p,'h0');await run(p,.1);await f(3);
  await sella(p,i);await run(p,.4);await f(5);await hasta(p,()=>S.st=='ev');const r=await p.evaluate(()=>ev.r);reac.add(r);await p.evaluate(()=>{while(ev.t<2.3)step(1/30);draw()});await f('6_'+r);await p.evaluate(()=>{while(ev&&ev.t<3.4&&ev.t<DURA[ev.r]-.2)step(1/30);draw()});await f('7_'+r);await run(p,4.2)};
 const llama=async(p,re)=>{await hasta(p,()=>S.st=='fono');await run(p,2);await arrastra(p,'fono',-40,-50);assert(re.test(await p.evaluate(()=>cine.p.dice)),'llamada');await run(p,2);await p.foto('cine'+await p.evaluate(()=>cualFinal()));await run(p,60);assert(await p.evaluate(()=>S.mode=='fin'))};
 const debe=p=>p.evaluate(()=>MS.slice(0,5).map(m=>SELLOS.indexOf(DEBE[m.v])));
 const bien=async()=>{const p=await open(390,760,2);await p.waitForTimeout(1800);await p.foto('t');await p.click('#start');assert(await p.evaluate(()=>!!cine));for(const[i,s]of[3,5,5,5].entries()){await run(p,s);await p.foto('intro'+i)}await run(p,20);assert(await p.evaluate(()=>!cine&&S.mode=='juego'),'la entrada termina sola');
  assert.deepEqual(await debe(p),[0,1,2,0,1]);for(const[j,i]of[0,1,2,0,1,2].entries())await turno(p,i,'abcdef'[j],k=>k!='ladron');assert.equal(await p.evaluate(()=>S.log.join()),'pasa,vira,borra,pasa,vira,espera');await llama(p,/Turno correcto/);await p.foto('fin');
  assert.equal(await p.textContent('#fin h2'),'La misma noche');assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem(HIST)).puesto.bien),5);
  // segundo turno: otros mensajes, las hojas que faltan, girar el teléfono y el final secreto
  await p.setViewportSize({width:760,height:390});await p.click('#fin .go');const v=[...await debe(p),0];for(let i=0;i<6;i++){if(i==2){await p.setViewportSize({width:390,height:760});await p.waitForTimeout(200)}await turno(p,v[i],i==1?'s':'')}assert.equal(await p.evaluate(()=>cuad),8);await llama(p,/Vuelve a casa/);assert.equal(await p.textContent('#fin h2'),'Aprobado');await p.foto('fin2');
  await p.click('#cuad');for(let i=0;i<8;i++){await run(p,1);await p.foto('hoja'+i);await toca(p,'pasa')}assert(await p.isVisible('#fin'));
  console.log('ms por cuadro',(await p.evaluate(()=>{const a=performance.now();for(let i=0;i<60;i++)draw();return(performance.now()-a)/60})).toFixed(2))};
 const mal=async()=>{const p=await open(844,390,2);await p.click('#start');await p.click('#salta');for(const[j,i]of[1,2,0,2,1,0].entries())await turno(p,i,'hijklm'[j]);assert.equal(await p.evaluate(()=>S.log.join()),'choca,acecha,vuelve,calla,vira,entra');await llama(p,/Faltan barcos/);assert.equal(await p.textContent('#fin h2'),'Nadie más llama');
  // dejar pasar a dos impostores apaga la costa antes de tiempo
  await p.evaluate(()=>begin(1,['pasa']));await turno(p,0,'o');await turno(p,2);await turno(p,0);await turno(p,0,'q');assert.equal(await p.evaluate(()=>S.log.join()),'pasa,impacto,borra,pasa,impacto');assert(vistas.has('vidrio'));await llama(p,/La costa arde/);assert.equal(await p.textContent('#fin h2'),'Silencio de radio');
  await p.evaluate(()=>begin(5,['pasa','vira','borra','pasa','vira']));await turno(p,1,'n');await llama(p,/Turno correcto/);assert.equal(await p.textContent('#fin h2'),'La misma respuesta');
  await p.evaluate(()=>begin(1,['pasa']));await cabina(p)};
 // Cada cosa de las paredes se alcanza y responde; arrastrar mueve la cámara y volver al centro devuelve la máquina
 const cabina=async p=>{await p.evaluate(()=>{av=vis=hoja=null;tapa.on=0;S.q=[];S.av='';S.st='sintoniza';S.el=0;S.mar=1;frec=cur().sig>.5?0:1;zones()});await run(p,1.5);const llega=d=>hasta(p,`cab==${d}*desk.w`);await arrastra(p,'onda',-90,0);await llega(1);assert(await p.evaluate(()=>Z.dial.hidden));
  for(const w of[1,0,-1]){await llega(w);await p.waitForTimeout(20);for(const k of await p.evaluate(w=>Object.keys(PARED).filter(k=>PARED[k][0]==w),w)){const n=await p.evaluate(k=>CB[k].n,k);await toca(p,k);await run(p,.2);assert.equal(await p.evaluate(k=>CB[k].n,k),n+1,k)}
   if(w==1)await arrastra(p,'campana',0,24);
   if(w<0){const f=await p.evaluate(()=>fuego=.2);await arrastra(p,'leno',-40,-10);assert(await p.evaluate(()=>fuego)>f+.3,'el leño aviva el fuego')}
   await p.foto('cabina'+(await p.evaluate(()=>desk.land?'h':'v'))+(w+1));if(w>-1)await toca(p,'irizq')}
  await arrastra(p,'estufa',-70,0);await llega(0);assert(!await p.evaluate(()=>Z.dial.hidden))};
 const chico=async()=>{const p=await open(360,600,2);await p.evaluate(()=>{localStorage.setItem('misma-noche-1','{"i":3,"log":["llega"]}');localStorage.setItem('misma-noche-historia','{"faro":{}}')});await p.reload();await p.waitForTimeout(300);assert(!await p.isVisible('#cont'),'lo guardado del faro no estorba');await p.click('#start');await p.click('#salta');await p.evaluate(()=>begin(1,['pasa']));await antes(p,()=>1);await run(p,60);await p.foto('chico');await run(p,330);await hasta(p,()=>S.i==2);assert.equal(await p.evaluate(()=>S.log.join()),'pasa,acecha','sin decidir, se ignora'); 
  await antes(p,()=>0);assert.equal(await p.evaluate(()=>S.vis.lucia),'fuera');await hasta(p,()=>S.st=='sintoniza');await arregla(p,'chico');
  // la aguja sola también sintoniza, y las flechas del teclado mueven los rotores
  await arrastra(p,'banda',await p.evaluate(()=>(cur().sig-frec)*112),0);await run(p,.6);await hasta(p,()=>S.st=='cifra');await run(p,.6);await p.focus('[aria-label^="Rotor 1"]');await p.keyboard.press('ArrowUp');assert.equal(await p.evaluate(()=>Math.round(cz.rv[0])),1);
  await toca(p,'gato').catch(()=>{});const x0=await p.evaluate(()=>cosas.taza.x);await p.evaluate(()=>{cz=null;tapa.on=0;S.st='sintoniza';frec=0;prende=0;zones()});await run(p,.6);await arrastra(p,'taza',-60,-20);assert(await p.evaluate(()=>cosas.taza.x)<x0-50,'la taza se mueve');await arrastra(p,'vista',50,0);assert(await p.evaluate(()=>mir.x)<-5,'se puede mirar alrededor');
  await cabina(p);
  // el eco de 1926 mueve el calendario; la luz tiembla tras una pérdida
  await p.evaluate(()=>{S.i=3;S.log=['pasa','choca','calla'];S.cal=0;S.q=[];arriba();S.av=''});await run(p,5);assert(await p.evaluate(()=>S.cal&&S.viejo!=null));assert(await p.evaluate(()=>{const o=new Set();for(let i=0;i<90;i++){T+=.1;o.add(titila())}return o.size>1}),'la luz tiembla');
  assert.deepEqual(await p.evaluate(()=>Object.keys(FRASES).filter(k=>new Set(FRASES[k].map(()=>toca(k))).size!=FRASES[k].length)),[],'las voces no se repiten');
  await p.reload();await p.waitForTimeout(2200);await p.click('#cont');assert.equal(await p.evaluate(()=>S.i),2);
  // 400 turnos inventados: un solo sello correcto por mensaje, y siempre se puede deducir
  const x=await p.evaluate(()=>{const e=[],tipos={},dist=new Set();for(let n=0;n<=400;n++){const N=noche(n);dist.add(JSON.stringify(N.msgs));if(N.msgs.length!=6)e.push(n+' forma');N.msgs.slice(0,5).forEach((m,i)=>{const d=fallas(m,N),q=!d.length?'ok':d.includes('fecha')?'eco':'falso';if(q!=m.v||d.length>1)e.push(n+':'+i+' '+m.v+' '+d);d.forEach(k=>tipos[k]=(tipos[k]||0)+1);if([...m.nn+m.c].some(x=>!FONT[x])||tw(m.nn)>70)e.push(n+' letra '+m.nn);const g=[...N.claves[m.g??3]].map(c=>ABC.indexOf(c));if(pasa3(pasa3(texto(m),g.map(k=>-k)),g)!=texto(m)||g.some(k=>k<1))e.push(n+' cifra')});if(new Set(N.claves).size!=4||!Object.values(N.rutas).some(v=>v))e.push(n+' claves')}return{e,tipos,dist:dist.size}});
  assert.deepEqual(x.e,[]);assert.equal(Object.keys(x.tipos).length,4);assert(x.dist>390);
  if(!process.env.SINVOZ){assert.deepEqual(await p.evaluate(()=>Object.keys(narrado()).filter(t=>!VOCES[t])),[],'frases sin voz');assert.deepEqual(await p.evaluate(()=>[...Object.values(PARTE).flat(),...Object.values(AVERIA),...Object.values(VISITAS).flatMap(v=>[v.in,v.si,v.no])].filter(t=>VOCES[t])),[],'las acciones no se narran')}};
 const r=await Promise.allSettled([bien,mal,chico].map(f=>f()));r.forEach(x=>x.reason&&console.error(x.reason));assert.deepEqual(errs,[]);if(r.some(x=>x.reason))throw Error('falló');
 assert.equal(reac.size,11,'reacciones vistas: '+[...reac]);assert.deepEqual([...vistas].sort(),['aceite','agua','lente','pedazos','rotores','vidrio']);console.log('todo bien');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
