# Lee {frase:quien} por la entrada y devuelve {frase:[segundos, ogg en base64]}. Lo llama voces-grabar.js
import re,sys,json,subprocess,base64,zlib,numpy as np,sherpa_onnx as so
K=sys.argv[1].rstrip('/')+'/'
# Español escrito con letras rusas: el modelo lo lee como lo leería alguien de allá
SONIDOS=[('ch','ч'),('lla','я'),('llo','ё'),('lle','йэ'),('llu','ю'),('ll','й'),('ñ','нь'),('qu','к'),('gue','гэ'),('gui','ги'),('ge','хэ'),('gé','хэ́'),('gi','хи'),('gí','хи́'),('ce','сэ'),('ci','си'),('cé','сэ́'),('cí','си́'),('cu','ку'),('ya','я'),('yo','ё'),('ye','йэ'),('yu','ю'),('h','')]
LETRAS={**dict(zip('abcdefgijklmnoprstuvwyz','абкдэфгихклмнопрстуввйс')),'x':'кс','ü':'у','á':'а́','é':'э́','í':'и́','ó':'о́','ú':'у́'}
def acento(p): # marca la sílaba fuerte, como dicta el español
    if re.search('[áéíóú]',p): return p
    q=re.sub(r'(?<=q)u|(?<=g)u(?=[ei])','_',p);n=[m.start(m.lastgroup) for m in re.finditer(r'[iu]?(?P<a>[aeo])[iuy]?|(?P<b>[iu])',q)]
    if len(n)<2: return p
    i=n[-2] if p[-1] in 'aeiouns' else n[-1];return p[:i]+'áéíóú'['aeiou'.index(p[i])]+p[i+1:]
# estas se entienden mejor sin marcar la sílaba
SUELTAS=('Dos dos siete, aquí','Quietos.','Aquí Mando. No','Mando al dos','Obedeciste')
def ruso(t):
    tono=not t.startswith(SUELTAS)
    for a,b in {'227':'dos dos siete','1942':'mil novecientos cuarenta y dos','309':'tres cero nueve','41':'cuarenta y un' if '41 n' in t else 'cuarenta y uno','TRUE ECHO':'tru eco','DENIED':'denai'}.items(): t=t.replace(a,b)
    t=re.sub('[«»¡¿]','',t.lower());t=re.sub(r'\by\b','i',t)
    if tono: t=re.sub(r'[a-zñáéíóúü]+',lambda m:acento(m[0]),t)
    for a,b in SONIDOS: t=t.replace(a,b)
    return ''.join(LETRAS.get(c,c) for c in t)
QUIEN=dict(n=(9,.86,''),e=(6,.82,''),c=(1,.95,',highpass=f=420,lowpass=f=3000')) # escenas, Elías y la central por teléfono
RADIO=',highpass=f=480,lowpass=f=2600,acrusher=bits=7:mix=.4,acompressor=threshold=-28dB:ratio=8:attack=3:release=60'
# r: radio, s: radio que se corta, u: gritos en cubierta con mar y viento. 0-4 mujeres, 5-9 hombres
for i,v in enumerate([1.05,1,1.1,.98,1.02,.95,1.05,1,.97,1.08]): QUIEN[f'r{i}']=QUIEN[f's{i}']=(i,v,RADIO); QUIEN[f'u{i}']=(i,v*1.2,',asetrate=44100*1.04,aresample=44100,aecho=.8:.5:55:.22')
QUIEN['viejo']=(6,.9,',highpass=f=600,lowpass=f=2100,acrusher=bits=6:mix=.5,aecho=.8:.6:120|260:.35|.2')
def ambiente(x,r,q,t):
    z=np.random.default_rng(zlib.crc32(t.encode()));liso=lambda n,k:np.convolve(z.standard_normal(n+k-1),np.ones(k)/k**.5,'valid').astype(np.float32)
    if q[0]=='u': # olas y viento detrás
        n=len(x)+r//4;y=np.zeros(n,np.float32);y[r//10:r//10+len(x)]=x;s=np.arange(n)/r;return y+liso(n,60)*.03*(1+.6*np.sin(s*5+z.random()*6))+liso(n,9)*.008*(1+.8*np.sin(s*2.3))
    if q=='raro' or q=='viejo' or q[0] in 'rs' and q[1:].isdigit(): # estática, cortes y el chasquido al soltar el botón
        a,b=r//7,r//4;y=np.concatenate([np.zeros(a,np.float32),x,np.zeros(b,np.float32)]);n=len(y);k=np.full(n,.028 if q!='viejo' else .05,np.float32);voz=np.ones(n,np.float32)
        for _ in range(6 if q[0]=='s' else 2):
            i=int(z.integers(a,n-b));m=int(r*(.05+z.random()*(.11 if q[0]=='s' else .04)));k[i:i+m]=.13;voz[i:i+m]=.12 if q[0]=='s' else .5
        k[:r//30]=.2;k[-b:]=.16*np.exp(-np.arange(b)/(r*.06));return y*voz+(liso(n,2)-liso(n,14)*.7)*k
    return x
QUIEN.update(raro=(5,.72,RADIO+',aecho=.8:.6:90|170:.4|.25'),lucia=(0,.95,',asetrate=44100*1.16,aresample=44100'),senora=(3,.82,',asetrate=44100*.94,aresample=44100'),ladron=(7,1.05,',asetrate=44100*.92,aresample=44100'),musico=(8,.95,''),jefe=(8,.88,''),medina=(7,.9,''),molina=(7,.98,''),pardo=(6,.86,',asetrate=44100*.95,aresample=44100'),ruiz=(9,.98,''),vargas=(5,.9,''),diaz=(7,1.06,',asetrate=44100*1.06,aresample=44100'),soto=(5,1,',asetrate=44100*1.05,aresample=44100'),abril=(0,.84,',highpass=f=700,aecho=.8:.6:60|130:.35|.2'),mojado=(5,.72,',aecho=.8:.6:90|170:.35|.2')) # visitas
c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=K+'duration_predictor.int8.onnx',text_encoder=K+'text_encoder.int8.onnx',vector_estimator=K+'vector_estimator.int8.onnx',vocoder=K+'vocoder.int8.onnx',tts_json=K+'tts.json',unicode_indexer=K+'unicode_indexer.bin',voice_style=K+'voice.bin'),num_threads=1))
M=so.OfflineTts(c)
CADENA='highpass=f=60,equalizer=f=170:t=q:w=1:g=1.5,equalizer=f=3000:t=q:w=1.2:g=1.5,acompressor=threshold=-22dB:ratio=2.2:attack=12:release=180'
def graba(t,q):
    sid,vel,extra=QUIEN[q];g=so.GenerationConfig();g.sid=sid;g.speed=vel;g.num_steps=20;g.extra={'lang':'ru'}
    a=M.generate(ruso(t),g);r=a.sample_rate;x=np.array(a.samples,np.float32)
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(r),'-ac','1','-i','-','-af',CADENA+extra,'-f','f32le','-'],input=x.tobytes(),capture_output=True,check=True).stdout,np.float32)
    s=np.flatnonzero(abs(x)>.012);x=x[max(0,s[0]-r//30):s[-1]+r//8].copy();x*=.1/np.sqrt((x[abs(x)>.01]**2).mean());x=ambiente(x,r,q,t).astype(np.float32);p=abs(x).max();assert .1<p<9,t;x*=min(1,.93/p)
    n=r//60;x[:n]*=np.linspace(0,1,n);n=r//12;x[-n:]*=np.linspace(1,0,n)
    o=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(r),'-ac','1','-i','-','-c:a','libopus','-b:a','28k','-f','ogg','-'],input=x.tobytes(),capture_output=True,check=True).stdout
    return [round(len(x)/r,2),base64.b64encode(o).decode()]
if __name__=='__main__': json.dump({t:graba(t,q) for t,q in json.load(sys.stdin).items()},sys.stdout,ensure_ascii=False)
