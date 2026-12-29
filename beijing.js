/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 북경 풍경과 사람들 (직접 그림): 자금성 · 각루 · 천단 · 만리장성 · 후통 · 이화원 · 전문대가. 낮 day · 노을 sunset · 밤 dusk
 * 좌표: 1000×700, 휴대폰에서는 x 275~725만 보이고 덩이가 x 500에 섬. 바닥은 y 618부터 */
(function(){
var M=window.MANZARA,Y=M.Y,R=Y.R,kar=Y.kar,karis=Y.karis,ek=Y.ek;
var YK=' stroke="none"',YV=' stroke-linecap="round" stroke-linejoin="round"';
function P(d,f,e){return'<path d="'+d+'" fill="'+f+'"'+(e||'')+'/>'}
function N(d,r,w,e){return'<path d="'+d+'" fill="none" stroke="'+r+'" stroke-width="'+w+'"'+YV+(e||'')+'/>'}
function D(x,y,w,h,f,e){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(e||'')+'/>'}
var F=function(v){return v.toFixed(1)};
var SC="'Noto Sans SC','PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif";
function yazi(x,y,t,b,f,e){return'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+b+'" font-weight="800" font-family="'+SC+'" fill="'+f+'" stroke="none"'+(e||'')+'>'+t+'</text>'}
// 기와 색: 황제의 노란 유리기와, 회색 기와, 초록 테두리
var SARI=['#f4b93a','#d8902a','#fbdc7c'],GRI=['#9aa2b4','#747d94','#c3c9d6'],YES=['#4fa07c','#357a5e','#9ad0a8'];
// ---------- 중국 기와지붕: 처마 끝이 위로 휘어 오름 ----------
function OP(d,f,o){return'<path d="'+d+'" fill="'+f+'" stroke="none" opacity="'+o+'"/>'}
function CZ(d,r,w,e){return d?N(d,r,w,e):''}
var GECE='#2a1838';
// 지붕: 기와골(수막새·암막새), 두 겹 서까래, 공포, 내림마루의 잡상, 용 모양 치문
function cati(c,cx,y,W,H,t,wl,C,o){o=o||{};var a='',n=Math.max(5,Math.round(W/5)),j,x,u,k1=o.kalk||18,A=c(C[0]),B=c(C[1]),L=c(C[2]),KO=karis(B,GECE,.42),s1='',s2='',s3='',s4='',b=o.kus||1,kz=Math.min(1,Math.max(.45,W/120));
 function p(x,yy){return F(cx+x)+' '+F(y+yy)}
 function E(x){return 5-k1*Math.pow(Math.abs(x/W),3)}
 function ec(w,d,g){var r=[],q;for(q=0;q<=24;q++){var xx=(g?1:-1)*w*(1-q/12);r.push(p(xx,E(xx)+d))}return r.join('L')}
 function Q(u,v){var z=1-v,x0=u*t*.98,x1=u*(t+(W-t)*.36),x2=u*(W-5),y0=-H+2,y1=-H*.32,y2=E(x2)-1;return[z*z*x0+2*v*z*x1+v*v*x2,z*z*y0+2*v*z*y1+v*v*y2]}
 // 처마 밑
 a+=P('M'+ec(W-3,0)+'L'+p(wl+5,14)+'L'+p(-wl-5,14)+'Z',c('#173f52'));
 var m1=Math.max(6,Math.round(W/6.500)),g1='',g2='',g3='';for(j=-m1;j<=m1;j++){u=j/m1;x=u*(W-7);var d='M'+p(u*(wl+3),12)+'L'+p(x,E(x)+3.500);if(j%2)g1+=d;else g2+=d;g3+='M'+p(x,E(x)+3.200)+'l.01 0'}
 a+=N(g1,c('#4fb39a'),2.100*kz)+N(g2,c('#3f86c4'),2.100*kz)+N(g3,c('#ffd876'),2.500*kz);
 var m2=Math.max(3,Math.round(wl/5.500)),e1='',e2='';for(j=0;j<m2;j++){x=-wl+(j+.5)*2*wl/m2;var w2=wl/m2*.8;d='M'+p(x-w2,8.500)+'h'+F(2*w2)+'l'+F(-w2*.45)+' 3h'+F(-w2*.35)+'v2.500h'+F(-w2*.4)+'v-2.500h'+F(-w2*.35)+'z';if(j%2)e1+=d;else e2+=d}
 a+=P(e1,c('#2f9f86'),' stroke="'+c('#f2c14a')+'" stroke-width=".5"')+(e2?P(e2,c('#2f6fb4'),' stroke="'+c('#f2c14a')+'" stroke-width=".5"'):'');
 // 기와면
 var g='M'+ec(W,0)+'Q'+p(W*.7,-H*.3)+' '+p(t,-H)+'L'+p(-t,-H)+'Q'+p(-W*.7,-H*.3)+' '+p(-W,E(W))+'Z';a+=P(g,A);
 a+=OP('M'+p(W*.3,E(W*.3))+'L'+p(W,E(W))+'Q'+p(W*.7,-H*.3)+' '+p(t,-H)+'L'+p(t*.4,-H)+'Z',B,.32);
 a+=OP('M'+p(-t,-H)+'L'+p(t,-H)+'Q'+p(t+(W-t)*.12,-H*.74)+' '+p(t+(W-t)*.2,-H*.62)+'Q'+p(0,-H*.5)+' '+p(-t-(W-t)*.2,-H*.62)+'Q'+p(-t-(W-t)*.12,-H*.74)+' '+p(-t,-H)+'Z',KO,.2);
 a+=OP('M'+ec(W-2,-1)+'L'+[...Array(13)].map(function(_,q){var xx=(W-6)*(1-q/6);return p(xx*.96,E(xx)-H*.2)}).join('L')+'Z',L,.3);
 for(j=-n;j<=n;j++){u=j/n;var q0=Q(u,0),qm=Q(u,.5),q1=Q(u,1),mx=2*qm[0]-(q0[0]+q1[0])/2,my=2*qm[1]-(q0[1]+q1[1])/2;s1+='M'+p(q0[0],q0[1])+'Q'+p(mx,my)+' '+p(q1[0],q1[1]);s2+='M'+p(q0[0]-1*kz,q0[1]+1)+'Q'+p(mx-1*kz,my)+' '+p(q1[0]-1*kz,q1[1]);s3+='M'+p(q1[0],q1[1]+1.600)+'l.01 0';if(j<n){var qn=Q((j+.5)/n,1);s4+='M'+p(qn[0]-1.700*kz,qn[1]+1)+'h'+F(3.400*kz)+'l'+F(-1.700*kz)+' '+F(3.200*kz)+'z'}}
 a+=N(s1,B,1.900*kz)+N(s2,L,.9*kz,' stroke-dasharray="2.800 1.100" opacity=".85"');
 a+=P('M'+ec(W,-1.600)+'L'+ec(W,1.400,1)+'Z',L,' stroke="'+KO+'" stroke-width=".6"')+P(s4,A,' stroke="'+KO+'" stroke-width=".5"')+N(s3,KO,4.200*kz)+N(s3,L,2.900*kz)+N(s3,B,1.100*kz);
 // 내림마루와 잡상
 [-1,1].forEach(function(d){var X1=d*W*.7,X2=d*(W+3),q='M'+p(d*(t-1),-H+1)+'Q'+p(X1,-H*.32)+' '+p(X2,E(W)-2.500);a+=N(q,KO,6.400*kz)+N(q,L,4.800*kz)+N(q,B,1*kz)+P('M'+p(X2-d*3,E(W)-5)+'q'+F(d*6*kz)+' '+F(-1*kz)+' '+F(d*7*kz)+' '+F(-7*kz)+'q'+F(d*3*kz)+' '+F(6*kz)+' '+F(-d*2*kz)+' '+F(9*kz)+'z',L,' stroke="'+KO+'" stroke-width=".7"');
  var f='',dn='',ad=W>90?6:W>60?4:3;for(j=0;j<ad;j++){var v=.62+j*.3/ad,z=1-v,X=z*z*d*(t-1)+2*v*z*X1+v*v*X2,Yq=z*z*(-H+1)+2*v*z*(-H*.32)+v*v*(E(W)-2.500)-2*kz,k=1.150*kz;f+='M'+p(X-2*k,Yq)+'q'+F(-1.200*k)+' '+F(-4*k)+' '+F(.8*k)+' '+F(-5*k)+'q'+F(-.6*k)+' '+F(-3*k)+' '+F(1.600*k)+' '+F(-3.200*k)+'q'+F(2.200*k)+' '+F(.2*k)+' '+F(1.600*k)+' '+F(2.900*k)+'q'+F(1.900*k)+' '+F(1.600*k)+' '+F(.6*k)+' '+F(5.300*k)+'z'}a+=P(f,B,' stroke="'+KO+'" stroke-width=".7"')});
 if(!o.sivri){// 용마루
  var r0='M'+p(-t-4,-H-7)+'Q'+p(0,-H-3.500)+' '+p(t+4,-H-7)+'L'+p(t+4,-H+2)+'Q'+p(0,-H+5)+' '+p(-t-4,-H+2)+'Z',mo='';a+=P(r0,L,' stroke="'+KO+'" stroke-width=".9"')+N('M'+p(-t-3,-H-4.500)+'Q'+p(0,-H-1)+' '+p(t+3,-H-4.500)+'M'+p(-t-3,-H-.6)+'Q'+p(0,-H+2.700)+' '+p(t+3,-H-.6),B,.9);
  var nm=Math.max(2,Math.round(t/9));for(j=-nm;j<=nm;j++){u=j/nm*.9;x=u*t;var yy=-H-2.500+3.300*(1-u*u)*.55;mo+='M'+p(x-2,yy)+'q2 -2.200 4 0q-2 2.200 -4 0z'}a+=P(mo,B,' stroke="none"');
  [-1,1].forEach(function(d){a+='<g transform="translate('+F(cx+d*(t+1))+' '+F(y-H+3)+') scale('+F(-d*b*.95)+' '+F(b*.95)+')">'+P('M-3 -27l-3.500 -6l4 1l2.500 -3l1.500 7z',L,' stroke="'+KO+'" stroke-width=".8"')+P('M-8 2V-9C-11 -16 -9 -26 0 -28.500C7 -30.500 13.500 -27 12.500 -21.500C11.700 -17.800 6.800 -17.600 6 -20.400C5.500 -22.200 7.500 -23.300 8.800 -22C7.500 -25 2.800 -24 2 -19.500C1.300 -15.500 5 -13.500 9 -12C13 -10.500 14 -7 12 -5L8.500 -6.800L8.500 -3.200L5 -4.400L5.500 2Z',B,' stroke="'+KO+'" stroke-width="1"')+N('M-6 -9q3 -1.500 5 1M-6.500 -14q3 -1.500 5 1M-5.500 -19q2.500 -1.200 4.200 .8M-3 -23.500q2 -.8 3.400 .8M-5 -4q4 -1 6 2',L,1.100)+'<circle cx="4" cy="-9.500" r="1.700" fill="#fff8e0" stroke="none"/><circle cx="4.400" cy="-9.300" r=".8" fill="#2b2433" stroke="none"/></g>'})}
 else{var G=c('#f7c94e'),GK=karis(G,GECE,.4);a+=P('M'+p(-6*kz,-H+4)+'Q'+p(0,-H+7)+' '+p(6*kz,-H+4)+'L'+p(4.500*kz,-H-3)+'H'+F(cx-4.500*kz)+'Z',c('#2f8f78'),' stroke="'+GK+'" stroke-width=".8"')+P('M'+p(-4*kz,-H-3)+'C'+p(-10*kz,-H-8)+' '+p(-8*kz,-H-15)+' '+p(-2.500*kz,-H-16)+'C'+p(-6*kz,-H-21)+' '+p(-2*kz,-H-25)+' '+p(0,-H-32)+'C'+p(2*kz,-H-25)+' '+p(6*kz,-H-21)+' '+p(2.500*kz,-H-16)+'C'+p(8*kz,-H-15)+' '+p(10*kz,-H-8)+' '+p(4*kz,-H-3)+'Z',G,' stroke="'+GK+'" stroke-width=".9"')+N('M'+p(-4*kz,-H-12)+'q'+F(-1.500*kz)+' 3 0 6','#fff6cf',1.500*kz)}
 return a}
// 붉은 기둥, 단청 들보, 꽃살문
function cephe(c,m,x0,x1,y0,y1,n){var w=(x1-x0)/n,h=y1-y0,s=D(x0,y0,x1-x0,h,c('#6f2024')),i,q,I=m==='dusk'?'#ffd98a':c('#f3cd84'),AL=c('#f4c552'),k=Math.min(1,w/22),la='',ay='',pn='',al='',kf='',is='';
 for(i=0;i<n;i++){var a=x0+i*w+w*.13,b=w*.74,ty=y0+3,lh=h*(h>45?.56:.68),kn=w>17?2:1,bw=b/kn;kf+='M'+F(a)+' '+F(ty)+'h'+F(b)+'V'+F(y1-1.500)+'h'+F(-b)+'z';for(q=0;q<kn;q++){var ax=a+q*bw+bw*.1,aw=bw*.8;is+='M'+F(ax)+' '+F(ty+2)+'h'+F(aw)+'v'+F(lh)+'h'+F(-aw)+'z';
   var sx=Math.max(2,Math.round(aw/3.600)),sy=Math.max(3,Math.round(lh/3.900)),dx=aw/sx,dy=lh/sy,z;for(z=0;z<sx+sy;z++){var g=function(sg){var pz=[];[[0,z*dy*1],[z*dx,0]].length;var X0=ax,Y0=ty+2+z*dy,X1=ax+z*dx,Y1=ty+2;if(Y0>ty+2+lh){var f=(Y0-(ty+2+lh))/(Y0-Y1);X0+=f*(X1-X0);Y0=ty+2+lh}if(X1>ax+aw){f=(X1-(ax+aw))/(z*dx);Y1+=f*(ty+2+z*dy-(ty+2));X1=ax+aw}if(X0>X1||Y1>Y0)return'';return sg?'M'+F(2*ax+aw-X0)+' '+F(Y0)+'L'+F(2*ax+aw-X1)+' '+F(Y1):'M'+F(X0)+' '+F(Y0)+'L'+F(X1)+' '+F(Y1)};if(z)la+=g(0)+g(1)}
   if(h>45){var py=ty+lh+5,ph=y1-py-4;ay+='M'+F(ax)+' '+F(py)+'h'+F(aw)+'v'+F(ph)+'h'+F(-aw)+'z';var mx=ax+aw/2,my=py+ph/2,rr=Math.min(aw,ph)*.3;al+='M'+F(mx-rr)+' '+F(my)+'a'+F(rr*.5)+' '+F(rr*.5)+' 0 1 1 '+F(rr)+' 0a'+F(rr*.5)+' '+F(rr*.5)+' 0 1 1 '+F(rr)+' 0M'+F(mx)+' '+F(my-rr*1.100)+'v'+F(rr*2.200)+'M'+F(ax+aw*.15)+' '+F(ty+lh+3.200)+'h'+F(aw*.7)}}}
 s+=P(kf,c('#c2402f'),' stroke="'+c('#7a2326')+'" stroke-width=".8"')+P(is,I,' stroke="'+c('#8a3a2a')+'" stroke-width=".7"')+N(la,c('#b2502f'),.75*Math.max(.7,k))+(ay?P(ay,c('#a8302a'),' stroke="'+AL+'" stroke-width=".7"')+N(al,AL,.9):'');
 s+=OP('M'+x0+' '+y0+'H'+x1+'V'+F(y0+h*.17)+'H'+x0+'Z',GECE,.26);
 var cw=Math.max(2.400,w*.17);for(i=0;i<=n;i++){var X=x0+i*w-cw/2;s+=D(F(X),y0,F(cw),h,c('#cf4434'),' stroke="'+c('#7a2326')+'" stroke-width=".7"')+D(F(X+cw*.18),y0+2,F(cw*.22),h-4,c('#f08a6c'),YK+' opacity=".75"')+D(F(X+cw*.68),y0,F(cw*.3),h,c('#7a2326'),YK+' opacity=".35"')+(h>40?D(F(X-1),y1-3,F(cw+2),4,c('#efe5d2'),' stroke="'+c('#a5977f')+'" stroke-width=".6"'):'')}
 // 단청 들보
 var y=y0-8;s+=D(x0-4,y,x1-x0+8,10.500,c('#1f5a94'),' stroke="'+c('#173f52')+'" stroke-width=".8"');var e1='',e2='',e3='';for(i=0;i<n;i++){var a1=x0+i*w,mm=a1+w/2,z1=w*.2;e1+='M'+F(a1)+' '+(y+1.800)+'h'+F(z1)+'l'+F(w*.08)+' 3.400l'+F(-w*.08)+' 3.400h'+F(-z1)+'zM'+F(a1+w)+' '+(y+1.800)+'h'+F(-z1)+'l'+F(-w*.08)+' 3.400l'+F(w*.08)+' 3.400h'+F(z1)+'z';e2+='M'+F(mm-w*.13)+' '+(y+5.200)+'l'+F(w*.13)+' -2.600l'+F(w*.13)+' 2.600l'+F(-w*.13)+' 2.600z';e3+='M'+F(mm)+' '+(y+5.200)+'l.01 0'}
 return s+P(e1,c('#2f9f86'),' stroke="'+AL+'" stroke-width=".5"')+P(e2,AL,' stroke="none"')+N(e3,c('#d8303c'),1.700)+N('M'+(x0-3)+' '+(y+.9)+'H'+(x1+3)+'M'+(x0-3)+' '+(y+9.500)+'H'+(x1+3),AL,1.100)}
// 흰 돌 기단: 수미좌, 용머리 물받이, 난간
function korkuluk(c,x0,x1,y,st){var n=Math.max(1,Math.round((x1-x0)/(st||15))),w=(x1-x0)/n,i,f='',d='',b='',k=c('#a99b86');for(i=0;i<=n;i++){var x=x0+i*w;d+='M'+F(x-1.700)+' '+F(y+1)+'v-11q-.8 -.8 0 -1.800q-.9 -2.600 1.700 -3.600q2.600 1 1.700 3.600q.8 1 0 1.800v11z';if(i<n){f+='M'+F(x+1.700)+' '+F(y-8.500)+'h'+F(w-3.400)+'v2.300h'+F(3.400-w)+'zM'+F(x+1.700)+' '+F(y-4.300)+'h'+F(w-3.400)+'v5h'+F(3.400-w)+'z';b+='M'+F(x+w/2-1.200)+' '+F(y-6.200)+'q1.200 1 0 1.900h2.400q-1.200 -.9 0 -1.900zM'+F(x+w*.3)+' '+F(y-2.900)+'h'+F(w*.4)+'v2.200h'+F(-w*.4)+'z'}}return P(f,c('#fbf4e6'),' stroke="'+k+'" stroke-width=".6"')+P(b,c('#e3d6bf'),' stroke="'+k+'" stroke-width=".45"')+P(d,c('#fffaf0'),' stroke="'+k+'" stroke-width=".7"')}
function kaide(c,x0,x1,y,h){var k=c('#a99b86'),s=D(x0,y,x1-x0,h,c('#eee3cf'),' stroke="'+k+'" stroke-width=".9"'),i,a='',b='',n=Math.round((x1-x0)/15),w=(x1-x0)/n;
 s+=D(x0+3,y+h*.36,x1-x0-6,h*.3,c('#dccfb8'),' stroke="'+k+'" stroke-width=".5"')+D(x0-2.500,y,x1-x0+5,h*.17,c('#fffaf0'),' stroke="'+k+'" stroke-width=".7"')+D(x0-2.500,y+h*.84,x1-x0+5,h*.16,c('#f7efdf'),' stroke="'+k+'" stroke-width=".7"');
 for(i=0;i<n;i++){var x=x0+(i+.5)*w;a+='M'+F(x-4)+' '+F(y+h*.52)+'q2 -3 4 0t4 0';b+='M'+F(x0+i*w-1.800)+' '+F(y+h*.17)+'h3.600l.6 2.200l-2.400 2.200l-2.400 -2.200z'}
 return s+N(a,c('#bfae93'),.9)+P(b,c('#fffaf0'),' stroke="'+k+'" stroke-width=".6"')+OP('M'+x0+' '+F(y+h*.17)+'H'+x1+'V'+F(y+h*.3)+'H'+x0+'Z',GECE,.1)+korkuluk(c,x0+2,x1-2,y,15)}
// 가운데 계단: 용과 구름을 새긴 단폐석
function rampa(c,X,y0,y1,w0,w1){var k=c('#a99b86'),n=Math.round((y1-y0)/3.600),i,s='',a='';function L(u,f){return X+f*(w0+(w1-w0)*u)}function sr(f0,f1,r,e){return P('M'+F(L(0,f0))+' '+y0+'L'+F(L(0,f1))+' '+y0+'L'+F(L(1,f1))+' '+y1+'L'+F(L(1,f0))+' '+y1+'Z',r,e||' stroke="'+k+'" stroke-width=".8"')}
 s+=sr(-1,1,c('#f5ecdb'));for(i=1;i<n;i++){var u=i/n,y=y0+(y1-y0)*u;a+='M'+F(L(u,-.9))+' '+F(y)+'H'+F(L(u,-.4))+'M'+F(L(u,.4))+' '+F(y)+'H'+F(L(u,.9))}s+=N(a,c('#b9a98f'),1)+N(a.replace(/M([\d.-]+) ([\d.-]+)/g,function(_,p,q){return'M'+p+' '+F(+q-1.100)}),'#fffdf6',.8,' opacity=".8"');
 s+=sr(-.38,.38,c('#e6d9c2'));var h=y1-y0,g=function(u,f){return F(L(u,f*.38))+' '+F(y0+h*u)};
 s+=N('M'+g(.1,.25)+'C'+g(.12,-1.1)+' '+g(.34,-1)+' '+g(.36,.1)+'S'+g(.62,1.1)+' '+g(.62,0)+'S'+g(.78,-.9)+' '+g(.84,-.1),c('#a8957a'),4.200)+N('M'+g(.1,.25)+'C'+g(.12,-1.1)+' '+g(.34,-1)+' '+g(.36,.1)+'S'+g(.62,1.1)+' '+g(.62,0)+'S'+g(.78,-.9)+' '+g(.84,-.1),c('#f7efdf'),2.800,' stroke-dasharray="1.800 .8"');
 s+=P('M'+g(.1,.5)+'l-7 -1.500l1 -4l4 .8l1.500 -3.500l2.500 3l3 -1.500l-1 4z',c('#f7efdf'),' stroke="'+c('#a8957a')+'" stroke-width=".8"');var t='';[[.2,.55],[.3,-.6],[.45,.6],[.52,-.55],[.72,.6],[.75,-.6]].forEach(function(q){t+='M'+g(q[0],q[1])+'q-3.500 .5 -2.500 -2.500q3 -2.500 4 .5q3 -.5 2.500 2z'});s+=P(t,c('#f7efdf'),' stroke="'+c('#a8957a')+'" stroke-width=".6"')+P('M'+g(1,-.95)+'L'+g(.93,-.6)+'L'+g(.97,-.35)+'L'+g(.89,0)+'L'+g(.97,.35)+'L'+g(.93,.6)+'L'+g(1,.95)+'Z',c('#cbbca2'),' stroke="'+c('#a8957a')+'" stroke-width=".7"');
 [-1,-.38,.38,1].forEach(function(f){var kb=Math.abs(f)>.5,m=kb?7:0,r='',z;if(!m)return;for(z=0;z<=m;z++){u=z/m;var x=L(u,f),y=y0+h*u;r+='M'+F(x-1.900)+' '+F(y+1)+'v-10q-.9 -.9 0 -1.900q-.8 -2.600 1.900 -3.500q2.700 .9 1.900 3.500q.9 1 0 1.900v10z'}s+=P('M'+F(L(0,f)-1.600)+' '+(y0-8)+'L'+F(L(1,f)-1.600)+' '+(y1-8)+'V'+y1+'L'+F(L(0,f)-1.600)+' '+y0+'ZM'+F(L(0,f)+1.600)+' '+(y0-8)+'L'+F(L(1,f)+1.600)+' '+(y1-8)+'V'+y1+'L'+F(L(0,f)+1.600)+' '+y0+'Z',c('#efe5d2'),' stroke="'+k+'" stroke-width=".7"')+P(r,c('#fffaf0'),' stroke="'+k+'" stroke-width=".7"')});return s}
// 금빛 사자상: 곱슬 갈기, 방울 목걸이, 수놓은 공(또는 새끼), 비단을 깐 받침대
function aslan(c,x,y,b,yavru){var A=c('#e2ab3f'),K=c('#9a6524'),L=c('#f9dc8c'),G=c('#c4862d'),Z=karis(c('#7a4a1e'),GECE,.25),e=' stroke="'+Z+'" stroke-width="1.500"',s='<g transform="translate('+x+' '+y+') scale('+b*.5+' '+Math.abs(b)*.5+')">',i;
 function lüle(X,Y,r,d){return'<circle cx="'+X+'" cy="'+Y+'" r="'+r+'" fill="'+A+'"'+e+'/>'+N('M'+(X+d*r*.65)+' '+(Y+r*.1)+'a'+F(r*.62)+' '+F(r*.62)+' 0 1 '+(d>0?0:1)+' '+F(-d*r*.75)+' '+F(r*.45)+'a'+F(r*.32)+' '+F(r*.32)+' 0 1 '+(d>0?0:1)+' '+F(d*r*.15)+' '+F(-r*.6),K,1.500)}
 // 받침대
 s+='<ellipse cx="0" cy="1" rx="66" ry="6" fill="#000" stroke="none" opacity=".16"/>'+P('M-58 0V-9H58V0Z',c('#d9ccb5'),e)+P('M-52 -9V-14Q-46 -17 -46 -22V-28Q-46 -33 -52 -36V-40H52V-36Q46 -33 46 -28V-22Q46 -17 52 -14V-9Z',c('#efe4cf'),e)+P('M-56 -40V-48H56V-40Z',c('#fbf3e2'),e)+N('M-42 -20q5 -8 10 0t10 0M12 -20q5 -8 10 0t10 0',c('#b9a583'),2)+P('M-34 -48H34L0 -14Z',c('#c8303a'),e)+N('M-28 -46L0 -18L28 -46',c('#ffd76a'),2.400)+'<circle cx="0" cy="-34" r="5" fill="'+c('#ffd76a')+'"'+e+'/><circle cx="0" cy="-14" r="3" fill="'+c('#ffd76a')+'"'+e+'/>';
 // 꼬리
 s+=P('M-34 -62C-56 -66 -60 -84 -52 -96C-58 -104 -52 -118 -42 -120C-46 -110 -40 -108 -38 -102C-30 -104 -28 -94 -34 -88C-28 -80 -26 -70 -34 -62Z',G,e)+N('M-46 -76q8 -4 6 -14M-46 -96q6 0 7 -8',L,1.800);
 // 몸과 뒷다리
 s+=P('M-38 -48C-48 -66 -44 -96 -22 -108C0 -118 26 -108 32 -84L34 -48Z',A,e)+OP('M-38 -48C-44 -58 -45 -74 -40 -86C-34 -66 -10 -56 14 -56L16 -48Z',K,.4)+P('M-40 -48C-50 -64 -38 -84 -22 -82C-6 -80 0 -62 -6 -48Z',A,e)+N('M-32 -70q6 -8 14 -5M-30 -62q4 -5 9 -4',L,2)+P('M-44 -48q-2 -10 8 -11q4 -4 9 0q5 -4 9 0q9 0 8 11z',L,e)+N('M-31 -57v5M-22 -57v5',Z,1.400);
 // 앞다리
 s+=P('M-2 -98C-6 -80 -2 -66 -3 -56H17C17 -68 22 -82 22 -98Z',A,e)+P('M-8 -48q-2 -10 8 -11q4 -4 9 0q5 -4 9 0q8 1 7 11z',L,e)+N('M5 -57v5M13 -57v5',Z,1.400)+N('M0 -74q6 4 12 0',K,1.600);
 if(yavru)s+='<ellipse cx="38" cy="-58" rx="13" ry="10" fill="'+G+'"'+e+'/><circle cx="46" cy="-66" r="8.500" fill="'+L+'"'+e+'/><circle cx="41" cy="-73" r="3" fill="'+A+'"'+e+'/><circle cx="51" cy="-73" r="3" fill="'+A+'"'+e+'/><circle cx="44" cy="-67" r="1.300" fill="'+Z+'" stroke="none"/><circle cx="49" cy="-67" r="1.300" fill="'+Z+'" stroke="none"/>'+N('M45 -62q2 1.500 4 0',Z,1.200);
 else s+='<circle cx="38" cy="-61" r="13" fill="'+c('#d8303c')+'"'+e+'/>'+N('M26 -64Q38 -56 50 -64M38 -74Q32 -61 38 -48M28 -53Q38 -60 48 -53',c('#ffd76a'),1.800)+'<circle cx="38" cy="-61" r="3.600" fill="'+c('#ffd76a')+'"'+e+'/>';
 s+=P('M18 -102C32 -100 40 -92 42 -80C46 -78 47 -70 42 -68Q32 -66 27 -72C26 -82 20 -86 14 -88Z',A,e)+N('M34 -76v6M39 -76v6',Z,1.300);
 // 목걸이
 s+=P('M-18 -104Q4 -84 30 -98L31 -90Q6 -74 -20 -95Z',c('#c8303a'),e)+[[-10,-94],[4,-87],[19,-88]].map(function(q){return'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(q[0]===4?6.500:3.200)+'" fill="'+c('#ffd76a')+'"'+e+'/>'}).join('')+N('M4 -87v4M1 -88h6',Z,1.300)+P('M4 -80l-4 13q4 3 8 0z',c('#c8303a'),e);
 // 갈기와 머리
 [[-20,-112,8,1],[-27,-126,8.500,1],[-27,-142,8.500,1],[-19,-156,8.500,1],[-5,-164,8.500,1],[11,-165,8.500,-1],[26,-159,8.500,-1],[36,-147,8,-1],[39,-133,7.500,-1],[37,-119,7,-1],[-14,-122,7,1],[-15,-137,7.500,1],[-8,-150,7.500,1],[7,-154,7.500,-1],[21,-150,7.500,-1]].forEach(function(q){s+=lüle(q[0],q[1],q[2],q[3])});
 s+=P('M-13 -136C-14 -150 0 -154 11 -152C25 -152 34 -144 33 -132C38 -124 34 -108 24 -104C14 -98 0 -100 -6 -107C-14 -114 -16 -126 -13 -136Z',A,e)+OP('M-11 -118C-6 -104 12 -98 26 -106C18 -92 -8 -96 -11 -118Z',K,.45);
 s+=P('M-17 -140q-9 1 -9 9q5 5 12 1zM32 -142q9 0 10 7q-4 6 -11 3z',G,e);
 [[1,-128],[22,-129]].forEach(function(q){s+='<ellipse cx="'+q[0]+'" cy="'+q[1]+'" rx="6.500" ry="6" fill="#fffbea"'+e+'/><circle cx="'+(q[0]+1.500)+'" cy="'+(q[1]+.8)+'" r="3.200" fill="#2b1a10" stroke="none"/><circle cx="'+(q[0]+.4)+'" cy="'+(q[1]-.6)+'" r="1.100" fill="#fff" stroke="none"/>'});
 s+=P('M-9 -136q4 -8 11 -5q5 2 6 6q-8 -4 -17 -1zM33 -137q-4 -8 -10 -5q-5 2 -6 6q8 -4 16 -1z',L,e)+P('M6 -124q6 -5 13 0q4 5 0 8q-7 3 -13 0q-4 -4 0 -8z',L,e)+N('M9 -117q1.500 -2 3 0M15 -117q1.500 -2 3 0',Z,1.700);
 s+=P('M-3 -115Q12 -106 29 -116Q27 -101 13 -101Q0 -101 -3 -115Z',c('#8f1f26'),e)+P('M1 -112l3 4.500l3 -3.500zM25 -113l-3 4.500l-3 -3.500z','#fffbea',YK)+P('M6 -104q7 -5 14 0q-7 4 -14 0z',c('#ef7a7a'),YK)+N('M-7 -117q4 -4 8 -1M33 -118q-4 -4 -8 -1',Z,1.500)+N('M-8 -145q6 -5 12 -3M26 -146q-4 -4 -8 -3',L,1.800);
 return s+'</g>'}
// 성벽: 전돌 무늬, 여장(총안), 아래로 갈수록 짙은 색
function tugla(c,d,x0,x1,y0,y1,st){var y,r=0,a='',b='',x;for(y=y0+st;y<y1;y+=st,r++){a+='M'+x0+' '+F(y)+'H'+x1;for(x=x0+(r%2?st*2:st*.8);x<x1;x+=st*2.700)b+='M'+F(x)+' '+F(y)+'v'+F(Math.min(st,y1-y))}return N(a,d,.7)+N(b,d,.6)}
function surduvar(c,x0,x1,y0,y1){var A=c('#b7aa9b'),K=c('#8f8275'),s=D(x0,y0,x1-x0,y1-y0,A,' stroke="'+K+'" stroke-width=".9"'),i,m='',o='',v='',R1=c('#c9bdae'),R2=c('#a39687');s+=tugla(c,K,x0,x1,y0+6,y1,6.500).replace(/\/>/g,' opacity=".5"/>');
 var p='',q='';for(i=0;i<(x1-x0)*(y1-y0)/900;i++){var X=x0+R(4,x1-x0-24,i+7),r=Math.floor(R(0,(y1-y0-8)/6.500,i+40)),d='M'+F(X)+' '+F(y0+6.500+r*6.500)+'h'+F(R(9,17,i))+'v5.300h'+F(-R(9,17,i))+'z';if(i%2)p+=d;else q+=d}s+=P(p,R1,YK+' opacity=".75"')+P(q,R2,YK+' opacity=".7"');
 s+=OP('M'+x0+' '+F(y1-(y1-y0)*.34)+'H'+x1+'V'+y1+'H'+x0+'Z',GECE,.1)+OP('M'+x0+' '+F(y1-(y1-y0)*.14)+'H'+x1+'V'+y1+'H'+x0+'Z',c('#5f7a58'),.35)+D(x0,y0-2,x1-x0,5,c('#d6cbbb'),' stroke="'+K+'" stroke-width=".7"');
 for(i=0;x0+i*19<x1-10;i++){var a=x0+i*19;m+='M'+a+' '+(y0-2)+'v-13h13v13z';o+='M'+(a-1)+' '+(y0-15)+'l2 -3.500h11l2 3.500z';v+='M'+(a+4.700)+' '+(y0-5)+'v-4.500a1.800 1.800 0 0 1 3.600 0v4.500z'}return s+P(m,A,' stroke="'+K+'" stroke-width=".8"')+P(o,c('#d6cbbb'),' stroke="'+K+'" stroke-width=".7"')+P(v,c('#5b5058'),YK)}
// 홍등롱
function fener(c,m,x,y,b,g){var n=m==='dusk';return ek(x,y,'cho',(n?'<circle cx="'+x+'" cy="'+(y+13*b)+'" r="'+24*b+'" fill="#ffb060" opacity=".22" stroke="none"/>':'')+N('M'+x+' '+y+'v'+5*b,c('#5a3a2a'),1)+'<ellipse cx="'+x+'" cy="'+(y+13*b)+'" rx="'+10.500*b+'" ry="'+8.500*b+'" fill="'+(n?'#ff5a3c':c('#e03028'))+'"/>'+N('M'+(x-4.500*b)+' '+(y+5.500*b)+'q'+(-3*b)+' '+7.500*b+' 0 '+15*b+'M'+(x+4.500*b)+' '+(y+5.500*b)+'q'+3*b+' '+7.500*b+' 0 '+15*b+'M'+x+' '+(y+5*b)+'v'+16*b,n?'#ffc070':c('#a81f1c'),.900)+D(x-4*b,y+4*b,8*b,2.400*b,c('#f2c14a'),' stroke-width=".6"')+D(x-4*b,y+20*b,8*b,2.400*b,c('#f2c14a'),' stroke-width=".6"')+N('M'+(x-2*b)+' '+(y+22.500*b)+'v'+7*b+'M'+x+' '+(y+22.500*b)+'v'+9*b+'M'+(x+2*b)+' '+(y+22.500*b)+'v'+7*b,c('#f2b03a'),1.100),g||0)}
function cam(c,x,y,b){var s=D(x-2.500*b,y-14*b,5*b,14*b,c('#7a5640'));[[20,0],[16,-13],[11.500,-25]].forEach(function(q){s+=P('M'+(x-q[0]*b)+' '+(y+(q[1]-10)*b)+'Q'+x+' '+(y+(q[1]-5)*b)+' '+(x+q[0]*b)+' '+(y+(q[1]-10)*b)+'L'+x+' '+(y+(q[1]-32)*b)+'Z',c('#4f8f6a'))});return s}
function top(c,x,y,r,g,k){k=k||['#6fae5c','#8fca70','#558f4a'];var s=D(x-r*.12,y-r*.9,r*.24,r*.9,c('#7a5640')),t='',i,a;for(i=0;i<8;i++){a=i/8*6.283;t+='<circle cx="'+F(x+Math.cos(a)*r*.6)+'" cy="'+F(y-r*1.500+Math.sin(a)*r*.46)+'" r="'+F(r*.42)+'" fill="'+c(k[i%2])+'"/>'}t+='<circle cx="'+x+'" cy="'+F(y-r*1.500)+'" r="'+F(r*.74)+'" fill="'+c(k[0])+'" stroke="none"/>';for(i=0;i<7;i++)t+=N('M'+F(x+R(-r*.7,r*.6,i+g))+' '+F(y-r*1.500+R(-r*.6,r*.5,i+g+9))+'q'+F(r*.1)+' -'+F(r*.1)+' '+F(r*.2)+' 0',c(k[1]),2);return s+ek(x,y,'agsal',t,g%5)}
function sis(m,y,h){var f=m==='dusk'?'#8f86c4':m==='sunset'?'#ffd9c0':'#eaf3ff';return D(-200,y,1400,h,f,' opacity=".28" stroke="none"')}
// 만리장성: 능선을 따라가는 성벽 (pts 위쪽 가운데 선, h 높이)
// 가게
function dukkan(c,m,x,w,h,o){var n=m==='dusk',y=618,s=D(x,y-h,w,h,c(o.d||'#b8543c')),i,k;
 // 2층 창과 난간
 var ky=y-h+20;for(i=0;i<o.p;i++){var a=x+8+i*(w-16)/o.p,b=(w-16)/o.p-5;s+=D(F(a),ky,F(b),32,c('#7a2f28'))+D(F(a+2.500),ky+2.500,F(b-5),27,n?'#ffd98a':c('#f4dcae'),' stroke-width=".7"')+N('M'+F(a+b/2)+' '+(ky+3)+'v26M'+F(a+3)+' '+(ky+12)+'H'+F(a+b-3)+'M'+F(a+3)+' '+(ky+21)+'H'+F(a+b-3),c('#8f3a30'),1.100)}
 s+=D(x-2,ky+36,w+4,4,c('#e8b84a'),' stroke-width=".8"')+D(x-2,ky+40,w+4,8,c('#2f7f8f'),' stroke-width=".8"');for(i=0;i<Math.floor(w/12);i++)s+='<circle cx="'+(x+6+i*12)+'" cy="'+(ky+44)+'" r="2.200" fill="'+c('#f2c14a')+'" stroke="none"/>';
 s+=cati(c,x+w/2,y-h+10,w/2+13,22,w/2-6,w/2,o.r||GRI,{kalk:11,kus:.6});
 // 1층: 기둥, 문, 진열창
 var gy=ky+50;s+=D(x+3,gy+22,w-6,y-gy-22,c(o.i||'#5a2a26'));k=o.t(c,x+3,gy+22,w-6,y-gy-22,n);s+=k;[x,x+w-7].forEach(function(q){s+=D(q,gy,7,y-gy,c('#c23a2e'))+D(q-1.500,y-8,10,8,c('#d9cdb8'))});
 // 간판
 s+=D(x+w*.12,gy-1,w*.76,24,c('#2a2436'))+D(x+w*.12+2.500,gy+1.500,w*.76-5,19,'none',' stroke="'+c('#e8b84a')+'" stroke-width="1.400"').replace('fill="none"','fill="'+c(o.sk||'#2a2436')+'"')+yazi(x+w/2,gy+17,o.a,o.b||15,c('#ffd76a'),' letter-spacing="2"');
 return s}
var DK={
 kaoya:function(c,x,y,w,h,n){var s=D(x+4,y+4,w-8,h-14,n?'#ffcf7a':c('#fbe3b4')),i;s+=N('M'+(x+6)+' '+(y+9)+'H'+(x+w-6),c('#6b4a3a'),2);for(i=0;i<Math.floor((w-14)/17);i++){var a=x+16+i*17;s+=N('M'+a+' '+(y+9)+'v5',c('#6b4a3a'),1.200)+P('M'+a+' '+(y+13)+'c-3 4 -2 7 -5 11c-4 7 0 14 5 14s9 -7 5 -14c-3 -4 -2 -7 -5 -11z',c(i%2?'#c8642c':'#b5541f'))+N('M'+(a-2.500)+' '+(y+27)+'q-1.500 4 .5 7',c('#f0a45a'),1.300)}return s+D(x+3,y+h-12,w-6,12,c('#8a4a2c'))},
 cay:function(c,x,y,w,h,n){var s='',i;for(i=0;i<2;i++)s+=D(x+4,y+6+i*18,w-8,3,c('#a8703f'),' stroke-width=".7"');for(i=0;i<Math.floor((w-10)/14);i++)for(var k=0;k<2;k++){var a=x+7+i*14,q=y+6+k*18;s+=D(a,q-10,9,10,c(['#4f9a7a','#d8604a','#e8b84a','#5f8fc0'][(i+k*2)%4]),' stroke-width=".7"')+D(a+2,q-7,5,4,c('#fffaf0'),' stroke-width=".4"')}var X=x+w/2;return s+D(x+3,y+h-15,w-6,15,c('#a8703f'))+P('M'+(X-8)+' '+(y+h-15)+'c-5 -10 3 -13 8 -13s13 3 8 13zM'+(X+8)+' '+(y+h-22)+'l7 -4l-4 8z',c('#8f3a30'))+N('M'+(X-3)+' '+(y+h-31)+'q-3 -4 0 -7t0 -7M'+(X+4)+' '+(y+h-31)+'q-3 -4 0 -7t0 -7','#ffffff',1.600,' opacity=".6"')},
 kitap:function(c,x,y,w,h){var s='',i,k;for(k=0;k<3;k++){s+=D(x+3,y+15+k*17,w-6,2.600,c('#a8703f'),' stroke-width=".6"');for(i=0;i<Math.floor((w-10)/6.500);i++)s+=D(F(x+5+i*6.500),F(y+15+k*17-R(9,14,i+k*7)),5.200,14,c(['#d8504a','#3f7fb0','#e8b84a','#5fa06a','#8a5aa0','#f3e6d0'][(i*3+k)%6]),' stroke-width=".5"')+''}return s.replace(/height="14"/g,'height="12"')},
 baozi:function(c,x,y,w,h){var s='',i,k,X=x+w/2;s+=D(x+3,y+h-16,w-6,16,c('#a8703f'));[-1,1].forEach(function(d){for(k=0;k<3;k++)s+=D(X+d*17-14,y+h-26-k*10,28,10,c('#e0b878'))+N('M'+(X+d*17-13)+' '+(y+h-21-k*10)+'h26',c('#a87a44'),1.200);for(i=0;i<3;i++)s+=P('M'+(X+d*17-13+i*9)+' '+(y+h-46)+'q0 -8 4 -8t4 8z',c('#fffaf0'),' stroke-width=".7"')+N('M'+(X+d*17-9+i*9)+' '+(y+h-54)+'v3',c('#cdbfa8'),.800)});return s+N('M'+(X-18)+' '+(y+h-58)+'q-4 -5 0 -9M'+(X+16)+' '+(y+h-58)+'q-4 -5 0 -9','#ffffff',2,' opacity=".6"')}};
// 탕후루 꽂이와 수레
function tanghulu(c,x,y,b){var s='<g transform="translate('+x+' '+y+') scale('+b+')">'+N('M0 0V-62',c('#8a5a34'),3)+P('M-10 -62C-13 -74 -13 -96 0 -98C13 -96 13 -74 10 -62Z',c('#e0b86a')),i;for(i=0;i<9;i++){var a=(-70+i%3*70)*Math.PI/180,Q=-70-Math.floor(i/3)*10,X=Math.sin(a)*8,ux=Math.sin(a*1.05),uy=-Math.max(.25,Math.cos(a));s+=N('M'+F(X)+' '+Q+'l'+F(ux*24)+' '+F(uy*24),c('#c99a5a'),1);for(var k=0;k<4;k++)s+='<circle cx="'+F(X+ux*(7+k*5))+'" cy="'+F(Q+uy*(7+k*5))+'" r="2.900" fill="'+c('#d8242c')+'" stroke-width=".6"/><circle cx="'+F(X+ux*(7+k*5)-.9)+'" cy="'+F(Q+uy*(7+k*5)-.9)+'" r=".9" fill="#ffd9d0" stroke="none"/>'}return s+'</g>'}
function bisiklet(c,x,y,b){return'<g transform="translate('+x+' '+y+') scale('+b+')"><g fill="none" stroke="'+c('#3a3f55')+'" stroke-width="2.400"><circle cx="-19" cy="-13" r="12.500"/><circle cx="19" cy="-13" r="12.500"/></g>'+N('M-19 -13L-8 -32H12L-1 -13ZM-8 -32L-1 -13M12 -32L19 -13M-9 -32V-37M12 -32L10 -41H17',c('#d8443a'),2.600)+P('M-15 -39h12l-1 3h-9z',c('#4a3a3a'))+P('M12 -40h13v10h-11z',c('#c99a5a'),' stroke-width=".8"')+'</g>'}
// 버드나무: 굽은 줄기, 겹겹이 늘어진 가지
function sogut(c,x,y,b,g){var s=P('M'+(x-7*b)+' '+y+'C'+(x-2*b)+' '+(y-34*b)+' '+(x-11*b)+' '+(y-62*b)+' '+(x-1*b)+' '+(y-104*b)+'L'+(x+7*b)+' '+(y-104*b)+'C'+(x+1*b)+' '+(y-66*b)+' '+(x+9*b)+' '+(y-38*b)+' '+(x+8*b)+' '+y+'Q'+(x+12*b)+' '+(y+1)+' '+(x+15*b)+' '+(y+2)+'H'+(x-14*b)+'Q'+(x-9*b)+' '+(y+1)+' '+(x-7*b)+' '+y+'Z',c('#8a6248'))+N('M'+(x-1*b)+' '+(y-12*b)+'q3 -20 -3 -42M'+(x+4*b)+' '+(y-20*b)+'q0 -18 -3 -34M'+(x-1*b)+' '+(y-70*b)+'q-14 -8 -24 -20M'+(x+3*b)+' '+(y-74*b)+'q12 -10 24 -20',c('#6b4a36'),1.600*b),t='',i,k;
 [[-30,-104,20],[-12,-120,23],[12,-122,24],[32,-106,20],[0,-104,26]].forEach(function(q,j){t+='<ellipse cx="'+F(x+q[0]*b)+'" cy="'+F(y+q[1]*b)+'" rx="'+F(q[2]*1.150*b)+'" ry="'+F(q[2]*.8*b)+'" fill="'+c(j%2?'#7fba62':'#6fab56')+'"/>'});
 ['#558f47','#74b25a','#a3d47f'].forEach(function(r,q){var d='';for(i=0;i<15;i++){var u=(i+.5)/15*2-1,X=x+u*50*b+R(-3,3,i+g+q*9)*b,Yq=y-(118-Math.abs(u)*34-q*5)*b,h=(52+R(0,34,i*3+g+q*5)-Math.abs(u)*6)*b,z=u*(9+q*3)*b;d+='M'+F(X)+' '+F(Yq)+'C'+F(X+z)+' '+F(Yq+h*.2)+' '+F(X+z*1.300)+' '+F(Yq+h*.6)+' '+F(X+z*.9)+' '+F(Yq+h)}t+=N(d,c(r),(3.400-q*.7)*b,' stroke-dasharray="'+F(6*b)+' '+F(2.200*b)+'"')});
 return s+ek(x,y-120*b,'agsal',t,g)}
// 부드러운 안개
function duman(m,L){var f=m==='dusk'?'#a79ad8':m==='sunset'?'#ffe0cc':'#f4f9ff';return L.map(function(q){return[1,.72,.45].map(function(k){return'<ellipse cx="'+q[0]+'" cy="'+q[1]+'" rx="'+q[2]*k+'" ry="'+q[3]*k+'" fill="'+f+'" stroke="none" opacity=".16"/>'}).join('')}).join('')}
// 산줄기: 밝은 면과 그늘진 면, 주름
function dagsira(c,L,r,gl,taban){var s='',d='M-200 '+taban,i,A='',B2='';for(i=0;i<L.length;i++){var p=L[i],q=L[i+1];d+='L'+p[0]+' '+p[1];if(p[2]){var a=L[i-1]||[p[0]-90,p[1]+60],e=q||[p[0]+90,p[1]+60];A+='M'+p[0]+' '+p[1]+'L'+F(p[0]+(e[0]-p[0])*.5)+' '+F(p[1]+(e[1]-p[1])*.5+4)+'L'+e[0]+' '+e[1]+'V'+taban+'H'+F(p[0]+18)+'L'+F(p[0]-7)+' '+F(p[1]+(taban-p[1])*.62)+'L'+F(p[0]+9)+' '+F(p[1]+(taban-p[1])*.32)+'Z';B2+='M'+F(p[0]-5)+' '+F(p[1]+9)+'L'+F(p[0]-(p[0]-a[0])*.32)+' '+F(p[1]+(a[1]-p[1])*.32+22)+'M'+F(p[0]-3)+' '+F(p[1]+26)+'L'+F(p[0]-(p[0]-a[0])*.28)+' '+F(p[1]+(a[1]-p[1])*.3+48)+'M'+F(p[0]+12)+' '+F(p[1]+24)+'L'+F(p[0]+(e[0]-p[0])*.3)+' '+F(p[1]+(e[1]-p[1])*.3+36)}}
 return P(d+'L1200 '+taban+'Z',c(r))+OP(A,c(gl),.38)+N(B2,c(gl),1.300,' opacity=".45"')}
// 만리장성: 위에서 내려다본 길, 안팎 여장, 전돌 벽
function sur(c,pts,h,b){var U=[],i,k,n=pts.length*10,A=c('#d9c6a2'),K=c('#8a7355');function ara(t){var q=t*(pts.length-1),k=Math.min(pts.length-2,Math.floor(q)),f=q-k,g=[pts[Math.max(0,k-1)],pts[k],pts[k+1],pts[Math.min(pts.length-1,k+2)]];return[0,1].map(function(e){return.5*(2*g[1][e]+(g[2][e]-g[0][e])*f+(2*g[0][e]-5*g[1][e]+4*g[2][e]-g[3][e])*f*f+(3*g[1][e]-g[0][e]-3*g[2][e]+g[3][e])*f*f*f)})}
 for(i=0;i<=n;i++){var p=ara(i/n);U.push([p[0],p[1],h*(b?1+(b-1)*i/n:1)])}
 function cz(z){return U.map(function(p){return F(p[0])+' '+F(p[1]+p[2]*z)}).join('L')}function bd(z0,z1,f,e){return P('M'+cz(z0)+'L'+U.slice().reverse().map(function(p){return F(p[0])+' '+F(p[1]+p[2]*z1)}).join('L')+'Z',f,e)}
 function dis(z,sz,r){var d='',e='',L=0,q=0;for(i=0;i<U.length-1;i++){var a=U[i],b2=U[i+1],w=b2[0]-a[0],ad=a[2]*.62;L+=w;while(q<L){var u=1-(L-q)/w,X=a[0]+w*u,Yq=a[1]+(b2[1]-a[1])*u+a[2]*z,H=a[2]*sz,W=ad*.6,eg=(b2[1]-a[1])/w*W;d+='M'+F(X)+' '+F(Yq+1)+'v'+F(-H)+'h'+F(W)+'v'+F(H+eg)+'z';if(h>16)e+='M'+F(X+W*.34)+' '+F(Yq-H*.3)+'v'+F(-H*.24)+'a'+F(W*.16)+' '+F(W*.16)+' 0 0 1 '+F(W*.32)+' 0v'+F(H*.24)+'z';q+=ad}}return P(d,r,' stroke="'+K+'" stroke-width="'+(h>16?.8:.6)+'"')+(e?P(e,c('#6b5744'),YK):'')}
 var s=bd(1.050,1.180,c('#4a7a48'),YK+' opacity=".35"')+bd(-.16,.06,c('#c4ae88'),' stroke="'+K+'" stroke-width=".6"')+dis(-.14,.2,c('#cbb793'))+bd(.04,.4,c('#efe2c6'),' stroke="'+K+'" stroke-width=".6"');
 if(h>16){var d='';for(i=2;i<U.length;i+=1){var a=U[i-1],e=U[i];if(Math.abs((e[1]-a[1])/(e[0]-a[0]))>.16)d+='M'+F(a[0])+' '+F(a[1]+a[2]*.07)+'l'+F(-a[2]*.05)+' '+F(a[2]*.3);else if(i%3===0)d+='M'+F(a[0])+' '+F(a[1]+a[2]*.07)+'l'+F(-a[2]*.05)+' '+F(a[2]*.3)}s+=N(d,c('#bca684'),.9)}
 s+=bd(.4,1.120,A,' stroke="'+K+'" stroke-width=".9"')+bd(.82,1.120,c('#a68d68'),YK+' opacity=".5"')+bd(.4,.5,c('#7d6748'),YK+' opacity=".28"');
 var z,m='';if(h>16){[.56,.68,.8,.92,1.030].forEach(function(z,r){m+='M'+cz(z);for(i=r%2;i<U.length;i+=2)m+='M'+F(U[i][0])+' '+F(U[i][1]+U[i][2]*(z-.12))+'v'+F(U[i][2]*.12)});s+=N(m,c('#a89070'),.7)}else s+=N('M'+cz(.66)+'M'+cz(.9),c('#a89070'),.6);
 return s+dis(.44,.3,c('#e8d8b6'))+N('M'+cz(.45),K,.8)}
function kule(c,m,x,y,b){var n=m==='dusk',K=c('#8a7355'),e=' stroke="'+K+'" stroke-width="'+F(Math.max(.6,.85*b))+'"',s='',i,v=function(q){return F(q*b)};
 s+=P('M'+F(x-25*b)+' '+y+'L'+F(x-21*b)+' '+F(y-42*b)+'H'+F(x+21*b)+'L'+F(x+25*b)+' '+y+'Z',c('#e0cda9'),e)+OP('M'+F(x+7*b)+' '+y+'L'+F(x+6*b)+' '+F(y-42*b)+'H'+F(x+21*b)+'L'+F(x+25*b)+' '+y+'Z',c('#7d6748'),.34);
 // 큰 돌 아래단과 전돌
 var d='',t='';for(i=0;i<3;i++){d+='M'+F(x-(25-i*.5)*b)+' '+F(y-(i+1)*4.600*b)+'H'+F(x+(25-i*.5)*b);for(var j=-4;j<5;j++)d+='M'+F(x+(j*5.600+(i%2?2.800:0))*b)+' '+F(y-i*4.600*b)+'v'+v(-4.600)}for(i=0;i<9;i++){t+='M'+F(x-(23.400-i*.27)*b)+' '+F(y-(17+i*2.800)*b)+'H'+F(x+(23.400-i*.27)*b);if(b>.7)for(j=-5;j<6;j++)t+='M'+F(x+(j*4.200+(i%2?2.100:0))*b)+' '+F(y-(17+i*2.800)*b)+'v'+v(-2.800)}
 s+=N(d,c('#a89070'),Math.max(.5,.9*b))+N(t,c('#bda886'),Math.max(.4,.55*b));
 [-12,0,12].forEach(function(q){var X=x+q*b;s+=P('M'+F(X-4.600*b)+' '+F(y-20*b)+'v'+v(-7.500)+'a'+v(4.600)+' '+v(4.600)+' 0 0 1 '+v(9.200)+' 0v'+v(7.500)+'z',c('#efe2c6'),e)+P('M'+F(X-3.100*b)+' '+F(y-20*b)+'v'+v(-7.500)+'a'+v(3.100)+' '+v(3.100)+' 0 0 1 '+v(6.200)+' 0v'+v(7.500)+'z',n?'#ffd98a':c('#54433c'),YK)});
 s+=D(F(x-23.500*b),F(y-45.500*b),v(47),v(4),c('#f0e4ca'),e)+D(F(x-22*b),F(y-41.500*b),v(44),v(1.600),c('#7d6748'),YK+' opacity=".35"')+D(F(x-22*b),F(y-49*b),v(44),v(4),c('#d9c6a2'),e);
 var f='',o='';for(i=0;i<6;i++){var X=x+(-22+i*7.880)*b;f+='M'+F(X)+' '+F(y-48.500*b)+'v'+v(-6.500)+'h'+v(4.600)+'v'+v(6.500)+'z';o+='M'+F(X+1.600*b)+' '+F(y-50.500*b)+'v'+v(-2.200)+'h'+v(1.400)+'v'+v(2.200)+'z'}s+=P(f,c('#e8d8b6'),e)+P(o,c('#6b5744'),YK);
 if(b>1)s+='<g transform="translate('+F(x)+' '+F(y-54*b)+') scale('+F(b*.52)+')">'+cephe(c,m,-19,19,-10,8,3)+cati(c,0,-17,31,17,17,21,GRI,{kalk:7,kus:.5})+'</g>'+P(f,c('#e8d8b6'),e)+P(o,c('#6b5744'),YK);return s}
// 자금성 태화전 한 채 (바닥 y=584, 너비 약 400)
function taihe(c,m,o){o=o||{};var s='',i;(o.iki?[[338,662,552,30],[354,646,522,30]]:[[318,682,560,24],[334,666,536,24],[350,650,512,24]]).reverse().forEach(function(q){s+=kaide(c,q[0],q[1],q[2],q[3])});
 s+=cephe(c,m,372,628,432,o.iki?520:510,11)+cati(c,500,420,166,46,130,132,SARI)+cephe(c,m,404,596,353,377,9)+cati(c,500,342,134,52,80,100,SARI);
 s+=P('M476 345h48l3 -3v33l-3 -3h-48l-3 3v-33z',c('#f2c14a'),' stroke="'+c('#8a5a20')+'" stroke-width=".8"')+D(479,348,42,22,c('#22407c'))+D(481.500,350.500,37,17,c('#2f55a0'),' stroke="'+c('#ffd76a')+'" stroke-width=".9"')+yazi(500,363.500,'太和殿',11,c('#ffe08a'));
 return s+(o.sade?'':rampa(c,500,o.iki?516:506,584,27,40))}
// 장랑·담장 위 긴 지붕
function uzuncati(c,x0,x1,y,h,C){var A=c(C[0]),B=c(C[1]),L=c(C[2]),i,a='',b='',d='';for(i=x0+3;i<x1;i+=5.500){a+='M'+F(i)+' '+(y-h+2)+'V'+y;b+='M'+F(i-1)+' '+(y-h+3)+'V'+(y-1);d+='M'+F(i)+' '+(y+.8)+'l.01 0'}return P('M'+(x0-6)+' '+(y+1)+'L'+(x0+5)+' '+(y-h)+'H'+(x1-5)+'L'+(x1+6)+' '+(y+1)+'Z',A)+N(a,B,1.700)+N(b,L,.8,' stroke-dasharray="2.600 1.100"')+D(x0+2,y-h-3,x1-x0-4,4.500,L)+N('M'+(x0+3)+' '+(y-h-.8)+'H'+(x1-3),B,.8)+N(d,karis(B,GECE,.4),3.600)+N(d,L,2.300)}
// 용선: 비늘 새긴 선체, 용머리와 꼬리
function longzhou(c,m){var G=c('#f0b93c'),K=c('#8a4a1c'),e=' stroke="'+K+'" stroke-width="1"',i,p='';for(i=0;i<13;i++)p+='M'+(-66+i*10)+' '+F(4+Math.sin((i+.5)/13*3.140)*5)+'q5 6 10 0';
 return'<ellipse cx="2" cy="19" rx="92" ry="5" fill="#0f1c4a" stroke="none" opacity=".25"/>'+P('M-86 -14C-96 -20 -104 -30 -98 -42C-94 -36 -90 -38 -88 -44C-82 -38 -84 -28 -78 -20C-74 -14 -72 -10 -66 -6L-70 6Z',G,e)+N('M-92 -34q4 8 12 16M-88 -40q2 10 8 16',K,1)+
 P('M-80 -8C-60 6 58 6 78 -10Q84 4 70 16Q0 26 -66 17Q-82 6 -80 -8Z',c('#c8302c'),e)+N('M-78 -4C-56 9 56 9 79 -6',G,2.600)+N(p,c('#f6cf6a'),1.200)+N('M-66 15Q0 23 68 14',c('#7e1c20'),2)+
 cephe(c,m,-42,42,-36,-3,6)+korkuluk(c,-60,60,1,12)+cati(c,0,-43,60,21,35,44,SARI,{kalk:9,kus:.6})+fener(c,m,-52,-34,.55,1)+fener(c,m,52,-34,.55,2)+
 // 목: 비늘과 배 마디
 P('M66 -2C84 -8 78 -24 84 -38C88 -50 100 -56 112 -48L108 -32C100 -28 101 -18 97 -8C93 5 82 11 70 11Z',G,e)+P('M112 -46L108 -32C100 -28 101 -18 97 -8C93 5 82 11 70 11L69 7C80 6 87 0 90 -10C93 -20 92 -32 102 -38Z',c('#fbe6b0'),' stroke="'+K+'" stroke-width=".7"')+N('M76 6l3 4.500M82.500 2l5 4M87 -4l6.500 2.500M90 -11l7.500 1M91.500 -18l7.500 -.5M93.500 -25l7 -2.500M97 -32l6 -4',K,.7)+
 N('M72 2q3 -4 6 0M77 -3q3 -4 6 0M81 -9q3 -4 6 0M83 -16q3 -4 6 0M84 -23q3 -4 6 0M85 -30q3 -4 6 0M88 -37q3 -4 6 0M72 -3q3 -3 5 0M79 -14q2 -3 4 0M80 -21q2 -3 4 0M82 -28q2 -3 4 0',c('#b5701f'),.9)+
 '<g transform="translate(99 -43) scale(.36)">'+ejder(c)+'</g>'}
// 용머리 (진행 방향 오른쪽, 위로 들린 코와 벌린 입)
function ejder(c){var G=c('#f0b93c'),K=c('#7a3f16'),e=' stroke="'+K+'" stroke-width="3"',T=c('#2f9f86'),Tk=' stroke="'+c('#17584c')+'" stroke-width="2.500"',R1=c('#e0502f'),Rk=' stroke="'+c('#8f2418')+'" stroke-width="2.500"',I=c('#fff3d2');
 return P('M-14 -58C-44 -84 -66 -76 -84 -92C-82 -74 -72 -66 -58 -60C-78 -60 -92 -54 -108 -62C-102 -44 -86 -38 -68 -40C-84 -32 -94 -20 -110 -22C-98 -6 -80 -8 -64 -18C-74 -4 -78 10 -92 16C-76 24 -60 14 -50 2C-54 18 -52 30 -60 42C-42 40 -30 26 -26 10Z',T,Tk)+
 P('M-16 -46C-34 -60 -50 -56 -64 -64C-60 -50 -50 -44 -40 -42C-52 -38 -60 -30 -74 -32C-64 -20 -50 -20 -40 -26C-46 -14 -46 -4 -56 6C-40 8 -28 -4 -22 -16Z',R1,Rk)+
 // 뿔
 P('M-14 -60C-26 -78 -24 -94 -42 -108C-54 -116 -66 -114 -74 -122C-70 -106 -58 -104 -48 -98C-58 -96 -66 -98 -76 -94C-64 -84 -50 -86 -40 -88C-36 -76 -32 -66 -26 -54Z',I,e)+P('M8 -66C0 -86 6 -100 -4 -118C-10 -128 -20 -132 -22 -142C-32 -126 -22 -118 -16 -108C-26 -110 -32 -116 -40 -116C-34 -102 -22 -98 -12 -96C-12 -84 -10 -74 -6 -62Z',I,e)+N('M-22 -66q8 -4 9 -8M-30 -84q6 0 9 -5M-4 -76q7 0 9 -4M-8 -92q6 0 10 -3',c('#c99a5a'),2.500)+
 // 입안, 혀
 P('M6 -2L112 -26L104 16L60 30L4 26Z',c('#7e1420'),e)+P('M20 22C44 24 58 6 78 4C94 2 104 6 116 -4C116 12 104 18 92 17C74 16 60 30 34 30Z',c('#f0607a'),' stroke="'+c('#a82a44')+'" stroke-width="2"')+
 // 아래턱과 수염
 P('M4 34C2 52 10 62 4 76C20 72 26 58 26 46C32 60 42 66 42 82C54 72 54 56 48 44C58 52 68 54 74 66C80 54 74 44 66 36Z',T,Tk)+P('M-8 12C6 26 30 32 54 26C70 22 82 22 92 10C98 2 110 6 108 18C104 36 84 44 58 46C28 50 -2 46 -18 28Z',G,e)+N('M20 39q28 5 58 -4',c('#fbe08c'),4)+
 P('M84 19l3 -17l8 11zM66 25l3 -11l7 9zM50 28l2 -9l7 8z',c('#fffbea'),' stroke="'+K+'" stroke-width="1.500"')+
 // 머리와 들린 코
 P('M-36 10C-48 -18 -40 -54 -14 -64C6 -72 26 -72 38 -60C46 -52 54 -46 66 -48C78 -50 82 -64 98 -68C116 -72 132 -62 132 -48C140 -42 140 -26 130 -20C122 -14 114 -20 106 -18C96 -8 88 -16 78 -12C68 -4 58 -10 48 -6C36 -2 24 0 16 10C10 22 0 32 -14 32C-28 30 -34 22 -36 10Z',G,e)+
 // 윗입술과 이
 P('M108 -18l6 21l9 -20zM82 -13l4 12l8 -12zM62 -8l4 11l7 -11zM42 -4l3 10l7 -11z',c('#fffbea'),' stroke="'+K+'" stroke-width="1.500"')+N('M130 -21C122 -15 114 -21 106 -19C96 -9 88 -17 78 -13C68 -5 58 -11 48 -7C36 -3 24 -1 16 9',c('#c8302c'),5)+
 // 콧구멍과 코 주름
 P('M106 -50C104 -62 122 -64 124 -52C124 -44 114 -42 112 -48',c('#f9d77a'),e)+'<ellipse cx="116" cy="-51" rx="4.500" ry="3.500" fill="'+K+'" stroke="none"/>'+N('M96 -58q-6 8 -2 16M86 -52q-6 7 -3 14M75 -44q-5 6 -3 12',c('#b5701f'),2.500)+
 // 뺨 비늘과 지느러미
 N('M-26 -26q6 -8 12 0M-14 -26q6 -8 12 0M-28 -14q6 -8 12 0M-16 -14q6 -8 12 0M-4 -14q6 -8 12 0M-26 -2q6 -8 12 0M-14 -2q6 -8 12 0',c('#b5701f'),2.200)+P('M-4 6C-16 2 -26 6 -38 0C-34 12 -26 16 -18 17C-28 20 -34 26 -46 24C-38 36 -24 36 -14 30C-18 38 -20 44 -28 48C-10 50 4 36 8 18Z',R1,Rk)+
 // 귀
 P('M-20 -52C-34 -58 -40 -52 -52 -56C-46 -42 -34 -36 -20 -38Z',G,e)+N('M-24 -46q-8 -1 -16 -4',c('#c8302c'),3)+
 // 눈과 눈썹
 '<ellipse cx="24" cy="-40" rx="15" ry="13.500" fill="#fffbea"'+e+'/><circle cx="28" cy="-39" r="8" fill="#1d120c" stroke="none"/><circle cx="31" cy="-42.500" r="2.800" fill="#fff" stroke="none"/>'+
 P('M46 -46C40 -58 26 -62 12 -56C4 -54 -2 -48 -12 -50C-8 -58 -4 -60 0 -62C-8 -64 -12 -68 -20 -68C-10 -78 2 -76 10 -72C10 -78 8 -82 6 -86C20 -84 26 -76 28 -72C32 -74 34 -78 36 -82C46 -70 50 -58 46 -46Z',T,Tk)+N('M6 -64q16 -6 30 6',c('#8fdcc6'),3)+
 // 긴 수염과 여의주
 N('M128 -30C152 -26 156 -4 178 -8C190 -10 192 -20 186 -26',K,7)+N('M128 -30C152 -26 156 -4 178 -8C190 -10 192 -20 186 -26',R1,4)+N('M112 -22C130 -8 126 18 146 26C158 30 166 24 164 16',K,7)+N('M112 -22C130 -8 126 18 146 26C158 30 166 24 164 16',R1,4)+
 P('M150 -62C146 -76 156 -88 168 -92C166 -84 172 -82 176 -88C184 -78 184 -62 176 -54Z',c('#ff9a3c'),' stroke="'+c('#c0451e')+'" stroke-width="2"')+'<circle cx="164" cy="-58" r="13" fill="'+c('#eef6ff')+'"'+e+'/><path d="M156 -62q3 -6 9 -5" fill="none" stroke="#fff" stroke-width="4"/>'}
// 연잎과 연꽃
function lotus(c,x,y,b,f){return'<g transform="translate('+x+' '+y+') scale('+b+')">'+P('M-24 1C-24 -5 -12 -8 0 -8C14 -8 24 -4 24 1C24 7 12 9 0 9L6 1L-6 9C-16 8 -24 6 -24 1Z',c('#4f9e63'))+N('M0 0L-16 -3M0 0L-4 -7M0 0L13 -5M0 0L18 3',c('#86c78c'),1.100)+(f?P('M0 -4C-13 -6 -16 -16 -13 -18Q-8 -17 -6 -13Q-6 -21 0 -25Q6 -21 6 -13Q8 -17 13 -18C16 -16 13 -6 0 -4Z',c('#f59ab8'))+P('M0 -4C-6 -8 -6 -18 0 -23C6 -18 6 -8 0 -4Z',c('#ffc9d8')):'')+'</g>'}
// ---------- 사람들 (중국 옷과 요즘 옷) ----------
var KIY={
 meimei:{tip:'topuz',giy:'hanfu',ust:'#fff0ea',alt:'#f0708c',kusak:'#d8405a',kenar:'#e8b84a',sac:'#2a2026',ten:'#fbdcc0',pab:'#d8405a'},
 xiaolong:{tip:'kisa',giy:'tang',ust:'#2f6fc0',alt:'#2c3450',sac:'#241d24',ten:'#f6d0a8',pab:'#2b2c3e'},
 wang:{tip:'guapi',giy:'shan',ust:'#7a5a44',yel:'#a8303a',biyik:1,sac:'#3a3236',ten:'#f0c49c',pab:'#2b2c3e'},
 qi:{tip:'toka',giy:'qipao',ust:'#c8283c',kisa:1,cicek:'#ffd9a0',sac:'#231c22',ten:'#fbdcc0',pab:'#8f1c2c'},
 qi2:{tip:'toka',giy:'qipao',ust:'#2f8f86',kisa:1,cicek:'#ffe6ee',sac:'#231c22',ten:'#f8d6b6',pab:'#1f5f5a'},
 han:{tip:'toka',giy:'hanfu',ust:'#dff0ee',alt:'#5f9fd0',kusak:'#3f6fb0',kenar:'#f2d9a0',sac:'#231c22',ten:'#fbdcc0',pab:'#3f6fb0'},
 yeye:{tip:'kel',giy:'tang',ust:'#8a2f3c',alt:'#3b3a4a',sakal:0,biyik:2,sac:'#d9d4d2',ten:'#efc39a',pab:'#2b2c3e'},
 nai:{tip:'kut',giy:'tang',ust:'#7a5aa0',alt:'#3b3a4a',gozluk:1,sac:'#c9c4c8',ten:'#f2caa4',pab:'#4a3a50',kenar:'#f0c8dc'},
 genc:{tip:'kisa',giy:'kazak',ust:'#f0b445',alt:'#4a6fa0',sac:'#241d24',ten:'#f4cba6',pab:'#e9e4da',spor:1},
 kiz:{tip:'uzun',giy:'bluz',ust:'#e07fa0',alt:'#3f5f94',sac:'#2a2026',ten:'#f8d6b6',pab:'#fffaf0'},
 satici:{tip:'kasket',giy:'gomlek',ust:'#fffaf0',alt:'#3b4a6b',onluk:'#c8303a',sapka:'#c8303a',sac:'#241d24',ten:'#f0c49c',pab:'#4a352c'},
 cocuk:{tip:'kisa',giy:'tang',ust:'#e0483c',alt:'#3b4a6b',sac:'#241d24',ten:'#fbdcc0',pab:'#2b2c3e'}};
var gl=0;function kisi(ad,x,y,s,m,hl,hr,o){var k={},q;for(q in KIY[ad])k[q]=KIY[ad][q];for(q in o||{})k[q]=o[q];return'<g class="nef" style="animation-delay:-'+(gl++*1.7%7).toFixed(1)+'s">'+Y.dost(x,y,s,k,m,hl||[-17,-38],hr||[17,-38])+'</g>'}
function yan(ad,x,y,s,m,hl,hr,o){return'<g transform="translate('+2*x+' 0) scale(-1 1)">'+kisi(ad,x,y,s,m,hl,hr,o)+'</g>'}
function balonlu(c,x,y,s){return N('M'+x+' '+y+'q3 -20 0 -38',c('#8a8496'),1)+'<ellipse cx="'+x+'" cy="'+(y-50*s)+'" rx="'+11*s+'" ry="'+13*s+'" fill="'+c('#e8323c')+'"/>'}
// 다리 위와 거리의 사람들
// 새장(북경 어르신들의 새 산책)과 비둘기
function kus(c,x,y,b,f,yem){return'<g transform="translate('+x+' '+y+') scale('+b*(f||1)+' '+b+')">'+P('M-15 -5L-27 -2L-25 -7L-14 -10Z',c('#7d8499'))+P('M-16 -8C-14 -17 0 -19 7 -15C12 -11 8 -4 0 -3C-8 -2 -15 -3 -16 -8Z',c('#a9afc2'))+P('M-14 -9C-8 -15 0 -14 3 -10C-2 -5 -9 -5 -14 -9Z',c('#868da4'),' stroke-width=".8"')+(yem?P('M3 -14C8 -18 15 -13 14 -8C12 -4 6 -6 4 -9Z',c('#5f8f8c'))+P('M13 -6L18 -2L11 -4Z',c('#f0a53a'),' stroke-width=".7"')+'<circle cx="11" cy="-9" r="1.300" fill="#2a2030" stroke="none"/>':P('M3 -13C3 -20 6 -26 12 -25C18 -24 17 -17 12 -14C9 -12 5 -10 3 -13Z',c('#5f8f8c'))+P('M16 -22L22 -20L16 -18.500Z',c('#f0a53a'),' stroke-width=".7"')+'<circle cx="12.500" cy="-21" r="1.400" fill="#2a2030" stroke="none"/>')+N('M-3 -3V0H1M3 -3.500V0H7',c('#e0705a'),1.500)+'</g>'}
function kafes(c,x,y,b){var i,s='<g transform="translate('+x+' '+y+') scale('+b+')">'+P('M-5 0L-2.500 -132H2.500L5 0Z',c('#8a5a3c'))+N('M0 -128Q16 -142 26 -128',c('#8a5a3c'),4)+N('M26 -128V-118',c('#d9a441'),2.400)+'<g transform="translate(26 -118)">'+P('M-17 12Q-17 -1 0 -2Q17 -1 17 12V42H-17Z','#fff',' fill-opacity=".28"')+P('M-8 31C-10 23 -2 19 3 22C9 21 11 27 7 30C3 34 -4 35 -8 31Z',c('#ffd23f'))+P('M-8 31L-14 35L-6 33Z',c('#f0a53a'),' stroke-width=".7"')+'<circle cx="5.500" cy="25" r="1.200" fill="#2a2030" stroke="none"/>'+P('M9.500 25l4 1.500l-4 1.500z',c('#ef6a3a'),' stroke-width=".6"')+N('M-15 34H15',c('#8a5a3c'),1.600);for(i=-2;i<=2;i++)s+=N('M'+i*7+' 42V'+(i===0?0:Math.abs(i)===1?2:9),c('#9a6a3a'),1.300);return s+N('M-17 14H17',c('#9a6a3a'),1.400)+D(-19,41,38,6,c('#c98a48'))+'<circle cy="-3" r="3" fill="'+c('#f2c14a')+'"/></g></g>'}
function halk(k,m){function c(q){return kar(q,m)}var s='';
 if(k==='gg')s=kisi('qi',330,650,.66,m,[-17,-38],[24,-92])+kisi('genc',364,651,.68,m,[-9,-60],[9,-60])+D(358,606,12,8,'#2b2d3a')+kisi('yeye',290,650,.68,m)+kisi('kiz',642,651,.66,m)+kisi('han',678,650,.68,m,[-14,-50],[14,-50])+kisi('cocuk',714,651,.48,m,[-26,-92],[26,-92]);
 if(k==='jl')s=kisi('han',588,650,.68,m,[-17,-38],[20,-52])+kisi('xiaolong',622,651,.68,m)+kisi('nai',398,650,.66,m)+kisi('yeye',366,651,.68,m,[-20,-52],[17,-38]);
 if(k==='tt')s=kisi('yeye',344,650,.7,m,[-30,-62],[26,-48])+kisi('nai',400,651,.68,m,[-30,-62],[26,-48])+kisi('genc',606,651,.68,m)+kisi('qi2',640,650,.67,m,[-17,-38],[24,-92])+kisi('cocuk',674,651,.48,m);
 if(k==='cc')s=kisi('genc',334,651,.68,m,[-26,-94],[17,-38],{canta:1})+kisi('kiz',368,650,.66,m,[-17,-38],[26,-94])+kisi('yeye',620,651,.68,m,[-17,-38],[20,-52])+kisi('cocuk',652,651,.48,m,[-26,-92],[26,-92],{ust:'#3f8fc0'});
 if(k==='ht')s=kisi('yeye',316,651,.68,m)+tanghulu(c,668,652,.86)+kisi('satici',640,652,.72,m,[-17,-38],[30,-60])+kisi('meimei',588,652,.52,m,[-17,-38],[26,-76])+kisi('nai',398,651,.68,m,[-14,-50],[14,-50]);
 if(k==='yh')s=kisi('han',340,650,.68,m,[-17,-38],[22,-60])+kisi('xiaolong',376,651,.68,m)+kisi('qi',610,650,.67,m)+kisi('genc',644,651,.68,m,[-9,-62],[9,-62])+D(638,605,12,8,'#2b2d3a');
 if(k==='qm')s=kisi('qi2',328,650,.67,m,[-14,-50],[14,-50])+kisi('genc',362,651,.68,m)+kisi('cocuk',400,651,.48,m,[-17,-38],[26,-80])+balonlu(c,412,612,.7)+kisi('wang',604,652,.7,m,[-17,-38],[26,-90])+kisi('kiz',644,651,.66,m,[-17,-38],[17,-38],{canta:1})+kisi('nai',680,651,.66,m);
 s+=(k==='yh'||k==='ht'||k==='tt'?kafes(c,k==='yh'?290:k==='tt'?300:276,652,.72):'')+[[446,650],[468,656],[548,652]].map(function(q,i){return kus(c,q[0]+(k.charCodeAt(0)%3)*5,q[1],.62,i===1?-1:1,i===2)}).join('');
 return s}
function kedi(x,i,b){return window.KEDI?'<g transform="translate('+x+' 652) scale('+(b||.4)+')" stroke="none">'+KEDI.ciz(i,'otur')+'</g>':''}
function tepe(c,d,f,k){return P(d+'V700H-200V500Z',c(f),k||'')}
function kur(k,f){return function(m,sade){gl=0;var n=m==='dusk',s=Y.bas(k,m)+Y.gok(k,m);function c(q){return kar(q,m)}s+=f(c,m,n,sade)+Y.zemin(k,m,'#8f2f2c');if(!sade)s+=halk(k,m);return s+'</svg>'}}
// ---- 1 자금성 태화전 ----
var gugong=kur('gg',function(c,m,n){var s=tepe(c,'M-200 500Q100 470 300 486T700 480T1200 492','#a9c48f'),i;
 for(i=0;i<16;i++)s+=top(c,-30+i*70,500+(i%3)*5,20+i%4*4,i+5);
 // 붉은 담과 좌우 전각
 [[-60,322],[678,1060]].forEach(function(q){s+=D(q[0],474,q[1]-q[0],70,c('#b83a30'))+OP('M'+q[0]+' 530H'+q[1]+'V544H'+q[0]+'Z',GECE,.18)+uzuncati(c,q[0],q[1],474,13,SARI)});
 [118,882].forEach(function(x){s+=kaide(c,x-86,x+86,524,24)+cephe(c,m,x-66,x+66,466,524,6)+cati(c,x,455,92,38,54,70,SARI,{kus:.85})+cephe(c,m,x-48,x+48,402,418,5)+cati(c,x,392,72,36,34,51,SARI,{kus:.8})});
 [288,712].forEach(function(x){s+=kaide(c,x-46,x+46,530,14)+cephe(c,m,x-36,x+36,488,530,4)+cati(c,x,478,54,30,26,39,SARI,{kus:.7})});
 s+=P('M-200 566Q300 560 500 562T1200 564V624H-200Z',c('#ddd2bf'))+taihe(c,m);
 // 전돌 마당
 s+=P('M-200 584H1200V624H-200Z',c('#e6dccb'));var a='';for(i=0;i<5;i++)a+='M-200 '+F(585+i*i*1.700+i*2.500)+'H1200';for(i=-24;i<=24;i++)a+='M'+F(500+i*26)+' 584L'+F(500+i*40)+' 624';s+=N(a,c('#c4b69f'),.9)+P('M460 584H540L556 624H444Z',c('#f4ecdc'),' stroke="'+c('#b9ab93')+'" stroke-width=".9"')+N('M470 584L456 624M530 584L544 624M455 597H545M449 611H551',c('#cdbfa8'),.9);
 // 청동 향로
 [366,634].forEach(function(x){s+='<g transform="translate('+x+' 612)">'+P('M-9 0l2 -8h14l2 8z',c('#6f7f72'))+P('M-11 -8C-14 -20 -8 -22 0 -22S14 -20 11 -8Z',c('#8a9a86'))+N('M-11 -18q-6 -4 -3 -9M11 -18q6 -4 3 -9',c('#6f7f72'),2.200)+P('M-8 -22q8 -10 16 0z',c('#7d8d7b'))+N('M-8 -15h16',c('#c9a85a'),1.600)+'<circle cy="-28" r="2" fill="'+c('#c9a85a')+'"/>'+N('M0 -32q-4 -7 1 -12t-1 -13','#fff',1.600,' opacity=".5"')+'</g>'});
 return s+aslan(c,414,619,1.060)+aslan(c,586,619,-1.060,1)+Y.marti(330,3,n?'#f6efe3':'#fff')});
// ---- 2 자금성 각루와 해자 ----
var jiaolou=kur('jl',function(c,m,n){var s=tepe(c,'M-200 520Q0 440 200 468T620 452T1200 486','#9cc08a'),i,X=446;for(i=0;i<17;i++)s+=top(c,610+i*36,508+(i%3)*4,19+i%4*4,i+2);for(i=0;i<9;i++)s+=top(c,-40+i*34,478+(i%3)*4,18+i%3*4,i+40);
 // 각루 (성벽 뒤에 서 있음)
 s+=kaide(c,X-104,X+104,458,20)+cephe(c,m,X-96,X-58,414,458,2)+cephe(c,m,X+58,X+96,414,458,2)+cephe(c,m,X-62,X+62,404,458,7);
 s+=cati(c,X-78,404,38,24,13,22,SARI,{kus:.55,kalk:10})+cati(c,X+78,404,38,24,13,22,SARI,{kus:.55,kalk:10})+cati(c,X,392,102,30,64,66,SARI,{kus:.7})+cephe(c,m,X-46,X+46,346,364,5)+cati(c,X-36,340,36,20,11,20,SARI,{kus:.5,kalk:9})+cati(c,X+36,340,36,20,11,20,SARI,{kus:.5,kalk:9})+cati(c,X,332,70,28,36,48,SARI,{kus:.65})+cephe(c,m,X-24,X+24,288,306,3)+cati(c,X,278,46,34,4,26,SARI,{sivri:1,kalk:11});
 // 성벽: 모퉁이에서 꺾여 뒤로 물러남
 s+=P('M604 470L1200 492V556H604Z',c('#9b8e82'),' stroke="'+c('#7d7166')+'" stroke-width=".9"');var a='',b='';for(i=1;i<13;i++)a+='M604 '+F(470+i*7)+'L1200 '+F(492+i*5.200);for(i=0;i<30;i++)b+='M'+(612+i*21)+' '+F(470+(i*21+8)*.037-1)+'v-11h12v11.400z';s+=N(a,c('#7d7166'),.7,' opacity=".5"')+P(b,c('#a99c8f'),' stroke="'+c('#7d7166')+'" stroke-width=".7"')+N('M604 470L1200 492',c('#c3b7a8'),3);
 s+=surduvar(c,-200,600,472,556)+P('M596 556L599 456H611L618 556Z',c('#c2b5a5'),' stroke="'+c('#7d7166')+'" stroke-width=".9"')+OP('M607 456H611L618 556H608Z',GECE,.2);
 s+=P('M-200 552H1200V562H-200Z',c('#d8ccb8'))+OP('M-200 562H1200V572H-200Z','#0f1c4a',.18);
 s+=D(-200,566,1400,58,'url(#djl'+m+')',YK)+Y.dalga(m)+Y.parlak(m,500,572,30);
 // 물에 비친 각루
 var y=function(q){return 562+(556-q)*.36};s+='<g opacity=".3">'+OP('M'+(X-104)+' 566L'+(X-60)+' 584L'+(X-66)+' 596L'+(X-10)+' 612H'+(X+10)+'L'+(X+66)+' 596L'+(X+60)+' 584L'+(X+104)+' 566Z',c('#f0b93c'),1)+'</g>'+N('M'+(X-90)+' 574h60M'+(X-20)+' 580h80M'+(X-60)+' 590h70M'+(X+20)+' 598h40M'+(X-40)+' 605h46',c('#bfe0f2'),1.800,' opacity=".7"');
 return s+sogut(c,196,622,1.050,3)+sogut(c,806,622,1.200,7)+lotus(c,300,606,.7,1)+lotus(c,338,613,.55)+lotus(c,662,604,.75,1)+lotus(c,700,612,.6)+lotus(c,262,614,.5)+Y.marti(300,4,n?'#f6efe3':'#fff')});
// ---- 4 만리장성 ----
var DAGR=['#8fb7c4','#7fae8c','#6fa468','#5f9656'];
var changcheng=kur('cc',function(c,m,n){var i,s=dagsira(c,[[-200,430],[-150,392,1],[-90,412],[-60,360,1],[10,398],[50,372,1],[96,402],[150,326,1],[204,376],[236,358,1],[290,398],[352,352,1],[390,338,1],[446,392],[520,404],[570,366,1],[604,378],[650,324,1],[712,380],[762,392],[812,350,1],[856,372],[900,332,1],[968,396],[1060,360,1],[1200,400]],'#a9c4d8','#7f9fc0',520);
 s+=duman(m,[[180,420,260,26],[640,414,300,24],[980,426,200,20]])+dagsira(c,[[-200,470],[-120,430,1],[-40,452],[30,420,1],[90,448],[160,404,1],[220,384,1],[300,436],[420,412,1],[480,398,1],[560,440],[640,420],[740,374,1],[800,410],[880,440],[960,410,1],[1040,396,1],[1200,440]],'#8fb7bd','#5f8fa0',560)+duman(m,[[60,456,240,22],[460,452,280,22],[860,452,260,22]]);
 s+=P('M-200 520Q-60 440 80 470Q200 430 300 416Q390 430 470 468Q570 418 660 400Q770 410 860 452Q1040 440 1200 420V620H-200Z',c('#86b08e'))+OP('M300 416Q390 430 470 468L440 540H330Q350 470 300 416ZM660 400Q770 410 860 452L820 540H700Q720 460 660 400ZM80 470Q30 500 40 560H-60Q-40 480 80 470Z',c('#55876c'),.34);
 var t='';for(i=0;i<46;i++){var X=-190+i*30+R(-9,9,i),B=R(.26,.42,i+3);t+=cam(c,X,506+R(-22,18,i+60),B)}s+=t;
 s+=sur(c,[[-60,500],[40,470],[140,462],[230,436],[304,414],[380,444],[470,464],[560,436],[640,404],[720,412],[800,440],[900,452],[1010,440],[1100,428]],10)+kule(c,m,304,424,.55)+kule(c,m,648,412,.6)+kule(c,m,470,474,.46)+kule(c,m,862,456,.5)+kule(c,m,120,470,.46);
 s+=duman(m,[[380,500,300,18],[900,496,260,16]])+P('M-200 560Q-40 480 120 500Q250 466 360 470Q450 486 520 516Q640 460 740 452Q870 466 980 516Q1100 490 1200 480V620H-200Z',c('#74a86c'))+OP('M360 470Q450 486 520 516L500 600H380Q420 520 360 470ZM740 452Q870 466 980 516L960 600H790Q820 520 740 452ZM120 500Q60 520 50 600H-80Q-60 500 120 500Z',c('#3f7a52'),.32);
 for(i=0;i<34;i++){X=-150+i*40+R(-10,10,i+9);s+=i%4===1?top(c,X,548+R(-10,12,i+2),9+R(0,5,i),i+7,i%8===1?['#e8a040','#f6c65a','#c97a2c']:0):cam(c,X,546+R(-10,16,i+2),.5+R(0,.3,i))}
 s+=P('M-200 600Q0 520 200 548T420 560T620 548T820 508T1200 560V626H-200Z',c('#62994f'))+OP('M640 545Q730 520 820 508Q960 512 1060 545L1000 626H700Q760 560 640 545ZM60 552Q-20 570 -60 626H-200V600Z',c('#356a42'),.3);
 s+=sur(c,[[-70,566],[10,540],[90,520],[200,522],[300,548],[400,568],[500,560],[600,532],[690,492],[780,468],[880,484],[980,522],[1090,560]],27,1.150)+kule(c,m,214,542,1.250)+kule(c,m,768,506,1.560);
 // 앞쪽 풀숲과 단풍
 s+=P('M-200 606Q100 588 330 601T700 593T1200 600V626H-200Z',c('#7fb45c'));var g='';for(i=0;i<60;i++){X=-60+i*19+R(-6,6,i);var Yq=612+R(-6,8,i+4);g+='M'+F(X)+' '+F(Yq)+'q-1 -5 -3 -7M'+F(X)+' '+F(Yq)+'q0 -6 1 -9M'+F(X)+' '+F(Yq)+'q2 -4 4 -6'}s+=N(g,c('#5c9446'),1.400);
 for(i=0;i<15;i++)s+=top(c,[-20,34,84,146,284,338,392,604,650,694,836,884,934,984,1030][i],620+(i%2)*2,15+i%4*4,i+3,i%3===1?['#e8a040','#f6c65a','#c97a2c']:i%5===2?['#d8604a','#f08a5a','#a8402f']:0);
 return s+Y.marti(300,3,n?'#f6efe3':'#fff')});
// ---- 6 이화원 ----
var yiheyuan=kur('yh',function(c,m,n,sade){var i,X=372,s=dagsira(c,[[-200,470],[-60,420,1],[40,446],[150,424],[420,420],[560,428],[660,398,1],[740,420],[820,384,1],[880,372,1],[950,404],[1040,388,1],[1200,440]],'#a9c4d8','#86a8c6',540);
 // 멀리 옥천산 탑
 s+=P('M852 380h16l-1.500 -8h-13z',c('#e6dccb'))+[0,1,2,3,4].map(function(q){return P('M'+(853+q)+' '+(372-q*8)+'h'+(14-2*q)+'l2 -2.500h'+(-18+2*q)+'z',c('#8a93a8'))+D(855+q,364.500-q*8,10-2*q,5,c('#f3ead8'))}).join('')+N('M860 332v-9',c('#c99a3c'),1.600)+duman(m,[[760,430,300,22],[60,450,220,18]]);
 s+=P('M-200 520Q60 500 170 458Q270 392 372 384Q480 384 570 450Q650 500 770 512T1200 508V560H-200Z',c('#5f9a58'));
 // 만수산 숲: 뒤에서 앞으로
 var A=[];for(i=0;i<74;i++){var x=128+R(0,1,i*3+1)*500,t=Math.min(1,Math.abs(x-X)/262),u=R(0,1,i+77);A.push([x,520-(1-t*t)*(112-u*92),12+R(0,9,i+5),i])}A.sort(function(a,b){return a[1]-b[1]}).forEach(function(q){s+=q[3]%5===0?cam(c,q[0],q[1]+4,.75+R(0,.3,q[3])):top(c,q[0],q[1]+3,q[2],q[3],q[3]%3===1?['#5f9e55','#84c06b','#44793f']:q[3]%7===2?['#a8bf5a','#cfe07e','#7f9a3f']:0)});
 // 불향각을 받친 돌 대와 八자 계단
 var K=c('#8f7f66');s+=P('M300 504L309 434H435L444 504Z',c('#cdbb9c'),' stroke="'+K+'" stroke-width="1"')+tugla(c,c('#a8967a'),306,438,436,503,7)+OP('M372 434H435L444 504H372Z',GECE,.1)+korkuluk(c,309,435,435,14);
 [-1,1].forEach(function(d){var p=function(a,b){return F(X+d*a)+' '+b};s+=P('M'+p(6,440)+'L'+p(16,440)+'L'+p(54,503)+'L'+p(40,503)+'Z',c('#f1e7d5'),' stroke="'+K+'" stroke-width=".8"');var st='';for(i=1;i<17;i++){var u=i/17;st+='M'+p(6+34*u,F(440+63*u))+'L'+p(16+38*u,F(440+63*u))}s+=N(st,c('#b5a68c'),.9)+N('M'+p(5,433)+'L'+p(39,496)+'M'+p(17,433)+'L'+p(55,496),c('#fffaf0'),2.400);for(i=0;i<8;i++){u=i/7;s+=N('M'+p(5+34*u,F(441+63*u))+'v-10M'+p(17+38*u,F(441+63*u))+'v-10',c('#fffaf0'),1.700)}});
 s+=P('M360 503v-17a12 12 0 0 1 24 0v17z',c('#7a4a3a'),' stroke="'+K+'" stroke-width="1"')+P('M363 503v-16a9 9 0 0 1 18 0v16z',n?'#ffd98a':c('#4a2f2c'),YK);
 // 불향각
 s+=kaide(c,326,418,424,11)+cephe(c,m,336,408,392,424,6)+cati(c,X,382,56,17,38,40,YES,{kalk:10,kus:.01})+cephe(c,m,341,403,349,366,5)+cati(c,X,339,49,16,33,35,SARI,{kalk:10,kus:.01})+cephe(c,m,346,398,307,324,4)+cati(c,X,297,42,14,28,30,YES,{kalk:9,kus:.01})+cephe(c,m,351,393,270,283,4)+cati(c,X,260,38,30,4,25,SARI,{sivri:1,kalk:9});
 // 배운전과 곁채, 물가 패루
 [288,456].forEach(function(x){s+=cephe(c,m,x-26,x+26,486,508,4)+cati(c,x,477,36,18,18,28,YES,{kalk:7,kus:.45})});
 // 장랑
 s+=D(120,512,560,20,c('#7a2a28'));var a='',b='',d='';for(i=0;i<=40;i++){x=120+i*14;a+='M'+(x-1.200)+' 511h2.400v21h-2.400z';if(i<40){b+='M'+(x+2)+' 524h10v7h-10z';d+='M'+(x+3)+' 526.500h8M'+(x+7)+' 524v7'}}s+=P(b,c('#c8403a'),' stroke="'+c('#7a2a28')+'" stroke-width=".5"')+N(d,c('#f0a08a'),.7)+P(a,c('#3f9f78'),' stroke="'+c('#1f5c46')+'" stroke-width=".5"')+D(118,508,564,5,c('#2f6fb4'),' stroke-width=".6"')+N('M120 510.500H680',c('#f4c552'),1.300,' stroke-dasharray="6 5"')+uzuncati(c,118,682,508,11,GRI);
 [186,558].forEach(function(x){s+=cephe(c,m,x-20,x+20,504,532,3)+cati(c,x,496,32,15,14,22,GRI,{kalk:7,kus:.45})+cati(c,x,482,24,15,8,14,GRI,{kalk:7,kus:.4})});
 s+=cephe(c,m,338,406,500,532,5)+cati(c,X,490,48,22,26,37,SARI,{kalk:9,kus:.55});
 s+=D(96,532,612,9,c('#e9dfcc'),' stroke="'+c('#a99b86')+'" stroke-width=".8"')+korkuluk(c,100,704,533,15.100);
 s+=D(-200,541,1400,81,'url(#dyh'+m+')',YK)+Y.dalga(m)+Y.parlak(m,500,552,34);
 // 물에 비친 산과 누각
 s+=OP('M120 541H690Q610 560 500 556Q470 572 372 600Q280 572 250 556Q160 560 120 541Z',c('#2f6a52'),.3)+OP('M340 541H404L396 580L372 604L348 580Z',c('#f0b93c'),.3)+N('M330 556h50M384 566h40M340 578h46M366 590h30M200 552h60M470 552h70',c('#d5ecf7'),1.700,' opacity=".6"');
 // 남호도와 십칠공교
 s+=P('M930 566Q960 540 1010 540T1200 552V570Q1040 578 930 566Z',c('#6fab56'))+top(c,1000,552,17,3)+top(c,1050,550,20,5)+cephe(c,m,1072,1112,512,546,3)+cati(c,1092,502,34,18,16,24,SARI,{kalk:8,kus:.5});
 var Q=function(u,y0,y1,y2){var z=1-u;return[z*z*548+2*z*u*744+u*u*968,z*z*y0+2*z*u*y1+u*u*y2]},U='',V='',G='';for(i=0;i<=30;i++){var p=Q(i/30,582,502,560),r=Q(i/30,592,548,574);U+=(i?'L':'M')+F(p[0])+' '+F(p[1]);V='L'+F(r[0])+' '+F(r[1])+V}
 s+=OP('M560 592Q744 556 960 576V584Q750 600 560 598Z','#0f1c4a',.22)+P(U+V+'Z',c('#eee3cf'),' stroke="'+c('#a99b86')+'" stroke-width="1"');var ks='',ko='';for(i=0;i<17;i++){u=.075+i*.0535;p=Q(u,582,502,560);r=Q(u,592,548,574);var R0=8.600-Math.abs(i-8)*.52,yb=r[1]+1.500;ks+='M'+F(p[0]-R0-1.500)+' '+F(yb)+'v'+F(-R0*.7)+'a'+F(R0+1.500)+' '+F(R0+1.500)+' 0 0 1 '+F(2*R0+3)+' 0v'+F(R0*.7)+'z';ko+='M'+F(p[0]-R0)+' '+F(yb)+'v'+F(-R0*.7)+'a'+F(R0)+' '+F(R0)+' 0 0 1 '+F(2*R0)+' 0v'+F(R0*.7)+'z'}
 s+=P(ks,c('#fffaf0'),' stroke="'+c('#a99b86')+'" stroke-width=".7"')+P(ko,n?'#2a3474':c('#3f78a8'),YK);var po='',rl='';for(i=0;i<=34;i++){p=Q(i/34,582,502,560);po+='M'+F(p[0]-1.300)+' '+F(p[1]+1)+'v-9q-1.200 -2.600 1.300 -3.400q2.500 .8 1.300 3.400v9z';rl+=(i?'L':'M')+F(p[0])+' '+F(p[1]-6.500)}s+=N(rl,c('#fffaf0'),2)+N(rl.replace(/ ([\d.]+)(?=L|$)/g,function(_,v){return' '+F(+v+3.500)}),c('#fffaf0'),1.300)+P(po,c('#fffaf0'),' stroke="'+c('#a99b86')+'" stroke-width=".6"');
 // 용선
 if(!sade)s+='<g class="tekne"><g transform="translate(292 594) scale(.95)">'+longzhou(c,m)+'</g></g>';
 [[612,602,.62,1],[646,611,.8,1],[590,614,.55],[682,606,.55],[716,614,.7,1],[180,612,.7,1],[214,604,.5],[430,614,.5]].forEach(function(q){s+=lotus(c,q[0],q[1],q[2],q[3])});
 return s+sogut(c,742,622,1.200,3)+sogut(c,146,622,1.250,6)+Y.marti(300,4,n?'#f6efe3':'#fff')});
// ---- 3 천단 기년전 ----
function yuvarlak(c,cx,y,W,H,t){var s='',j,n=Math.round(W/5),A=c('#2f63b0'),B=c('#1f4684'),L=c('#7fb0e6'),e=W*.09;s+=P('M'+(cx-W)+' '+y+'Q'+cx+' '+(y+e*2.600)+' '+(cx+W)+' '+y+'L'+(cx+W*.7)+' '+(y+e+9)+'Q'+cx+' '+(y+e*2+11)+' '+(cx-W*.7)+' '+(y+e+9)+'Z',c('#22617a'));for(j=-9;j<=9;j++)s+=N('M'+F(cx+j/9*W*.68)+' '+F(y+e+11)+'L'+F(cx+j/9*W*.93)+' '+F(y+e*1.300*(1-Math.pow(j/9,2))+2),j%2?c('#4fb39a'):c('#e8b84a'),1.800);
 s+=P('M'+(cx-W-3)+' '+(y-4)+'Q'+(cx-W*.5)+' '+(y-H*.34)+' '+(cx-t)+' '+(y-H)+'H'+(cx+t)+'Q'+(cx+W*.5)+' '+(y-H*.34)+' '+(cx+W+3)+' '+(y-4)+'Q'+cx+' '+(y+e*2.600)+' '+(cx-W-3)+' '+(y-4)+'Z',A);
 s+=P('M'+(cx+W*.24)+' '+F(y+e*1.150)+'Q'+(cx+W*.7)+' '+F(y+e*.8)+' '+(cx+W+3)+' '+(y-4)+'Q'+(cx+W*.5)+' '+(y-H*.34)+' '+(cx+t)+' '+(y-H)+'H'+(cx+t*.4)+'Z',B,YK+' opacity=".45"');
 for(j=-n;j<=n;j++){var u=j/n;s+=N('M'+F(cx+u*t)+' '+F(y-H+2)+'Q'+F(cx+u*W*.5)+' '+F(y-H*.34+e*.6*(1-u*u))+' '+F(cx+u*W)+' '+F(y-4+(e*1.300+3)*(1-u*u)),B,1.200)}
 return s+N('M'+(cx-W-3)+' '+(y-4)+'Q'+cx+' '+(y+e*2.600)+' '+(cx+W+3)+' '+(y-4),L,3.200)}
function kasnak(c,m,cx,y0,y1,w){var s=P('M'+(cx-w)+' '+y0+'V'+y1+'Q'+cx+' '+(y1+w*.14)+' '+(cx+w)+' '+y1+'V'+y0+'Z',c('#a8302a')),j,I=m==='dusk'?'#ffd98a':c('#f0c878');for(j=-5;j<=5;j++){var a=j/5.500,x=cx+Math.sin(a*1.350)*w/Math.sin(1.350),b=w*.15*Math.cos(a*1.150),dy=w*.07*(1-a*a);s+=D(F(x-b/2),F(y0+5),F(b),F(y1-y0-6+dy),I,' stroke-width=".8"')+N('M'+F(x)+' '+F(y0+6)+'v'+F(y1-y0-8+dy)+'M'+F(x-b/2)+' '+F((y0+y1)/2+dy)+'h'+F(b),c('#a83228'),1)}return s+P('M'+(cx-w-2)+' '+(y0+4)+'Q'+cx+' '+(y0+w*.1+4)+' '+(cx+w+2)+' '+(y0+4)+'V'+(y0-3)+'H'+(cx-w-2)+'Z',c('#22617a'))}
var tiantan=kur('tt',function(c,m,n){var s=tepe(c,'M-200 500Q100 470 300 482T720 478T1200 494','#9cc08a'),i;for(i=0;i<9;i++)s+=cam(c,-60+i*46,548,1.150+i%3*.15)+cam(c,690+i*46,548,1.200+(i+1)%3*.15);
 [[300,700,574,24],[326,674,552,24],[352,648,530,24]].reverse().forEach(function(q){s+=P('M'+q[0]+' '+q[2]+'V'+(q[2]+q[3])+'Q500 '+(q[2]+q[3]+16)+' '+q[1]+' '+(q[2]+q[3])+'V'+q[2]+'Q500 '+(q[2]+16)+' '+q[0]+' '+q[2]+'Z',c('#f3ead8'));for(i=0;i<=22;i++){var x=q[0]+4+i*(q[1]-q[0]-8)/22,u=(x-500)/((q[1]-q[0])/2),d=8*(1-u*u);s+=D(F(x-1.600),F(q[2]-9+d),3.200,11,c('#fffaf0'),' stroke-width=".7"')}s+=N('M'+q[0]+' '+(q[2]-5)+'Q500 '+(q[2]+11)+' '+q[1]+' '+(q[2]-5),c('#fffaf0'),2.400)+N('M'+q[0]+' '+(q[2]+13)+'Q500 '+(q[2]+29)+' '+q[1]+' '+(q[2]+13),c('#cdbfa8'),1.200)});
 s+=kasnak(c,m,500,478,534,96)+yuvarlak(c,500,466,142,42,84)+kasnak(c,m,500,404,428,72)+yuvarlak(c,500,394,112,40,60)+kasnak(c,m,500,336,358,50)+yuvarlak(c,500,326,86,66,7);
 s+='<circle cx="500" cy="250" r="11" fill="'+c('#f2c14a')+'"/>'+D(492,257,16,7,c('#d99a2c'))+'<circle cx="496.500" cy="246" r="3" fill="#fff6cf" stroke="none"/>'+D(484,398,32,20,c('#2f55a0'),' stroke="'+c('#f2c14a')+'" stroke-width="1.600"')+yazi(500,412,'祈年殿',9.500,c('#ffd76a'));
 s+=P('M468 612L478 536H522L532 612Z',c('#fffaf0'));for(i=0;i<9;i++)s+=N('M'+(476-i*.9)+' '+(542+i*8)+'H'+(524+i*.9),c('#cdbfa8'),1.200);
 s+=P('M-200 596Q300 588 500 600T1200 596V624H-200Z',c('#e3d8c4'));for(i=0;i<3;i++)s+=N('M-200 '+(606+i*6)+'H1200',c('#c9bba2'),1);
 return s+Y.marti(330,3,n?'#f6efe3':'#fff')});
// ---- 5 후통 골목 ----
var hutong=kur('ht',function(c,m,n){var s='',i;for(i=0;i<9;i++)s+=top(c,-40+i*134,480,34+i%3*8,i+4);
 // 뒤쪽 기와지붕
 [[60,470,120],[300,462,110],[560,466,120],[800,460,130],[980,470,110]].forEach(function(q){s+=D(q[0]-q[2]+18,q[1],q[2]*2-36,60,c('#a9a8b0'))+cati(c,q[0],q[1],q[2],38,q[2]*.62,q[2]-22,GRI,{kalk:9,kus:.7})});
 function tugla(x0,x1,y0,y1){var t=D(x0,y0,x1-x0,y1-y0,c('#9fa0ac')),r,x;for(r=0;y0+r*9<y1;r++)t+=N('M'+x0+' '+(y0+r*9)+'H'+x1,c('#7f8292'),.900);for(r=0;y0+r*9<y1-4;r++)for(x=x0+(r%2?9:20);x<x1;x+=22)t+=N('M'+x+' '+(y0+r*9)+'v9',c('#7f8292'),.900);return t}
 s+=tugla(-200,372,500,620)+tugla(628,1200,500,620);
 [[-200,374],[626,1200]].forEach(function(q){s+=P('M'+(q[0]-6)+' 502L'+(q[0]+6)+' 482H'+(q[1]-6)+'L'+(q[1]+6)+' 502Z',c('#8a93a8'));for(i=q[0]+4;i<q[1];i+=10)s+=N('M'+i+' 501V484',c('#68718a'),1.300);s+=D(q[0],478,q[1]-q[0],6,c('#b6bccb'))});
 // 붉은 대문
 s+=D(384,470,232,150,c('#8f929f'))+D(404,476,192,144,c('#7a2a26'))+D(418,494,164,122,c('#5a201e'))+D(424,498,74,118,c('#c8302c'))+D(502,498,74,118,c('#c8302c'));[424,502].forEach(function(x){for(i=0;i<4;i++)for(var j=0;j<4;j++)s+='<circle cx="'+(x+13+i*16)+'" cy="'+(510+j*13)+'" r="2.600" fill="'+c('#f2c14a')+'" stroke-width=".6"/>'});
 [488,512].forEach(function(x){s+='<circle cx="'+x+'" cy="572" r="5.500" fill="'+c('#d99a2c')+'"/><circle cx="'+x+'" cy="578" r="5" fill="none" stroke="'+c('#d99a2c')+'" stroke-width="2"/>'});
 s+=D(404,476,192,17,c('#22617a'))+[432,466,500,534,568].map(function(x){return'<circle cx="'+x+'" cy="484.500" r="5" fill="'+c('#e8b84a')+'" stroke-width=".8"/>'}).join('')+cati(c,500,462,146,44,96,112,GRI,{kalk:13});
 // 춘련과 복 글자
 [[408,'平安'],[592,'吉祥']].forEach(function(q){s+=D(q[0]-9,500,18,78,c('#e0302c'),' stroke-width=".8"')+yazi(q[0],524,q[1][0],13,c('#ffd76a'))+yazi(q[0],558,q[1][1],13,c('#ffd76a'))});
 s+=fener(c,m,392,478,1.150,1)+fener(c,m,608,478,1.150,2.300);
 // 벽 창, 감나무
 s+=[250,720].map(function(x){return'<circle cx="'+x+'" cy="548" r="26" fill="'+c('#e6dfd2')+'"/><circle cx="'+x+'" cy="548" r="20" fill="'+(n?'#ffd98a':c('#7a8a94'))+'"/>'+N('M'+(x-20)+' 548h40M'+x+' 528v40M'+(x-14)+' 534l28 28M'+(x+14)+' 534l-28 28',c('#8f3a30'),2)}).join('');
 var K='';for(i=0;i<16;i++)K+='<circle cx="'+F(690+R(-52,54,i+3))+'" cy="'+F(434+R(-30,34,i+30))+'" r="5" fill="'+c('#f08a2c')+'" stroke-width=".8"/>';s+=P('M684 620C690 560 676 520 690 470L698 470C690 520 704 560 696 620Z',c('#6b4a3a'))+top(c,692,508,56,3,['#8fae5c','#a8c470','#6f8f4a']).replace(/^<rect[^>]*>/,'')+ek(692,470,'agsal',K,3);
 return s+bisiklet(c,284,620,1)+bisiklet(c,806,620,1)});
// ---- 7 전문대가 ----
var qianmen=kur('qm',function(c,m,n){var s='',i;
 // 멀리 정양문
 s+=D(430,470,140,60,c('#a8a0a0'))+P('M486 530v-26a14 14 0 0 1 28 0v26z',n?'#ffd98a':c('#5a5058'))+cephe(c,m,442,558,430,466,8)+cati(c,500,424,78,24,56,60,YES,{kus:.6})+cephe(c,m,452,548,376,398,6)+cati(c,500,370,66,28,40,50,YES,{kus:.7});
 s+=P('M400 530H600L640 624H360Z',c('#d9cdb8'));for(i=0;i<5;i++)s+=N('M'+(394-i*8)+' '+(542+i*17)+'H'+(606+i*8),c('#bfb09a'),1);
 s+=dukkan(c,m,20,116,206,{p:3,d:'#a8a29c',a:'书店',i:'#6b4a3a',t:DK.kitap})+dukkan(c,m,140,126,226,{p:3,d:'#c8604a',a:'茶馆',r:YES,t:DK.cay})+dukkan(c,m,270,132,210,{p:3,d:'#b8a890',a:'烤鸭店',b:16,r:GRI,sk:'#8f1c24',t:DK.kaoya});
 s+=dukkan(c,m,598,132,214,{p:3,d:'#c25a44',a:'包子铺',b:16,r:YES,t:DK.baozi})+dukkan(c,m,734,120,204,{p:3,d:'#a8a29c',a:'茶叶',t:DK.cay})+dukkan(c,m,858,122,222,{p:3,d:'#c8604a',a:'书店',r:YES,i:'#6b4a3a',t:DK.kitap});
 // 줄에 매단 홍등롱
 s+=N('M262 420Q500 476 740 420M262 372Q500 420 740 372',c('#6b4a3a'),1.300);[[318,431],[378,441],[440,447],[560,447],[622,441],[682,431]].forEach(function(q,i){s+=fener(c,m,q[0],q[1],1,i*.7)});[[348,392],[414,400],[586,400],[652,392]].forEach(function(q,i){s+=fener(c,m,q[0],q[1],.85,i*.9+.4)});
 return s+Y.marti(280,3,n?'#f6efe3':'#fff')});
// ---- 시작 화면: 북경의 모든 것 ----
function hepsi(m){gl=0;var k='r',n=m==='dusk',s=Y.bas(k,m).replace(/(<linearGradient id="h[^>]*>).*?<\/linearGradient>/,function(_,b){return b+(n?['#3d0d18','#74172a','#b03a34','#e0703f','#f2a860']:['#a01d26','#c7352f','#e8654a','#ffae72','#ffe0ac']).map(function(q,j){return'<stop offset="'+[0,.4,.66,.82,.9][j]+'" stop-color="'+q+'"/>'}).join('')+'</linearGradient>'})+Y.gok(k,m),i,A=s.length;function c(q){return kar(q,m)}
 s+=P('M-200 470L-80 400L40 440L180 340L300 400L420 300L560 396L700 312L840 410L960 350L1200 440V620H-200Z',c('#e39a78'))+P('M-200 510Q-40 430 120 456Q240 400 330 388Q420 400 500 446Q600 384 690 376Q790 392 880 448Q1020 470 1200 430V620H-200Z',c('#b9a878'));
 s+=sur(c,[[60,470],[170,452],[260,410],[330,382],[410,420],[500,448],[590,420],[684,372],[770,404],[870,452],[980,452]],12)+kule(c,m,330,394,.74)+kule(c,m,684,384,.78)+kule(c,m,500,460,.6);
 s+=P('M-200 540Q0 490 220 506Q380 490 520 500Q700 484 800 502Q1000 496 1200 520V626H-200Z',c('#8fc070'));for(i=0;i<12;i++)s+=top(c,-40+i*96+R(-10,10,i),548+R(-6,10,i+3),16+i%4*4,i+3);
 // 천단 (왼쪽)
 s+='<g transform="translate(-6 -2) scale(1)"><g transform="translate(330 584) scale(.56) translate(-500 -612)">';[[326,674,572,28],[352,648,548,28]].reverse().forEach(function(q){s+=P('M'+q[0]+' '+q[2]+'V'+(q[2]+q[3])+'Q500 '+(q[2]+q[3]+16)+' '+q[1]+' '+(q[2]+q[3])+'V'+q[2]+'Q500 '+(q[2]+16)+' '+q[0]+' '+q[2]+'Z',c('#f3ead8'))+N('M'+q[0]+' '+(q[2]-5)+'Q500 '+(q[2]+11)+' '+q[1]+' '+(q[2]-5),c('#fffaf0'),4)});
 s+=kasnak(c,m,500,494,552,96)+yuvarlak(c,500,482,142,42,84)+kasnak(c,m,500,418,444,72)+yuvarlak(c,500,408,112,40,60)+kasnak(c,m,500,348,372,50)+yuvarlak(c,500,338,86,66,7)+'<circle cx="500" cy="262" r="12" fill="'+c('#f2c14a')+'"/></g></g>';
 // 자금성 (오른쪽)
 s+='<g transform="translate(664 594) scale(.62) translate(-500 -584)">';s+=taihe(c,m,{iki:1})+'</g>';
 // 후통 대문과 가게 (넓은 화면)
 s+='<g transform="translate(110 618) scale(.7) translate(-140 -618)">'+dukkan(c,m,80,126,206,{p:3,d:'#c8604a',a:'茶馆',r:YES,t:DK.cay})+'</g><g transform="translate(880 618) scale(.7) translate(-140 -618)">'+dukkan(c,m,80,126,206,{p:3,d:'#b8a890',a:'烤鸭店',sk:'#8f1c24',t:DK.kaoya})+'</g>';
 s+=P('M-200 594Q200 580 500 592T1200 590V624H-200Z',c('#7fb45c'));for(i=0;i<44;i++){var x=-20+i*24+R(-6,6,i+3),y=606+R(-3,9,i+9),L=c(['#f27a9a','#ffd54a','#fff4f0','#e8505c','#c98ad8'][i%5]);s+=N('M'+F(x)+' '+F(y+8)+'v-8',c('#4f8a4a'),1.500)+'<circle cx="'+F(x)+'" cy="'+F(y-2)+'" r="3.600" fill="'+L+'" stroke-width=".7"/><circle cx="'+F(x)+'" cy="'+F(y-2)+'" r="1.200" fill="'+c('#e8a030')+'" stroke="none"/>'}
 // 연과 하늘 등롱
 function ucurtma(X,Y0,b,g){return'<g transform="translate('+X+' '+Y0+') scale('+b+')"><g class="tekne" style="animation-delay:-'+g+'s">'+N('M0 26C-10 70 20 110 -16 170','#ffffff',1,' opacity=".6"')+P('M0 -10C-14 -34 -48 -34 -58 -14C-50 -4 -32 2 -14 4C-26 12 -30 24 -22 34C-12 30 -4 20 0 10C4 20 12 30 22 34C30 24 26 12 14 4C32 2 50 -4 58 -14C48 -34 14 -34 0 -10Z',c('#e8483c'))+P('M-10 -8C-20 -22 -38 -24 -46 -14C-36 -8 -22 -4 -10 -2ZM10 -8C20 -22 38 -24 46 -14C36 -8 22 -4 10 -2Z',c('#ffd54a'))+N('M0 -14V26',c('#4a2a30'),3.600)+N('M-2 -16q-4 -8 -9 -9M2 -16q4 -8 9 -9',c('#4a2a30'),1.600)+'<circle cx="-36" cy="-15" r="3" fill="'+c('#3f7fc0')+'" stroke="none"/><circle cx="36" cy="-15" r="3" fill="'+c('#3f7fc0')+'" stroke="none"/></g></g>'}
 function gokfener(X,Y0,b,g,f){return'<g transform="translate('+X+' '+Y0+') scale('+b+')"><g class="tekne" style="animation-delay:-'+g+'s">'+(n?'<circle r="46" fill="#ffcf80" opacity=".16" stroke="none"/>':'')+P('M-20 22C-28 -4 -24 -34 0 -36S28 -4 20 22Q0 28 -20 22Z',c(f))+P('M-8 24C-12 -2 -10 -30 0 -36C10 -30 12 -2 8 24Q0 26 -8 24Z','#ffffff',YK+' opacity=".22"')+yazi(0,4,'福',17,'#fff3cf')+N('M-20 22Q0 28 20 22',c('#8f3a1c'),2)+'<circle cy="25" r="3.400" fill="#ffe27a" stroke="none"/></g></g>'}
 s+=ucurtma(330,290,.8,0)+ucurtma(700,250,.62,1.4)+gokfener(404,372,.6,2,'#e8683c')+gokfener(610,338,.76,.7,'#e0483c')+gokfener(560,424,.42,1.3,'#f08a3c')+gokfener(150,250,.9,1.7,'#e0483c')+gokfener(870,310,.8,.4,'#e8683c');
 s+=Y.marti(420,4,n?'#f6efe3':'#fff')+Y.zemin(k,m,'#8f2f2c');s=s.slice(0,A)+M.renkli(s.slice(A));
 function kc(a,o){var z={},q;for(q in KIY[a])z[q]=KIY[a][q];for(q in o)z[q]=o[q];return z}
 s+=Y.halay([kc('qi',{x:293,bos:[-24,-94]}),kc('xiaolong',{x:334}),kc('nai',{x:375}),kc('meimei',{x:411,s:.49,bos:[26,-90]})],640,m)+Y.halay([kc('cocuk',{x:589,s:.49,bos:[-26,-90]}),kc('han',{x:626}),kc('wang',{x:667}),kc('genc',{x:708,bos:[25,-92]})],640,m)+kedi(752,3,.42);
 return s+'</svg>'}
// ---------- 앱에 넣기 ----------
M.L.length=0;[['qm','전문대가','前门大街',qianmen],['gg','자금성 태화전','故宫太和殿',gugong],['ht','후통 골목','胡同',hutong],['tt','천단 기년전','天坛祈年殿',tiantan],['jl','자금성 각루','故宫角楼',jiaolou],['yh','이화원','颐和园',yiheyuan],['cc','만리장성','万里长城',changcheng]].forEach(function(q){M.L.push({id:q[0],tr:q[1],ko:q[1],zh:q[2],f:q[3]})});
DSC.turkiye=function(m){if(m==='auto'||!m)m=DSC.istMode();if(m==='night')m='dusk';return M.murekkep(hepsi(m),1)};
// 이야기 속 사람들: a 샤오메이, m 샤오룽, u 왕 아저씨
var KOL={wave:[[-17,-38],[28,-94]],stand:[[-17,-38],[17,-38]],book:[[-12,-52],[12,-52]],cheer:[[-28,-96],[28,-96]],can:[[-17,-38],[27,-72]],kutu:[[-34,-54],[-12,-52]]};
function kitapci(c,r){return'<g transform="translate(0 -50)">'+P('M0 -7C-5 -10.500 -13 -11 -18.500 -10V7C-13 6 -5 6.500 0 10C5 6.500 13 6 18.500 7V-10C13 -11 5 -10.500 0 -7Z',r)+N('M0 -7V10',karis(r,'#2a2140',.35),1.200)+yazi(0,3.500,'中文',9.500,'#fff')+'</g>'}
// 법랑 물뿌리개: 금테, 모란 무늬, 긴 주둥이와 물구멍 꼭지
function kova(){var K='#1d5560',e=' stroke="'+K+'" stroke-width="1.100"',G='#f2c14a',GK=' stroke="#8a5a1c" stroke-width=".9"',i,s='';
 s+=N('M-13 20C-27 18 -27 38 -13 37',K,5)+N('M-13 20C-27 18 -27 38 -13 37',G,2.800);
 s+=P('M17 38C28 38 31 27 36 14C38 8 41 3 45 -1L50 3C46 8 44 12 42 18C38 32 33 45 17 46Z','#37a7b5',e)+N('M22 41C31 39 34 29 38.500 17','#a6e6ea',1.400)+N('M15 22L36 17',G,2)+P('M28.500 33l6.500 3.500l-1.600 3l-6.800 -3.800z',G,GK);
 s+=P('M42 -3C46 -8 54 -4 57 1L52 9C46 8 40 4 42 -3Z',G,GK)+'<ellipse cx="55" cy="5.500" rx="3.400" ry="7" transform="rotate(32 55 5.500)" fill="#fff3cf"'+GK+'/>';for(i=0;i<5;i++)s+='<circle cx="'+[54,56.500,53.500,57.500,55][i]+'" cy="'+[2,3.500,7,7,10][i]+'" r=".8" fill="#6b4218" stroke="none"/>';
 s+=P('M-14 14C-18 21 -18 37 -14 45H18C22 37 22 21 18 14Z','#37a7b5',e)+OP('M8 14C13 22 13 37 9 45H18C22 37 22 21 18 14Z','#17616e',.4)+OP('M-11 17C-14 24 -14 35 -11.500 42L-8 42C-10 35 -10 24 -7 17Z','#d6fbfb',.6);
 s+=P('M-15.500 41C-14 43 -14.500 46 -13 48H17C18.500 46 18 43 19.500 41Z',G,GK)+N('M-16 19Q2 23.500 20 19',G,2);
 s+='<ellipse cx="2" cy="14" rx="16.500" ry="4.200" fill="'+G+'"'+GK+'/><ellipse cx="2" cy="14.200" rx="13.200" ry="2.800" fill="#0f4550" stroke="none"/>'+P('M-10.500 15Q-4 13.600 2 15T14.500 15Q9 17.400 2 17.400T-10.500 15Z','#9fe4f5',YK);
 s+=P('M-1 38C-8 38 -10 34 -9 31C-4 31 -1 34 -1 38ZM4 38C11 38 13 34 12 31C7 31 4 34 4 38Z','#3f9a5c',' stroke="#1f5c38" stroke-width=".6"');for(i=0;i<5;i++)s+='<ellipse cx="1.500" cy="26" rx="3.400" ry="4.400" transform="rotate('+i*72+' 1.500 30)" fill="#f2728f" stroke="#a83254" stroke-width=".6"/>';s+='<circle cx="1.500" cy="30" r="2.600" fill="#ffe07a" stroke="#b8791c" stroke-width=".6"/>';
 return s+N('M-9 13C-11 -6 14 -8 13 12',K,4.800)+N('M-9 13C-11 -6 14 -8 13 12',G,2.800)+N('M-5.500 1Q2 -4.500 8.500 .5','#c8303a',3.800)}
DSC.person=function(w,x,y,s,poz,ters){var K=KOL[poz]||KOL.stand,ad=w==='a'?'meimei':w==='u'?'nai':'xiaolong',b=s*.92,g=kisi(ad,0,0,1,'day',K[0],K[1])+(poz==='book'?kitapci(null,w==='a'?'#d8303c':'#2f6fc0'):'')+(poz==='can'?'<g transform="translate(27 -70) rotate(12)">'+kova()+'</g>':'');if(ters)g=g.replace(/<text /g,'<text transform="scale(-1 1)" ');return M.renkli('<g transform="translate('+x+' '+y+') scale('+(ters?-b:b)+' '+b+')">'+g+'</g>')};
DSC.amca=function(x,y,s){return M.renkli('<g transform="translate('+x+' '+y+') scale('+s*.98+')">'+kisi('nai',0,0,1,'day',KOL.kutu[0],[17,-38])+'</g>')};
var OK=['qi','yeye','kiz','genc','nai','xiaolong','han','qi2'],oi=0;DSC.halk=function(x,y,s,o){var r=['#d8303c','#2f6fc0','#2f8f5b','#d8303c'][oi%4],a=OK[oi++%8],g=kisi(a,0,0,1,'day',KOL.book[0],KOL.book[1])+kitapci(null,r);return M.renkli('<g class="halk"><g transform="translate('+x+' '+y+') scale('+s*.95+')">'+g+'</g></g>')};
// 날아가는 장면과 게임에서 쓰는 조각
function parca(vb,w,h,f){return M.murekkep(M.ince('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+vb+'"><defs></defs>'+f(function(q){return q})+'</svg>'),1)}
window.BEIJING={kisi:function(a,x,y,s,m,hl,hr){return M.renkli(kisi(a,x,y,s,m||'day',hl,hr))},fener:fener,tanghulu:tanghulu,cati:cati,taihe:taihe,longzhou:longzhou,korkuluk:korkuluk,lotus:lotus,aslan:aslan,SARI:SARI,YES:YES,GRI:GRI,sur:sur,kule:kule,top:top,cephe:cephe,yuvarlak:yuvarlak,kasnak:kasnak,dukkan:dukkan,DK:DK,yazi:yazi,P:P,N:N,D:D,kaide:kaide,
 saheo:function(){return parca('310 262 380 330',760,660,function(c){return taihe(c,'day')})},
 tian:function(){return parca('320 236 360 380',540,570,function(c){var s='';[[326,674,572,28],[352,648,548,28]].reverse().forEach(function(q){s+=P('M'+q[0]+' '+q[2]+'V'+(q[2]+q[3])+'Q500 '+(q[2]+q[3]+16)+' '+q[1]+' '+(q[2]+q[3])+'V'+q[2]+'Q500 '+(q[2]+16)+' '+q[0]+' '+q[2]+'Z','#f3ead8')});return s+kasnak(c,'day',500,494,552,96)+yuvarlak(c,500,482,142,42,84)+kasnak(c,'day',500,418,444,72)+yuvarlak(c,500,408,112,40,60)+kasnak(c,'day',500,348,372,50)+yuvarlak(c,500,338,86,66,7)+'<circle cx="500" cy="262" r="12" fill="#f2c14a"/>'})},
 surdag:function(v){return parca('0 0 420 250',630,375,function(c){var s=P('M0 250Q30 150 90 120T200 40T300 110T420 250Z',v?'#7fae8c':'#6fa468')+P('M200 40T300 110T420 250H230Q260 140 200 40Z','#4d8a62',YK+' opacity=".35"'),i;s+=v?sur(c,[[30,214],[80,150],[140,110],[200,58],[262,96],[320,150],[390,226]],13):sur(c,[[20,226],[90,170],[150,150],[200,66],[250,120],[330,140],[396,226]],14);s+=kule(c,'day',200,72,.85)+kule(c,'day',v?80:320,v?160:152,.6);for(i=0;i<16;i++)s+=cam(c,20+i*26,250,.55+R(0,.4,i));return s})},
 dukkanlar:function(i){return parca('0 0 270 250',540,500,function(c){return'<g transform="translate(0 -370)">'+(i?dukkan(c,'day',12,120,206,{p:3,d:'#c25a44',a:'包子铺',b:16,r:YES,t:DK.baozi})+dukkan(c,'day',138,118,218,{p:3,d:'#a8a29c',a:'书店',i:'#6b4a3a',t:DK.kitap}):dukkan(c,'day',12,122,218,{p:3,d:'#c8604a',a:'茶馆',r:YES,t:DK.cay})+dukkan(c,'day',140,118,204,{p:3,d:'#b8a890',a:'烤鸭店',b:16,sk:'#8f1c24',t:DK.kaoya}))+'</g>'})},
 fenerR:function(){return parca('-16 -2 32 36',128,144,function(c){return fener(c,'day',0,0,1,0)})}};
})();
