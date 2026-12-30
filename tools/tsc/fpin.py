# '나만의 문장' 틀에 병음을 붙임(f의 넷째 칸). yap.py로 data/tsc1.js를 만든 다음 실행: python3 fpin.py [파일]
import re,json,subprocess,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import pin
pin.D.update({'出生的':'chūshēng de','一般':'yìbān','聊天儿':'liáo tiānr','慢慢儿':'mànmānr','玩儿':'wánr','点儿':'diǎnr','有点儿':'yǒudiǎnr'})
try:pin.MX=max(map(len,pin.D))
except Exception:pass
F=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../data/tsc1.js')
V='TSC5' if 'tsc5' in F else 'TSC1'
def fp(z):
    s=pin.py(re.sub(r'\s*＿＿\s*',' ＿ ',z));s=re.sub(r'\s*＿\s*',' ＿＿ ',s);s=re.sub(r'\s+([,.?!:])',r'\1',s).strip()
    s=re.sub(r'(^|[.?!] )(\w)',lambda m:m[1]+m[2].upper(),s);s=re.sub(r'(?<=＿＿ )([^\W\d_])',lambda m:m[1].lower(),s);s=re.sub(' +',' ',s.replace('（',' (').replace('）',') '));return s.strip()
Q=json.loads(subprocess.check_output(['node','-e','global.window={};require(require("path").resolve(process.argv[1]));console.log(JSON.stringify(window.%s.q.map(q=>[q.id,q.f])))'%V,F]))
t=open(F,encoding='utf8').read();n=0
for i,f in Q:
    if len(f)>3:continue
    for q in"'",'"':
        a=q+(q+','+q).join(f[:3])+q
        if a in t:t=t.replace(a,a+','+q+fp(f[0]).replace("'","\\'" if q=="'" else "'")+q);n+=1;break
    else:raise SystemExit(('못 찾음',i,f))
open(F,'w',encoding='utf8').write(t);print(n)
