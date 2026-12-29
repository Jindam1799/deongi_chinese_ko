# 스토어 사진용 앱 화면 찍기 → /tmp/mgc/{ko,tr}-{이름}.png   python3 cek.py [ko|tr] [이름 ...]
import http.server,threading,functools,sys
from playwright.sync_api import sync_playwright
A='/home/claude/deongi_chinese_ko'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
Sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=A));threading.Thread(target=Sv.serve_forever,daemon=True).start()
SRC=open(A+'/app.js').read().rstrip()[:-1]+'\nwindow.EVX=s=>eval(s);\n}'
J=open(A+'/jump.js').read().replace("function loop(now){","window.__J=y=>{st='play';quiz=null;$('djO').hidden=true;$('djQ').hidden=true;$('djPad').hidden=false;items=[];parts=[];p.bo=null;p.y=y;cam=y-H*.55;p.vy=-6;p.on=null;pl=[];gen.y=y+330;gen.gate=1e9;grow();sea=y+H*.34;msgs=[];run.pi=9;last=performance.now()};function loop(now){",1)
MEM="(()=>{lvById(S.lv).units.forEach((u,j)=>u.words.forEach((x,k)=>{const f=[1,.86,.6,.75,.42,.3,.55,.12,.2,0,.3][j]||0;if(k<u.words.length*f)S.mem[x.id]={c:k%8==5?0:2,w:k%8==5?1:0}}))})()"
dil=[a for a in sys.argv[1:] if a in('ko','tr')] or ['ko'];sec=[a for a in sys.argv[1:] if a not in('ko','tr')]
with sync_playwright() as pw:
    b=pw.chromium.launch();er=[]
    for l in dil:
        nm='덩이'
        def mk(w=390,h=760,sc=2.4,q='tod=day'):
            c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=sc,service_workers='block');c.add_init_script("localStorage.cnGece='gunduz'");g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]))
            g.route('**/app.js*',lambda r:r.fulfill(body=SRC,content_type='application/javascript'));g.route('**/jump.js*',lambda r:r.fulfill(body=J,content_type='application/javascript'))
            g.goto(f'http://127.0.0.1:{Sv.server_port}/index.html?'+q);g.wait_for_timeout(1000);g.evaluate("document.getElementById('intro')?.remove()");E=lambda s:g.evaluate("s=>EVX(s)",s)
            E(f"introDone=true;S.pathAsked=1;S.storySeen=1;S.guideSeen=1;S.obH=1;S.named=1;S.yzHelp=1;S.hmNoHow=1;seasonNow=()=>'';S.lang='{l}';S.music=S.sfx=false;S.name='{nm}';S.level=7;S.pet='petal';S.xp=xpStart(7)+170;S.mnz='qm';S.stache=1;S.lv='HSK1';S.obDay=dayNo()-3;applyLang();renderHome();document.querySelectorAll('.modal').forEach(m=>m.hidden=true)")
            g.add_style_tag(content='#cheer{display:none!important}');return g,E
        sv=lambda g,n:g.screenshot(path=f'/tmp/mgc/{l}-{n}.png')
        ist=lambda n:not sec or n in sec
        if ist('ev'):
            g,E=mk(q='hava=acik,14&saat=12:10');E("sahneKur()");g.wait_for_timeout(5000);E("document.querySelectorAll('.modal').forEach(m=>m.hidden=true)");g.wait_for_timeout(300);sv(g,'ev');g.close()
        if ist('test'):
            g,E=mk();E("(()=>{const W=ALL.filter(w=>w.lv==='HSK1'),f=k=>W.find(w=>w.ko===k),q=['苹果','医院','朋友','猫','米饭','学校','茶','水','家','书'].map(f).filter(Boolean);start('normal',q)})()");g.wait_for_timeout(1500);g.click('#game button.answer:has-text("사과")');g.wait_for_timeout(350);sv(g,'test');g.close()
        if ist('kart'):
            g,E=mk();E("(()=>{const W=ALL.filter(w=>w.lv==='HSK1'),q=['朋友','咖啡','学习','吃'].map(k=>W.find(w=>w.ko===k)).filter(Boolean);startCards(q);S.auto=0})()");g.wait_for_timeout(900);E("cardFlip()");g.wait_for_timeout(900);sv(g,'kart');g.close()
        if ist('kurs'):
            g,E=mk();E("S.sori={uc:3,dort:3,yun:2};PYL.open()");g.wait_for_timeout(3500);sv(g,'kurs1')
            E("PYL.KR.start('yun')");g.wait_for_timeout(1500);sv(g,'kurs2');E("PYL.KR.start('dort')");g.click('[data-sg="1"]');g.click('[data-sg="1"]');g.wait_for_timeout(1500);sv(g,'kurs3');E("PYL.KR.start('seng')");g.wait_for_timeout(1350);sv(g,'kurs4');E("PYL.KR.start('bes')");g.click('[data-sg="1"]');g.click('[data-sg="1"]');g.click('[data-sg="1"]');g.wait_for_timeout(3000);sv(g,'kurs5');g.close()
        if ist('zipla'):
            g,E=mk();E("djOpen()");g.wait_for_timeout(2200);E("$('djGo').click()");g.wait_for_timeout(400);g.evaluate("()=>__J(-520)");g.wait_for_timeout(130);sv(g,'zipla');g.close()
        if ist('balon'):
            g,E=mk();E("hmOpen()");g.wait_for_timeout(1200);E("hmKey([...HM.need][0])");g.wait_for_timeout(500);0;g.wait_for_timeout(1900);sv(g,'balon');g.close()
        if ist('evrim'):
            g,E=mk();E("S.level=11;S.pet='petal';S.route=CH.GROWTH.petal.routes[2].id;S.xp=xpStart(12)-1;renderHome();show('game');gain(3)");g.wait_for_timeout(900);E("show('home');renderHome()");g.wait_for_timeout(2600);sv(g,'evrim1');g.wait_for_timeout(4200);sv(g,'evrim2');g.close()
        if ist('manzara'):
            for k,(y,q) in enumerate((('gg','hava=acik,14&saat=12:10'),('cc','hava=kar,3,0.8&tod=day'),('yh','hava=acik,14&saat=12:10'),('tt','hava=acik,14&tod=dusk'))):
                g,E=mk(q=q);E(f"S.mnz='{y}';save();renderHome();sahneKur()");g.wait_for_timeout(4500);E("document.querySelectorAll('.modal').forEach(m=>m.hidden=true)");g.wait_for_timeout(300);sv(g,f'manzara{k+1}');g.close()
        if ist('kedi'):
            g,E=mk(844,390,1.6);E("crOpen()");g.wait_for_timeout(1300);E("$('crGo').click()")
            g.evaluate("""()=>EVX(`window.__a=setInterval(()=>{try{if(CR.over||!CR.run)return;const c=CR.cat,r=c.roof;if(r&&c.gr&&r.x+r.w-(CR.cam+c.x)<Math.max(26,CR.v*.07))crJump();if(CR.quiz&&!CR.quiz.done){window.__q=(window.__q||0)+1;if(window.__q>150){window.__q=0;crAnswer(CR.quiz.w)}}else window.__q=0}catch(e){}},12)`)""");a=q=0
            for k in range(160):
                g.wait_for_timeout(120)
                if not a and k>25 and E("(()=>{const i=CR.roofs.findIndex(r=>r.st&&!r.st.done);if(i<0)return 0;const r=CR.roofs[i],x=r.x+r.w-CR.cam;return !CR.quiz&&x>CR.W*.45&&x<CR.W*.62&&CR.cat.gr?1:0})()"):sv(g,'kedi1');a=1
                if not q and E("CR.quiz&&!CR.quiz.done?1:0"):g.wait_for_timeout(350);sv(g,'kedi2');q=1
                if a and q:break
            print(l,'kedi',a,q);g.close()
    print(er);b.close()
