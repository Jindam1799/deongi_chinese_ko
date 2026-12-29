from g import *
import os,subprocess
H=json.load(open('/home/claude/h4/h4.json'));O='/home/claude/h4/ses';os.makedirs(O,exist_ok=True)
from pypinyin import lazy_pinyin
K=[]
SR=24000
def oku(t,sid):
    b=None
    # 긴 글은 문장마다
    P=re.findall('[^。？！]+[。？！]?[”」]?',t);o=[]
    for z in P:
        if not re.search('[\u4e00-\u9fffA-Za-z0-9]',z):continue
        b=None
        for h in(.95,.88,1.0,.82):
            x,sr=ses(z,sid,h);d=duy(x,sr);a1,a2=lazy_pinyin(sade(z)),lazy_pinyin(sade(d))
            f=sum(p!=q for p,q in zip(a1,a2)) if len(a1)==len(a2) else 1+abs(len(a1)-len(a2))
            if b is None or f<b[0]:b=(f,x,d)
            if f==0:break
        if b[0]:K.append([z,b[2],sid]);
        o+=[b[1],np.zeros(int(SR*.22),np.float32)]
    return np.concatenate(o)
def yaz(p,L):
    x=np.concatenate([np.zeros(int(SR*.15),np.float32)]+L);x=x/abs(x).max()*.9
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-18:TP=-2','-ar','24000','-b:a','48k','-write_xing','0','-id3v2_version','0',p],input=x.tobytes(),check=True)
F,M=3,62
for G in H:
    for n,g in enumerate(G):
        if g['p'] not in('L1','L2','S1'):continue
        p=f"{O}/{g['id']}"
        if not os.path.exists(p+'.mp3'):
            L=[]
            for w,z,_,_ in g['t']:
                sid=F if w=='女' else M if w=='男' else (F if n%2 else M);L+=[oku(z,sid),np.zeros(int(SR*.25),np.float32)]
            yaz(p+'.mp3',L)
        for i,q in enumerate(g['q']):
            if os.path.exists(f'{p}q{i}.mp3'):continue
            last=g['t'][-1][0];yaz(f'{p}q{i}.mp3',[oku(q['q'][0],F if last=='男' or(last=='' and not n%2) else M)])
        json.dump(K,open('hskK.json','w'),ensure_ascii=False)
print('끝',len(K))
