/* HSK·TSC 탭 위쪽 네 칸(일정 및 소개 / 단어 / 부분별 연습 / 모의시험)과 시험 일정.
   app.js renderTab('hsk'), tsc.js panel이 SNV.sekme로 칸을, SNV.hsk()·SNV.tsc()로 일정을 그림.
   날짜: 2026-12-30에 공식 일정표를 그대로 옮김. HSK는 HSK시험센터 공지(2026-10-29, hsk-korea.co.kr), TSC는 m.ybmtsc.co.kr 시험일정.
   새 날짜는 아래 표에 더하면 다음 시험과 남은 날이 저절로 바뀜. */
window.SNV=(()=>{
const HSK=/* 시험일, 접수 시작, 지필 마감, IBT 마감, 지필 성적, IBT 성적 */[
 ['2027-01-09','2026-11-26','2026-12-13','2026-12-30','2027-02-19','2027-01-25'],
 ['2027-02-21','2027-01-08','2027-01-25','2027-02-11','2027-03-22','2027-03-08'],
 ['2027-03-14','2027-01-29','2027-02-15','2027-03-04','2027-04-16','2027-03-29'],
 ['2027-04-10','2027-02-25','2027-03-14','2027-03-31','2027-05-17','2027-04-26'],
 ['2027-05-16','2027-04-02','2027-04-19','2027-05-06','2027-06-16','2027-05-31'],
 ['2027-06-26','2027-05-13','2027-05-30','2027-06-16','2027-07-26','2027-07-12'],
 ['2027-07-18','2027-06-04','2027-06-21','2027-07-08','2027-08-18','2027-08-02'],
 ['2027-08-21','2027-07-08','2027-07-25','2027-08-11','2027-09-21','2027-09-06'],
 ['2027-09-26','2027-08-13','2027-08-30','2027-09-16','2027-11-02','2027-10-18'],
 ['2027-10-16','2027-09-02','2027-09-19','2027-10-06','2027-11-16','2027-11-01'],
 ['2027-11-07','2027-09-24','2027-10-11','2027-10-28','2027-12-07','2027-11-22'],
 ['2027-12-11','2027-10-28','2027-11-14','2027-12-01','2028-01-14','2027-12-27']],
 HSK79=/* 시험일, 접수 시작, 마감, 성적 */[
 ['2027-05-23','2027-04-05','2027-05-09','2027-06-23'],
 ['2027-11-20','2027-10-03','2027-11-06','2027-12-20']],
 TSC=/* 시험일, 접수 시작, 마감, 성적 */[
 ['2027-01-23','2026-12-14','2027-01-21','2027-02-03'],
 ['2027-02-27','2027-01-11','2027-02-25','2027-03-10'],
 ['2027-03-27','2027-02-15','2027-03-25','2027-04-07'],
 ['2027-04-24','2027-03-15','2027-04-22','2027-05-05'],
 ['2027-05-22','2027-04-12','2027-05-20','2027-06-02'],
 ['2027-06-19','2027-05-10','2027-06-17','2027-06-30'],
 ['2027-07-24','2027-06-14','2027-07-22','2027-08-04'],
 ['2027-08-28','2027-07-19','2027-08-26','2027-09-08'],
 ['2027-09-25','2027-08-09','2027-09-23','2027-10-06'],
 ['2027-10-23','2027-09-06','2027-10-21','2027-11-03'],
 ['2027-11-20','2027-10-11','2027-11-18','2027-12-01'],
 ['2027-12-18','2027-11-08','2027-12-16','2027-12-29']];
const U=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)},bugun=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())},kal=s=>Math.round((U(s)-bugun())/864e5);
const G=s=>'일월화수목금토'[new Date(U(s)).getUTCDay()],md=s=>{const[,m,d]=s.split('-').map(Number);return`${m}월 ${d}일`},tam=s=>`${s.slice(0,4)}년 ${md(s)} (${G(s)})`;
const bitis=(ad,s)=>{if(!s)return'';const k=kal(s);return`<span class="${k<0?'yk':k<8?'yk2':''}">${ad} ${k<0?'접수 끝':`~${md(s)}${k===0?' · 오늘까지':''}`}</span>`};
const yy=(s,b)=>(s.slice(0,4)===b.slice(0,4)?'':s.slice(0,4)+'년 ')+md(s),bas0=(b,x)=>kal(b)>0?`접수 시작 ${yy(b,x)}`:'';
const bas=(ad,s,alt)=>s?`<div class="snh"><div><small>다음 시험</small><b>${ad}</b><span>${tam(s)}</span>${alt?`<em>${alt}</em>`:''}</div><i>${kal(s)?`<b>${kal(s)}</b>일 남음`:'<b>오늘</b>힘내요!'}</i></div>`:`<div class="snh"><div><small>다음 시험</small><b>${ad}</b><span>새 날짜는 공식 사이트에서 확인해요</span></div></div>`;
const link=(u,t)=>`<a class="snl" href="${u}" target="_blank" rel="noopener">${t} ›</a>`,ilk=L=>L.find(x=>kal(x[0])>=0);
const kat=R=>`<div class="snt">${R.slice(0,3).join('')}</div>${R.length>3?`<details class="snd"><summary>나머지 ${R.length-3}번 모두 보기</summary><div class="snt">${R.slice(3).join('')}</div></details>`:''}`;
const AD=[['t','일정 및 소개'],['w','단어'],['b','부분별 연습'],['m','모의시험']];
function css(){if(document.getElementById('snCss'))return;const s=document.createElement('style');s.id='snCss';s.textContent=`
.sntb{display:flex;gap:2px;background:#fbe4dc;border-radius:18px;padding:5px}.sntb button{flex:1 1 auto;border:0;background:none;border-radius:14px;min-height:46px;padding:0 4px;font:800 14.5px Nunito,"Noto Sans KR",sans-serif;color:var(--muted);cursor:pointer;white-space:nowrap}.sntb button[aria-selected=true]{background:#fff;color:#b3282d;box-shadow:0 1px 5px #0002}
.snh{display:flex;align-items:center;gap:12px;background:#b3282d;color:#fff6dc;border-radius:24px;padding:16px 14px 16px 18px}.snh>div{flex:1;min-width:0;display:grid;gap:3px}.snh small{font-size:13px;opacity:.9}.snh>div>b{font:900 23px/1.25 Nunito,"Noto Sans KR",sans-serif}.snh>div>span{font-weight:800;font-size:15px}.snh em{font-style:normal;font-size:13px;line-height:1.45;opacity:.95;word-break:keep-all}.snh>i{flex:none;display:grid;justify-items:center;min-width:72px;box-sizing:border-box;padding:9px 10px;border-radius:18px;background:#fffdf8;color:#b3282d;font:800 13px "Noto Sans KR",sans-serif}.snh>i b{font:900 29px/1.1 Nunito,"Noto Sans KR",sans-serif}
.snt{background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:2px 16px}.snt>div{display:grid;grid-template-columns:90px 1fr;gap:8px;align-items:center;padding:11px 0;border-top:1.5px solid var(--line)}.snt>div:first-child{border-top:0}.snt b{font:800 15.5px/1.3 Nunito,"Noto Sans KR",sans-serif}.snt b i{font-style:normal;font-size:13px;font-weight:700;color:var(--muted)}.snt p{margin:0;display:flex;flex-wrap:wrap;gap:2px 10px;font-size:13.5px;line-height:1.5;color:var(--ink);word-break:keep-all}.snt p .yk{color:var(--muted)}.snt p .yk2{color:#b3282d;font-weight:800}.snt p small{flex-basis:100%;font-size:12.5px;color:var(--muted)}.snt .on b{color:#b3282d}
.snl{display:grid;place-items:center;min-height:50px;border-radius:16px;background:#fdeee8;color:#b3282d;font:800 15px "Noto Sans KR",sans-serif;text-decoration:none}.snls{display:grid;gap:8px}.snt .dr b{color:#b3282d}.snd{margin:-4px 0 0}.snd summary{display:grid;place-items:center;min-height:46px;border-radius:16px;background:#fdeee8;color:#b3282d;font:800 14.5px "Noto Sans KR",sans-serif;cursor:pointer;list-style:none}.snd summary::-webkit-details-marker{display:none}.snd[open] summary{margin-bottom:10px}.snp{background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:16px}.snp h3{margin:0 0 6px;font-size:18px;line-height:1.4;word-break:keep-all}.snp p{margin:0;font-size:14.5px;line-height:1.65;word-break:keep-all}.sny{display:grid;gap:8px}.sny button{display:flex;align-items:center;gap:12px;width:100%;min-height:62px;padding:8px 14px;border:1.5px solid var(--line);border-radius:18px;background:#fff;color:var(--ink);font:inherit;text-align:left;cursor:pointer}.sny i{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#b3282d;color:#fff6dc;font:900 16px/1 Nunito,sans-serif}.sny span{flex:1;min-width:0}.sny b{display:block;font-size:16px}.sny small{display:block;font-size:13px;line-height:1.45;color:var(--muted);word-break:keep-all}.sny em{font-style:normal;font-size:20px;color:#b3282d}.snls.i{grid-template-columns:1fr 1fr}`;document.head.appendChild(s)}
const sekme=on=>{css();return`<div class="sntb" role="tablist">${AD.map(x=>`<button type="button" role="tab" data-sn="${x[0]}" aria-selected="${x[0]===on}">${x[1]}</button>`).join('')}</div>`};
// 시험 소개와 활용. 2026-12-30에 두 공식 사이트의 안내를 읽고 우리말로 새로 씀 (문항·시간·응시료는 IBT 기준)
const HK=[['1급','내 소개와 가족, 시간을 짧게 말해요',40,35,'3만 5천'],['2급','익숙한 일로 간단한 대화를 나눠요',60,55,'5만'],['3급','내 경험과 생각을 설명해요',70,78,'7만',15],['4급','여러 주제로 막힘없이 이야기해요',70,80,'9만',20],['5급','폭넓은 글을 읽고 의견을 조리 있게 써요',72,105,'11만',23],['6급','복잡한 내용도 말과 글로 풀어내요',82,120,'13만',23]];
const sat=(b,p,k)=>`<div${k?` class="${k}"`:''}><b>${b}</b><p>${p}</p></div>`,kutu=R=>`<div class="snt">${R.join('')}</div>`,baslik=t=>`<p class="tssec">${t}</p>`;
const yol=(w,b,m)=>baslik('덩이로 이렇게 준비해요')+`<div class="sny">${[['w','단어',w],['b','부분별 연습',b],['m','모의시험',m]].map((x,i)=>`<button type="button" data-sn="${x[0]}"><i>${i+1}</i><span><b>${x[1]}</b><small>${x[2]}</small></span><em>›</em></button>`).join('')}</div>`;
const tanH=()=>baslik('HSK는 어떤 시험이에요?')+`<div class="snp"><h3>중국어 실력을 두루 보는 국제 시험</h3><p>중국어가 모국어가 아닌 사람을 위한 시험이에요. <b>듣기, 독해, 쓰기, 말하기</b>를 두루 봐요. 2026년 12월부터 새 HSK 3.0으로 바뀌면서 3급부터 급수마다 말하기 시험이 생겼어요.</p></div>`
 +kutu([sat('보는 영역','1급은 듣기와 독해, 2급은 쓰기까지, 3~6급은 말하기까지 봐요'),sat('보는 방법','지필(종이)과 IBT(컴퓨터) 가운데 골라요. 성적의 효력은 같아요'),sat('말하기','3급부터 급수마다 그 급수에 맞는 말하기 시험이 있어요. 듣고 따라 말하고, 그림을 보고 말하고, 질문에 대답해요'),sat('말하기 접수','새 HSK 3.0으로 옮겨 가는 때라 2027년 2월 시험까지는 HSK와 말하기(HSKK)를 따로 접수해요. 둘 다 보려면 각각 신청해요. 3월 시험부터는 접수 안내를 먼저 확인해요'),sat('합격','1급은 200점 중 120점, 2~6급은 300점 중 180점 이상이면 합격이에요. 5·6급은 180점보다 높은 점수를 바라는 학교와 회사도 있어요'),sat('성적','시험 본 날부터 2년 동안 쓸 수 있어요')])
 +baslik('급수별로 보기 · IBT 기준')+kutu(HK.map(x=>sat(x[0],`${x[1]}<small>${x[2]}문항 · ${x[3]}분 · ${x[4]} 원${x[5]?`<br>말하기 약 ${x[5]}분`:''}</small>`,'dr')))
 +baslik('이럴 때 써요')+kutu([sat('학교','국내외 대학 입학, 수업 면제, 학점 인정의 기준이 돼요'),sat('회사','채용과 승진을 평가할 때 참고해요'),sat('나','지금 실력을 확인하고 다음 목표를 정해요')])+`<p class="tsnot">학교와 회사마다 요구하는 급수가 달라요. 낼 곳의 안내를 먼저 확인해요.</p>`
 +yol('짝꿍어휘와 함께 덩어리로 익혀요','한 부분씩 풀고 풀이를 바로 봐요','시험과 같은 시간으로 풀어 봐요');
const tanT=()=>baslik('TSC는 어떤 시험이에요?')+`<div class="snp"><h3>실제로 말할 수 있는지 보는 시험</h3><p>예전 중국어 시험은 듣기, 독해, 쓰기가 중심이라 점수가 높아도 <b>실제로 말을 잘하는지</b>는 알기 어려웠어요. 일상과 일터에서 통하는 말하기 실력을 알고 싶다는 회사와 학습자의 요구가 커지면서 TSC가 생겼어요.</p><p style="margin-top:8px">컴퓨터 앞에서 헤드셋으로 질문을 듣고, 마이크에 대고 대답해요. 앞쪽은 쉽고 뒤로 갈수록 조금씩 어려워져요.</p></div>`
 +kutu([sat('구성','1~7부, 모두 26문항이에요'),sat('시간','약 50분이에요. 안내 20분, 시험 30분이고 쉬는 시간은 없어요'),sat('결과','1급부터 10급까지 나와요. 문법, 어휘, 발음, 유창성도 알려 줘요'),sat('응시료','8만 4천 원'),sat('성적','시험 본 날부터 2년 동안 쓸 수 있어요'),sat('준비물','신분증을 꼭 챙겨요. 중고등학생은 학생증도 되고, 초등학생은 여권이나 청소년증을 준비해요')])
 +baslik('이럴 때 써요')+kutu([sat('회사','삼성, LG, 포스코, CJ 같은 회사와 여러 기관에서 활용해요'),sat('학교','성균관대, 한국외대를 비롯한 여러 대학에서도 활용해요'),sat('나','내 말하기의 강점과 더 연습할 곳을 찾아요')])+`<p class="tsnot">회사와 학교마다 쓰는 방법과 급수가 달라요. 낼 곳의 안내를 먼저 확인해요.</p>`
 +yol('답안에 나오는 짝꿍 표현을 입에 붙여요','소리 내어 말하고 내 목소리를 들어 봐요','시험과 같은 차례로 이어서 말해요');
function hsk(){const n=ilk(HSK),L=HSK.filter(x=>kal(x[0])>=0),Y=HSK79.filter(x=>kal(x[0])>=0);
 return bas('HSK 1~6급',n&&n[0])+(L.length?`<p class="tssec">${L[0][0].slice(0,4)}년 HSK 1~6급</p>${kat(L.map(x=>`<div class="${x===n?'on':''}"><b>${md(x[0])} <i>${G(x[0])}</i></b><p>${bitis('지필',x[2])}${bitis('IBT',x[3])}${bas0(x[1],x[0])?`<small>${bas0(x[1],x[0])}</small>`:''}<small>성적 IBT ${yy(x[5],x[0])}, 지필 ${yy(x[4],x[0])}</small></p></div>`))}`:'')
 +(Y.length?`<p class="tssec">HSK 7~9급</p><div class="snt">${Y.map(x=>`<div><b>${md(x[0])} <i>${G(x[0])}</i></b><p>${bitis('IBT',x[2])}${bas0(x[1],x[0])?`<small>${bas0(x[1],x[0])}</small>`:''}<small>성적 ${yy(x[3],x[0])}</small></p></div>`).join('')}</div>`:'')
 +tanH()+`<p class="tssec">접수와 고사장</p><div class="snls i">${link('https://www.hsk.or.kr/','HSK한국사무국')}${link('https://www.hsk-korea.co.kr/','HSK시험센터')}</div><p class="tsnot">날짜 옆은 접수 마감일이에요. 지필은 종이로, IBT는 컴퓨터로 보는 시험이에요. HSK시험센터의 2027년 일정이에요. 고사장마다 여는 급수가 다를 수 있으니 접수하기 전에 공식 사이트에서 한 번 더 확인해요.</p>`}
function tsc(){const n=ilk(TSC),L=TSC.filter(x=>kal(x[0])>=0);return bas('TSC 정기시험',n&&n[0],n&&'오전 10시 30분')
 +(L.length?`<p class="tssec">2027년 TSC</p>${kat(L.map(x=>`<div class="${x===n?'on':''}"><b>${md(x[0])} <i>${G(x[0])}</i></b><p>${bitis('접수',x[2]).replace('접수 접수','접수')}${bas0(x[1],x[0])?`<small>${bas0(x[1],x[0])}</small>`:''}<small>성적 ${yy(x[3],x[0])}</small></p></div>`))}`:'')
 +tanT()+`<p class="tssec">접수와 시험 센터</p><div class="snls">${link('https://m.ybmtsc.co.kr/receipt/examSchList.php','TSC 공식 사이트')}</div><p class="tsnot">접수는 시작하는 날 오전 10시부터 마감하는 날 밤 11시 59분까지예요. 성적은 낮 12시에 나와요. 일정은 주관사 사정으로 바뀔 수 있으니 접수하기 전에 한 번 더 확인해요.</p>`}
return{sekme,hsk,tsc}})();
