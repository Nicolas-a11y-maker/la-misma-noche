// Graba las voces del juego en voces.js. Solo graba frases nuevas. Correr al cambiar un texto narrado:
// PY=python-con-sherpa_onnx MODELO=carpeta-del-modelo node herramientas/voces-grabar.js
// Modelo Supertonic 3 (Supertone, licencia MIT): github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),f=__dirname+'/../juego/voces.js';
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+__dirname+'/../juego/index.html');await p.waitForFunction(()=>window.C3);const l=await p.evaluate(()=>C3.narrado());await b.close();
 const ya=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8').split('const VOCES=')[1]):{},faltan=Object.fromEntries(Object.entries(l).filter(([t,q])=>ya[t]?.[2]!=q)); // [segundos, sonido, voz]
 // cuatro procesos a la vez
 const e=Object.entries(faltan),n=Object.assign({},...await Promise.all([0,1,2,3].filter(i=>e[i]).map(i=>new Promise((si,no)=>{const h=spawn(process.env.PY||'python3',[__dirname+'/voces.py',process.env.MODELO],{stdio:['pipe','pipe','inherit']}),o=[];h.stdout.on('data',d=>o.push(d));h.on('close',c=>c?no(Error('voces.py '+c)):si(JSON.parse(Buffer.concat(o))));h.stdin.end(JSON.stringify(Object.fromEntries(e.filter((_,j)=>j%4==i))))}))));
 const o={};for(const t in l)o[t]=n[t]?[...n[t],l[t]]:ya[t];fs.writeFileSync(f,'// Lo escribe voces-grabar.js. No editar a mano\nconst VOCES='+JSON.stringify(o)+'\n');console.log(Object.keys(l).length,'frases,',fs.statSync(f).size>>10,'KB')})();
