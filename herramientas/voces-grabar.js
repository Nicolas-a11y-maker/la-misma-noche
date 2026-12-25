// Graba las voces del juego en voces.js. Solo graba frases nuevas. Correr al cambiar un texto narrado:
// PY=python-con-sherpa_onnx MODELO=carpeta-del-modelo node herramientas/voces-grabar.js
// Modelo Supertonic 3 (Supertone, licencia MIT): github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs'),f=__dirname+'/../juego/voces.js';
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+__dirname+'/../juego/index.html');const l=await p.evaluate(()=>narrado());await b.close();
 const ya=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8').split('const VOCES=')[1]):{},faltan=Object.fromEntries(Object.entries(l).filter(([t])=>!ya[t]));
 const n=Object.keys(faltan).length?JSON.parse(execFileSync(process.env.PY||'python3',[__dirname+'/voces.py',process.env.MODELO],{input:JSON.stringify(faltan),maxBuffer:1e9,stdio:['pipe','pipe','inherit']})):{};
 const o={};for(const t in l)o[t]=ya[t]||n[t];fs.writeFileSync(f,'// Lo escribe voces-grabar.js. No editar a mano\nconst VOCES='+JSON.stringify(o)+'\n');console.log(Object.keys(l).length,'frases,',fs.statSync(f).size>>10,'KB')})();
