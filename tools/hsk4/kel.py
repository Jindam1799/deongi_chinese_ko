# 묶음마다 단어 정리: HSK 1~5급 자료에서 뽑음 (1급은 빼고, 2~5급과 EK)
import json,re,jieba
R='/home/claude/deongi_chinese_ko/data/'
W={}
for n in(5,4,3,2,1):
    t=open(f'{R}hsk{n}.js',encoding='utf8').read()
    for l in re.split(r'\\n|\n|`',t):
        p=l.split('|')
        if len(p)>=3 and re.fullmatch('[\u4e00-\u9fff（）()…]+',p[0]):W[p[0]]=(n,p[1],p[2])
for w in W:jieba.add_word(w,10**6 if len(w)>1 else None)
H=json.load(open('/home/claude/h4/h4.json'))
if __name__=='__main__':
    print(len(W));S={};X={}
    for G in H:
        for g in G:
            if g['p'] not in('L1','L2','R1','R2','R3'):continue
            z=' '.join([x[1] for x in g['t']]+[q['q'][0] for q in g['q'] if 'q' in q]+[o[0] for q in g['q'] for o in q.get('o',[])]+[b[0] for b in g.get('b',[])])
            for w in jieba.cut(z):
                if not re.match('[\u4e00-\u9fff]',w):continue
                if w in W:
                    if W[w][0]>=2:S.setdefault(w,[]).append(g['id'])
                else:X.setdefault(w,[]).append(g['id'])
    print(len(S));print(' '.join(f'{w}{W[w][0]}={W[w][2]}' for w in S));print('\n없음',len(X),' '.join(X))
