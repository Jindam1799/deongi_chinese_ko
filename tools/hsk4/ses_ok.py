# 병음대로 읽는 Kokoro: 글 + 확인한 병음 → 발음 기호 → 소리. 문장 부호마다 쉼
import numpy as np,onnxruntime as ort,re,glob,unicodedata,subprocess
from pypinyin import pinyin,Style
MD=glob.glob('/home/claude/tts/m/kokoro*')[0]
TOK={l.rsplit(' ',1)[0]:int(l.rsplit(' ',1)[1]) for l in open(MD+'/tokens.txt',encoding='utf8').read().split('\n') if ' ' in l}
S=ort.InferenceSession(MD+'/model.onnx',providers=['CPUExecutionProvider'])
VO=np.fromfile(MD+'/voices.bin',dtype=np.float32).reshape(103,-1,1,256)
SR=24000
INI=dict(zip('b p m f d t n l g k h j q x zh ch sh r z c s'.split(),'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ'))
FIN=dict(zip('a o e ie ai ei ao ou an en ang eng er i u v ii iii ve ia ian iang iao in ing iong iou ong ua uai uan uang uei uen ueng uo van vn'.split(),'ㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩㄭ十月压言阳要阴应用又中穵外万王为文瓮我元云'))
YW={'yi':'i','ya':'ia','ye':'ie','yao':'iao','you':'iou','yan':'ian','yin':'in','yang':'iang','ying':'ing','yong':'iong','yu':'v','yue':'ve','yuan':'van','yun':'vn','wu':'u','wa':'ua','wo':'uo','wai':'uai','wei':'uei','wan':'uan','wen':'uen','wang':'uang','weng':'ueng','yo':'o','a':'a','o':'o','e':'e','ai':'ai','ei':'ei','ao':'ao','ou':'ou','an':'an','en':'en','ang':'ang','er':'er'}
def hece(s,t,r=False):
    """'zhang',3 → 발음 기호"""
    if s in YW:i,f='',YW[s]
    else:
        i=next(x for x in('zh','ch','sh',*'bpmfdtnlgkhjqxrzcs') if s.startswith(x));f=s[len(i):]
        if i in'jqx' and f and f[0]=='u':f='v'+f[1:]
        if f=='i':f='iii' if i in('zh','ch','sh','r') else 'ii' if i in'zcs' else 'i'
        f={'iu':'iou','ui':'uei','un':'uen','ue':'ve','ü':'v','üe':'ve'}.get(f,f)
        if i in'bpmf' and f=='o':f='o'
    return ([INI[i]] if i else [])+[FIN[f]]+(['R'] if r else [])+[str(t)]
TON={'\u0304':1,'\u0301':2,'\u030c':3,'\u0300':4}
def acik(w):# 성조 부호 → (글자들, 성조들)
    L=[]
    for c in unicodedata.normalize('NFD',w):
        if c in TON:L[-1][1]=TON[c]
        elif c=='\u0308':L[-1][0]='v'
        elif c.isalpha():L.append([c.lower(),0])
    return L
def esle(z,p):
    """글자마다 병음을 맞춤 → 낱말 목록 [[(음절,성조,얼화)…]…], 쉼표 부호는 문자열"""
    P=[]
    for w in re.findall(r"[^\W\d_]+(?:['’]?[^\W\d_]+)*|[，。？！、：；,.?!:;]",unicodedata.normalize('NFC',p)):
        P.append(w if re.match(r'[，。？！、：；,.?!:;]',w) else acik(w))
    O=[];wi=0;buf=None;Z=[c for c in z if '\u4e00'<=c<='\u9fff' or c in'，。？！、：；']
    for c in Z:
        if c in'，。？！、：；':
            if wi<len(P) and isinstance(P[wi],str):wi+=1
            O.append(c);buf=None;continue
        while buf is None or not buf:
            if isinstance(P[wi],str):wi+=1;continue
            buf=[x[:] for x in P[wi]];wi+=1;O.append([])
        s=''.join(x[0] for x in buf)
        if c=='儿' and s[0]=='r' and O[-1]:a,b,_=O[-1][-1];O[-1][-1]=(a,b,True);buf=buf[1:];continue
        K=sorted({unicodedata.normalize('NFC',y).replace('ü','v') for y in pinyin(c,style=Style.NORMAL,heteronym=True,v_to_u=False)[0]},key=len,reverse=True)
        if c=='儿':K=['er']
        k=next((k for k in K if s.startswith(k)),None)
        if not k:raise ValueError((c,s,K,z,p))
        t=max(x[1] for x in buf[:len(k)]) or 5;O[-1].append((k,t,False));buf=buf[len(k):]
    return [w for w in O if w]
def degis(W):
    """3성+3성 → 2성+3성 (낱말 안, 한 글자 낱말과 이어질 때)"""
    F=[]
    for i,w in enumerate(W):
        for j,x in enumerate(w):F.append([i,j,len(w),x[1]])
    for a in range(len(F)-1):
        A,B=F[a],F[a+1]
        if A[3]==3 and B[3]==3 and (A[0]==B[0] or A[2]==1 or B[2]==1):W[A[0]][A[1]]=(W[A[0]][A[1]][0],2,W[A[0]][A[1]][2])
    return W
def uret(T,sid,hiz):
    ids=[TOK[t] for t in T];st=VO[sid][min(len(ids),VO.shape[1]-1)].reshape(1,256).astype(np.float32)
    sp=np.array([hiz],np.float32);inp={}
    for x in S.get_inputs():inp[x.name]=np.array([[0,*ids,0]],np.int64) if 'tok' in x.name or 'input' in x.name else st if 'style' in x.name else sp
    a=S.run(None,inp)[0].reshape(-1);k=np.where(abs(a)>.012)[0]
    return a[max(0,k[0]-240):k[-1]+720] if len(k) else a
NOK={'，':',','。':'.','？':'?','！':'!','、':',','：':':','；':';'}
DUR={'，':.34,'、':.2,'：':.42,'；':.45,'。':.62,'？':.62,'！':.62}
def parca(z,p):
    C=[];w=[]
    for x in esle(z,p):
        if isinstance(x,str):
            if w:C.append((w,x));w=[]
            elif C:C[-1]=(C[-1][0],x)
        else:w.append(x)
    if w:C.append((w,'。'))
    return C
def soyle(z,p,sid,hiz=.95,son=False):
    """소리(쉼 포함). 짧은 도막(두 음절 이하)은 조금 천천히"""
    o=[]
    C=parca(z,p)
    for n,(w,e) in enumerate(C):
        w=degis(w);T=[]
        for i,x in enumerate(w):
            if i:T.append('/')
            for s in x:T+=hece(*s)
        T.append(NOK[e]);k=sum(map(len,w));o.append(uret(T,sid,hiz*(.9 if k<=2 else 1)))
        if n<len(C)-1:o.append(np.zeros(int(SR*DUR[e]),np.float32))
    return np.concatenate(o)

# ── 통째로 만들고 문장 부호 자리의 쉼을 늘림 ──
def sessiz(x):
    """조용한 곳: [(시작, 끝)] 표본 번호"""
    f=120;e=np.array([np.sqrt((x[i:i+f]**2).mean()) for i in range(0,len(x)-f,f)]);q=e<max(.004,e.max()*.03);R=[];s=None
    for i,v in enumerate(list(q)+[False]):
        if v and s is None:s=i
        elif not v and s is not None:R.append((s*f,i*f));s=None
    return [r for r in R if r[1]-r[0]>=4*f],e
def dizi(C):
    T=[]
    for w,e in C:
        w=degis(w)
        for i,x in enumerate(w):
            if i:T.append('/')
            for s in x:T+=hece(*s)
        T.append(NOK[e])
    return T
def bol(C,n=42):
    """긴 말은 문장 단위로 나눔. 너무 짧은 문장은 앞뒤와 붙임"""
    G=[];g=[];k=0
    for c in C:
        g.append(c);k+=sum(map(len,c[0]))
        if c[1] in'。？！；' and k>=10:G.append(g);g=[];k=0
    if g:
        if G and k<10:G[-1]+=g
        else:G.append(g)
    return G
def soyle2(z,p,sid,hiz=.95):
    o=[]
    for gi,g in enumerate(bol(parca(z,p))):
        x=uret(dizi(g),sid,hiz);x=x.copy();R,_=sessiz(x);N=[sum(map(len,c[0])) for c in g];top=sum(N)+.9*(len(N)-1);t=0;ek=[];son=0
        for i in range(len(g)-1):
            t+=N[i]+.45;b=t/top*len(x);t+=.45
            Q=[r for r in R if r[0]>son and abs((r[0]+r[1])/2-b)<max(.55*SR,len(x)*.12)]
            if Q:r=min(Q,key=lambda r:abs((r[0]+r[1])/2-b)/SR-.9*(r[1]-r[0])/SR)
            else:
                a,c=int(max(son+1,b-.25*SR)),int(min(len(x)-200,b+.25*SR));m=min(range(a,c,60),key=lambda i:float((x[i:i+240]**2).mean()));r=(m,m+240)
            ek.append((r,DUR[g[i][1]]));son=r[1]
        s=0
        for (a,c),d in ek:
            m=(a+c)//2;o.append(x[s:m]);
            gerek=int(d*SR)-(c-a)
            if gerek>0:o.append(np.zeros(gerek,np.float32))
            s=m
        o.append(x[s:]);o.append(np.zeros(int(SR*DUR['。']),np.float32))
    return np.concatenate(o[:-1])
