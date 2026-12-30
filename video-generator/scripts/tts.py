"""tts.py synth jobs.json  -> writes missing wavs. tts.py mix plan.json -> master wav."""
import sys,json,os,fcntl,numpy as np,soundfile as sf
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=24000
K=None
def init():
    global K
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    o=ort.SessionOptions();o.intra_op_num_threads=1
    K=Kokoro.from_session(ort.InferenceSession(H+'/models/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),H+'/models/voices-v1.0.bin')
def one(j):
    if os.path.exists(j['out']):return
    s,r=K.create(j['text'],voice=j['voice'],speed=j['speed'],lang='en-gb')
    nz=np.where(np.abs(s)>.004)[0];s=s[max(0,nz[0]-600):nz[-1]+1800] if len(nz) else s
    sf.write(j['out']+'.tmp.wav',s,r);os.replace(j['out']+'.tmp.wav',j['out'])
def synth(jobs):
    from multiprocessing import get_context
    todo=list({j['out']:j for j in jobs if not os.path.exists(j['out'])}.values())
    if not todo:return
    with open(H+'/models/.lock','w') as l:
        fcntl.flock(l,fcntl.LOCK_EX)
        with get_context('spawn').Pool(min(4,len(todo)),init) as p:
            for i,_ in enumerate(p.imap_unordered(one,todo)):
                if i%50==49:print(f'tts {i+1}/{len(todo)}',flush=True)
def flow(p):
    """speak whole paragraphs, then cut them in the silence between beats, so the voice keeps its melody"""
    init();v=p['voice']
    if isinstance(v,dict):v=sum(K.get_voice_style(k)*w for k,w in v.items()).astype(np.float32)
    for g in p['groups']:
        texts=[b['text'] for b in g];ph=[len(K.tokenizer.phonemize(t,'en-gb')) for t in texts]
        assert sum(ph)<480,f'paragraph too long: {sum(ph)}'
        s,r=K.create(' '.join(texts),voice=v,speed=p['speed'],lang='en-gb',trim=False,sentence_pause=0,clause_pause=0)
        nz=np.where(np.abs(s)>.004)[0];s=s[max(0,nz[0]-600):nz[-1]+1800];s=s*min(.112/np.sqrt(np.mean(s**2)),.97/np.abs(s).max())
        h=240;e=np.array([np.abs(s[i:i+h]).max() for i in range(0,len(s)-h,h)]);runs=[];a=None
        for i,q in enumerate(list(e<.012)+[False]):
            if q and a is None:a=i
            if not q and a is not None:
                if i-a>=8:runs.append((a*h,i*h))
                a=None
        cut=[0]
        for k in range(1,len(g)):
            want=len(s)*sum(ph[:k])/sum(ph);c=[x for x in runs if x[0]>cut[-1]+r//2 and x[1]<len(s)-r//2]
            x=max(c,key=lambda x:(x[1]-x[0])/r-abs((x[0]+x[1])/2-want)/r*.12);cut.append(x[1]-int(.05*r))
        cut.append(len(s))
        for b,i,j in zip(g,cut,cut[1:]):sf.write(b['out'],s[i:j],r)
def tone(f,d,a):
    t=np.arange(int(SR*d))/SR;return a*np.sin(2*np.pi*f*t)*np.exp(-t*(5/d))
def mix(p):
    out=np.zeros(int(SR*p['total'])+1,np.float32)
    def add(x,t):
        i=int(t*SR);x=x[:max(0,len(out)-i)];out[i:i+len(x)]+=x
    for c in p['clips']:
        s,_=sf.read(c['file'],dtype='float32');r=np.sqrt(np.mean(s**2)+1e-9);add(s if p.get('flow') else s*min(.112/r,.97/max(1e-6,np.abs(s).max())),c['t'])
    for t in p['ticks']:add(tone(880,.09,.05),t)
    for t in p['chimes']:add(tone(660,.5,.07),t);add(tone(990,.6,.06),t+.11)
    for t in p['whoosh']:
        n=int(SR*.35);w=np.random.default_rng(1).normal(0,1,n);w=np.convolve(w,np.ones(24)/24,'same')*np.hanning(n)*.05;add(w,t)
    sf.write(p['out'],np.clip(out,-.98,.98),SR)
if __name__=='__main__':
    d=json.load(open(sys.argv[2]));{'synth':synth,'flow':flow,'mix':mix}[sys.argv[1]](d)
