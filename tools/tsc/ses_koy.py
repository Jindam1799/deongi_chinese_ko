# ek_*.json 의 소리를 audio/x3/hep 묶음에 넣음 (있던 글은 바꿔 넣음)
import json,hashlib,os,sys,collections
P='/home/claude/deongi_chinese_ko/audio/x3/hep/';Y='/home/claude/tts/yeni/hep/'
def bk(t):
    x=2166136261
    for c in t:x=((x^ord(c))*16777619)&0xFFFFFFFF
    return '%02x'%((x^(x>>8)^(x>>16)^(x>>24))&255)
G=collections.defaultdict(dict);n=0
for a in sys.argv[1:]:
    for z in json.load(open(f'/home/claude/tts/ek_{a}.json')):
        f=Y+hashlib.md5(z.encode()).hexdigest()+'.mp3'
        if os.path.exists(f):G[bk(z)][z]=open(f,'rb').read();n+=1
        else:print('없음',z)
for b,N in G.items():
    I={};B=b''
    if os.path.exists(P+b+'.json'):I=json.load(open(P+b+'.json'));B=open(P+b+'.bin','rb').read()
    for t,m in N.items():
        if t in I:continue
        I[t]=[len(B),len(m)];B+=m
    open(P+b+'.bin','wb').write(B);json.dump(I,open(P+b+'.json','w'),ensure_ascii=False,separators=(',',':'))
print('넣음',n)
