# Lee {frase:quien} por la entrada y devuelve {frase:[segundos, ogg en base64]}. Lo llama voces-grabar.js
import sys,json,subprocess,base64,numpy as np,sherpa_onnx as so
K=sys.argv[1].rstrip('/')+'/'
QUIEN=dict(n=(9,.92,''),e=(6,.82,''),c=(1,.95,',highpass=f=420,lowpass=f=3000'),m=(4,.8,',highpass=f=380,lowpass=f=3000')) # narrador, Elías, central y la mujer (por teléfono)
RADIO=',highpass=f=350,lowpass=f=3200,acrusher=bits=9:mix=.25'
QUIEN.update({f'r{i}':(i,v,RADIO) for i,v in enumerate([1.05,1,1.1,.98,1.02,.95,1.05,1,.97,1.08])}) # marineros: 0-4 mujeres, 5-9 hombres
QUIEN.update(raro=(5,.72,RADIO+',aecho=.8:.6:90|170:.4|.25'),lucia=(0,.95,',asetrate=44100*1.16,aresample=44100'),senora=(3,.82,',asetrate=44100*.94,aresample=44100'),ladron=(7,1.05,',asetrate=44100*.92,aresample=44100'),musico=(8,.95,''),mojado=(5,.72,',aecho=.8:.6:90|170:.35|.2')) # visitas
c=so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=K+'duration_predictor.int8.onnx',text_encoder=K+'text_encoder.int8.onnx',vector_estimator=K+'vector_estimator.int8.onnx',vocoder=K+'vocoder.int8.onnx',tts_json=K+'tts.json',unicode_indexer=K+'unicode_indexer.bin',voice_style=K+'voice.bin'),num_threads=1))
M=so.OfflineTts(c)
CADENA='highpass=f=60,equalizer=f=170:t=q:w=1:g=1.5,equalizer=f=3000:t=q:w=1.2:g=1.5,acompressor=threshold=-22dB:ratio=2.2:attack=12:release=180'
def graba(t,q):
    sid,vel,extra=QUIEN[q];g=so.GenerationConfig();g.sid=sid;g.speed=vel;g.num_steps=20;g.extra={'lang':'es'}
    a=M.generate(t,g);r=a.sample_rate;x=np.array(a.samples,np.float32)
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(r),'-ac','1','-i','-','-af',CADENA+extra,'-f','f32le','-'],input=x.tobytes(),capture_output=True,check=True).stdout,np.float32)
    s=np.flatnonzero(abs(x)>.012);x=x[max(0,s[0]-r//30):s[-1]+r//8].copy();x*=.1/np.sqrt((x[abs(x)>.01]**2).mean());p=abs(x).max();x*=min(1,.93/p)
    n=r//60;x[:n]*=np.linspace(0,1,n);n=r//12;x[-n:]*=np.linspace(1,0,n)
    o=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(r),'-ac','1','-i','-','-c:a','libopus','-b:a','28k','-f','ogg','-'],input=x.tobytes(),capture_output=True,check=True).stdout
    return [round(len(x)/r,2),base64.b64encode(o).decode()]
if __name__=='__main__': json.dump({t:graba(t,q) for t,q in json.load(sys.stdin).items()},sys.stdout,ensure_ascii=False)
