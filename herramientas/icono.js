// Dibuja el ícono con el faro del juego. Uso: node herramientas/icono.js
const {chromium}=require('playwright'),fs=require('fs'),R=__dirname+'/../';
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+R+'juego/index.html');const u=await p.evaluate(()=>{const N=108,l=layer(N,N,()=>{
  for(let y=0;y<N;y++)R(0,y,N,1,tono([[14,20,52],[28,46,96],[58,84,142],[120,120,168]],y/84));for(let i=0;i<14;i++)O(rnd(i)*N,4+rnd(i+9)*30,5+rnd(i+3)*6,i%2?'#141d42':'#1b2750');
  g.globalCompositeOperation='lighter';for(const[z,k]of[[1,.22],[.65,.28],[.32,.4]]){g.globalAlpha=k;P([[42,37],[120,37+52+26*z],[120,37+52-26*z],[42,33]],'#ffb84a')}glow(41,35,40,'#ffb048',.9);g.globalCompositeOperation='source-over';
  for(let y=84;y<N;y++)R(0,y,N,1,tono([[44,70,120],[16,26,58]],(y-84)/24));g.save();g.translate(80,85);g.scale(.42,.42);barco({b:{k:'esp',f:'esp',l:'BBB'},vis:.95,n:3});g.drawImage(shC,-75,-88);g.restore();for(let i=0;i<14;i++)R(rnd(i)*N,86+rnd(i+5)*20,5+rnd(i)*9,1,i%3?'#4a6ca8':'#a8c4ec');
  g.drawImage(torre,20,0,64,96,9,6,64,96);g.globalCompositeOperation='lighter';glow(41,35,20,'#ffd070',1);glow(41,35,8,'#fffbe0',1);g.globalCompositeOperation='source-over'});
  const sale=(n,k)=>{const o=layer(n,n),q=o.getContext('2d'),m=N*(1-k)/2;q.imageSmoothingEnabled=false;q.drawImage(l,m,m,N*k,N*k,0,0,n,n);return o.toDataURL().split(',')[1]};return[sale(432,1),sale(192,.72)]});
 ['drawable-nodpi/ic_fondo','mipmap-xxxhdpi/ic_launcher'].forEach((f,i)=>fs.writeFileSync(R+'android/res/'+f+'.png',Buffer.from(u[i],'base64')));await b.close()})();
