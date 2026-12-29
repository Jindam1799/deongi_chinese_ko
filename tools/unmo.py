# 녹음에서 모음을 뽑아 길게 늘이고 성조를 입힘 → audio/x2 (다섯 목소리). WORLD 보코더
import sys,json,os,subprocess,collections;sys.path.insert(0,'/tmp')
import numpy as np,pyworld as W,chk
R='/home/claude/deongi_chinese_ko/';V=chk.V;FS=24000;H=5.0
def ham(v,t):
    b=chk.bucket(t)
    for k in('v1','x1'):
        p=R+f'audio/{k}/{v}/{b}'
        try:
            ix=json.load(open(p+'.json'))
            if t in ix:o,n=ix[t];f=open(p+'.bin','rb');f.seek(o);return f.read(n)
        except FileNotFoundError:pass
    no,o,n=chk.IX[v][chk.m.hash_(chk.m.norm(t))]
    f=open(V+v+f'/{no}.bin','rb');f.seek(o);return f.read(n)
def coz(b):
    p=subprocess.run(['ffmpeg','-v','error','-i','-','-f','f32le','-ac','1','-ar',str(FS),'-'],input=b,capture_output=True);return np.frombuffer(p.stdout,np.float32).astype(np.float64)
def yap(x):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ac','1','-ar',str(FS),'-i','-','-c:a','libmp3lame','-b:a','48k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True);assert p.stdout[0]==0xFF,p.stderr;return p.stdout
_c={}
def coz_w(v,t):
    if(v,t)in _c:return _c[v,t]
    x=coz(ham(v,t));f0,tt=W.harvest(x,FS,f0_floor=70,f0_ceil=600,frame_period=H);f0=W.stonemask(x,f0,tt,FS);sp=W.cheaptrick(x,f0,tt,FS);ap=W.d4c(x,f0,tt,FS)
    e=np.log(sp.sum(1)+1e-12);vo=np.where((f0>0)&(e>e.max()-4.5))[0]
    # 가장 긴 유성음 구간
    g=np.split(vo,np.where(np.diff(vo)>2)[0]+1);g=max(g,key=len);_c[v,t]=(x,f0,sp,ap,g[0],g[-1]);return _c[v,t]
def tepe(v):
    a=[]
    for t in'八他喝一屋高':
        x,f0,sp,ap,s,e=coz_w(v,t);a.append(np.median(f0[s:e][f0[s:e]>0]))
    return float(np.median(a))
# 성조 높낮이 (0~1 시간, 5도)
TON={1:[(0,5),(1,5)],2:[(0,2.900),(.25,2.750),(.9,5),(1,5.050)],3:[(0,2.700),(.22,1.500),(.36,.75),(.62,.6),(.74,1.200),(.94,3.900),(1,4.050)],4:[(0,5.350),(.12,5.200),(.85,1.300),(1,.9)]}
def egri(k,n):
    p=TON[k];u=np.linspace(0,1,n);y=np.interp(u,[a for a,_ in p],[b for _,b in p]);w=max(3,int(n*.09))|1;q=np.pad(y,w//2,mode='edge');return np.convolve(q,np.hanning(w+2)[1:-1]/np.hanning(w+2)[1:-1].sum(),'valid')
def uret(v,t,k,sn,mod,HF):
    """mod: 'tek' 한 모음을 계속 / 'cift' 이어지는 모음 / 'on' 첫소리까지"""
    x,f0,sp,ap,s,e=coz_w(v,t);n=int(sn*1000/H);L=e-s;u=np.arange(n)
    if mod=='on':
        while s>0 and f0[s-1]>0:s-=1
        L=e-s
    ad=2.750 if HF>140 else 2.300
    if mod=='tek':
        a,b=s+L*.42,s+L*.72;c=(b-a);ph=(u/ (c*2.2))%2;pos=a+c*np.where(ph<1,ph,2-ph)
    elif mod=='on':
        a,b=s+L*.45,s+L*.72;c=b-a;o0=int(s+L*.45-max(0,s-2));ph=(np.maximum(0,u-o0)/(c*2.2))%2;pos=np.where(u<o0,max(0,s-2)+u,a+c*np.where(ph<1,ph,2-ph))
    else:pos=s+L*np.interp(u/n,[0,.06,.36,.62,.94,1],[.06,.14,.30,.62,.84,.9])
    i=np.clip(pos.astype(int),0,len(f0)-2);fr=(pos-i)[:,None];ls=np.log(sp+1e-16);S=np.exp(ls[i]*(1-fr)+ls[i+1]*fr);A=ap[i]*(1-fr)+ap[i+1]*fr
    d=egri(k,n);st=(d-5)*ad;tz=np.arange(n)*H/1000;vib=.12*np.sin(2*np.pi*4.8*tz)*np.clip((tz-.5)/.5,0,1)*(1 if k==1 else 0)
    F=HF*2**((st+vib-(tz*.18 if k==1 else 0))/12)
    if mod=='on':F=np.where((f0[i]<=0)&(u<o0),0,F)
    # 세기: 고르게 + 낮은 곳은 조금 여리게
    E=S.sum(1);hed=np.median(E[n//4:3*n//4]);g=np.sqrt(hed/E) if mod!='on' else np.where(u<o0,1,np.sqrt(hed/E));g*=10**((np.clip(d,1,5)-5)*.9/20)
    S=S*(g**2)[:,None];y=W.synthesize(F,np.ascontiguousarray(S),np.ascontiguousarray(A),FS,H)
    N=len(y);att=int(.03*FS);rel=int((.16 if k!=4 else .1)*FS);w=np.ones(N);w[:att]=np.sin(np.linspace(0,np.pi/2,att))**2;w[-rel:]=np.cos(np.linspace(0,np.pi/2,rel))**2;y=y*w
    y*=.82*min(1/np.abs(y).max(),.16/np.sqrt((y**2).mean())/.82);return np.concatenate([np.zeros(int(.05*FS)),y,np.zeros(int(.12*FS))])
KAY={'a':('八','āáǎà'),'o':('摸','ōóǒò'),'e':('喝','ēéěè'),'i':('一','īíǐì'),'u':('屋','ūúǔù'),'ü':('居','ǖǘǚǜ')}
CF={'ēi':'杯','iē':'页','iān':'烟','üē':'约','üān':'元'}
SU={1:1.150,2:1.050,3:1.350,4:.7}
def liste(v):
    HF=tepe(v)
    for k,(t,to) in KAY.items():
        yield to[0]+'~',uret(v,t,1,2.3,'tek',HF)
        for i,c in enumerate(to,1):yield c,uret(v,t,i,SU[i],'tek',HF)
    for k,t in CF.items():yield k+'~',uret(v,t,1,2.3,'cift',HF)
    for i,(c,sn) in enumerate(zip(['mā','má','mǎ','mà'],[1.35,1.2,1.7,.6]),1):yield c+'~~',uret(v,'妈',i,sn,'on',HF)
if __name__=='__main__':
    for v in('xiaoxiao','yunxi','xiaoyi','xiaoshuang','yunjian'):
        B=collections.defaultdict(dict);buf=collections.defaultdict(bytes);nn=0
        for t,y in liste(v):
            m=yap(y);b=chk.bucket(t);B[b][t]=[len(buf[b]),len(m)];buf[b]+=m;nn+=1
            if v in('xiaoxiao','yunjian'):
                import soundfile as sf;os.makedirs('/tmp/um',exist_ok=True);sf.write(f'/tmp/um/{v}_{t}.wav',y,FS)
        d=R+'audio/x2/'+v;os.makedirs(d,exist_ok=True)
        for b in range(256):
            b='%02x'%b;json.dump(B.get(b,{}),open(f'{d}/{b}.json','w'),ensure_ascii=False,separators=(',',':'))
            if b in buf:open(f'{d}/{b}.bin','wb').write(buf[b])
        print(v,nn,round(tepe(v)),sum(map(len,buf.values())))
