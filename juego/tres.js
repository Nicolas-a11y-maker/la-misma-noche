// Motor 3D pequeño (WebGL2): poca resolución, texturas sin suavizar, tramado, sombras duras de una lámpara. Lo usan lugares.js y juego.js
const TAU3=Math.PI*2,lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mez=(a,b,t)=>a+(b-a)*t,az3=n=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)};
/* ---------- Matrices, por columnas ---------- */
const M={
 por(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 en(x=0,y=0,z=0){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1])},
 rx(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])},
 ry(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])},
 rz(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1])},
 esc(x,y=x,z=x){return new Float32Array([x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1])},
 ejes(r,u,n,p){return new Float32Array([...r,0,...u,0,...n,0,...p,1])},
 lente(fov,asp,n,f){const t=1/Math.tan(fov/2);return new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0])},
 pt(m,p){const[x,y,z]=p;return[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14],m[3]*x+m[7]*y+m[11]*z+m[15]]},
 // de mundo a cámara: guiño 0 mira a -z
 ojo(p,g,c,r=0){return M.por(M.por(M.por(M.rz(-r),M.rx(-c)),M.ry(g)),M.en(-p[0],-p[1],-p[2]))},
 todo(...l){return l.reduce((a,b)=>M.por(a,b))}};

/* ---------- Mallas: cada vértice lleva lugar, cara, textura, casilla del atlas y color ---------- */
const PASO=16,rgb=h=>(h.length==4&&(h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]),[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));
class Malla{
 constructor(){this.v=[];this.m=M.en()}
 // corre f con las piezas movidas por m
 con(m,f){const o=this.m;this.m=M.por(o,m);f(this);this.m=o;return this}
 // a b c d en orden alrededor; w y h dicen cuántas veces se repite la textura
 // ns: una normal por esquina para que se vea redondo
 cara(a,b,c,d,t,col='#ffffff',luz=0,w=1,h=1,ns,uvs){const p=[a,b,c,d].map(q=>M.pt(this.m,q)),u=[0,1,2].map(i=>p[1][i]-p[0][i]),v=[0,1,2].map(i=>p[3][i]-p[0][i]);let v2=v;if(Math.hypot(...v)<1e-5)v2=[0,1,2].map(i=>p[2][i]-p[1][i]);let n=[u[1]*v2[2]-u[2]*v2[1],u[2]*v2[0]-u[0]*v2[2],u[0]*v2[1]-u[1]*v2[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);const q=ns&&ns.map(n=>{const o=M.pt(this.m,[...n]),z=[0,1,2].map(i=>o[i]-this.m[12+i]),l=Math.hypot(...z)||1;return z.map(x=>x/l)}),k=rgb(col),uv=uvs||[[0,h],[w,h],[w,0],[0,0]];for(const i of[0,1,2,0,2,3])this.v.push(p[i][0],p[i][1],p[i][2],...(q?q[i]:n),...uv[i],...t,...k,luz)}
 // caja centrada en x,z y apoyada en y; k angosta la tapa. t: una casilla o [lados, tapas]
 caja(x,y,z,w,h,d,t,col='#ffffff',o={}){const[tl,tt]=Array.isArray(t[0])?t:[t,t],k=o.k??1,kz=o.kz??k,e=o.e||0,r=o.r||0,a=w/2,b=d/2,bi=o.bi??(Math.min(w,h,d)>=.045?Math.min(.02,Math.min(w,h,d)*.2):0),I=[1-bi/a,1-2*bi/h,1-bi/b],q=(u,v,s)=>{const t=(v+1)/2;return[x+u*a*(1+(k-1)*t),y+t*h,z+s*b*(1+(kz-1)*t)]},p=(sx,sy,sz)=>q(sx,sy*2-1,sz),W=r?w*r:1,D=r?d*r:1,H=r?h*r:1;
  if(bi){/* cantos matados: la arista gastada brilla */const[X,Y,Z]=I,cl='#'+rgb(col).map(v=>Math.min(255,v*255*1.22+10|0).toString(16).padStart(2,'0')).join(''),S=[-1,1];this.cara(q(-X,-Y,1),q(X,-Y,1),q(X,Y,1),q(-X,Y,1),o.f||tl,o.f?'#ffffff':col,o.ef??e,o.f?1:W,o.f?1:H);this.cara(q(X,-Y,-1),q(-X,-Y,-1),q(-X,Y,-1),q(X,Y,-1),tl,col,e,W,H);for(const s of S){this.cara(q(s,-Y,s*Z),q(s,-Y,-s*Z),q(s,Y,-s*Z),q(s,Y,s*Z),tl,col,e,D,H);this.cara(q(-X,s,s*Z),q(X,s,s*Z),q(X,s,-s*Z),q(-X,s,-s*Z),tt,col,e,W,D);for(const r of S){this.cara(q(s,-Y,r*Z),q(s*X,-Y,r),q(s*X,Y,r),q(s,Y,r*Z),tl,cl,e,.1,H);this.cara(q(-X,s,r*Z),q(X,s,r*Z),q(X,s*Y,r),q(-X,s*Y,r),tl,cl,e,W,.1);this.cara(q(s*X,r,-Z),q(s*X,r,Z),q(s,r*Y,Z),q(s,r*Y,-Z),tl,cl,e,D,.1);for(const j of S)this.cara(q(s*X,r*Y,j),q(s,r*Y,j*Z),q(s*X,r,j*Z),q(s*X,r*Y,j),tl,cl,e,.1,.1)}}return this}
  this.cara(p(-1,0,1),p(1,0,1),p(1,1,1),p(-1,1,1),o.f||tl,o.f?"#ffffff":col,o.ef??e,o.f?1:W,o.f?1:H);this.cara(p(1,0,-1),p(-1,0,-1),p(-1,1,-1),p(1,1,-1),tl,col,e,W,H);this.cara(p(1,0,1),p(1,0,-1),p(1,1,-1),p(1,1,1),tl,col,e,D,H);this.cara(p(-1,0,-1),p(-1,0,1),p(-1,1,1),p(-1,1,-1),tl,col,e,D,H);this.cara(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),tt,col,e,W,D);this.cara(p(-1,0,-1),p(1,0,-1),p(1,0,1),p(-1,0,1),tt,col,e,W,D);return this}
 // tubo de a hacia b
 tubo(a,b,r,t,col,n=7,o={}){const d=[0,1,2].map(i=>b[i]-a[i]),l=Math.hypot(...d),u=d.map(x=>x/l),q=Math.abs(u[1])>.9?[1,0,0]:[0,1,0];let s=[u[1]*q[2]-u[2]*q[1],u[2]*q[0]-u[0]*q[2],u[0]*q[1]-u[1]*q[0]];const k=Math.hypot(...s);s=s.map(x=>x/k);const w=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]],r2=o.r2??r,P=(c,i,R)=>{const e=i/n*TAU3;return[0,1,2].map(j=>c[j]+(s[j]*Math.cos(e)+w[j]*Math.sin(e))*R)},cero=[0,0,0];
  for(let i=0;i<n;i++){this.cara(P(a,i,r),P(a,i+1,r),P(b,i+1,r2),P(b,i,r2),t,col,o.e||0,1,o.v||Math.max(1,Math.round(l*2)),[P(cero,i,1),P(cero,i+1,1),P(cero,i+1,1),P(cero,i,1)]);if(o.tapa){this.cara(b,P(b,i,r2),P(b,i+1,r2),b,t,col,o.et??o.e??0);this.cara(a,P(a,i+1,r),P(a,i,r),a,t,col,o.et??o.e??0)}}return this}
 // cuerpo blando: anillos [y, ancho, fondo, x, z] unidos con la luz suave. u=.5 mira a -z. arc: de qué vuelta a qué vuelta; ex: 2 redondo, 3 más cuadrado
 loft(rs,t,col='#ffffff',n=12,o={}){const y0=rs[0][0],y1=rs.at(-1)[0],a0=o.arc?.[0]??0,a1=o.arc?.[1]??1,x=2/(o.ex||2.2),f=(k,i)=>{const[y,rx,rz,cx=0,cz=0]=rs[k],e=(a0+(a1-a0)*i/n)*TAU3,s=Math.sin(e),c=Math.cos(e);return[cx+rx*Math.sign(s)*Math.abs(s)**x,y,cz+rz*Math.sign(c)*Math.abs(c)**x]},N=(k,i)=>{const r=f(k,i),a=f(k,i+.4),b=f(k,i-.4),c=f(Math.min(k+1,rs.length-1),i),d=f(Math.max(0,k-1),i),u=a.map((v,j)=>v-b[j]),v=c.map((v,j)=>v-d[j]),z=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...z);if(l<1e-9)return[0,k?1:-1,0];const g=z[0]*(r[0]-(rs[k][3]||0))+z[2]*(r[2]-(rs[k][4]||0))+z[1]*(k?1e-4:-1e-4);return z.map(v=>v/l*(g<0?-1:1))};
  const V=y=>1-(y-y0)/(y1-y0||1),R=o.rep||1;for(let k=0;k<rs.length-1;k++)for(let i=0;i<n;i++){const u=a0+(a1-a0)*i/n,w=a0+(a1-a0)*(i+1)/n,p=V(rs[k][0])*(o.v||1),q=V(rs[k+1][0])*(o.v||1);this.cara(f(k,i),f(k,i+1),f(k+1,i+1),f(k+1,i),t,col,o.e||0,1,1,[N(k,i),N(k,i+1),N(k+1,i+1),N(k+1,i)],[[u*R,p],[w*R,p],[w*R,q],[u*R,q]])}return this}
 // aro alrededor del eje n
 aro(c,eu,ev,R,r,t,col,n=14,o={}){const p=i=>{const e=i/n*TAU3;return[0,1,2].map(j=>c[j]+eu[j]*Math.cos(e)*R+ev[j]*Math.sin(e)*R)};for(let i=0;i<n;i++)this.tubo(p(i),p(i+1),r,t,col,o.l||5,{v:1,e:o.e});return this}
}

/* ---------- Atlas: una sola imagen para todo ---------- */
const TA=1024,atlasC=document.createElement('canvas');atlasC.width=atlasC.height=TA;const at2=atlasC.getContext('2d',{willReadFrequently:true});let ax=0,ay=0,ah=0;const sucio=[];
// b: cuánto relieve; s: cuánto brilla
function casilla(w,h,f,{b=1.6,s=.25}={}){if(ax+w>TA){ax=0;ay+=ah;ah=0}if(ay+h>TA)throw Error('atlas lleno');const x=ax,y=ay;ax+=w;ah=Math.max(ah,h);const t=[x/TA,y/TA,w/TA,h/TA];t.pinta=f=>{at2.save();at2.beginPath();at2.rect(x,y,w,h);at2.clip();at2.translate(x,y);f(at2,w,h);at2.restore();sucio.push([x,y,w,h,b,s])};t.pinta(f);return t}
// el relieve sale de la propia textura: lo claro sobresale, lo oscuro se hunde. En alfa va el brillo
function relieve(d,w,h,b,s){const o=new Uint8Array(w*h*4),a=(x,y)=>{const i=(((y+h)%h)*w+(x+w)%w)*4;return(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255},c=v=>Math.max(1,Math.min(255,Math.round(128+v*127*b)));for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;o[i]=c(a(x+1,y)-a(x-1,y));o[i+1]=c(a(x,y+1)-a(x,y-1));o[i+2]=255;o[i+3]=Math.min(255,s*255*(.35+a(x,y)*1.3))}return o}
// letra sin bordes grises
function letra(c,t,x,y,s,col,al='left'){s=s<12?10:s<26?20:s<36?30:40;/* la letra solo es nítida en múltiplos de 10 */const w=Math.ceil(t.length*s*.62)+4,l=document.createElement('canvas');l.width=w;l.height=s+4;const q=l.getContext('2d');q.font=s+'px "Jersey 10"';q.textBaseline='top';q.fillText(t,1,1);const n=Math.ceil(q.measureText(t).width),d=q.getImageData(0,0,w,s+4),k=rgb(col);for(let i=0;i<d.data.length;i+=4){const v=d.data[i+3]>110;for(let j=0;j<3;j++)d.data[i+j]=k[j]*255;d.data[i+3]=v?255:0}q.putImageData(d,0,0);c.drawImage(l,Math.round(al=='centro'?x-n/2:al=='fin'?x-n:x),y)}

/* ---------- Dibujo ---------- */
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 t;layout(location=3) in vec4 c;layout(location=4) in vec4 k;
uniform mat4 uV,uM,uS;out vec3 w,nn;out vec2 uv;flat out vec4 ca;flat out vec4 co;out vec4 so;
void main(){vec4 q=uM*vec4(p,1.);w=q.xyz;nn=mat3(uM)*n;uv=t;ca=c;co=k;so=uS*q;gl_Position=uV*q;}`,
FS=`#version 300 es
precision highp float;in vec3 w,nn;in vec2 uv;flat in vec4 ca;flat in vec4 co;in vec4 so;out vec4 sal;
uniform sampler2D uT,uD,uN;uniform vec3 uL[5];uniform vec4 uC[5],uF;uniform vec3 uA,uO;uniform float uB,uR,uW;
const float by[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
float niebla(float D){return clamp(1.-exp(-D*uF.a*(1.+.35*sin(w.x*1.3+uR*.4)*sin(w.z*1.1-uR*.3)+.5*max(0.,.7-w.y))),0.,.92);}
void main(){ivec2 f=ivec2(gl_FragCoord.xy)&3;float d=(by[f.y*4+f.x]+.5)/16.-.5,D=length(uO-w);vec3 V=(uO-w)/D;
 if(uB>1.5){ // halos (redondos) y conos de luz, sumados a lo que hay detrás
  float a=co.a>.5?pow(max(0.,1.-length(uv-.5)*2.),2.):(1.-uv.y)*pow(abs(dot(normalize(nn),V)),1.6)*(.8+.2*sin(w.y*9.+uR+w.x*5.));sal=vec4(co.rgb*max(0.,floor(a*9.+d+.5)/9.),1.);return;}
 if(uB>.5){ // el agua
  vec2 q=floor(w.xz*uW);float s=sin(q.x*.55+uR*2.1)+sin(q.y*.7-uR*1.7)+sin((q.x+q.y)*.31+uR*1.1);float r=pow(1.-abs(V.y),2.);vec3 b=mix(vec3(.03,.16,.2),vec3(.12,.42,.46),r)*(uA*3.+uC[2].rgb*.5+.35*uW/26.);b+=step(2.1,s)*vec3(.35,.6,.62)*(uC[2].rgb+uA*2.);b=mix(b,uF.rgb,niebla(D));sal=vec4(floor(b*22.+d+.5)/22.,mix(.62,.9,r));return;}
 if(co.a>1.5){ // humo y vapor: puntos que se abren
  float a=(co.a-2.)*max(0.,1.-length(uv-.5)*2.)*1.7;if(a<d+.52)discard;sal=vec4(co.rgb*(uA*2.4+uC[0].rgb*.14+uC[2].rgb*.2),1.);return;}
 vec2 tt=ca.xy+fract(uv)*ca.zw;vec4 x=texture(uT,tt),nm=texture(uN,tt);if(x.a<.5)discard;vec3 b=x.rgb*co.rgb,l=uA,sp=vec3(0.);vec3 N=normalize(nn);if(dot(N,cross(dFdx(w),dFdy(w)))*dot(V,cross(dFdx(w),dFdy(w)))<0.)N=-N;l*=.8+.3*N.y;float e0=max(co.a,0.);
 {vec2 g=(nm.xy*255.-128.)/127.,ux=dFdx(uv),uy=dFdy(uv);vec3 dx=dFdx(w),dy=dFdy(w);float q=ux.x*uy.y-ux.y*uy.x;if(abs(q)>1e-9&&dot(g,g)>0.){vec3 A=(dx*uy.y-dy*ux.y)/q,O=(dy*ux.x-dx*uy.x)/q;N=normalize(N-normalize(A)*g.x-normalize(O)*g.y);}}
 for(int i=0;i<5;i++){vec3 e=uL[i]-w;float r=length(e),a=max(0.,1.-r/uC[i].a);if(a<=0.)continue;a*=a;e/=r;float g=max(0.,dot(N,e)*.85+.15);
  if(i==0){vec3 s=so.xyz/so.w*.5+.5;float v=0.;if(so.w>0.&&s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.){float o=length(s.xy*2.-1.);v=o>1.?.0:step(s.z-.0022/max(.25,so.w),texture(uD,s.xy).r);}a*=mix(.2,1.,v);}
  l+=uC[i].rgb*a*g;sp+=uC[i].rgb*a*pow(max(0.,dot(N,normalize(e+V))),18.)*nm.a*2.2;}
 float m=max(l.r,max(l.g,l.b));if(m>0.){float q=max(0.,floor(m*9.+d*.9+.5))/9.;l*=q/m;}
 float sm=max(sp.r,max(sp.g,sp.b));if(sm>0.)sp*=floor(sm*5.+d*.8+.4)/5./sm;vec3 z=mix(b*l,b,e0)+sp*.75*(1.-e0);
 if(co.a<-.5){vec3 R=reflect(-V,N);float s=R.y*.9+R.x*.5+R.z*.35;z+=(smoothstep(.1,.14,s)*step(s,.34)+smoothstep(.42,.44,s)*step(s,.5))*(uA*.6+uC[0].rgb*.07);} // vidrio
 z=mix(z,uF.rgb,niebla(D)*(1.-.7*e0));z=pow(max(z,0.),vec3(.86));sal=vec4(floor(z*28.+d+.5)/28.,1.);}`,
// el mar por la ventana: capas a distinta distancia, un casco que pasa y un reflejo en el vidrio
FM=`#version 300 es
precision highp float;in vec3 w,nn;in vec2 uv;flat in vec4 ca;flat in vec4 co;in vec4 so;out vec4 sal;
uniform vec3 uO;uniform float uR,uP,uK;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){if(length(uv-.5)>.5)discard;vec3 d=normalize(w-uO);float k=max(.12,-d.x);vec2 s=d.zy/k;ivec2 f=ivec2(gl_FragCoord.xy);float b=float((f.x+f.y)&1)*.5-.25;
 vec3 c=mix(vec3(.012,.05,.09),vec3(.05,.24,.3),clamp(.5+s.y*.55,0.,1.));vec2 q=w.zy+s*7.;float ra=sin(q.x*.9+q.y*.35+uR*.12)+sin(q.x*.37+q.y*.2-uR*.07);c+=max(0.,ra-.7)*vec3(.03,.1,.11)*clamp(.6+s.y,0.,1.);
 {vec2 e=w.zy+s*9.-vec2(uP,1.2);float z=max(abs(e.x)-3.4,0.);float cu=length(vec2(z*.55,e.y))-.62;float to=max(abs(e.x+.4)-.5,abs(e.y-.8)-.5);float o=min(cu,to);if(o<0.){c=vec3(.008,.03,.045);if(e.y>.35&&cu<0.)c+=vec3(.01,.05,.06);float ve=length(fract(vec2(e.x,1.))*vec2(1.,0.)+vec2(-.5,0.)+vec2(0.,(e.y-.05)*1.));if(ve<.1&&abs(e.x)<3.)c=vec3(.75,.5,.18)*(.6+.4*step(.3,h(floor(vec2(uR*8.,e.x)))));}}
 for(int i=0;i<5;i++){float t=.5+float(i)*1.1;vec2 e=(w.zy+s*t)*(5.-float(i)*.5)+vec2(uR*(.35+float(i)*.06),uR*.12*(1.+float(i&1)));vec2 g=floor(e);float r=h(g+float(i)*17.);if(r>.62){vec2 a=fract(e)-.2-.6*vec2(h(g+3.),h(g+9.));if(max(abs(a.x),abs(a.y))<.035+.03*r)c+=vec3(.16,.34,.36)*(1.-float(i)*.15);}}
 c+=uK*vec3(.1,.3,.34);float y=length(uv-.5)*2.;c*=1.-.55*pow(y,5.);if(abs(uv.x-uv.y*.35-.28)<.035)c+=.05;sal=vec4(floor(c*28.+b+.5)/28.,1.);}`;
class Tres{
 constructor(cv){const g=this.g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)throw Error('sin WebGL2');this.cv=cv;const pr=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(p,o)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n.replace('[0]','')]=g.getUniformLocation(p,n)}return{p,u}};
  this.main=pr(VS,FS);this.mar=pr(VS,FM);this.som=pr(VS,'#version 300 es\nprecision lowp float;void main(){}');
  this.tx=g.createTexture();this.nx=g.createTexture();for(const t of[this.tx,this.nx]){g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,atlasC);for(const k of['MIN','MAG'])g.texParameteri(g.TEXTURE_2D,g[`TEXTURE_${k}_FILTER`],g.NEAREST)}
  this.sd=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.sd);g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,512,512,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);for(const k of['MIN','MAG'])g.texParameteri(g.TEXTURE_2D,g[`TEXTURE_${k}_FILTER`],g.NEAREST);this.fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,this.sd,0);g.drawBuffers([g.NONE]);g.bindFramebuffer(g.FRAMEBUFFER,null);this.id=M.en()}
 sube(m,din){const g=this.g,o={n:m.v.length/PASO,...this.bola(m,din),va:g.createVertexArray(),b:g.createBuffer()};g.bindVertexArray(o.va);g.bindBuffer(g.ARRAY_BUFFER,o.b);g.bufferData(g.ARRAY_BUFFER,din?din*PASO*4:new Float32Array(m.v),din?g.DYNAMIC_DRAW:g.STATIC_DRAW);let a=0;[3,3,2,4,4].forEach((n,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,PASO*4,a*4);a+=n});g.bindVertexArray(null);return o}
 cambia(o,m){const g=this.g;o.n=m.v.length/PASO;g.bindBuffer(g.ARRAY_BUFFER,o.b);if(o.n)g.bufferSubData(g.ARRAY_BUFFER,0,new Float32Array(m.v))}
 // la bola que encierra la malla: lo que queda fuera de la vista no se manda a dibujar
 bola(m,din){if(din||!m.v.length)return{r:1e9,c:[0,0,0]};const a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(let i=0;i<m.v.length;i+=PASO)for(let j=0;j<3;j++){a[j]=Math.min(a[j],m.v[i+j]);b[j]=Math.max(b[j],m.v[i+j])}const c=a.map((v,j)=>(v+b[j])/2);return{c,r:Math.hypot(...a.map((v,j)=>b[j]-c[j]))}}
 fuera(o,m){const P=this.pl;if(!P||o.r>1e8)return false;m||=this.id;const c=M.pt(m,o.c),r=o.r*Math.max(Math.hypot(m[0],m[1],m[2]),Math.hypot(m[4],m[5],m[6]),Math.hypot(m[8],m[9],m[10]));return P.some(p=>p[0]*c[0]+p[1]*c[1]+p[2]*c[2]+p[3]<-r)}
 planos(v){const f=i=>[v[i],v[4+i],v[8+i],v[12+i]],w=f(3);return[0,1,2].flatMap(i=>[1,-1].map(s=>{const p=w.map((x,j)=>x+s*f(i)[j]),l=Math.hypot(p[0],p[1],p[2]);return p.map(x=>x/l)}))}
 pone(u,o,m){if(!o.n||this.fuera(o,m))return;const g=this.g;this.llam++;this.tris+=o.n/3;g.uniformMatrix4fv(u.uM,false,m||this.id);g.bindVertexArray(o.va);g.drawArrays(g.TRIANGLES,0,o.n)}
 // e: {v: cámara, ojo, luces, colores, amb, niebla, cielo, t, cosas:[[malla,matriz,sinSombra]], agua:[malla,matriz], mar:[[malla,matriz]], brillos:[[malla,matriz]]}
 pinta(e){const g=this.g;for(const[x,y,w,h,b,s]of sucio.splice(0)){const i=at2.getImageData(x,y,w,h);g.bindTexture(g.TEXTURE_2D,this.tx);g.texSubImage2D(g.TEXTURE_2D,0,x,y,g.RGBA,g.UNSIGNED_BYTE,i);g.bindTexture(g.TEXTURE_2D,this.nx);g.texSubImage2D(g.TEXTURE_2D,0,x,y,w,h,g.RGBA,g.UNSIGNED_BYTE,relieve(i.data,w,h,b,s))}g.enable(g.DEPTH_TEST);g.disable(g.BLEND);
  const l=e.luces[0],S=M.por(M.lente(1.95,1,.12,10),M.por(M.rx(Math.PI/2),M.en(-l[0],-l[1],-l[2])));this.llam=this.tris=0;if(e.sombra){this.pl=this.planos(S);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,512,512);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(this.som.p);g.uniformMatrix4fv(this.som.u.uV,false,S);for(const[o,m,n]of e.cosas)if(!n)this.pone(this.som.u,o,m);g.bindFramebuffer(g.FRAMEBUFFER,null)}
  this.pl=this.planos(e.v);g.viewport(0,0,this.cv.width,this.cv.height);g.clearColor(...(e.cielo||[0,0,0]),1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,this.nx);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.sd);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tx);
  let u=this.main.u;g.useProgram(this.main.p);g.uniform1i(u.uT,0);g.uniform1i(u.uD,1);g.uniform1i(u.uN,2);g.uniform4fv(u.uF,e.niebla);g.uniform1f(u.uW,e.ola||26);g.uniformMatrix4fv(u.uV,false,e.v);g.uniformMatrix4fv(u.uS,false,S);g.uniform3fv(u.uL,e.luces.flat());g.uniform4fv(u.uC,e.colores.flat());g.uniform3fv(u.uA,e.amb);g.uniform3fv(u.uO,e.ojo);g.uniform1f(u.uB,0);g.uniform1f(u.uR,e.t);for(const[o,m]of e.cosas)this.pone(u,o,m);
  if(e.mar){const w=this.mar.u;g.useProgram(this.mar.p);g.uniformMatrix4fv(w.uV,false,e.v);g.uniform3fv(w.uO,e.ojo);g.uniform1f(w.uR,e.t);g.uniform1f(w.uP,e.paso);g.uniform1f(w.uK,e.fogonazo);for(const m of e.mar)this.pone(w,...m);g.useProgram(this.main.p)}
  g.enable(g.BLEND);if(e.agua){g.uniform1f(u.uB,1);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);this.pone(u,...e.agua)}
  g.uniform1f(u.uB,2);g.depthMask(false);g.blendFunc(g.ONE,g.ONE);for(const m of e.brillos||[])this.pone(u,...m);g.depthMask(true);g.disable(g.BLEND)}
}
