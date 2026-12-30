/* HSK·TSC 탭 위쪽 네 칸(일정 / 단어 / 부분별 연습 / 모의시험)과 시험 일정.
   app.js renderTab('hsk'), tsc.js panel이 SNV.sekme로 칸을, SNV.hsk()·SNV.tsc()로 일정을 그림.
   날짜 확인: 2026-12-30. HSK는 CTI 2027년 일정(chinesetest.cn)과 HSK시험센터(hsk-korea.co.kr), TSC는 YBM 발표.
   새 날짜는 아래 표에 더하면 다음 시험과 남은 날이 저절로 바뀜. */
window.SNV=(()=>{
const HSK=[// 시험일, 지필 접수 마감, IBT 접수 마감, 덧붙일 말
 ['2027-01-09','2026-12-13','2026-12-30'],['2027-02-21','2027-01-25','','접수 1월 8일부터'],['2027-03-14','2027-02-15','2027-03-04'],['2027-04-10','2027-03-14','2027-03-31'],
 ['2027-05-16','2027-04-19','2027-05-06'],['2027-06-26','2027-05-30','2027-06-16'],['2027-07-18','2027-06-21','2027-07-08'],['2027-08-21','2027-07-25','2027-08-11'],
 ['2027-09-12','2027-08-16','2027-09-02','한국 날짜는 꼭 확인해요'],['2027-10-16','2027-09-19','2027-10-06'],['2027-11-07','2027-10-11','2027-10-28'],['2027-12-11','2027-11-14','2027-12-01']],
 HSK79=['2027-05-23','2027-11-20'],
 TSC=[// 시험일, 접수 마감, 성적 발표
 ['2027-01-23','2027-01-21','2027-02-03']];
const U=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)},bugun=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())},kal=s=>Math.round((U(s)-bugun())/864e5);
const G=s=>'일월화수목금토'[new Date(U(s)).getUTCDay()],md=s=>{const[,m,d]=s.split('-').map(Number);return`${m}월 ${d}일`},tam=s=>`${s.slice(0,4)}년 ${md(s)} (${G(s)})`;
const bitis=(ad,s)=>{if(!s)return'';const k=kal(s);return`<span class="${k<0?'yk':k<8?'yk2':''}">${ad} ${k<0?'접수 끝':`~${md(s)}${k===0?' · 오늘까지':''}`}</span>`};
const bas=(ad,s,alt)=>s?`<div class="snh"><div><small>다음 시험</small><b>${ad}</b><span>${tam(s)}</span>${alt?`<em>${alt}</em>`:''}</div><i>${kal(s)?`<b>${kal(s)}</b>일 남음`:'<b>오늘</b>힘내요!'}</i></div>`:`<div class="snh"><div><small>다음 시험</small><b>${ad}</b><span>새 날짜는 공식 사이트에서 확인해요</span></div></div>`;
const link=(u,t)=>`<a class="snl" href="${u}" target="_blank" rel="noopener">${t} ›</a>`,ilk=L=>L.find(x=>kal(x[0])>=0);
const AD=[['t','일정'],['w','단어'],['b','부분별 연습'],['m','모의시험']];
function css(){if(document.getElementById('snCss'))return;const s=document.createElement('style');s.id='snCss';s.textContent=`
.sntb{display:grid;grid-template-columns:3fr 3fr 5fr 4fr;gap:3px;background:#fbe4dc;border-radius:18px;padding:5px}.sntb button{border:0;background:none;border-radius:14px;min-height:46px;padding:0 2px;font:800 15px Nunito,"Noto Sans KR",sans-serif;color:var(--muted);cursor:pointer;white-space:nowrap}.sntb button[aria-selected=true]{background:#fff;color:#b3282d;box-shadow:0 1px 5px #0002}
.snh{display:flex;align-items:center;gap:12px;background:#b3282d;color:#fff6dc;border-radius:24px;padding:16px 14px 16px 18px}.snh>div{flex:1;min-width:0;display:grid;gap:3px}.snh small{font-size:13px;opacity:.9}.snh>div>b{font:900 23px/1.25 Nunito,"Noto Sans KR",sans-serif}.snh>div>span{font-weight:800;font-size:15px}.snh em{font-style:normal;font-size:13px;line-height:1.45;opacity:.95;word-break:keep-all}.snh>i{flex:none;display:grid;justify-items:center;min-width:72px;box-sizing:border-box;padding:9px 10px;border-radius:18px;background:#fffdf8;color:#b3282d;font:800 13px "Noto Sans KR",sans-serif}.snh>i b{font:900 29px/1.1 Nunito,"Noto Sans KR",sans-serif}
.snt{background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:2px 16px}.snt>div{display:grid;grid-template-columns:104px 1fr;gap:10px;align-items:center;padding:11px 0;border-top:1.5px solid var(--line)}.snt>div:first-child{border-top:0}.snt b{font:800 15.5px/1.3 Nunito,"Noto Sans KR",sans-serif}.snt b i{font-style:normal;font-size:13px;font-weight:700;color:var(--muted)}.snt p{margin:0;display:flex;flex-wrap:wrap;gap:2px 10px;font-size:13.5px;line-height:1.5;color:var(--ink);word-break:keep-all}.snt p .yk{color:var(--muted)}.snt p .yk2{color:#b3282d;font-weight:800}.snt p small{flex-basis:100%;font-size:12.5px;color:var(--muted)}.snt .on b{color:#b3282d}
.snl{display:grid;place-items:center;min-height:50px;border-radius:16px;background:#fdeee8;color:#b3282d;font:800 15px "Noto Sans KR",sans-serif;text-decoration:none}.snls{display:grid;gap:8px}.snls.i{grid-template-columns:1fr 1fr}`;document.head.appendChild(s)}
const sekme=on=>{css();return`<div class="sntb" role="tablist">${AD.map(x=>`<button type="button" role="tab" data-sn="${x[0]}" aria-selected="${x[0]===on}">${x[1]}</button>`).join('')}</div>`};
function hsk(){const n=ilk(HSK),L=HSK.filter(x=>kal(x[0])>=0),Y=HSK79.filter(x=>kal(x)>=0);
 return bas('HSK 1~6급',n&&n[0])+(L.length?`<p class="tssec">${L[0][0].slice(0,4)}년 HSK 1~6급</p><div class="snt">${L.map(x=>`<div class="${x===n?'on':''}"><b>${md(x[0])} <i>${G(x[0])}</i></b><p>${bitis('지필',x[1])}${bitis('IBT',x[2])}${x[3]?`<small>${x[3]}</small>`:''}</p></div>`).join('')}</div>`:'')
 +(Y.length?`<p class="tssec">HSK 7~9급</p><div class="snt">${Y.map(x=>`<div><b>${md(x)} <i>${G(x)}</i></b><p>IBT로만 봐요</p></div>`).join('')}</div>`:'')
 +`<p class="tssec">접수와 고사장</p><div class="snls i">${link('https://www.hsk.or.kr/','HSK한국사무국')}${link('https://www.hsk-korea.co.kr/','HSK시험센터')}</div><p class="tsnot">날짜 옆은 접수 마감일이에요. 지필은 종이로, IBT는 컴퓨터로 보는 시험이에요. 고사장마다 여는 회차와 급수, 마감일이 다를 수 있으니 접수하기 전에 공식 사이트에서 꼭 확인해요. (2026년 12월 30일에 확인한 일정)</p>`}
function tsc(){const n=ilk(TSC);return bas('TSC 정기시험',n&&n[0])+(n?`<p class="tssec">이번 시험</p><div class="snt"><div><b>접수</b><p>${bitis('',n[1]).replace('~','')}${kal(n[1])>=0?'<span>밤 11시 59분까지</span>':''}</p></div><div><b>시험</b><p>${md(n[0])} ${G(n[0])}요일</p></div><div><b>성적 발표</b><p>${md(n[2])} ${G(n[2])}요일</p></div></div>`:'')
 +`<p class="tssec">2027년 TSC</p><div class="snt"><div><b>횟수</b><p>한 달에 한 번, 모두 열두 번</p></div><div><b>성적</b><p>시험을 보고 11일 뒤에 나와요</p></div></div><div class="snls">${link('https://www.ybmtsc.co.kr/','TSC 공식 사이트에서 날짜 보기')}</div><p class="tsnot">2월부터의 시험 날짜와 접수 기간은 공식 사이트에서 꼭 확인해요. (2026년 12월 30일에 확인한 일정)</p>`}
return{sekme,hsk,tsc}})();
