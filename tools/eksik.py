# 녹음이 없는 소리 목록 → tools/ses_ek.json : [글, SSML 조각]
import json,re,sys;sys.argv=['x'];exec(open('sesyap.py').read().split("if __name__")[0])
PH={'着！':"<phoneme alphabet='sapi' ph='zhao 2'>着</phoneme>",'得！':"<phoneme alphabet='sapi' ph='dei 3'>得</phoneme>"}
V1=set()
for b in range(256):V1|=set(json.load(open(R+'audio/v1/xiaoxiao/%02x.json'%b)))
E=[t for t in T if t not in V1 and (t in PH or m.hash_(m.norm(t)) not in IX['xiaoxiao'])]
for v in IX: print(v,sum(1 for t in T if t not in V1 and m.hash_(m.norm(t)) in IX[v]))
json.dump([[t,PH.get(t,t)] for t in E],open(R+'tools/ses_ek.json','w'),ensure_ascii=False,indent=0);print(len(E),E[-25:])
