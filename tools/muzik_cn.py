# 덩이 중국어 배경음악: 옛 가락을 직접 연주하듯 합성(고쟁·대금 같은 피리·얼후), 다른 녹음이나 음원을 쓰지 않음
import numpy as np,soundfile as sf,subprocess,os,sys,re
R=44100;rg=np.random.default_rng(5);O='music/'
def tel(f,d,par=.52,s=.9962):
    f=float(f);p=int(R/f);n=int(d*R);b=rg.uniform(-1,1,p);b=np.convolve(np.r_[b,b,b],np.ones(5)/5,'same')[p:2*p];o=np.zeros(n);k=0;c=b.copy()
    while k<n:
        m=min(p,n-k);o[k:k+m]=c[:m];k+=m;c=(par*c+(1-par)*np.roll(c,1))*s
    x=np.arange(n)*(f*(p+1-par)/R);i=np.minimum(x.astype(int),n-2);o=o[i]*(1-(x-i))+o[i+1]*(x-i);o[x>n-2]=0   # 음높이 바로잡기
    return o*np.minimum(1,np.linspace(6,0,n))*1.1
def dizi(f,d,g0=None):
    n=int(d*R);t=np.arange(n)/R;v=1+.007*np.sin(2*np.pi*5.4*t)*np.clip((t-.18)*4,0,1);q=np.ones(n)
    if g0:q=(g0/f)**np.exp(-t*38)
    p=2*np.pi*np.cumsum(f*v*q)/R;e=np.minimum(1,t*28)*np.minimum(1,np.maximum(0,(d-t)*16));no=rg.normal(0,1,n);no=np.convolve(no,np.ones(6)/6,'same')
    return (np.sin(p)+.34*np.sin(2*p)+.2*np.sin(3*p)+.07*np.sin(4*p)+.06*no)*e*.62
def erhu(f,d,g0=None):
    n=int(d*R);t=np.arange(n)/R;v=1+.009*np.sin(2*np.pi*5.8*t)*np.clip((t-.12)*4,0,1);q=(g0/f)**np.exp(-t*20) if g0 else 1
    p=2*np.pi*np.cumsum(f*v*q)/R;x=sum(np.sin(k*p)*a for k,a in((1,1),(2,.62),(3,.5),(4,.24),(5,.2),(6,.1),(7,.07)))
    return x*np.minimum(1,t*13)*np.minimum(1,np.maximum(0,(d-t)*12))*.34
def ban(f=980):t=np.arange(int(.12*R))/R;return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.4*t))*np.exp(-t*60)
def gu(f=70):t=np.arange(int(.4*R))/R;return np.sin(2*np.pi*(f*t+7*(1-np.exp(-t*28))))*np.exp(-t*10)+.1*rg.normal(0,1,len(t))*np.exp(-t*70)
def luo():t=np.arange(int(1.1*R))/R;return sum(np.sin(2*np.pi*f*t*(1+.012*np.exp(-t*9)))*np.exp(-t*d)*g for f,d,g in((620,4,1),(934,6,.5),(1490,8,.4),(2210,11,.25)))*.5
def ekle(o,x,t,g):
    a=int(t*R);x=x[:max(0,len(o)-a)];o[a:a+len(x)]+=x*g
DO=[0,2,4,5,7,9,11]
def oku(s,kok):  # "3 3_ 5_ 6. 1'- ": 숫자=계이름, ' 높음, , 낮음, _ 반, = 반의반, . 점, - 한 박 더, 0 쉼
    r=[]
    for w in s.split():
        if w=='|':continue
        d=1.;n=int(w[0]);ok=w.count("'")-w.count(',')
        d*=.5**w.count('_')*.25**w.count('=')
        if '.' in w:d*=1.5
        d+=w.count('-');r.append((None if n==0 else kok*2**((DO[n-1]+12*ok)/12),d))
    return r
def yanki(m,d=.23,g=.2):
    o=m.copy()
    for i,(a,b) in enumerate(((d,g),(d*1.9,g*.55),(.041,.16),(.067,.12))):k=int(a*R);o[k:]+=m[:-k]*b
    return o
def yaz(ad,m,db=-18.5,son=True):
    m=yanki(m)
    if son:q=int(2.2*R);m[-q:]*=np.linspace(1,0,q)
    m=m/np.sqrt(np.mean(m**2))*10**(db/20);m=np.tanh(m*1.1)/1.1;m=np.clip(m,-.97,.97);l=m.copy();r=m.copy();k=int(.011*R);r[k:]=.86*m[k:]+.14*m[:-k];sf.write('/tmp/x.wav',np.c_[l,r],R)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/x.wav','-b:a','96k','-metadata','artist=JINDAM LANGUAGE LAB (WONJU)',O+ad+'.mp3']);print(ad,round(len(m)/R,1))
def sarki(ad,ez,kok,tempo,akor,tur=3,vur=4,yum=.5,ritim=1):
    N=oku(ez,kok) if isinstance(ez,str) else ez;v=60/tempo;L=sum(d for _,d in N);ara=vur*2;top=(L+ara)*tur*v+4;m=np.zeros(int(top*R));t=0
    for q in range(tur):
        # 짧은 앞가락: 고쟁이 훑어 내림
        for i in range(ara*2):
            if i<ara*2-2:ekle(m,tel(kok*2**(([12,9,7,4,2,0,4,7,9,12,9,7,4,2,0,0][i%16])/12),1.6),t+i*v/2,.30)
        ekle(m,tel(kok/2,2.4),t,.5);t+=ara*v;t0=t;on=None
        for f,d in N:
            if f:
                D=d*v
                if q%3==0:
                    ekle(m,tel(f,min(3,D+1.1)),t,.62);ekle(m,tel(f*2,min(1.6,D+.5)),t+.012,.13)
                    if d>=1.5:
                        for z in range(int(D/.11)-3):ekle(m,tel(f,.5),t+.36+z*.11,.13)
                elif q%3==1:ekle(m,dizi(f,D*.97,on if on and abs(on-f)>1 and d<1.6 else None),t,.40);ekle(m,tel(f,min(2,D+.5)),t,.24)
                else:ekle(m,erhu(f,D*.98,on),t,.52);ekle(m,tel(f*2,min(1.6,D+.5)),t,.20)
            on=f;t+=d*v
        n=int(round(L))
        for b in range(n):
            a=akor[(b//vur)%len(akor)];K=kok/2*2**(a/12);bb=t0+b*v
            if b%vur==0:ekle(m,tel(K/2 if K>130 else K,2.6,.5),bb,.62)
            for h,s in enumerate(([0,7],[12,7],[16 if a in(0,5,7) else 15,7],[12,7])[b%4]):ekle(m,tel(K*2**(s/12),1.3),bb+h*v/2,.16*yum*2)
            if ritim and q:
                if b%2==0:ekle(m,gu(),bb,.30*ritim)
                else:ekle(m,ban(),bb,.10*ritim)
                if q==2 and b%2:ekle(m,ban(1250),bb+v/2,.06*ritim)
            if ritim and q and b%(vur*4)==0:ekle(m,luo(),bb,.05)
    ekle(m,tel(kok/2,3.5),t,.6);ekle(m,tel(kok,3.5),t+.06,.4);ekle(m,tel(kok*2,3),t+.14,.3);yaz(ad,m)
# 옛 민요 가락(ABC 표기) → (주파수, 박)
def abc(t,L,K,ton=0):
    D={'G':'F','D':'FC','A':'FCG','F':'b','Bb':'be','Eb':'bea','Ab':'bead','C':''}[K];r=[]
    for a,n,o,d in re.findall(r"([_=^]?)([A-Ga-gz])([,']*)(\d*)",t):
        u=(int(d) if d else 1)*L
        if n=='z':r.append((None,u));continue
        p={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[n.upper()]+(12 if n.islower() else 0)+12*o.count("'")-12*o.count(',')
        if a=='^':p+=1
        elif a=='_':p-=1
        elif a!='=':
            if D[:1].isupper() and n.upper() in D:p+=1
            elif D[:1].islower() and n.lower() in D:p-=1
        r.append((261.63*2**((p+ton)/12),u))
    return r
MJ='G2E2G8A4 | B2d2B2A2B8 | d4e2d2B2A2B2G2 | A16 | d4d4B3dB2A2 | G2E2G2A2B6d2 | A2B2A2G2E2D2E2G2 | D16 | E2G2D2E2G8 | A2B2G2A2B8 | d4B2A2G3AB2d2 | A2G2E12 | E2G2A2B2G2A2F2E2 | D2B,2D2E2G6B2 | A2B2A2G2E2D2G2E2 | D16'
EZ={'zizhudiao':("G6A2c4d4|A4G4E8|G4D4E4G4|G4C12|E4G4E4G4|D2E2D2C2C8|C4G,12|d4d2c2A2G2E4|G16|E3GE2G2A2G2A2c2|G16|G6A2c4d4|A4G4G2E2D4|G4D4E4G4|G4C12|C6A,2G4G2E2|D2E2D2C2D8|E4E2G2G4A,4|C6D2B,2A,2G,4|A,16|C6A,2G4G2E2|D2E2D2C2D8|A4c4A2c6|d8c4c2G2|A4d4d2c2A4|G16",1/8,'C',2),
 'fengyang':("B2G2F2G2B8|G2B2c2e2B8|B2B4e2c4B2G2|F2B2G2F2E8|E2E4C2B4B2G2|F2F2F2G2B8|B2B4e2c4B2G2|F2B2G2F2E8|B4BGF2E2F2G2B2|F2E2C2F2E8|B4G2F2E2C2E4|B4G2F2E2C2E4|B4G2z2B4G2z2|B2E2B2E2E2C2E4|E2E2E2C2E8",1/4,'Eb',0),
 'wuxijing':("A2AGA2d2|cdcAG4|A2cccAGA|c8|c2c4d2|e3de3d|c3ed2c2|A3cG4|AcAGE4|c2c4d2|A3cG4|AcAGE4|G2G2A3c|GAGED4|E2GGGAD2|EGEDC4",1/4,'C',4),
 'mengjiangnu':(MJ,1/8,'G',0),
 'xiuhebao':("d2d2=cdeg|d4=c2A2|g2edd2A2|G3FG4|A2d4g2|d4A3G|A2=c2A2GE|D8",1/4,'D',0)}
if len(sys.argv)<2 or 's' in sys.argv[1]:
    P3="3 3_ 5_ 6_ 1'_ 1'_ 6_ | 5 5_ 6_ 5- | "
    sarki('molihua',P3+P3+"5 5 5 3_ 5_ | 6 6 5- | 3 2_ 3_ 5 3_ 2_ | 1 1_ 2_ 1- | 3_ 2_ 1_ 3_ 2. 3_ | 5 6_ 1'_ 5- | 2 3_ 5_ 2_ 3_ 1_ 6,_ | 5,- 6, 1 | 2. 3_ 1_ 2_ 1_ 6,_ | 5,---",311.13,80,[0,7,0,7,0,5,0,0,7,0,7,9,7,7],2,4,.5,.6)
    e=lambda n,k=1:abc(*EZ[n])*k
    sarki('zizhudiao',e('zizhudiao'),293.66,96,[0,0,7,0,0,7,9,7],2,4,.5,.8)
    sarki('fengyang',e('fengyang'),311.13,112,[0,0,5,7,0,7,5,0,7,0,0,0,7,0,0],3,4,.5,1)
    sarki('wuxijing',e('wuxijing',2),329.63,88,[9,7,0,0,0,9,7,7,0,0,7,0,7,7,0,0],2,2,.5,.7)
    sarki('mengjiangnu',e('mengjiangnu',2),392/2*1.0,76,[0,7,0,0],2,4,.5,.4)
    sarki('xiuhebao',e('xiuhebao',2),293.66,72,[0,7,5,0,7,0,7,0],2,4,.5,.4)
PEN=[0,2,4,7,9,12,14,16,19,21,24]
def kosu(ad,kok,tempo,A,B,bolum,akor,db):
    v=60/tempo/2;n=len(bolum)*32;m=np.zeros(int((n*v+1.2)*R));fr=lambda i:kok*2**(PEN[i]/12)
    for s,b in enumerate(bolum):
        ez=A if b.lower()=='a' else B
        for i in range(32):
            t=(s*32+i)*v;e=ez[i%len(ez)]
            if e is not None:
                k=1
                while i+k<32 and ez[(i+k)%len(ez)] is None and k<8:k+=1
                if b.isupper():ekle(m,dizi(fr(e),k*v*.95),t,.34)
                else:ekle(m,tel(fr(e)*2,.5),t,.16)
                ekle(m,tel(fr(e),.9),t,.46)
            K=kok/4*2**(akor[(s*4+i//8)%len(akor)]/12)
            if i%4==0:ekle(m,tel(K*(2 if i%8==4 else 1),.9,.5),t,.6)
            if i%4==2:ekle(m,tel(K*4,.5),t,.16);ekle(m,tel(K*6,.5),t,.13)
            if i%8 in(0,3,6):ekle(m,gu(76),t,.42)
            if i%4==2:ekle(m,ban(),t,.17)
            if i%2:ekle(m,ban(1500),t,.045)
            if i==0 and s%2==0:ekle(m,luo(),t,.09)
    e=int(n*v*R);q=m[e:].copy();m=m[:e];m[:len(q)]+=q[:e];yaz(ad,m,db,False)
_=None
# 게임 음악: 봉양화고와 자죽조를 북·징과 함께 빠르게
def oyun(ad,n,kok,tempo,akor,tur,db):
    N=abc(*EZ[n]);v=60/tempo;L=sum(d for _,d in N);m=np.zeros(int((L*tur*v+3)*R))
    for q in range(tur):
        t=q*L*v
        for f,d in N:
            if f:
                ekle(m,tel(f,min(1.6,d*v+.5)),t,.55);ekle(m,tel(f*2,.5),t,.14)
                if q%3==1:ekle(m,dizi(f,d*v*.95),t,.34)
                if q%3==2:ekle(m,erhu(f,d*v*.95),t,.4)
                if d>=1:ekle(m,tel(f,.6),t+v*.5,.25)
            t+=d*v
        for b in range(int(round(L))):
            K=kok/2*2**(akor[(b//4)%len(akor)]/12);x=(q*L+b)*v;K=K/2 if K>150 else K
            ekle(m,tel(K,1,.5),x,.6);ekle(m,tel(K*2,.7),x+v/2,.24);ekle(m,tel(K*3,.6),x+v/2,.18)
            ekle(m,gu(76 if b%4 else 64),x,.42 if b%2==0 else .2)
            if b%4==3:ekle(m,gu(90),x+v/2,.26)
            ekle(m,ban(),x+v/2,.15);ekle(m,ban(1500),x+v/4,.04);ekle(m,ban(1500),x+v*.75,.04)
            if b%16==0:ekle(m,luo(),x,.09)
    e=int(L*tur*v*R);u=m[e:].copy();m=m[:e];m[:len(u)]+=u[:e];yaz(ad,m,db,False)
if len(sys.argv)<2 or 'k' in sys.argv[1]:
    oyun('catrun','zizhudiao',293.66,138,[0,0,7,0,0,7,9,7],2,-22.5)
    oyun('zipla','fengyang',311.13,152,[0,0,5,7,0,7,5,0,7,0,0,0,7,0,0],3,-18)
