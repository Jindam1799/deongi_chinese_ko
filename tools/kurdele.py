# 모습마다 머리 윗선을 재서 판다 귀 자리를 정함 → kulak.json {열쇠:[x1,y1,x2,y2,r]}
import json,numpy as np,io
from bak import *
from scipy import ndimage as nd
p,g=ac('/home/claude/deongi_chinese_ko',key='deongiCN1',seed="{lang:'ko',xp:900,level:6,pet:'tree',named:true,storySeen:1,guideSeen:1,stache:1}");g.wait_for_timeout(2500)
F=json.loads(g.evaluate("s=>__e(s)","""(()=>{S.stache=true;const R=CH.GROWTH,L=[];const add=(k,l,p,r,b)=>{const G=CH.plantGeometry(p||'tree',l>=10?r:null,l,l>=15?b:null);L.push([k,art(l,p,r,b),G.face])};add('seed',1,null);add('sprout',2,null);
for(const p in R){add(p,6,p);R[p].routes.forEach(r=>{add(p+'/'+r.id,12,p,r.id);r.branches.forEach(b=>{add(b.id+'15',17,p,r.id,b.id);add(b.id+'20',20,p,r.id,b.id)})})}return JSON.stringify(L)})()"""))
g.set_viewport_size({'width':720,'height':840});O={}
# 손으로 고친 값: 열쇠:{y0:이 줄 아래에서만 머리를 찾음, w:비율, r:크기}
E=json.load(open('kulak_el.json'))
for k,s,fc in F:
    m=g.evaluate("""h=>{document.documentElement.style.background='transparent';document.body.style.cssText='background:transparent!important;margin:0';document.body.innerHTML='<div style="position:absolute;left:0;top:0">'+h+'</div><style>*,*:before,*:after{animation:none!important;transition:none!important}body:before,body:after,html:before{display:none!important}svg{width:720px;height:840px;overflow:hidden}.stache *{visibility:hidden}</style>';const e=document.querySelector('.stache').parentNode,c=e.getScreenCTM();return [c.a,c.d,c.e,c.f]}""",s)+fc
    a=np.array(Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA'))[:,:,3]>245
    X=lambda x:(x*m[0]+m[2]);Y=lambda y:(y*m[1]+m[3]);e=E.get(k,{})
    lab,n=nd.label(nd.binary_closing(a,iterations=4));fy,fx=int(Y(m[5])),int(X(m[4]));q=lab[max(0,fy-8):fy+8,max(0,fx-8):fx+8];q=q[q>0]
    if 'xy' in e:O[k]=e['xy'];continue
    c=lab==np.bincount(q).argmax() if len(q) else lab>0
    if 'f' in e:c=c.copy();c[:int(Y(m[5]-e['f']))]=0
    if 'x' in e:c=c.copy();c[:,:int(X(e['x'][0]))]=0;c[:,int(X(e['x'][1])):]=0
    top=np.where(c.any(1))[0][0];un=m[0];dep=int(e.get('d',26)*un);row=c[top:top+dep].any(0);xs=np.where(row)[0];x0,x1=xs[0],xs[-1];w=(x1-x0)/un;cx=(x0+x1)/2
    r=e.get('r',max(8.5,min(15,w*.17+3)));d=max(r*.95,min(w*.5-1,w*e.get('w',.33)));P=[]
    for sg in(-1,1):
        xx=int(round(cx+sg*d*un));xx=min(max(xx,x0),x1);col=np.where(c[:,xx])[0];y=col[0] if len(col) else top+dep
        P+=[round((xx-m[2])/un,1),round((y-m[3])/un-r*.42,1)]
    if abs(P[1]-P[3])<14 or e.get('es'):P[1]=P[3]=round((P[1]+P[3])/2,1)
    O[k]=P+[round(r,1)]
json.dump(O,open('kulak.json','w'));p.stop();print(len(O),O['seed'],O['sprout'],O['tree'])
