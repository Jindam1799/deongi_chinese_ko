# HSK 4급 모의시험 원고(s1.txt, s2.txt) → hsk4x.js (data/ 에 넣기). 먼저 soz.py 로 sozluk.json(병음 사전)을 만듦
# 표시: 남녀/- 들려줄 말, ? 질문, o 보기(맨 앞이 정답, 자리는 저절로 섞임), ! 풀이, b 낱말, s 빈칸 문장, w 쓰기, * 모범 답안, ~ 그림이나 도움말
# 소리: ses_hepsi.py (ses_ok.py: 병음대로 읽는 Kokoro, 여 3번·남 82번) → audio/h4, audio/x3
import sys,json,re,random,hashlib
sys.path.insert(0,'/home/claude/deongi_chinese_ko/tools/tsc')
import pin
pin.D.update(json.load(open('sozluk.json')))
pin.MX=max(map(len,pin.D)) if hasattr(pin,'MX') else 0
def py(z):
    s=pin.py(z.replace('（　）',' ＿ ').replace('　',' '))
    s=re.sub(r'(?<=[^\W\d_])(\d+)',r' \1',s);s=re.sub(r'(\d+)(?=[^\W\d_])',r'\1 ',s)
    s=re.sub(r'\s*“\s*(\w)',lambda m:' “'+m[1].upper(),s);s=re.sub(r'”(?=\w)','” ',s)
    s=re.sub(r'\s*＿\s*',' ＿ ',s);s=re.sub(r'([?!.])B:',r'\1 B:',s);s=re.sub(r',(?=[（＿])',', ',s);s=re.sub(r'(?<=\w)（(\d)）',r' （\1）',s)
    s=re.sub(r'＿ Y','＿ y',s);s=s.strip();s=re.sub(r'([,.])\s*(（\d）)\s*',r'\1 \2',s)
    return s[:1].upper()+s[1:] if z[-1] in '？。！：' else s
def P(t):
    z,k=t.split('=');return [z,py(z),k]
SAY=dict(L1=14,L2=18,R1=10,R2=15,R3=7,W1=5,W2=1,S1=2,S2=1,S3=2)
def oku(n):
    G=[];sec=None;g=None
    def yeni():
        nonlocal g
        g={'p':sec,'t':[],'q':[]};G.append(g)
    son=None
    for ln,l in enumerate(open(f's{n}.txt',encoding='utf8'),1):
        l=l.rstrip('\n')
        if not l:continue
        try:
            if l[:3]=='== ':sec=l[3:];g=None;son=None;continue
            k,v=l[0],l[1:].strip()
            if sec in('L1','L2','R2'):
                if k in'男女-':
                    if son not in('男','女') and not(son=='-' and k=='-') or son in('!',None):
                        if son in('!',None):yeni()
                    g['t'].append([k if k!='-' else '',*P(l[2:])])
                elif k=='?':g['q'].append({'q':P(v)})
                elif k=='o':g['q'][-1]['o']=[x.split('=') for x in v.split('|')]
                elif k=='!':g['q'][-1]['w']=v
                else:raise ValueError
            elif sec=='R1':
                if k=='b':yeni();g['b']=[x.split('=') for x in v.split('|')]
                elif k=='s':g['q'].append({'q':P(v)})
                elif k=='!':g['q'][-1]['w']=v
                else:raise ValueError
            elif sec=='R3':
                if k=='-':yeni();g['t']=[['',*P(l[2:])]]
                elif k=='o':g['b']=[x.split('=') for x in v.split('|')]
                elif k=='!':g['w']=v
                else:raise ValueError
            elif sec=='W1':
                if k=='w':
                    yeni();a=v.split('|',1);g['w'],g['sc']=a[0].split('='),a[1];g['a']=[]
                elif k=='*':g['a'].append(P(v))
            else:
                if k=='~' and sec=='S2':
                    if g is None:yeni();g['s3']=[];g['a']=[]
                    g['s3'].append(v)
                elif k=='~':g['h']=v.split('|')
                elif k=='-':yeni();g['a']=[];g['t']=[['',*P(l[2:])]]
                elif k=='?':
                    if sec!='S2':yeni();g['a']=[]
                    g['q']=[{'q':P(v)}]
                elif k=='*':g['a'].append(P(v))
                else:raise ValueError
            son=k
        except Exception as e:raise SystemExit(f's{n}:{ln} {l[:60]} {e!r}')
    # 번호, 보기 섞기 (정답 자리를 고르게)
    YER=[0,1,2,3]*16;random.Random(f'yer{n}').shuffle(YER)
    no=0;cnt={}
    for g in G:
        r=random.Random(f'{n}{no}');s=g['p'];m=no+1
        if s in('L1','L2','R2'):
            for q in g['q']:
                no+=1;q['n']=no;assert len(q['o'])==4 and q.get('w'),(n,no);d=q['o'][0];o=q['o'][:]
                assert len({x[0] for x in o})==4
                r=random.Random(f'h{n}-{no}');r.shuffle(o);o.remove(d);o.insert(YER[no%len(YER)],d);q['o']=[[x[0],py(x[0]),x[1]] for x in o];q['a']=[x[0] for x in o].index(d[0]);cnt[q['a']]=cnt.get(q['a'],0)+1
        elif s=='R1':
            B=[x[0] for x in g['b']];assert len(B)==5==len(g['q'])
            g['b']=[[x[0],py(x[0]),x[1]] for x in g['b']]
            for q in g['q']:no+=1;q['n']=no
        elif s=='R3':
            K=len(g['b']);d=g['b'][:];o=d[:]
            while o==d:r.shuffle(o)
            g['b']=[[x[0],py(x[0]),x[1]] for x in o];g['q']=[]
            for x in d:no+=1;g['q'].append({'n':no,'a':o.index(x)})
            assert all(f'（{i+1}）' in g['t'][0][1] for i in range(K))
        else:no+=1;g['n']=no
        if g['q'] and 'n' not in g:g['n']=g['q'][0]['n']
        g['id']=f'{n}-{g["n"]}'
    S={}
    for g in G:S[g['p']]=S.get(g['p'],0)+(len(g['q']) if g['p'][0] in'LR' else 1)
    assert S==SAY,(n,S);print(n,no,'정답 자리',sorted(cnt.items()))
    return G
# 빈칸(R1) 정답
CV={1:['熟悉','严格','顺便','经验','倍','份','凉快','商量','竟然','复印'],2:['值得','流利','重新','随便','积累','座位','打扰','至少','详细','尽管']}
H=[]
for n in(1,2):
    G=oku(n);i=0
    for g in G:
        if g['p']=='R1':
            for q in g['q']:q['a']=[x[0] for x in g['b']].index(CV[n][i]);i+=1
            assert sorted(q['a'] for q in g['q'])==[0,1,2,3,4],[ (q['q'][0],q['a']) for q in g['q']]
    H.append(G)
json.dump(H,open('h4.json','w'),ensure_ascii=False)
open('hsk4x.js','w').write('/* HSK 3.0 4급 모의시험 두 회 — 문제, 그림, 풀이 모두 새로 만든 것. tools/hsk4/s1.txt, s2.txt → yap.py 가 만듦 */\nwindow.HSKX=window.HSKX||{};window.HSKX[4]='+json.dumps(H,ensure_ascii=False,separators=(',',':'))+';\n')
print({w:pin.py(w) for w in pin.BIL})
