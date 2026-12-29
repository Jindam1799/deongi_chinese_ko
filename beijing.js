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
function cati(c,cx,y,W,H,t,wl,C,o){o=o||{};var a='',n=Math.round(W/6.500),j,x,u,k1=o.kalk||18,A=c(C[0]),B=c(C[1]),L=c(C[2]);function p(x,yy){return F(cx+x)+' '+F(y+yy)}
 function E(x){return 5-k1*Math.pow(Math.abs(x/W),3)}
 function ec(w,d,g){var r=[],q;for(q=0;q<=24;q++){var xx=(g?1:-1)*w*(1-q/12);r.push(p(xx,E(xx)+d))}return r.join('L')}
 // 처마 밑: 파랑·초록 단청과 서까래
 a+=P('M'+ec(W-4,0)+'L'+p(wl+4,13)+'L'+p(-wl-4,13)+'Z',c('#22617a'));for(j=-11;j<=11;j++){u=j/11;x=u*(W-9);a+=N('M'+p(u*(wl+3),12)+'L'+p(x,E(x)+3),j%2?c('#4fb39a'):c('#e8b84a'),2)}
 a+=P('M'+ec(W,0)+'Q'+p(W*.7,-H*.3)+' '+p(t,-H)+'L'+p(-t,-H)+'Q'+p(-W*.7,-H*.3)+' '+p(-W,E(W))+'Z',A);
 a+=P('M'+p(W*.3,E(W*.3))+'L'+p(W,E(W))+'Q'+p(W*.7,-H*.3)+' '+p(t,-H)+'L'+p(t*.4,-H)+'Z',B,YK+' opacity=".3"');
 for(j=-n;j<=n;j++){u=j/n;x=u*(W-5);a+=N('M'+p(u*t*.98,-H+2)+'Q'+p(u*(t+(W-t)*.36),-H*.32)+' '+p(x,E(x)-1),B,1.300)}
 a+=P('M'+ec(W,-2.200)+'L'+ec(W,1.600,1)+'Z',L);
 [-1,1].forEach(function(d){var q='M'+p(d*(t-2),-H+1)+'Q'+p(d*W*.7,-H*.32)+' '+p(d*(W+3),E(W)-2);a+=N(q,c('#8a5a24'),6)+N(q,L,4.200);[.66,.76,.86].forEach(function(v){var b=1-v,X=b*b*(t-2)+2*v*b*W*.7+v*v*(W+3),Q=b*b*(-H+1)+2*v*b*(-H*.32)+v*v*(E(W)-2);a+=P('M'+p(d*X-2.200,Q-1)+'v-4.500q0 -3 2.200 -3t2.200 3v4.500z',B,' stroke-width=".7"')})});
 if(!o.sivri){a+=P('M'+p(-t-4,-H-7)+'Q'+p(0,-H-3)+' '+p(t+4,-H-7)+'L'+p(t+4,-H+2)+'Q'+p(0,-H+5)+' '+p(-t-4,-H+2)+'Z',L);[-1,1].forEach(function(d){a+='<g transform="translate('+F(cx+d*(t+2))+' '+F(y-H+3)+') scale('+d*(o.kus||1)+' '+(o.kus||1)+')">'+P('M-6 0V-11C-6 -19 1 -23 7 -20C9.500 -18 9 -14.500 6 -14.500C3 -14.500 3.500 -11 5.500 -8.500V0Z',B)+'</g>'})}
 else a+=P('M'+p(-5,-H+3)+'L'+p(-4,-H-5)+'Q'+p(-8,-H-10)+' '+p(0,-H-20)+'Q'+p(8,-H-10)+' '+p(4,-H-5)+'L'+p(5,-H+3)+'Z',c('#f2c14a'));
 return a}
// 기둥과 창살문이 늘어선 벽
function cephe(c,m,x0,x1,y0,y1,n){var s=D(x0,y0,x1-x0,y1-y0,c('#8f2f2c')),w=(x1-x0)/n,i,q,I=m==='dusk'?'#ffd98a':c('#f0c878');
 for(i=0;i<n;i++){var a=x0+i*w+w*.16,b=w*.68;s+=D(F(a),F(y0+4),F(b),F(y1-y0-6),c('#c2412f'),' stroke-width=".8"')+D(F(a+1.500),F(y0+6),F(b-3),F((y1-y0)*.56),I,' stroke-width=".6"');for(q=1;q<4;q++)s+=N('M'+F(a+1.500+q*(b-3)/4)+' '+F(y0+6)+'v'+F((y1-y0)*.56)+'M'+F(a+1.500)+' '+F(y0+6+q*(y1-y0)*.14)+'h'+F(b-3),c('#a83228'),.900)}
 for(i=0;i<=n;i++)s+=D(F(x0+i*w-w*.09),y0,F(w*.18),y1-y0,c('#d4493a'));
 return s+D(x0-3,y0-7,x1-x0+6,8,c('#22617a'))+N('M'+x0+' '+(y0-3)+'H'+x1,c('#f2c14a'),1.600,' stroke-dasharray="5 4"')}
// 흰 돌 난간과 기단
function kaide(c,x0,x1,y,h){var s=D(x0,y,x1-x0,h,c('#f3ead8')),i;s+=N('M'+x0+' '+(y+h*.55)+'H'+x1,c('#cdbfa8'),1.200);for(i=x0+4;i<x1-2;i+=13)s+=D(i,y-9,3.400,10,c('#fffaf0'),' stroke-width=".7"');return s+D(x0,y-6,x1-x0,2.400,c('#fffaf0'),' stroke-width=".7"')}
// 홍등롱
function fener(c,m,x,y,b,g){var n=m==='dusk';return ek(x,y,'cho',(n?'<circle cx="'+x+'" cy="'+(y+13*b)+'" r="'+24*b+'" fill="#ffb060" opacity=".22" stroke="none"/>':'')+N('M'+x+' '+y+'v'+5*b,c('#5a3a2a'),1)+'<ellipse cx="'+x+'" cy="'+(y+13*b)+'" rx="'+10.500*b+'" ry="'+8.500*b+'" fill="'+(n?'#ff5a3c':c('#e03028'))+'"/>'+N('M'+(x-4.500*b)+' '+(y+5.500*b)+'q'+(-3*b)+' '+7.500*b+' 0 '+15*b+'M'+(x+4.500*b)+' '+(y+5.500*b)+'q'+3*b+' '+7.500*b+' 0 '+15*b+'M'+x+' '+(y+5*b)+'v'+16*b,n?'#ffc070':c('#a81f1c'),.900)+D(x-4*b,y+4*b,8*b,2.400*b,c('#f2c14a'),' stroke-width=".6"')+D(x-4*b,y+20*b,8*b,2.400*b,c('#f2c14a'),' stroke-width=".6"')+N('M'+(x-2*b)+' '+(y+22.500*b)+'v'+7*b+'M'+x+' '+(y+22.500*b)+'v'+9*b+'M'+(x+2*b)+' '+(y+22.500*b)+'v'+7*b,c('#f2b03a'),1.100),g||0)}
function sogut(c,x,y,b,g){var s=P('M'+(x-5*b)+' '+y+'C'+(x-1*b)+' '+(y-40*b)+' '+(x-8*b)+' '+(y-70*b)+' '+(x+2*b)+' '+(y-104*b)+'L'+(x+8*b)+' '+(y-102*b)+'C'+(x+2*b)+' '+(y-70*b)+' '+(x+8*b)+' '+(y-40*b)+' '+(x+6*b)+' '+y+'Z',c('#8a6248')),t='',i;
 t+=P('M'+(x-44*b)+' '+(y-86*b)+'C'+(x-48*b)+' '+(y-118*b)+' '+(x-18*b)+' '+(y-134*b)+' '+(x+4*b)+' '+(y-130*b)+'C'+(x+34*b)+' '+(y-134*b)+' '+(x+54*b)+' '+(y-112*b)+' '+(x+48*b)+' '+(y-84*b)+'Q'+(x+2*b)+' '+(y-100*b)+' '+(x-44*b)+' '+(y-86*b)+'Z',c('#7cb860'));
 for(i=0;i<13;i++){var X=x+(-44+i*7.600)*b,h=(34+R(0,34,i+g*3))*b,z=(i-6)*.9*b;t+=N('M'+F(X)+' '+F(y-98*b)+'q'+F(z)+' '+F(h*.5)+' '+F(z*.6)+' '+F(h),i%2?c('#8fca6c'):c('#5f9e4e'),4.200*b)}
 return s+ek(x,y-120*b,'agsal',t,g)}
function cam(c,x,y,b){var s=D(x-2.500*b,y-14*b,5*b,14*b,c('#7a5640'));[[20,0],[16,-13],[11.500,-25]].forEach(function(q){s+=P('M'+(x-q[0]*b)+' '+(y+(q[1]-10)*b)+'Q'+x+' '+(y+(q[1]-5)*b)+' '+(x+q[0]*b)+' '+(y+(q[1]-10)*b)+'L'+x+' '+(y+(q[1]-32)*b)+'Z',c('#4f8f6a'))});return s}
function top(c,x,y,r,g,k){k=k||['#6fae5c','#8fca70','#558f4a'];var s=D(x-r*.12,y-r*.9,r*.24,r*.9,c('#7a5640')),t='',i,a;for(i=0;i<8;i++){a=i/8*6.283;t+='<circle cx="'+F(x+Math.cos(a)*r*.6)+'" cy="'+F(y-r*1.500+Math.sin(a)*r*.46)+'" r="'+F(r*.42)+'" fill="'+c(k[i%2])+'"/>'}t+='<circle cx="'+x+'" cy="'+F(y-r*1.500)+'" r="'+F(r*.74)+'" fill="'+c(k[0])+'" stroke="none"/>';for(i=0;i<7;i++)t+=N('M'+F(x+R(-r*.7,r*.6,i+g))+' '+F(y-r*1.500+R(-r*.6,r*.5,i+g+9))+'q'+F(r*.1)+' -'+F(r*.1)+' '+F(r*.2)+' 0',c(k[1]),2);return s+ek(x,y,'agsal',t,g%5)}
function sis(m,y,h){var f=m==='dusk'?'#8f86c4':m==='sunset'?'#ffd9c0':'#eaf3ff';return D(-200,y,1400,h,f,' opacity=".28" stroke="none"')}
// 만리장성: 능선을 따라가는 성벽 (pts 위쪽 가운데 선, h 높이)
function sur(c,pts,h,b){var s='',i,U=[],A=[],L=0;function ara(t){var q=t*(pts.length-1),k=Math.min(pts.length-2,Math.floor(q)),f=q-k,g=[pts[Math.max(0,k-1)],pts[k],pts[k+1],pts[Math.min(pts.length-1,k+2)]];return[0,1].map(function(e){return.5*(2*g[1][e]+(g[2][e]-g[0][e])*f+(2*g[0][e]-5*g[1][e]+4*g[2][e]-g[3][e])*f*f+(3*g[1][e]-g[0][e]-3*g[2][e]+g[3][e])*f*f*f)})}
 var n=pts.length*9;for(i=0;i<=n;i++){var p=ara(i/n),H=h*(b?1+(b-1)*i/n:1);U.push([p[0],p[1],H])}
 s+=P('M'+U.map(function(p){return F(p[0])+' '+F(p[1])}).join('L')+'L'+U.slice().reverse().map(function(p){return F(p[0])+' '+F(p[1]+p[2])}).join('L')+'Z',c('#d8c4a0'));
 s+=P('M'+U.map(function(p){return F(p[0])+' '+F(p[1]+p[2]*.62)}).join('L')+'L'+U.slice().reverse().map(function(p){return F(p[0])+' '+F(p[1]+p[2])}).join('L')+'Z',c('#b39a78'),YK+' opacity=".6"');
 [.32,.6].forEach(function(z){s+=N('M'+U.map(function(p){return F(p[0])+' '+F(p[1]+p[2]*z)}).join('L'),c('#a88f6c'),.900)});
 for(i=0;i<U.length-1;i++){var a=U[i],e=U[i+1],w=a[2]*.34;if(i%2===0)s+=P('M'+F(a[0]-w/2)+' '+F(a[1]+1)+'V'+F(a[1]-w*.9)+'H'+F(a[0]+w/2)+'V'+F(a[1]+1)+'Z',c('#e6d5b4'),' stroke-width=".8"')}
 return s}
function kule(c,m,x,y,b){var n=m==='dusk',s=P('M'+(x-22*b)+' '+y+'L'+(x-19*b)+' '+(y-40*b)+'H'+(x+19*b)+'L'+(x+22*b)+' '+y+'Z',c('#dcc8a4'))+P('M'+(x+6*b)+' '+y+'V'+(y-40*b)+'H'+(x+19*b)+'L'+(x+22*b)+' '+y+'Z',c('#a88f6c'),YK+' opacity=".5"'),i;for(i=1;i<4;i++)s+=N('M'+(x-20*b)+' '+(y-i*10*b)+'H'+(x+20*b),c('#a88f6c'),.900);
 [-10,0,10].forEach(function(q){s+=P('M'+(x+(q-3.200)*b)+' '+(y-19*b)+'v'+(-7*b)+'a'+3.200*b+' '+3.200*b+' 0 0 1 '+6.400*b+' 0v'+7*b+'z',n?'#ffd98a':c('#5a4a42'),' stroke-width=".8"')});
 s+=D(x-22*b,y-44*b,44*b,5*b,c('#e6d5b4'));for(i=0;i<6;i++)s+=D(F(x+(-22+i*7.900)*b),F(y-50*b),F(4.600*b),F(7*b),c('#e6d5b4'),' stroke-width=".8"');return s}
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
function aslan(c,x,y,b){return'<g transform="translate('+x+' '+y+') scale('+b+' '+Math.abs(b)+')">'+D(-17,-16,34,16,c('#cfc4b2'))+D(-19,-20,38,5,c('#e6dccb'))+P('M-12 -20C-14 -36 -10 -46 -4 -50C-10 -60 0 -70 10 -66C20 -64 20 -52 14 -48C18 -40 14 -34 15 -20Z',c('#ddd2c0'))+[[2,-64],[-3,-58],[-3,-51],[14,-65],[17,-58]].map(function(q){return'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.600" fill="'+c('#cbbfaa')+'" stroke-width=".7"/>'}).join('')+'<circle cx="6" cy="-58" r="1.200" fill="#4a4048" stroke="none"/><circle cx="12" cy="-58" r="1.200" fill="#4a4048" stroke="none"/>'+N('M5 -52q4 3 8 0M-4 -20q0 -10 3 -14M8 -20q0 -9 1 -12',c('#8f836f'),1.200)+'</g>'}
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
 if(k==='gg')s=kisi('qi',322,650,.66,m,[-17,-38],[24,-92])+kisi('genc',356,651,.68,m,[-9,-60],[9,-60])+D(350,606,12,8,'#2b2d3a')+kisi('yeye',404,650,.68,m)+kisi('kiz',592,651,.66,m)+kisi('han',636,650,.68,m,[-14,-50],[14,-50])+kisi('cocuk',674,651,.48,m,[-26,-92],[26,-92]);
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
function kur(k,f){return function(m,sade){gl=0;var n=m==='dusk',s=Y.bas(k,m)+Y.gok(k,m);function c(q){return kar(q,m)}s+=f(c,m,n)+Y.zemin(k,m,'#8f2f2c');if(!sade)s+=halk(k,m);return s+'</svg>'}}
// ---- 1 자금성 태화전 ----
var gugong=kur('gg',function(c,m,n){var s=tepe(c,'M-200 500Q100 470 300 486T700 480T1200 492','#a9c48f'),i;
 // 좌우 전각과 붉은 담
 [[-1,150],[1,850]].forEach(function(q){s+=D(q[1]-190,470,380,70,c('#c2412f'))+D(q[1]-190,462,380,10,c('#f4b93a'))});
 [130,870].forEach(function(x){s+=kaide(c,x-78,x+78,524,20)+cephe(c,m,x-58,x+58,470,524,6)+cati(c,x,462,84,40,46,60,SARI)});
 [292,708].forEach(function(x){s+=cephe(c,m,x-34,x+34,486,530,4)+cati(c,x,478,50,28,24,36,SARI,{kus:.8})});
 // 흰 돌 기단 세 층
 [[322,678,560],[338,662,538],[354,646,516]].reverse().forEach(function(q){s+=kaide(c,q[0],q[1],q[2],24)});
 s+=cephe(c,m,374,626,430,508,11)+cati(c,500,420,162,46,128,130,SARI)+cephe(c,m,404,596,350,376,9)+cati(c,500,342,130,52,78,98,SARI);
 s+=D(478,346,44,24,c('#22407c'))+D(481,349,38,18,c('#2f55a0'),' stroke="'+c('#f2c14a')+'" stroke-width="1.600"')+yazi(500,363,'太和殿',11.500,c('#ffd76a'));
 // 가운데 계단
 s+=P('M470 584L478 508H522L530 584Z',c('#fffaf0'));for(i=0;i<9;i++)s+=N('M'+(477-i*.8)+' '+(514+i*8)+'H'+(523+i*.8),c('#cdbfa8'),1.200);
 s+=P('M-200 582Q300 574 500 578T1200 580V624H-200Z',c('#e3d8c4'));for(i=0;i<5;i++)s+=N('M-200 '+(588+i*7)+'H1200',c('#c9bba2'),1);for(i=0;i<26;i++)s+=N('M'+(-180+i*54)+' '+(588+(i%4)*7)+'v7',c('#c9bba2'),1);
 return s+aslan(c,424,612,.74)+aslan(c,576,612,-.74)+Y.marti(330,3,n?'#f6efe3':'#fff')});
// ---- 2 자금성 각루와 해자 ----
var jiaolou=kur('jl',function(c,m,n){var s=tepe(c,'M-200 520Q0 440 200 468T620 452T1200 486','#9cc08a'),i;for(i=0;i<16;i++)s+=top(c,620+i*38,520+(i%3)*4,20+i%4*4,i+2);
 s+=D(-200,470,820,84,c('#b9a48c'));for(var r=0;r<7;r++)for(i=0;i<34;i++)s+=(i+r)%3?'':D(-196+i*24+(r%2)*12,474+r*11,20,8,c(i%2?'#cdb99e':'#a8927a'),' stroke-width=".5"');
 for(i=0;i<41;i++)s+=D(-200+i*20,460,12,12,c('#cbb79c'),' stroke-width=".8"');s+=P('M600 554L604 460H622L634 554Z',c('#a08a72'));
 // 각루: 지붕이 겹겹이
 var X=430;s+=D(X-84,452,168,18,c('#f3ead8'))+cephe(c,m,X-66,X+66,404,452,7)+cephe(c,m,X-92,X-62,420,452,2)+cephe(c,m,X+62,X+92,420,452,2);
 s+=cati(c,X-76,414,34,22,12,18,SARI,{kus:.6})+cati(c,X+76,414,34,22,12,18,SARI,{kus:.6})+cati(c,X,398,98,30,62,70,SARI,{kus:.7})+cephe(c,m,X-44,X+44,344,370,5)+cati(c,X-34,344,34,20,10,20,SARI,{kus:.55})+cati(c,X+34,344,34,20,10,20,SARI,{kus:.55})+cati(c,X,338,66,30,34,44,SARI,{kus:.7})+cephe(c,m,X-22,X+22,290,310,3)+cati(c,X,284,42,34,5,24,SARI,{sivri:1});
 // 해자
 s+=D(-200,552,1400,70,'url(#djl'+m+')',YK)+Y.dalga(m)+Y.parlak(m,500,560,34);
 [[300,592],[338,602],[604,598],[640,588],[232,600],[720,604]].forEach(function(q,z){s+='<ellipse cx="'+q[0]+'" cy="'+q[1]+'" rx="13" ry="3.800" fill="'+c('#5fa062')+'"/>'+(z%2?P('M'+q[0]+' '+(q[1]-2)+'c-9 -1 -9 -7 -8 -9c4 1 6 4 8 8c2 -4 4 -7 8 -8c1 2 1 8 -8 9z',c('#ff9dbd'),' stroke-width=".8"'):'')});
 return s+sogut(c,664,620,1.15,2)+sogut(c,250,620,1.05,5)+sogut(c,850,620,1.25,8)+Y.marti(300,3,n?'#f6efe3':'#fff')});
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
// ---- 4 만리장성 ----
var DAGR=['#8fb7c4','#7fae8c','#6fa468','#5f9656'];
var changcheng=kur('cc',function(c,m,n){var i,s=P('M-200 430L-90 370L20 410L150 330L270 396L390 340L520 404L650 330L780 392L900 340L1020 400L1200 350V620H-200Z',c('#a9c4d8'))+P('M-200 460L-60 410L90 450L220 380L360 440L480 396L600 446L740 372L880 440L1040 396L1200 440V620H-200Z',c(DAGR[0]));
 s+=sis(m,430,40);s+=P('M-200 520Q-60 440 80 470Q200 430 300 416Q390 430 470 468Q570 418 660 400Q770 410 860 452Q1040 440 1200 420V620H-200Z',c(DAGR[1]));
 s+=sur(c,[[40,470],[140,462],[230,436],[304,416],[380,444],[470,462],[560,436],[640,404],[720,414],[800,440],[900,452]],9)+kule(c,m,304,424,.5)+kule(c,m,640,412,.55)+kule(c,m,470,470,.45)+kule(c,m,840,452,.5);
 s+=P('M-200 560Q-40 480 120 500Q250 466 360 470Q450 486 520 516Q640 460 740 452Q870 466 980 516Q1100 490 1200 480V620H-200Z',c(DAGR[2]));for(i=0;i<24;i++){var x=-60+i*46,y=524+R(-8,14,i+2);s+=cam(c,x,y+18,.5+R(0,.25,i))}
 s+=P('M-200 600Q0 520 200 548T420 560T620 548T820 508T1200 560V626H-200Z',c(DAGR[3]));
 s+=sur(c,[[-60,560],[80,522],[200,520],[300,548],[400,566],[500,560],[600,536],[700,490],[790,470],[880,490],[1000,540]],26,1.15)+kule(c,m,222,536,1.250)+kule(c,m,748,500,1.500);
 s+=P('M-200 606Q100 586 330 600T700 592T1200 600V626H-200Z',c('#7fb45c'));for(i=0;i<14;i++)s+=top(c,[-20,40,92,150,286,342,404,598,646,688,820,872,930,990][i],620,14+i%4*4,i+3,i%3===1?['#e8a040','#f6c65a','#c97a2c']:i%5===2?['#d8604a','#f08a5a','#a8402f']:0);
 return s+Y.marti(300,3,n?'#f6efe3':'#fff')});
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
// ---- 6 이화원 ----
var yiheyuan=kur('yh',function(c,m,n){var i,s=P('M-200 470Q-40 400 120 436T360 404T620 442T860 392T1200 440V560H-200Z',c('#a9c4d8'));
 s+=P('M-200 520Q60 500 170 460Q270 392 372 384Q470 384 560 450Q640 500 760 512T1200 506V560H-200Z',c('#78ad6c'));for(i=0;i<30;i++){var x=150+i*15,t=Math.min(1,Math.abs(x-372)/230);s+=top(c,x,520-(1-t*t)*92+R(0,30,i),13+i%3*4,i+2)}
 // 불향각: 돌 대 위의 팔각 삼층탑
 s+=P('M308 506L322 440H422L436 506Z',c('#d8c4a0'));for(i=0;i<4;i++)s+=N('M'+(311+i*3.500)+' '+(492-i*14)+'H'+(433-i*3.500),c('#b39a78'),1);s+=N('M344 504L372 452L400 504',c('#fffaf0'),3);
 s+=cephe(c,m,342,402,408,440,5)+cati(c,372,402,46,16,30,32,SARI,{kalk:9,kus:.01})+cephe(c,m,348,396,364,386,4)+cati(c,372,360,39,15,25,26,SARI,{kalk:9,kus:.01})+cephe(c,m,353,391,324,344,3)+cati(c,372,320,34,32,4,21,SARI,{sivri:1,kalk:9});
 // 장랑
 s+=D(170,506,430,26,c('#a8302a'));for(i=0;i<25;i++)s+=D(170+i*17.900,506,3,26,c('#4fa07c'),' stroke-width=".6"');s+=P('M162 508L174 494H596L608 508Z',c('#8a93a8'))+D(166,526,438,8,c('#f3ead8'));
 s+=D(-200,534,1400,88,'url(#dyh'+m+')',YK)+Y.dalga(m)+Y.parlak(m,500,545,34);
 // 십칠공교
 var U='M560 578Q720 516 1010 566';s+='<g>'+P('M556 588Q720 512 1020 566V584Q940 560 900 558Q720 540 566 594Z',c('#f3ead8'));for(i=0;i<13;i++){var u=(i+.8)/13.600,b=1-u,X=b*b*566+2*b*u*730+u*u*1016,Q=b*b*588+2*b*u*520+u*u*568,r=9-Math.abs(i-5)*.7;s+=P('M'+F(X-r)+' '+F(Q+22-u*4)+'v-6a'+F(r)+' '+F(r)+' 0 0 1 '+F(2*r)+' 0v6z',n?'#232c68':c('#4f86bf'),' stroke-width=".8"')}for(i=0;i<=26;i++){u=i/26;b=1-u;X=b*b*558+2*b*u*726+u*u*1018;Q=b*b*586+2*b*u*514+u*u*566;s+=D(F(X-1.500),F(Q-10),3,11,c('#fffaf0'),' stroke-width=".6"')}s+=N('M558 577Q726 505 1018 557',c('#fffaf0'),2.200)+'</g>';
 // 용선
 s+='<g class="tekne"><g transform="translate(300 590)">'+P('M-78 -6C-60 14 58 14 76 -6L66 16Q0 24 -64 16Z',c('#c8302c'))+N('M-72 1Q0 20 70 1',c('#f2c14a'),2.400)+cephe(c,m,-40,40,-34,-4,5)+cati(c,0,-40,58,20,34,42,SARI,{kalk:9,kus:.6})+P('M72 -4C88 -10 84 -28 96 -34C92 -40 98 -46 106 -42C114 -40 120 -34 122 -28L108 -26C104 -14 96 0 80 6Z',c('#f2b93a'))+'<circle cx="106" cy="-35" r="1.800" fill="#2b2433" stroke="none"/>'+N('M100 -44q-6 -6 -12 -4M104 -44q-2 -8 -9 -9M118 -29q6 2 8 8',c('#d8602c'),1.800)+P('M-76 -4C-92 -10 -90 -26 -100 -30C-94 -14 -100 -8 -84 6Z',c('#f2b93a'))+'</g></g>';
 return s+sogut(c,694,622,1.05,3)+sogut(c,164,622,1.15,6)+Y.marti(300,4,n?'#f6efe3':'#fff')});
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
 s+='<g transform="translate(664 594) scale(.62) translate(-500 -584)">';[[338,662,552],[354,646,524]].reverse().forEach(function(q){s+=kaide(c,q[0],q[1],q[2],30)});s+=cephe(c,m,374,626,430,516,11)+cati(c,500,420,162,46,128,130,SARI)+cephe(c,m,404,596,350,376,9)+cati(c,500,342,130,52,78,98,SARI)+P('M470 584L478 516H522L530 584Z',c('#fffaf0'))+'</g>';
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
M.L.length=0;[['qm','전문대가',qianmen],['gg','자금성 태화전',gugong],['ht','후통 골목',hutong],['tt','천단 기년전',tiantan],['jl','자금성 각루',jiaolou],['yh','이화원',yiheyuan],['cc','만리장성',changcheng]].forEach(function(q){M.L.push({id:q[0],tr:q[1],ko:q[1],f:q[2]})});
DSC.turkiye=function(m){if(m==='auto'||!m)m=DSC.istMode();if(m==='night')m='dusk';return M.murekkep(hepsi(m),1)};
// 이야기 속 사람들: a 샤오메이, m 샤오룽, u 왕 아저씨
var KOL={wave:[[-17,-38],[28,-94]],stand:[[-17,-38],[17,-38]],book:[[-12,-52],[12,-52]],cheer:[[-28,-96],[28,-96]],can:[[-17,-38],[28,-58]],kutu:[[-34,-54],[-12,-52]]};
function kitapci(c,r){return'<g transform="translate(0 -50)">'+P('M0 -7C-5 -10.500 -13 -11 -18.500 -10V7C-13 6 -5 6.500 0 10C5 6.500 13 6 18.500 7V-10C13 -11 5 -10.500 0 -7Z',r)+N('M0 -7V10',karis(r,'#2a2140',.35),1.200)+yazi(0,3.500,'中文',9.500,'#fff')+'</g>'}
DSC.person=function(w,x,y,s,poz,ters){var K=KOL[poz]||KOL.stand,ad=w==='a'?'meimei':w==='u'?'nai':'xiaolong',b=s*.92,g=kisi(ad,0,0,1,'day',K[0],K[1])+(poz==='book'?kitapci(null,w==='a'?'#d8303c':'#2f6fc0'):'')+(poz==='can'?'<g transform="translate(34 -62)">'+P('M-8 -8H10V10H-8Z','#4f9fc8')+N('M10 2L24 -8M22 -12L27 -5M-8 -6C-18 -8 -18 8 -8 6','#3a7a9c',2.600)+'</g>':'');if(ters)g=g.replace(/<text /g,'<text transform="scale(-1 1)" ');return M.renkli('<g transform="translate('+x+' '+y+') scale('+(ters?-b:b)+' '+b+')">'+g+'</g>')};
DSC.amca=function(x,y,s){return M.renkli('<g transform="translate('+x+' '+y+') scale('+s*.98+')">'+kisi('nai',0,0,1,'day',KOL.kutu[0],[17,-38])+'</g>')};
var OK=['qi','yeye','kiz','genc','nai','xiaolong','han','qi2'],oi=0;DSC.halk=function(x,y,s,o){var r=['#d8303c','#2f6fc0','#2f8f5b','#d8303c'][oi%4],a=OK[oi++%8],g=kisi(a,0,0,1,'day',KOL.book[0],KOL.book[1])+kitapci(null,r);return M.renkli('<g class="halk"><g transform="translate('+x+' '+y+') scale('+s*.95+')">'+g+'</g></g>')};
// 날아가는 장면과 게임에서 쓰는 조각
function parca(vb,w,h,f){return M.murekkep(M.ince('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+vb+'"><defs></defs>'+f(function(q){return q})+'</svg>'),1)}
window.BEIJING={kisi:function(a,x,y,s,m,hl,hr){return M.renkli(kisi(a,x,y,s,m||'day',hl,hr))},fener:fener,tanghulu:tanghulu,cati:cati,SARI:SARI,YES:YES,GRI:GRI,sur:sur,kule:kule,top:top,cephe:cephe,yuvarlak:yuvarlak,kasnak:kasnak,dukkan:dukkan,DK:DK,yazi:yazi,P:P,N:N,D:D,kaide:kaide,
 saheo:function(){return parca('330 270 340 320',680,640,function(c){var s='';[[322,678,560],[338,662,538],[354,646,516]].reverse().forEach(function(q){s+=kaide(c,q[0],q[1],q[2],24)});return s+cephe(c,'day',374,626,430,508,11)+cati(c,500,420,162,46,128,130,SARI)+cephe(c,'day',404,596,350,376,9)+cati(c,500,342,130,52,78,98,SARI)+P('M470 584L478 508H522L530 584Z','#fffaf0')})},
 tian:function(){return parca('320 236 360 380',540,570,function(c){var s='';[[326,674,572,28],[352,648,548,28]].reverse().forEach(function(q){s+=P('M'+q[0]+' '+q[2]+'V'+(q[2]+q[3])+'Q500 '+(q[2]+q[3]+16)+' '+q[1]+' '+(q[2]+q[3])+'V'+q[2]+'Q500 '+(q[2]+16)+' '+q[0]+' '+q[2]+'Z','#f3ead8')});return s+kasnak(c,'day',500,494,552,96)+yuvarlak(c,500,482,142,42,84)+kasnak(c,'day',500,418,444,72)+yuvarlak(c,500,408,112,40,60)+kasnak(c,'day',500,348,372,50)+yuvarlak(c,500,338,86,66,7)+'<circle cx="500" cy="262" r="12" fill="#f2c14a"/>'})},
 surdag:function(v){return parca('0 0 420 250',630,375,function(c){var s=P('M0 250Q30 150 90 120T200 40T300 110T420 250Z',v?'#7fae8c':'#6fa468')+P('M200 40T300 110T420 250H230Q260 140 200 40Z','#4d8a62',YK+' opacity=".35"'),i;s+=v?sur(c,[[30,214],[80,150],[140,110],[200,58],[262,96],[320,150],[390,226]],13):sur(c,[[20,226],[90,170],[150,150],[200,66],[250,120],[330,140],[396,226]],14);s+=kule(c,'day',200,72,.85)+kule(c,'day',v?80:320,v?160:152,.6);for(i=0;i<16;i++)s+=cam(c,20+i*26,250,.55+R(0,.4,i));return s})},
 dukkanlar:function(i){return parca('0 0 270 250',540,500,function(c){return'<g transform="translate(0 -370)">'+(i?dukkan(c,'day',12,120,206,{p:3,d:'#c25a44',a:'包子铺',b:16,r:YES,t:DK.baozi})+dukkan(c,'day',138,118,218,{p:3,d:'#a8a29c',a:'书店',i:'#6b4a3a',t:DK.kitap}):dukkan(c,'day',12,122,218,{p:3,d:'#c8604a',a:'茶馆',r:YES,t:DK.cay})+dukkan(c,'day',140,118,204,{p:3,d:'#b8a890',a:'烤鸭店',b:16,sk:'#8f1c24',t:DK.kaoya}))+'</g>'})},
 fenerR:function(){return parca('-16 -2 32 36',128,144,function(c){return fener(c,'day',0,0,1,0)})}};
})();
