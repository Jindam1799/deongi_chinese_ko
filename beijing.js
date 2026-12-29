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
 var gy=ky+50;s+=D(x+3,gy+22,w-6,y-gy-22,c(o.i||'#5a2a26'));k=o.t(c,x+3,gy+22,w-6,y-gy-22,n);s+=k;for(k in DK)if(DK[k]===o.t&&w>114)s+=dukkanci(c,m,x,w,k);[x,x+w-7].forEach(function(q){s+=D(q,gy,7,y-gy,c('#c23a2e'))+D(q-1.500,y-8,10,8,c('#d9cdb8'))});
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
// 용머리 (진행 방향 오른쪽): 세 겹 갈기, 마디 뿔, 겹비늘, 금테 눈, 들린 코, 벌린 입
function ejder(c){var G=c('#f2bd42'),G2=c('#d8952a'),G3=c('#ffe39a'),K=c('#7a3f16'),e=' stroke="'+K+'" stroke-width="2.600" stroke-linejoin="round"',T=c('#2f9f86'),T2=c('#1f7a68'),T3=c('#8fdcc6'),Tk=' stroke="'+c('#17584c')+'" stroke-width="2.200" stroke-linejoin="round"',R1=c('#e0502f'),R2=c('#ff9a5a'),Rk=' stroke="'+c('#8f2418')+'" stroke-width="2.200" stroke-linejoin="round"',I=c('#fff3d2'),I2=c('#d9b27a'),DK1=' stroke="'+K+'" stroke-width="1.300" stroke-linejoin="round"',i,j,s='';
 // 갈기
 s+=P('M-12 -60C-44 -90 -70 -78 -92 -98C-92 -80 -78 -68 -62 -62C-84 -60 -102 -56 -120 -66C-114 -46 -94 -38 -74 -40C-92 -34 -104 -20 -122 -22C-108 -4 -86 -6 -68 -16C-80 -2 -86 14 -102 20C-84 30 -66 20 -54 6C-60 22 -58 36 -68 50C-48 50 -34 32 -28 12Z',T2,Tk);
 s+=P('M-12 -56C-38 -80 -58 -72 -76 -86C-74 -70 -64 -62 -52 -56C-70 -54 -82 -50 -96 -54C-90 -40 -74 -34 -60 -36C-74 -28 -84 -20 -98 -18C-84 -6 -70 -10 -56 -18C-64 -4 -68 8 -80 14C-66 20 -54 12 -44 2C-48 16 -46 26 -54 36C-40 36 -30 24 -26 10Z',T,Tk)+N('M-20 -58Q-44 -72 -66 -76M-26 -46Q-54 -50 -84 -48M-30 -32Q-58 -26 -86 -16M-32 -14Q-50 0 -68 10M-30 2Q-38 18 -46 30',T3,1.900);
 s+=P('M-14 -46C-32 -62 -46 -58 -60 -66C-57 -52 -48 -46 -38 -44C-50 -40 -58 -32 -71 -34C-62 -22 -48 -22 -38 -28C-44 -16 -44 -6 -53 4C-38 7 -28 -4 -22 -16Z',R1,Rk)+N('M-20 -46Q-36 -54 -50 -57M-26 -32Q-44 -30 -58 -30M-28 -20Q-38 -10 -44 0',R2,1.800);
 // 뿔
 s+=P('M-15 -58C-28 -76 -25 -94 -43 -109C-55 -117 -68 -115 -77 -125C-74 -107 -60 -105 -49 -98C-59 -96 -69 -98 -79 -93C-66 -83 -51 -86 -41 -88C-37 -76 -33 -64 -26 -52Z',I,e)+OP('M-24 -56C-34 -72 -33 -90 -49 -102L-43 -103C-29 -91 -28 -76 -17 -60Z',I2,.55)+P('M8 -64C-1 -84 6 -100 -4 -119C-10 -130 -21 -134 -23 -146C-35 -128 -24 -119 -17 -109C-27 -111 -34 -117 -43 -116C-36 -101 -23 -98 -13 -96C-13 -84 -11 -72 -6 -60Z',I,e)+OP('M-4 -62C-10 -80 -6 -96 -13 -110L-8 -112C1 -98 -4 -82 5 -65Z',I2,.55)+N('M-23 -66q7 -3 8 -8M-29 -76q7 -2 9 -7M-32 -87q6 0 9 -5M-6 -72q8 0 10 -4M-9 -83q7 0 10 -4M-9 -94q7 0 9 -4',c('#b8864a'),2);
 // 입안, 혀, 턱수염
 s+=P('M6 -2L112 -26L104 16L60 30L4 26Z',c('#6e101c'),e)+P('M18 24C40 24 54 8 76 5C92 3 102 6 114 -4C116 11 104 19 90 18C72 17 58 31 32 31Z',c('#f0607a'),' stroke="'+c('#a82a44')+'" stroke-width="1.800"')+N('M30 26C50 24 62 13 84 10',c('#ffb0bc'),2.400);
 s+=P('M2 32C0 52 8 64 0 82C20 76 27 60 27 47C33 63 44 70 42 90C57 78 57 58 49 45C60 54 72 56 78 71C86 56 78 45 68 36Z',T2,Tk)+P('M6 34C6 48 12 58 9 70C20 64 24 54 24 44C32 56 42 62 42 76C51 66 51 54 45 42C56 50 66 50 72 60C76 50 72 44 64 36Z',T,Tk)+N('M14 40q4 10 0 22M34 44q8 10 9 22M54 42q9 5 14 11',T3,1.800);
 // 아래턱
 s+=P('M-8 12C6 26 30 32 54 26C70 22 82 22 92 10C98 2 111 5 109 18C105 37 84 45 58 47C28 51 -2 47 -18 28Z',G,e)+OP('M-14 30C4 45 30 47 58 44C84 41 102 34 107 18C109 34 86 46 58 47C28 51 -2 47 -18 28Z',G2,.8)+N('M10 34q30 6 60 -3',G3,2.600)+N('M20 41v5M34 42.500v5M48 42v5M62 40v5M76 37l2 4.500',K,1.200)+P('M88 17l3 -19l8 12zM72 23l3 -11l7 8zM57 27l3 -10l7 8zM42 29l2 -8l7 7zM28 29l2 -7l6 7z',c('#fffbea'),DK1);
 // 머리와 들린 코
 s+=P('M-36 10C-48 -18 -40 -54 -14 -64C6 -72 26 -72 38 -60C46 -52 54 -46 66 -48C78 -50 82 -64 98 -68C116 -72 132 -62 132 -48C140 -42 140 -26 130 -20C122 -14 114 -20 106 -18C96 -8 88 -16 78 -12C68 -4 58 -10 48 -6C36 -2 24 0 16 10C10 22 0 32 -14 32C-28 30 -34 22 -36 10Z',G,e)+OP('M-36 10C-34 22 -28 30 -14 32C0 32 10 22 16 10C24 0 36 -2 48 -6C58 -10 68 -4 78 -12C88 -16 96 -8 106 -18C114 -20 122 -14 130 -20C136 -24 138 -31 137 -37C128 -26 116 -30 104 -27C94 -20 84 -26 74 -22C62 -16 52 -20 40 -16C24 -10 12 -4 4 8C-6 20 -24 20 -36 10Z',G2,.62)+N('M46 -55C54 -45 62 -42 71 -44C81 -47 87 -59 99 -63',G3,3);
 // 겹비늘
 var pul='',isik='';[[-30,-30,4],[-24,-20,5],[-31,-10,5],[-25,0,4],[-29,10,3],[-23,19,2]].forEach(function(q){for(j=0;j<q[2];j++){pul+='M'+(q[0]+j*11)+' '+q[1]+'q5.500 8.500 11 0';isik+='M'+(q[0]+j*11+2)+' '+(q[1]-1)+'q3.500 4.500 7 0'}});s+=N(pul,K,1.500,' opacity=".75"')+N(isik,G3,1.100,' opacity=".8"');
 // 윗니와 붉은 입술
 s+=P('M106 -18l7 25l10 -24zM92 -13l3 11l7 -11zM78 -13l4 12l8 -12zM62 -8l4 11l7 -11zM47 -5l3 10l7 -11zM32 -2l3 9l7 -10z',c('#fffbea'),DK1);var LP='M131 -21C122 -15 114 -21 106 -19C96 -9 88 -17 78 -13C68 -5 58 -11 48 -7C36 -3 24 -1 15 11';s+=N(LP,c('#8f1c1c'),6.400)+N(LP,c('#e0402f'),4)+N('M126 -20C118 -18 112 -21 105 -20C96 -12 88 -18 77 -14.500',c('#ff9a80'),1.200);
 // 구름 모양 코와 주름
 s+=P('M100 -44C96 -56 108 -66 118 -60C128 -64 137 -52 130 -44C132 -36 120 -32 115 -38C108 -34 100 -36 100 -44Z',c('#f9d77a'),e)+'<ellipse cx="121" cy="-47" rx="5" ry="3.900" transform="rotate(-18 121 -47)" fill="'+c('#5a2412')+'" stroke="none"/>'+N('M106 -45C105 -52 112 -55 115 -50',K,1.700)+N('M94 -58q-6 8 -2 16M85 -54q-6 7 -3 13M76 -47q-4 5 -2 10',c('#a8641a'),2.100);
 // 뺨 지느러미와 귀
 s+=P('M-2 4C-16 0 -28 4 -42 -3C-38 10 -28 15 -20 16C-31 20 -38 27 -52 25C-43 38 -27 38 -16 31C-20 40 -22 47 -32 52C-12 54 6 38 10 18Z',R1,Rk)+N('M0 8Q-16 6 -32 4M0 14Q-18 20 -40 27M4 20Q-6 34 -20 46',R2,2)+P('M-18 -52C-34 -60 -42 -53 -56 -58C-50 -42 -35 -35 -18 -38Z',G,e)+P('M-22 -49C-32 -53 -39 -50 -47 -52C-42 -43 -33 -40 -22 -42Z',c('#d8402f'),YK);
 // 금테 눈
 s+='<ellipse cx="24" cy="-39" rx="18" ry="16" fill="'+c('#c8302c')+'"'+e+'/><ellipse cx="24" cy="-39" rx="14.500" ry="13" fill="#fffbea" stroke="'+c('#f2c14a')+'" stroke-width="2.200"/><circle cx="28" cy="-38" r="9" fill="'+c('#e08a1c')+'" stroke="#5a2a10" stroke-width="1.400"/><circle cx="29" cy="-38" r="5.600" fill="#1d120c" stroke="none"/><circle cx="31.500" cy="-41.500" r="2.500" fill="#fff" stroke="none"/><circle cx="26" cy="-34.500" r="1.200" fill="#fff" stroke="none"/>';
 // 눈썹 불꽃과 이마 장식
 s+=P('M48 -46C42 -58 27 -62 12 -56C3 -54 -3 -47 -14 -49C-10 -57 -5 -60 0 -62C-9 -64 -14 -68 -23 -68C-12 -80 1 -78 10 -73C10 -80 7 -85 4 -90C20 -88 27 -79 29 -73C33 -76 35 -81 37 -86C48 -73 52 -58 48 -46Z',T,Tk)+N('M2 -61q18 -6 33 7M-7 -68q8 -4 14 -2M38 -76q5 8 6 16',T3,2)+P('M4 -65C-2 -77 8 -85 14 -77C20 -85 30 -77 24 -65Q14 -59 4 -65Z',c('#f2c14a'),e)+'<circle cx="14" cy="-70" r="4.200" fill="'+c('#d8303c')+'" stroke="'+K+'" stroke-width="1.200"/><circle cx="12.800" cy="-71.500" r="1.300" fill="#ffd9d0" stroke="none"/>';
 // 길게 물결치는 수염
 ['M126 -28C148 -34 152 -6 174 -14C192 -20 196 -44 180 -48','M110 -20C128 -8 124 22 146 30C164 36 176 20 168 8'].forEach(function(q){s+=N(q,K,6.600)+N(q,c('#f0a83c'),3.800)+N(q,G3,1.200)});
 return s}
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
// ---------- 북적이는 거리: 여행객, 점원, 노점상, 자전거, 삼국지 인물 ----------
var EKK={
 gezgin1:{tip:'uzun',giy:'bluz',ust:'#5fb0a0',alt:'#5a6f9a',sac:'#d9a24e',ten:'#fbdcc4',pab:'#fffaf0',canta:1},
 gezgin2:{tip:'kasket',giy:'cizgili',ust:'#4f86c6',alt:'#c9b088',sapka:'#e8d8b0',sac:'#6b452c',ten:'#f6d2b2',pab:'#e9e4da',spor:1},
 gezgin3:{tip:'kivir',giy:'kazak',ust:'#e8663c',alt:'#3f4a6b',sac:'#1f1719',ten:'#9a6844',pab:'#fffaf0',spor:1},
 gezgin4:{tip:'kisa',giy:'gomlek',ust:'#7fb8d8',alt:'#8a7a5c',sac:'#a85a30',ten:'#fbd8bc',pab:'#4a352c',canta:1},
 gezgin5:{tip:'uzun',giy:'elbise',ust:'#f0c040',sac:'#2a1a18',ten:'#c98e62',pab:'#fffaf0',kusak:'#d8602c'},
 rehber:{tip:'kasket',giy:'gomlek',ust:'#fff2f0',alt:'#3b4a6b',sapka:'#d8303c',sac:'#241d24',ten:'#f4cba6',pab:'#4a352c'},
 asci:{tip:'kasket',giy:'gomlek',ust:'#fffaf0',alt:'#3b4a6b',onluk:'#ffffff',sapka:'#ffffff',sac:'#241d24',ten:'#f0c49c',pab:'#4a352c'},
 garson:{tip:'kisa',giy:'tang',ust:'#2f7f6f',alt:'#2c3450',onluk:'#f3ead8',sac:'#241d24',ten:'#f6d0a8',pab:'#2b2c3e'},
 garson2:{tip:'toka',giy:'qipao',ust:'#d8405a',kisa:1,cicek:'#ffe2a8',sac:'#231c22',ten:'#fbdcc0',pab:'#8f1c2c'},
 kitapci2:{tip:'kisa',giy:'shan',ust:'#4a6f8a',sac:'#3a3236',ten:'#f4cba6',pab:'#2b2c3e',gozluk:1},
 teyze:{tip:'kut',giy:'tang',ust:'#c86a8a',alt:'#3b3a4a',onluk:'#fff2d8',sac:'#4a4044',ten:'#f2caa4',pab:'#4a3a50'},
 amca:{tip:'kasket',giy:'tang',ust:'#5a6f9a',alt:'#3b3a4a',sapka:'#6b7a8a',sac:'#8a8488',ten:'#ecc098',pab:'#2b2d3a'},
 ogr1:{tip:'topuz',giy:'bluz',ust:'#fffaf0',alt:'#2f5fa8',sac:'#2a2026',ten:'#fbdcc0',pab:'#fffaf0',kurdele:'#e8b030',canta:1},
 ogr2:{tip:'kisa',giy:'kazak',ust:'#5fa860',alt:'#4a4a5a',sac:'#241d24',ten:'#f6d0a8',pab:'#e9e4da',spor:1,canta:1},
 gelin:{tip:'toka',giy:'hanfu',ust:'#fff0ea',alt:'#d8405a',kusak:'#f2c14a',kenar:'#e8b84a',sac:'#231c22',ten:'#fbdcc0',pab:'#d8405a'},
 bey:{tip:'guapi',giy:'shan',ust:'#3f5f8a',yel:'#2b2c4a',sac:'#241d24',ten:'#f4cba6',pab:'#2b2c3e'}};
for(var _k in EKK)KIY[_k]=EKK[_k];
// 손에 든 물건 (사람 좌표계)
function esya(c,t,x,y){var e=' stroke="'+c('#4a2a24')+'" stroke-width="1.100" stroke-linejoin="round"',i,s='<g transform="translate('+x+' '+y+')">';
 if(t==='kam')s+=P('M-9 -5h4l2 -3h6l2 3h4v11h-18z',c('#2f3142'),e)+'<circle cy="0" r="3.800" fill="'+c('#8fc4e8')+'"'+e+'/>';
 if(t==='tel')s+=N('M0 2L6 -26',c('#6b7088'),2)+P('M1 -42h11v18h-11z',c('#2b2d3a'),e)+P('M2.500 -40h8v13h-8z',c('#8fd0f0'),YK);
 if(t==='bay')s+=N('M0 6V-52',c('#8a5a34'),2.200)+'<g class="bayr">'+P('M1 -52C10 -57 18 -48 28 -52L26 -36C18 -33 10 -41 1 -36Z',c('#f2c14a'),e)+'</g>';
 if(t==='sem')s+=N('M0 8V-46',c('#8a5a34'),2.400)+P('M-38 -44C-26 -64 -10 -72 0 -74C10 -72 26 -64 38 -44Q28 -49 19 -44Q9 -49 0 -44Q-9 -49 -19 -44Q-28 -49 -38 -44Z',c('#e8505c'),e)+N('M0 -74L-19 -44M0 -74L19 -44M0 -74V-44',c('#fff0d8'),1.200)+'<circle cy="-75" r="2.500" fill="'+c('#f2c14a')+'"/>';
 if(t==='tan'){s+=N('M0 6V-34',c('#c99a5a'),2);for(i=0;i<5;i++)s+='<circle cy="'+(-10-i*6.500)+'" r="3.900" fill="'+c('#d8242c')+'"'+e+'/><circle cx="-1.200" cy="'+(-11.500-i*6.500)+'" r="1" fill="#ffd9d0" stroke="none"/>'}
 if(t==='pos')s+=N('M-3 0q3 -7 6 0',c('#b8763a'),1.500)+P('M-8 0h16l2 18h-20z',c('#e8483c'),e)+'<text y="13" text-anchor="middle" font-size="10" font-weight="800" fill="#ffd76a" stroke="none">福</text>';
 if(t==='har')s+=P('M-13 -6l8 3l9 -3l9 3v13l-9 -3l-9 3l-8 -3z',c('#fff4d8'),e)+N('M-9 0q6 5 10 0t9 2',c('#d8504a'),1.400);
 if(t==='yel')s+=P('M0 4C-16 -6 -18 -24 -8 -30Q2 -34 12 -28C20 -20 14 -6 0 4Z',c('#fff4e0'),e)+N('M0 2L-9 -26M0 2L0 -31M0 2L11 -25',c('#c8303a'),1)+N('M0 2V12',c('#8a5a34'),2);
 if(t==='bao')s+=P('M-9 3C-11 -8 -4 -11 0 -13C4 -11 11 -8 9 3Q0 7 -9 3Z',c('#fffaf0'),e)+N('M0 -12v5M-4 -9l2 4M4 -9l-2 4',c('#cbb79a'),1);
 if(t==='cay')s+=P('M-6 -8h12l-1.500 9q-4.500 3 -9 0z',c('#fffaf0'),e)+N('M-5 -5h10',c('#3f8a8a'),1.400)+N('M-2 -11q-2 -4 0 -7M3 -11q-2 -4 0 -7','#ffffff',1.300,' opacity=".7"');
 if(t==='kit')s+=P('M-13 -8Q-6 -11 0 -7Q6 -11 13 -8V6Q6 3 0 7Q-6 3 -13 6Z',c('#fffaf0'),e)+N('M0 -7V7',c('#8a5a4a'),1.200);
 return s+'</g>'}
var EL={dur:[[-17,-38],[17,-38]],sal:[[-17,-38],[26,-92]],sal2:[[-26,-92],[17,-38]],foto:[[-9,-60],[9,-60]],ver:[[-17,-38],[28,-58]],ver2:[[-28,-58],[17,-38]],tut:[[-12,-50],[12,-50]],sev:[[-28,-94],[28,-94]],taiji:[[-30,-62],[26,-48]],kald:[[-17,-38],[24,-70]]};
// 한 사람: [이름, x, y, 크기, 자세, 물건, 옷 바꾸기]
function k1(c,m,q){var h=EL[q[4]||'dur'],s=q[3],r=kisi(q[0],q[1],q[2],s,m,h[0],h[1],q[6]),t=q[5];if(t){var o=q[4]==='foto'||q[4]==='tut'?[0,h[0][1]]:q[4]==='ver2'||q[4]==='sal2'?h[0]:h[1];r+='<g transform="translate('+q[1]+' '+q[2]+') scale('+s+')">'+esya(c,t,o[0],o[1])+'</g>'}return r}
function kGrup(c,m,L){return L.slice().sort(function(a,b){return a[2]-b[2]}).map(function(q){return k1(c,m,q)}).join('')}
// 지나가는 것: x0에서 x1까지 sn초
function gecen(x0,x1,sn,g,v){return'<g class="gecen" style="--a:'+x0+'px;--b:'+x1+'px;animation-duration:'+sn+'s;animation-delay:-'+g+'s">'+v+'</g>'}
function yuruyen(c,m,q,y,x0,x1,sn,g){q=q.slice();q[1]=0;q[2]=0;var v=k1(c,m,q);return gecen(x0,x1,sn,g,'<g transform="translate(0 '+y+')"><g class="hopla">'+v+'</g></g>')}
function teker(c,x,y,r){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c('#2f3348')+'" stroke-width="2.600"/><g transform="translate('+x+' '+y+')"><g class="teker">'+N('M'+-r+' 0H'+r+'M0 '+-r+'V'+r+'M'+F(-r*.7)+' '+F(-r*.7)+'L'+F(r*.7)+' '+F(r*.7)+'M'+F(-r*.7)+' '+F(r*.7)+'L'+F(r*.7)+' '+F(-r*.7),c('#aab0c4'),.9)+'</g></g><circle cx="'+x+'" cy="'+y+'" r="1.800" fill="'+c('#d8dce8')+'"/>'}
// 상반신만 (다리는 따로)
function yarim(ad,x,y,s,m,h,o){return'<g transform="translate('+x+' '+y+')"><g clip-path="url(#yrm)">'+kisi(ad,0,0,s,m,h[0],h[1],o)+'</g></g>'}
var YRM='<clipPath id="yrm"><rect x="-60" y="-120" width="120" height="98"/></clipPath>';
// ---- 옆모습으로 타는 사람들 (자전거, 전기스쿠터, 인력거) ----
function mx(a,b,t){var p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16);return'#'+[16,8,0].map(function(k){var u=p>>k&255,v=q>>k&255;return('0'+Math.round(u+(v-u)*t).toString(16)).slice(-2)}).join('')}
function dk(a,t){return mx(a,'#241a38',t||.5)}function lt(a,t){return mx(a,'#ffffff',t||.4)}
var SRC={a:{ten:'#fbdcc0',sac:'#241d24',tip:'at',ust:'#f2788f',alt:'#3f5f94',pab:'#fffaf0',des:'cizgi'},b:{ten:'#f4cba6',sac:'#1f1a20',tip:'kisa',ust:'#f0b445',alt:'#4a6fa0',pab:'#f4f0ea',des:'kapson'},c:{ten:'#f2caa4',sac:'#4a4044',tip:'topuz',ust:'#a86ac0',alt:'#3b3a4a',pab:'#4a3a50',des:'cicek'},
 d:{ten:'#ecc098',sac:'#8a8488',tip:'kasket',sap:'#56697e',ust:'#4f6f9a',alt:'#33354a',pab:'#2b2d3a',des:'dugme'},e:{ten:'#9a6844',sac:'#1f1719',tip:'kisa',ust:'#5fb08a',alt:'#e8dcc4',pab:'#fffaf0',des:'cizgi'},f:{ten:'#fbdcc4',sac:'#d9a24e',tip:'uzun',ust:'#7fb8d8',alt:'#5a6f9a',pab:'#c8503a',des:'kapson'}};
// hip 엉덩이, el 손, ayak [발 자리들] (여러 개면 페달을 밟음), kask 헬멧 색
function surucu(c,k,hip,el,ayak,kask,cocuk){var o=SRC[k],X=hip[0],Y=hip[1],T=c(o.ten),U=c(o.ust),A=c(o.alt),S=c(o.sac),B=c(o.pab),hx=X+15,hy=Y-54,sx=X+6,sy=Y-29,s='',i,V=YV;
 function O(d,f,w,e){return'<path d="'+d+'" fill="'+f+'" stroke="'+dk(f)+'" stroke-width="'+(w||1.500)+'" stroke-linejoin="round"'+(e||'')+'/>'}
 function kalin(d,f,w,an){return'<path d="'+d+'" fill="none" stroke="'+dk(f)+'" stroke-width="'+(w+3)+'"'+V+'>'+(an||'')+'</path><path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'"'+V+'>'+(an||'')+'</path>'}
 function diz(f){var l=27.500,dx=f[0]-X,dy=f[1]-Y,d=Math.min(54.900,Math.sqrt(dx*dx+dy*dy)),a=Math.acos(d/2/l),b=Math.atan2(dy,dx);return[X+l*Math.cos(b-a),Y+l*Math.sin(b-a)]}
 function bacak(faz,uzak){var L=[],M=[],n=ayak.length,f,q,j;for(j=0;j<=n;j++){f=ayak[(j+faz)%n];f=[f[0],f[1]-5];q=diz(f);L.push('M'+F(X)+' '+F(Y)+'Q'+F(q[0]+1)+' '+F(q[1]-1)+' '+F(q[0])+' '+F(q[1])+'L'+F(f[0])+' '+F(f[1]));M.push(F(f[0])+' '+F(f[1]))}
  var r=uzak?dk(A,.28):A,an=n>1?'<animate attributeName="d" dur="1.200s" repeatCount="indefinite" values="'+L.join(';')+'"/>':'',am=n>1?'<animateTransform attributeName="transform" type="translate" dur="1.200s" repeatCount="indefinite" values="'+M.join(';')+'"/>':'';
  return kalin(L[0],r,uzak?9.500:10.500,an)+'<g transform="translate('+M[0]+')">'+am+O('M-5 -2Q-6 6 -4 7H12Q14 3 8 1L4 -3Z',uzak?dk(B,.2):B,1.400)+N('M-4 6.200H12',dk(B,.35),1.400)+'</g>'}
 var kd='M'+(sx+1)+' '+sy+'Q'+F((sx+el[0])/2-1)+' '+F(Math.max(sy,el[1])+7)+' '+el[0]+' '+el[1];
 s+=bacak(Math.floor(ayak.length/2),1)+kalin(kd.replace('M'+(sx+1),'M'+(sx+5)),dk(U,.25),7);
 // 뒷머리
 if(o.tip==='at')s+='<g class="kolz" style="transform-origin:'+(hx-15)+'px '+(hy-4)+'px">'+O('M'+(hx-13)+' '+(hy-8)+'C'+(hx-34)+' '+(hy-14)+' '+(hx-44)+' '+(hy+4)+' '+(hx-46)+' '+(hy+20)+'C'+(hx-38)+' '+(hy+12)+' '+(hx-32)+' '+(hy+14)+' '+(hx-26)+' '+(hy+8)+'C'+(hx-20)+' '+(hy+6)+' '+(hx-15)+' '+(hy+2)+' '+(hx-13)+' '+(hy-8)+'Z',S)+'</g>';
 if(o.tip==='uzun')s+=O('M'+(hx-6)+' '+(hy-12)+'C'+(hx-30)+' '+(hy-10)+' '+(hx-32)+' '+(hy+14)+' '+(hx-36)+' '+(hy+30)+'Q'+(hx-22)+' '+(hy+28)+' '+(hx-12)+' '+(hy+22)+'Q'+(hx-4)+' '+(hy+10)+' '+(hx-6)+' '+(hy-12)+'Z',S);
 if(o.tip==='topuz'&&!kask)s+='<circle cx="'+(hx-13)+'" cy="'+(hy-17)+'" r="8.500" fill="'+S+'" stroke="'+dk(S)+'" stroke-width="1.500"/>'+N('M'+(hx-15)+' '+(hy-9)+'q4 -4 8 -5',c('#e0303c'),2.600);
 // 몸통
 var gv='M'+(X-12)+' '+(Y+4)+'C'+(X-16)+' '+(Y-12)+' '+(X-10)+' '+(Y-31)+' '+(X+2)+' '+(Y-35)+'Q'+(X+12)+' '+(Y-37)+' '+(X+16)+' '+(Y-28)+'C'+(X+18)+' '+(Y-16)+' '+(X+14)+' '+(Y-4)+' '+(X+12)+' '+(Y+5)+'Q'+X+' '+(Y+10)+' '+(X-12)+' '+(Y+4)+'Z';
 s+=O(gv,U)+OP('M'+(X-12)+' '+(Y+4)+'C'+(X-16)+' '+(Y-12)+' '+(X-10)+' '+(Y-31)+' '+(X+2)+' '+(Y-35)+'C'+(X-6)+' '+(Y-24)+' '+(X-8)+' '+(Y-8)+' '+(X-3)+' '+(Y+7)+'Z',dk(U,.3),.7);
 if(o.des==='cizgi')for(i=0;i<3;i++)s+=N('M'+(X-11+i*2)+' '+(Y-5-i*9)+'Q'+(X+3)+' '+(Y-1-i*9)+' '+(X+14)+' '+(Y-6-i*9),lt(U,.75),2.400);
 if(o.des==='kapson')s+=O('M'+(X-9)+' '+(Y-27)+'Q'+(X-14)+' '+(Y-38)+' '+(X)+' '+(Y-38)+'Q'+(X+4)+' '+(Y-31)+' '+(X-2)+' '+(Y-26)+'Z',dk(U,.14))+N('M'+(X+12)+' '+(Y-33)+'q3 7 1 12',lt(U,.8),1.300);
 if(o.des==='dugme')for(i=0;i<3;i++)s+=N('M'+(X+8)+' '+(Y-24+i*9)+'h7',c('#f2c14a'),1.900);
 if(o.des==='cicek')s+=[[0,-22],[8,-12],[-4,-7]].map(function(q){return'<circle cx="'+(X+q[0])+'" cy="'+(Y+q[1])+'" r="2.800" fill="'+c('#ffe2a8')+'" stroke="none"/><circle cx="'+(X+q[0])+'" cy="'+(Y+q[1])+'" r="1.200" fill="'+c('#e0507a')+'" stroke="none"/>'}).join('');
 s+=bacak(0);
 // 앞 팔과 손
 s+=kalin(kd,U,7.800)+'<circle cx="'+el[0]+'" cy="'+el[1]+'" r="4.600" fill="'+T+'" stroke="'+dk(T,.42)+'" stroke-width="1.400"/>';
 // 목, 머리, 얼굴
 s+=O('M'+(X+4)+' '+(Y-40)+'h9l1 8q-6 4 -11 1z',mx(o.ten==='#9a6844'?c('#8a5a3a'):T,'#8a4a3a',.22),1.200)+O('M'+(hx-19)+' '+(hy-1)+'C'+(hx-20)+' '+(hy-17)+' '+(hx-8)+' '+(hy-22)+' '+(hx+2)+' '+(hy-21)+'C'+(hx+14)+' '+(hy-21)+' '+(hx+21)+' '+(hy-12)+' '+(hx+20.500)+' '+(hy)+'C'+(hx+22)+' '+(hy+3)+' '+(hx+21)+' '+(hy+5)+' '+(hx+19)+' '+(hy+6)+'C'+(hx+17)+' '+(hy+15)+' '+(hx+8)+' '+(hy+19)+' '+(hx)+' '+(hy+18.500)+'C'+(hx-12)+' '+(hy+18)+' '+(hx-18)+' '+(hy+10)+' '+(hx-19)+' '+(hy-1)+'Z',T,1.500);
 [[5,1],[15,.86]].forEach(function(q){s+='<ellipse cx="'+(hx+q[0])+'" cy="'+(hy)+'" rx="'+F(2.500*q[1])+'" ry="3.400" fill="#2a2036" stroke="none"/><circle cx="'+(hx+q[0]+.9)+'" cy="'+(hy-1.400)+'" r="1.050" fill="#fff" stroke="none"/>'+N('M'+(hx+q[0]-3)+' '+(hy-6.500)+'q3 -2.200 5.800 -.4',S,1.700)});
 s+='<ellipse cx="'+(hx+1)+'" cy="'+(hy+6.500)+'" rx="3.800" ry="2.200" fill="#e8705e" opacity=".42" stroke="none"/>'+OP('M'+(hx+7)+' '+(hy+7.500)+'q4 1.600 8 -.4q-.6 6 -4.200 6t-3.800 -5.600z','#a5433e',1)+N('M'+(hx+11.500)+' '+(hy+3)+'q1.600 .6 2.200 -.4',dk(T,.35),1.200);
 // 머리카락
 if(!kask||o.tip!=='kasket')s+=O('M'+(hx+20)+' '+(hy-7)+'C'+(hx+19)+' '+(hy-25)+' '+(hx-5)+' '+(hy-29)+' '+(hx-16)+' '+(hy-16)+'C'+(hx-25)+' '+(hy-4)+' '+(hx-20)+' '+(hy+12)+' '+(hx-12)+' '+(hy+16)+'C'+(hx-12)+' '+(hy+8)+' '+(hx-10)+' '+(hy+1)+' '+(hx-6)+' '+(hy-3)+'C'+(hx-2)+' '+(hy-6)+' '+(hx+1)+' '+(hy-9)+' '+(hx+3)+' '+(hy-13)+'Q'+(hx+11)+' '+(hy-7)+' '+(hx+20)+' '+(hy-7)+'Z',S)+N('M'+(hx-11)+' '+(hy-15)+'q7 -7 16 -6.500',lt(S,.35),2.200);
 s+='<ellipse cx="'+(hx-7.500)+'" cy="'+(hy+2.500)+'" rx="3.600" ry="4.700" fill="'+T+'" stroke="'+dk(T,.42)+'" stroke-width="1.300"/>'+N('M'+(hx-8.500)+' '+(hy+1)+'q2.500 .5 1.500 3.500',dk(T,.3),1);
 if(o.tip==='kasket'&&!kask){var Q=c(o.sap);s+=O('M'+(hx-20)+' '+(hy-6)+'C'+(hx-24)+' '+(hy-25)+' '+(hx+2)+' '+(hy-32)+' '+(hx+15)+' '+(hy-21)+'Q'+(hx+20)+' '+(hy-16)+' '+(hx+19)+' '+(hy-9)+'Q'+(hx)+' '+(hy-13)+' '+(hx-20)+' '+(hy-6)+'Z',Q)+O('M'+(hx+4)+' '+(hy-13)+'Q'+(hx+24)+' '+(hy-15)+' '+(hx+30)+' '+(hy-7)+'Q'+(hx+18)+' '+(hy-9)+' '+(hx+6)+' '+(hy-8)+'Z',dk(Q,.2))+N('M'+(hx-3)+' '+(hy-27)+'q-7 8 -8 17M'+(hx-1)+' '+(hy-28)+'q8 6 9 15',dk(Q,.25),1.200)}
 if(kask){var W=c(kask);s+=N('M'+(hx-9)+' '+(hy+3)+'Q'+(hx-5)+' '+(hy+18)+' '+(hx+5)+' '+(hy+20),c('#2b2d3a'),1.800)+O('M'+(hx-22)+' '+(hy+3)+'C'+(hx-28)+' '+(hy-30)+' '+(hx+22)+' '+(hy-36)+' '+(hx+24)+' '+(hy-6)+'Q'+(hx+8)+' '+(hy-13)+' '+(hx-3)+' '+(hy-6)+'Q'+(hx-10)+' '+(hy-2)+' '+(hx-11)+' '+(hy+8)+'Q'+(hx-19)+' '+(hy+10)+' '+(hx-22)+' '+(hy+3)+'Z',W)+OP('M'+(hx-22)+' '+(hy+3)+'C'+(hx-26)+' '+(hy-18)+' '+(hx-10)+' '+(hy-28)+' '+(hx)+' '+(hy-28)+'C'+(hx-14)+' '+(hy-20)+' '+(hx-17)+' '+(hy-4)+' '+(hx-13)+' '+(hy+9)+'Q'+(hx-20)+' '+(hy+9)+' '+(hx-22)+' '+(hy+3)+'Z',dk(W,.3),.55)+N('M'+(hx-19)+' '+(hy-9)+'Q'+(hx)+' '+(hy-24)+' '+(hx+22)+' '+(hy-13),kask==='#ffffff'?c('#e0404a'):c('#ffffff'),3)+N('M'+(hx-3)+' '+(hy-25.500)+'q8 -1.500 13 3','#ffffff',2.200,' opacity=".8"')+P('M'+(hx+1)+' '+(hy-8)+'Q'+(hx+13)+' '+(hy-13)+' '+(hx+24)+' '+(hy-6)+'L'+(hx+27)+' '+(hy+1)+'Q'+(hx+14)+' '+(hy-6)+' '+(hx+2)+' '+(hy-3)+'Z','#bfe6ff',' fill-opacity=".5" stroke="'+c('#5a7f9a')+'" stroke-width="1"')}
 return s}
// 바퀴: 타이어, 림, 살, 허브
function teker2(c,x,y,r,z,kal){var i,p='';for(i=0;i<(kal?5:12);i++){var a=i*(kal?72:30)*Math.PI/180;p+=kal?'M0 0L'+F(Math.cos(a)*(r-5))+' '+F(Math.sin(a)*(r-5)):'M'+F(Math.cos(a+.6)*2.500)+' '+F(Math.sin(a+.6)*2.500)+'L'+F(Math.cos(a)*(r-3))+' '+F(Math.sin(a)*(r-3))}
 return'<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="'+(kal?c('#d8dce8'):'#ffffff')+'" fill-opacity="'+(kal?1:.14)+'" stroke="'+c('#23263a')+'" stroke-width="'+(kal||3.600)+'"/><circle r="'+(r-(kal?kal*.72:3))+'" fill="none" stroke="'+c('#c8cedd')+'" stroke-width="1.500"/><g class="teker">'+N(p,c(kal?'#7a8298':'#aeb5c8'),kal?3:.9)+'</g><circle r="'+(kal?4:3.200)+'" fill="'+c('#e6eaf4')+'" stroke="'+c('#4a5068')+'" stroke-width="1.200"/></g>'}
// 자전거
function bisikletli(c,m,k,renk,yuk){var R=c(renk),D1=dk(R),i,s='<g transform="scale(.62)">',C=[-3,-23],ay=[];for(i=0;i<12;i++){var a=i*30*Math.PI/180;ay.push([C[0]+Math.cos(a)*9.500,C[1]+Math.sin(a)*9.500])}
 var ky='<g transform="translate('+C[0]+' '+C[1]+')"><g>'+'<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.200s" repeatCount="indefinite"/>';
 s+='<ellipse cy="1" rx="58" ry="4" fill="#000" stroke="none" opacity=".16"/>'+teker2(c,-34,-22,21)+teker2(c,35,-22,21);
 var kd='M-34 -22L-3 -23L19 -58L-13 -56ZM-13 -56L-34 -22M-3 -23L-15 -62M17 -68L20 -56C23 -44 28 -34 35 -22';
 var on=N(kd,D1,6.800)+N(kd,R,4.200)+N('M-10 -57.500L17 -59M21 -52q4 13 11 24',lt(R,.55),1.300);
 // 흙받이, 체인, 짐받이
 on+=N('M-57 -27A24 24 0 0 1 -16 -38M14 -34A24 24 0 0 1 54 -36',D1,4.400)+N('M-57 -27A24 24 0 0 1 -16 -38M14 -34A24 24 0 0 1 54 -36',lt(R,.12),2.400)+N('M-34 -25.500L-3 -29M-34 -18.500L-3 -17',c('#3a3f55'),1.500)+N('M-54 -50H-22M-50 -50L-36 -24M-26 -50L-34 -24',c('#5a6078'),2.400);
 s+=on+surucuArka();
 function surucuArka(){return''}
 // 앞바구니나 짐
 if(yuk==='kutu')s+=P('M-60 -86h34v35h-34z',c('#f7b52c'),' stroke="'+dk(c('#f7b52c'))+'" stroke-width="1.700" stroke-linejoin="round"')+P('M-60 -86l5 -6h34l-5 6z',lt(c('#f7b52c'),.4),' stroke="'+dk(c('#f7b52c'))+'" stroke-width="1.500" stroke-linejoin="round"')+P('M-26 -86l5 -6v34l-5 7z',dk(c('#f7b52c'),.2),' stroke="'+dk(c('#f7b52c'))+'" stroke-width="1.500" stroke-linejoin="round"')+'<circle cx="-43" cy="-68" r="11" fill="'+c('#fff6dc')+'" stroke="none"/>'+yazi(-43,-62.500,'送',15,c('#c8402a'));
 if(yuk==='balon')s+=N('M-40 -50C-44 -90 -52 -110 -54 -132M-40 -50C-40 -90 -36 -118 -34 -142M-40 -50C-50 -80 -70 -96 -74 -112',c('#8a8496'),1.200)+[[-55,-146,'#f0424c'],[-33,-157,'#ffc83a'],[-76,-126,'#4fa8e4']].map(function(q){var f=c(q[2]);return P('M'+q[0]+' '+(q[1]+15)+'C'+(q[0]-17)+' '+(q[1]+4)+' '+(q[0]-14)+' '+(q[1]-16)+' '+q[0]+' '+(q[1]-16)+'S'+(q[0]+17)+' '+(q[1]+4)+' '+q[0]+' '+(q[1]+15)+'l3 4h-6z',f,' stroke="'+dk(f,.4)+'" stroke-width="1.300"')+'<ellipse cx="'+(q[0]-5)+'" cy="'+(q[1]-6)+'" rx="3" ry="5" transform="rotate(20 '+(q[0]-5)+' '+(q[1]-6)+')" fill="#fff" stroke="none" opacity=".65"/>'}).join('');
 // 안장, 크랭크, 핸들
 s+=P('M-29 -66Q-24 -69 -16 -66L-2 -65Q0 -62 -5 -61.500H-14Q-20 -58 -27 -60Q-31 -63 -29 -66Z',c('#5a3a30'),' stroke="'+c('#2b1a1c')+'" stroke-width="1.400"')+N('M-26 -65q8 -2 14 .5',c('#a87a62'),1.300);
 s+=ky+'<circle r="8" fill="none" stroke="'+c('#4a5068')+'" stroke-width="2.600"/><circle r="4.600" fill="'+c('#c8cedd')+'" stroke="'+c('#4a5068')+'" stroke-width="1"/>'+N('M0 0H9.500M0 0H-9.500',c('#5a6078'),2.600)+'</g></g>';
 s+=N('M17 -66L15 -76Q16 -80 24 -80H28',c('#3a3f55'),4.400)+N('M17 -66L15 -76Q16 -80 24 -80H28',c('#c8cedd'),2.200)+N('M24 -80H30',c('#3a2c34'),5.400)+'<circle cx="21" cy="-84" r="3" fill="'+c('#f2c14a')+'" stroke="'+c('#8a5a1c')+'" stroke-width="1"/>';
 if(yuk!=='kutu'){var W=c('#d9a45c');s+=(yuk==='cicek'?[[32,-84,'#f27a9a'],[41,-90,'#ffd54a'],[50,-85,'#f0555f'],[37,-93,'#c98ad8'],[46,-96,'#fff4f0']].map(function(q){return N('M'+q[0]+' '+q[1]+'L41 -70',c('#4f9a4a'),1.500)+[0,1,2,3,4].map(function(i){return'<circle cx="'+F(q[0]+Math.cos(i*1.257)*3.200)+'" cy="'+F(q[1]+Math.sin(i*1.257)*3.200)+'" r="2.700" fill="'+c(q[2])+'" stroke="none"/>'}).join('')+'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="2" fill="'+c('#e8a030')+'" stroke="none"/>'}).join(''):'')+P('M27 -78H55L51 -56H31Z',W,' stroke="'+dk(W)+'" stroke-width="1.500" stroke-linejoin="round"')+N('M28 -72H54M29 -66.500H53M30 -61H52M33 -78L35 -56M41 -78V-56M49 -78L47 -56',dk(W,.3),1)+N('M26 -78H56',lt(W,.3),2.800)}
 return s+surucu(c,k,[-15,-66],[25,-81],ay)+'</g>'}
// 전기스쿠터(电动车)
function skuter(c,m,k,renk,yol2){var R=c(renk),e=' stroke="'+dk(R)+'" stroke-width="1.700" stroke-linejoin="round"',K=c('#2b2d3a'),KE=' stroke="'+c('#14151f')+'" stroke-width="1.400" stroke-linejoin="round"',s='<g transform="scale(.62)">';
 s+='<ellipse cy="1" rx="62" ry="4.500" fill="#000" stroke="none" opacity=".16"/>'+teker2(c,-38,-15,14.500,0,6.500)+teker2(c,42,-15,14.500,0,6.500);
 // 앞 포크와 흙받이
 s+=N('M29 -52L42 -16',c('#3a3f55'),6)+N('M29 -52L42 -16',c('#c8cedd'),3)+P('M25 -25Q30 -36 43 -35Q56 -34 60 -20Q50 -28 41 -27Q32 -27 27 -19Z',R,e)+N('M31 -30Q42 -34 53 -27',lt(R,.55),1.800);
 // 발판과 몸통
 s+=P('M-12 -22H26L30 -16Q28 -10 22 -10H-14Z',K,KE)+N('M-8 -18.500H22',c('#6b7088'),1.600);
 s+=P('M-64 -39C-62 -50 -48 -55 -32 -54H-4C2 -48 2 -36 2 -28Q0 -18 -10 -13H-20C-20 -26 -28 -34 -40 -34C-50 -34 -56 -28 -58 -22Q-66 -28 -64 -39Z',R,e)+OP('M2 -34C0 -20 -6 -14 -10 -13H-20C-20 -26 -28 -34 -40 -34C-50 -34 -56 -28 -58 -22Q-62 -25 -63.500 -30C-50 -42 -20 -40 2 -34Z',dk(R,.35),.45)+N('M-58 -44Q-46 -51 -20 -50',lt(R,.6),2.400)+N('M-34 -44H-8',c('#ffffff'),2.600)+N('M-30 -39.500H-14',c('#ffffff'),1.500);
 s+=P('M-70 -43l8 -3l1 8l-8 1z',c('#e83a3a'),' stroke="'+c('#7a1a1c')+'" stroke-width="1.200"')+N('M-62 -53H-72M-64 -57H-74',c('#5a6078'),2.600);
 // 번호판
 s+=P('M-74 -33h11v8h-11z',c('#fffaf0'),' stroke="'+c('#5a6078')+'" stroke-width="1"')+N('M-72 -29h7',c('#3f7fb0'),1.500);
 // 안장
 s+=P('M-60 -56Q-58 -64 -44 -62Q-32 -61 -24 -62Q-10 -64 -2 -59Q2 -55 -4 -53H-54Q-60 -53 -60 -56Z',c('#4a2f34'),' stroke="'+c('#22141a')+'" stroke-width="1.600" stroke-linejoin="round"')+N('M-54 -59Q-44 -60 -30 -58.500T-8 -59.500',c('#9a6f70'),1.700)+N('M-31 -61q-2 4 0 8',c('#2b181e'),1.200);
 if(yol2)s+=surucu(c,yol2,[-42,-62],[-16,-76],[[-22,-17]],'#ffd23f');
 // 앞가리개, 전조등, 핸들
 var on=P('M16 -22C14 -40 16 -58 24 -72Q30 -78 36 -72C38 -58 40 -46 41 -34Q34 -24 26 -18Q18 -16 16 -22Z',R,e)+OP('M16 -22C14 -40 16 -58 24 -72Q20 -46 24 -18Q18 -16 16 -22Z',dk(R,.35),.55)+N('M32 -68C34 -56 35 -48 36 -38',lt(R,.6),2.200)+P('M31 -66Q42 -68 43 -58Q42 -51 34 -53Z',c('#fff6cf'),' stroke="'+c('#5a6078')+'" stroke-width="1.500"')+N('M35 -62q4 0 4.500 3.500','#ffffff',1.800)+(m==='dusk'?P('M42 -66L96 -84V-34L42 -52Z','#ffe9a0',YK+' opacity=".28"'):'')+P('M18 -34h10v7h-9z',c('#ffb03a'),' stroke="'+c('#8a5a1c')+'" stroke-width="1"');
 on+=N('M28 -74L22 -86L12 -87',K,5)+N('M14 -87H6',c('#14151f'),6.600)+N('M23 -86L31 -103',c('#5a6078'),1.900)+P('M26 -112Q36 -114 38 -107Q37 -101 29 -102Z',c('#cfeaf8'),' stroke="'+K+'" stroke-width="1.500"')+P('M20 -90Q30 -92 34 -80L24 -78Z',K,KE)+N('M24 -87q5 0 6 4',c('#7fd0ff'),1.600);
 return s+on+surucu(c,k,[-15,-60],[11,-87],[[12,-20]],['#ffffff','#f0505a','#5fb4ea'][(k.charCodeAt(0)+renk.charCodeAt(2))%3])+'</g>'}
// 삼륜 인력거
function samlun(c,m){var R=c('#c22c36'),e=' stroke="'+dk(R)+'" stroke-width="1.300" stroke-linejoin="round"',A=c('#f2c14a'),i,s='<g><ellipse cx="-16" cy="0" rx="72" ry="3.500" fill="#000" stroke="none" opacity=".16"/>';
 s+=P('M-84 -20V-52Q-84 -60 -76 -60H-40L-34 -20Z',dk(R,.35),e)+N('M-78 -54V-24M-70 -56V-24M-62 -56V-24M-54 -56V-24M-46 -56V-24',dk(R,.5),1.100);
 s+='<g transform="translate(-60 -18)"><g clip-path="url(#yrm)">'+kisi('gezgin1',-11,0,.56,m,[-17,-38],[26,-92])+kisi('gezgin4',12,0,.56,m,[-17,-38],[17,-38])+'</g></g>';
 s+=P('M-88 -30Q-60 -24 -34 -30L-28 -12Q-60 -4 -86 -12Z',R,e)+N('M-86 -26Q-60 -20 -33 -26M-84 -14Q-60 -8 -31 -14',A,1.600)+N('M-34 -20L-14 -14',dk(R,.4),4)+N('M-86 -30V-94M-36 -30V-92',c('#5a3a24'),3.200)+N('M-86 -30V-94M-36 -30V-92',c('#b87a44'),1.500);
 s+=P('M-98 -90Q-62 -124 -24 -90L-27 -83Q-62 -92 -95 -83Z',R,e)+OP('M-62 -107Q-40 -106 -24 -90L-27 -83Q-44 -88 -62 -88Z',dk(R,.35),.5)+N('M-62 -107Q-64 -96 -62 -88.500M-80 -101Q-84 -92 -83 -86M-43 -101Q-39 -92 -41 -86',A,1.200)+'<circle cx="-62" cy="-109" r="3" fill="'+A+'"/>';for(i=0;i<12;i++)s+=P('M'+F(-95+i*5.700)+' '+F(-83-Math.sin(i/11*3.140)*6)+'l2.800 7l2.900 -7z',A,' stroke-width=".6"');
 return s+teker2(c,-62,-13,13)+'<g transform="translate(18 0)">'+bisikletli(c,m,'d','#2f7f5a','yok')+'</g></g>'}
// 노점: 수레, 줄무늬 차양, 간판과 음식
function tezgah(c,m,x,y,b,t){var e=' stroke="'+c('#5a2f22')+'" stroke-width="1.100" stroke-linejoin="round"',n=m==='dusk',i,s='<g transform="translate('+x+' '+y+') scale('+b+')">',
 A={tang:['糖葫芦','#d8303c','#fff4e0'],jian:['煎饼','#e8a030','#fff4e0'],shu:['烤红薯','#8a5aa0','#ffe9c8'],chuan:['羊肉串','#2f7f6f','#fff4e0'],bao:['包子','#c8503a','#fff4e0'],xi:['西瓜','#3f8f4f','#fff0ea'],cha:['大碗茶','#3f6fa8','#fff4e0'],deng:['灯笼','#c8283c','#ffe9c8']}[t];
 s+='<ellipse cy="1" rx="46" ry="4" fill="#000" stroke="none" opacity=".16"/>'+N('M-38 -2V-92M38 -2V-92',c('#7a4a2c'),3);
 s+=kisi({tang:'satici',jian:'teyze',shu:'amca',chuan:'asci',bao:'asci',xi:'teyze',cha:'garson',deng:'nai'}[t],0,-4,.74,m,[-17,-46],[26,-74],t==='xi'?{ust:'#4f9f6f'}:t==='cha'?{ust:'#4a6fa0'}:null);
 // 수레
 s+=P('M-42 -40H42L39 -8H-39Z',c('#b8743c'),e)+N('M-41 -30H41M-40 -19H40',c('#8a5028'),1)+D(-46,-45,92,6,c('#e0b070'),e)+teker(c,-24,-8,8.500)+teker(c,24,-8,8.500);
 s+=D(-23,-35,46,18,c(A[1]),e)+'<text y="-21.500" text-anchor="middle" font-size="13" font-weight="800" font-family="'+SC+'" fill="'+c('#ffe9a8')+'" stroke="none">'+A[0]+'</text>';
 // 차양
 for(i=0;i<8;i++)s+=P('M'+(-48+i*12)+' -92L'+(-40+i*10)+' -108H'+(-30+i*10)+'L'+(-36+i*12)+' -92V-88Q'+(-42+i*12)+' -81 '+(-48+i*12)+' -88Z',c(i%2?A[2]:A[1]),e);if(n)s+='<ellipse cy="-72" rx="44" ry="26" fill="#ffc870" opacity=".22" stroke="none"/><circle cx="-30" cy="-79" r="3.600" fill="#ffe9a8" stroke="none"/><circle cx="30" cy="-79" r="3.600" fill="#ffe9a8" stroke="none"/>';
 var du=N('M-28 -62q-5 -6 0 -11t0 -11M-20 -62q-5 -6 0 -11','#ffffff',2,' opacity=".6" class="duman"');
 if(t==='tang'){for(i=0;i<6;i++){var X=-36+i*5+(i>2?32:0);s+=N('M'+X+' -45L'+(X+(i%3-1)*3)+' -76',c('#c99a5a'),1.200);for(var k=0;k<4;k++)s+='<circle cx="'+F(X+(i%3-1)*3*(k+1)/4.500)+'" cy="'+(-54-k*6.200)+'" r="3.200" fill="'+c(i===4?'#f09a2c':i===1?'#6fae4a':'#d8242c')+'" stroke-width=".6"/>'}s+=D(-41,-50,20,6,c('#e0b86a'),e)+D(20,-50,20,6,c('#e0b86a'),e)}
 if(t==='jian')s+=P('M-42 -45q0 -6 16 -6t16 6z',c('#3a3a48'),e)+'<ellipse cx="-26" cy="-50" rx="13" ry="3.400" fill="'+c('#f6d07a')+'"'+e+'/>'+N('M-34 -50q8 3 16 0',c('#4f9a4a'),1.300)+du+[0,1,2].map(function(i){return'<ellipse cx="28" cy="'+(-48-i*3.600)+'" rx="11" ry="3" fill="'+c('#f0c060')+'"'+e+'/>'}).join('');
 if(t==='shu')s+=P('M-42 -45V-62Q-28 -68 -14 -62V-45Z',c('#6b6470'),e)+'<ellipse cx="-28" cy="-62" rx="14" ry="4" fill="'+c('#3a3440')+'"'+e+'/>'+[[-33,-64],[-24,-65]].map(function(q){return P('M'+(q[0]-7)+' '+q[1]+'q7 -7 14 0q-7 6 -14 0z',c('#a8486a'),e)}).join('')+du+[[20,-49],[31,-49],[26,-54]].map(function(q){return P('M'+(q[0]-7)+' '+q[1]+'q7 -7 14 0q-7 6 -14 0z',c('#a8486a'),e)}).join('')+P('M22 -54q4 -5 8 0z',c('#f8b040'),YK);
 if(t==='chuan')s+=P('M-43 -45V-53H-9V-45Z',c('#4a4452'),e)+N('M-41 -53H-11','#ff7a30',2.400)+[0,1,2,3].map(function(i){var X=-38+i*8;return N('M'+X+' -48V-68',c('#c9a878'),1.300)+[0,1,2].map(function(k){return D(X-2.600,-66+k*4.600,5.200,3.800,c(k===1?'#e8a050':'#a8502c'),' stroke-width=".5"')}).join('')}).join('')+du+[0,1,2].map(function(i){var X=20+i*8;return N('M'+X+' -45V-64',c('#c9a878'),1.300)+[0,1,2].map(function(k){return D(X-2.600,-63+k*4.600,5.200,3.800,c(k===1?'#e8a050':'#a8502c'),' stroke-width=".5"')}).join('')}).join('');
 if(t==='bao'||t==='cha')s+=t==='bao'?[-27,27].map(function(X){return[0,1].map(function(k){return D(X-14,-54-k*9,28,9,c('#e0b878'),e)+N('M'+(X-13)+' '+(-49.500-k*9)+'h26',c('#a87a44'),1.100)}).join('')+[-8,0,8].map(function(d){return P('M'+(X+d-5)+' -63q0 -8 5 -9q5 1 5 9z',c('#fffaf0'),' stroke-width=".7"')}).join('')}).join('')+du:P('M-40 -45c-4 -16 4 -20 12 -20s16 4 12 20z',c('#c98a3c'),e)+N('M-16 -56q8 -2 8 -10M-34 -65q6 -9 12 0',c('#8a5a1c'),2.200)+[16,27,38].map(function(X){return P('M'+(X-6)+' -53h12l-2 8h-8z',c('#fffaf0'),e)+'<ellipse cx="'+X+'" cy="-53" rx="6" ry="1.600" fill="'+c('#c8803a')+'" stroke-width=".6"/>'}).join('')+du;
 if(t==='xi')s+='<ellipse cx="-28" cy="-54" rx="13" ry="9.500" fill="'+c('#4f9f4a')+'"'+e+'/>'+N('M-34 -62q-4 8 0 16M-28 -63v18M-22 -62q4 8 0 16',c('#2a6a34'),1.900)+[16,28,38].map(function(X,i){return P('M'+(X-9)+' -47Q'+X+' -40 '+(X+9)+' -47L'+X+' -63Z',c('#f0504c'),e)+N('M'+(X-8.500)+' -46.500Q'+X+' -40.500 '+(X+8.500)+' -46.500',c('#4f9f4a'),2.400)+N('M'+(X-2)+' -51v1M'+(X+2.500)+' -50v1M'+X+' -55v1','#2a1a20',1.200)}).join('');
 if(t==='deng')[-31,-19,21,33].forEach(function(X,i){s+=N('M'+X+' -88v'+(6+i%2*6),c('#6b4a3a'),1)+'<ellipse cx="'+X+'" cy="'+(-73+i%2*6)+'" rx="7.500" ry="6.500" fill="'+(n?'#ff6a44':c(['#e03028','#f0a030','#e0507a','#e03028'][i]))+'"'+e+'/>'+N('M'+X+' '+(-66+i%2*6)+'v5',c('#f2c14a'),1.600)});
 return s+'</g>'}
// 가게 안 점원과 손님 (dukkan 안)
function dukkanci(c,m,x,w,t){var y=618,X=x+w/2,e=' stroke="'+c('#5a2f22')+'" stroke-width="1"',s='<g transform="translate(0 '+(y-4)+')">',i;
 function k(ad,px,h,es,o){return k1(c,m,[ad,px,0,.62,h,es,o])}
 if(t==='kaoya')s+=k('asci',X-24,'ver',0)+k('garson2',X+26,'tut',0);
 if(t==='cay')s+=k('garson',X-24,'ver','cay')+k('wang',X+26,'tut','cay');
 if(t==='kitap')s+=k('kitapci2',X-22,'tut','kit')+k('ogr1',X+24,'tut','kit');
 if(t==='baozi')s+=k('asci',X-30,'ver','bao')+k('teyze',X+30,'ver2','bao');
 s+='</g>'+D(x+6,y-31,w-12,31,c('#a8623a'),e)+D(x+3,y-35,w-6,5,c('#e0a868'),e)+N('M'+(x+w*.33)+' '+(y-29)+'v28M'+(x+w*.66)+' '+(y-29)+'v28',c('#7a4226'),1.200)+[.17,.5,.83].map(function(q){return P('M'+F(x+w*q)+' '+(y-24)+'l7 8l-7 8l-7 -8z',c('#c8803c'),' stroke-width=".8"')}).join('');
 var Y0=y-35;if(t==='kaoya')s+=P('M'+(X-12)+' '+Y0+'q0 -3 14 -3t14 3z',c('#fffaf0'),e)+P('M'+(X-8)+' '+(Y0-2)+'c0 -12 20 -13 22 -2z',c('#c8642c'),e)+N('M'+(X-2)+' '+(Y0-8)+'q5 -3 9 0',c('#f6b86a'),1.300)+D(x+12,Y0-7,14,7,c('#fffaf0'),e)+D(x+14,Y0-13,10,6,c('#d8504a'),e);
 if(t==='cay')s+=P('M'+(X-7)+' '+Y0+'c-5 -11 3 -14 8 -14s13 3 8 14z',c('#8f3a30'),e)+N('M'+(X+9)+' '+(Y0-8)+'l6 -4',c('#8f3a30'),3)+[-42,-34,40].map(function(d){return P('M'+(X+d-4)+' '+(Y0-6)+'h8l-1.500 6h-5z',c('#fffaf0'),e)}).join('')+N('M'+X+' '+(Y0-17)+'q-3 -4 0 -7t0 -7','#ffffff',1.600,' opacity=".6" class="duman"');
 if(t==='kitap')for(i=0;i<5;i++)s+=D(X-12+i%2*2,Y0-4-i*4,24,4,c(['#d8504a','#3f7fb0','#e8b84a','#5fa06a','#8a5aa0'][i]),' stroke-width=".6"');
 if(t==='baozi')[-1,1].forEach(function(d){for(i=0;i<2;i++)s+=D(X+d*13-12,Y0-9-i*9,24,9,c('#e0b878'),e);for(i=0;i<3;i++)s+=P('M'+(X+d*13-12+i*8)+' '+(Y0-18)+'q0 -7 4 -7t4 7z',c('#fffaf0'),' stroke-width=".7"')}),s+=N('M'+(X-14)+' '+(Y0-28)+'q-4 -5 0 -9M'+(X+13)+' '+(Y0-28)+'q-4 -5 0 -9','#ffffff',2,' opacity=".65" class="duman"');
 return s}
// ---- 삼국지 영웅: 앱을 열 때마다 한 명 (채색화 그림 san/*.webp, 거리 사람들과 다른 그림체) ----
var SAN=['guan','zhang','lv','zhao','liu','zhuge','cao','ma','dong'],SANI=Math.floor(Math.random()*9),SANAD={liu:['유비','刘备'],guan:['관우','关羽'],zhang:['장비','张飞'],lv:['여포','吕布'],zhuge:['제갈량','诸葛亮'],cao:['조조','曹操'],zhao:['조자룡','赵云'],ma:['마초','马超'],dong:['동탁','董卓']},SANB={"guan":[50.4,118],"lv":[49.7,118],"zhang":[55.0,118],"liu":[51.9,103],"cao":[51.2,108],"zhao":[40.5,120],"ma":[42.8,116],"dong":[63.6,101],"zhuge":[57.7,103]};
// 인파 뒤에 숨어 얼굴만 보임. 자리는 두 사람 사이, 앱을 열 때마다 바뀜
var SANYER={qm:[386,616],gg:[344,654,683],tt:[388,642,766],ht:[341,373,805],cc:[332,643,758],yh:[342,643],jl:[345]},SANR0=Math.random();
function sanguo(c,m,ad,k){var q=SANB[ad],z={liu:1.120,cao:1.080,dong:1.120,zhuge:1.120}[ad]||1.080,w=q[0]*z,h=q[1]*z,Y=SANYER[k],x=Y[Math.floor(SANR0*Y.length)];
 return'<clipPath id="sangoK"><rect x="'+F(x-80)+'" y="440" width="160" height="196"/></clipPath><g clip-path="url(#sangoK)"><image class="sango" href="san/'+ad+'.webp?v=1" x="'+F(x-w*({guan:.42,lv:.56,zhang:.5,zhao:.6,ma:.56,zhuge:.6}[ad]||.5))+'" y="'+F(({lv:656,zhang:656,ma:658,zhao:657,guan:658}[ad]||664)+(k==='cc'?5:0)-h)+'" width="'+F(w)+'" height="'+F(h)+'"'+(m==='dusk'?' style="filter:brightness(.82) saturate(.9)"':'')+'/></g>'+k1(c,m,[['genc','kiz','bey','ogr2','gezgin4','teyze'][Math.floor(SANR0*60)%6],x,648,.62,'dur'])}
// 노 젓는 작은 배
function kayik(c,m,a1,a2){return'<g><ellipse cy="8" rx="52" ry="4" fill="#0f1c4a" stroke="none" opacity=".22"/>'+'<g transform="translate(0 2)">'+yarim(a1,-14,0,.5,m,EL.ver)+yarim(a2,14,0,.5,m,EL.sal)+'</g>'+N('M20 -26L44 12',c('#8a5a34'),2.400)+P('M-50 -13Q0 -5 50 -15Q46 6 28 9H-28Q-46 6 -50 -13Z',c('#8f5a34'),' stroke="'+c('#4a2a1c')+'" stroke-width="1.200"')+N('M-47 -8Q0 0 47 -10',c('#d9a45c'),1.800)+'</g>'}
// ---- 불꽃놀이 (밤) ----
function havai(m,X0,X1,Y0,Y1){if(m!=='dusk')return'';var s='<g class="havai" stroke="none">',R1=['#ff6a5a','#ffd24a','#ff9ad0','#7fe0ff','#a8ff9a','#ffb050'],i,k,a;
 for(i=0;i<6;i++){var x=X0+(X1-X0)*[.14,.8,.46,.28,.66,.94][i],y=Y0+(Y1-Y0)*[.35,.2,0,.8,.7,.75][i],b=[1.250,1.100,1.500,.95,1.100,.9][i],f=R1[i],f2=R1[(i+2)%6],p='';
  for(k=0;k<16;k++){a=k*22.500*Math.PI/180;p+=N('M'+F(Math.cos(a)*42)+' '+F(Math.sin(a)*42)+'L'+F(Math.cos(a)*60)+' '+F(Math.sin(a)*60),f,1.800,' opacity=".75"')+'<circle cx="'+F(Math.cos(a)*62)+'" cy="'+F(Math.sin(a)*62)+'" r="4" fill="'+f+'"/><circle cx="'+F(Math.cos(a)*62)+'" cy="'+F(Math.sin(a)*62)+'" r="1.700" fill="#fffbe8"/><circle cx="'+F(Math.cos(a)*52)+'" cy="'+F(Math.sin(a)*52)+'" r="1.900" fill="'+f+'" opacity=".7"/>'}
  for(k=0;k<12;k++){a=(k*30+11)*Math.PI/180;p+='<circle cx="'+F(Math.cos(a)*36)+'" cy="'+F(Math.sin(a)*36)+'" r="2.500" fill="'+f2+'"/>'}for(k=0;k<7;k++){a=k*51.400*Math.PI/180;p+='<circle cx="'+F(Math.cos(a)*18)+'" cy="'+F(Math.sin(a)*18)+'" r="2" fill="#fff6dc"/>'}
  s+='<g transform="translate('+F(x)+' '+F(y)+') scale('+b+')"><g class="hvk" style="animation-delay:'+F(i*1.35-9)+'s"><rect x="-1.300" y="0" width="2.600" height="26" rx="1.300" fill="#ffe9a8"/></g><g class="hvp" style="animation-delay:'+F(i*1.35-9)+'s">'+p+'</g></g>'}
 return s+'</g>'}
// ---- 장소마다 다른 사람들 ----
// 뒷줄(장면과 땅 사이): 여행객이 드문드문 → 넓은 화면까지
function arka(k,m,c){var L=[],T={gg:['gezgin2','rehber','gezgin1','gezgin3','ogr1','ogr2','bey','gelin','gezgin5','nai','gezgin4','teyze'],tt:['gezgin4','gezgin5','ogr1','bey','teyze','gezgin2','gelin','gezgin3','amca','gezgin1'],qm:['gezgin3','ogr2','teyze','gezgin1','gelin','bey','gezgin5','gezgin4','ogr1','gezgin2','amca'],ht:['gezgin1','ogr2','teyze','gezgin4','bey','gezgin5']}[k];if(!T)return'';
 var P0=['dur','foto','sal','dur','ver','foto','dur','sal2','dur','ver'],E0=[0,'kam',0,'pos','tan','kam',0,0,'har','yel'];
 for(var i=0;i<26;i++){var x=10+i*39+R(-7,7,i+k.charCodeAt(0));if(x>444&&x<556||x>990)continue;if(k==='gg'&&(Math.abs(x-414)<26||Math.abs(x-586)<26))continue;L.push([T[i%T.length],F(x),F(616+R(-7,3,i+5)),.5,P0[i%10],E0[i%10]])}
 return L}
function halk(k,m){function c(q){return kar(q,m)}var s=YRM,L=[],G='',q;
 var san=SAN[(SANI+k.charCodeAt(0)+k.charCodeAt(1))%9];
 if(k==='qm'){s+=tezgah(c,m,306,646,.8,'tang')+tezgah(c,m,694,646,.8,'chuan')+tezgah(c,m,150,646,.8,'jian')+tezgah(c,m,850,646,.8,'xi');L=[['qi2',372,650,.62,'tut','kam'],['genc',400,652,.64,'ver','tan'],['cocuk',246,652,.48,'sal','tan'],['gezgin1',222,650,.62,'dur','pos'],['gezgin3',628,651,.63,'ver2','bao'],['kiz',768,651,.62,'sal','tel'],['gezgin2',796,652,.63,'dur'],['meimei',604,653,.48,'sal'],['rehber',72,651,.64,'sal','bay'],['nai',924,651,.62,'dur','pos']];G=sanguo(c,m,san,k)}
 if(k==='gg'){L=[['rehber',300,651,.64,'sal','bay'],['gezgin2',330,650,.63,'foto','kam'],['gezgin1',358,652,.62,'dur'],['qi',386,650,.62,'sal','sem'],['yeye',256,651,.64,'dur'],['nai',230,650,.62,'ver','yel'],['kiz',640,651,.62,'sal','tel'],['han',668,650,.63,'tut','yel'],['gezgin3',698,652,.63,'sev'],['cocuk',722,652,.48,'sev'],['gezgin5',756,651,.62,'foto','kam'],['ogr2',140,651,.62,'dur'],['ogr1',168,652,.6,'sal'],['bey',836,651,.64,'dur'],['gezgin4',866,651,.63,'tut','har']];s+=tezgah(c,m,930,646,.78,'tang')+tezgah(c,m,60,646,.78,'cha');G=sanguo(c,m,san,k)}
 if(k==='tt'){L=[['yeye',330,650,.66,'taiji'],['nai',372,651,.64,'taiji'],['teyze',404,650,.62,'taiji'],['gezgin4',628,651,.63,'foto','kam'],['qi2',656,650,.63,'sal','sem'],['ogr1',752,652,.6,'sal'],['ogr2',780,651,.62,'dur'],['gezgin1',160,651,.62,'tut','har'],['gelin',846,650,.63,'tut','yel'],['bey',874,651,.64,'dur'],['cocuk',188,652,.48,'sev']];s+=tezgah(c,m,252,646,.78,'xi')+tezgah(c,m,706,646,.78,'jian');G=sanguo(c,m,san,k)}
 if(k==='ht'){s+=tezgah(c,m,258,646,.8,'shu')+tezgah(c,m,724,646,.8,'bao')+tanghulu(c,646,652,.8);L=[['satici',622,652,.68,'kald'],['meimei',670,653,.5,'sal','tan'],['yeye',326,651,.66,'dur'],['nai',356,652,.64,'ver','yel'],['gezgin2',390,651,.62,'foto','kam'],['gezgin5',790,651,.62,'ver2','bao'],['ogr2',170,651,.62,'dur'],['amca',820,652,.64,'dur'],['kiz',146,652,.62,'sal','tel']];G=sanguo(c,m,san,k)}
 if(k==='cc'){s+=tezgah(c,m,250,646,.78,'cha');L=[['genc',318,651,.65,'sal2',0,{canta:1}],['kiz',346,650,.63,'sal','tel'],['gezgin3',378,651,.63,'sev'],['yeye',628,651,.65,'dur'],['gezgin1',658,651,.62,'foto','kam'],['cocuk',684,652,.48,'sev',0,{ust:'#3f8fc0'}],['gezgin4',712,650,.63,'tut','har'],['rehber',744,651,.64,'sal','bay'],['ogr1',772,652,.6,'dur'],['gezgin2',160,651,.63,'dur'],['nai',830,651,.62,'dur']];G=sanguo(c,m,san,k)}
 if(k==='yh'){s+=tezgah(c,m,256,646,.78,'deng')+tezgah(c,m,744,646,.78,'tang');L=[['han',326,650,.64,'sal','sem'],['xiaolong',358,651,.64,'dur'],['gezgin5',390,651,.62,'foto','kam'],['qi',628,650,.63,'tut','yel'],['genc',658,651,.64,'foto','kam'],['gezgin2',686,651,.63,'dur'],['ogr1',156,652,.6,'sal'],['bey',836,651,.64,'dur'],['gelin',864,650,.63,'sal','sem']];G=sanguo(c,m,san,k)}
 if(k==='jl'){s+=tezgah(c,m,262,646,.78,'chuan')+tezgah(c,m,736,646,.78,'shu');L=[['yeye',330,651,.65,'dur'],['nai',360,650,.63,'ver','yel'],['gezgin1',394,651,.62,'foto','kam'],['han',626,650,.64,'sal','sem'],['xiaolong',656,651,.64,'dur'],['gezgin3',684,652,.62,'ver','tan'],['ogr2',150,651,.62,'dur'],['kiz',846,651,.62,'sal','tel']];G=sanguo(c,m,san,k)}
 s=G+s+kGrup(c,m,L);
 if(k==='yh'||k==='ht'||k==='tt')s+=kafes(c,k==='yh'?200:k==='tt'?288:300,652,.7);
 s+=[[446,650],[468,656],[548,652]].map(function(q,i){return kus(c,q[0]+(k.charCodeAt(0)%3)*5,q[1],.62,i===1?-1:1,i===2)}).join('');
 // 길을 지나가는 자전거와 사람들
 function sol(v){return'<g transform="scale(-1 1)">'+v+'</g>'}function bs(v,b){return'<g transform="translate(0 662) scale('+(b||.92)+')">'+v+'</g>'}
 var gz=k.charCodeAt(0)+k.charCodeAt(1);
 s+='<g class="yol">'+gecen(-160,1160,k==='cc'?46:38,16+gz%7,bs(bisikletli(c,m,['b','a','e'][gz%3],['#2f9fd0','#e0505c','#4aa86f'][gz%3],['kutu','cicek','balon'][gz%3])))+gecen(1160,-160,44,20+gz%9,sol(bs(k==='ht'||k==='qm'?samlun(c,m):bisikletli(c,m,['f','d','c'][gz%3],['#e8a030','#5a8fc8','#e070a0'][gz%3],['cicek','yok','balon'][gz%3]))))+
  gecen(-140,1140,25,9+gz%8,bs(skuter(c,m,['a','b','c'][gz%3],['#4fb8b0','#f0a43c','#7a90dc'][gz%3],gz%2?'f':0)))+gecen(1140,-140,30,21+gz%6,sol(bs(skuter(c,m,['e','d','f'][gz%3],['#e05a64','#5fa862','#f2c444'][gz%3],gz%2?0:'a'))))+
  yuruyen(c,m,[['gezgin4','ogr1','teyze'][gz%3],0,0,.62,'ver',['tan','pos','har'][gz%3]],657,-120,1120,74,30+gz%11)+yuruyen(c,m,[['bey','gezgin5','ogr2'][gz%3],0,0,.62,'ver2',['yel','bao','tan'][gz%3]],655,1120,-120,82,33+gz%13)+'</g>';
 return s}
// 병음 코스(sori.js)에서 거리 사람들과 풍경을 빌려 씀
window.SORIK={kisi:function(ad,x,y,s,h1,h2,o){return'<g stroke="#4a2a24" stroke-width="1" stroke-linejoin="round" stroke-linecap="round">'+kisi(ad,x,y,s,'day',h1||[-17,-38],h2||[17,-38],o)+'</g>'}};
function kedi(x,i,b){return window.KEDI?'<g transform="translate('+x+' 652) scale('+(b||.4)+')" stroke="none">'+KEDI.ciz(i,'otur')+'</g>':''}
function tepe(c,d,f,k){return P(d+'V700H-200V500Z',c(f),k||'')}
function kur(k,f){return function(m,sade){gl=0;var n=m==='dusk',s=Y.bas(k,m)+Y.gok(k,m);function c(q){return kar(q,m)}s+=havai(m,300,700,150,330)+f(c,m,n,sade)+(sade?'':'<g class="sakin">'+kGrup(c,m,arka(k,m,c)||[])+'</g>')+Y.zemin(k,m,'#8f2f2c');if(!sade)s+=halk(k,m);return s+'</svg>'}}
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
 s+=gecen(-120,1120,66,30,'<g transform="translate(0 588) scale(.8)"><g class="tekne">'+kayik(c,m,'gelin','bey')+'</g></g>');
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
 if(!sade)s+=gecen(1130,-120,70,8,'<g transform="translate(0 572) scale(-.62 .62)"><g class="tekne">'+kayik(c,m,'han','xiaolong')+'</g></g>')+gecen(-170,1170,64,24,'<g transform="translate(0 594) scale(.95)"><g class="tekne">'+longzhou(c,m)+'</g></g>');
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
function hepsi(m){gl=0;var k='r',n=m==='dusk',s=Y.bas(k,m).replace(/(<linearGradient id="h[^>]*>).*?<\/linearGradient>/,function(_,b){return b+(n?['#3d0d18','#74172a','#b03a34','#e0703f','#f2a860']:['#a01d26','#c7352f','#e8654a','#ffae72','#ffe0ac']).map(function(q,j){return'<stop offset="'+[0,.4,.66,.82,.9][j]+'" stop-color="'+q+'"/>'}).join('')+'</linearGradient>'})+Y.gok(k,m)+havai(m,240,760,110,300),i,A=s.length;function c(q){return kar(q,m)}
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
window.BJT={sk:function(c,m,a,r,y){return YRM+skuter(c,m,a,r,y)},bi:bisikletli,sl:samlun,san:function(a,m){return sanguo(function(q){return kar(q,m)},m,a,0,0,1)}};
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
