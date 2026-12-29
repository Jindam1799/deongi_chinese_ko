# 이미 만들어 둔 다섯 목소리(JINDAM_CHINESE_JINAH/voice/v2)에서 덩이 중국어에 쓰는 소리만 골라 audio/v1 로
import json,re,sys,os,collections;sys.path.insert(0,'/home/claude/jindam1799/JINDAM_CHINESE_JINAH/voice/tools')
import make_voice as m
V='/home/claude/jindam1799/JINDAM_CHINESE_JINAH/voice/v2/';R='/home/claude/deongi_chinese_ko/'
KAY={'支':'支','得':'得','岔':'差','知':'支','德':'得'}
T=collections.OrderedDict()
for w in json.load(open('/tmp/W.json')):T[w[0]]=KAY.get(w[0],w[0]);T[w[1]]=w[1]
for n in(1,2,3,4,5):
    for l in open(R+f'data/hsk{n}.js'):
        p=l.strip().split('|')
        if len(p)>=4:
            for x in p[3].split(';'):
                if x:T[x.split('=')[0]]=x.split('=')[0]
o=open('/home/claude/cn/onb.js').read()
for x in re.findall(r'[一-龥][一-龥！？，。、]*',o):T[x]=x
a=open(R+'app.js').read();i=a.index('const PRAISE')
for x in list(re.findall(r"\['([一-龥！？，]+)'",a[i:a.index('let praiseLast')]))+['认识你很高兴','你好','谢谢','学汉语']:T[x]=x
T.pop('一不',None)
def bucket(t):
    x=2166136261
    for c in t:x=((x^ord(c))*16777619)&0xFFFFFFFF
    return '%02x'%((x^(x>>8)^(x>>16)^(x>>24))&255)
IX={}
for v in('xiaoxiao','yunxi','xiaoyi','xiaoshuang','yunjian'):
    j=m.read_index(v);ids=j['ids'];ln=j['lens'];k=0;M={}
    for no,c in enumerate(j['packs']):
        o=0
        for q in range(c):
            n=int(ln[k*4:k*4+4],36);M[ids[k*10:k*10+10]]=(no,o,n);o+=n;k+=1
    IX[v]=M
E1=[t for t,s in T.items() if m.hash_(m.norm(s)) not in IX['xiaoxiao']]
print('toplam',len(T),'eksik',len(E1),'harf',sum(map(len,E1)))
if __name__=='__main__' and 'yaz' in sys.argv:
    for v,M in IX.items():
        B=collections.defaultdict(list)
        for t,s in T.items():
            h=m.hash_(m.norm(s))
            if h in M:B[bucket(t)].append((t,M[h]))
        d=R+'audio/v1/'+v;os.makedirs(d,exist_ok=True);cache={}
        for b in range(256):
            b='%02x'%b;ix={};buf=b''
            for t,(no,o,n) in B[b]:
                with open(V+v+f'/{no}.bin','rb') as f:f.seek(o);x=f.read(n)
                assert len(x)==n and x[0]==0xFF;ix[t]=[len(buf),n];buf+=x
            open(f'{d}/{b}.bin','wb').write(buf);json.dump(ix,open(f'{d}/{b}.json','w'),ensure_ascii=False,separators=(',',':'))
        print(v,sum(map(len,B.values())))
    json.dump(E1,open(R+'tools/ses_ek.json','w'),ensure_ascii=False,indent=0)
