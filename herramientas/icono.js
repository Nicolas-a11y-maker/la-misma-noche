// Dibuja el ícono con la antena del puesto. Uso: node herramientas/icono.js
const {chromium}=require('playwright'),fs=require('fs'),R=__dirname+'/../';
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+R+'juego/index.html');const u=await p.evaluate(()=>{const N=108,l=layer(N,N,()=>{
  for(let y=0;y<N;y++)R(0,y,N,1,tono([[14,20,52],[28,46,96],[58,84,142],[120,120,168]],y/84));for(let i=0;i<14;i++)O(rnd(i)*N,4+rnd(i+9)*30,5+rnd(i+3)*6,i%2?'#141d42':'#1b2750');
  for(let y=84;y<N;y++)R(0,y,N,1,tono([[44,70,120],[16,26,58]],(y-84)/24));contacto('esp',78,85,1,1,1,'#a0f0e0');for(let i=0;i<14;i++)R(rnd(i)*N,87+rnd(i+5)*20,5+rnd(i)*9,1,i%3?'#4a6ca8':'#a8c4ec');
  P([[0,88],[20,80],[56,82],[66,92],[70,108],[0,108]],'#141d36');for(const d of[-1,1])for(let q=0;q<2;q++)L(42+d*(11+q),82,42+d*q,24,'#8ea4cc');for(let i=0;i<7;i++){const y=79-i*8,w=11*(y-24)/58;L(42-w,y,42+w,y-6,'#6a80ac');L(42+w,y,42-w,y-6,'#6a80ac')}R(32,38,21,2,'#a8bce0');for(let j=1;j<4;j++)for(const d of[-1,1])for(let i=-4;i<5;i++)R(42+d*Math.cos(i*.16)*j*8,24+Math.sin(i*.16)*j*8,2,2,['#ff9a70','#d05a4a','#8a3a48'][j-1]);
  g.globalCompositeOperation='lighter';glow(43,24,22,'#e03020',1);g.globalCompositeOperation='source-over';O(43,24,3,'#ff5a40');O(42,23,1,'#fff0e0')});
  const sale=(n,k)=>{const o=layer(n,n),q=o.getContext('2d'),m=N*(1-k)/2;q.imageSmoothingEnabled=false;q.drawImage(l,m,m,N*k,N*k,0,0,n,n);return o.toDataURL().split(',')[1]};return[sale(432,1),sale(192,.72)]});
 ['drawable-nodpi/ic_fondo','mipmap-xxxhdpi/ic_launcher'].forEach((f,i)=>fs.writeFileSync(R+'android/res/'+f+'.png',Buffer.from(u[i],'base64')));await b.close()})();
