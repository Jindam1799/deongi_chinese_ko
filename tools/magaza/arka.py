# 덩이 중국어 아이콘·배경·등장인물. 앱의 그림을 그대로 씀
import sys,io,json;sys.path.insert(0,'/home/claude/cn')
from bak import *
A='/home/claude/deongi_chinese_ko'
p,g=ac(A,key='deongiCN1',seed="{lang:'ko',xp:900,level:6,pet:'tree',named:true,storySeen:1,guideSeen:1,stache:1,pathAsked:1,lv:'HSK1'}",vp=(1200,1000));g.wait_for_timeout(5000)
g.evaluate("()=>{document.getElementById('intro')?.remove();document.body.innerHTML='<div id=zz style=\"position:fixed;inset:0\"></div>';document.documentElement.style.background=document.body.style.background='transparent';const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}#zz svg{display:block}body:before,body:after{display:none!important}';document.head.append(s)}")
def cek(w,h,vb,js,yol,al=True):
    g.set_viewport_size({'width':w,'height':h});g.evaluate("([w,h,vb,js])=>{document.getElementById('zz').innerHTML=`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='${vb}' preserveAspectRatio='xMidYMid slice'>${__e(js)}</svg>`}",[w,h,vb,js]);g.wait_for_timeout(500)
    i=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA')
    if yol:
        if al:i=i.crop(i.getbbox())
        i.save(yol) if al else i.convert('RGB').save(yol,quality=92)
    return i
open('deo1.txt','w').write(g.evaluate("()=>__e('art(1)')"))
if __name__=='__main__':
    for k,m in(('qm','day'),('gg','day'),('cc','day'),('yh','day'),('ht','sunset'),('tt','dusk'),('jl','sunset'),('qm','dusk')):
        cek(1080,1920,'247 -201 506 900',f"MANZARA.ciz('{k}','{m}').replace(/^<svg[^>]*>|<\\/svg>$/g,'')",f'arka/{k}-{m}.jpg',False)
    for n,js in{'ogr1':"SORIK.kisi('ogr1',0,0,3,[-17,-38],[26,-92])",'ogr2':"SORIK.kisi('ogr2',0,0,3,[-26,-92],[17,-38])",'gelin':"SORIK.kisi('gelin',0,0,3,[-17,-38],[26,-92])",'bey':"SORIK.kisi('bey',0,0,3,[-26,-92],[17,-38])",'gezgin1':"SORIK.kisi('gezgin1',0,0,3,[-17,-38],[26,-92])",'gezgin3':"SORIK.kisi('gezgin3',0,0,3,[-26,-92],[26,-92])",'garson2':"SORIK.kisi('garson2',0,0,3,[-17,-38],[26,-92])",'wang':"SORIK.kisi('wang',0,0,3,[-17,-38],[17,-38])",'panda':"'<g transform=\"scale(3)\">'+KEDI.ciz(1,'otur')+'</g>'",'panda2':"'<g transform=\"scale(3)\">'+KEDI.ciz(4,'otur')+'</g>'",'pek':"'<g transform=\"scale(3)\">'+KEDI.ciz(0,'otur')+'</g>'",'pek2':"'<g transform=\"scale(3)\">'+KEDI.ciz(2,'otur')+'</g>'",'deo':"art(1).replace(/#aac875/g,'#f0907a').replace(/<svg[^>]*>/,'<g transform=\"translate(-560 -1000) scale(6)\">').replace(/<\\/svg>$/,'</g>')"}.items():
        i=cek(1000,1000,'-500 -800 1000 1000',js,f'arka/{n}.png');print(n,i.size)
    cek(2048,1000,'0 200 1000 500',"MANZARA.ciz('gg','day').replace(/^<svg[^>]*>|<\\/svg>$/g,'')",'arka/kapak.jpg',False)
    cek(2400,1260,'0 180 1000 525',"MANZARA.ciz('qm','day').replace(/^<svg[^>]*>|<\\/svg>$/g,'')",'arka/og.jpg',False)
    p.stop();import glob
    tahta(sorted(glob.glob('arka/*.jpg')),'/tmp/a1.jpg',8,200)
    o=Image.new('RGB',(1900,340),'#6aa7d8');x=0
    for f in sorted(glob.glob('arka/*.png')):
        i=Image.open(f);i.thumbnail((180,320));o.paste(i,(x,10),i);x+=i.width+10
    o.save('/tmp/a2.jpg')
