"""병음 검사: pypinyin 과 다른 곳을 보여 줌"""
import os;KOK=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/'
import json,subprocess,re,unicodedata
from pypinyin import pinyin,Style
Q=json.loads(subprocess.check_output(['node','-e',"global.window={};require('%sdata/tsc1.js');console.log(JSON.stringify(window.TSC1.q))"%KOK]))
nt=lambda s:re.sub('[\u0300\u0301\u0304\u030c]','',unicodedata.normalize('NFD',s))
def sil(p):# 병음을 글자 수만큼 앞에서부터 맞춰 자르기
    return re.sub(r"[^a-zü\u0300-\u036f]","",unicodedata.normalize('NFD',p.lower()))
ids=[q['id'] for q in Q];assert len(ids)==len(set(ids));seen={}
for q in Q:
    for z,p,k in [q['q']]+[s for a in q['a'] for s in a]+q['c']:
        if z in seen:continue
        seen[z]=1
        h=re.sub('[^\u4e00-\u9fff]','',z);A=[x[0] for x in pinyin(h,style=Style.TONE)];m=sil(p);i=0;bad=[]
        for c,a in zip(h,A):
            d=unicodedata.normalize('NFD',a);b=nt(d)
            if c=='儿' and i>0 and m[i:i+1]=='r' :i+=1;continue
            j=i;t='';o=''
            while j<len(m) and len(o)<len(b):
                if m[j] in '\u0300\u0301\u0304\u030c':t=m[j]
                else:o+=m[j]
                j+=1
            while j<len(m) and m[j] in '\u0300\u0301\u0304\u030c':t=m[j];j+=1
            at=next((x for x in d if x in '\u0300\u0301\u0304\u030c'),'')
            if o!=b:bad.append((c,b,o));break
            if t and at and t!=at and c not in '一不':bad.append((c,a,'성조'))
            i=j
        if bad:print(q['id'],z,'|',p,bad)
print(len(Q),{b:sum(q['b']==b for q in Q) for b in(1,2,3,4)},'다른 문장',len(seen))
