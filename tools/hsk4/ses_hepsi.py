# 임시 소리 전부 다시: 화면의 병음대로 (ok.py). python3 hepsi.py
import sys,json,re,os,hashlib,subprocess
sys.path[:0]=['/home/claude/tts','/home/claude/deongi_chinese_ko/tools/tsc']
import ok,numpy as np
from g import duy,sade
from pypinyin import lazy_pinyin
import pin
A='/home/claude/deongi_chinese_ko/';F,M,HZ=3,82,.92
H=json.load(open('/home/claude/h4/h4.json'));O='/home/claude/tts/yeni';os.makedirs(O+'/h4',exist_ok=True);os.makedirs(O+'/hep',exist_ok=True)
s2=lambda t:lazy_pinyin(re.sub('(?<!女)儿(?!子)','',sade(t)))
K=[]
def oku(z,p,sid):
    b=None
    for h in(HZ,HZ-.06,HZ+.06):
        x=ok.soyle2(z,p,sid,h);d=duy(x,24000);a,c=s2(z),s2(d);f=sum(u!=v for u,v in zip(a,c)) if len(a)==len(c) else 1+abs(len(a)-len(c))
        if b is None or f<b[0]:b=(f,x,d)
        if f==0:break
    if b[0]:K.append((z,b[2],sid));print('다름',b[0],z,'→',b[2],flush=True)
    return b[1]
def yaz(p,L):
    x=np.concatenate([np.zeros(3600,np.float32)]+L+[np.zeros(2400,np.float32)]);x=x/abs(x).max()*.9
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i','-','-af','loudnorm=I=-18:TP=-2','-ar','24000','-b:a','48k','-write_xing','0','-id3v2_version','0',p],input=x.astype(np.float32).tobytes(),check=True)
ARA=np.zeros(int(24000*.55),np.float32)
for G in H:
    for n,g in enumerate(G):
        if g['p'] not in('L1','L2','S1'):continue
        p=f"{O}/h4/{g['id']}";an=F if n%2 else M
        if not os.path.exists(p+'.mp3'):
            L=[]
            for w,z,y,_ in g['t']:L+=[oku(z,y,F if w=='女' else M if w=='男' else an),ARA]
            yaz(p+'.mp3',L[:-1])
        for i,q in enumerate(g['q']):
            if not os.path.exists(f'{p}q{i}.mp3'):
                last=g['t'][-1][0];yaz(f'{p}q{i}.mp3',[oku(q['q'][0],q['q'][1],F if last=='男' or(last=='' and an==M) else M)])
print('h4 끝',flush=True)
P={}
T=json.loads(subprocess.check_output(['node','-e',f'global.window={{}};require("{A}data/tsc1.js");console.log(JSON.stringify(window.TSC1.q.map(q=>q.q.slice(0,2))))']))
for z,y in T:P[z]=y
for G in H:
    for g in G:
        for x in g.get('a',[])+g.get('v',[]):
            if isinstance(x,list):P[x[0]]=x[1]
N='零一二三四五六七八九'
def sayi(m):
    v=int(m[0]);return ('' if v//10==1 else N[v//10] if v>9 else '')+('十' if v>9 else '')+(N[v%10] if v%10 or v==0 else '')
D=[]
import glob
for f in glob.glob(A+'audio/x3/hep/*.json'):D+=list(json.load(open(f)))
pin.D.update({'提示音':'tíshìyīn','提示图':'tíshìtú','简短':'jiǎnduǎn','问句':'wènjù','身边':'shēnbiān'})
for z in D:
    p=O+'/hep/'+hashlib.md5(z.encode()).hexdigest()+'.mp3'
    if os.path.exists(p):continue
    t=re.sub(r'\d+',sayi,z);y=P.get(z)
    if y is None or t!=z:y=pin.py(t);print('병음',t,y,flush=True)
    u=t if t[-1] in'。？！' else t+'。'
    yaz(p,[oku(u,y,F)])
json.dump(D,open('hepD.json','w'),ensure_ascii=False);print('끝',len(D),len(K),flush=True)
