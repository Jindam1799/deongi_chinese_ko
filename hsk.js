/* HSK 급수별 시험 연습: 부분별 연습(바로 풀이)과 모의시험(시간 재기).
   app.js의 HSKL = window.HSK(api). 문제는 data/hsk4x.js (window.HSKX[급수] = [1회, 2회]), 원고는 tools/hsk4.
   그림·녹음은 tsc.js의 kit을 함께 씀. 기록 S.hx = {o:{'4:1-3':1}, w:{…}, m:{'4:1':{L:[맞은 수,전체],R:[…],W:1,S:1}}} */
window.HSK=function(A){
const $=A.$,T=A.kit,X=window.HSKX||{},esc=A.esc;
const AD={L:['듣기','听力'],R:['독해','阅读'],W:['쓰기','写作'],S:['말하기','口语']};
// ad 이름, t 설명, n 한 번에 푸는 묶음 수
const PB={L1:{ad:'대화 듣고 답하기',t:'남녀의 대화와 질문을 듣고 골라요',n:7},L2:{ad:'글 듣고 답하기',t:'짧은 글을 듣고 1~3문제를 풀어요',n:5},R1:{ad:'빈칸 채우기',t:'다섯 낱말 가운데 알맞은 것을 골라요',n:2},R2:{ad:'글 읽고 답하기',t:'글을 읽고 1~3문제를 풀어요',n:5},R3:{ad:'알맞은 내용 고르기',t:'글의 빈칸에 들어갈 말을 골라요',n:2},W1:{ad:'그림 보고 문장 만들기',t:'그림과 낱말로 한 문장을 써요',n:5},W2:{ad:'짧은 글 쓰기',t:'주제에 맞게 80자 이상 써요',n:1},S1:{ad:'듣고 내 말로 말하기',t:'들은 이야기를 40초 동안 다시 말해요',n:2,h:0,c:40},S2:{ad:'그림 보고 말하기',t:'그림 세 장으로 2분 동안 이야기해요',n:1,h:180,c:120},S3:{ad:'질문에 대답하기',t:'질문에 2분 동안 대답해요',n:2,h:210,c:120}};
const BZ={L:['L1','L2'],R:['R1','R2','R3'],W:['W1','W2'],S:['S1','S2','S3']},SU={L:'약 20분',R:'30분',W:'25분',S:'약 20분'};
const SPK=A.SPK,PL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
let lv=4,F=null,tok=null,geri=null;
const st=()=>{const h=A.S.hx=A.S.hx||{};h.o=h.o||{};h.w=h.w||{};h.m=h.m||{};return h},body=()=>$('hxBody'),bas=(t,c)=>{$('hxTitle').textContent=t;$('hxCount').textContent=c||''};
const var_=k=>!!X[k],G=p=>X[lv].flatMap((H,h)=>H.filter(g=>g.p===p).map(g=>g)),ex=g=>+g.id.split('-')[0];
const ks=g=>g.q&&g.q.length&&'LR'.includes(g.p[0])?g.q.map(q=>`${lv}:${ex(g)}-${q.n}`):[`${lv}:${g.id}`];
const hal=g=>{const s=st(),k=ks(g);return k.some(x=>s.w[x])?'t':k.every(x=>s.o[x])?'ok':''};
const say=(p,f)=>G(p).flatMap(ks).filter(k=>f?st().o[k]:1).length;
const yaz=(k,ok)=>{const s=st();if(ok){s.o[k]=1;delete s.w[k]}else{s.w[k]=1;delete s.o[k]}A.save()};
const num=g=>{const q=g.q&&'LR'.includes(g.p[0])?g.q:[];return q.length>1?`${q[0].n}~${q[q.length-1].n}`:q.length?q[0].n:g.p[0]==='S'?g.n-70:g.n};// 말하기는 1~5번

/* ===== 소리 ===== */
const OS=new Audio();OS.preload='auto';
// 아이폰: 누른 순간 소리 없는 파일을 한 번 틀어 두어야 뒤에 저절로 나오는 듣기가 막히지 않음
let acik=0;const SES0='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==',ac0=()=>{if(acik)return;try{OS.src=SES0;const p=OS.play();if(p&&p.then)p.then(()=>{acik=1}).catch(()=>{})}catch(e){}};
const url=(g,i)=>`audio/h${lv}/${g.id}${i==null?'':'q'+i}.mp3?s=2`;
function sus(){try{OS.onended=OS.onerror=null;OS.pause()}catch(e){}T.sus()}
// 끝까지 들으면 true. 소리 파일이 없거나 막히면 false
const cal=(u,t,hiz)=>new Promise(ok=>{let b=0,z=0;const son=r=>{if(b)return;b=1;clearTimeout(z);OS.onended=OS.onerror=null;A.BGM.duck(false);ok(r)};T.sus();A.BGM.duck(true);OS.onended=()=>son(true);OS.onerror=()=>son(false);OS.src=u;try{OS.preservesPitch=true;OS.playbackRate=hiz||1}catch(e){}t.f.push(()=>{try{OS.pause()}catch(e){}son(false)});
 z=setTimeout(()=>{if(OS.paused||OS.currentTime===0)son(false)},12000);const p=OS.play();if(p&&p.catch)p.catch(()=>son(false))});
const yeni=()=>{if(tok)tok.dur();const L=[];tok={on:true,f:L,dur(){this.on=false;L.splice(0).forEach(f=>{try{f()}catch(e){}})}};return tok};
const bekle=(t,ms)=>new Promise(ok=>{const z=setTimeout(ok,ms);t.f.push(()=>{clearTimeout(z);ok()})});
const zaman=(t,s,ciz)=>new Promise(ok=>{const t0=performance.now();let ek=0;const z=setInterval(()=>{const k=s+ek-(performance.now()-t0)/1000;ciz(k,s+ek);if(k<=0){clearInterval(z);ok()}},150);ciz(s,s);t.f.push(()=>{clearInterval(z);ok()});t.atla=()=>{clearInterval(z);ok()};t.ek=n=>{ek+=n}});
const dk=k=>{k=Math.max(0,Math.ceil(k));return Math.floor(k/60)+':'+String(k%60).padStart(2,'0')};
function kapat(){if(tok)tok.dur();tok=null;sus();T.mikKapat();T.uyan(0)}

/* ===== 조각 ===== */
const sat=x=>`<button type="button" class="hxs" data-oku="${esc(x[0])}"><b lang="zh-CN">${x[0]}</b><i>${x[1]}</i><small>${x[2]}</small><span class="sp">${SPK}</span></button>`;
const KIM={'女':'여','男':'남','':''};
const metin=g=>`<div class="hxmt">${g.t.map(x=>`<div class="hxl${x[0]?' k'+(x[0]==='女'?'f':'m'):''}">${x[0]?`<em>${KIM[x[0]]}</em>`:''}<div><b lang="zh-CN">${dol(g,x[1])}</b><i>${dol(g,x[2])}</i><small>${dol(g,x[3])}</small></div></div>`).join('')}</div>`;
// 단어 정리: 누르면 읽어 줌
const kelime=g=>g.v&&g.v.length?`<div class="tskart hxkel"><h4>단어 정리 <small>${g.v.length}개 · 누르면 들려요</small></h4><div>${g.v.map(x=>`<button type="button" data-oku="${x[0]}"><b lang="zh-CN">${x[0]}</b><i>${x[1]}</i><small>${x[2]}</small></button>`).join('')}</div></div>`:'';
// R3 빈칸을 정답으로 채움
const dol=(g,z)=>g.p==='R3'?z.replace(/[（(](\d)[）)]/g,(m,i)=>{const b=g.b[g.q[i-1].a];return`<mark>${/[가-힣]/.test(z)?b[2]:/[\u4e00-\u9fff]/.test(z)?b[0]:b[1]}</mark>`}):z;
const secenek=(g,q)=>q.o||g.b;
const HRF='ABCDE';
const soruMetni=(g,q,i,gor)=>{if(g.p==='R1')return`<p class="hxq" lang="zh-CN">${q.q[0].replace('　B：','<br>B：').replace('（　）',gor?`<mark>${g.b[q.a][0]}</mark>`:'<u>　　</u>')}</p>`;if(g.p==='R3')return`<p class="hxq">빈칸 (${i+1})</p>`;return`<p class="hxq" lang="zh-CN">${q.q[0]}</p>`};
function soruB(g,q,i,o){// o: {sec 고른 번호, gor 풀이 보임, gz 질문 글자 숨김}
 const O=secenek(g,q),L=g.p[0]==='L';
 return`<div class="hxsr" data-q="${i}"><div class="hxn">${q.n}</div>${L&&o.gz?'<p class="hxq so">질문을 듣고 고르세요</p>':soruMetni(g,q,i,o.gor)}${o.gor&&g.p!=='R3'?`<p class="hxko"><i>${q.q[1].replace('＿',g.p==='R1'?`<mark>${g.b[q.a][1]}</mark>`:'＿')}</i>${q.q[2]}</p>`:''}
<div class="hxo${g.p==='R1'?' kis':''}">${O.map((x,j)=>`<button type="button" data-o="${j}" aria-pressed="${o.sec===j}" class="${o.gor?(j===q.a?'dog':j===o.sec?'yan':'sol'):''}" ${o.gor?'disabled':''}><em>${HRF[j]}</em><span><b lang="zh-CN">${x[0]}</b>${o.gor?`<small>${x[1]} · ${x[2]}</small>`:''}</span></button>`).join('')}</div>
${o.gor&&q.w?`<div class="hxw ${o.sec===q.a?'ok':''}"><b>${o.sec===q.a?'맞았어요!':o.sec===-2?'정답을 보고 익혀요':'다시 만나면 맞힐 수 있어요'}</b><p>${q.w}</p></div>`:''}</div>`}

/* ===== HSK 탭 ===== */
function kart(k){// 영역 카드 누르는 표시
 lv=4;const P=BZ[k],n=P.reduce((a,p)=>a+say(p),0),o=P.reduce((a,p)=>a+say(p,1),0);return[n,o]}
function sekme(L){lv=L;const s=st();return`<div class="hxmk">${X[L].map((_,h)=>{const m=s.m[`${L}:${h+1}`]||{},n='LRWS'.split('').filter(k=>m[k]).length;return`<button type="button" data-hm="${h+1}"><b>${h+1}회 모의시험</b><small>${n===4?'네 영역 완료':n?`${n}/4 영역 완료`:'75문제'}</small></button>`}).join('')}</div>`}
function ac(){T.css();css();A.show('hskx')}

/* ===== 부분별 연습: 부분 고르기 ===== */
function alan(L,k){lv=L;kapat();F=null;ac();geri=A.ev;bas(`${L}급 ${AD[k][0]}`);
 const yl=BZ[k].flatMap(p=>G(p).filter(g=>hal(g)==='t'));
 body().innerHTML=`${yl.length?`<button class="hxyn" type="button" data-yn="${k}"><b>다시 만날 문제 ${yl.length}개</b><small>헷갈린 문제만 모아 다시 풀어요</small></button>`:''}${BZ[k].map((p,i)=>{const n=say(p),o=say(p,1),gs=G(p),son=gs.find(g=>!hal(g))||gs.find(g=>hal(g)==='t');return`<div class="tskart hxp"><div class="hxph"><span>${i+1}</span><div><h3>제${i+1}부분 · ${PB[p].ad}</h3><p>${PB[p].t}</p></div></div><div class="hxbar"><i style="width:${o/n*100}%"></i></div><button class="primary" type="button" data-bs="${p}">${son?o?'이어서 풀기':'시작하기':'처음부터 다시 풀기'} <small>${o}/${n}</small></button><details><summary>문제 골라 풀기</summary><div class="hxch">${gs.map(g=>`<button type="button" data-tk="${g.id}" class="${hal(g)}">${ex(g)}회 ${num(g)}</button>`).join('')}</div></details></div>`}).join('')}`;body().scrollTop=0;F={alan:k}}
function basla(p,id,yl){const k=p[0];let gs;if(yl)gs=BZ[k].flatMap(x=>G(x).filter(g=>hal(g)==='t')).slice(0,6);else if(id)gs=G(p);else{const all=G(p),a=all.filter(g=>!hal(g)),b=all.filter(g=>hal(g)==='t');gs=(a.length||b.length?[...a,...b]:all).slice(0,PB[p].n)}
 F={k,p,l:gs.slice(),i:id?gs.findIndex(g=>g.id===id):0,n:gs.length,dg:0,tek:!!id,ilk:new Set(),yl,hf:{}};if(k==='S')ac0();A.attend();geri=()=>alan(lv,k);sonraki(1)}
// yon: 1 다음, -1 이전, 0 지금 자리
function sonraki(b,yon=1){if(!b)F.i=Math.max(0,F.i+yon);if(tok)tok.dur();T.mikKapat();if(F.i>=F.l.length){if(F.tek||!F.ilk.size&&'LR'.includes(F.k)){alan(lv,F.k);return}bitti();return}const g=F.l[F.i];'LR'.includes(g.p[0])?coz(g):g.p[0]==='W'?yazma(g):konus(g)}
const nav=()=>`<div class="hxnav"><button class="secondary" type="button" data-geri="1" ${F.i?'':'disabled'}>‹ 이전</button><button class="secondary" type="button" data-son="1">${F.i<F.l.length-1?'다음 ›':'마치기'}</button></div>`,navOk=()=>{const b=body().querySelector('.hxnav [data-son]');if(b)b.className='primary'};
const bs=g=>bas(`${ex(g)}회 ${num(g)}번`,F.i<F.n?`${F.i+1} / ${F.n}`:'다시 만난 문제');

/* --- 고르는 문제 --- */
function coz(g){const t=yeni();sus();F.g=g;F.s=g.q.map(()=>-1);F.acik=0;bs(g);
 const L=g.p[0]==='L',R3=g.p==='R3';
 body().innerHTML=`${L?`<div class="tskart hxses"><button class="hxpl" type="button" data-cal="1" aria-label="다시 듣기">${PL}</button><div><b id="hxMs" aria-live="polite">소리를 들어요</b><small>여러 번 들어도 돼요</small></div><button class="secondary" type="button" data-cal=".8">천천히</button></div><button class="secondary hxmb" type="button" data-mt="1" aria-expanded="false">음성 보기 <small>한자와 병음</small></button><div class="tskart hxnk" id="hxMt" hidden>${metin(g)}</div><div id="hxUst" hidden></div>`:g.t.length?`<div class="tskart hxyz" id="hxUst" lang="zh-CN"><p>${g.t[0][1].replace(/（(\d)）/g,'<u>（$1）</u>')}</p></div>`:''}${g.p==='R1'?'<p class="hxip">다섯 낱말은 한 번씩만 써요.</p>':''}<div id="hxQs">${g.q.map((q,i)=>soruB(g,q,i,{sec:-1})).join('')}</div><div id="hxAl"><button class="secondary" type="button" data-cv="1">정답 보기 <small>뜻과 단어 정리</small></button></div>${nav()}`;body().scrollTop=0;
 const e=F.hf[F.i];if(e){F.s=e.slice();g.q.forEach((q,i)=>{if(F.s[i]!==-1)body().querySelector(`[data-q="${i}"]`).outerHTML=soruB(g,q,i,{sec:F.s[i],gor:1})});if(F.s.every(x=>x!==-1)){son0(g,1);if(L)$('hxMs').textContent='다시 들으려면 눌러요';return}}
 if(L)dinlet(g,t,1)}
async function dinlet(g,t,hiz){const ms=m=>{const e=$('hxMs');if(e)e.textContent=m},no=t.no=(t.no||0)+1,ok=()=>t.on&&t.no===no;$('hxBody').classList.add('cal');ms('소리를 들어요');
 let r=await cal(url(g),t,hiz);if(!ok())return;if(!r){ms('소리를 불러오지 못했어요. 다시 눌러 주세요');$('hxBody').classList.remove('cal');return}
 for(let i=0;i<g.q.length;i++){await bekle(t,450);if(!ok())return;ms(g.q.length>1?`${g.q[i].n}번 질문이에요`:'질문을 들어요');await cal(url(g,i),t,hiz);if(!ok())return}
 $('hxBody').classList.remove('cal');ms('알맞은 답을 골라요')}
function sec(i,j){const g=F.g,q=g.q[i];if(F.s[i]!==-1)return;F.s[i]=j;F.hf[F.i]=F.s;const ok=j===q.a,k=`${lv}:${ex(g)}-${q.n}`;yaz(k,ok);if(ok&&!F.ilk.has(k))F.dg++;F.ilk.add(k);try{A.BGM.sfx(ok?'ok':'no')}catch(e){}
 const e=body().querySelector(`[data-q="${i}"]`);e.outerHTML=soruB(g,q,i,{sec:j,gor:1});
 if(F.s.every(x=>x!==-1)){const B0=body(),y0=body().querySelector(`[data-q="${i}"]`).getBoundingClientRect().top;son0(g);B0.scrollTop+=body().querySelector(`[data-q="${i}"]`).getBoundingClientRect().top-y0}}
// 정답 보기: 아직 안 고른 문제는 '다시 만날 문제'에 담음
function cevapAc(){const g=F.g;g.q.forEach((q,i)=>{if(F.s[i]!==-1)return;F.s[i]=-2;const k=`${lv}:${ex(g)}-${q.n}`;yaz(k,false);F.ilk.add(k);body().querySelector(`[data-q="${i}"]`).outerHTML=soruB(g,q,i,{sec:-2,gor:1})});F.hf[F.i]=F.s;son0(g);body().scrollTo({top:0,behavior:'smooth'})}
function son0(g,tk){const m=$('hxMt'),mb=body().querySelector('[data-mt]'),u=$('hxUst');if(m){m.hidden=true;mb.hidden=true}
 // 들은 내용(글)은 문제 위에 펼침
 if(u&&g.t.length){u.hidden=false;u.className='tskart';u.removeAttribute('lang');u.innerHTML=`<h4>${g.p[0]==='L'?'들은 내용':'글 다시 읽기'}</h4>${metin(g)}`}
 const y=F.s.some((x,a)=>x!==g.q[a].a);if(!tk){if(y&&!F.tek)F.l.push(g);if(!y)A.gain(1)}
 $('hxAl').innerHTML=`${g.w?`<div class="hxw ok"><b>풀이</b><p>${g.w}</p></div>`:''}${kelime(g)}${y&&!F.tek&&!tk?'<p class="hxip">헷갈린 문제는 조금 뒤에 다시 나와요.</p>':''}`;const b=body().querySelector('.hxnav [data-son]');if(b)b.textContent=F.i<F.l.length-1?'다음 ›':'마치기';navOk()}

/* --- 쓰기 --- */
const TS=/[\u3400-\u9fff]/g,say2=v=>(v.match(TS)||[]).length+(v.match(/[，。？！、：；“”]/g)||[]).length;
const kutu=(g,v)=>g.p==='W1'?`<div class="tskart hxwr" data-w="${g.id}"><div class="hxn">${g.n}</div><div class="tsrs kc">${T.cizim(g.sc,g.w[1])}</div><p class="hxkl"><b lang="zh-CN">${g.w[0]}</b></p><textarea lang="zh-CN" rows="2" placeholder="이 낱말을 넣어 한 문장을 써요" autocapitalize="off" autocomplete="off" spellcheck="false">${esc(v||'')}</textarea></div>`
:`<div class="tskart hxwr" data-w="${g.id}"><div class="hxn">${g.n}</div><p class="hxq" lang="zh-CN">${g.q[0].q[0]}</p><textarea lang="zh-CN" rows="7" placeholder="여기에 써요" autocapitalize="off" autocomplete="off" spellcheck="false">${esc(v||'')}</textarea><p class="hxsy"><span data-sy>${say2(v||'')}</span> / 80자</p></div>`;
const ornek=(g,v)=>{const k=g.p==='W1',var1=k&&v&&v.includes(g.w[0]);return`${v?`<div class="tskart"><h4>내가 쓴 ${k?'문장':'글'}</h4><p class="hxben" lang="zh-CN">${esc(v)}</p>${k?`<p class="hxip">${var1?`‘${g.w[0]}’를 잘 넣었어요. 모범 문장과 견주어 봐요.`:`‘${g.w[0]}’를 넣어서 한 번 더 써 봐요.`}</p>`:`<p class="hxip">${say2(v)>=80?'80자를 넘겼어요!':`${say2(v)}자예요. 한두 문장만 더 붙여 봐요.`}</p>`}</div>`:''}<div class="tskart"><h4>${k?`모범 문장 · ${g.w[0]} ${g.w[1]}`:'모범 글'}</h4>${g.a.map(sat).join('')}</div>`};
const olcek=g=>`<div class="tskart c"><h4>어땠어요?</h4><div class="tsdg">${[[0,'다시 도전할래요'],[1,'완료! 해냈어요']].map(x=>`<button type="button" data-dr="${x[0]}">${x[1]}</button>`).join('')}</div></div>`;
function yazma(g,v){yeni();sus();F.g=g;bs(g);body().innerHTML=`${g.p==='W2'?`<div class="tskart"><p class="hxko">${g.q[0].q[2]}</p><div class="hxih">${g.h.map((x,i)=>`<span><b>${i+1}</b>${x}</span>`).join('')}</div></div>`:''}${kutu(g,v)}<button class="primary" type="button" data-orn="1">다 썼어요</button>${nav()}`;T.K().boya(body());body().scrollTop=0}
function yazCevap(g,v){F.v=v;body().innerHTML=`${g.p==='W1'?`<div class="tskart"><div class="tsrs kc">${T.cizim(g.sc,g.w[1])}</div></div>`:`<div class="tskart"><p class="hxq" lang="zh-CN">${g.q[0].q[0]}</p><p class="hxko">${g.q[0].q[2]}</p></div>`}${ornek(g,v)}<button class="secondary" type="button" data-yz="1">고쳐서 다시 쓰기</button>${olcek(g)}${nav()}`;T.K().boya(body());body().scrollTop=0}

/* --- 말하기 --- */
const kid=g=>`hx${lv}-${g.id}`;
const sahne=g=>g.s3?`<div class="hx3">${g.s3.map((s,i)=>`<div>${T.cizim(s,'그림 '+(i+1))}<i>${i+1}</i></div>`).join('')}</div>`:g.p==='S3'?`<div class="tskart"><p class="hxq" lang="zh-CN">${g.q[0].q[0]}</p>${F.mk?'':`<p class="hxko"><i>${g.q[0].q[1]}</i>${g.q[0].q[2]}</p>`}</div>`:'';
async function konus(g){const t=yeni(),b=PB[g.p],S0=!!F.mk;sus();T.ctx();F.g=g;if(S0)bas(`${F.mk}회 말하기`,`${num(g)} / 5`);else bs(g);
 body().innerHTML=`${sahne(g)}<div class="tskart c hxko0"><b class="hxsn" id="hxSn">${SPK}</b><h3 id="hxMs" aria-live="polite"></h3><p id="hxAlt"></p></div><div id="hxBt" class="hxbt"></div>${S0?'':nav()}`;T.K().boya(body());body().scrollTop=0;
 const ms=(m,a)=>{const e=$('hxMs');if(e){e.textContent=m;$('hxAlt').textContent=a||''}},bt=h=>{const e=$('hxBt');if(e)e.innerHTML=h},ciz=k=>{const e=$('hxSn');if(e)e.textContent=dk(k)};
 ms('마이크를 준비하고 있어요');const mik=await T.mikAc(t);if(!t.on)return;const mh=mik?'':(T.coz()||[''])[0]||'녹음 없이 연습하고 있어요';
 if(g.p==='S1'){ms('이야기를 잘 들어요','듣고 나서 내 말로 다시 말해요');const r=await cal(url(g),t);if(!t.on)return;if(!r){ms('소리를 불러오지 못했어요');bt('<button class="primary" type="button" data-tkr="1">다시 듣기</button>');return}await bekle(t,500)}
 else{ms('준비 시간',g.p==='S2'?'누가, 어디서 → 무슨 일 → 어떻게 됐는지':'내 생각 → 까닭 → 내 경험 → 마무리');bt(`<button class="primary" type="button" data-atla="1">바로 말하기</button>`);await zaman(t,b.h,ciz)}
 if(!t.on)return;ms('삐— 소리가 나면 말해요');bt('');T.bip(880,.38);await bekle(t,460);if(!t.on)return;
 const rc=mik?T.kaydet():null;if(rc)t.f.push(()=>rc.at());ms('지금 말해요!',rc?'녹음하고 있어요':mh);bt('<button class="primary" type="button" data-atla="1">다 말했어요</button>');await zaman(t,b.c,ciz);if(!t.on)return;T.bip(620,.22);
 if(rc){const k=await rc.bitir();if(!t.on)return;if(k){const e=T.KAY.get(kid(g));if(e)URL.revokeObjectURL(e.url);T.KAY.set(kid(g),{url:URL.createObjectURL(k.blob),s:k.s,n:k.blob.size})}}
 if(S0){F.i++;if(F.i<F.l.length){ms('잘했어요. 다음으로 가요');bt('');await bekle(t,1000);if(t.on)konus(F.l[F.i])}else{T.mikKapat();T.uyan(0);kayit('S',1);konusSonuc()}}else{T.mikKapat();konusCevap(g)}}
const konusOr=g=>`${T.kayB(kid(g))||''}${g.t&&g.t.length?`<div class="tskart"><h4>들은 이야기</h4>${metin(g)}</div>`:''}<div class="tskart"><h4>모범 답안</h4>${g.a.map(sat).join('')}</div>`;
function konusCevap(g){yeni();body().innerHTML=`${sahne(g)}${konusOr(g)}<button class="secondary" type="button" data-tkr="1">한 번 더 말하기</button>${olcek(g)}${nav()}`;T.K().boya(body());body().scrollTop=0}

function deo(){return`<svg viewBox="-60 -112 120 118" class="tsdeo">${T.K().deo(1,108)}</svg>`}
function bitti(){kapat();const N=F.ilk.size,k=F.k;bas('오늘의 연습');A.done();A.save();body().innerHTML=`<div class="tskart c orta">${deo()}<h3>${N?`${N}문제를 끝까지 익혔어요!`:'끝까지 해냈어요!'}</h3><p>${N?`처음에 맞힌 문제 ${F.dg}개. 헷갈린 문제는 ‘다시 만날 문제’에서 또 만나요.`:'쓰고 말한 만큼 내 것이 돼요.'}</p></div><button class="primary" type="button" data-dv="${F.yl?'':F.p}">${F.yl?'목록으로':'계속하기'}</button><button class="secondary" type="button" data-al="${k}">목록으로</button>`;if(F.yl)body().querySelector('.secondary').remove();body().scrollTop=0;try{A.BGM.sfx('win')}catch(e){}}

/* ===== 모의시험 ===== */
function mok(L,h){lv=L;kapat();ac();geri=A.ev;F={mk:h};bas(`${L}급 모의시험 ${h}회`);const m=st().m[`${L}:${h}`]||{},sl={L:32,R:32,W:6,S:5};
 body().innerHTML=`<div class="tskart c"><h3>HSK ${L}급 모의시험 ${h}회</h3><p>영역마다 따로 볼 수 있어요. 시간은 시험과 같아요.</p><div class="tschp"><span>75문제</span><span>필기 약 75분</span><span>말하기 약 20분</span></div></div>${'LRWS'.split('').map(k=>`<button type="button" class="hxbl" data-mb="${k}"><span class="tx"><b>${AD[k][0]} <i lang="zh-CN">${AD[k][1]}</i></b><small>${sl[k]}문제 · ${SU[k]}</small></span><em class="${m[k]?'ok':''}">${m[k]?Array.isArray(m[k])?`${m[k][0]}/${m[k][1]}`:'완료':'시작'}</em></button>`).join('')}<p class="tsnot">듣기는 시험처럼 한 번만 들려줘요. 모르는 문제가 있어도 괜찮아요. 끝난 뒤 풀이를 보고, 틀린 문제는 부분별 연습에서 다시 만나요. 문제와 그림은 모두 새로 만든 것이고, HSK 주관 기관과 관계없는 연습용이에요.</p>`;body().scrollTop=0}
function kayit(k,v){const s=st(),a=`${lv}:${F.mk}`;(s.m[a]=s.m[a]||{})[k]=v;A.save()}
function cik(){if(!$('hxPs')){body().insertAdjacentHTML('beforeend',`<div class="tsps" id="hxPs"><div class="tskart c"><h3>시험을 그만할까요?</h3><p>지금 나가면 이번에 고른 답은 남지 않아요.</p><button class="primary" type="button" data-kal="1">계속 풀기</button><button class="secondary" type="button" data-cik="1">그만하기</button></div></div>`)}}
function sinav(k){ac0();const h=F.mk,l=X[lv][h-1].filter(g=>g.p[0]===k);F={mk:h,k,l,i:0,c:{}};A.attend();T.uyan(1);geri=cik;k==='L'?sL():k==='S'?konus(l[0]):sRW()}
// 듣기: 한 번만 들려주고 문제마다 12초
async function sL(){const t=yeni(),g=F.l[F.i];F.g=g;sus();bas(`${F.mk}회 듣기`,`${num(g)} / 32`);
 body().innerHTML=`<div class="tskart hxses"><span class="hxpl dur">${SPK}</span><div><b id="hxMs" aria-live="polite">잘 들어요</b><small id="hxAlt">한 번만 들려줘요</small></div></div><div id="hxQs">${g.q.map((q,i)=>soruB(g,q,i,{sec:F.c[q.n]===undefined?-1:F.c[q.n],gz:1})).join('')}</div><button class="secondary" type="button" data-atl="1" hidden>다음 문제</button>`;body().scrollTop=0;
 const ms=(m,a)=>{const e=$('hxMs');if(e){e.textContent=m;$('hxAlt').textContent=a||''}};
 await bekle(t,F.i?500:900);if(!t.on)return;const r=await cal(url(g),t);if(!t.on)return;if(!r){ms('소리를 불러오지 못했어요','인터넷을 확인하고 다시 눌러 주세요');body().insertAdjacentHTML('beforeend','<button class="primary" type="button" data-tkr="1">다시 듣기</button>');return}
 for(let i=0;i<g.q.length;i++){await bekle(t,500);if(!t.on)return;ms(`${g.q[i].n}번 질문`,'');const e=body().querySelector(`[data-q="${i}"]`);if(e&&g.q.length>1)e.scrollIntoView({block:'center',behavior:'smooth'});await cal(url(g,i),t);if(!t.on)return;const b=body().querySelector('[data-atl]');if(b&&i===g.q.length-1)b.hidden=false;await zaman(t,12,k=>ms('답을 골라요',`${Math.max(0,Math.ceil(k))}초`));if(!t.on)return}
 F.i++;F.i<F.l.length?sL():sonuc()}
// 독해와 쓰기: 한 화면에서 시간 안에
function sRW(){const t=yeni(),R=F.k==='R',N=R?32:6;sus();let son='';body().innerHTML=F.l.map(g=>{const b=son!==g.p?`<p class="tssec">제${g.p[1]}부분 · ${PB[g.p].ad}</p>`:'';son=g.p;return b+(R?`<div class="hxgr" data-g="${g.id}">${g.p==='R1'?`<div class="hxbk" lang="zh-CN">${g.b.map((x,j)=>`<span>${HRF[j]} ${x[0]}</span>`).join('')}</div>`:g.t.length?`<div class="tskart hxyz" lang="zh-CN"><p>${g.t[0][1].replace(/（(\d)）/g,'<u>（$1）</u>')}</p></div>`:''}${g.q.map((q,i)=>soruB(g,q,i,{sec:-1})).join('')}</div>`:kutu(g,''))}).join('')+`<button class="primary" type="button" data-ver="1">답안 내기 <small id="hxVr">0/${N}</small></button>`;T.K().boya(body());body().scrollTop=0;
 zaman(t,(R?30:25)*60,k=>bas(`${F.mk}회 ${AD[F.k][0]}`,dk(k))).then(()=>{if(t.on)ver()})}
function ver(){if(F.k==='W'){F.w={};body().querySelectorAll('[data-w]').forEach(e=>F.w[e.dataset.w]=e.querySelector('textarea').value.trim());kayit('W',1)}sonuc()}
function sonuc(){if(tok)tok.dur();sus();T.uyan(0);const don=()=>mok(lv,F.mk);geri=don;F.bt=1;A.done();bas(`${F.mk}회 ${AD[F.k][0]} 결과`);
 if(F.k==='W'){A.gain(6);body().innerHTML=`<div class="tskart c">${deo()}<h3>끝까지 썼어요!</h3><p>내가 쓴 것과 모범 답안을 견주어 봐요.</p></div>${F.l.map(g=>`<p class="tssec">${g.n}번</p>${g.p==='W2'?`<div class="tskart"><p class="hxq" lang="zh-CN">${g.q[0].q[0]}</p><p class="hxko">${g.q[0].q[2]}</p></div>`:''}${ornek(g,F.w[g.id])}`).join('')}<button class="primary" type="button" data-mg="1">시험 화면으로</button>`;body().scrollTop=0;return}
 let d=0,n=0;F.l.forEach(g=>g.q.forEach(q=>{n++;const ok=F.c[q.n]===q.a;if(ok)d++;yaz(`${lv}:${F.mk}-${q.n}`,ok)}));kayit(F.k,[d,n]);A.gain(d);sonucCiz(d,n);try{A.BGM.sfx('win')}catch(e){}}
function sonucCiz(d,n){F.dn=[d,n];const P=BZ[F.k];bas(`${F.mk}회 ${AD[F.k][0]} 결과`);geri=()=>mok(lv,F.mk);body().innerHTML=`<div class="tskart c">${deo()}<h3>${n}문제 가운데 ${d}문제를 맞혔어요</h3><p>100점으로 바꾸면 약 ${Math.round(d/n*100)}점이에요. ${d<n?'번호를 눌러 풀이를 보고 다시 풀어요.':'모두 맞혔어요!'}</p></div>${P.map((p,i)=>{const q=F.l.filter(g=>g.p===p).flatMap(g=>g.q.map(x=>[g,x])),a=q.filter(([g,x])=>F.c[x.n]===x.a).length;return`<p class="tssec">제${i+1}부분 · ${PB[p].ad} <b>${a}/${q.length}</b></p><div class="hxch">${q.map(([g,x])=>`<button type="button" data-rv="${g.id}" class="${F.c[x.n]===x.a?'ok':'t'}">${x.n}</button>`).join('')}</div>`}).join('')}<button class="primary" type="button" data-mg="1">시험 화면으로</button>`;body().scrollTop=F.sc||0}
function incele(id){const g=F.l.find(x=>x.id===id);F.sc=body().scrollTop;F.g=g;yeni();bas(`${F.mk}회 ${num(g)}번 풀이`);geri=()=>{sus();sonucCiz(...F.dn)};body().innerHTML=`${g.p[0]==='L'?`<div class="tskart hxses"><button class="hxpl" type="button" data-cal="1" aria-label="다시 듣기">${PL}</button><div><b id="hxMs">다시 들어 봐요</b><small>누르면 처음부터 나와요</small></div><button class="secondary" type="button" data-cal=".8">천천히</button></div>`:''}${g.t.length?`<div class="tskart"><h4>${g.p[0]==='L'?'들은 내용':'글 다시 읽기'}</h4>${metin(g)}</div>`:''}${g.q.map((q,i)=>soruB(g,q,i,{sec:F.c[q.n]===undefined?-1:F.c[q.n],gor:1})).join('')}${g.w?`<div class="hxw ok"><b>풀이</b><p>${g.w}</p></div>`:''}${kelime(g)}<button class="primary" type="button" data-rg="1">결과로 돌아가기</button>`;body().scrollTop=0}
function konusSonuc(){if(tok)tok.dur();F.bt=1;A.gain(5);A.done();geri=()=>mok(lv,F.mk);bas(`${F.mk}회 말하기 결과`);const g0=F;body().innerHTML=`<div class="tskart c">${deo()}<h3>끝까지 말했어요!</h3><p>내 목소리를 듣고 모범 답안과 견주어 봐요.</p></div>${F.l.map(g=>`<p class="tssec">${num(g)}번 · ${PB[g.p].ad}</p>${sahne(g)}${konusOr(g)}`).join('')}<button class="primary" type="button" data-mg="1">시험 화면으로</button>`;T.K().boya(body());body().scrollTop=0}

/* ===== 누르기 ===== */
$('hxBack').onclick=()=>{if($('hxPs')){$('hxPs').remove();return}(geri||A.ev)()};
body().addEventListener('input',e=>{const w=e.target.closest('[data-w]');if(!w)return;const s=w.querySelector('[data-sy]');if(s)s.textContent=say2(e.target.value);const v=$('hxVr');if(v)v.textContent=[...body().querySelectorAll('[data-w] textarea')].filter(x=>x.value.trim()).length+'/6'});
body().addEventListener('click',e=>{const g=s=>e.target.closest(s);let b;
 if(b=g('[data-o]')){const s=b.closest('[data-q]'),i=+s.dataset.q,j=+b.dataset.o;if(F.mk){const w=b.closest('[data-g]'),G0=w?F.l.find(x=>x.id===w.dataset.g):F.g;F.c[G0.q[i].n]=j;s.querySelectorAll('[data-o]').forEach(x=>x.setAttribute('aria-pressed',x===b));const v=$('hxVr');if(v)v.textContent=Object.keys(F.c).length+'/32';return}sec(i,j);return}
 if(b=g('[data-oku]')){if(tok&&F&&!F.mk&&!OS.paused){tok.no=(tok.no||0)+1;try{OS.pause()}catch(e){}$('hxBody').classList.remove('cal');const m=$('hxMs');if(m)m.textContent='누르면 처음부터 다시 나와요'}A.speak(b.dataset.oku,true);return}
 if(b=g('[data-cal]')){const t=tok&&tok.on?tok:yeni();dinlet(F.g,t,+b.dataset.cal);return}
 if(b=g('[data-mt]')){const m=$('hxMt');m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden);b.firstChild.textContent=m.hidden?'음성 보기 ':'음성 가리기 ';return}
 if(g('[data-cv]')){cevapAc();return}
 if(b=g('[data-atl]')){if(tok&&tok.atla)tok.atla();return}
 if(g('[data-atla]')){if(tok&&tok.atla)tok.atla();return}
 if(b=g('[data-kay]')){T.benim(b.dataset.kay,b);return}
 if(g('[data-son]')){sonraki();return}
 if(g('[data-geri]')){sonraki(0,-1);return}
 if(b=g('[data-bs]')){basla(b.dataset.bs);return}
 if(b=g('[data-tk]')){const p=Object.keys(PB).find(p=>G(p).some(x=>x.id===b.dataset.tk));basla(p,b.dataset.tk);return}
 if(b=g('[data-yn]')){basla(b.dataset.yn+'1',0,1);return}
 if(g('[data-orn]')){yazCevap(F.g,body().querySelector('textarea').value.trim());return}
 if(g('[data-yz]')){yazma(F.g,F.v);return}
 if(b=g('[data-dr]')){const ok=b.dataset.dr==='1';yaz(ks(F.g)[0],ok);if(ok)A.gain(1);sonraki();return}
 if(g('[data-tkr]')){ac0();F.mk&&F.k==='L'?sL():konus(F.g);return}
 if(b=g('[data-dv]')){b.dataset.dv?basla(b.dataset.dv):alan(lv,F.k);return}
 if(b=g('[data-al]')){alan(lv,b.dataset.al);return}
 if(b=g('[data-mb]')){sinav(b.dataset.mb);return}
 if(g('[data-kal]')){$('hxPs').remove();return}
 if(g('[data-cik]')||g('[data-mg]')){mok(lv,F.mk);return}
 if(b=g('[data-rv]')){incele(b.dataset.rv);return}
 if(g('[data-rg]')){sus();sonucCiz(...F.dn);return}
 if(b=g('[data-ver]')){const n=F.k==='R'?Object.keys(F.c).length:6;if(F.k==='R'&&n<32&&!b.dataset.em){b.dataset.em=1;b.firstChild.textContent=`${32-n}문제가 남았어요. 그래도 내기 `;return}ver()}});
// 화면을 떠나면 듣기와 말하기를 멈추고, 돌아오면 그 문제부터 다시
document.addEventListener('visibilitychange',()=>{if($('hskx').hidden||!F)return;if(document.hidden){const m=F.mk&&!F.bt&&'LS'.includes(F.k||'x'),k=!F.mk&&F.g&&F.g.p[0]==='S'&&tok&&tok.on&&$('hxSn');if(m||k){if(tok)tok.dur();sus();T.mikKapat();F.dur=1}else sus()}else if(F.dur){F.dur=0;body().insertAdjacentHTML('beforeend',`<div class="tsps" id="hxPs"><div class="tskart c"><h3>잠깐 멈췄어요</h3><p>이 문제부터 다시 이어서 해요.</p><button class="primary" type="button" data-tkr="1">이어서 하기</button></div></div>`)}});

let cs=0;function css(){if(cs)return;cs=1;const s=document.createElement('style');s.textContent=`
#hxBody{display:flex;flex-direction:column;gap:12px;position:relative}#hxBody>*{flex:none}#hxQs,#hxAl,.hxgr,.hxbt{display:flex;flex-direction:column;gap:12px}
#hxBody .tskart h4{margin:0 0 6px}
.hxph{display:flex;gap:12px;align-items:center}.hxph>span{flex:none;width:40px;height:40px;border-radius:12px;background:#b3282d;color:#fff6dc;display:grid;place-items:center;font:900 19px Nunito,sans-serif}.hxph h3{margin:0;font-size:17px;text-align:left}.hxph p{margin:2px 0 0;font-size:13.5px;color:var(--muted);word-break:keep-all;text-align:left}
.hxbar{height:8px;border-radius:9px;background:#f3e6da;overflow:hidden}.hxbar i{display:block;height:100%;background:#2f9e62;border-radius:9px}
.hxp details summary{cursor:pointer;font-weight:700;font-size:14px;color:var(--muted);min-height:36px;display:flex;align-items:center}.hxch{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:7px}.hxch button{min-height:44px;border:2px solid var(--line);border-radius:13px;background:#fffaf5;font:800 14px Nunito,"Noto Sans KR",sans-serif;color:var(--ink);cursor:pointer;padding:0 4px}.hxch .ok{background:#e6f4ea;border-color:#8fcbA5;color:#21683f}.hxch .t{background:#ffc933;border-color:#e0a800;color:#4a3000}
#hxBody .primary small{font-weight:700;opacity:.85;margin-left:4px}
.hxyn{border:2px solid #e0a800;background:#fff3cf;color:#4a3000;border-radius:18px;padding:13px 16px;text-align:left;font:inherit;cursor:pointer}.hxyn b{display:block;font-size:16.5px}.hxyn small{font-size:13.5px}
.hxses{display:flex!important;flex-direction:row!important;align-items:center;gap:12px}.hxses>div{flex:1;min-width:0;text-align:left}.hxses b{display:block;font-size:16px;word-break:keep-all}.hxses small{font-size:13px;color:var(--muted)}.hxses .secondary{width:auto;min-height:44px;padding:0 14px;font-size:14px;margin:0;flex:none}.hxpl{flex:none;width:54px;height:54px;border:0;border-radius:50%;background:#b3282d;color:#fff6dc;display:grid;place-items:center;cursor:pointer}.hxpl svg{width:28px;height:28px}.cal .hxpl:not(.dur){animation:hxn 1.1s ease-in-out infinite}@keyframes hxn{50%{transform:scale(1.07)}}
.hxyz{font:500 18px/1.85 "Noto Sans SC","PingFang SC",sans-serif;text-align:left}.hxyz p{margin:0}.hxyz u{text-decoration:none;color:#b3282d;font-weight:800}
.hxsr{position:relative;background:#fff;border:1.5px solid var(--line);border-radius:20px;padding:16px 14px 14px}.hxn{display:inline-block;font:900 14px Nunito,sans-serif;color:#b3282d;background:#fdeceb;border-radius:9px;padding:3px 10px;margin-bottom:6px}.hxq{margin:0 0 10px;font:700 18px/1.6 "Noto Sans SC","PingFang SC","Noto Sans KR",sans-serif}.hxq.so{color:var(--muted);font-size:15.5px}.hxq u{text-decoration:none;border-bottom:2.5px solid #b3282d}.hxko{margin:-4px 0 10px;font-size:14.5px;line-height:1.6;color:var(--muted);word-break:keep-all}.hxko i{display:block;font-style:normal;color:#b8402f}
.hxo{display:grid;gap:8px}.hxo.kis{grid-template-columns:repeat(auto-fit,minmax(104px,1fr))}.hxo button{display:flex;align-items:center;gap:10px;min-height:50px;text-align:left;border:2px solid var(--line);border-radius:15px;background:#fffaf5;color:var(--ink);font:inherit;padding:8px 12px;cursor:pointer}.hxo button em{flex:none;font:900 14px Nunito,sans-serif;font-style:normal;color:#b8402f}.hxo button b{display:block;font:600 17px/1.45 "Noto Sans SC","PingFang SC",sans-serif}.hxo button small{display:block;font-size:13px;line-height:1.45;color:var(--muted);word-break:keep-all}.hxo button[aria-pressed=true]{border-color:#b3282d;background:#fdeceb}.hxo .dog,.hxo .dog[aria-pressed=true]{border-color:#2f9e62;background:#e6f4ea}.hxo .yan,.hxo .yan[aria-pressed=true]{border-color:#e0a800;background:#fff3cf}.hxo button:disabled{opacity:1;cursor:default}
.hxw{margin-top:10px;border-radius:14px;background:#fff3cf;color:#4a3000;padding:11px 14px;font-size:14.5px;line-height:1.6;word-break:keep-all}.hxw.ok{background:#e6f4ea;color:#1f4d31}.hxw p{margin:2px 0 0}
#hxPs{position:fixed;inset:0;z-index:50}#hxBody svg{display:block}
.hxnav{position:sticky;bottom:0;z-index:3;display:grid;grid-template-columns:1fr 1.6fr;gap:8px;padding:7px;margin-top:auto;background:#fff;border:1.5px solid var(--line);border-radius:22px;box-shadow:0 -4px 16px #5a1a1a1a}.hxnav button{margin:0;min-height:50px}.hxnav button:disabled{opacity:.45}.hxmb{margin:0}#hxBody .secondary small{font-weight:600;opacity:.8;margin-left:4px}.hxnk .hxl small{display:none}#hxBody [hidden]{display:none!important}.hxkel h4 small{font-weight:600;color:var(--muted);font-size:13px;margin-left:4px}.hxkel>div{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:8px}.hxkel button{text-align:left;border:1.5px solid var(--line);border-radius:14px;background:#fffaf5;color:var(--ink);font:inherit;padding:9px 12px;cursor:pointer}.hxkel button:active{background:#fdeceb}.hxkel b{display:block;font:700 18px/1.35 "Noto Sans SC","PingFang SC",sans-serif}.hxkel i{display:block;font-style:normal;font-size:13.5px;color:#b8402f}.hxkel button small{display:block;font-size:13.5px;line-height:1.4;color:var(--muted);word-break:keep-all}
mark{background:#fde2a8;color:#4a3000;border-radius:5px;padding:0 4px}
.hxmt{display:grid;gap:12px}.hxl{display:flex;gap:10px;text-align:left}.hxl em{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:800 13px "Noto Sans KR",sans-serif;font-style:normal}.kf em{background:#fbd9d6;color:#8f1f26}.km em{background:#d6e6f7;color:#1e4b7a}.hxl b{display:block;font:600 17.5px/1.65 "Noto Sans SC","PingFang SC",sans-serif}.hxl i{display:block;font-style:normal;font-size:14px;line-height:1.55;color:#b8402f}.hxl small{display:block;font-size:14px;line-height:1.6;color:var(--muted);word-break:keep-all}
.hxip{margin:0;font-size:14px;color:var(--muted);text-align:center;word-break:keep-all}
.hxs{position:relative;display:block;width:100%;text-align:left;border:0;border-top:1.5px solid var(--line);background:none;color:var(--ink);font:inherit;padding:11px 40px 11px 0;cursor:pointer}.hxs:first-of-type{border-top:0}.hxs b{display:block;font:600 17.5px/1.6 "Noto Sans SC","PingFang SC",sans-serif}.hxs i{display:block;font-style:normal;font-size:14px;line-height:1.5;color:#b8402f}.hxs small{display:block;font-size:14px;line-height:1.5;color:var(--muted);word-break:keep-all}.hxs .sp{position:absolute;right:4px;top:14px;color:#b3282d}.hxs .sp svg{width:22px;height:22px}
.hxwr textarea{width:100%;box-sizing:border-box;border:2px solid var(--line);border-radius:14px;background:#fffaf5;color:var(--ink);font:500 18px/1.7 "Noto Sans SC","PingFang SC","Noto Sans KR",sans-serif;padding:10px 12px;resize:vertical}.hxwr textarea:focus{outline:0;border-color:#b3282d}.hxwr .hxn{justify-self:start;align-self:flex-start}.hxkl{margin:0;text-align:center}.hxkl b{display:inline-block;font:800 24px/1.3 "Noto Sans SC",sans-serif;color:#b3282d}.hxsy{margin:0;text-align:right;font-weight:700;font-size:14px;color:var(--muted)}.hxben{margin:0;font:500 17.5px/1.75 "Noto Sans SC","PingFang SC","Noto Sans KR",sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
.hxih{display:grid;gap:7px}.hxih span{font-size:14.5px;word-break:keep-all}.hxih b{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#fdeceb;color:#b3282d;font-size:13px;margin-right:8px}
.hx3{display:grid;grid-template-columns:1fr 1fr;gap:4px;border-radius:20px;overflow:hidden;background:#c99a5a;max-width:560px;width:100%;margin:0 auto}.hx3>div{position:relative}.hx3>div:first-child{grid-column:1/-1;background:#fffaf5}.hx3>div:first-child svg{width:60%;margin:0 auto}.hx3 svg{display:block;width:100%;height:auto}.hx3 i{position:absolute;left:7px;top:7px;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#b3282d;color:#fff6dc;font:900 13px Nunito,sans-serif;font-style:normal}
.hxsn{font:900 44px/1.1 Nunito,sans-serif;color:#b3282d;min-height:48px;display:block}.hxsn svg{width:42px;height:42px}
.hxbl{display:flex;align-items:center;gap:12px;border:2px solid var(--line);background:#fff;color:var(--ink);border-radius:20px;padding:14px 16px;font:inherit;text-align:left;cursor:pointer;min-height:70px}.hxbl .tx{flex:1}.hxbl b{display:block;font-size:18px}.hxbl b i{font-style:normal;font-size:14px;color:#b8402f}.hxbl small{font-size:13.5px;color:var(--muted)}.hxbl em{font-style:normal;font-weight:800;font-size:14px;border-radius:30px;padding:7px 14px;background:#b3282d;color:#fff6dc}.hxbl em.ok{background:#e6f4ea;color:#21683f}
.hxbk{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:12px;font:700 17px "Noto Sans SC",sans-serif}.hxbk span{padding:2px 8px}
`;document.head.appendChild(s)}
return{alan,mok,var:var_,kart:k=>kart(k),sekme,css,get F(){return F}}};
