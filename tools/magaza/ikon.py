# 덩이 중국어 앱 아이콘과 파비콘
import re,math,io,sys,base64
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
d=open('deo1.txt').read();ic=re.sub(r'^<svg[^>]*>|</svg>$','',d.strip())
YUZ='<g transform="translate(90 148) scale(%s) translate(-90 -148)"><ellipse cx="70" cy="152.500" rx="6.200" ry="3.900" fill="#f28a72" opacity=".85"/><ellipse cx="110" cy="152.500" rx="6.200" ry="3.900" fill="#f28a72" opacity=".85"/>'+''.join(f'<ellipse cx="{x}" cy="144" rx="4.700" ry="5.700" fill="#33222b"/><path d="M{x-3.600} 146.500Q{x} 151 {x+3.600} 146.500Q{x} 148.600 {x-3.600} 146.500Z" fill="#8a5a44"/><circle cx="{x-1.500}" cy="141.600" r="1.900" fill="#fff"/><circle cx="{x+1.800}" cy="146" r=".9" fill="#fff"/>' for x in(79,101))+'<path d="M83.500 152.500Q90 154.600 96.500 152.500Q96 161.500 90 161.500Q84 161.500 83.500 152.500Z" fill="#7a2434" stroke="#33222b" stroke-width="1.300" stroke-linejoin="round"/><path d="M86.400 159.600Q90 156.200 93.600 159.600Q92 161 90 161Q88 161 86.400 159.600Z" fill="#f2848a"/></g>'
_a=ic.index('<g class="yuz"');_b=ic.index('<g class="stache">');IC=lambda k:ic[:_a]+YUZ%k+ic[_b:]
def isin(cx,cy,n,c,o,r=760):return ''.join(f'<path d="M{cx} {cy}L{cx+r*math.cos(a):.1f} {cy+r*math.sin(a):.1f}L{cx+r*math.cos(a+math.pi/n):.1f} {cy+r*math.sin(a+math.pi/n):.1f}Z" fill="{c}" opacity="{o}"/>' for a in [i*2*math.pi/n+.1 for i in range(n)])
def bulut(x,y,s,f=1):return f'<g transform="translate({x} {y}) scale({s*f} {s})"><path d="M-78 26C-104 24 -104 -10 -76 -10C-74 -40 -34 -46 -22 -24C-8 -44 30 -36 30 -10C52 -16 66 2 56 16C70 18 70 30 58 30H-78Z" fill="#fff3d2" stroke="#e2a93c" stroke-width="7" stroke-linejoin="round"/><path d="M-70 10C-60 -8 -40 0 -46 12M-12 -8C4 -20 20 -4 8 8M30 12C40 4 50 10 46 18" fill="none" stroke="#e2a93c" stroke-width="6" stroke-linecap="round"/></g>'
def fener(x,y,s):return f'<g transform="translate({x} {y}) scale({s})"><path d="M0 -150V-46" stroke="#ffd36a" stroke-width="6"/><path d="M0 44V62M-7 62h14l4 44h-22Z" stroke="#e2a93c" stroke-width="4" fill="#ffc94d"/><ellipse rx="52" ry="42" fill="#ff5a3a" stroke="#8c1119" stroke-width="6"/><path d="M-24 -37Q-38 0 -24 37M24 -37Q38 0 24 37M0 -42V42" fill="none" stroke="#ffb04a" stroke-width="5"/><path d="M-22 -48h44v10h-44ZM-22 38h44v10h-44Z" fill="#ffc94d" stroke="#8c1119" stroke-width="4"/></g>'
def zemin(kucuk=0):
    s='<defs><radialGradient id="g" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#ea4a3c"/><stop offset=".55" stop-color="#cc2430"/><stop offset="1" stop-color="#9a1220"/></radialGradient><radialGradient id="m" cx=".42" cy=".34" r=".75"><stop offset="0" stop-color="#fffbe2"/><stop offset=".6" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffc24a"/></radialGradient></defs><rect x="-200" y="-200" width="912" height="912" fill="url(#g)"/>'+isin(256,256,14,'#ffb04a',.2)
    if kucuk:return s+'<circle cx="256" cy="256" r="226" fill="url(#m)"/>'
    return s+'<circle cx="256" cy="248" r="196" fill="#ffd36a" opacity=".28"/><circle cx="256" cy="248" r="178" fill="url(#m)" stroke="#fff3c8" stroke-width="6"/>'+fener(66,132,.62)+fener(446,132,.62)
def on():return '<path d="M-200 446Q256 398 712 446V720H-200Z" fill="#8c1119"/><path d="M-200 446Q256 398 712 446" fill="none" stroke="#ffc94d" stroke-width="8"/>'
def deo(k,cx,cy,y=1.05):return f'<g transform="translate({cx} {cy}) scale({k}) translate(-93 -156)">{IC(y)}</g>'
def tam():return zemin()+on()+'<ellipse cx="256" cy="450" rx="112" ry="15" fill="#4a0810" opacity=".45"/>'+deo(5.050,252,268)+bulut(92,452,.9)+bulut(424,456,.86,-1)
def kck():return zemin(1)+deo(6.500,250,262,1.2)
def svg(x,w,vb='0 0 512 512'):return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{w}" viewBox="{vb}">{x}</svg>'
def kose(a,r=.225):
    w=a.width;m=Image.new('L',(w*4,w*4),0);ImageDraw.Draw(m).rounded_rectangle((0,0,w*4-1,w*4-1),int(w*4*r),fill=255);a=a.convert('RGBA');a.putalpha(m.resize((w,w),Image.LANCZOS));return a
with sync_playwright() as p:
    b=p.chromium.launch()
    def png(x,w,vb='0 0 512 512'):
        g=b.new_page(viewport={'width':w,'height':w});g.set_content('<style>*{margin:0}svg{display:block}</style>'+svg(x,w,vb));r=Image.open(io.BytesIO(g.screenshot())).convert('RGB');g.close();return r
    T=png(tam(),1024);T.save('/tmp/mgc/icon_1024.png',optimize=True);M=png(tam(),512,'-44 -44 600 600');M.save('/tmp/mgc/icon_mask.png',optimize=True);K=png(kck(),512);K.save('/tmp/mgc/fav.png')
    b.close()
o=Image.new('RGB',(1500,560),'#eef0f4');x=20
r=kose(T.resize((420,420),Image.LANCZOS));o.paste(r,(20,20),r)
r=kose(M.resize((300,300),Image.LANCZOS),.5);o.paste(r,(470,20),r);r=kose(K.resize((300,300),Image.LANCZOS));o.paste(r,(800,20),r)
x=470
for w in(96,64,48,32,16):
    for z,q in((T,360),(K,460)):r=kose(z.resize((w,w),Image.LANCZOS));o.paste(r,(x,q),r)
    x+=w+24
r=kose(K.resize((32,32),Image.LANCZOS)).resize((192,192),0);o.paste(r,(1130,20),r);r=kose(K.resize((16,16),Image.LANCZOS)).resize((192,192),0);o.paste(r,(1130,240),r)
o.save('/tmp/ik.jpg',quality=92)
if 'yaz' in sys.argv:
    R='/home/claude/deongi_chinese_ko/';L=Image.LANCZOS;f=lambda i,w,y:i.resize((w,w),L).save(R+y,optimize=True)
    f(T,192,'icons/icon-192.png');f(T,512,'icons/icon-512.png');f(M,512,'icons/icon-maskable-512.png');f(T,180,'icons/apple-touch-icon.png')
    kk=kose(K.resize((256,256),L),.2);kk.resize((48,48),L).save(R+'icons/favicon-48.png',optimize=True);kk.resize((96,96),L).save(R+'icons/favicon-96.png',optimize=True);kk.save(R+'favicon.ico',sizes=[(16,16),(32,32),(48,48)])
    Image.open('/tmp/mgc/og.png').convert('RGB').save(R+'og-image.png',optimize=True)
