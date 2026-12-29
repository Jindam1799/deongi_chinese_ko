"""b2·b3·b4.txt → data/tsc1.js 의 EK 뒤쪽. @이름|상황|그림  ?질문  -쉬운 답  +한 단계 더  *짝꿍  #틀"""
import re,json,sys
import os;BU=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,BU);import pin
from pin import py,temiz
ON=pin.__dict__
def oku(f,b,ilk):
    Q=[];q=None
    for n,l in enumerate(open(f,encoding='utf8'),1):
        l=l.rstrip('\n')
        if not l:continue
        k,v=l[0],l[1:]
        if k=='@':
            t,*s=v.split('|');q={'id':f'{"abcd"[b-1]}{ilk+len(Q)}','b':b,'t':t}
            if b==3:q['r']=s.pop(0)
            if s:q['sc']='|'.join(s)
            q['a']=[[],[]];q['c']=[];Q.append(q);continue
        p=v.split('=');assert len(p)==(3 if k=='#' else 2),(f,n,l)
        if k=='#':q['f']=p;continue
        x=[temiz(p[0]),py(p[0]),p[1]]
        if k=='?':q['q']=x
        elif k=='-':q['a'][0].append(x)
        elif k=='+':q['a'][1].append(x)
        elif k=='*':q['c'].append(x)
        else:raise SystemExit((f,n,l))
    if b==4:
        for q,l in zip(Q,open(BU+'k4.txt',encoding='utf8')):q['k']=l.strip().split('=')
    for q in Q:assert q.get('q') and q['a'][0] and q['a'][1] and q['c'] and q.get('f'),q
    return Q
def yaz():
    R=BU+'../../data/tsc1.js'
    o=open(R,encoding='utf8').read().split('/*EK*/')[0];
    if '/*EK*/' not in open(R,encoding='utf8').read():
        i=o.rindex(']};');o=o[:i].rstrip()+',\n'
    T=[]
    for f,b,i in(('b2.txt',2,5),('b3.txt',3,6),('b4.txt',4,6)):
        if os.path.exists(BU+f):T+=oku(BU+f,b,i)
    j=lambda q:json.dumps(q,ensure_ascii=False,separators=(',',':'))
    open(R,'w',encoding='utf8').write(o+'/*EK*/\n'+',\n'.join(map(j,T))+'\n]};\n');return T
if __name__=='__main__':
    T=yaz();print(len(T),'새 문제');print('사전에 없는 말:',{w:pin.py(w) for w in pin.BIL})
    lim={2:6,3:15,4:25}
    for q in T:
        for i,a in enumerate(q['a']):
            c=sum(len(re.findall('[\u4e00-\u9fff]',s[0])) for s in a)
            if c/lim[q['b']]>3.5:print('길다',q['id'],i,c)
    if len(sys.argv)>1:
        for q in T:
            if str(q['b'])==sys.argv[1]:
                for x in [q['q']]+q['a'][0]+q['a'][1]+q['c']:print(q['id'],x[0],'|',x[1])
