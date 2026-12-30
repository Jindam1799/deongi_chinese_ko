# 아직 소리가 없는 TSC 문장을 병음대로 만듦: python3 ek.py ogr | all
src=open('/home/claude/tts/hepsi.py').read();exec(src[:src.index("ARA=")])
import glob
Q=json.loads(subprocess.check_output(['node','-e',f'global.window={{}};require("{A}data/tsc1.js");require("{A}data/tsc4o.js");console.log(JSON.stringify([window.TSC1.q.flatMap(q=>[q.q,...q.a[0],...q.a[1],...q.c]),Object.values(window.TSC4O).flatMap(q=>[...q.a[0],...q.a[1],...q.c])]))']))
L=Q[1] if sys.argv[1]=='ogr' else Q[0]
V=set()
for f in glob.glob(A+'audio/x1/xiaoxiao/*.json')+glob.glob(A+'audio/v1/xiaoxiao/*.json')+glob.glob(A+'audio/x3/hep/*.json'):V|=set(json.load(open(f)))
YEN={'你周末一般怎么过？','你去年的生日是怎么过的？'}
P={};[P.setdefault(z,y) for z,y,_ in L if z not in V or z in YEN]
json.dump(list(P),open(f'ek_{sys.argv[1]}.json','w'),ensure_ascii=False);print('만들 것',len(P),flush=True)
for z,y in P.items():
    p=O+'/hep/'+hashlib.md5(z.encode()).hexdigest()+'.mp3'
    if os.path.exists(p) and z not in YEN:continue
    t=re.sub(r'\d+',lambda m:str(m[0]),z);yaz(p,[oku(t if t[-1] in'。？！' else t+'。',y,F)])
print('끝',len(P),len(K),flush=True)
