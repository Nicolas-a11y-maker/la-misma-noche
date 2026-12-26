// Los botones de actualizar y el botón Atrás, con una app de mentira. Uso: node herramientas/prueba-app.js [carpeta]
const {chromium}=require('playwright'),assert=require('assert'),out=process.argv[2]||'.';
(async()=>{const b=await chromium.launch(),errs=[],fuera=[],p=await b.newPage({viewport:{width:390,height:760},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))fuera.push(r.url())});
 await p.addInitScript(()=>{window.pide=[];window.NocheAndroid={listo(){pide.push('listo')},buscar(){pide.push('buscar')},instalar(){pide.push('instalar')}}});
 const u='file://'+__dirname+'/../juego/index.html';await p.goto(u);await p.waitForTimeout(2300);await p.click('#salta');const t=()=>p.textContent('#act'),n=()=>p.textContent('#actn'),pide=()=>p.evaluate(()=>pide.splice(0).join());
 assert.equal(await pide(),'listo,buscar');await p.evaluate(()=>nocheError('sin internet'));assert.equal(await t(),'Buscar actualización');assert(!/internet/.test(await n()),'sin internet al abrir no molesta');
 await p.click('#act');assert.equal(await pide(),'buscar');assert(await p.isDisabled('#act'));await p.evaluate(()=>nocheVersion(null));assert(/Ya tienes la última/.test(await n()));
 await p.evaluate(()=>nocheVersion({name:'1.1',notas:'Nuevo: SUB 227.'}));assert.equal(await t(),'Actualizar a la 1.1');await p.screenshot({path:out+'/app.png'});
 await p.click('#act');assert.equal(await pide(),'instalar');await p.evaluate(()=>nocheError('No se pudo actualizar.'));assert.equal(await t(),'Reintentar');await p.click('#act');assert.equal(await pide(),'instalar');
 assert.equal(await p.evaluate(()=>nocheAtras()),false);await p.evaluate(()=>begin(1,1,[{t:'valido',s:'T'}]));await Promise.all([p.waitForNavigation(),p.evaluate(()=>nocheAtras())]);await p.waitForTimeout(2300);assert(await p.isVisible('#cont'),'Atrás no pierde la guardia');
 assert(await p.evaluate(()=>document.fonts.check("20px 'Jersey 10'")));assert.deepEqual(fuera,[],'nada sale a internet');assert.deepEqual(errs,[]);console.log('app bien');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
