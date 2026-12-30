/* 배우기: 성조 표기법(그림 한 장)과 발음 사전(소리가 여러 개인 글자)
   app.js 가 window.PRONX(api) 로 엶. 화면은 #hangul, 게임은 병음 코스(sori.js)의 것을 함께 씀. 글자 자료는 data/duoyin.js */
window.PRONX=function(A){'use strict';
const {$,esc,SPK,KR}=A,R='#d8402f',I='#33272a',TC=['#d8402f','#d07c10','#3f8a5a','#2f6fb5','#7d7278'];
const kr='font-family="Noto Sans KR,sans-serif"',py='font-family="Nunito,sans-serif"',cn='font-family="Noto Sans SC,sans-serif" lang="zh-CN"';
const T=(x,y,s,z,c,f,a)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="900" fill="${c||I}" text-anchor="${a||'middle'}" ${f||kr}>${s}</text>`,O='stroke="#4a2a24" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
// 소리 높낮이 모양 (1~4성, 경성)
const YOL=['M8 12H52','M10 36L50 10','M8 18Q22 44 32 38T52 12','M10 10L50 38','M30 25h.1'],kon=(k,c)=>`<svg viewBox="0 0 60 48" aria-hidden="true"><path d="${YOL[k]}" fill="none" stroke="${c||TC[k]}" stroke-width="${k===4?11:6.5}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ton=p=>{const n=p.normalize('NFD');return/\u0304/.test(n)?0:/\u0301/.test(n)?1:/\u030c/.test(n)?2:/\u0300/.test(n)?3:4};
// 부호가 붙은 글자만 붉게: hǎo → h<ǎ>o
const boya=(s,f)=>[...s].map(c=>/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/.test(c)?f(c):c).join(''),sv=s=>boya(s,c=>`<tspan fill="${R}">${c}</tspan>`),ht=s=>boya(s,c=>`<u>${c}</u>`);
let geri=null;

/* ===== 그림 ===== */
const kat=(x,y,w,c,s)=>`<g ${O}><path d="M${x-w/2+17} ${y+30}H${x+w/2-17}V${y+66}H${x-w/2+17}Z" fill="#fbeed2"/>${[0,1].map(i=>`<path d="M${x+(i?1:-1)*(w/2-27)} ${y+32}V${y+65}" stroke="${R}" stroke-width="5"/>`).join('')}<path d="M${x-w/2-8} ${y+28}Q${x-w/2+18} ${y+23} ${x-w/2+30} ${y}H${x+w/2-30}Q${x+w/2-18} ${y+23} ${x+w/2+8} ${y+28}Q${x+w/2+2} ${y+38} ${x+w/2-9} ${y+35}H${x-w/2+9}Q${x-w/2-2} ${y+38} ${x-w/2-8} ${y+28}Z" fill="${c}"/><path d="M${x-w/2+31} ${y+2}H${x+w/2-31}" stroke="#f2c14a" stroke-width="4"/></g>${T(x,y+60,s,31,I,py)}`;
const pano=(y,s,k)=>`<rect x="236" y="${y}" width="112" height="62" rx="14" fill="#fff" stroke="#e3c79a" stroke-width="2"/>${T(292,y+33,sv(s),32,I,py)}${T(292,y+53,k,13,'#7a5c4c')}`;
const buyuk=()=>`<svg viewBox="0 0 360 446" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="성조 부호 자리: a가 있으면 a, 없으면 o나 e, i와 u가 나란히 오면 뒤에 있는 글자">
<rect width="360" height="446" fill="#fff4df"/><path d="M0 0H360V46H0Z" fill="#b8242e"/>${T(180,31,'부호는 위층부터 찾아요',20,'#fff6dc')}
<path d="M0 306H360V326H0Z" fill="#e6b985"/><path d="M0 306H360" stroke="#a0302f" stroke-width="3"/>
<g transform="translate(118 84)">${KR.deo(1,38)}</g>
${kat(118,232,202,'#2f6fb5','i&#160; u&#160; ü')}${kat(118,156,156,'#3f8a5a','o&#160;&#160; e')}${kat(118,80,112,R,'a')}
${pano(78,'hǎo','a가 있으면 a')}${pano(154,'xiè','없으면 o, e')}${pano(230,'nǐ','없으면 i, u, ü')}
<rect x="12" y="338" width="336" height="96" rx="18" fill="#fff" stroke="#b8242e" stroke-width="2.600"/>${T(180,362,'i와 u가 나란히 오면 뒤에 앉아요',16.5,'#a8242a')}
${[[96,'i','u','jiǔ'],[264,'u','i','huí']].map(([x,a,b,w])=>`<g>${T(x-58,411,a,30,'#a3968f',py)}<path d="M${x-46} 402H${x-27}M${x-34} 395l7 7l-7 7" fill="none" stroke="#8a7f86" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>${T(x-11,411,b,30,R,py)}${T(x+43,413,sv(w),32,I,py)}</g>`).join('')}<path d="M180 380V422" stroke="#f0dcc4" stroke-width="2"/></svg>`;
const nokta=()=>`<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="i에 부호를 붙일 때는 점을 떼고, ü는 j q x y 뒤에서 점을 떼요"><rect width="360" height="150" fill="#fff4df"/>
<rect x="10" y="10" width="164" height="130" rx="18" fill="#fff" stroke="#e3c79a" stroke-width="2"/>${T(92,34,'점 대신 부호',15,'#a8242a')}${T(48,104,'i',62,I,py)}<path d="M38 52L58 72M58 52L38 72" stroke="${R}" stroke-width="4" stroke-linecap="round"/><path d="M72 88H98M90 80l9 8l-9 8" fill="none" stroke="#8a7f86" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${T(130,104,'ǐ',62,R,py)}${T(92,129,'nǐ · yī · shì',14,'#7a5c4c',py)}
<rect x="186" y="10" width="164" height="130" rx="18" fill="#fff" stroke="#e3c79a" stroke-width="2"/>${T(268,34,'j q x y 뒤에서는 점 떼기',13,'#a8242a')}${T(220,86,'q+ü',25,I,py)}<path d="M250 77H270M263 70l8 7l-8 7" fill="none" stroke="#8a7f86" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${T(308,86,sv('qù'),31,I,py)}${T(268,111,'n, l 뒤에서는 그대로',13,'#7a5c4c')}${T(268,131,'nǚ · lǜ',14,'#7a5c4c',py)}</svg>`;

function css(){if($('prCss'))return;const s=document.createElement('style');s.id='prCss';s.textContent=`
#hangul.prx #hTabs{display:none}.pxi{flex:none;border-radius:20px;overflow:hidden;box-shadow:0 0 0 2px #c99a5a;width:100%;max-width:520px;margin:2px auto;box-sizing:border-box}.pxi svg{display:block;width:100%;height:auto}
.pxh{margin:6px 0 -6px;font-size:18px}.pxp{margin:0;font-size:15px;line-height:1.55;word-break:keep-all}.pxp i,.pxd i{font-style:normal;color:#b8402f;font-weight:800;font-family:Nunito,sans-serif}
.px5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.px5 button{border:2px solid var(--line);background:#fffaf5;border-radius:14px;padding:6px 0 7px;font:inherit;color:var(--ink);cursor:pointer}.px5 svg{display:block;width:42px;height:34px;margin:0 auto}.px5 b{display:block;font:900 25px/1.1 Nunito,sans-serif}.px5 small{font-size:12.5px;font-weight:700}
.pxg{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:7px}.pxg button{border:2px solid var(--line);background:#fffaf5;border-radius:14px;padding:7px 2px;font:inherit;color:var(--ink);cursor:pointer;text-align:center;min-height:62px}.pxg b{display:block;font:900 22px/1.1 Nunito,sans-serif}.pxg small{font-size:13px;color:var(--muted);font-family:Nunito,"Noto Sans SC",sans-serif;font-weight:800}.pxg u,.pxd u{text-decoration:none;color:#d8402f}
.px5 .on,.pxg .on,.pxx .on{border-color:#d8402f;background:#fff0ea}
.pxc{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:7px;flex:none}.pxc button{border:2px solid var(--line);background:#fff;border-radius:14px;height:54px;font:800 26px/1 "Noto Sans SC",sans-serif;color:var(--ink);cursor:pointer;padding:0}.pxc [aria-pressed=true]{border-color:#b8242e;background:#b8242e;color:#fff6dc}
.pxd{flex:none;background:#fff;border:2px solid var(--line);border-radius:22px;padding:14px}.pxt{display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px;align-items:center;margin-bottom:4px}.pxt>b{font:800 68px/1.05 "Noto Sans SC",sans-serif}.pxt p{margin:0;font-size:15px;line-height:1.5;font-weight:700;word-break:keep-all}
.pxr{display:grid;grid-template-columns:62px minmax(0,1fr);gap:10px;padding:11px 0 3px;border-top:1.5px solid var(--line);margin-top:9px}.pxs{text-align:center}.pxs svg{display:block;width:44px;height:34px;margin:0 auto}.pxs b{font:900 20px/1.1 Nunito,sans-serif}.pxr>div>p{margin:0 0 6px;font-size:15px;font-weight:700;word-break:keep-all}
.pxx{display:flex;flex-wrap:wrap;gap:6px}.pxx button{border:2px solid var(--line);background:#fffaf5;border-radius:13px;padding:5px 10px;font:inherit;color:var(--ink);cursor:pointer;text-align:left;min-height:48px}.pxx b{font:800 19px "Noto Sans SC",sans-serif}.pxx b u{text-decoration:none;color:#d8402f}.pxx i{font:800 13.5px Nunito,sans-serif;margin-left:5px}.pxx small{display:block;font-size:12.5px;color:var(--muted)}
.srq .bg u{text-decoration:none;color:#d8402f}`;document.head.appendChild(s)}
const ac=(b,s)=>{css();KR.stop();KR.css();$('hTitle').textContent=b;$('hStars').innerHTML='';$('hSub').textContent=s;A.show('hangul');$('hangul').classList.add('prx');$('hTabs').innerHTML='';$('hList').scrollTop=0};

/* ===== 성조 표기법 ===== */
const HR=[['ā','1성','妈'],['á','2성','麻'],['ǎ','3성','马'],['à','4성','骂'],['a','경성','妈妈']],
 VW=[['hǎo','好'],['ài','爱'],['jiā','家'],['huā','花'],['xiǎo','小'],['kuài','快'],['zǒu','走'],['duō','多'],['bēi','杯'],['jiě','姐'],['xué','学'],['jiǔ','九'],['shuǐ','水'],['guì','贵']];
function yaz(){ac('성조 표기법','성조 부호를 어디에, 어떻게 적을까요?');
 $('hList').innerHTML=`<div class="pxi">${buyuk()}</div>
<h3 class="pxh">부호 모양이 소리 모양이에요</h3><div class="px5">${HR.map((h,i)=>`<button type="button" data-ps="${h[2]}" aria-label="${h[1]} 듣기">${kon(i)}<b lang="zh-Latn" style="color:${TC[i]}">${h[0]}</b><small>${h[1]}</small></button>`).join('')}</div><p class="pxp">경성은 가볍게 읽는 소리라서 부호를 적지 않아요.</p>
<h3 class="pxh">점은 이렇게 해요</h3><div class="pxi">${nokta()}</div>
<h3 class="pxh">눌러서 듣고 자리를 봐요</h3><div class="pxg">${VW.map(v=>`<button type="button" data-ps="${v[1]}"><b lang="zh-Latn">${ht(v[0])}</b><small lang="zh-CN">${v[1]}</small></button>`).join('')}</div>
<h3 class="pxh">적을 때와 읽을 때</h3><p class="pxp">3성이 이어져도 적을 때는 그대로 <i>nǐ hǎo</i>, 읽을 때만 <i>ní hǎo</i>예요. <span lang="zh-CN">不</span>와 <span lang="zh-CN">一</span>는 이 앱에서 바뀐 소리로 적어요: <i>bú shì</i>, <i>yí ge</i>.</p>
<button class="primary" type="button" data-px="pir" style="flex:none">부호 앉히기 게임 ▶</button>`}

/* ===== 발음 사전 ===== */
const D=()=>window.DUOYIN||[];let sec='得';
const vur=(z,c)=>[...z].map(x=>x===c?`<u>${x}</u>`:esc(x)).join('');
function kart(){const d=D().find(x=>x.c===sec)||D()[0];return`<div class="pxt"><b lang="zh-CN">${d.c}</b><p>${esc(d.tip)}</p></div>${d.r.map(r=>{const k=r.p==='r'?4:ton(r.p);return`<div class="pxr"><div class="pxs">${r.p==='r'?'':kon(k)}<b lang="zh-Latn" style="color:${TC[k]}">${r.p==='r'?'-r':r.p}</b></div><div><p>${esc(r.u)}</p><div class="pxx">${r.e.map(e=>`<button type="button" data-ps="${esc(e[0])}"><b lang="zh-CN">${vur(e[0],d.c)}</b><i lang="zh-Latn">${esc(e[1])}</i><small>${esc(e[2])}</small></button>`).join('')}</div></div></div>`}).join('')}`}
function sozluk(){ac('발음 사전',`소리가 여러 개인 글자 ${D().length}개예요. 표현째로 만나면 소리가 저절로 따라와요.`);
 $('hList').innerHTML=`<button class="primary" type="button" data-px="oyun" style="flex:none">어떤 소리일까? 게임 ▶</button><div class="pxc" id="pxC">${D().map(d=>`<button type="button" lang="zh-CN" data-pc="${d.c}" aria-pressed="${d.c===sec}">${d.c}</button>`).join('')}</div><div class="pxd" id="pxD" aria-live="polite">${kart()}</div>`;A.pre(D().find(d=>d.c===sec).r.map(r=>r.e[0][0]))}
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// 글자 8개, 글자마다 한 표현. 같은 글자가 두 번 든 표현은 묻지 않음
const soru=()=>sh(D().filter(d=>d.c!=='儿')).slice(0,8).map(d=>{const L=d.r.flatMap((r,i)=>r.e.filter(e=>e[0].split(d.c).length===2).map(e=>[i,e])),k=[...new Set(L.map(x=>x[0]))],i=k[Math.floor(Math.random()*k.length)],[,e]=sh(L.filter(x=>x[0]===i))[0];return{big:vur(e[0],d.c)+`<small style="font-family:'Noto Sans KR',sans-serif;font-size:16px">${esc(e[2])}</small>`,t:'붉은 글자는 어떻게 읽을까요?',opt:d.r.map(r=>r.p),ok:i,son:e[0],ex:esc(e[1])}});
$('hangul').addEventListener('click',e=>{if(!$('hangul').classList.contains('prx'))return;const b=e.target.closest('[data-pc]');
 if(b){sec=b.dataset.pc;$('pxC').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('pxD').innerHTML=kart();A.pre(D().find(d=>d.c===sec).r.map(r=>r.e[0][0]));$('pxD').scrollIntoView({block:'nearest'});return}
 const g=e.target.closest('[data-px]');if(g){if(g.dataset.px==='pir')KR.start('pir',yaz,1);else KR.oyna({id:'cok',ad:'발음 사전',ders:[],oyun:soru},sozluk)}});
return{yaz,sozluk,soru,cik(){$('hangul').classList.remove('prx')}}};
