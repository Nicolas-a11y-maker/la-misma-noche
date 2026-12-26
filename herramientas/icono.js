// Dibuja el ícono con la torre del SUB 227. Uso: node herramientas/icono.js
const {chromium}=require('playwright'),fs=require('fs'),R=__dirname+'/../';
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+R+'juego/index.html');const u=await p.evaluate(()=>{const N=108,l=layer(N,N,()=>{
for(let y=0;y<N;y+=2)R(0,y,N,2,y<40?mezcla('#2a2048','#a05a90',y/40):mezcla('#4a4590','#10143c',(y-40)/68));R(0,40,N,1,'#a99fe0');
  for(const[x,w]of[[20,10],[52,14],[84,8]]){g.globalAlpha=.12;P([[x,41],[x+w,41],[x+w-14,N],[x-14,N]],'#a0a0f0')}g.globalAlpha=1;g.imageSmoothingEnabled=false;g.drawImage(subL,133,0,64,60,-1,6,110,103);
  g.globalCompositeOperation='lighter';glow(54,86,44,'#c8385a',.55);g.globalCompositeOperation='source-over'});
  const sale=(n,k)=>{const o=layer(n,n),q=o.getContext('2d'),m=N*(1-k)/2;q.imageSmoothingEnabled=false;q.drawImage(l,m,m,N*k,N*k,0,0,n,n);return o.toDataURL().split(',')[1]};return[sale(432,1),sale(192,.72)]});
 ['drawable-nodpi/ic_fondo','mipmap-xxxhdpi/ic_launcher'].forEach((f,i)=>fs.writeFileSync(R+'android/res/'+f+'.png',Buffer.from(u[i],'base64')));await b.close()})();
