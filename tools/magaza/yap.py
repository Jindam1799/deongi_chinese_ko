# 덩이 중국어 스토어 사진 8장(1080x1920), 태블릿 4장(1600x2560 → 비율만), 대표 그림(1024x500), 공유 그림(1200x630). 먼저 arka.py, ikon.py, cek.py
import http.server,threading,os
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));O='/home/claude/t/magaza_cn';os.makedirs(O,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def translate_path(s,p):
        p=p.split('?')[0];return '/tmp/mgc/'+p[4:] if p.startswith('/mg/') else D+p
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=S.serve_forever,daemon=True).start()
# 이름, 배경, 화면들, 앞에 서는 것 [그림, 왼쪽, 높이, 아래], 문구
K=[('1_홈','gg-day',['ev'],[('gelin',14,430,26),('ogr2',872,410,26)],'북경에서 배우는\nHSK 중국어'),
('2_병음과성조','ht-sunset',['kurs1','kurs2'],[('ogr1',60,330,26),('panda',430,250,30),('bey',850,340,26)],'병음과 성조를\n움직이는 그림으로'),
('3_입속지도','qm-day',['kurs4','kurs3'],[('garson2',70,335,26),('deo',450,240,34),('ogr2',850,320,26)],'혀 위치도, 성조 높이도\n눈으로 보여요'),
('4_단어','cc-day',['test'],[('pek',20,240,30),('ogr1',884,400,26)],'뜻을 맞히며\n단어 외우기'),
('5_짝꿍어휘','yh-day',['kart'],[('bey',18,420,26),('panda2',830,260,30)],'짝꿍어휘로\n덩어리째 익히기'),
('6_게임','jl-sunset',['zipla','balon'],[('gezgin3',50,330,26),('deo',450,240,34),('gezgin1',850,335,26)],'게임으로 배워요:\n점프하고 구하고!'),
('7_지붕사자','tt-dusk',['kedi1','kedi2'],[('pek2',110,300,34),('deo',440,250,34),('panda',720,310,34)],'지붕 사자:\n달리며 뜻 고르기'),
('8_북경여행','qm-dusk',['manzara2','manzara4'],[('gelin',60,345,26),('pek',420,220,34),('wang',870,335,26)],'해, 눈, 불꽃놀이까지\n북경 여행')]
F="@font-face{font-family:J;src:url(/jua.woff2)}*{box-sizing:border-box;margin:0}"
def sayfa(i):
    n,bg,ic_,on,t=K[i];t=t.replace('\n','<br>');w=690
    if n[0]=='7':ic=''.join(f'<div class="ph y" style="top:{y}px"><img src="/mg/ko-{k}.png"></div>' for k,y in zip(ic_,(470,1010)))
    elif len(ic_)==2:ic=''.join(f'<div class="ph e" style="left:{x}px;top:{y}px;transform:rotate({r}deg)"><img src="/mg/ko-{k}.png"></div>' for k,x,y,r in zip(ic_,(40,530),(480,430),(-4,4)))
    else:ic=f'<div class="ph" style="left:{540-w//2-20}px;width:{w+40}px"><img style="width:{w}px" src="/mg/ko-{ic_[0]}.png"></div>'
    return f'''<meta charset=utf-8><style>{F}body{{width:1080px;height:1920px;overflow:hidden;position:relative}}.bg{{position:absolute;left:0;top:0;width:1080px;height:1920px}}
h1{{position:absolute;left:20px;right:20px;top:0;height:372px;display:flex;align-items:center;justify-content:center;text-align:center;font:400 {104 if max(map(len,K[i][4].split(chr(10))))>10 else 118}px/1.14 J;color:#fff;-webkit-text-stroke:24px #8c1119;paint-order:stroke fill;stroke-linejoin:round;text-shadow:0 10px 0 #5a0810}}
.zm{{position:absolute;left:0;right:0;bottom:0;height:250px;background:repeating-linear-gradient(0deg,#0000 0 60px,#8a4a2c55 60px 63px),linear-gradient(#e6b985,#d29a63);border-top:8px solid #a0302f;box-shadow:inset 0 9px 0 #f6dcb4}}.gc .zm{{background:repeating-linear-gradient(0deg,#0000 0 60px,#3a1a3a55 60px 63px),linear-gradient(#8a5a72,#6e4460);border-top-color:#5e1c34;box-shadow:inset 0 9px 0 #a87a8a}}
.ph{{position:absolute;top:392px;border-radius:84px;background:#2a1216;padding:20px;box-shadow:0 40px 80px -24px #000b,0 0 0 5px #f2c14a}}.ph img{{display:block;border-radius:66px}}.y,.e{{background:#fff6e2!important;box-shadow:0 34px 60px -20px #000a,0 0 0 6px #8c1119}}.y{{left:30px;width:1020px;border-radius:56px;padding:18px}}.y img{{width:984px;border-radius:40px}}.e{{width:510px;border-radius:64px;padding:15px}}.e img{{width:480px;border-radius:50px}}.o{{position:absolute;filter:drop-shadow(0 6px 5px #1b173655)}}</style><body class="{'gc' if 'dusk' in bg else ''}"><img class=bg src="/arka/{bg}.jpg"><div class=zm></div><h1><span>{t}</span></h1>{ic}'''+''.join(f'<img class=o src="/arka/{a}.png" style="left:{x}px;height:{h}px;bottom:{y}px">' for a,x,h,y in on)
def kapak(w,h,bg,L):
    k=w/1024
    return f'''<meta charset=utf-8><style>{F}body{{width:{w}px;height:{h}px;overflow:hidden;position:relative;font-family:J;text-align:center;color:#a8242a}}.bg{{position:absolute;inset:0;width:{w}px;height:{h}px;object-fit:cover;object-position:50% 100%}}.c{{position:absolute;left:{w/2-232*k}px;top:{22*k}px;width:{464*k}px;height:{222*k}px;background:#fffdf7;border:{4*k}px solid #8c1119;outline:{3*k}px solid #f2c14a;outline-offset:{-11*k}px;border-radius:{34*k}px;box-shadow:0 {8*k}px 0 #5a081055;padding:{18*k}px {20*k}px 0}}.l{{height:{88*k}px;display:block;margin:0 auto}}h1{{white-space:nowrap;font:400 {33*k}px/1.1 J;margin-top:{10*k}px}}p{{font:400 {21*k}px/1.2 J;color:#7a4a3a;margin-top:{6*k}px}}.o{{position:absolute;filter:drop-shadow(0 5px 4px #1b173655)}}</style><img class=bg src="/arka/{bg}.jpg"><div class=c><img class=l src="/logo-ko.svg"><h1>북경에서 배우는 HSK 중국어</h1><p>병음 · 단어 · 짝꿍어휘 · 게임</p></div>'''+''.join(f'<img class=o src="/arka/{a}.png" style="left:{x*k}px;height:{q*k}px;bottom:{y*k}px">' for a,x,q,y in L)
KL=[('ogr1',40,222,14),('gelin',150,236,10),('panda',262,150,12),('deo',428,214,12),('pek',620,140,12),('bey',766,226,10),('ogr2',882,214,14)]
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,w,h,ht in [(K[i][0],1080,1920,sayfa(i)) for i in range(8)]+[('0_대표그림_1024x500',1024,500,kapak(1024,500,'kapak',KL)),('og',1200,630,kapak(1200,630,'og',KL))]:
        g=b.new_page(viewport={'width':w,'height':h});g.goto(f'http://127.0.0.1:{S.server_port}/yap.py');g.set_content(ht);g.wait_for_load_state('networkidle');g.evaluate("document.fonts.ready");g.wait_for_timeout(250)
        q=g.evaluate("(()=>{const s=document.querySelector('h1 span,h1'),r=document.createRange();r.selectNodeContents(s);return [Math.round(r.getBoundingClientRect().width),[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)]})()")
        if w==1080 and q[0]>1030 or q[1]:print('bak',n,q)
        g.screenshot(path=f'{O}/{n}.png' if n!='og' else '/tmp/mgc/og.png');g.close()
