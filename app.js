/* 덩이 중국어 · HSK — © 2026 JINDAM LANGUAGE LAB (WONJU). Tüm hakları saklıdır. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const SPK='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path class="sb" d="M3.4 9.3c0-.8.6-1.4 1.4-1.4h2.6l4.5-3.5c.9-.7 2.1-.1 2.1 1v13.2c0 1.1-1.2 1.7-2.1 1l-4.5-3.5H4.8c-.8 0-1.4-.6-1.4-1.4z" fill="currentColor"/><path d="M6.2 10.3h1.6" stroke="#fff" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round"/><path class="w1" d="M16.7 9.3c1.5 1.5 1.5 3.9 0 5.4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path class="w2" d="M19.3 6.7c2.9 2.9 2.9 7.7 0 10.6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const CH=window.FOREST_CHAR;
const CFG=window.SITE_CONFIG||{};
const OWNER=CFG.owner||'JINDAM LANGUAGE LAB (WONJU)';
const CONTACT=(CFG.contact||'').trim(),KAKAO=(CFG.kakao||'').trim(),KAKAO_OPEN=(CFG.kakaoOpen||'').trim(),ASLI_YT=(CFG.asliYoutube||'').trim(),DEO_YT=(CFG.youtube||'').trim(),WEB=(CFG.web||'').trim(),INSTA=(CFG.instagram||'').trim().replace(/^@/,'');

// ---------- kelimeler ----------
const isVerb=tr=>/다(\s*[,;(]|$)/.test(tr);
const LEVELS=(window.LEVELS||[]).map(L=>{
 const units=[],words=[],seenKo={};let unit=null,n=0;
 for(const raw of L.text.split('\n')){
  const line=raw.trim();if(!line)continue;
  if(line.startsWith('#')){unit={key:line.slice(1).trim(),words:[]};units.push(unit);continue}
  let [ko,hz,tr,ps='',note='']=line.split('|').map(x=>x.trim());if(!ko||!tr)continue;
  if(!unit){unit={key:'1',words:[]};units.push(unit)}
  let id;const mx=ko.match(/^(.+)#(\d+)$/);
  if(mx){ko=mx[1];id=L.id+':'+ko+'#'+mx[2]}else{const base=L.id+':'+ko;seenKo[base]=(seenKo[base]||0)+1;id=seenKo[base]>1?base+'#'+seenKo[base]:base}n++;
  const w={id,ko,hz,tr,lv:L.id,unit:unit.key,ui:units.length-1,verb:isVerb(tr),hanja:!!L.hanja,note,pairs:[]};
  w.pairs=ps.split(';').map(x=>x.trim()).filter(Boolean).map((p,j)=>{const q=p.split('=').map(x=>x.trim());return {id:id+'~'+j,ko:q[0],hz:q[1],tr:q[2]||'',parent:w,verb:isVerb(q[2]||'')}}).filter(p=>p.ko&&p.tr);
  unit.words.push(w);words.push(w);
 }
 return {...L,units,words};
}).filter(L=>L.words.length);
// B1.1–B2.2 tek seviyede (kelime kimlikleri değişmez: ilerleme ve kontrol kayıtları korunur)
const GROUPS=[{id:'B1-B2',name:'B1–B2',parts:['B1.1','B1.2','B2.1','B2.2']}];
for(const G of GROUPS){const parts=G.parts.map(id=>LEVELS.find(L=>L.id===id)).filter(Boolean);if(!parts.length)continue;
 const units=[],words=[];
 // aynı konu başlıkları birleşir (kelime kimlikleri dosyada kalır), 50'den büyük konular eşit parçalara bölünür
 const byKey=new Map();parts.forEach(P=>P.units.forEach(u=>{if(!byKey.has(u.key))byKey.set(u.key,[]);byKey.get(u.key).push(...u.words)}));
 for(const [key,ws] of byKey){const n=Math.ceil(ws.length/50),size=Math.ceil(ws.length/n),cut=key.indexOf(' (');
  for(let k=0;k<n;k++){const part=ws.slice(k*size,(k+1)*size);if(!part.length)continue;
   const nk=n>1?(cut>0?key.slice(0,cut)+' '+(k+1)+key.slice(cut):key+' '+(k+1)):key;const nu={key:nk,words:part};units.push(nu);
   part.forEach(w=>{w.unit=nu.key;w.ui=units.length-1;w.grp=G.id;words.push(w)})}}
 parts.forEach(P=>LEVELS.splice(LEVELS.indexOf(P),1));LEVELS.push({id:G.id,name:G.name,units,words})}
LEVELS.forEach(L=>L.words.forEach(w=>{if(!w.grp)w.grp=L.id}));
const ORDER=['HSK1','HSK2','HSK3','HSK4','HSK5','HSK6'];
LEVELS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
const ALL=LEVELS.flatMap(L=>L.words);
const lvOf=w=>(w.parent||w).grp;
const BYID=new Map();ALL.forEach(w=>{BYID.set(w.id,w);w.pairs.forEach(p=>BYID.set(p.id,p))});
const lvById=id=>LEVELS.find(L=>L.id===id)||LEVELS[0];
const norm=s=>String(s).replace(/\(.*?\)/g,'').replace(/[^가-힣a-z0-9 ,;\/·]/gi,' ').replace(/\s+/g,' ').trim();
const clash=(a,b)=>{const p=s=>norm(s).split(/[,;\/·]/).map(x=>x.replace(/\s/g,'')).filter(Boolean),x=p(a),y=p(b);return !x.length||!y.length||x.some(i=>y.some(j=>i===j||i.length>1&&j.length>1&&(i.includes(j)||j.includes(i))))};
// 병음: 성조 없는 글자 (풍선 게임)
const pyFlat=p=>String(p||'').toLowerCase().normalize('NFD').replace(/u\u0308/g,'ü').replace(/[\u0300-\u036f]/g,'');
// 여러 소리로 읽는 글자는 같은 소리의 다른 글자로 읽힘 (화면은 그대로)
const PRON={'还|huán':'环','长|zhǎng':'掌','地|de':'的','得|de':'的','得|dé':'德','只|zhī':'知','只|zhǐ':'纸','教|jiāo':'交','角|jiǎo':'脚','为|wèi':'位','行|xíng':'形','差|chà':'岔','还|hái':'孩','长|cháng':'常','背|bēi':'杯','看|kān':'刊','着|zháo':'着！','种|zhǒng':'肿','干|gān':'甘','干|gàn':'赣','重|chóng':'虫','空|kòng':'控','数|shǔ':'鼠','处|chù':'触','处|chǔ':'楚','薄|báo':'雹','冲|chōng':'充','得|děi':'得！','好|hào':'号','地|dì':'第','种|zhòng':'众','行|háng':'航','为|wéi':'围','重|zhòng':'众','数|shù':'树','背|bèi':'被','倒|dào':'到','倒|dǎo':'岛','当|dàng':'荡','量|liàng':'亮','量|liáng':'凉','系|jì':'记','系|xì':'细','调|diào':'掉','调|tiáo':'条','血|xiě':'写','假|jiǎ':'甲','待|dāi':'呆','扇|shān':'山','挣|zhèng':'正','曾|céng':'层'};

// ---------- dil ----------
const TX={
tr:{sub:'Korece öğren\nA1–C2 · TOPIK Ⅰ·Ⅱ',a2hsT:'📲 Ana ekrana ekle (uygulama gibi kullan)',igSub:'İletişim ve iş birliği',installBtn:'Ana ekrana ekle',
 and1:'Bu sayfayı Chrome\'da aç.',and2:'Sağ üstteki ⋮ menüsüne dokun.',and3:'“Ana ekrana ekle” ya da “Uygulamayı yükle”yi seç.',
 ios1:'Bu sayfayı Safari\'de aç.',ios2:'Alttaki Paylaş düğmesine (□↑) dokun.',ios3:'“Ana Ekrana Ekle”yi seç ve “Ekle”ye dokun.',feedback:'💬 덩이 düzenli olarak güncellenmeye devam edecek. Çalışırken zorlandığınız bir şey ya da ihtiyacınız olan bir özellik olursa lütfen bize yazın!',rvH:'Kelime kontrolü (editör)',rvOpen:'Kontrol modunu aç',rvTitle:'Kelime kontrolü',rvSend:'Gönder',rvMean:'Türkçe anlam',rvPairs:'Eş kelimeler (Korece = Türkçe)',rvAdd:'+ Eş kelime ekle',rvNote:'Not (isteğe bağlı)',rvNotePh:'Örn. bu kelime eski, yerine … daha doğal',rvEmpty:'Bu filtrede kelime yok.',
 rvAll:'Tümü',rvTodo:'Bakılmadı',rvOkF:'Doğru',rvEditF:'Düzeltildi',rvDelF:'Kaldırılacak',rvNewF:'Kontrol edilecek',rvOkBtn:'✓ Doğru',rvSaveBtn:'✓ Kaydet',rvDelBtn:'🗑 Kaldır',rvUndel:'↺ Geri al',
 rvStOk:'Doğru',rvDraft:'✎ Kaydedilmedi (taslak)',rvStEdit:'Düzeltildi',rvStDel:'Kaldırılacak',rvStat:(d,n,e,x)=>`Kontrol: ${d} / ${n} · düzeltilen ${e} · kaldırılacak ${x}`,
 rvxTitle:'Kontrolü gönder',rvxStat:(d,e,x)=>`Toplam ${d} kelimeye bakıldı · ${e} düzeltme · ${x} kaldırma`,rvxHow:'Dosyayı Wonju\'ya KakaoTalk ya da e-postayla gönder. Çalışmaların telefonda kayıtlı kalır, istediğin zaman devam edebilirsin.',rvxShare:'Paylaş (KakaoTalk, e-posta…)',rvxDown:'Dosyayı indir (.json)',rvxCsv:'Excel için indir (.csv)',rvxNoShare:'Bu tarayıcı paylaşmayı desteklemiyor; dosyayı indirip gönder.',codex:'Bitki rehberi',storyTitle:'Deongi\'nin hikâyesi',
 story1:'Deongi (덩이), Kore\'den gelen iyi kalpli küçük bir tohum. Bir gün çok güçlü bir rüzgâr onu uçurup İstanbul\'a düşürdü. Onu bulan İstanbullular, Deongi\'ye su verebilmek için Korece öğrenmeleri gerektiğini anladı.',
 story2:'Deongi\'nin özel bir gücü var: Türk dostları Korece öğrendikçe o da büyür. Her doğru cevap bir damla su! Onların nezaketiyle, istedikleri şekle doğru büyür ve sonunda efsanevi bir bitkiye dönüşür. Bıyığını İstanbul\'daki ilk arkadaşı Berk kardeş hediye etti!',
 pathH:'Büyüme yolu',famH:'Bitki aileleri',
 path:[['Level 1','Gönül Tohumu','Yolculuk başlıyor. Deongi toprağa düştü.'],['Level 2','Gönül Filizi','İlk iki yaprak çıktı!'],['Level 3','Aile seçimi','6 bitki ailesinden birini seçersin.'],['Level 4–9','Büyüme','Her seviyede biraz daha büyür.'],['Level 10','Evrim','Ailenin 3 yolundan birini seçersin.'],['Level 15','Gizemli dönüşüm','İki gizemli formdan birini seçersin.'],['Level 20','Efsanevi form','Antik ve efsanevi bitkiye dönüşür.']],
 privacyBtn:'Gizlilik politikası', kakaoOpen:'Açık sohbet · 덩이',famTxt:(f,mine)=>mine?`Senin ailen: ${f}`:'Başka bir aile — gölge olarak görünür.',locked:'Kilitli',lvReq:n=>`Level ${n}\'da`,cur:'Şu an',music:'Müzik',musicOn:'Arka plan müziği: Açık',musicOff:'Arka plan müziği: Kapalı',notesH:'Güncelleme notları',notesBtn:'Neler yeni?',kakaoCopied:'Kopyalandı ✓',bizTitle:'İş birliği ve iletişim',bizText:'Kurumsal iş birliği, eğitim ve içerik ortaklığı için ulaşabilirsiniz.',myProg:'İlerleme tablom',stLearned:'Öğrenildi',stReview:'Tekrar edilecek',stNew:'Henüz çalışılmadı',learned:'Öğrenilen',toReview:'Tekrar',bestStreak:'En iyi seri',
 start:'Başla',quiz:'Test',cards:'Kartlar',review:n=>`Tekrar ${n}`,allUnits:'Tüm bölümler',unitN:k=>{const m=k.match(/^(.+) · (\d+)$/);return m?`${m[1]} · Bölüm ${m[2]}`:/^\d+$/.test(k)?`Bölüm ${k}`:k},
 level:'Seviye',unit:'Bölüm',timerOn:'12 saniye',timerOff:'Süre yok',timeLimit:'Süre sınırı (test)',
 hint:'Doğru anlama dokun · klavye 1–4',qWord:'Bu kelimenin anlamı nedir?',qPair:'Bu eş kelimenin anlamı nedir?',qHanja:'Bu Çince karakterin anlamı nedir?',
 kNew:'✦ Yeni kelime',kBase:'Kelime',kRev:'↺ Tekrar',kBonus:'✦ Eş kelime bonusu',kPairRev:'↺ Eş kelime tekrarı',
 modeTimed:'Zamanlı',modeFree:'Süre yok',sec:s=>`${s} sn`,
 ok:'Tamam',right:'Doğru!',streakT:n=>`${n} doğru üst üste!`,wrong:'Olsun, tekrar öğrenelim',timeup:'Süre doldu',
 plus:(x,s)=>`+${x} besin`+(s?` (seri bonusu +${s})`:''),bonusFree:'Bonus yanlış olsa da sorun yok',willRepeat:'Tekrar listesine eklendi',
 mine:'Senin seçimin: ',
 askBonus:'Bu kelimeyle birlikte kullanılan ifadeyi de öğrenelim mi?',sayIt:'Dinle ve yüksek sesle tekrar et.',
 bonusBtn:'Eş kelime bonusu · +3 besin',skip:'Geç →',next:'Sonraki kelime →',seeRes:'Sonuçları gör',
 resTitle:'Tur bitti!',resSub:(a,b)=>`${b} sorudan ${a} doğru`,correct:'Doğru',nutrient:'Besin',streak:'En uzun seri',
 cardRes:'Kartlar bitti!',cardSub:(a,b)=>`${b} karttan ${a} tanesini biliyorsun`,known:'Biliyorum',unknown:'Bilmiyorum',
 mistakes:'Tekrar edilecekler',noMistake:'Hepsi doğru! Harika iş çıkardın.',home:'Ana sayfa',retryWrong:'Yanlışları çalış',
 tapFlip:'Çevirmek için dokun',tapBack:'Ön yüze dönmek için dokun',cardHint:'Kartı basılı tutup kaydır',
 kNoBtn:'↺ Bilmiyorum',kYesBtn:'✓ Biliyorum',knownN:n=>`✓ ${n}`,
 welTitle:'Deongi\'nin dünyasına hoş geldin!',storyBtn:'Deongi\'nin hikâyesini izle',
 letter:'Sevgili Türk arkadaşlarım, Koreceyi çok çalışıp TOPIK\'i mutlaka geçmenizi ve istediğiniz her şeyi başarmanızı dilerim!',
 sig:'— Koreli arkadaşınız Wonju (원주)',
 thanksPre:'Hazırlayanlar',roleMake:'Oyun yapımı ve tasarımı',roleCheck:'Kelime listeleri, kontrol ve düzeltme',thanksPost:'Aslı\'ya emeği için çok teşekkürler! 💚',
 how1:'Korece kelimeyi gör, dört seçenekten Türkçe anlamını seç.',how2:'Doğru cevaptan sonra eş kelime bonusuna katıl. Çevirmeli kartlarla da çalışabilirsin.',how3:'Her doğru cevap besin verir; bitki arkadaşın büyür.',
 namePh:'Bitki arkadaşının adı (isteğe bağlı)',nmTitle:'Bitki arkadaşına isim ver',nmSub:'İstediğin zaman değiştirebilirsin. Boş bırakırsan adı 덩이 olur.',nmSave:'Kaydet',nmCancel:'Vazgeç',nmHint:'Dokun, isim ver!',nmEdit:'İsmi değiştir',chromeTxt:'Bir uygulamanın içindeki tarayıcıdasın. Sesli okuma için Chrome\'da açman daha iyi olur.',openChrome:'Chrome\'da aç',copy:'Kopyala',copied:'Kopyalandı ✓',
 rights:'Tüm hakları saklıdır.',biz:'İş birliği',
 credit:'Oyun yapımı ve tasarımı: JINDAM LANGUAGE LAB (WONJU)\nKontrol ve düzeltme: Aslıhan Erdoğan',
 settings:'Ayarlar',lang:'Dil',roundSize:'Bir turdaki kelime',sizeAll:'Tümü',sound:'Ses',sfxOn:'Efekt sesleri: Açık',sfxOff:'Efekt sesleri: Kapalı',autoOn:'Kelimeyi otomatik oku: Açık',autoOff:'Kelimeyi otomatik oku: Kapalı',test:'Sesi dene',voiceH:'Ses seçimi',vAuto:'Otomatik (kadın sesi)',vGT:'Google Çeviri sesi (kadın · internet)',vMale:'Erkek sesi',vLow1:'Biraz kalın ses',vLow2:'Kalın ses',vHQ:'gelişmiş',vHQ2:'premium',vOnline:'çevrimiçi',noVoice:'Bu tarayıcıda Korece ses bulunamadı. Chrome\'da Google 한국의 sesini kullanabilirsin.',speedH:'Okuma hızı',rSlow2:'Çok yavaş',rSlow:'Yavaş',rNorm:'Normal',name:'Bitki arkadaşının adı',
 look:'Görünüm',guideH:'Tanıtım',guideBtn:'Tanıtımı tekrar izle',onbHBtn:'Deongi ile 3 dakikada Hangıl okuma',onbPBtn:'Seviyeyi ve hedefi değiştir',stGen:'Genel',stStudy:'Çalışma',stSound:'Ses',stAcc:'Hesap',replayH:'Tekrar izle',stacheOn:'Bıyık: Var',stacheOff:'Bıyık: Yok',
 reset:'İlerlemeyi sıfırla',resetSure:'Emin misin? Tekrar dokun',msg:'Mesaj',settingsA:'Ayarlar',quit:'Çık',listen:'Dinle',
 lvUp:'Seviye atladın!',lvSub:n=>`Artık Level ${n}`,great:'Harika!',
 pickFam:'Level 3 · Hangi bitki olsun?',pickFamSub:'Bitki arkadaşının ailesini seç. Sonra değiştirilemez.',
 pickRoute:'Level 10 · Evrim zamanı!',pickRouteSub:'Hangi yolda büyüsün?',pickBranch:'Level 15 · Gizemli bir dönüşüm!',pickBranchSub:'İki yoldan birini seç.',
 xpLeft:(a,b)=>`${a} / ${b} besin`,
 seed:'Gönül Tohumu',sprout:'Gönül Filizi',growing:x=>'Büyüyen '+x,magic:x=>'Gizemli '+x,legend:x=>'Efsanevi '+x,
 nextGoal:L=>L<3?'Level 3\'te bitki aileni seçeceksin':L<10?'Level 10\'da evrim geçirecek':L<15?'Level 15\'te gizemli dönüşüm':L<20?'Level 20\'de efsanevi form':'En yüksek forma ulaştın!',
 fam:{petal:'Gönül Çiçeği',mushroom:'Gönül Mantarı',succulent:'Gönül Sukulenti',clover:'Gönül Yaprağı',berry:'Gönül Meyvesi',tree:'Gönül Ağacı'},
 route:{sunflower:'Altın Ayçiçeği',rose:'Kraliçe Gül',hibiscus:'Cesur Hibiskus',matsutake:'Kral Matsutake',horn:'Şık Boynuzlu Mantar',reishi:'Parlak Reishi',undulata:'Dev Undulata',euphorbia:'Nazlı Sütleğen',cactus:'Azimli Kaktüs',lucky:'Şanslı Dört Yapraklı Yonca',silver:'Ay Işığı Yoncası',crimson:'Sevecen Kırmızı Yonca',strawberry:'Tatlı Dev Çilek',blueberry:'Yıldızlı Yaban Mersini',raspberry:'Canlı Ahududu',oak:'Sağlam Meşe',willow:'Rüzgârlı Söğüt',ginkgo:'Altın Ginkgo'},
 way:'Yol'},
ko:{sub:'HSK 3.0 반영',a2hsT:'📲 홈 화면에 추가하기 (앱처럼 쓰기)',igSub:'문의 및 협업',installBtn:'홈 화면에 추가',
 and1:'이 페이지를 Chrome에서 열어요.',and2:'오른쪽 위 ⋮ 메뉴를 눌러요.',and3:'“홈 화면에 추가” 또는 “앱 설치”를 골라요.',
 ios1:'이 페이지를 Safari에서 열어요.',ios2:'아래쪽 공유 버튼(□↑)을 눌러요.',ios3:'“홈 화면에 추가”를 고르고 “추가”를 눌러요.',feedback:'💬 덩이는 앞으로도 꾸준히 업데이트돼요. 공부하면서 어려운 점이나 필요한 게 있으면 언제든 건의해 주세요!',rvH:'단어 검수 (편집자)',rvOpen:'검수 모드 열기',rvTitle:'단어 검수',rvSend:'보내기',rvMean:'한국어 뜻',rvPairs:'짝꿍어휘 (중국어 = 한국어)',rvAdd:'+ 짝꿍어휘 추가',rvNote:'메모 (선택)',rvNotePh:'예: 이 단어는 오래된 말, … 가 더 자연스러움',rvEmpty:'이 필터에 해당하는 단어가 없어요.',
 rvAll:'전체',rvTodo:'안 본 것',rvOkF:'맞음',rvEditF:'고침',rvDelF:'뺄 것',rvNewF:'검토할 단어',rvOkBtn:'✓ 맞아요',rvSaveBtn:'✓ 저장',rvDelBtn:'🗑 빼기',rvUndel:'↺ 되돌리기',
 rvStOk:'맞음',rvDraft:'✎ 아직 저장 안 됨 (임시)',rvStEdit:'고침',rvStDel:'뺄 것',rvStat:(d,n,e,x)=>`검수 ${d} / ${n} · 고침 ${e} · 뺄 것 ${x}`,
 rvxTitle:'검수 결과 보내기',rvxStat:(d,e,x)=>`모두 ${d}개 확인 · 고침 ${e} · 뺄 것 ${x}`,rvxHow:'파일을 원주에게 카카오톡이나 이메일로 보내 주세요. 작업 내용은 휴대폰에 저장돼서 언제든 이어서 할 수 있어요.',rvxShare:'공유하기 (카카오톡, 이메일…)',rvxDown:'파일 내려받기 (.json)',rvxCsv:'엑셀용 내려받기 (.csv)',rvxNoShare:'이 브라우저는 공유를 지원하지 않아요. 파일을 내려받아 보내 주세요.',codex:'식물 도감',storyTitle:'덩이의 이야기',
 story1:'덩이는 한국에서 온 착한 씨앗이에요. 어느 날 아주 강한 바람이 불어 중국 북경에 불시착했어요. 목이 말라 “물 주세요!” 하고 외쳤지만 아무도 알아듣지 못했어요. 그때 덩이는 깨달았어요. 중국어를 배워야겠다고요!',
 story2:'덩이에게는 특별한 힘이 있어요. 여러분이 중국어 단어를 하나 익힐 때마다 덩이도 함께 자라요. 정답 하나가 물 한 방울! 함께 배우다 보면 덩이는 바라던 모습으로 자라 마침내 전설의 식물이 돼요. 빨간 리본은 전문대가에서 만난 왕 할머니의 선물이에요!',
 pathH:'성장 단계',famH:'식물 계열',
 path:[['레벨 1','마음씨','여행이 시작돼요. 덩이가 땅에 떨어졌어요.'],['레벨 2','마음싹','첫 떡잎 두 장이 나왔어요!'],['레벨 3','계열 선택','6가지 식물 계열 중 하나를 골라요.'],['레벨 4–9','쑥쑥 성장','레벨마다 조금씩 커져요.'],['레벨 10','진화','계열마다 3가지 길 중 하나를 골라요.'],['레벨 15','신기한 변신','두 갈래 중 하나를 골라요.'],['레벨 20','전설의 모습','고대·전설의 식물로 변신해요.']],
 privacyBtn:'개인정보처리방침', kakaoOpen:'오픈채팅 · 덩이',famTxt:(f,mine)=>mine?`나의 계열: ${f}`:'다른 계열이에요 — 그림자로 보여요.',locked:'잠김',lvReq:n=>`레벨 ${n}`,cur:'지금',music:'음악',musicOn:'배경 음악: 켜짐',musicOff:'배경 음악: 꺼짐',notesH:'업데이트 노트',notesBtn:'새로운 내용 보기',kakaoCopied:'복사됨 ✓',bizTitle:'비즈니스 협업 · 문의',bizText:'기관·기업 협업, 교육·콘텐츠 제휴는 아래로 연락 주세요.',myProg:'나의 진도표',stLearned:'익힘',stReview:'다시 볼 단어',stNew:'아직 안 함',learned:'익힌 단어',toReview:'복습',bestStreak:'최고 연속',
 start:'시작하기',quiz:'퀴즈',cards:'카드',review:n=>`복습 ${n}`,allUnits:'전체 단원',unitN:k=>{const m=k.match(/^(.+) · (\d+)$/);return m?`${m[1]} · ${m[2]}단원`:/^\d+$/.test(k)?`${k}단원`:k},
 level:'단계',unit:'단원',timerOn:'12초',timerOff:'시간제한 없음',timeLimit:'제한 시간 (퀴즈)',
 hint:'알맞은 뜻을 누르세요 · 키보드 1–4',qWord:'이 단어의 뜻은 무엇일까요?',qPair:'이 짝꿍어휘의 뜻은 무엇일까요?',qHanja:'이 한자의 뜻은 무엇일까요?',
 kNew:'✦ 새 단어',kBase:'기본 단어',kRev:'↺ 복습 단어',kBonus:'✦ 짝꿍어휘',kPairRev:'↺ 짝꿍어휘 복습',
 modeTimed:'시간제한',modeFree:'시간제한 없음',sec:s=>`${s}초`,
 ok:'확인',right:'정답이에요!',streakT:n=>`${n}개 연속 정답!`,wrong:'다시 익히면 괜찮아요',timeup:'시간이 다 됐어요',
 plus:(x,s)=>`+${x} 양분`+(s?` (연속 보너스 +${s})`:''),bonusFree:'틀려도 괜찮아요. 복습에서 다시 만나요',willRepeat:'복습 목록에 넣었어요',
 mine:'내가 고른 답: ',
 askBonus:'함께 쓰는 표현까지 이어서 익혀요.',sayIt:'발음을 듣고 한 번 따라 말해 보세요.',
 bonusBtn:'짝꿍어휘 풀기 · +3 양분',skip:'건너뛰기 →',next:'다음 단어 →',seeRes:'학습 결과 보기',
 resTitle:'한 판 끝!',resSub:(a,b)=>`${b}문제 중 ${a}개 정답`,correct:'정답',nutrient:'양분',streak:'최고 연속',
 cardRes:'카드 끝!',cardSub:(a,b)=>`${b}장 중 ${a}장 알아요`,known:'알아요',unknown:'몰라요',
 mistakes:'다시 익힐 단어',noMistake:'모두 맞혔어요! 정말 잘했어요.',home:'처음으로',retryWrong:'틀린 것 다시',
 tapFlip:'눌러서 뒤집기',tapBack:'다시 누르면 앞면',cardHint:'카드를 누른 채로 밀어요',
 kNoBtn:'↺ 몰라요',kYesBtn:'✓ 알아요',knownN:n=>`✓ ${n}`,
 welTitle:'덩이의 세계에 어서 오세요!',storyBtn:'덩이 이야기 다시 보기',
 letter:'틀려도 괜찮아요. 익숙해질 때까지 다시 만나면 돼요. 덩이와 함께 중국어를 하나씩 입에 붙여 봐요. 加油!',
 sig:'— 덩이와 JINDAM LANGUAGE LAB',
 thanksPre:'만든 사람들',roleMake:'게임 제작 및 기획',roleCheck:'단어 · 짝꿍어휘 자료',thanksPost:'',
 how1:'중국어 단어를 보고 네 개의 보기에서 뜻을 골라요.',how2:'맞히면 짝꿍어휘까지 이어서 풀어요. 카드 뒤집기로도 공부할 수 있어요.',how3:'맞힐 때마다 양분이 쌓여 식물 친구가 자라요.',
 namePh:'식물 친구 이름 (선택)',nmTitle:'식물 친구 이름 짓기',nmSub:'언제든지 다시 바꿀 수 있어요. 비워 두면 「덩이」가 돼요.',nmSave:'저장',nmCancel:'취소',nmHint:'눌러서 이름 짓기!',nmEdit:'이름 바꾸기',chromeTxt:'앱 안의 브라우저에서는 음성이 안 나올 수 있어요. Chrome에서 여는 게 좋아요.',openChrome:'Chrome에서 열기',copy:'복사',copied:'복사됨 ✓',
 rights:'All rights reserved.',biz:'비즈니스 협업',
 credit:'게임 제작 및 기획: JINDAM LANGUAGE LAB (WONJU)',
 settings:'설정',lang:'언어',roundSize:'한 판 단어 수',sizeAll:'전체',sound:'소리',sfxOn:'효과음: 켜짐',sfxOff:'효과음: 꺼짐',autoOn:'단어 자동 읽기: 켜짐',autoOff:'단어 자동 읽기: 꺼짐',test:'소리 들어 보기',voiceH:'목소리 선택',vAuto:'자동 (여성 목소리)',vGT:'구글 번역 목소리 (여성 · 인터넷)',vMale:'남자 목소리',vLow1:'조금 낮은 목소리',vLow2:'낮은 목소리',vHQ:'고음질',vHQ2:'프리미엄',vOnline:'온라인',noVoice:'이 브라우저에는 중국어 음성이 없어요. Chrome에서 열면 Google 普通话 음성을 쓸 수 있어요.',speedH:'읽기 속도',rSlow2:'아주 느리게',rSlow:'느리게',rNorm:'보통',name:'식물 친구 이름',
 look:'꾸미기',guideH:'소개',guideBtn:'소개 다시 보기',onbHBtn:'병음과 성조',onbPBtn:'공부할 급수 고르기',stGen:'일반',stStudy:'공부',stSound:'소리',stAcc:'계정',replayH:'다시 보기',stacheOn:'빨간 리본: 달았음',stacheOff:'빨간 리본: 풀었음',
 reset:'기록 초기화',resetSure:'정말요? 한 번 더 누르세요',msg:'메시지',quit:'그만하기',listen:'듣기',
 lvUp:'레벨 업!',lvSub:n=>`이제 레벨 ${n}`,great:'좋아요!',
 pickFam:'레벨 3 · 어떤 식물로 자랄까요?',pickFamSub:'식물 친구의 계열을 골라요. 나중에 바꿀 수 없어요.',
 pickRoute:'레벨 10 · 진화할 시간!',pickRouteSub:'어떤 길로 자랄까요?',pickBranch:'레벨 15 · 신기한 변신!',pickBranchSub:'두 갈래 중 하나를 골라요.',
 xpLeft:(a,b)=>`${a} / ${b} 양분`,
 seed:'마음씨',sprout:'마음싹',growing:x=>'쑥쑥 자라는 '+x,magic:x=>'신비한 '+x,legend:x=>'전설의 '+x,
 nextGoal:L=>L<3?'레벨 3에 식물 계열을 골라요':L<10?'레벨 10에 진화해요':L<15?'레벨 15에 신기한 변신':L<20?'레벨 20에 전설의 모습':'가장 높은 모습이에요!',
 fam:{petal:'마음꽃',mushroom:'마음송이',succulent:'마음담이',clover:'마음잎',berry:'마음열매',tree:'마음나무'},
 route:{},
 way:'갈래'}
};
TX.ko.route=Object.fromEntries(Object.values(CH.GROWTH).flatMap(g=>g.routes.map(r=>[r.id,r.final])));
let S={music:true,vol:45,lang:'ko',py:true,xp:0,level:1,name:'',pet:'',route:'',branch:'',mem:{},retry:[],lv:LEVELS[0].id,unit:'all',timer:true,size:10,auto:true,best:0,stache:true,voice:'',rate:1};
const S_DEF=JSON.stringify(S),SK='deongiCN1',SK2=SK+'_yedek',SKR=SK+'_rev';
// 기록 보호: 저장할 때마다 번호(rev)를 올린다. 오래된 탭은 새 기록을 덮어쓰지 못하고 새 기록을 받아 온다.
// SK2 = 마지막 저장의 사본. 본 기록이 깨졌거나 옛 버전 탭이 덮어썼으면(번호가 더 낮으면) 사본을 쓴다.
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
function readRec(){const p=k=>{try{const o=JSON.parse(lsGet(k)||'null');return o&&typeof o==='object'&&!Array.isArray(o)?o:null}catch(e){return null}};
 const a=p(SK),b=p(SK2);return b&&(!a||(+b.rev||0)>(+a.rev||0))?b:a}
{const r0=readRec();Object.assign(S,r0||{});if(!r0)S.autoMig=1}S.rev=+S.rev||0;// yeni kullanıcı: kelimeyi otomatik oku varsayılan olarak AÇIK (2026-12-12)
if(![10,20,50].includes(S.size))S.size=S.size===0?50:10; // 한 판 단어 수는 10·20·50만 (예전 '전체'는 50으로)
if(!S.autoMig){S.auto=false;S.autoMig=1} // 2026-12-10: oyunda ses yalnızca 🔊 düğmesiyle (Ayarlar'dan yeniden açılabilir)
if(/^B[12]\.[12]$/.test(S.lv)){S.lv='B1-B2';S.unit='all'}
S.retry=S.retry.filter(id=>BYID.has(id));if(!LEVELS.some(L=>L.id===S.lv))S.lv=LEVELS[0].id;
function writeRec(o){const js=JSON.stringify(o);localStorage.setItem(SK,js);try{localStorage.setItem(SKR,String(o.rev))}catch(e){}try{localStorage.setItem(SK2,js)}catch(e){try{localStorage.removeItem(SK2)}catch(_){}}}
// 다른 탭/앱에서 더 새로운 기록이 저장됐으면 가져온다
function syncRec(){if((+lsGet(SKR)||0)<=S.rev)return false;const o=readRec();if(!o||(+o.rev||0)<=S.rev)return false;
 for(const k of Object.keys(S))delete S[k];Object.assign(S,JSON.parse(S_DEF),o);xpGoc(S);if(!S.autoMig){S.auto=false;S.autoMig=1}S.retry=(S.retry||[]).filter(id=>BYID.has(id));
 for(const k of ['days','act'])if(!Array.isArray(S[k]))S[k]=[];S.rq=S.rq||{};S.tsec=+S.tsec||0;if(!S.since)S.since=dayNo();
 setTimeout(()=>{try{pickVoice();if(!$('home').hidden)renderHome()}catch(e){}},0);return true}
const save=()=>{try{if(syncRec())return;S.rev++;writeRec(S);CL_soon()}catch(e){}};
let CL_soon=()=>{};// Google 계정 저장 예약 (아래 CL에서 연결)
addEventListener('storage',e=>{if(e.key===SKR)syncRec()});addEventListener('pageshow',()=>syncRec());addEventListener('focus',()=>syncRec());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncRec()});
document.addEventListener('pointerdown',()=>syncRec(),{capture:true});
// karakterin adı: kullanıcı verdiyse o, yoksa 덩이
const PN=()=>S.name||'덩이';
function josa(n,a,b){const c=n.charCodeAt(n.length-1);if(c>=0xAC00&&c<=0xD7A3)return (c-0xAC00)%28?a:b;return /[aeıioöuüAEIİOÖUÜ]$/.test(n)?b:a}
// Türkçe/Azərbaycanca ilgi eki (ses uyumu): Fıstık'ın, Ayşe'nin, Nar-ın
function gen(n,sep){const hc=n.charCodeAt(n.length-1);if(hc>=0xAC00&&hc<=0xD7A3)return sep+((hc-0xAC00)%28?'in':'nin');const l=n.toLocaleLowerCase('tr'),vs=l.match(/[aeıioöuüə]/g),v=vs?vs[vs.length-1]:'e',x={a:'ı',ı:'ı',e:'i',i:'i',ə:'i',o:'u',u:'u',ö:'ü',ü:'ü'}[v]||'i';return sep+(/[aeıioöuüə]$/.test(l)?'n':'')+x+'n'}
function pn(v){if(!S.name)return v;if(Array.isArray(v))return v.map(pn);if(typeof v!=='string')return v;const N=S.name;
 return v.replace(/Deongi(['-])nin/g,(m,sep)=>N+gen(N,sep)).replace(/Deongi \(덩이\)/g,N).replace(/Deongi/g,N).replace(/덩이는/g,N+josa(N,'은','는')).replace(/덩이가/g,N+josa(N,'이','가')).replace(/덩이를/g,N+josa(N,'을','를')).replace(/덩이(?!어)/g,N)}
// oyun adı her yerde '덩이' kalır; özel ad yalnızca lobideki isim etiketi ve konuşma balonlarında ({N}) görünür
const t=(k,...a)=>{const v=TX[S.lang][k];return typeof v==='function'?v(...a):v};
// ---------- 오늘의 목표 · 연속 학습일 (günlük hedef + seri) ----------
// Bir gün: cihazın yerel tarihi. Test sorusu, kart, yazma ve Hangıl alıştırmalarının her biri 1 sayılır.
function L2(tr,ko){return S.lang==='ko'?ko:tr}
function dayNo(t){const d=t?new Date(t):new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)}
const GOALS=[20];S.goal=20;// günlük hedef herkes için 20 soru
S.days=Array.isArray(S.days)?S.days.filter(Number.isFinite):[];
S.act=Array.isArray(S.act)?S.act.filter(Number.isFinite):[];S.tsec=+S.tsec||0;if(!S.since)S.since=dayNo();
function todayN(){const d=dayNo();if(!S.dd||S.dd.d!==d)S.dd={d,n:0};return S.dd.n}
function streakDays(){const set=new Set(S.days),d=dayNo();let k=set.has(d)?d:d-1,n=0;while(set.has(k)){n++;k--}return n}
function catBonus(){const s=streakDays();return (s>=3?1:0)+(s>=7?1:0)}
let goalJust=false,praiseCur=null,shareData=null;
function goalCheck(){const n=todayN(),d=S.dd.d;if(n>=S.goal&&!S.days.includes(d)){S.days=[...S.days,d].slice(-400);goalJust=true;return true}return false}
function attend(){todayN();if(!S.act.includes(S.dd.d)){S.act=[...S.act,S.dd.d].slice(-2000);save()}}// yoklama: hedefe sayılmaz
function studied(n){todayN();S.dd.n+=n||1;if(!S.act.includes(S.dd.d))S.act=[...S.act,S.dd.d].slice(-2000);goalCheck();save();renderDayPill()}
function FLAME(on,cls){return `<svg class="${cls==null?'dfl':cls}" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1.5c1 4.2 6.8 6.6 6.8 13.1A6.8 6.8 0 0 1 3.2 14.6c0-3 1.6-5 3.1-6.3.3 2 1.1 3.3 2.4 3.9C8.4 8.3 8.6 4.6 10 1.5z" fill="${on?'#f0a030':'#d5dde8'}" stroke="${on?'#c4561a':'#a9b6c8'}" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 12.5c2 1.6 3.2 3 3.2 5a3.2 3.2 0 0 1-6.4 0c0-1.4.8-2.6 1.6-3.3.2.9.6 1.4 1.1 1.6-.2-1.2 0-2.3.5-3.3z" fill="${on?'#ffe08a':'#eef2f7'}"/></svg>`}
function ringSVG(p,done,big,n,g){const r=big?40:9,c=big?48:12,w=big?9:3.2,C=2*Math.PI*r,vb=big?96:24,col=done?'#3f8a5a':'#f0a030';
 return `<svg${big?'':' class="dring"'} viewBox="0 0 ${vb} ${vb}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="#e1e9f3" stroke-width="${w}"/>`+
  (p>0?`<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C*Math.min(1,p)).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 ${c} ${c})"/>`:'')+
  (big?`<text x="48" y="50" text-anchor="middle" font-family="Nunito,sans-serif" font-size="27" font-weight="900" fill="${done?'#3f8a5a':'#0b3b80'}">${n}</text><text x="48" y="68" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#8a97ab">/ ${g}</text>`
   :done?'<path d="M8 12.4l2.7 2.7L16 9.6" fill="none" stroke="#3f8a5a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>'}
function renderDayPill(){const b=$('dPill');if(!b)return;const n=todayN(),g=S.goal,done=n>=g;
 b.innerHTML=ringSVG(n/g,done)+`<span>${done?L2('Tamam','완료'):n+'/'+g}</span>`;
 b.classList.toggle('done',done);
 b.setAttribute('aria-label',L2(`Bugünkü hedef ${n}/${g}`,`오늘의 목표 ${n}/${g}`))}
const WD={tr:['Pz','Pt','Sa','Ça','Pe','Cu','Ct'],ko:['일','월','화','수','목','금','토']};
function renderDay(){const n=todayN(),g=S.goal,s=streakDays(),done=n>=g,d=dayNo(),set=new Set(S.days),wd=WD[S.lang==='ko'?'ko':'tr'];
 $('dyRing').innerHTML=ringSVG(n/g,done,true,n,g);
 $('dyT').textContent=L2('Bugünkü hedef','오늘의 목표');
 $('dySub').textContent=done?L2('Bugünkü hedef tamam! Harika! 🎉','오늘 목표 달성! 정말 잘했어요! 🎉'):L2(`Bugünkü hedefe ${g-n} kaldı`,`오늘 목표까지 ${g-n}개 남았어요`);
 $('dyWeek').innerHTML='';
 $('dyGH').textContent=L2('Hedefi değiştir','목표 바꾸기');
 $('dyGoal').innerHTML=GOALS.map(x=>`<button class="chip" data-g="${x}" aria-pressed="${x===g}">${x}</button>`).join('');
 $('dyNote').innerHTML=L2('Günlük hedef herkes için <b>20 soru</b>. Yalnızca <b>kelime testinde</b> cevapladığın sorular sayılır. Her gün sıfırdan başlar.','오늘의 목표는 모두 <b>20문제</b>예요. <b>단어 퀴즈</b>에서 푼 문제만 세어져요. 매일 0부터 다시 시작해요.');
 $('dyOk').textContent=t('ok');$('dyMe').textContent=meLabel()}
function openDay(){renderDay();$('cheer').classList.remove('show');$('mDay').hidden=false}
function renderGoalChips(){$('goalH').textContent=L2('Günlük hedef','오늘의 목표');$('goalChips').innerHTML=GOALS.map(x=>`<button class="chip" data-g="${x}" aria-pressed="${x===S.goal}">${x}</button>`).join('')}
function setGoal(g){S.goal=g;const won=goalCheck();save();renderDayPill();if(!$('mDay').hidden)renderDay();if(!$('mSet').hidden)renderGoalChips();
 if(won){goalJust=false;const p=$('dPill');p.classList.remove('pulse');void p.offsetWidth;p.classList.add('pulse');try{BGM.sfx('ok')}catch(e){}}}
$('dyGoal').onclick=e=>{const b=e.target.closest('[data-g]');if(b)setGoal(+b.dataset.g)};
$('goalChips').onclick=e=>{const b=e.target.closest('[data-g]');if(b)setGoal(+b.dataset.g)};
$('dPill').addEventListener('click',e=>{e.stopPropagation();openDay()});
$('dPill').addEventListener('pointerdown',e=>e.stopPropagation());
$('dyOk').onclick=()=>{$('mDay').hidden=true};
$('mDay').addEventListener('click',e=>{if(e.target.id==='mDay')$('mDay').hidden=true});
// lobiye dönüşte (sonuç ekranı olmayan alıştırmalar için) kutlama
function goalHomeCheer(){if(!goalJust)return;goalJust=false;
 setTimeout(()=>{const p=$('dPill');p.classList.remove('pulse');void p.offsetWidth;p.classList.add('pulse');
  cheer(false,['오늘 목표 달성! 정말 잘했어요!','Bugünkü hedef tamam! Harikasın!','jump'])},600)}
function renderRGoal(){const b=$('rGoal'),n=todayN(),g=S.goal;
 if(goalJust){goalJust=false;b.className='rgoal win';b.innerHTML=`<span>${L2('🎉 Bugünkü hedef tamam!','🎉 오늘 목표 달성!')}</span>`}
 else if(n>=g){b.className='rgoal';b.innerHTML=`<span>${L2(`Bugün ${n} · hedef tamam ✓`,`오늘 ${n}개 · 목표 달성 ✓`)}</span>`}
 else{b.className='rgoal';b.innerHTML=`<span>${L2('Bugün','오늘')} ${n} / ${g}</span><span class="rgb"><i style="width:${(n/g*100).toFixed(0)}%"></i></span>`}}
$('rGoal').onclick=openDay;
setInterval(()=>{if(!document.hidden&&!$('home').hidden)renderDayPill()},60000);

// ---------- 틀린 단어 다시 만나기 (aralıklı tekrar) ----------
// Yanlış → bugün tekrar. Doğru → yarın, sonra 3 gün sonra; üçüncü doğruda listeden çıkar. Arada yanlış → baştan.
const RQ_GAP=[0,1,3];
S.rq=S.rq&&typeof S.rq==='object'?S.rq:{};for(const id of Object.keys(S.rq))if(!S.retry.includes(id))delete S.rq[id];
function rqDue(id){const r=S.rq[id];return !r||r.d<=dayNo()}
function dueIds(){return S.retry.filter(rqDue)}
function rqRight(id){if(!S.retry.includes(id)||!rqDue(id))return;const s=((S.rq[id]||{}).s||0)+1;
 if(s>=RQ_GAP.length){S.retry=S.retry.filter(x=>x!==id);delete S.rq[id]}else S.rq[id]={s,d:dayNo()+RQ_GAP[s]}}
let mixNext=new Set();

// ---------- 의견 보내기 (görüş bildir) ----------
const FBK=[['bug','🐞','Hata','오류'],['idea','💡','Öneri','제안'],['word','✏️','Kelime düzeltme','단어 수정'],['love','💚','Teşekkür','응원']];
let fbKind='bug';
function appBuild(){const s=document.querySelector('script[src*="app.js"]');const m=s&&s.src.match(/v=(\d+)/);return m?m[1]:'?'}
function devInfo(){const st=matchMedia('(display-mode: standalone)').matches?'app':'web';return `v${appBuild()} · ${st} · ${S.lv} · Lv.${S.level} · ${innerWidth}×${innerHeight} · ${navigator.userAgent}`}
function fbLabels(){const l=L2('💬 Görüş bildir','💬 의견 보내기');['bFb'].forEach(id=>{const b=$(id);if(b){b.textContent=l;b.hidden=!CONTACT&&!INSTA}});
 const f=$('fFlag');if(f){f.textContent=L2('⚑ Hata bildir','⚑ 오류 신고');f.hidden=!CONTACT}}
function renderFbKinds(){$('fbKind').innerHTML=FBK.map(k=>`<button class="chip" data-k="${k[0]}" aria-pressed="${k[0]===fbKind}">${k[1]} ${L2(k[2],k[3])}</button>`).join('')}
function openFb(kind,pre){fbKind=kind||'bug';
 $('fbT').textContent=L2('Görüş bildir','의견 보내기');
 $('fbSub').textContent=L2('Hata mı buldun, bir fikrin mi var? Instagram\'dan mesaj at ya da aşağıya yazıp e-postayla gönder. Her mesajı okuyoruz 💚','오류를 찾았거나 아이디어가 있나요? 아래에 적어 이메일로 보내 주세요. 모든 메시지를 읽어요 💚');
 const ig=$('fbIg');ig.hidden=!INSTA;if(INSTA){ig.href=chromeURL('https://ig.me/m/'+encodeURIComponent(INSTA));ig.innerHTML=`<span class="ic"><svg><use href="#i-ig"/></svg></span><span class="tx"><b>${L2('Instagram\'dan mesaj at','인스타 DM 보내기')}</b><small>@${esc(INSTA)}</small></span>`}
 $('fbOr').textContent=L2('ya da e-postayla','또는 이메일로');$('fbOr').hidden=!INSTA;$('fbMail').hidden=!CONTACT;
 renderFbKinds();$('fbTx').value=pre||'';$('fbTx').placeholder=L2('Ne oldu? Hangi ekranda? (Türkçe yazabilirsin)','무슨 일이 있었나요? 어느 화면인가요?');
 $('fbInfoL').textContent=L2('Cihaz bilgisini ekle (hatayı bulmamıza yardım eder)','기기 정보 함께 보내기 (오류 찾기에 도움돼요)');
 $('fbDev').textContent=devInfo();$('fbSend').textContent=L2('E-postayla gönder','메일로 보내기');$('fbClose').textContent=L2('Kapat','닫기');$('fbMsg').textContent='';$('fbMsg').className='hfb';
 ['mSet','mWel','mNotes'].forEach(id=>{const m=$(id);if(m)m.hidden=true});$('cheer').classList.remove('show');$('mFb').hidden=false;
 if(pre)setTimeout(()=>{const x=$('fbTx');try{x.focus({preventScroll:true});x.setSelectionRange(x.value.length,x.value.length)}catch(e){}},80)}
$('fbKind').onclick=e=>{const b=e.target.closest('[data-k]');if(b){fbKind=b.dataset.k;renderFbKinds()}};
$('fbInfo').onchange=()=>{$('fbDev').style.opacity=$('fbInfo').checked?1:.35};
$('fbSend').onclick=()=>{const tx=$('fbTx').value.trim(),m=$('fbMsg');
 if(!tx){m.textContent=L2('Önce birkaç kelime yaz 🙂','먼저 내용을 적어 주세요 🙂');m.className='hfb no';$('fbTx').focus();return}
 const k=FBK.find(x=>x[0]===fbKind)||FBK[0],body=tx+($('fbInfo').checked?`\n\n---\n${devInfo()}`:'');
 try{navigator.clipboard&&navigator.clipboard.writeText(body).catch(()=>{})}catch(e){}
 location.href=`mailto:${CONTACT}?subject=${encodeURIComponent(`[덩이 중국어] ${k[2]}`)}&body=${encodeURIComponent(body)}`;
 m.innerHTML=L2(`E-posta uygulaman açılıyor… Açılmazsa mesajın kopyalandı, şu adrese yapıştırıp gönderebilirsin: <b>${esc(CONTACT)}</b>`,`메일 앱이 열려요… 열리지 않으면 내용이 복사되어 있으니 이 주소로 붙여 넣어 보내 주세요: <b>${esc(CONTACT)}</b>`);m.className='hfb ok'};
$('fbClose').onclick=()=>{$('mFb').hidden=true};
$('mFb').addEventListener('click',e=>{if(e.target.id==='mFb')$('mFb').hidden=true});
$('bFb').onclick=()=>openFb('bug');
$('fFlag').onclick=()=>{if(!state||!state.entry)return;const e=state.entry,it=state.queue[state.index]||e;let lv='';try{lv=lvById(lvOf(it)).name}catch(_){}
 openFb('word',`${e.ko} — ${e.tr}${lv?` (${lv})`:''}\n\n${L2('Sorun: ','문제: ')}`)};

// ---------- 결과 공유 카드 (paylaşım kartı, 1080×1920) ----------
function svgImg(s,w,h){return new Promise((res,rej)=>{s=s.replace(/^<svg/,`<svg width="${w}" height="${h}"`);if(!/^<svg[^>]*xmlns=/.test(s))s=s.replace(/^<svg/,'<svg xmlns="http://www.w3.org/2000/svg"');
 const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)})}
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const CARD_URL='https://jindam1799.github.io/deongi_chinese_ko/';
// paylaşılan bağlantı: Play'de yayındaysa (config playLive) mağaza sayfası, değilse web
function shareLink(src){const C=window.SITE_CONFIG||{};return C.playLive&&C.storeUrl?C.storeUrl+(C.storeUrl.includes('?')?'&':'?')+'referrer=utm_source%3D'+(src||'share'):CARD_URL}
// Küçük QR kodlayıcı: bayt modu, hata düzeltme M, sürüm 1–6 (≈106 bayta kadar)
function qrMatrix(text){
 const data=[...new TextEncoder().encode(text)];
 const V=[null,[16,10,1,16,0,0],[28,16,1,28,0,0],[44,26,1,44,0,0],[64,18,2,32,0,0],[86,24,2,43,0,0],[108,16,4,27,0,0]];
 const AL=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34]];
 let v=1;while(v<=6&&V[v][0]-2<data.length)v++;if(v>6)return null;
 const [dcw,ecn,nb,bs]=V[v],n=17+4*v;
 // bit akışı
 const bits=[];const put=(x,l)=>{for(let i=l-1;i>=0;i--)bits.push((x>>i)&1)};
 put(4,4);put(data.length,8);data.forEach(b=>put(b,8));
 const cap=dcw*8;for(let i=0;i<4&&bits.length<cap;i++)bits.push(0);while(bits.length%8)bits.push(0);
 const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));
 for(let p=0;cw.length<dcw;p^=1)cw.push(p?0x11:0xEC);
 // GF(256) Reed–Solomon
 const EXP=new Array(512),LOG=new Array(256);let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
 const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
 let gen=[1];for(let i=0;i<ecn;i++){const g=new Array(gen.length+1).fill(0);gen.forEach((c,j)=>{g[j]^=c;g[j+1]^=mul(c,EXP[i])});gen=g}
 const rs=blk=>{const r=blk.concat(new Array(ecn).fill(0));for(let i=0;i<blk.length;i++){const c=r[i];if(c)for(let j=0;j<gen.length;j++)r[i+j]^=mul(gen[j],c)}return r.slice(blk.length)};
 const blocks=[],ecs=[];for(let b=0;b<nb;b++){const d=cw.slice(b*bs,b*bs+bs);blocks.push(d);ecs.push(rs(d))}
 const fin=[];for(let i=0;i<bs;i++)blocks.forEach(b=>fin.push(b[i]));for(let i=0;i<ecn;i++)ecs.forEach(e=>fin.push(e[i]));
 // matris
 const M=[...Array(n)].map(()=>new Array(n).fill(null)),F=[...Array(n)].map(()=>new Array(n).fill(false));
 const set=(r,c,val)=>{M[r][c]=val;F[r][c]=true};
 const finder=(r,c)=>{for(let i=-1;i<=7;i++)for(let j=-1;j<=7;j++){const rr=r+i,cc=c+j;if(rr<0||cc<0||rr>=n||cc>=n)continue;
  const on=i>=0&&i<=6&&j>=0&&j<=6&&(i===0||i===6||j===0||j===6||(i>=2&&i<=4&&j>=2&&j<=4));set(rr,cc,on?1:0)}};
 finder(0,0);finder(0,n-7);finder(n-7,0);
 for(let i=8;i<n-8;i++){set(6,i,i%2?0:1);set(i,6,i%2?0:1)}
 const al=AL[v];for(const r of al)for(const c of al){if(F[r][c])continue;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)set(r+i,c+j,Math.max(Math.abs(i),Math.abs(j))!==1?1:0)}
 set(4*v+9,8,1);
 for(let i=0;i<9;i++){if(!F[8][i])F[8][i]=true;if(!F[i][8])F[i][8]=true}for(let i=0;i<8;i++){F[8][n-1-i]=true;F[n-1-i][8]=true}
 // veri yerleştirme
 const db=[];fin.forEach(b=>{for(let i=7;i>=0;i--)db.push((b>>i)&1)});let k=0,up=true;
 for(let c=n-1;c>0;c-=2){if(c===6)c--;for(let t=0;t<n;t++){const r=up?n-1-t:t;for(const cc of [c,c-1]){if(F[r][cc])continue;M[r][cc]=k<db.length?db[k++]:0}}up=!up}
 const MASKS=[(r,c)=>(r+c)%2===0,(r,c)=>r%2===0,(r,c)=>c%3===0,(r,c)=>(r+c)%3===0,(r,c)=>(Math.floor(r/2)+Math.floor(c/3))%2===0,(r,c)=>r*c%2+r*c%3===0,(r,c)=>(r*c%2+r*c%3)%2===0,(r,c)=>((r+c)%2+r*c%3)%2===0];
 const fmt=mask=>{const d=(0<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);return ((d<<10)|r)^0x5412};
 const build=mask=>{const A=M.map(r=>r.slice());for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(!F[r][c]&&MASKS[mask](r,c))A[r][c]^=1;
  const f=fmt(mask),bit=i=>(f>>i)&1;
  for(let i=0;i<=5;i++)A[i][8]=bit(i);A[7][8]=bit(6);A[8][8]=bit(7);A[8][7]=bit(8);for(let i=9;i<15;i++)A[8][14-i]=bit(i);
  for(let i=0;i<8;i++)A[8][n-1-i]=bit(i);for(let i=8;i<15;i++)A[n-15+i][8]=bit(i);A[n-8][8]=1;
  return A};
 const pen=A=>{let p=0;for(let r=0;r<n;r++){let run=1;for(let c=1;c<n;c++){if(A[r][c]===A[r][c-1]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
  for(let c=0;c<n;c++){let run=1;for(let r=1;r<n;r++){if(A[r][c]===A[r-1][c]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
  for(let r=0;r<n-1;r++)for(let c=0;c<n-1;c++){const s=A[r][c]+A[r+1][c]+A[r][c+1]+A[r+1][c+1];if(s===0||s===4)p+=3}
  let dark=0;A.forEach(r=>r.forEach(x=>dark+=x));p+=Math.floor(Math.abs(dark*100/(n*n)-50)/5)*10;return p};
 let best=null,bp=1e9;for(let m=0;m<8;m++){const A=build(m),p=pen(A);if(p<bp){bp=p;best=A}}
 return best}
async function makeShareCard(kind){
 kind=kind||'res';
 const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 try{await document.fonts.ready}catch(e){}
 const F='Nunito,"Noto Sans KR","Apple SD Gothic Neo",sans-serif',ST=kind==='me'?1186:1352,SH=ST+80;// ST: alt yaprağın üst kenarı
 g.fillStyle='#bfe2f2';g.fillRect(0,0,W,H);
 try{const bg=await svgImg(sceneSVG().trim(),W,SH);g.drawImage(bg,0,0,W,SH)}catch(e){}
 // Deongi
 try{let a=art().trim().replace(/\sclass="[^"]*"/,'').replace(/^(<svg[^>]*>)/,'$1<style>.expression-happy,.expression-lift,.expression-land{display:none}</style>');
  // boş kenarları kırp (gerçek çizim kutusu), sonra büyük çiz
  let vb=(a.match(/viewBox="([^"]+)"/)||[,'0 0 200 200'])[1].split(/[ ,]+/).map(Number),bbH=0;
  try{const hold=document.createElement('div');hold.style.cssText='position:fixed;left:-9999px;top:0;width:400px;height:400px;visibility:hidden';hold.innerHTML=a;document.body.appendChild(hold);
   const sv=hold.querySelector('svg'),bb=sv.getBBox();hold.remove();if(bb.width>10){bbH=bb.height;const m=bb.width*.04;vb=[bb.x-m,bb.y-m,bb.width+2*m,bb.height+2*m];a=a.replace(/viewBox="[^"]+"/,`viewBox="${vb.join(' ')}"`)}}catch(e){}
  const room=ST-8-(kind==='me'?360:400);// sabit ölçek: Deongi büyüdükçe (bitki, aşama) kartta da büyük görünür; Lv.1 ≈ 333px
  let mh=Math.min(room,bbH?bbH*(kind==='me'?5.2:4.8):(kind==='me'?333:307)),mw=mh*vb[2]/vb[3];if(mw>W*.8){mw=W*.8;mh=mw*vb[3]/vb[2]}
  const im=await svgImg(a,mw,mh);g.drawImage(im,(W-mw)/2,ST-8-mh,mw,mh)}catch(e){}// tamamı görünsün, yaprağın üstünde dursun
 // konuşma balonu
 let p=praiseCur||['真棒！','정말 잘했어!'];
 if(kind==='me')p=[`안녕! 나는 ${PN()}!`,`Merhaba! Ben ${PN()}!`];
 g.font=`900 84px ${F}`;const kw=g.measureText(p[0]).width;g.font=`800 40px ${F}`;const tw=S.lang==='ko'?0:g.measureText(p[1]).width;
 const bw=Math.min(W-120,Math.max(kw,tw)+110),bh=S.lang==='ko'?150:206,bx=(W-bw)/2,by=kind==='me'?110:150;
 g.fillStyle='rgba(31,79,143,.18)';rrect(g,bx,by+10,bw,bh,44);g.fill();
 g.fillStyle='#fffaf0';g.strokeStyle='#0b4da2';g.lineWidth=7;rrect(g,bx,by,bw,bh,44);g.fill();g.stroke();
 g.beginPath();g.moveTo(W/2-30,by+bh-3);g.lineTo(W/2,by+bh+40);g.lineTo(W/2+30,by+bh-3);g.fill();g.beginPath();g.moveTo(W/2-30,by+bh+1);g.lineTo(W/2,by+bh+40);g.lineTo(W/2+30,by+bh+1);g.stroke();
 g.fillStyle='#fffaf0';g.fillRect(W/2-27,by+bh-8,54,9);
 g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#b33a2e';g.font=`900 84px ${F}`;g.fillText(p[0],W/2,by+112,bw-60);
 if(S.lang!=='ko'){g.fillStyle='#5b6b85';g.font=`800 40px ${F}`;g.fillText(p[1],W/2,by+170,bw-60)}
 // alt kart
 // sahnenin üstüne kayan yumuşak bir yaprak (ayrı yapıştırılmış kutu gibi durmasın)
 const px=56,py=ST-8,pw=W-112,ph=H-py-40;
 g.save();g.shadowColor='rgba(20,40,90,.3)';g.shadowBlur=36;g.shadowOffsetY=-6;g.fillStyle='#fffaf0';g.fillRect(0,ST,W,H-ST);g.restore();
 const gr=g.createLinearGradient(0,ST,0,ST+90);gr.addColorStop(0,'#fff6e2');gr.addColorStop(1,'#fffaf0');g.fillStyle=gr;g.fillRect(0,ST,W,H-ST);
 g.fillStyle='#e2b75a';g.fillRect(0,ST,W,6);// düz üst kenar, ince altın çizgi
 const tile=async(x,y,w,h,val,lab,col,fl)=>{g.fillStyle='#fff';g.strokeStyle='#d8e2ef';g.lineWidth=3;rrect(g,x,y,w,h,30);g.fill();g.stroke();
  g.font=`900 ${val.length>6?50:62}px ${F}`;const vw=g.measureText(val).width,off=fl?24:0;g.fillStyle=col;g.fillText(val,x+w/2+off,y+h*.52,w-24-off*2);
  g.fillStyle='#5b6b85';g.font=`800 29px ${F}`;g.fillText(lab,x+w/2,y+h*.8,w-20);
  if(fl){try{const im=await svgImg(FLAME(fl>1,''),44,52);g.drawImage(im,x+w/2+off-Math.min(vw,w-72)/2-56,y+h*.52-48,44,52)}catch(e){}}};
 const d=new Date(),ds=`${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`;
 const tw3=(pw-80-2*24)/3,col=i=>px+40+i*(tw3+24);
 if(kind==='me'){
  // tek satır: isim · seviye · büyüme aşaması
  {const t1=`${PN()} · ${LVN(S.level)}`,t2=` · ${growthName()}`;g.font=`900 60px ${F}`;const w1=g.measureText(t1).width;g.font=`800 36px ${F}`;const w2=g.measureText(t2).width;const sc=Math.min(1,(pw-80)/(w1+w2)),x0=W/2-(w1+w2)*sc/2;
   g.save();g.translate(x0,py+108);g.scale(sc,sc);g.textAlign='left';g.fillStyle='#0b4da2';g.font=`900 60px ${F}`;g.fillText(t1,0,0);g.fillStyle='#5b6b85';g.font=`800 36px ${F}`;g.fillText(t2,w1,0);g.restore();g.textAlign='center'}
  const T=[[String(wordsLearned()),L2('kelime öğrendim','단어 익힘'),'#0b4da2'],[String(S.act.length),L2('gün çalıştım','일 공부'),'#3f8a5a'],[fmtTime(S.tsec),L2('çalışma süresi','공부 시간'),'#6b3fa0'],
   [String(S.days.length),L2('hedef günü','목표 달성일'),'#a4460f']];
  // 4 kutu (2×2): seviye başlıkta yazıyor, günün sorusu sayılmıyor
  const tw2=(pw-80-24)/2;for(let i=0;i<4;i++){const t=T[i];await tile(px+40+(i%2)*(tw2+24),py+150+Math.floor(i/2)*168,tw2,152,t[0],t[1],t[2],t[3])}
  g.fillStyle='#a9b3c2';g.font=`700 19px ${F}`;g.fillText(L2(`* ${fmtDay(S.since)}'den beri kayıtlı`,`* ${fmtDay(S.since)}부터 기록`),W/2,py+506,pw-80);
  }else{
  g.fillStyle='#5b6b85';g.font=`800 34px ${F}`;g.fillText(L2('Bugün · ','오늘 · ')+ds,W/2,py+78);
  const sd=shareData||{a:0,b:0,cards:false};
  g.fillStyle='#0b4da2';g.font=`900 64px ${F}`;
  g.fillText(sd.cards?L2(`${sd.b} kartta ${sd.a} biliyorum`,`카드 ${sd.b}장 중 ${sd.a}장 알아요`):L2(`${sd.b} sorudan ${sd.a} doğru`,`${sd.b}문제 중 ${sd.a}개 정답`),W/2,py+158,pw-80);
  const T=[[String(todayN()),L2('bugün çalıştım','오늘 공부'),'#0b4da2'],[`${Math.min(todayN(),S.goal)}/${S.goal}`,L2('bugünkü hedef','오늘의 목표'),'#c4561a'],[LVN(S.level),PN(),'#3f8a5a']];
  for(let i=0;i<3;i++){const t=T[i];await tile(col(i),py+190,tw3,156,t[0],t[1],t[2],t[3])}
 }
 // alt bant: solda Deongi yazısı, sağda QR — ikisi de bandın ortasına hizalı, QR modülleri tam piksel (kaymasın)
 const fT=py+(kind==='me'?538:372),fB=py+ph-34,fH=fB-fT;
 g.strokeStyle='#e8d9b4';g.lineWidth=3;g.setLineDash([10,9]);g.beginPath();g.moveTo(px+44,fT);g.lineTo(px+pw-44,fT);g.stroke();g.setLineDash([]);
 let qx=px+pw-48,qs=0;
 try{const Q=qrMatrix(shareLink('card'));if(Q){const n=Q.length,u=Math.max(2,Math.floor((fH-22)/(n+2)));qs=u*(n+2);qx=Math.round(px+pw-48-qs);const qy=Math.round(fT+(fH-qs)/2);
  g.fillStyle='#fff';g.strokeStyle='#0b4da2';g.lineWidth=3;rrect(g,qx-5,qy-5,qs+10,qs+10,12);g.fill();g.stroke();
  g.fillStyle='#1f2d4a';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(Q[r][k])g.fillRect(qx+u*(k+1),qy+u*(r+1),u,u)}}catch(e){}
 const lx=px+48,mw2=qx-lx-28,cy=fT+fH/2;g.textAlign='left';
 g.fillStyle='#0b4da2';g.font=`900 50px "Deongi Title",${F}`;g.fillText('덩이',lx,cy-14);
 g.fillStyle='#5b6b85';g.font=`800 30px ${F}`;g.fillText(L2('Korece Öğren & TOPIK','중국어 공부 · HSK'),lx,cy+24,mw2);
 g.fillStyle='#a4460f';g.font=`800 24px ${F}`;g.fillText(L2('QR\'ı tara, sen de başla!','QR을 찍고 같이 시작해요!'),lx,cy+58,mw2);g.textAlign='center';
 return await new Promise(r=>c.toBlob(r,'image/png'))}
let shBlob=null,shUrl='';
async function openShare(kind){const m=$('shMsg');m.textContent='';m.className='hfb';
 $('shGo').textContent=L2('Paylaş','공유하기');$('shClose').textContent=L2('Kapat','닫기');$('shGo').disabled=true;$('shImg').removeAttribute('src');$('mShare').hidden=false;
 try{shBlob=await makeShareCard(kind)}catch(e){shBlob=null}
 if(!shBlob){m.textContent=L2('Resim oluşturulamadı.','이미지를 만들지 못했어요.');m.className='hfb no';return}
 if(shUrl)URL.revokeObjectURL(shUrl);shUrl=URL.createObjectURL(shBlob);$('shImg').src=shUrl;$('shGo').disabled=false;
 const f=new File([shBlob],'deongi.png',{type:'image/png'});const can=!!(navigator.canShare&&navigator.canShare({files:[f]}));
 $('shGo').textContent=can?L2('Paylaş','공유하기'):L2('Resmi kaydet','이미지 저장');
 m.textContent=''}
$('shGo').onclick=async()=>{if(!shBlob)return;const f=new File([shBlob],'deongi.png',{type:'image/png'}),m=$('shMsg');
 // Instagram yalnızca resmi alır: bağlantıyı panoya kopyala, hikâyede 'Bağlantı' çıkartmasına yapıştırılsın
 try{navigator.clipboard&&navigator.clipboard.writeText(shareLink('card')).then(()=>{m.textContent=L2('Bağlantı kopyalandı! Instagram hikâyesinde Çıkartma → Bağlantı → Yapıştır','링크를 복사했어요! 인스타 스토리에서 스티커 → 링크 → 붙여넣기');m.className='hfb ok'}).catch(()=>{})}catch(e){}
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:L2('Deongi ile Korece öğreniyorum!','덩이와 중국어 공부 중!'),url:shareLink('card')});return}catch(e){if(e&&e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=shUrl;a.download='deongi.png';document.body.appendChild(a);a.click();a.remove();
 m.textContent=L2('Resim kaydedildi.','이미지를 저장했어요.');m.className='hfb ok'};
$('shClose').onclick=()=>{$('mShare').hidden=true};
$('mShare').addEventListener('click',e=>{if(e.target.id==='mShare')$('mShare').hidden=true});
$('rShare').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v6.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
$('rShare').onclick=()=>openShare('res');

function applyLang(){S.lang='ko';
 {const b=$('brandL');if(b){b.innerHTML=DLOGO[S.lang==='ko'?'ko':'tr'];b.setAttribute('aria-label',S.lang==='ko'?'덩이':'Deongi')}}
 document.documentElement.lang=S.lang;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 document.querySelectorAll('[data-al]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.al)));
 document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t(el.dataset.ph));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===S.lang));
 document.querySelectorAll('.copy').forEach(el=>el.textContent=`© 2026 ${OWNER} · ${t('rights')}`);
 renderLinks();try{renderNotices()}catch(e){}
 renderHome();renderSettings();
 if(state&&!$('game').hidden){renderQuestionText();if(!$('fb').hidden)renderFeedback()}
 if(deck&&!$('cards').hidden)renderCard();
 if(!$('result').hidden)renderResult();
 if(!$('prog').hidden)renderProg();
 if(!$('mBook').hidden)renderBook();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b){S.lang=b.dataset.lang;save();applyLang()}});

// ---------- seviye ----------
const xp0=L=>{const n=L-1;return Math.round(.4*(100*n+25*n*(n-1)+10*n*(n-1)*(2*n-1)/6))};
// Lv.10'dan sonra her seviye 2 kat ve giderek daha zor (2×, 2.25×, 2.5× …)
// 15레벨부터는 여기에 2배, 2.15배, 2.3배 …를 더 곱함 (사용자 요청 2026-12-26)
const xpEski=j=>Math.round((xp0(j+1)-xp0(j))*(2+.25*(j-10))),xpAra=j=>Math.round(xpEski(j)*(j<15?1:2+.15*(j-15)));
// 이미 15레벨이 넘은 사람: 레벨과 막대의 비율을 그대로 새 기준으로 옮김 (기록마다 한 번)
function xpGoc(o){if(!o||o.xpv)return o;const L=+o.level||1,x=+o.xp||0;if(L>=15||x>=xpStart(15)){let e=xpStart(15),l=15;while(x>=e+xpEski(l)){e+=xpEski(l);l++}const f=l>=L?Math.max(0,Math.min(.999,(x-e)/xpEski(l))):0;l=Math.max(l,L);o.level=l;o.xp=Math.round(xpStart(l)+f*xpAra(l))}o.xpv=1;return o}
const XPC={};const xpStart=L=>{if(L<=10)return xp0(L);if(XPC[L])return XPC[L];let s=xp0(10);for(let j=10;j<L;j++)s+=xpAra(j);return XPC[L]=s};
const levelOf=xp=>{let L=1;while(xp>=xpStart(L+1))L++;return L};
function growthName(L=S.level){
 if(L===1)return t('seed');if(L===2||!S.pet)return t('sprout');
 const fam=TX[S.lang].fam[S.pet];
 if(L>=10&&S.route){const r=TX[S.lang].route[S.route];return L>=20&&S.branch?t('legend',r):L>=15&&S.branch?t('magic',r):r}
 return L>=4?t('growing',fam):fam;
}
function art(L=S.level,pet=S.pet,route=S.route,branch=S.branch){
 const p=pet||'',r=L>=10?route||null:null,b=L>=15?branch||null:null;
 CH.setProfile({routes:p&&r?{[p]:r}:{},branches:p&&b?{[p]:b}:{}});
 const lv=!p&&L>=3?2:(L>=10&&!r?9:(L>=15&&!b?14:L));
 const svg=CH.creatureSVG(p||'tree',r,lv,undefined,false,b||null);
 if(!S.stache)return svg;
 return withStache(svg,stache(kurdeleYer(p,r,lv,b)));
}
function withStache(svg,h){
 const li=svg.indexOf('class="expression-land"'),ci=li<0?-1:svg.indexOf('</g>',svg.indexOf('</g>',li)+4);
 return ci<0?svg.replace('<g class="expression-normal">',h+'<g class="expression-normal">'):svg.slice(0,ci+4)+h+svg.slice(ci+4);
}
// 왕 할머니가 준 빨간 리본: 금테 두른 큼직한 매듭. a = 끈이 벌어지는 각도
const kurdeleSVG=a=>{const K='stroke="#6e1218" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"',kuy=d=>`<g transform="rotate(${-d*a})"><path d="M-6 1H6L7.500 27L0 22.500L-7.500 27Z" fill="#cf2129" ${K}/><path d="M-3.700 3L-5 22.400L0 19.400L5 22.400L3.700 3" fill="none" stroke="#f6c64e" stroke-width="1.300"/></g>`,
 ilmek=d=>`<g transform="scale(${d} 1)"><path d="M3 -1C8 -16 25 -21 31 -13C35 -6 35 7 30 12C23 17 8 9 3 2Z" fill="#e8332f" ${K}/><path d="M9 0C14 -6 22 -8 26 -5C28 -1 28 4 25 6C20 8 13 5 9 0Z" fill="#a81820"/><path d="M6 -5C12 -15 23 -18 28.500 -11.500C32 -5 32 5 28 9.800C21 13.500 11 7.500 6 4" fill="none" stroke="#f6c64e" stroke-width="1.500" stroke-linecap="round"/><path d="M12 -11Q18 -15 24 -13.500" fill="none" stroke="#ff9a86" stroke-width="2.200" stroke-linecap="round"/></g>`;
 return kuy(-1)+kuy(1)+ilmek(-1)+ilmek(1)+`<path d="M-7 -6.500Q0 -9 7 -6.500Q9 0 7 6.500Q0 9 -7 6.500Q-9 0 -7 -6.500Z" fill="#f2b93a" ${K}/><path d="M-3.500 -4.500Q0 -6 3.500 -4.500" fill="none" stroke="#fff0b8" stroke-width="1.800" stroke-linecap="round"/>`};
// 모습마다 다는 자리 [x, y, 크기]: 머리 오른쪽 위
const KURDELE={"seed":[107,108,0.74],"sprout":[107,119,0.68],"petal":[115.8,48.0,0.92],"petal/sunflower":[123.5,24.9,0.92],"twinsun15":[116.0,92.5,0.92],"twinsun20":[96.7,30.2,0.59],"moonflower15":[130.2,47.3,0.72],"moonflower20":[110.7,13.3,0.92],"petal/rose":[112.0,39.8,0.92],"crimsonrose15":[136.3,83.0,0.92],"crimsonrose20":[131.9,53.9,0.92],"bluerose15":[112.2,64.5,0.92],"bluerose20":[112.5,39.5,0.92],"petal/hibiscus":[124.5,37.5,0.92],"hongdansim15":[120.0,88.7,0.92],"hongdansim20":[121.8,74.0,0.92],"baekdansim15":[131.4,38.5,0.92],"baekdansim20":[123.8,56.6,0.92],"mushroom":[123.7,48.0,0.92],"mushroom/matsutake":[123.8,48.1,0.92],"goldmatsutake15":[105.3,122.5,0.81],"goldmatsutake20":[100.6,121.8,0.72],"twinmatsutake15":[104.3,70.2,0.78],"twinmatsutake20":[115.0,74.2,0.92],"mushroom/horn":[128.7,43.0,0.92],"firehorn15":[112.5,46.6,0.92],"firehorn20":[106.3,17.8,0.86],"icehorn15":[112.8,112.5,0.92],"icehorn20":[115.0,83.5,0.92],"mushroom/reishi":[133.2,33.6,0.92],"redreishi15":[111.2,19.1,0.92],"redreishi20":[128.8,64.0,0.92],"nightreishi15":[101.7,36.8,0.75],"nightreishi20":[113.5,62.2,0.92],"succulent":[107.9,105.3,0.92],"succulent/undulata":[122.2,81.5,0.92],"pinkwave15":[111.2,103.5,0.92],"pinkwave20":[106.3,149.7,0.86],"silverwave15":[107.3,50.3,0.9],"silverwave20":[101.5,19.8,0.68],"succulent/euphorbia":[113.0,48.6,0.92],"bloomeuphorbia15":[119.8,74.5,0.92],"bloomeuphorbia20":[129.9,29.6,0.92],"violeteuphorbia15":[104.3,135.0,0.78],"violeteuphorbia20":[118.5,56.6,0.92],"succulent/cactus":[98.8,31.8,0.92],"bloomcactus15":[114.2,66.2,0.92],"bloomcactus20":[118.5,33.6,0.92],"goldcactus15":[107.6,39.6,0.9],"goldcactus20":[112.2,65.7,0.92],"clover":[113.5,53.0,0.92],"clover/lucky":[111.5,52.1,0.92],"fiveleaf15":[107.6,41.7,0.91],"fiveleaf20":[125.5,28.4,0.92],"goldclover15":[108.4,46.6,0.92],"goldclover20":[123.5,10.1,0.92],"clover/silver":[111.5,52.1,0.92],"starclover15":[106.6,64.9,0.87],"starclover20":[139.6,76.5,0.92],"frostclover15":[116.5,47.9,0.92],"frostclover20":[101.1,24.1,0.66],"clover/crimson":[128.7,79.0,0.92],"bouquetclover15":[105.6,41.4,0.83],"bouquetclover20":[111.5,49.0,0.92],"ringclover15":[129.1,62.6,0.92],"ringclover20":[123.2,13.1,0.92],"berry":[116.5,73.8,0.92],"berry/strawberry":[116.5,73.8,0.92],"whiteberry15":[104.9,92.7,0.8],"whiteberry20":[125.5,28.4,0.92],"berryfield15":[119.5,111.5,0.92],"berryfield20":[112.5,108.8,0.92],"berry/blueberry":[112.0,76.8,0.92],"violetberry15":[120.0,74.8,0.92],"violetberry20":[119.8,48.6,0.92],"frostberry15":[109.8,50.6,0.92],"frostberry20":[115.0,44.4,0.92],"berry/raspberry":[120.5,79.5,0.92],"goldraspberry15":[110.0,50.6,0.92],"goldraspberry20":[95.9,4.4,0.59],"blackberry15":[98.8,77.1,0.59],"blackberry20":[130.9,26.4,0.92],"tree":[117.8,43.1,0.92],"tree/oak":[118.7,35.0,0.92],"elderoak15":[125.0,30.4,0.92],"elderoak20":[139.6,19.1,0.92],"maple15":[121.8,22.8,0.92],"maple20":[126.2,13.9,0.92],"tree/willow":[112.8,42.2,0.92],"bamboo15":[101.3,20.4,0.67],"bamboo20":[102.3,19.8,0.7],"weepingcherry15":[126.3,26.6,0.92],"weepingcherry20":[139.6,12.7,0.92],"tree/ginkgo":[115.2,37.0,0.92],"elderginkgo15":[96.6,29.3,0.59],"elderginkgo20":[128.8,1.9,0.92],"moonginkgo15":[136.7,79.7,0.92],"moonginkgo20":[128.2,21.9,0.92]};
function kurdeleYer(p,r,lv,b){const f=CH.plantGeometry(p||'tree',r,lv,b||null).family;return KURDELE[lv>=15&&b?b+(lv>=20?'20':'15'):f+(lv>=10&&r?'/'+r:'')]||KURDELE[f]||KURDELE.seed}
function stache(k){return `<g class="stache"><g transform="translate(${k[0]} ${k[1]}) rotate(16) scale(${k[2]})">${kurdeleSVG(24)}</g></g>`}

const displayName=()=>S.name||growthName();

// ---------- İstanbul manzarası ----------
function sceneSVG(intro){
 const mina=(x,top,base=228,w=5)=>`<rect x="${x-w/2}" y="${top}" width="${w}" height="${base-top}"/><path d="M${x-w/2-1} ${top}L${x} ${top-16}L${x+w/2+1} ${top}Z"/><rect x="${x-w/2-2}" y="${top+14}" width="${w+4}" height="3"/><rect x="${x-w/2-2}" y="${top+34}" width="${w+4}" height="3"/>`;
 const dome=(cx,cy,rx,ry)=>`<path d="M${cx-rx} ${cy}A${rx} ${ry} 0 0 1 ${cx+rx} ${cy}Z"/><rect x="${cx-.8}" y="${cy-ry-9}" width="1.6" height="9"/>`;
 const bal=(x,y,s,a,b)=>`<g class="bal"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26C-17 -26 -21 -10 -15 0L-5 14H5L15 0C21 -10 17 -26 0 -26Z" fill="${a}"/><path d="M0 -26C-6 -26 -8 -10 -5 0L-2 14H2L5 0C8 -10 6 -26 0 -26Z" fill="${b}"/><path d="M-5 14L-4 20M5 14L4 20" stroke="#7a5a3a" stroke-width="1"/><rect x="-4" y="20" width="8" height="6" rx="1" fill="#8a6142"/></g></g>`;
 const tulip=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-22" stroke="#4f7d3a" stroke-width="2.4"/><path d="M0 -6Q-9 -10 -10 -20Q-3 -16 0 -8Z" fill="#6f9e57"/><path d="M-7 -30Q-8 -20 0 -18Q8 -20 7 -30L3.5 -26L0 -32L-3.5 -26Z" fill="${c}"/></g>`;
 let houses='';for(let i=0;i<18;i++){const x=i*23-4,h=8+((i*37)%11);houses+=`<rect x="${x}" y="${228-h}" width="20" height="${h}"/>`}
 return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c9a6"/><stop offset=".55" stop-color="#fbe3c4"/><stop offset="1" stop-color="#fdf0dc"/></linearGradient>
 <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc7cc"/><stop offset="1" stop-color="#7fb0b8"/></linearGradient></defs>
 <rect width="400" height="300" fill="url(#sky)"/>
 <circle cx="300" cy="150" r="34" fill="#fff4dc" opacity=".9"/><circle cx="300" cy="150" r="54" fill="#fff4dc" opacity=".35"/>
 ${intro?bal(84,118,.8,'#d7263d','#f2b134')+bal(312,104,.7,'#2bb3a8','#f6e7c8')+bal(250,140,.5,'#e07a3a','#f9d38a')+bal(30,130,.6,'#7b4bb7','#f6e7c8')+bal(372,132,.6,'#d7263d','#fff'):bal(112,64,1,'#d7263d','#f2b134')+bal(292,48,.8,'#2bb3a8','#f6e7c8')+bal(244,96,.55,'#e07a3a','#f9d38a')+bal(30,90,.7,'#7b4bb7','#f6e7c8')+bal(372,96,.7,'#d7263d','#fff')}
 <g fill="#c7a99f" opacity=".75">${houses}</g>
 <g fill="#a98b8a">
  <rect x="150" y="196" width="100" height="32"/>${dome(200,198,40,36)}${dome(160,206,16,12)}${dome(240,206,16,12)}${dome(140,214,10,8)}${dome(260,214,10,8)}
  ${mina(126,132)}${mina(274,132)}${mina(110,150)}${mina(290,150)}
  <rect x="26" y="206" width="70" height="22"/>${dome(61,208,26,24)}${dome(36,214,9,7)}${dome(86,214,9,7)}${mina(18,160)}${mina(104,160)}
  <rect x="309" y="172" width="16" height="56"/><path d="M306 174L317 140L328 174Z"/><rect x="306" y="172" width="22" height="4"/><rect x="316.2" y="131" width="1.6" height="10"/>
 </g>
 <rect y="228" width="400" height="30" fill="url(#sea)"/>
 <path d="M20 236h40M120 242h60M240 236h30M300 246h70M60 250h40" stroke="#e6f2f0" stroke-width="2" stroke-linecap="round" opacity=".8"/>
 <g class="ferry"><path d="M0 238h34l-4 7H4Z" fill="#fff"/><rect x="8" y="231" width="18" height="7" fill="#fff"/><rect x="14" y="226" width="4" height="5" fill="#d7263d"/></g>
 <path d="M-10 300V262Q80 246 200 250Q320 246 410 262V300Z" fill="#b9cf98"/>
 <path d="M-10 300V276Q100 262 200 266Q300 262 410 276V300Z" fill="#a6c283"/>
 ${tulip(28,282,1,'#d7263d')}${tulip(372,284,1,'#d7263d')}${tulip(90,284,1,'#d7263d')}${tulip(106,291,.8,'#ef7aa0')}${tulip(80,294,.7,'#f2b134')}${tulip(310,284,1,'#ef7aa0')}${tulip(294,291,.8,'#d7263d')}${tulip(322,294,.7,'#f2b134')}
 </svg>`;
}


// ---------- İstanbul sokak kedileri: sahilde gezer, oturur, zıplar, bazen Deongi'nin başına çıkar (dokununca 야옹!) ----------
const CATS=(()=>{const NS='http://www.w3.org/2000/svg',KS=.44;
 // gövde: kedi.js'teki çizim (yürü · otur · uyu), üstünde Zz ve 야옹!
 const body=c=>`<g class="kic" transform="scale(${KS})">${KEDI.ciz(c)}</g>
  <g class="czz" opacity="0" font-family="Nunito,sans-serif" font-weight="900" fill="#fff" stroke="#3b4d6e" stroke-width="2.4" paint-order="stroke"><text x="20" y="-28" font-size="10">z</text><text x="27" y="-37" font-size="13">Z</text></g>
  <g class="cmeow" opacity="0"><rect x="-20" y="-70" width="42" height="18" rx="9" fill="#fffaf0" stroke="#0b4da2" stroke-width="1.4"/><text x="1" y="-57.2" text-anchor="middle" font-size="10.5" font-weight="900" fill="#b33a2e" font-family="Noto Sans KR,sans-serif">${KEDI.ses(c)}</text></g>
  <g class="cem" opacity="0"><path class="e-kalp" d="M0 6C-11 -2 -8 -11 -2.5 -9.5Q-.6 -9 0 -6.5Q.6 -9 2.5 -9.5C8 -11 11 -2 0 6Z" fill="#f0506a" stroke="#7a1e34" stroke-width="1.2"/><g class="e-ofke" fill="none" stroke="#d8202f" stroke-width="2.6" stroke-linecap="round"><path d="M-2 -9V-5Q-2 -2 -5 -2H-9M2 -9V-5Q2 -2 5 -2H9M-2 9V5Q-2 2 -5 2H-9M2 9V5Q2 2 5 2H9"/></g><path class="e-nota" d="M-3 5V-8L6 -10V3M-3 5a3 2.4 0 1 1 -1 -2M6 3a3 2.4 0 1 1 -1 -2" fill="#0b4da2" stroke="#0b4da2" stroke-width="1.8" stroke-linecap="round"/><g class="e-unlem"><path d="M0 -10V0" stroke="#e8862a" stroke-width="4" stroke-linecap="round"/><circle cy="6.5" r="2.3" fill="#e8862a"/></g></g>
  <g class="ctoz" opacity="0" fill="#fff" stroke="#6a5a6e" stroke-width="1.2"><circle cx="-16" cy="-6" r="6"/><circle cx="16" cy="-5" r="7"/><circle cx="-4" cy="-3" r="5"/><circle cx="8" cy="-14" r="4"/></g>`;
 let list=[],raf=0,last=0,host=null,ov=null,masc=null;
 // Deongi'nin başında kedinin gerçekten oturabileceği yer: yukarıdan aşağı, kedinin altı kadar geniş ve dolu ilk sıra (yaprak uçlarının boşluğuna oturmasın)
 let otur=null;
 function yerBul(){const sv=masc&&masc.querySelector('svg');if(!sv||!ov)return null;const key=sv.outerHTML.length+'|'+sv.style.transform+'|'+innerWidth;if(otur&&otur.key===key)return otur;
  const bb=sv.getBBox(),m=sv.getScreenCTM(),a=new DOMPoint(bb.x+bb.width/2,bb.y).matrixTransform(m),b=new DOMPoint(bb.x+bb.width/2,bb.y+bb.height*.72).matrixTransform(m),hw=11*(ov.getScreenCTM().a||1);
  const dolu=(x,y)=>document.elementsFromPoint(x,y).some(e=>e!==sv&&sv.contains(e));
  for(let y=Math.max(1,a.y);y<b.y;y+=2){if([-1,-.5,0,.5,1].every(q=>dolu(a.x+q*hw,y))&&[-.7,0,.7].every(q=>dolu(a.x+q*hw,y+5))){const p=new DOMPoint(a.x,y).matrixTransform(m.inverse());return otur={key,x:p.x,y:p.y}}}
  return null}
 function deoTop(){try{const sv=masc&&masc.querySelector('svg');if(!sv||!ov)return null;const o=otur&&sv.contains?otur:null,bb=o?null:sv.getBBox(),p=new DOMPoint(o?o.x:bb.x+bb.width/2,o?o.y:bb.y+bb.height*.04).matrixTransform(sv.getScreenCTM()).matrixTransform(ov.getScreenCTM().inverse());return{x:p.x,y:p.y+3}}catch(e){return null}}
 function jumpTo(k,x,y,dur,next,h){k.st='arc';k.a={x0:k.x,y0:k.y,x1:x,y1:y,t:0,d:dur||.7,h:h||Math.max(30,(k.y-y)*.35+30),next}}
 // Deongi kıpırdayınca: kedi irkilir, yana doğru kavisli bir sıçrayışla iner
 function knock(){const p=deoTop();for(const k of list)if(k.st==='top'||(k.st==='arc'&&k.a&&k.a.next==='top')){k.meow=1.3;k.dir=p?(k.x<p.x-2?-1:k.x>p.x+2?1:(Math.random()<.5?-1:1)):(Math.random()<.5?-1:1);
  k.st='startle';k.t=.12;k.sy=k.y}}
 function mount(el,n,mascot){host=el;masc=mascot||null;list=[];const sv=el&&el.querySelector('svg');if(!sv)return;
  if(ov)ov.remove();ov=document.createElementNS(NS,'svg');ov.setAttribute('class','catov');ov.setAttribute('preserveAspectRatio',sv.getAttribute('preserveAspectRatio')||'xMidYMax slice');ov.setAttribute('viewBox',sv.getAttribute('viewBox'));
  (masc&&masc.parentElement===el.parentElement?masc:el).after(ov);const vb=sv.viewBox.baseVal;hint=null;
  otur=null;oyun=null;oyunT=6+Math.random()*8;clearTimeout(spawnT);maxN=vb.width>620?5:4;const cnt=maxN-(Math.random()<.5?1:0);for(let i=0;i<cnt;i++)add(vb.x+vb.width*(.1+.8*(i+Math.random()*.7)/cnt),Math.random()<.45?'walk':'sit');if(list.length<maxN)schedule();
  if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
 const CAT_UST=340; // 머리가 이보다 높으면(그림 단위) 뛰어오르지 않고 옆에서 쉼
 let spawnT=0,maxN=2,hint=null;
 // kedi oyununu bilmeyenlere: kedinin üstünde "Bana dokun!" balonu (oyuna 3 kez girene kadar, 14 sn'de 7 sn görünür)
 function mkHint(){const g=document.createElementNS(NS,'g');g.setAttribute('class','chint');g.setAttribute('pointer-events','none');const ko=S.lang==='ko',t=ko?'나를 눌러 봐!':'Bana dokun!',w=ko?82:76;
  g.innerHTML=`<ellipse class="chr" cx="0" cy="2" rx="20" ry="5" fill="none" stroke="#fff" stroke-width="2.5"/><g class="chb"><g transform="translate(0 -7)"><rect x="${-w/2}" y="-24" width="${w}" height="22" rx="11" fill="#fffaf0" stroke="#d7263d" stroke-width="1.8"/><path d="M-5 -2.6L0 5L5 -2.6Z" fill="#fffaf0" stroke="#d7263d" stroke-width="1.8" stroke-linejoin="round"/><path d="M-6.2 -3.4H6.2" stroke="#fffaf0" stroke-width="2.6"/>
   <g transform="translate(${-w/2+12} -13)" fill="#d7263d"><ellipse cx="0" cy="1.8" rx="3.4" ry="2.8"/><circle cx="-3.4" cy="-1.9" r="1.3"/><circle cx="-1.2" cy="-3.5" r="1.3"/><circle cx="1.2" cy="-3.5" r="1.3"/><circle cx="3.4" cy="-1.9" r="1.3"/></g>
   <text x="0" y="-9" text-anchor="start" font-size="11" font-weight="900" fill="#7a1e14" font-family="Noto Sans KR,Nunito,sans-serif">${t}</text></g></g>`;ov.appendChild(g);
  try{const tx=g.querySelector('text'),tl=tx.getComputedTextLength()||w-30,W=tl+34,r=g.querySelector('rect');r.setAttribute('x',-W/2);r.setAttribute('width',W);tx.setAttribute('x',-W/2+24);g.querySelector('.chb g g').setAttribute('transform',`translate(${-W/2+13} -13)`)}catch(e){}
  return g}
 function hintTick(now,vb){const want=false&&(S.crIn||0)<3&&!$('home').hidden&&(typeof HTAB==='undefined'||HTAB==='home')&&!document.querySelector('.modal:not([hidden])');
  const k=want&&list.find(k=>k.st!=='top'&&k.st!=='arc'&&k.x>vb.x+30&&k.x<vb.x+vb.width-30);
  const c=(now/1000)%14,vis=k&&c<7?Math.min(1,c*3,(7-c)*3):0;
  if(!vis){if(hint)hint.setAttribute('opacity',0);return}
  if(!hint||!hint.isConnected)hint=mkHint();else if(ov.lastChild!==hint)ov.appendChild(hint);
  const bob=Math.sin(now/180)*2.2,pr=(now/900)%1;hint.setAttribute('opacity',vis.toFixed(2));hint.setAttribute('transform',`translate(${k.x.toFixed(1)} ${k.y.toFixed(1)})`);
  let sc=1;try{sc=1.05/(ov.getScreenCTM().a||1)}catch(e){}hint.querySelector('.chb').setAttribute('transform',`translate(0 ${(-38*k.s+bob*sc).toFixed(1)}) scale(${sc.toFixed(3)})`);
  const r=hint.querySelector('.chr');r.setAttribute('rx',(16+pr*16).toFixed(1));r.setAttribute('ry',(4+pr*4).toFixed(1));r.setAttribute('opacity',(1-pr).toFixed(2))}
 let renk=(Math.random()*5)|0;
 function add(x,st,dir){const yavru=Math.random()<.25&&!list.some(o=>o.yavru),e=document.createElementNS(NS,'g'),base=654+Math.random()*38;renk=(renk+1+((Math.random()*2)|0))%5;while(list.some(o=>o.renk===renk)&&list.length<5)renk=(renk+1)%5;e.innerHTML=body(renk);e.style.cursor='pointer';e.style.pointerEvents='auto';
  const k={e,renk,yavru,x,y:base,base,kat:base,dir:dir||(Math.random()<.5?-1:1),v:st==='walk'?20+Math.random()*14:0,st,t:st==='walk'?3+Math.random()*4:1+Math.random()*2,vy:0,ph:Math.random()*6,s:(yavru?.74:1.06+Math.random()*.16)*(.9+(base-654)/38*.16),meow:0,gz:1+Math.random()*4,poz:''};
  const q=c=>e.querySelector(c);k.n={yuru:q('.kyuru'),otur:q('.kotur'),uyu:q('.kuyu'),bac:[0,1,2,3].map(i=>q('.b'+i)),kuy:q('.kkuy'),kuy2:q('.kkuy2'),bas:[...e.querySelectorAll('.kbas')],goz:[...e.querySelectorAll('.kgoz')],nef:q('.knef'),zz:q('.czz'),mi:q('.cmeow'),soz:q('.cmeow text'),yuvar:q('.kyuvar'),kambur:q('.kkambur'),pt:[0,1,2,3].map(i=>q('.p'+i)),kuy3:q('.kkuy3'),em:q('.cem'),toz:q('.ctoz')};
  const son=[...ov.children].find(c=>c.__b>base);e.__b=base;son?ov.insertBefore(e,son):ov.appendChild(e);
  e.addEventListener('pointerdown',ev=>{ev.stopPropagation();if(k.st==='oyun'){de(k,KEDI.ses(k.renk));return}if(k.st==='top'){de(k,KEDI.ses(k.renk));knock();return}const z=Math.random();if((k.st==='sit'||k.st==='walk')&&z<.5){z<.2?yap(k,'yuvar',3.4,'g','히히','nota'):z<.36?yap(k,'otur',2.2,'g','헤헤','kalp'):yap(k,'kambur',1.9,'k',KEDI.kiz(k.renk),'ofke');return}de(k,KEDI.ses(k.renk));if(k.st!=='jump'&&k.st!=='arc'){k.st='jump';k.vy=-260;k.v=k.dir*40;k.base=k.kat}});list.push(k);return k}
 // ekrandan çıkan kedi gider; bir süre sonra yeni renkte bir kedi kenardan gelir (1–2 kedi)
 function schedule(){clearTimeout(spawnT);spawnT=setTimeout(()=>{if(!ov||!host||!document.body.contains(host))return;const sv=host.querySelector('svg');if(!sv)return;const vb=sv.viewBox.baseVal;
  if(list.length<maxN){const side=Math.random()<.5?-1:1;add(side<0?vb.x-35:vb.x+vb.width+35,'walk',-side)}
  if(list.length<maxN)schedule()},3000+Math.random()*7000)}
 // ---- 감정과 놀이 ----
 // de: 말풍선 · em: 머리 위 그림(kalp 하트, ofke 화남, nota 노래, unlem 깜짝) · yap: 혼자 하는 동작(뒹굴기, 웃기, 위협)
 function de(k,t,s){if(k.sozY!==t){k.sozY=t;k.n.soz.textContent=t}k.meow=s||1.4}
 function em(k,t,s){k.emA=t;k.emT=s||1.6;for(const c of k.n.em.children)c.style.display=c.getAttribute('class')==='e-'+t?'':'none'}
 function yuz(k,y){if(k.yz!==y){k.yz=y;k.e.setAttribute('class',y?'if'+y:'')}}
 function yap(k,pz,t,y,soz,e){k.st='yap';k.pz=pz;k.t=k.t0=t;k.v=0;yuz(k,y);if(soz)de(k,soz,Math.min(1.6,t));if(e)em(k,e,Math.min(2,t))}
 let ustT=Date.now()+4e4+Math.random()*3e4,oyun=null,oyunT=8+Math.random()*8; // 덩이 머리에는 1분 반~3분에 한 번만
 const OYUN={ // 짧은 장면들의 차례: [초, 시작할 때, 움직이는 동안]
  kovala:[[1.1,o=>{for(const k of[o.a,o.b]){k.pz='yuru';yuz(k,'g')}em(o.a,'nota');de(o.a,'놀자!')}],
   [3.6,o=>{o.y=o.a.x<o.b.x?-1:1;if((o.y<0?o.a.x-o.x0:o.x1-o.a.x)<140)o.y*=-1;yuz(o.a,'g');yuz(o.b,'g');em(o.b,'unlem',.8)},(o,dt,u)=>{const v=92*Math.min(1,u*6)*Math.min(1,(1-u)*5);if(o.a.x<o.x0+22&&o.y<0||o.a.x>o.x1-22&&o.y>0)o.y*=-1;o.a.dir=o.y;o.a.x+=o.y*v*dt;const h=o.a.x-o.y*46;o.b.dir=h>o.b.x?1:-1;o.b.x+=Math.max(-104*dt,Math.min(104*dt,h-o.b.x));o.a.kos=o.b.kos=v>12}],
   [2,o=>{o.a.kos=o.b.kos=false;yuzyuze(o);o.a.pz=o.b.pz='otur';em(o.a,'kalp');em(o.b,'kalp');de(o.b,'히히')}]],
  gures:[[1,o=>{for(const k of[o.a,o.b])k.pz='yuru';em(o.a,'unlem',.8)}],
   [3,o=>{o.a.pz='yuvar';o.b.pz='yuru';yuz(o.a,'g');yuz(o.b,'g');o.toz=o.a;de(o.a,'히히')},(o,dt)=>{o.b.vur=true;o.b.hop=Math.abs(Math.sin(o.t*7))*5}],
   [2.6,o=>{o.b.vur=false;o.b.hop=0;o.b.pz='yuvar';o.a.pz='yuru';o.toz=o.b;de(o.b,'하하')},(o,dt)=>{o.a.vur=true;o.a.hop=Math.abs(Math.sin(o.t*7))*5}],
   [1.9,o=>{o.a.vur=false;o.a.hop=0;o.toz=null;o.a.pz=o.b.pz='otur';em(o.a,'kalp');em(o.b,'kalp')}]],
  kavga:[[1.2,o=>{for(const k of[o.a,o.b]){k.pz='yuru';yuz(k,'k')}em(o.a,'ofke',1.2)}],
   [2.6,o=>{o.a.pz=o.b.pz='kambur';de(o.a,KEDI.kiz(o.a.renk));em(o.b,'ofke',2.4)},(o,dt)=>{if(o.t>1.2&&!o.d){o.d=1;de(o.b,KEDI.kiz(o.b.renk))}o.a.tit=o.b.tit=1}],
   [1.7,o=>{o.a.tit=o.b.tit=0;o.b.pz='yuru';yuz(o.b,'');em(o.b,'unlem',1);o.y=o.b.x>o.a.x?1:-1;if((o.y<0?o.b.x-o.x0:o.x1-o.b.x)<90)o.y*=-1;o.b.dir=o.y;o.b.kos=true},(o,dt)=>{o.b.x=Math.max(o.x0+16,Math.min(o.x1-16,o.b.x+o.y*125*dt))}],
   [2,o=>{o.b.kos=false;o.b.pz='otur';o.a.pz='otur';yuz(o.a,'g');de(o.a,'흥!')}]]};
 function yuzyuze(o){o.a.dir=o.b.x>o.a.x?1:-1;o.b.dir=-o.a.dir}
 function oyunAc(a,b,tip){for(const k of[a,b]){k.st='oyun';k.pz='yuru';k.goal=null;k.v=0;yuz(k,'')}a.base=a.kat=b.base=b.kat=676;for(const k of[b,a]){k.e.__b=676;const o=[...ov.children].find(c=>c!==k.e&&c.__b>676);o?ov.insertBefore(k.e,o):ov.appendChild(k.e)}oyun={a,b,tip,f:-1,t:0}}
 function oyunBit(){if(!oyun)return;for(const k of[oyun.a,oyun.b]){k.kos=k.vur=false;k.hop=k.tit=0;yuz(k,'');if(k.st==='oyun'){k.st='sit';k.t=1+Math.random()*2}}oyun=null;oyunT=14+Math.random()*16}
 function oyunTik(dt,vb){
  if(!oyun){oyunT-=dt;if(oyunT>0||document.querySelector('.modal:not([hidden])'))return;const u=list.filter(k=>(k.st==='sit'||k.st==='walk')&&k.goal==null&&k.x>vb.x+20&&k.x<vb.x+vb.width-20);let e=null;for(const a of u)for(const b of u)if(a!==b&&(!e||Math.abs(a.x-b.x)<e[2]))e=[a,b,Math.abs(a.x-b.x)];if(e&&e[2]<230){const r=Math.random();oyunAc(e[0],e[1],r<.4?'gures':r<.76?'kovala':'kavga')}else oyunT=5;return}
  const o=oyun,{a,b}=o;if(!list.includes(a)||!list.includes(b)){oyunBit();return}o.x0=vb.x+14;o.x1=vb.x+vb.width-14;o.t+=dt;
  if(o.f<0){const or=Math.max(o.x0+50,Math.min(o.x1-50,(a.x+b.x)/2)),sg=a.x<b.x?-1:1,g=(a.s+b.s)*(o.tip==='kavga'?25:19);let ok=true;[[a,or+sg*g/2],[b,or-sg*g/2]].forEach(([k,h])=>{const d=h-k.x;if(Math.abs(d)>2){ok=false;k.dir=d>0?1:-1;k.x+=Math.sign(d)*Math.min(Math.abs(d),52*dt);k.kos=true}else k.kos=false});if(ok||o.t>5){a.kos=b.kos=false;yuzyuze(o);o.f=0;o.t=0;OYUN[o.tip][0][1](o)}return}
  const F=OYUN[o.tip][o.f];if(F[2])F[2](o,dt,o.t/F[0]);if(o.t>=F[0]){o.f++;o.t=0;const n=OYUN[o.tip][o.f];if(n)n[1](o);else oyunBit()}}
 function pick(k){const r=Math.random(),busy=list.some(o=>o!==k&&(o.st==='top'||(o.st==='arc'&&o.a.next==='top')));
  if(r<.3&&!busy&&masc&&Date.now()>ustT&&!document.querySelector('.modal:not([hidden])')){
   const yer=yerBul(),tp=yer&&deoTop(),vb=ov.viewBox.baseVal;if(S.level<10&&tp&&688-tp.y<=CAT_UST&&tp.y-vb.y>130){const p=tp;{ustT=Date.now()+9e4+Math.random()*9e4;k.dir=p.x>k.x?1:-1;jumpTo(k,p.x,p.y,.8,'top');return}}
   else{const p=deoTop();if(p){ustT=Date.now()+9e4+Math.random()*9e4;const side=k.x<p.x?-1:1;k.st='walk';k.v=24;k.dir=-side;k.goal=p.x+side*(48+Math.random()*12);k.t=99;return}}}
  if(r<.2&&list.filter(o=>o.st==='nap').length<1){k.st='nap';k.v=0;k.t=7+Math.random()*8;return}
  if(r<.27){yap(k,'yuvar',3+Math.random()*2,'g',Math.random()<.5?'히히':'',Math.random()<.5?'nota':'');return}if(r<.33){yap(k,'otur',2.4,'g','헤헤','kalp');return}
  if(r<.66){k.st='walk';k.v=(18+Math.random()*16)*(k.yavru?1.35:1);if(Math.random()<.4)k.dir*=-1;k.t=2+Math.random()*(Math.random()<.3?12:4)}
  else if(r<.88){k.st='sit';k.v=0;k.t=2.5+Math.random()*5}else{k.st='jump';k.vy=-200-Math.random()*90;k.v=k.dir*(20+Math.random()*25);k.base=k.kat}}
 function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;raf=0;
  if(!host||!document.body.contains(host))return;if(document.hidden||host.offsetParent===null){raf=requestAnimationFrame(loop);return}
  const sv=host.querySelector('svg');if(!sv)return;const vbA=sv.getAttribute('viewBox');if(ov.getAttribute('viewBox')!==vbA)ov.setAttribute('viewBox',vbA);const vb=sv.viewBox.baseVal;
  try{oyunTik(dt,vb)}catch(e){oyunBit()}
  for(const k of list){k.t-=dt;k.ph+=dt*(k.st==='walk'?11:k.kos?17:k.vur?9:2);
   if(k.st==='yap'){if(k.t<=0||(masc&&masc.className.includes('m-')&&k.pz!=='otur')){yuz(k,'');k.st='sit';k.t=.8+Math.random()}}else
   if(k.st==='walk'&&k.goal!=null){k.dir=k.goal>k.x?1:-1;k.x+=k.dir*k.v*dt;if(Math.abs(k.goal-k.x)<2){k.goal=null;k.st='nap';k.t=6+Math.random()*6;k.dir=-k.dir}}
   else if(k.st==='walk'){k.x+=k.dir*k.v*dt;const out=k.x<vb.x-40||k.x>vb.x+vb.width+40,edge=k.x<vb.x+10||k.x>vb.x+vb.width-10;if(out){k.gone=true}else if(k.t<=0&&!edge)pick(k)}
   else if(k.st==='sit'){if(k.t<=0)pick(k)}
   else if(k.st==='nap'){if(k.t<=0||(masc&&masc.className.includes('m-'))){k.st='sit';k.t=.5;k.meow=masc&&masc.className.includes('m-')?1.2:0}}
   else if(k.st==='jump'){k.vy+=620*dt;k.y+=k.vy*dt;k.x+=k.v*dt;if(k.vy>0&&k.y>=k.base){k.y=k.base;k.st='sit';k.t=.6+Math.random()*1.5}}
   else if(k.st==='arc'){const a=k.a;a.t+=dt/a.d;const u=Math.min(1,a.t),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
    if(a.next==='top'){const p=deoTop();if(p){a.x1=p.x;a.y1=p.y}}
    k.x=a.x0+(a.x1-a.x0)*e;k.y=a.y0+(a.y1-a.y0)*e-Math.sin(Math.PI*u)*a.h;
    if(u>=1){if(a.next==='top'){k.st='top';k.t=4+Math.random()*5}else if(a.next==='land'){k.st='land';k.base=a.y1;k.y=a.y1;k.t=.18}else{k.st='sit';k.base=a.y1;k.y=a.y1;k.t=.8+Math.random()*1.5}}}
   else if(k.st==='startle'){k.y=k.sy-Math.sin((1-k.t/.12)*Math.PI)*6;if(k.t<=0){k.y=k.sy;jumpTo(k,k.x+k.dir*(110+Math.random()*50),k.kat,.8,'land',38)}}
   else if(k.st==='land'){k.sq=Math.max(0,k.t);if(k.t<=0){k.st='sit';k.t=.6+Math.random()*1.2;k.sq=0}}
   else if(k.st==='top'){const p=deoTop();if(!p||masc.className.includes('m-')){knock()}else{k.x=p.x;k.y=p.y}if(k.t<=0){k.dir=Math.random()<.5?-1:1;jumpTo(k,k.x+k.dir*(80+Math.random()*60),k.kat,.75,'sit')}}
   if(k.st==='sit')k.x=Math.max(vb.x+20,Math.min(vb.x+vb.width-20,k.x));
   if((k.st==='walk'||k.st==='sit'||k.st==='yap'||k.st==='oyun')&&k.y!==k.base)k.y+=(k.base-k.y)*Math.min(1,dt*8);
   const N=k.n,yu=k.st==='walk'||(k.st==='oyun'&&k.kos&&k.pz==='yuru'),air=k.st==='jump'||k.st==='arc'||k.st==='startle',poz=k.st==='yap'||k.st==='oyun'?k.pz:k.st==='nap'?'uyu':k.st==='sit'||k.st==='top'?'otur':'yuru';
   if(poz!==k.poz){k.poz=poz;for(const p of['yuru','otur','uyu','yuvar','kambur'])N[p].style.display=p===poz?'':'none'}
   const tilt=k.st==='arc'&&k.a&&k.a.next!=='top'?(-22+44*Math.min(1,k.a.t)):k.st==='arc'?(-20+26*Math.min(1,k.a.t)):0,sqy=k.st==='land'?1-.2*(k.t/.18):1,hop=(yu?Math.abs(Math.sin(k.ph))*(k.kos?4:1.1):0)+(k.hop||0)+(k.yz==='g'&&poz==='otur'?Math.abs(Math.sin(k.ph*5))*2:0),sal=poz==='yuvar'?Math.sin(k.ph*2.2)*13:k.tit||poz==='kambur'?Math.sin(k.ph*40)*.9:0;
   k.e.setAttribute('transform',`translate(${k.x.toFixed(1)} ${(k.y-hop).toFixed(1)}) rotate(${(tilt*k.dir+sal).toFixed(1)}) scale(${(k.dir*k.s*(2-sqy)).toFixed(3)} ${(k.s*sqy).toFixed(3)})`);
   if(poz==='yuru'){const w=Math.sin(k.ph);[-1,1,1,-1].forEach((q,i)=>N.bac[i].setAttribute('transform',`rotate(${(yu?q*w*(k.kos?33:21):k.vur&&(i===3||i===1)?-50+Math.sin(k.ph*3+i)*34:air?(i%2?-34:36):0).toFixed(1)} 0 -8)`));N.kuy.setAttribute('transform',`rotate(${(Math.sin(k.ph*.5)*9+(air?-26:0)).toFixed(1)} -46 -66)`)}
   else if(poz==='otur')N.kuy2.setAttribute('transform',`rotate(${(Math.sin(k.ph*.8)*7).toFixed(1)} -26 -7)`);
   else if(poz==='yuvar'){N.pt.forEach((x,i)=>x.setAttribute('transform',`rotate(${(Math.sin(k.ph*4+i*1.7)*24).toFixed(1)})`));N.kuy3.setAttribute('transform',`rotate(${(Math.sin(k.ph*3)*12).toFixed(1)} -42 -10)`)}
   else if(poz==='uyu')N.nef.setAttribute('transform',`scale(1 ${(1+Math.sin(k.ph*.9)*.025).toFixed(3)})`);
   if(poz!=='uyu'){const b=yu?Math.sin(k.ph*2)*2:Math.sin(k.ph*.45)*5;N.bas.forEach(x=>x.setAttribute('transform',`rotate(${b.toFixed(1)})`));k.gz-=dt;const kap=k.gz<.13;if(kap!==k.kap){k.kap=kap;N.goz.forEach(x=>x.setAttribute('transform',kap?'scale(1 .12)':''))}if(k.gz<=0)k.gz=2+Math.random()*4}
   N.zz.setAttribute('opacity',poz==='uyu'?(.55+.45*Math.sin(k.ph*1.5)).toFixed(2):0);N.zz.setAttribute('transform',k.dir<0?'scale(-1 1) translate(-54 0)':'');
   {const mir=k.dir<0?'scale(-1 1) ':'';if(k.emT>0){k.emT-=dt;const q=Math.min(1,k.emT*3);N.em.setAttribute('opacity',q.toFixed(2));N.em.setAttribute('transform',`${mir}translate(${(k.dir<0?-1:1)*(poz==='otur'?20:30)} ${(-62-Math.sin(k.ph*3)*2-(1-Math.min(1,k.emT))*6).toFixed(1)}) scale(${(1+Math.sin(k.ph*6)*.08).toFixed(2)})`)}else if(k.emA){k.emA='';N.em.setAttribute('opacity',0)}
    const tz=oyun&&oyun.toz===k;if(tz||k.tzA){k.tzA=tz;N.toz.setAttribute('opacity',tz?(.55+.35*Math.sin(k.ph*9)).toFixed(2):0);if(tz)N.toz.setAttribute('transform',`scale(${(1+.25*Math.sin(k.ph*7)).toFixed(2)})`)}}
   if(k.meow>0)k.meow-=dt;N.mi.setAttribute('opacity',Math.max(0,Math.min(1,k.meow*2)).toFixed(2));N.mi.setAttribute('transform',k.dir<0?'scale(-1 1) translate(-2 0)':'')}
  try{hintTick(now,vb)}catch(e){}
  if(list.some(k=>k.gone)){list=list.filter(k=>{if(k.gone){k.e.remove();return false}return true});schedule()}
  raf=requestAnimationFrame(loop)}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&host&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}});
 function cikar(){const k=list.find(k=>k.st==='sit'||k.st==='walk'),p=yerBul()&&deoTop();if(k&&p){k.dir=p.x>k.x?1:-1;jumpTo(k,p.x,p.y,.8,'top')}}
 function oyna(t){oyunBit();const u=list.slice(0,2);for(const k of u){k.st='sit';k.y=k.base=k.kat}if(u[1])oyunAc(u[0],u[1],t)}
 return{mount,knock,cikar,oyna,yap:(i,...a)=>yap(list[i],...a)}})();
// ---------- ilk ekranın manzarası (manzara.js): her gün başka bir yer ya da kullanıcının seçtiği yer; gündüz · gün batımı · gece İstanbul saatine göre ----------
let sceneMode=DSC.istMode(),sceneId='';
function mnzId(){const L=MANZARA.L;return S.mnz&&L.some(x=>x.id===S.mnz)?S.mnz:L[((dayNo()%L.length)+L.length)%L.length].id}
function sceneSVG(){return MANZARA.ciz(mnzId(),sceneMode)}
// 필름 같은 고운 알갱이: 작은 무늬를 한 번만 만들어 겹침
try{const c=document.createElement('canvas');c.width=c.height=128;const k=c.getContext('2d'),d=k.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const r=Math.random();d.data[i]=d.data[i+1]=d.data[i+2]=r<.5?0:255;d.data[i+3]=Math.abs(r-.5)*22}k.putImageData(d,0,0);document.documentElement.style.setProperty('--gren',`url(${c.toDataURL()})`)}catch(e){}
function sahneKur(){sceneMode=DSC.istMode();sceneId=mnzId();$('scene').innerHTML=sceneSVG();DSC.istFit($('scene'));CATS.mount($('scene'),2,$('mascot'));HAVA.getir(sceneId);MANZARA.gunes($('scene'),sahneKur.id!==sceneId);if(sahneKur.id!==undefined&&(sahneKur.id==='car')!==(sceneId==='car'))petFit();sahneKur.id=sceneId}
sahneKur();
setInterval(()=>{if(DSC.istMode()!==sceneMode||mnzId()!==sceneId)sahneKur();else MANZARA.gunes($('scene'))},60000);
function mnzAc(){{const h=$('mnzHv'),y=HAVA.yazi(S.lang==='ko');h.hidden=!y;if(y){h.textContent=y;const k=document.createElement('small');k.textContent=S.lang==='ko'?'날씨 자료: MET Norway (CC BY 4.0)':'Hava verisi: MET Norway (CC BY 4.0)';h.append(k)}}
 const m=$('mMnz'),sec=S.mnz||'oto',md=DSC.istMode();
 $('mnzH').textContent=L2('Manzara seç','풍경 고르기');$('mnzX').textContent=L2('Kapat','닫기');$('mnzL').innerHTML=[{id:'oto',tr:'Her gün değişsin',ko:'날마다 바뀌기'}].concat(MANZARA.L).map(x=>`<button type="button" class="mnzb${x.id===sec?' on':''}" data-mnz="${x.id}" aria-pressed="${x.id===sec}"><span class="mnzr">${x.id==='oto'?`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 25a14 14 0 0 1 25-8.5M38 23a14 14 0 0 1-25 8.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M36 8v10H26M12 40V30h10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`:MANZARA.ciz(x.id,md).replace('viewBox="0 0 1000 700"','viewBox="280 270 440 360"').replace(/id="([\w-]+)"/g,'id="z$1"').replace(/url\(#([\w-]+)\)/g,'url(#z$1)').replace(/href="#/g,'href="#z')}</span><b>${L2(x.tr,x.ko)}</b>${x.zh?`<small lang="zh-CN" class="mnzz">${x.zh}</small>`:''}</button>`).join('');m.hidden=false}
$('bMnz').addEventListener('click',()=>{$('bSetX').click();setTab('home');mnzAc()});
$('mMnz').addEventListener('click',e=>{const b=e.target.closest('[data-mnz]');if(b){if(b.dataset.mnz==='oto')delete S.mnz;else S.mnz=b.dataset.mnz;save();sahneKur();try{renderSeason&&renderSeason()}catch(x){}}if(b||e.target===e.currentTarget||e.target.closest('#mnzX')){$('mMnz').hidden=true;$('mnzL').innerHTML=''}});

// ---------- ana sayfa ----------
const curLevel=()=>lvById(S.lv);
function pool(){const L=curLevel();return S.unit==='all'?L.words:(L.units.find(u=>u.key===S.unit)||{words:L.words}).words}
// ---------- alt sekmeler (Ana sayfa · Kelime · Yazma · Dil bilgisi · Daha fazla) ----------
let HTAB='home';
const HSUB={words:'hsk',write:'learn',gram:'learn'},HKB=[['듣기','听力','대화와 짧은 글을 듣고 풀어요','<path d="M5 14v-2a7 7 0 0 1 14 0v2"/><rect x="3.500" y="13.500" width="4" height="6.500" rx="1.800"/><rect x="16.500" y="13.500" width="4" height="6.500" rx="1.800"/>'],['독해','阅读','문장과 글을 읽고 풀어요','<path d="M12 6.500C10 4.800 7 4.300 3.500 4.800V18.500C7 18 10 18.500 12 20.200C14 18.500 17 18 20.500 18.500V4.800C17 4.300 14 4.800 12 6.500zM12 6.500V20"/>'],['쓰기','书写','문장을 만들고 글로 써요','<path d="M4 20l1-4.500L15.500 5a2.100 2.100 0 0 1 3 0l.5.5a2.100 2.100 0 0 1 0 3L8.500 19zM13.500 7l3.500 3.500"/>'],['말하기','口语','듣고 따라 하고 내 말로 답해요','<rect x="8.500" y="3" width="7" height="11.500" rx="3.500"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500V21"/>']],SPEC=['SOKDAM','GWAN','SAJA','ONO','HANJA'],LGRP=id=>'words';// 배우기 안쪽 화면, 특별 낱말
function setTab(t){$('home').classList.toggle('tam',t==='home');if(t==='home'&&wBekle&&Date.now()-wBekle<6e5){wBekle=0;setTimeout(waterCheer,350)}HTAB=t;document.querySelectorAll('#home .hpanel').forEach(p=>p.hidden=p.dataset.hp!==t);
 {const c=$('cheer');if(c){if(t!=='home')c.classList.remove('show');else requestAnimationFrame(()=>{if(c.classList.contains('show'))c.style.bottom=cheerB()+'px';try{renderHmBtn();renderScrollBtn()}catch(e){}})}}
 const sub=HSUB[t];$('home').classList.toggle('sub',!!sub);$('tabBack').hidden=!sub;
 document.querySelectorAll('#tabBar [data-tab]').forEach((b,i)=>{const on=b.dataset.tab===(sub||t);b.classList.toggle('on',on);if(on){b.setAttribute('aria-current','page');$('tabBar').style.setProperty('--ti',i)}else b.removeAttribute('aria-current')});$('tabBar').classList.toggle('yok',t==='more');{const m=$('hMenu');m.classList.toggle('on',t==='more');m.setAttribute('aria-expanded',t==='more');m.setAttribute('aria-label',t==='more'?'메뉴 닫기':'메뉴')}renderTab(t)}
$('tabBar').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;$('tabBar').querySelectorAll('.go').forEach(x=>x.classList.remove('go'));void b.offsetWidth;b.classList.add('go')});
$('tabBack').onclick=()=>{if(HTAB==='words')S.hskL=S.lv;setTab(HSUB[HTAB]||'home')};
// 메뉴는 오른쪽 위 단추. 다시 누르면 보던 탭으로
let hmDon='home';$('hMenu').onclick=()=>{if(HTAB==='more')setTab(hmDon);else{hmDon=HTAB;setTab('more')}};
function renderTab(t){const ko=S.lang==='ko',grp=LGRP(S.lv);
 const lb={home:L2('Ana sayfa','홈'),learn:L2('Öğren','배우기'),hsk:'HSK',tsc:'TSC',play:L2('Oyunlar','게임'),more:L2('Menü','메뉴')},st={words:grp==='spec'?L2('Atasözü, Deyim ve Yansıma Sözcükler','속담·관용구·의성어'):grp==='hanja'?L2('Hanca','한자'):L2('Kelime','단어'),write:L2('Yazma','쓰기'),gram:L2('Dil bilgisi','문법')};
 document.querySelectorAll('#tabBar [data-tab]').forEach(b=>b.querySelector('span').textContent=lb[b.dataset.tab]);if(st[t])$('tabBackT').textContent=st[t];
 try{const n=dqDone()&&hmDone();document.querySelector('#tabBar [data-tab=play]').classList.toggle('dot',!n);$('hMenu').classList.toggle('dot',$('bMsg').classList.contains('dot'))}catch(e){}
 if(t==='home'){try{ONB.card()}catch(e){}const L=curLevel(),nm=ko&&L.nameKo?L.nameKo:L.name;$('hCont').innerHTML=`<span class="hci">▶</span><span><b>${esc(L2('Devam et','이어서 공부'))}</b><small>${esc(nm)} · ${esc(t2quiz())}</small></span><span class="arr">›</span>`}
 if(t==='words')$('hpWordsH').textContent=st.words;
 if(t==='write'){yzTopics($('tabWrite'),()=>renderTab('write'))}
 if(t==='gram'){$('tabGram').innerHTML=grTab();$('tabGram').querySelectorAll('[data-gr]').forEach(b=>b.onclick=()=>grOpen(b.dataset.gr));$('tabGram').querySelectorAll('.grgrp>.grsec').forEach(b=>b.onclick=()=>{const d=b.parentNode,o=!d.classList.contains('open');d.classList.toggle('open',o);b.setAttribute('aria-expanded',o);GR_OPEN[d.dataset.grg]=o})}
 // 한 기능은 한 곳에만: 배우기 / 게임 / 메뉴. 모두 그림 + 이름 + 한 줄 설명
 const it=(id,i,b,s,tag)=>`<button class="mitem" type="button" data-mo="${id}"><span class="mi">${i}</span><span><b>${b}</b><small>${esc(s)}</small></span>${tag?`<span class="tag">${tag}</span>`:'<span class="arr">›</span>'}</button>`,hd=(b,s)=>`<h2 class="hph">${b}</h2>${s?`<p class="hsub">${s}</p>`:''}`,sec=x=>`<p class="msec">${x}</p>`,ls=x=>`<div class="mlist">${x}</div>`,ok=d=>d?L2('Bugün tamam ✓','오늘 완료 ✓'):L2('Bugün yeni','오늘 새 문제');
 let el=null;
 if(t==='learn'){el=$('tabLearn');el.innerHTML=hd(lb.learn,L2('Ne çalışmak istersin?','무엇을 공부할까요?'))+ls(
   it('py','<span lang="zh-Latn">ā</span>','병음과 성조','소리부터 가볍게. 처음이라면 여기부터')
  +it('ton','<span lang="zh-Latn">ǎ</span>','성조 표기법','부호는 어느 글자 위에? 그림 한 장으로')
  +it('cok','<span lang="zh-CN">得</span>','발음 사전','소리가 여러 개인 글자. 꼭 알기 '+(window.DUOYIN||[]).length+'개')
  +it('gram','🧩','문법','자료를 준비하고 있어요','준비 중')
  +it('write','✏','쓰기','한자 쓰기를 준비하고 있어요','준비 중'))}
 if(t==='tsc')TSCL.panel($('tabTsc'));
 // HSK: 급수 고르기 → 듣기·독해·쓰기·말하기 (문제가 준비되면 여기에 이음)
 if(t==='hsk'){const n=LEVELS.some(l=>l.id===S.hskL)?S.hskL:LEVELS.some(l=>l.id===S.lv)?S.lv:LEVELS[0].id,L=LEVELS.find(l=>l.id===n),k6=S.hskL==='HSK6'&&!LEVELS.some(l=>l.id==='HSK6'),k=k6?'6':n.slice(3),e=$('tabHsk'),bl=HKB.filter(b=>b[0]!=='말하기'||+k>2);// 말하기 시험은 3급부터
  const sn='twbm'.includes(S.hskT||'t')?S.hskT||'t':'t',v=HSKL.var(k);TSCL.kit.css();HSKL.css();
  const sec4=p=>`<div class="hkh"><p>${p}</p><div class="hklv">${LEVELS.map(l=>`<button type="button" data-hk="${l.id}" aria-pressed="${!k6&&l.id===n}">${l.id.slice(3)}급</button>`).join('')}${LEVELS.some(l=>l.id==='HSK6')?'':`<button type="button" class="kl" data-hk="HSK6" aria-pressed="${k6}" aria-label="6급 잠김">6급<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/></svg></button>`}</div></div>`;// 6급 단어는 검수가 끝날 때까지 잠금 (자료는 저장소 밖)
  e.innerHTML=SNV.sekme(sn)+(sn==='t'?SNV.hsk():sn==='w'?sec4('급수를 고르고, 단어를 짝꿍어휘와 함께 익혀요.')+(k6?`<div class="hkw kl"><span class="hi" lang="zh-CN">字</span><span class="tx"><b>6급 단어 <i lang="zh-CN">词汇</i></b><small>단어 1,800개와 짝꿍어휘 5,400개</small></span><span class="ks">유료</span></div><p class="hkn">지금 단어를 하나하나 다시 살펴보고 있어요. 다 살펴본 뒤 유료로 열어요. 1~5급 단어 3,600개는 지금 무료로 볼 수 있어요.</p>`:`<button class="hkw" type="button" data-hkw="1"><span class="hi" lang="zh-CN">字</span><span class="tx"><b>${k}급 단어 <i lang="zh-CN">词汇</i></b><small>단어 ${L.words.length.toLocaleString()}개와 짝꿍어휘 · 익힘 ${L.words.filter(w=>status(w)==='ok').length.toLocaleString()}개</small></span><span class="arr">›</span></button>`)
   :sn==='b'?sec4(v?'부분을 골라 연습하면 바로 풀이가 나와요.':`${k}급 연습은 곧 만나요. 4급은 지금 풀 수 있어요.`)+`<div class="hkg">${bl.map((b,i)=>{const c=v?HSKL.kart('LRWS'[i]):0,g=c?'button type="button" data-hx="'+'LRWS'[i]+'"':'div';return`<${g}><svg viewBox="0 0 24 24" aria-hidden="true">${b[3]}</svg><b>${b[0]} <i lang="zh-CN">${b[1]}</i></b><small>${b[2]}</small><em${c?' class="ac"':''}>${c?`${c[1]}/${c[0]}`:'곧 만나요'}</em></${c?'button':'div'}>`}).join('')}</div>`
   :sec4(v?'시험과 같은 시간으로 풀고, 틀린 문제는 다시 만나요.':`${k}급 모의시험은 곧 만나요. 4급은 지금 볼 수 있어요.`)+(v?HSKL.sekme(+k):''));
  e.onclick=ev=>{let h;if(h=ev.target.closest('[data-hx]')){HSKL.alan(+k,h.dataset.hx);return}if(h=ev.target.closest('[data-hm]')){HSKL.mok(+k,+h.dataset.hm);return}if(h=ev.target.closest('[data-sn]')){S.hskT=h.dataset.sn;save();renderTab('hsk');return}const b=ev.target.closest('[data-hk]');if(b){S.hskL=b.dataset.hk;save();renderTab('hsk');return}if(ev.target.closest('[data-hkw]')){S.lv=n;S.unit='all';save();HTAB='words';renderHome()}}}
 if(t==='play'){el=$('tabPlay');let d1=false,d2=false;try{d1=dqDone();d2=hmDone()}catch(e){}el.innerHTML=hd(lb.play,L2('Oynayarak öğren','놀면서 배워요'))+ls(
   it('hman','🎈',L2("Deongi'yi Kurtar",'풍선 탄 덩이'),L2('Harfleri tahmin et, günün kelimesini bul','병음 글자를 맞혀서 오늘의 단어 찾기'),ok(d2))
  +it('djump','<img src="data:image/webp;base64,UklGRmoTAABXRUJQVlA4WAoAAAAQAAAAagAAbQAAQUxQSBUJAAAB8Ibtv+nG//8911pbSXa4m8ZJwyJTT1O9X6+xbVsv27Zt27Y9npeNsVGNi2m6bjTY3Svv+xExAaBdRDieIwj+DxLJku92OxWjSHIdEmwF5UOnzBjXGA/YJJzTkGCPz37lv+bWfWvumVkVMPO5jFNKL95LU+9/alxRnpC7kBxd1Ewz/OO0coeIcpXgGrSKZtx0aUW+gLLAHC8IAoeZQ8aiK5OZ0bYLShUuE8wbrA5voMDntOl5xBbnGLCWZrtnQdSI0yDB5I71HznnjLMWjK2JOPSEKV1oRXtWdPVQvw6jXpzsjo+87P2Nhzu7jm7/5IL6AiNhiFOqn6DZ99xdF1BMBpGXlNjgm/5O0rQn3h0RlDEznKVo4i8q0B2nj6ovKyzwBqsWr+yhGX8xyCMygkR7yaRXO9Sg/274/OWbF48ed81emu0DpRbMBNZ7qk79lfbh4XXvHqVZbx/t5lggxkDjzU1U611nh6QUiEgC1gwxhYe+0EW1/1CJnII3lDhErBHOEh3/CWXxnSozAgBicp2fsInaIObYxDWUya8TNgyA9P76H8+N2jgtYGN0wirK5sp6hSBi8NXeQjeMLbYJuM+wHBz5NWX02zqF42RP4vImSt8eG7WJuI+QzjfgLcrqFzU2To5Mf+kIpZT+dFEij1cNYwwAgiPxSA8zr1VaOGXAE0005aqlQUEtTuc2cIhYSy86Spm9t8SIBUt46kdJSrddVu3QE5WI0TvTYxTk8MytlNnkJWEdwpJSNOoDeuCM/h6ZQ+oQOTD485MCivekjyi7zTN9AgDiLIXTmh+ucksYVEW8Kdj4SPL+/5XXXdPF0A8D8wkAAK+EHxrl0iNQlzO4Gm47Rg/fPn35Jsrwo6Um1AtJ1gFBmYC6SCo5d2U3pbT7x7WU4bZ5BRL05vQWryJhtXSxqU+1UEoP/dLB0huJPAIAWKf4IxG/IiF1gOgcleftpfuf+IYyvHNaUIcAsN5TvfSe22aVuXRIHUT03upr2x+8sYmh1oviVgIAoqvhheOUtt1Vnc+rA4B0nobXF71I2ezo6mpdc1qpXQAAbC65l/Y+cUnEgFQCbPDOmfsXI7ufvGpuQ1gREADwruEbU9C1CStWCzhb3aWdjHQ/MSbuMHDQWxc+vSPVjqF2ohrJS7xBWd04NSxj6I3M5Q/T1P8O7gPePWYTM/SecksqzjloXZpPaqxINV3knC52No7ziSn0kWVH0twel1VD5vKnKcO3xs0IAIit/zM09ZHFQQnUJvYB61j6cYiLBwCpYOr2NBsGOohqvG/afpa6zo3qERBb9YM07b2lJpQVQqmkyPknWKJv1SgE6cOzdqVpnRuUIHMs6I2yxPWS4/dQpndN8omiq/F1mvaDOjvJjDd5ov2KA3kSBmypfoet5JVFlrzyy9rTtJ8ZM6CMiCUy5t73Xzy90i0BzjtpPVv0nfpQfN4Wmvabk50cABBe5BAAIH1w1r+U0vZH++fznHP0RsY2zxwwZS1Ne/SMmIwAeGMgahYAgNgSX9PeXRcWmyTv9CbG2m8+/Sua/s06Bw/A24KLLw7niwg455S2FPTnkX5zwaKjjNGv1tP022eE9AiIMTB8w7apETMHvGdpR6rkndXe2FmdrHXQ9F1Xl1kJID52+m+Ubru8QkKca/rBVHTPwsqqy5OsZfp6o0sAAN6/cCWlv50VE4EodV+lod9MGn4LzZlrRwX1CACI0T/g23/HhMwcIEPszONp6MtLHs0ZG2fFTBh689bA/PMLFAEBcI6G99N1vvp2rti2rMTKQUrEy76QSQAAQIbw3D1paPs/Pblh+4pShYe0iPACQb2AKBW3JdPQntzw55LSPB7UFb0DP02XG7+bVqLwoDKSI1P+yh1Na28dFLHyoDqxlpzalDPemlzmlgn0IW+vuPRQrri/Jl/A0KeCs/rawzniipge+hhJruorW3JCx+kFYl8BkpyV52zLBU0zvHyfARLz+81dkwP+Ge4kfQcg2GIjnz7M3Od1NqwFIKZA7fl/sPZYqRFpArDOWbV0G1vdF0R0oFXBffJHbO2d6uU1g4zx29j6ptFONANScNFhpu7pZ0La4ZxDfmHp8KKgBNpFloqnWVo/0EE0BPrIGe0M3V1qQlriXcN+Z6d5dkAELWNL+SPsfFCbRzQFuuD8Vlbaz4oaQNucveFTVlae7OQ0huTC8zrZ6LyoyIg0Bpxr0Fo2vhvo4kHryFh8eTcL7ecUGZHmgHcPWc/Ch40OHrSPjMWXdGnvwPyIATEAvGvAl5rruadS4YBFJMeWtWntuyE+Edjk7DVPaWzn3JgRMYJ0gbF/aOr45WUKB6xic8l5xzTU81itUwB2eUfiKQ29O8ivQwwhXWD4Ss18NzokY2AZG2OzNmlk/aSoiQDbnK3fGS2aWDWp0CoKkl6vl3jMCvD2isvbNPDF+KJ8a54nGCuKFThNAmIEREfVpU191f3KyBJ/oLh+6jk33XvH2SOKHRJiBInOijM39U3TbQPjsdLhV369P0kpTW68tsohMAJItMdnr+yLtcsTxfH/XfJTkqY9cWORCTMCSMgrm/5ii1r/3TKsX7R03BudNNOtw/IJK0AsxWNv+L5Tlc33jy8L+OLT1tPMOxZ6BFaQ3j/w6Raq4pH1t44v99ts4Qk/0SzbF7HD2ROv0Cy7jjf98+l9SwfGfVZJcja8R7PdPsrJsSIFzurOZu8LF01qiAcdJhEjffi8rqxerrBgVgyFz9Csf16c8JgkggCwpepjmu2u6QU6YFUuUoG+mLBz0Bvbh2zM5thl/ayEGSl0eU92bTO9QgpiH7kzi+M3VzsEYJZ3Dfs7O3pTSJcC2+p+ymzPlf1dEmIHGQvPPZTdgxF9CiTHrktm0PHx3FKnhIBh3l5+ZUs2PRcGpBTAO/rf35aq6ZNzGsM2EQHLSHSWn/ZzFj8OdHCpkM5VPvfBT39c++YNM+tiDgMBxpFoLxp577/dGfw4MyyjVIAkm7+4prG+stBvN/AImEe8yVc2+pI3ftl76PiRvatvHxaxcJAeEVG2KjazQSAIciKWLJ5o5eAJ85cvnNBQ5DZykDlCGCPIoZjXW+wun8/rUowChpyPCMcLAkcQsAwAVlA4IC4KAADwLACdASprAG4APmEokEWkIqGU7EZ4QAYEswBmKwsuPz2/EecXan83xHp4+0yc95gvOg8xvnIemLeXPQA6V/+94DH+EH6S+Sf+I+nT2F8hnwbO7zh1pfvB+84ieAF+P/0beDQAfWz/heHjqfK3tAD+a+Zt9Tee76s9gz9aetD+6ns3t7duD6zyhsvaEvYszRWRcJYhpJmODZVHKms1WTFRefq98Kdm2/OVjj41GdLanfJb3hwkQmGhuJldRnODv49Oa6TrEUBSpxOOMy1UL0Ph86n6hzxxUCiIwoAdOfl5dMrJeS2bVlZJQsFCyP6iDfg4djQpt4cQyRHvh/+MtX8i865ytU7ntT7nsoKTxu1rI//0l09ejVBanlcemAmrk8YVayBxQkrauI1Gvytb9tpgWNCsfr8TGzO3yO9mn37pxqSoamkq8P3mnuJJY54oSNOFkEZg11ocor5enWzCQ7W7KwMODSPWj2Uw4bbOQTEEAAD+/qU20f5rC61ux/rjM0FJy5bpm3E1WIO/zfX64ZB3Cyp5nJblB8eTvpPhY/nWeiHcipXUNLnAcDf2FnAOfkj03Zyj7mJylG954PprS2qvcSb3VwL7PaP+t8lRNeKtIPrCzZ/9/7UzRUqDsPltBb44i9TP6Lp/pRtJ4JV4LVrJ7x2Sa0KBpN77bw+0BF1r8YetfxADdD+e8mZZMvwLNjAPnw+jRtpK2tZkbevpqlX86iQiQ7JQ01TMuINyXnJZd8X26hJCZ+6BpK+6BrTsXanfs16Cc0TA9bYONf9rQXO1sxbr/o8H402ju6l4Bf4Zs/vfpI46XQ75AMPOqYFNImAk6rGIvRbrxB1Gf4jjq1HF7VaDX2QUaYD30/oQ/yIpsiyJtKQlArwuOufxuim0+Kl06T6M0KuTkFks+ZiYtPo8AGBzda9+v/Fvk//Zn8lXV/zpjb+nFJGlkM8H0JAbnGrzCbMn/8PPv1GRtADviX5aF1ixeusuCgD+T7cO/y1/gTXxoQqhrAVqb3qiZvRHqBh1MVgipTrvg7Gydok2gshPhXStMNGRTySvBIigTs3HhLqQ3BQj9tEm4i+tMWEqT8Nxva/yvygx7z2K8et401QTNM0G0VL81qhMzbkbfkdT/w6bq6WOJs3ZPcGIU/KX5/KaMSb1mBTC1+QIcX0HnAIP2RfqxlvAeNkfLZHv49hMpjabEy99QKPfBmsJRXoVCoe5N0CgjK52P4xhXCr1ImKnDP6ekW+5XvTg4UaM6jDXnFZorAuvGk6cv976uR+8rS//9AxPcSOyri79m+5wAwzjpRlLbsZtxyWYrxBjkKSuBKu8FKMoVhy4iL7txNEw4DnH0RtX1/xbhTGQKd6fV8ejsySTn7Ank7dn2F7dfMFucJaF7nWgsbVxuvtmzFDfvYfRzHIewFrPsPT5iUZpPSxI+3+lHzP62P+VYq9H+/ZgvhqiqxLEx/HY4AXzns9udd8Uf49SzMINNvO/2+HBHM2olBMAfMsxNJ3vQp0HDB7x6kmPtVHsoFyCwbj/bV4TAT987AMOagzIdZ/oZ2lyqx0QErGAF1cskXU+EvSkjYiEU6IYlZZvx2by/hdZ0Cds+Ie/hs7MtzabOh9/7GbkzieWOza7xbcnjX+1W5c+MiP+JWe6aB4KP1dzvl8hcnS5YGnpEmlVnqGBEMtIb6LAh1+xazTNCv7YNyoPLqmeYoG+yI/HV6ZghgsTbt2egpAnKqIJ1M+9jptco7p+80/Kx5y+CUTwLUQh+oYhA9nqQgt9Al+mhf+4wR0tWrVIlH0/Xm93iJeeO/P8Sfa7WYMeHu4W0/aSxUjZd0qupNxLusMp2TnpG72piNJrEFOTa5KS+HF0aEs0Af8psNoZefYdNg+HuT9WdO3N7uC+RdL+Uu3tgQ4zfIlBzgf+hmXn3bWtCjlyOQ2XtP1sliE3E/Pz3QkkrHJs2cyMSOywTd74jMZjMJccdKk12un6HeB3maSjcHzDGqQDhrNpHzYoSHeYbyM0ZLZM6rXmbZNCNGlKBQxzJ89N7le7pgAE7DS75pHnYAWjX47Q1dnfgSP8Ij0J2VMAMMUqjeGbURsKisu717fLX2VlB2Sip08A8UtT7v+m4evKzSokUF94G2v3sRXzF+eAoBhKyeAbyiz8DdKeX2ui8YYbkDGYYp3c8ptqBfGtmArsMiXRldXjMgCcN+7UEzQ6IyTdrOX5DSlduBt0+Vjry4iheZ3Bg6e0na8s8SWqduKnnyYEWbUwa9gnFIVXx+gnqmz4sk47d5P+KTIEDY6Q/vq3a2+iOVxnt3EJ3YW6hh1Jbf8f3B4cbSRC9eBU1kMV29CtX8KDYNwg+43fioQDmuVpjqBz6vfOmvv7AzVhPFPEVJYCFBaGN/EulcmrYW0CItKNmLXWhuJ0D7xhDY3wnBfP9JBZM3qa621tqdsT5hGKB8YZM9tyfTcmCI9/cFbFkgdDFnM6Jc53PeUq4NMn0B1m2sf1tG5R7KWW6TGytXBHOYuGjpqvePJYbk3d5ihT5jhRthQvFv0TEgNKLqvjJzianS4kKVfd58zo5Fku1MzmoGuT4GjJTKQ0M3BMaRY71xcjrW/kBN/HDN/6lj//3yn//va3//97wV4oOG7+bdtJucxPZyXj2qdgG5myM5PoQrzC45Bcp1M+j5B4x0m4iv/ZZC3Ui0HdfmQ0xx/ut+Rh4Kp88Q4/9P3gIW7d64cfwtyj/QiDcdYlPUhChbfoAmPCZbt3Klu8EhpopobYJm71FvsFF9n/SnP/3Levn2ppBvpJZjLELUMdD6olmMFUyQ+LDdiCA7wrci0pdgurCce1T5o5f2CRkH2DcKF4OTpk9zPv9nB1e4Hu/I7mSpX45XPYHWo5CEkPgwAAH/NS8Ef3rc+nqQVCsLTvXYf24hvpMiKdGxNvIZXPGO0bm0GDXIzA94h4Xq4qC1q54MMr8iOCdAgPhwm3aAj9O4ZfbpemWESX2jZX/q1gykXD6bQLURjNCBi6qf93YSH/8NVkvgeagau5myXC2un4f5nxY7OhhqXubyZqvdk6ibAHdQFXg5HSaEKM2Qh48L4wO1aiDTfEt0Ldk6Zg9zODQ7H/6wWiBolPGv2rjZimHxX8Kr4rS14kPin2mKXHwXtZ1kzxC06yeC1IFXPZjUiqoHFGPoAQQmtee9wuQIPlfL4bMMQUaGuk2cTGdmOyqxvWNFeHpAbDF9oYVNNJOT5aaPIldjeTho/h1APwPZFvT3c2BnD3Y/jK3R76hbQA9MIjn/r+7+KncWwq5jXxPmpXl4wzB3OHKA1MPrnfowW3SlWj7OBBCrJICp4xzovRrNemZUlN9lj+6O2x4aAlMTd53ls9t/mULYQ2b/W0SyjRp8TSB1/e/r8kKNGT8Hjt59AvM4mBh5lvPYnlRkNzljglpQY4zcYi8cuhOaVLDtcRoL1xAXMql9X5lRTKiSyYMfPt5WLdWDB4PblcF9+2qI99QAAAAA==" alt="" width="34" height="33" decoding="sync">',L2('Zıpla Deongi','덩이점프'),L2('İstanbul göklerine zıpla, kelimelerle yolu aç','북경 하늘로 점프! HSK 단어로 길 열기'),(S.dj&&S.dj.b)?S.dj.b+' m':L2('Yeni','새 게임'))
  +it('daily','📜',L2('Günün sorusu','오늘의 문제'),L2('Kore ve Türkiye üzerine her gün bir soru','북경과 중국 문화에 관한 문제가 매일 하나'),ok(d1))
  +it('cat','<svg viewBox="0 0 44 42" width="30" height="29"><g fill="#35b09a" stroke="#145c52" stroke-width="1.3"><circle cx="8" cy="12" r="5.500"/><circle cx="5" cy="22" r="5.500"/><circle cx="9" cy="32" r="5.500"/><circle cx="18" cy="37" r="5"/><circle cx="28" cy="37" r="5"/><circle cx="36" cy="31" r="5.500"/><circle cx="39" cy="21" r="5.500"/><circle cx="35" cy="11" r="5.500"/><circle cx="26" cy="6" r="5"/><circle cx="16" cy="6" r="5"/></g><ellipse cx="22" cy="22" rx="14.500" ry="13.500" fill="#ffcf58" stroke="#6e3d12" stroke-width="1.4"/><circle cx="22" cy="10" r="4" fill="#35b09a" stroke="#145c52" stroke-width="1.2"/><ellipse cx="18.500" cy="28" rx="5" ry="4" fill="#fff4d6"/><ellipse cx="25.500" cy="28" rx="5" ry="4" fill="#fff4d6"/><ellipse cx="15.500" cy="21" rx="2.300" ry="2.900" fill="#2b1a10"/><ellipse cx="28.500" cy="21" rx="2.300" ry="2.900" fill="#2b1a10"/><circle cx="16.300" cy="20" r=".8" fill="#fff"/><circle cx="29.300" cy="20" r=".8" fill="#fff"/><path d="M19.500 24.500Q22 23 24.500 24.500Q24 27 22 27T19.500 24.500Z" fill="#d9453a"/><path d="M22 27Q20.500 30.500 17.500 29M22 27Q23.500 30.500 26.500 29" fill="none" stroke="#7a3e18" stroke-width="1.200" stroke-linecap="round"/><path d="M12.500 16Q15.500 14 18 15.700M26 15.700Q28.500 14 31.500 16" fill="none" stroke="#e8432f" stroke-width="1.700" stroke-linecap="round"/></svg>',L2('Çatı Kedisi','지붕 사자'),L2('Çatıdan çatıya atla, doğru anlamı seç','지붕을 달리며 알맞은 뜻 고르기'),crFree()?L2('Bugün ücretsiz','오늘 무료'):''))}
 if(t==='more'){el=$('tabMore');el.innerHTML=hd(lb.more)+''
  +sec(L2('Benim çalışmam','내 공부'))+ls(it('prog','📊',L2('İlerleme','진도표'),L2('Hangi seviyede ne kadar öğrendin','단계마다 얼마나 익혔는지'))
   +it('jr','✍',L2('Günlüğüm','학습 일기'),L2('Her gün ne çalıştığın takvimde','날마다 공부한 것을 달력으로'))
   +it('book','📖',L2('Bitki rehberi','식물 도감'),L2("Deongi'nin büyüme yolu",'덩이의 성장 기록')))
  +sec(L2('Uygulama','앱'))+ls(it('msg','✉️',L2('Duyurular','공지'),L2('Yenilikler ve haberler','업데이트와 소식'),$('bMsg').classList.contains('dot')?L2('Yeni','새 글'):'')
   +it('replay','▶',L2('Tekrar izle','다시 보기'),L2('Hikâye, tanıtım, Hangıl dersi','덩이 이야기와 앱 소개'))
   +it('set','⚙️',L2('Ayarlar','설정'),L2('Ses, bildirim, hesap ve yedek','소리, 알림, 계정, 백업')))}
 if(el)el.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{const m=b.dataset.mo,click=id=>{const x=$(id);if(x)x.click()},lv=x=>{S.lv=x;S.unit='all';save();HTAB='words';renderHome()};
  if(m==='hman')hmEnter();else if(m==='djump')djEnter();else if(m==='cat')crEnter();else if(m==='daily')openScroll();else if(m==='py')PYL.open();else if(m==='ton')PRX.yaz();else if(m==='cok')PRX.sozluk();else if(m==='gram'||m==='write')openSoon2(m);
  else if(m==='words'||m==='spec'||m==='hanja'){if(grp===m){setTab('words');return}if(grp==='words')S.lvW=S.lv;const ok=x=>LEVELS.some(L=>L.id===x);
   lv(m==='hanja'?'HANJA':m==='spec'?SPEC.find(ok):S.lvW&&ok(S.lvW)&&LGRP(S.lvW)==='words'?S.lvW:LEVELS[0].id)}
  else if(m==='prog')click('bProg');else if(m==='book')click('bBook');else if(m==='msg')click('bMsg');else if(m==='set')click('bSet');else if(m==='replay')openReplay();else if(m==='jr')JR.open();else if(m==='cp')CP.open()})}
function LVN(n){return L2('Level ','레벨 ')+n}
function t2quiz(){return L2('Test','테스트')}
document.querySelectorAll('#tabBar [data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
$('hCont').onclick=()=>$('bStart').click();
// yılbaşı süsü: 24–25 Aralık Noel, 26 Aralık – 2 Ocak yeni yıl; tarih geçince kendiliğinden kalkar (?season=xmas|ny ile denenir)
function seasonNow(){try{const q=new URLSearchParams(location.search).get('season');if(q==='xmas'||q==='ny')return q}catch(e){}const d=new Date(),m=d.getMonth(),n=d.getDate();return m===11&&(n===24||n===25)?'':(m===11&&n>25)||(m===0&&n<3)?'ny':''}
let seaDone='',seaSaid=false;
function renderSeason(){const k=seasonNow();if(k===seaDone)return;seaDone=k;seaSaid=false} // 트리·전구·눈 장식은 뺌(사용자 결정). 새해 인사말만 남음
const SEA_SAY={xmas:['메리 크리스마스!','Mutlu Noeller!','excited'],ny:['새해 복 많이 받으세요! 🎉','Mutlu yıllar!','excited']};
function renderHome(){try{renderSeason()}catch(e){}try{npShow(npCur);renderNameTag()}catch(e){}try{ONB.card()}catch(e){}
 const L=S.level,b=xpStart(L+1);let a=xpStart(L);if(S.xp<a)a=xpStart(levelOf(S.xp));
 $('mascot').innerHTML=art(S.lvF||S.level);petFit();if(S.lvF)evBak(700);
 $('cName').textContent=PN();
 $('cLv').textContent=LVN(S.lvF||L);
 $('xpText').parentNode.title=growthName()+' · '+t('nextGoal',L);
 $('xpText').textContent=t('xpLeft',Math.max(0,S.xp-a),b-a);
 $('xpBar').style.width=Math.max(0,Math.min(100,(S.xp-a)/(b-a)*100))+'%';
 $('xpText').className=(S.xp-a)/(b-a)>=.48?'ic':'';
 const lw=curLevel().words,ln=lw.filter(w=>status(w)==='ok').length;
 $('progSmall').textContent=`${S.lang==='ko'&&curLevel().nameKo?curLevel().nameKo:curLevel().name} · ${ln} / ${lw.length}`;
 $('progBar').style.width=(ln/lw.length*100)+'%';
 $('selLv').innerHTML=LEVELS.map(L=>`<option value="${esc(L.id)}"${L.id===S.lv?' selected':''}>${esc(S.lang==='ko'&&L.nameKo?L.nameKo:L.name)} · ${L.words.length}</option>`).join('');
 const units=curLevel().units;if(S.unit!=='all'&&!units.some(u=>u.key===S.unit))S.unit='all';
 $('selUnit').innerHTML=`<option value="all">${esc(t('allUnits'))}</option>`+units.map(u=>`<option value="${esc(u.key)}"${u.key===S.unit?' selected':''}>${esc(t('unitN',u.key))} · ${u.words.length}</option>`).join('')+(curLevel().trial?`<option disabled>🔒 ${esc(L2('Tam paket yakında','전체 버전은 곧 공개'))}${curLevel().full?` · +${curLevel().full-curLevel().words.length}`:''}</option>`:'');
 {const g=$('lvGrid');if(g){const ko=S.lang==='ko',tag={SAJA:'🆓',SOKDAM:'🆓',GWAN:'🆓',ONO:'🆓'};
  g.innerHTML=LEVELS.filter(L=>LGRP(L.id)===LGRP(S.lv)).map(L=>{const n=L.words.filter(w=>status(w)==='ok').length,nm=ko&&L.nameKo?L.nameKo:L.name;
   const sn=(L.trial||L.prem)?({SAJA:ko?'사자성어':'Dörtlü deyimler',SOKDAM:ko?'속담':'Atasözleri',GWAN:ko?'관용구':'Deyimler',ONO:ko?'의성어·의태어':'Yansıma sözcükler',TOPIK1:'TOPIK Ⅰ',TOPIK2:'TOPIK Ⅱ',HANJA:ko?'한자':'Hanca'}[L.id]||nm):nm;return `<button class="lvc${L.id===S.lv?' on':''}" type="button" data-lvc="${esc(L.id)}"><b>${esc(sn)}</b><small>${n} / ${L.words.length}${L.trial?`<span class="lt">🆓 ${ko?'체험':'deneme'}</span>`:L.prem?`<span class="lt lp">⭐ ${ko?'프리미엄':'Premium'}</span>`:''}</small><i><u style="width:${(n/L.words.length*100).toFixed(1)}%"></u></i></button>`}).join('');
  g.querySelectorAll('[data-lvc]').forEach(b=>b.onclick=()=>{const v=b.dataset.lvc;if(v==='__A0'){openHangul();return}S.lv=v;S.unit='all';save();renderHome()})}}
 {const tb=$('trialNote');if(tb){tb.hidden=!curLevel().trial;tb.innerHTML=curLevel().trial?L2(`🆓 <b>Ücretsiz deneme:</b> ${curLevel().trialTr}. 🎁 <u>Tam paketi deneme koduyla aç</u>`,`🆓 <b>무료 체험:</b> ${curLevel().trialKo}. 🎁 <u>체험 코드로 전체 열기</u>`):''}}
 $('bStart').textContent=t('quiz')+' →';$('bCards').textContent=t('cards');$('bYaz').hidden=true;
 {const due=dueIds().length;$('bReview').textContent=due?t('review',due):S.retry.length?L2('Tekrar ✓','복습 ✓'):t('review',0);$('bReview').disabled=!S.retry.length;$('bReview').classList.toggle('rvdone',!due&&!!S.retry.length)}
 renderDayPill();fbLabels();goalHomeCheer();renderScrollBtn();renderHmBtn();
 if(dqInviteOn()||hmInviteOn())setTimeout(()=>{if(!$('home').hidden&&!$('cheer').classList.contains('show'))cheer()},1400);
 setTab(HTAB);
}
$('selLv').onchange=e=>{if(e.target.value==='__A0'){e.target.value=S.lv;openHangul();return}S.lv=e.target.value;S.unit='all';save();renderHome()};
// ---------- A0 · Hangul: harfler, sesler ve örnek kelimeler ----------
const A0G=window.A0||[],A0L=[];A0G.forEach(G=>G.letters.forEach(L=>{L.g=G;A0L.push(L)}));
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',
 JONG=['','ㄱ','ㄲ','ㄱㅅ','ㄴ','ㄴㅈ','ㄴㅎ','ㄷ','ㄹ','ㄹㄱ','ㄹㅁ','ㄹㅂ','ㄹㅅ','ㄹㅌ','ㄹㅍ','ㄹㅎ','ㅁ','ㅂ','ㅂㅅ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function jamo(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return[];return[CHO[Math.floor(c/588)],JUNG[Math.floor(c%588/28)],...JONG[c%28]]}
const hasL=(w,l)=>[...w].some(ch=>jamo(ch).includes(l));
const hiW=(w,l)=>[...w].map(ch=>jamo(ch).includes(l)?`<em>${esc(ch)}</em>`:esc(ch)).join('');
const isV=l=>JUNG.includes(l);
const shufA=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pickN=(arr,n,ex)=>shufA(arr.filter(x=>!ex.includes(x))).slice(0,n);
const sameKind=L=>A0L.filter(x=>isV(x.l)===isV(L.l));
const sayA=t=>{try{speak(t,true)}catch(e){}try{const bd=$('hlBody'),b=bd&&([...bd.querySelectorAll('[data-say]')].find(x=>x.dataset.say===t)||bd.querySelector('.hbigsay')||$('hlesson').querySelector('.hbigsay'));if(b&&b.offsetParent)sayOn(b)}catch(e){}};
let HL=null;
const tipOf=L=>{try{const r=RV.items['tip:'+L.l];if(r&&r.st==='edit'&&r.tr)return r.tr}catch(e){}return L.tr};
function a0Stars(n){return '<span class="hst">'+[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')+'</span>'}
function openHangul(){S.a0=S.a0||{};renderHangul();show('hangul');$('hList').scrollTop=0;try{ONB.hangulBtn()}catch(e){}}
function renderHangul(){gtPre(A0L.map(x=>x.n),12);const ko=S.lang==='ko';S.a0=S.a0||{};
 $('hTitle').textContent=ko?'A0 · 한글':'A0 · Hangıl';
 $('hSub').textContent=ko?'글자를 눌러 소리와 단어를 배우고, 미니 퀴즈로 확인해요.':'Bir harfe dokun: sesini ve kelimelerini öğren, sonra mini testle pekiştir.';
 const tot=A0L.reduce((a,L)=>a+(S.a0[L.l]||0),0);$('hStars').innerHTML=`<i class="on"></i><b>${tot}</b><small>/ ${A0L.length*3}</small>`;
 const tab=['c','h','s'].includes(S.a0tab)?S.a0tab:'v',gs=A0G.filter(G=>G.id[0]===tab),cnt=k=>A0G.filter(G=>G.id[0]===k).reduce((a,G)=>a+G.letters.length,0),st=k=>A0G.filter(G=>G.id[0]===k).reduce((a,G)=>a+G.letters.reduce((b,L)=>b+(S.a0[L.l]||0),0),0);
 $('hTabs').innerHTML=[['v',ko?'모음':'Ünlüler','ㅏ'],['c',ko?'자음':'Ünsüzler','ㄱ'],['h',ko?'음절':'Hece','가'],['s',ko?'구조':'Yapı','닭']].map(([k,n,ic])=>`<button class="htab${k===tab?' on':''}" type="button" data-ht="${k}" aria-pressed="${k===tab}"><b lang="zh-CN">${ic}</b><span>${n}</span><small>${k==='h'?'14':k==='s'?'9 · ⭐'+(typeof syTabStars==='function'?syTabStars():0):cnt(k)+' · ⭐'+st(k)}</small></button>`).join('');
 if(tab==='s'){$('hList').innerHTML=syHubHTML(ko);gtPre(Object.values(SY_EX),9);return}
 if(tab==='h'){$('hList').innerHTML=ganadaHTML(ko);gtPre(GANADA,14);return}
 $('hList').innerHTML=gs.map(G=>`<section class="hsec"><div class="hsh"><h3>${esc(ko?G.ko:G.tr)}</h3><button class="hsecq" type="button" data-gt="${G.id}">${ko?'단원 테스트':'Bölüm testi'}</button></div>
  <div class="hgrid">${G.letters.map(L=>`<button class="htile${S.a0[L.l]?' done':''}" type="button" data-l="${L.l}"><b lang="zh-CN">${L.l}</b><small lang="zh-CN">${esc(L.n)}</small>${a0Stars(S.a0[L.l]||0)}</button>`).join('')}</div></section>`).join('')}
function openLetter(l){$('hlesson').classList.remove('shake');const L=A0L.find(x=>x.l===l);if(!L)return;HL={L,G:L.g};show('hlesson');renderLearn();setTimeout(()=>sayA(L.n),120)}
function famNote(L,ko){const f=famOf(L.l);if(!f)return'';const R=FROLE[ko?'ko':'tr'],v='ㅏ';
 const ex=f.map((x,i)=>x?`<button class="hcmp${x===L.l?' me':''}" type="button" data-say="${syl(x,v)}"><b lang="zh-CN">${x} · ${syl(x,v)}</b><small>${R[i]}</small></button>`:'').join('');
 return `<div class="hhom hfamn"><p>${ko?'소리가 아주 비슷한 삼형제예요! 모양으로 구분해요: 기본 → 획 하나 더(거센소리, 바람 세게) → 두 번(된소리, 힘주어)':'Sesleri çok yakın kardeşler! Şekilden ayırt et: temel → bir çizgi fazla (nefesli, güçlü hava) → iki kez (sert, gergin)'}</p><div>${ex}</div></div>`}
function homNote(L,ko){const sib=homSib(L);if(!sib.length)return'';const o=sib.map(x=>x.l).join(', ');
 const ex=[L,...sib].map(x=>x.w[0]).map(w=>`<button class="hcmp" type="button" data-say="${esc(w[0])}"><b lang="zh-CN">${esc(w[0])}</b><small>${esc(w[1])}</small></button>`).join('');
 return `<div class="hhom"><p>${ko?`${o}와(과) 거의 같은 소리예요! 단어로 구분해서 외워요:`:`${o} ile neredeyse aynı ses! Kelimelerle ayırt ederek ezberle:`}</p><div>${ex}</div></div>`}
function renderLearn(){const L=HL.L,ko=S.lang==='ko',v=isV(L.l);gtPre([L.n,...L.w.map(w=>w[0])]);
 $('hlProg').style.width='0%';$('hlCount').textContent='';
 $('hlBody').innerHTML=`<div class="hcard"><span class="qkind">${ko?(v?'모음':'자음'):(v?'Ünlü':'Ünsüz')} · ${esc(ko?L.g.ko:L.g.tr)}</span>
  <div class="hbig" lang="zh-CN">${L.l}</div>
  <button class="hname" type="button" data-say="${esc(L.n)}">${SPK}<span lang="zh-CN">${esc(L.n)}</span></button>
  <p class="htip">${esc(ko?L.ko:tipOf(L))}</p>${homNote(L,ko)}${famNote(L,ko)}</div>
  <h3 class="hwt">${ko?'이 글자가 들어간 단어 (눌러서 듣기)':'Bu harfin geçtiği kelimeler (dinlemek için dokun)'}</h3>
  <div class="hwords">${L.w.map(([w,t])=>`<button class="hword" type="button" data-say="${esc(w)}"><b lang="zh-CN">${hiW(w,L.l)}</b><small>${esc(t)}</small>${SPK}</button>`).join('')}</div>
  <div class="hbtns"><button class="secondary" type="button" data-act="quiz">${ko?'퀴즈로 바로':'Teste geç'}</button><button class="primary" type="button" data-act="write">${ko?'써 보기':'Yazmayı dene'} →</button></div>`;
 $('hlBody').scrollTop=0}
// yazma ekranı: harfi vuruş vuruş yaz
function renderWrite(){const L=HL.L,ko=S.lang==='ko',st=STK[L.l];
 $('hlProg').style.width='0%';$('hlCount').textContent='';
 $('hlBody').innerHTML=`<div class="hcard wcard"><span class="qkind">${ko?'써 보기':'Yazma'} · <span lang="zh-CN">${L.l}</span></span>
  <button class="hname" type="button" data-say="${esc(L.n)}">${SPK}<span lang="zh-CN">${L.l} ${esc(L.n)}</span></button>
  <div class="wbox" id="wBox"></div><p class="hfb" id="hFb"></p></div>
  <div class="hbtns"><button class="secondary" type="button" data-act="wdemo">${ko?'순서 보기':'Sırayı göster'}</button><button class="secondary" type="button" data-act="wreset">${ko?'다시 쓰기':'Baştan yaz'}</button></div>
  <button class="primary hgo" type="button" data-act="quiz" id="wGo">${ko?'미니 퀴즈 시작':'Mini teste başla'} →</button>`;
 const fb=(t)=>$('hFb').innerHTML=t,n=st.length;
 fb(ko?`주황색 점에서 시작해 순서대로 써요 (1/${n})`:`Turuncu noktadan başla, sırayla yaz (1/${n})`);
 HL.w=mkWriter($('wBox'),st,{onStroke:(ok,k)=>{if(ok){if(k<n)fb(ko?`좋아요! 다음 획 (${k+1}/${n})`:`Güzel! Sıradaki çizgi (${k+1}/${n})`)}else fb(ko?'다시 한번! 주황색 점에서 시작해요':'Tekrar dene! Turuncu noktadan başla')},
  onDone:m=>{try{BGM.sfx('ok')}catch(e){}attend();sayA(L.n);fb(`<em>${ko?'완성! 잘 썼어요':'Tamamlandı! Harika yazdın'}</em>`);$('wGo').classList.add('pulse')}});
 $('hlBody').scrollTop=0}
// soru türleri: dinle → harf, harf → ses, eşleştir, birleştir, kelimedeki harf, eksik hece, dinle → kelime, dikte (yaz)
const syl=(c,v,j=0)=>String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+j);
const rndOf=s=>s[Math.floor(Math.random()*s.length)];
const poolOf=(L,n)=>L.g.letters.length>n?L.g.letters:sameKind(L);
// bugün aynı okunan ünlüler: sesle ayırt edilemez → ses sorularında birlikte seçenek olmaz
const HOM=[['ㅐ','ㅔ'],['ㅒ','ㅖ'],['ㅙ','ㅞ','ㅚ']];
const homOf=l=>HOM.find(g=>g.includes(l))||[l];
const homSib=L=>homOf(L.l).filter(x=>x!==L.l).map(x=>A0L.find(y=>y.l===x)).filter(Boolean);
const same=(a,b)=>homOf(a).includes(b);
// ünsüz aileleri: yumuşak / nefesli / sert (ㄷ ㅌ ㄸ) — sesleri çok yakın → ses sorularında birlikte seçenek olmaz
const FAM=[['ㄱ','ㅋ','ㄲ'],['ㄷ','ㅌ','ㄸ'],['ㅂ','ㅍ','ㅃ'],['ㅈ','ㅊ','ㅉ'],['ㅅ',null,'ㅆ']];
const famOf=l=>FAM.find(f=>f.includes(l));
const sameFam=(a,b)=>{const f=famOf(a);return!!f&&a!==b&&f.includes(b)};
// ㅒ/ㅖ: kelime az ve ayırt etmek çok zor → yazılış sorusu yok (yalnızca ses sorularında birlikte çıkmazlar)
const canSpell=L=>false;// sesteş ünlüler için ayırt etme sorusu yok (ㅐ/ㅔ, ㅒ/ㅖ, ㅙ/ㅞ/ㅚ)
// ex: hariç; seçilenlerin hiçbiri birbirinin "sesteşi" değil
function pickD(arr,n,ex){const out=[];for(const x of shufA(arr.filter(y=>!ex.includes(y)))){if(out.length>=n)break;if(ex.concat(out).some(y=>same(y.l,x.l)||sameFam(y.l,x.l)))continue;out.push(x)}return out}
// kelimenin sesi (sesteş ünlüleri tek biçime indir)
const sndOf=w=>[...w].map(ch=>{const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return ch;const v=JUNG[Math.floor(c%588/28)],h=homOf(v)[0];return String.fromCharCode(0xAC00+(Math.floor(c/588)*21+JUNG.indexOf(h))*28+c%28)}).join('');
function qHearL(L){return{t:'hearL',L,say:L.n,opts:shufA([L,...pickD(poolOf(L,3),3,[L])]).map(x=>({lab:x.l,ok:x===L}))}}
function qSeeL(L){return{t:'seeL',L,opts:shufA([L,...pickD(poolOf(L,2),2,[L])]).map(x=>({say:x.n,ok:x===L}))}}
function qFind(L,w){const pool=sameKind(L).filter(x=>!hasL(w[0],x.l));return{t:'find',L,w,say:w[0],opts:shufA([L,...pickN(pool,3,[L])]).map(x=>({lab:x.l,ok:x===L}))}}
function qHearW(L,w){const all=L.g.letters.flatMap(x=>x.w).filter(y=>y[0]!==w[0]&&sndOf(y[0])!==sndOf(w[0]));
 const near=all.map(y=>[Math.abs(y[0].length-w[0].length)+Math.random()*1.5,y]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(x=>x[1]);
 return{t:'hearW',L,w,say:w[0],opts:shufA([w,...pickN(near,3,[])]).map(y=>({lab:y[0],ok:y===w}))}}
// ünsüz + ünlü = hece
function sylFor(L){return isV(L.l)?{c:rndOf('ㄱㄴㄷㅁㅂㅅㅈㅎ'),v:L.l}:{c:L.l,v:rndOf('ㅏㅓㅗㅜㅣ')}}
function qComb(L){const{c,v}=sylFor(L),ans=syl(c,v),others=pickN(poolOf(L,3),3,[L]).map(x=>isV(L.l)?syl(c,x.l):syl(x.l,v));
 return{t:'comb',L,parts:[c,v],hi:isV(L.l)?1:0,ans,opts:shufA([ans,...others]).map(s=>({lab:s,ok:s===ans}))}}
// eksik hece: kelimede harfin geçtiği hece boş
function qMiss(L,w){const ss=[...w[0]];if(ss.length<2)return qReadW(L,w);
 const idx=ss.findIndex(ch=>{const j=jamo(ch);return isV(L.l)?j[1]===L.l:j[0]===L.l});if(idx<0)return qHearW(L,w);
 const c=ss[idx].charCodeAt(0)-0xAC00,cho=Math.floor(c/588),jung=Math.floor(c%588/28),jong=c%28;
 const mk=x=>String.fromCharCode(0xAC00+((isV(L.l)?cho*21+JUNG.indexOf(x.l):CHO.indexOf(x.l)*21+jung))*28+jong);
 const ans=ss[idx],others=pickD(poolOf(L,3),3,[L]).map(mk).filter(s=>s!==ans);
 return{t:'miss',L,w,idx,say:w[0],opts:shufA([ans,...others]).map(s=>({lab:s,ok:s===ans}))}}
// harfin geçtiği heceyi başka harflerle değiştir (eksik hece / okuma)
function varOf(L,w){const ss=[...w[0]];const idx=ss.findIndex(ch=>{const j=jamo(ch);return isV(L.l)?j[1]===L.l:j[0]===L.l});if(idx<0)return null;
 const c=ss[idx].charCodeAt(0)-0xAC00,cho=Math.floor(c/588),jung=Math.floor(c%588/28),jong=c%28;
 const mk=x=>String.fromCharCode(0xAC00+((isV(L.l)?cho*21+JUNG.indexOf(x.l):CHO.indexOf(x.l)*21+jung))*28+jong);
 return{ss,idx,mk,others:pickD(poolOf(L,3),3,[L]).map(mk).filter(x=>x!==ss[idx])}}
// dinle → hece seç (가/거/고/구 gibi benzer sesler)
function qHearS(L){const{c,v}=sylFor(L),ans=syl(c,v),others=pickD(poolOf(L,3),3,[L]).map(x=>isV(L.l)?syl(c,x.l):syl(x.l,v));
 return{t:'hearS',L,parts:[c,v],ans,say:ans,opts:shufA([ans,...others]).map(x=>({lab:x,ok:x===ans}))}}
// kelimeyi oku → doğru okunuşu seç (나비 / 너비 / 노비)
function qReadW(L,w){const r=varOf(L,w);if(!r||!r.others.length)return qHearW(L,w);
 const alts=r.others.slice(0,2).map(x=>r.ss.map((ch,i)=>i===r.idx?x:ch).join(''));
 return{t:'readW',L,w,opts:shufA([w[0],...alts]).map(x=>({say:x,ok:x===w[0]}))}}
const SPBAD=['뒈지','왜국'];// kaba ya da hoş olmayan kelimeye denk gelen yanlış seçenekler
// sesteş ünlü: anlamdan doğru yazılışı seç (개 köpek / 게 yengeç)
function qSpell(L,w){const sib=homSib(L);if(!sib.length)return qHearS(L);const r=varOf(L,w);if(!r)return qHearS(L);
 const alts=sib.map(x=>r.ss.map((ch,i)=>i===r.idx?r.mk(x):ch).join('')).filter(x=>x!==w[0]&&!SPBAD.includes(x));
 return{t:'spell',L,w,say:w[0],opts:shufA([w[0],...alts]).map(x=>({lab:x,ok:x===w[0]}))}}
// ünsüz ailesi: sesle değil şekille/kuralla ayırt et (ㄷ + çizgi = ㅌ, ㄷ çift = ㄸ)
const FROLE={tr:['yumuşak','nefesli','sert'],ko:['예사소리','거센소리','된소리']};
function qFam(L){const f=famOf(L.l);if(!f)return qHearS(L);const me=f.indexOf(L.l),ko=S.lang==='ko',R=FROLE[ko?'ko':'tr'],base=f[0];
 let ask,ans,prompt;
 if(me===0){ans=rndOf([f[1],f[2]].filter(Boolean));const r=f.indexOf(ans);prompt=ko?`<b lang="zh-CN">${base}</b>의 ${R[r]}는? ${r===1?'(획 하나 더, 바람 세게)':'(두 번 겹쳐 쓰기)'}`:`<b lang="zh-CN">${base}</b> harfinin ${R[r]} hâli hangisi? ${r===1?'(bir çizgi fazla, güçlü hava)':'(iki kez yazılır)'}`}
 else{ans=base;prompt=ko?`<b lang="zh-CN">${L.l}</b>의 ${R[0]}(기본 글자)는?`:`<b lang="zh-CN">${L.l}</b> harfinin ${R[0]} (temel) hâli hangisi?`}
 const others=shufA(f.filter(x=>x&&x!==ans&&x!==(me===0?base:L.l))).concat(shufA('ㄴㄹㅁㅇㅎ'.split('')).slice(0,3)).slice(0,3);
 const rowW=f.map((x,i)=>x?`<span><b lang="zh-CN">${x}</b><small>${R[i]}</small></span>`:'').join('');
 return{t:'fam',L,prompt,say:null,ans,row:rowW,fb:`<span class="hfam">${rowW}</span>`,fsay:syl(ans,'ㅏ'),opts:shufA([ans,...others]).map(x=>({lab:x,ok:x===ans}))}}
function qMatch(L){const lets=[L,...pickD(poolOf(L,3),3,[L])];return{t:'match',L,lets:shufA(lets),auds:shufA(lets)}}
function qDict(L){const{c,v}=sylFor(L),ans=syl(c,v);return{t:'dict',L,parts:[c,v],ans,say:ans}}
const qSays=q=>q?[q.say,q.ans,q.w&&q.w[0],q.L&&q.L.n,...(q.opts||[]).map(o=>o.say),...(q.auds||[]).map(x=>x.n)]:[];
function startLetterQuiz(){const L=HL.L,W=shufA(L.w),w=i=>W[i%W.length];
 HL.qs=famOf(L.l)?[qHearL(L),qSeeL(L),qMatch(L),qHearS(L),qFam(L),qReadW(L,w(0)),qMiss(L,w(1)),qDict(L)]:canSpell(L)?[qHearL(L),qSeeL(L),qMatch(L),qSpell(L,w(0)),qReadW(L,w(1)),qSpell(L,w(2)),qHearW(L,w(3)),qDict(L)]:[qHearL(L),qSeeL(L),qMatch(L),qHearS(L),qReadW(L,w(0)),qMiss(L,w(1)),qHearW(L,w(2)),qDict(L)];HL.i=0;HL.score=0;renderQ()}
function startGroupTest(id){const G=A0G.find(g=>g.id===id);if(!G)return;HL={G,L:null};const mk=[qHearL,qHearS,qReadW,qMiss,qHearW,qSeeL,qMatch,qDict];
 HL.qs=Array.from({length:10},(_,i)=>{const L=G.letters[Math.floor(Math.random()*G.letters.length)],w=L.w[Math.floor(Math.random()*L.w.length)];const f=mk[i%mk.length];return(canSpell(L)&&(f===qHearS||f===qMiss)?qSpell:f)(L,w)});
 HL.qs=shufA(HL.qs);HL.i=0;HL.score=0;show('hlesson');renderQ()}
// ---- Hangıl yazma: vuruş sırası (100×100 kutu, her vuruş bir çizgi) — Hanzi Writer benzeri ----
const OC=(cx,cy,r)=>{const p=[];for(let i=0;i<=28;i++){const a=-Math.PI/2-i*2*Math.PI/28;p.push([+(cx+r*Math.cos(a)).toFixed(1),+(cy+r*Math.sin(a)).toFixed(1)])}return p};
const STK={
 'ㅏ':[[[45,10],[45,90]],[[45,50],[72,50]]],'ㅓ':[[[28,50],[55,50]],[[55,10],[55,90]]],'ㅗ':[[[50,38],[50,64]],[[14,64],[86,64]]],
 'ㅜ':[[[14,40],[86,40]],[[50,40],[50,72]]],'ㅡ':[[[14,52],[86,52]]],'ㅣ':[[[50,10],[50,90]]],
 'ㅑ':[[[40,10],[40,90]],[[40,38],[66,38]],[[40,62],[66,62]]],'ㅕ':[[[30,38],[56,38]],[[30,62],[56,62]],[[56,10],[56,90]]],
 'ㅛ':[[[38,38],[38,64]],[[62,38],[62,64]],[[14,64],[86,64]]],'ㅠ':[[[14,40],[86,40]],[[38,40],[38,72]],[[62,40],[62,72]]],
 'ㅐ':[[[34,10],[34,90]],[[34,50],[54,50]],[[62,8],[62,92]]],'ㅔ':[[[22,50],[44,50]],[[44,10],[44,90]],[[66,8],[66,92]]],
 'ㅒ':[[[30,10],[30,90]],[[30,38],[50,38]],[[30,62],[50,62]],[[62,8],[62,92]]],'ㅖ':[[[20,38],[40,38]],[[20,62],[40,62]],[[40,10],[40,90]],[[64,8],[64,92]]],
 'ㅘ':[[[30,44],[30,62]],[[8,62],[52,62]],[[66,10],[66,90]],[[66,50],[86,50]]],
 'ㅙ':[[[24,44],[24,62]],[[5,62],[44,62]],[[56,10],[56,90]],[[56,50],[72,50]],[[80,8],[80,92]]],
 'ㅚ':[[[34,44],[34,62]],[[10,62],[60,62]],[[74,10],[74,90]]],
 'ㅝ':[[[8,40],[50,40]],[[29,40],[29,70]],[[54,54],[68,54]],[[70,10],[70,90]]],
 'ㅞ':[[[5,40],[44,40]],[[24,40],[24,70]],[[47,54],[60,54]],[[62,10],[62,90]],[[80,8],[80,92]]],
 'ㅟ':[[[10,40],[58,40]],[[34,40],[34,72]],[[74,10],[74,90]]],'ㅢ':[[[10,55],[58,55]],[[74,10],[74,90]]],
 'ㄱ':[[[20,24],[76,24],[76,86]]],'ㄴ':[[[24,18],[24,76],[82,76]]],'ㄷ':[[[22,24],[76,24]],[[22,24],[22,76],[80,76]]],
 'ㄹ':[[[20,18],[76,18],[76,48]],[[20,48],[76,48]],[[20,48],[20,82],[80,82]]],
 'ㅁ':[[[22,22],[22,78]],[[22,22],[78,22],[78,78]],[[22,78],[78,78]]],
 'ㅂ':[[[26,14],[26,86]],[[74,14],[74,86]],[[26,48],[74,48]],[[26,86],[74,86]]],
 'ㅅ':[[[50,16],[18,86]],[[47,46],[84,86]]],'ㅇ':[OC(50,52,32)],
 'ㅈ':[[[22,22],[72,22],[22,86]],[[47,52],[84,86]]],'ㅊ':[[[40,8],[60,15]],[[22,30],[72,30],[22,90]],[[47,58],[84,90]]],
 'ㅋ':[[[20,24],[76,24],[76,86]],[[20,55],[76,55]]],'ㅌ':[[[24,20],[76,20]],[[24,48],[72,48]],[[24,20],[24,78],[80,78]]],
 'ㅍ':[[[14,22],[86,22]],[[36,22],[36,76]],[[64,22],[64,76]],[[10,78],[90,78]]],
 'ㅎ':[[[40,6],[60,13]],[[16,27],[84,27]],OC(50,63,21)],
 'ㄲ':[[[8,24],[44,24],[44,86]],[[56,24],[92,24],[92,86]]],
 'ㄸ':[[[8,24],[44,24]],[[8,24],[8,76],[46,76]],[[56,24],[92,24]],[[56,24],[56,76],[94,76]]],
 'ㅃ':[[[8,14],[8,86]],[[42,14],[42,86]],[[8,48],[42,48]],[[8,86],[42,86]],[[58,14],[58,86]],[[92,14],[92,86]],[[58,48],[92,48]],[[58,86],[92,86]]],
 'ㅆ':[[[28,16],[8,86]],[[26,46],[46,86]],[[74,16],[54,86]],[[72,46],[94,86]]],
 'ㅉ':[[[6,22],[42,22],[6,86]],[[24,52],[46,86]],[[54,22],[90,22],[54,86]],[[72,52],[94,86]]]};
// yumuşak çizgiler: köşeler hafif yuvarlak; ㅅ ㅈ ㅊ bacakları ve ünlünün solundaki ㄱ ㅋ kavisli iner
const BZ=(a,b,c,d,n=16)=>Array.from({length:n},(_,i)=>{const t=(i+1)/n,u=1-t;return[0,1].map(k=>+(u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]).toFixed(2))}),
 Q2=(a,c,d,n)=>BZ(a,[0,1].map(k=>a[k]+(c[k]-a[k])*2/3),[0,1].map(k=>d[k]+(c[k]-d[k])*2/3),d,n),
 RND=(p,r)=>{const o=[p[0]];for(let i=1;i<p.length-1;i++){const b=p[i],to=q=>{const l=Math.hypot(q[0]-b[0],q[1]-b[1]),k=Math.min(r,l*.35)/l;return[b[0]+(q[0]-b[0])*k,b[1]+(q[1]-b[1])*k]},A=to(p[i-1]),B=to(p[i+1]);o.push(A,...Q2(A,b,B,6))}o.push(p[p.length-1]);return o},
 GK=(x0,x1,y0,y1,e)=>[[x0,y0],[x1-5,y0],...Q2([x1-5,y0],[x1,y0],[x1,y0+7],6),...BZ([x1,y0+7],[x1-1,y0+(y1-y0)*.52],[x0+(x1-x0)*.66,y0+(y1-y0)*.82],[e,y1],20)],// ㄱ: yatay, sonra kavisli iniş
 CLOSED=p=>p.length>9&&Math.hypot(p[0][0]-p[p.length-1][0],p[0][1]-p[p.length-1][1])<plen(p)*.04;
(()=>{const leg=(p,k)=>{const[a,b]=p,dx=b[0]-a[0],dy=b[1]-a[1];return[a,...Q2(a,[a[0]+dx*k,a[1]+dy*(1-k)],b,14)]},jl=p=>{const[a,b,c]=p,dx=c[0]-b[0],dy=c[1]-b[1],B=[b[0]+dx*.07,b[1]+dy*.07],A=[b[0]-5,b[1]];return[a,A,...Q2(A,b,B,6),...Q2(B,[b[0]+dx*.34,b[1]+dy*.62],c,16)]};
 for(const k in STK)STK[k]=STK[k].map((p,i)=>p.length>9?p:'ㅅㅆ'.includes(k)?leg(p,i%2?.36:.3):'ㅈㅊㅉ'.includes(k)?(p.length===3?jl(p):p[1][1]-p[0][1]>20?leg(p,.38):p):p.length>2?RND(p,7):p)})();
const pd=p=>p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
const plen=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s};
function resample(p,n){const L=plen(p);if(!L)return Array(n).fill(p[0]);const out=[p[0]];let acc=0,j=1,step=L/(n-1),prev=p[0];
 for(let k=1;k<n;k++){const target=step*k;while(j<p.length){const seg=Math.hypot(p[j][0]-prev[0],p[j][1]-prev[1]);if(acc+seg>=target-1e-9){const t=seg?(target-acc)/seg:0;prev=[prev[0]+(p[j][0]-prev[0])*t,prev[1]+(p[j][1]-prev[1])*t];acc=target;out.push(prev);break}acc+=seg;prev=p[j];j++}if(out.length<=k)out.push(p[p.length-1])}return out}
function dSeg(q,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((q[0]-a[0])*dx+(q[1]-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dy)}
const dPoly=(q,p)=>{let m=1e9;for(let i=1;i<p.length;i++)m=Math.min(m,dSeg(q,p[i-1],p[i]));return p.length===1?Math.hypot(q[0]-p[0][0],q[1]-p[0][1]):m};
function strokeOk(U,T,sc,loose){const k=loose?1.45:1,ru0=resample(U,20),rt=resample(T,20),closed=Math.hypot(T[0][0]-T[T.length-1][0],T[0][1]-T[T.length-1][1])<3;
 const lu=plen(U),lt=plen(T);if(lu<lt*(loose?.35:.45)||lu>lt*(loose?2.8:2.2)+10)return false;
 // konum toleransı: çizginin ağırlık merkezini hedefe kaydır (şekil ve yön önemli, birkaç birim kayma önemli değil)
 const cen=p=>p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]),cu=cen(ru0),ct=cen(rt),off=Math.hypot(cu[0]-ct[0],cu[1]-ct[1]);
 if(off>(loose?30:16))return false;const dx=ct[0]-cu[0],dy=ct[1]-cu[1],ru=ru0.map(q=>[q[0]+dx,q[1]+dy]),Us=U.map(q=>[q[0]+dx,q[1]+dy]);
 if(!closed){const vu=[ru[19][0]-ru[0][0],ru[19][1]-ru[0][1]],vt=[rt[19][0]-rt[0][0],rt[19][1]-rt[0][1]],nu=Math.hypot(...vu),nt=Math.hypot(...vt);if(nu>4&&nt>4&&(vu[0]*vt[0]+vu[1]*vt[1])/(nu*nt)<(loose?.75:.82))return false}
 if(!closed&&(Math.hypot(ru[0][0]-rt[0][0],ru[0][1]-rt[0][1])>22*k||Math.hypot(ru[19][0]-rt[19][0],ru[19][1]-rt[19][1])>22*k))return false;
 const au=ru.reduce((a,q)=>a+dPoly(q,T),0)/20,at=rt.reduce((a,q)=>a+dPoly(q,Us),0)/20;return au<11*k&&at<13*k}
// hece düzeni: ünsüz + ünlü kutuları
const box=(p,b)=>p.map(([x,y])=>[b[0]+x/100*(b[2]-b[0]),b[1]+y/100*(b[3]-b[1])]);
function sylStrokes(c,v){const H='ㅗㅛㅜㅠㅡ',V='ㅏㅐㅑㅒㅓㅔㅕㅖㅣ';let bc,bv;
 if(V.includes(v)){bc=[5,15,50,85];bv=[38,0,100,100]}else if(H.includes(v)){bc=[20,2,80,50];bv=[0,28,100,100]}else{bc=[5,4,48,44];bv=[0,30,100,100]}
 return{st:((V.includes(v)&&YV_X[{'ㄱ':'g','ㅋ':'k','ㄲ':'G'}[c]])||STK[c]).map(s=>box(s,bc)).concat(STK[v].map(s=>box(s,bv))),sc:.62}}
function mkWriter(host,strokes,opt={}){const NS='http://www.w3.org/2000/svg',sc=opt.sc||1,outline=opt.outline!==false;
 host.innerHTML=`<svg class="wsvg" viewBox="0 0 100 100" role="img" aria-label="yazma alanı"><path class="wgrid" d="M50 0V100M0 50H100"/><g class="wg${outline?'':' off'}">${strokes.map(s=>`<path d="${pd(s)}"/>`).join('')}</g><g class="wd"></g><g class="wdemo"></g><g class="wh"></g><path class="wu" d=""/></svg>`;
 const svg=host.querySelector('svg'),gd=svg.querySelector('.wd'),gh=svg.querySelector('.wh'),gdm=svg.querySelector('.wdemo'),wu=svg.querySelector('.wu'),gg=svg.querySelector('.wg');
 let k=0,miss=0,tot=0,pts=null,on=false,locked=false,dT=[];
 const hint=()=>{if(k>=strokes.length){gh.innerHTML='';return}const s=strokes[k][0];gh.innerHTML=`<circle cx="${s[0]}" cy="${s[1]}" r="4.6"/><text x="${s[0]}" y="${s[1]+1.9}">${k+1}</text>`};
 const drawPath=(g,p,cls,dur)=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',pd(p));if(cls)e.setAttribute('class',cls);g.append(e);
  if(dur){const L=e.getTotalLength();e.style.strokeDasharray=L;e.style.strokeDashoffset=L;e.getBoundingClientRect();e.style.transition=`stroke-dashoffset ${dur}s ease-out`;e.style.strokeDashoffset=0}return e};
 const P=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
 svg.addEventListener('pointerdown',e=>{if(locked||k>=strokes.length)return;on=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}pts=[P(e)];wu.setAttribute('d','');e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!on)return;pts.push(P(e));wu.setAttribute('d',pd(pts));e.preventDefault()});
 const up=()=>{if(!on)return;on=false;if(plen(pts)<4){wu.setAttribute('d','');return}
  if(strokeOk(pts,strokes[k],sc,!!opt.loose)){drawPath(gd,strokes[k],'',.3);wu.setAttribute('d','');k++;miss=0;hint();opt.onStroke&&opt.onStroke(true,k,strokes.length);
   if(k===strokes.length){locked=true;svg.classList.add('done');opt.onDone&&opt.onDone(tot)}}
  else{tot++;miss++;wu.classList.add('bad');setTimeout(()=>{wu.classList.remove('bad');wu.setAttribute('d','')},380);
   if(miss>=2){const f=drawPath(gdm,strokes[k],'wflash',.6);setTimeout(()=>f.remove(),1300)}opt.onStroke&&opt.onStroke(false,k,strokes.length)}};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 const api={reset(){dT.forEach(clearTimeout);dT=[];k=0;miss=0;tot=0;locked=false;gd.innerHTML='';gdm.innerHTML='';svg.classList.remove('done');hint();gg.classList.toggle('off',!outline)},
  demo(){api.reset();locked=true;gh.innerHTML='';strokes.forEach((s,i)=>dT.push(setTimeout(()=>drawPath(gdm,s,'wdm',.45),i*600)));dT.push(setTimeout(()=>{gdm.innerHTML='';locked=false;hint()},strokes.length*600+700))},
  reveal(){gg.classList.remove('off')},get misses(){return tot},get count(){return strokes.length}};
 hint();return api}
function renderQ(){$('hlesson').classList.remove('shake');const q=HL.qs[HL.i],ko=S.lang==='ko',n=HL.qs.length;gtPre([...qSays(q),...qSays(HL.qs[HL.i+1])]);
 $('hlProg').style.width=(HL.i/n*100)+'%';$('hlCount').textContent=`${HL.i+1} / ${n}`;
 const ins={hearL:ko?'소리를 듣고 글자를 고르세요':'Dinle ve harfi seç',seeL:ko?'이 글자는 어떻게 읽을까요? 들어 보고 고르세요':'Bu harf nasıl okunur? Dinleyip seç',
  find:ko?'이 단어에 들어 있는 글자는?':'Bu kelimede hangi harf var?',hearW:ko?'소리를 듣고 단어를 고르세요':'Dinle ve kelimeyi seç',
  comb:ko?'합치면 어떤 글자가 될까요?':'Birleştir: hangi hece olur?',miss:ko?'들어 보고 빈칸에 들어갈 글자를 고르세요':'Dinle ve boş heceyi bul',
  match:ko?'소리를 먼저 눌러 듣고, 그 소리의 글자를 고르세요':'Önce bir sese dokun ve dinle, sonra o sesin harfini seç',
  spell:ko?'뜻을 보고 맞는 철자를 고르세요 (소리는 같아요!)':'Anlamına bak, doğru yazılışı seç (sesleri aynı!)',hearS:ko?'소리를 듣고 글자를 고르세요':'Dinle ve heceyi seç',readW:ko?'이 단어는 어떻게 읽을까요? 들어 보고 고르세요':'Bu kelime nasıl okunur? Dinleyip seç',
  dict:ko?'들리는 글자를 손가락으로 써 보세요':'Duyduğun heceyi parmağınla yaz',fam:ko?'소리 말고 모양으로! 자음 삼형제':'Sesle değil şekille! Ünsüz kardeşler'}[q.t];
 HL.lock=false;HL.sel=null;HL.m=null;
 if(q.t==='match'){HL.m={l:null,r:null,done:0,miss:0};
  $('hlBody').innerHTML=`<div class="hcard q"><p class="qins">${ins}</p><div class="hmatch"><div>${q.auds.map((x,i)=>`<button class="hmbtn hmR" type="button" data-mr="${i}" aria-label="${ko?'소리':'ses'} ${i+1}">${SPK}<span>${i+1}</span></button>`).join('')}</div>
   <div class="hmlets">${q.lets.map((x,i)=>`<button class="hmbtn hmL" type="button" data-ml="${i}" lang="zh-CN">${x.l}</button>`).join('')}</div></div><p class="hfb" id="hFb"></p></div>`;return}
 if(q.t==='dict'){
  $('hlBody').innerHTML=`<div class="hcard q dict"><p class="qins">${ins}</p><button class="hbigsay sm" type="button" data-say="${esc(q.say)}" aria-label="${ko?'다시 듣기':'Tekrar dinle'}">${SPK}</button>
   <div class="wbox" id="wBox"></div><p class="hfb" id="hFb"></p></div>
   <div class="hbtns"><button class="secondary" type="button" data-act="wreset">${ko?'다시 쓰기':'Baştan yaz'}</button><button class="secondary" type="button" data-act="wgive">${ko?'모르겠어요':'Bilmiyorum'}</button></div>`;
  const ss=sylStrokes(q.parts[0],q.parts[1]);if(homOf(q.parts[1]).length>1)$('hlBody').querySelector('.qins').insertAdjacentHTML('afterend',`<p class="hhint">${ko?'모음':'Ünlü'}: <b lang="zh-CN">${q.parts[1]}</b></p>`);$('hFb').textContent=ko?'획 순서대로 써요. 틀리면 힌트가 나와요':'Çizgi sırasıyla yaz; yanlışta ipucu çıkar';
  HL.w=mkWriter($('wBox'),ss.st,{sc:ss.sc,outline:false,loose:true,onDone:m=>{if(HL.lock)return;HL.lock=true;hResult(q,m<=3,`<span lang="zh-CN">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span> · ${m<=3?(ko?'잘 썼어요!':'Güzel yazdın!'):(ko?'완성했어요! 다음엔 더 정확하게':'Tamamladın! Bir dahakine daha az hata')}`,q.ans)}});
  setTimeout(()=>sayA(q.say),120);return}
 let top='';
 if(q.t==='hearL'||q.t==='hearW'||q.t==='hearS')top=`<button class="hbigsay" type="button" data-say="${esc(q.say)}" aria-label="${ko?'다시 듣기':'Tekrar dinle'}">${SPK}</button>`;
 else if(q.t==='seeL')top=`<div class="hbig" lang="zh-CN">${q.L.l}</div>`;
 else if(q.t==='fam')top=`<p class="hfamq">${q.prompt}</p>`;
 else if(q.t==='spell')top=`<div class="hqword hspm">${esc(q.w[1])}</div><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinle'}">${SPK}</button>`;
 else if(q.t==='readW')top=`<div class="hqword" lang="zh-CN">${esc(q.w[0])}</div><span class="hmean">${esc(q.w[1])}</span>`;
 else if(q.t==='comb')top=`<div class="hcomb" lang="zh-CN"><b class="${q.hi===0?'hl':''}">${q.parts[0]}</b><i>+</i><b class="${q.hi===1?'hl':''}">${q.parts[1]}</b><i>=</i><b class="qm">?</b></div>`;
 else if(q.t==='miss')top=`<div class="hqword" lang="zh-CN">${[...q.w[0]].map((ch,i)=>i===q.idx?'<span class="hblank">?</span>':esc(ch)).join('')}</div><span class="hmean">${esc(q.w[1])}</span><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinle'}">${SPK}</button>`;
 else top=`<div class="hqword" lang="zh-CN">${esc(q.w[0])}</div><span class="hmean">${esc(q.w[1])}</span><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinle'}">${SPK}</button>`;
 const aud=q.t==='seeL'||q.t==='readW';const opts=q.opts.map((o,i)=>aud?`<button class="answer haud" type="button" data-i="${i}">${SPK}<span>${i+1}</span></button>`
  :`<button class="answer hopt${q.t==='hearW'||q.t==='spell'?' wd':''}" type="button" data-i="${i}" lang="zh-CN">${esc(o.lab)}</button>`).join('');
 $('hlBody').innerHTML=`<div class="hcard q"><p class="qins">${ins}</p>${top}<p class="hfb" id="hFb"></p></div>
  <div class="answers h${q.opts.length}">${opts}</div>${aud?`<button class="primary hgo" type="button" data-act="pick" disabled>${ko?'이 소리예요':'Bu ses'}</button>`:''}`;
 if(q.say)setTimeout(()=>sayA(q.say),120)}
function hResult(q,ok,fb,say){attend();if(ok){HL.score++;try{BGM.sfx('ok')}catch(e){}}else{try{BGM.sfx('no')}catch(e){}const s=$('hlesson');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');s.addEventListener('animationend',()=>s.classList.remove('shake'),{once:true})}
 $('hFb').innerHTML=fb;if(say)setTimeout(()=>sayA(say),250);
 setTimeout(()=>{if(!HL||HL.qs[HL.i]!==q)return;HL.i++;HL.i<HL.qs.length?renderQ():hFinish()},ok?1600:2600)}
function hAnswer(i){if(HL.lock||i==null)return;const q=HL.qs[HL.i],o=q.opts[i],L=q.L;HL.lock=true;
 [...$('hlBody').querySelectorAll('.answer')].forEach((b,k)=>{if(q.opts[k].ok)b.classList.add('ok');else if(k===i)b.classList.add('no');b.disabled=true});
 const pk=$('hlBody').querySelector('[data-act="pick"]');if(pk)pk.disabled=true;
 let fb=`<b lang="zh-CN">${L.l}</b> = <span lang="zh-CN">${esc(L.n)}</span>`+(q.w?` · <span lang="zh-CN">${hiW(q.w[0],L.l)}</span> <small>${esc(q.w[1])}</small>`:''),say=q.w?q.w[0]:L.n;
 if(q.t==='fam'){fb=q.fb;say=q.fsay}
 else if(q.t==='comb'||q.t==='hearS'){fb=`<span lang="zh-CN">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span>`;say=q.ans}
 if(q.t==='miss'){const b=$('hlBody').querySelector('.hblank');if(b){b.textContent=[...q.w[0]][q.idx];b.classList.add('in')}}
 hResult(q,o.ok,fb,say)}
function hMatchTap(side,i){const q=HL.qs[HL.i],m=HL.m;if(!m||HL.lock)return;const ko=S.lang==='ko';
 const btn=$('hlBody').querySelector(side==='l'?`[data-ml="${i}"]`:`[data-mr="${i}"]`);if(!btn||btn.disabled)return;
 if(side==='r'){sayA(q.auds[i].n);m.r=i;$('hlBody').querySelectorAll('.hmR').forEach(b=>b.classList.toggle('sel',b===btn));$('hlBody').querySelector('.hmlets').classList.add('ready');$('hFb').textContent='';return}
 if(m.r==null){$('hFb').textContent=ko?'먼저 왼쪽 소리를 눌러 들어 보세요':'Önce soldaki bir sese dokun ve dinle';const r=$('hlBody').querySelector('.hmR:not(:disabled)');if(r){r.classList.remove('nudge');void r.offsetWidth;r.classList.add('nudge')}return}
 const bl=btn,br=$('hlBody').querySelector(`[data-mr="${m.r}"]`);
 if(q.lets[i]===q.auds[m.r]){[bl,br].forEach(b=>{b.classList.remove('sel');b.classList.add('ok');b.disabled=true});br.querySelector('span').textContent=q.auds[m.r].n;m.done++;try{BGM.sfx('ok')}catch(e){}}
 else{m.miss++;bl.classList.add('no');setTimeout(()=>bl.classList.remove('no'),500);try{BGM.sfx('no')}catch(e){}$('hFb').textContent=ko?'다시 들어 보고 골라요':'Tekrar dinle ve seç';return}
 m.r=null;$('hlBody').querySelector('.hmlets').classList.remove('ready');
 if(m.done===q.lets.length){HL.lock=true;const ok=m.miss<=1;hResult(q,ok,m.miss?(ko?`실수 ${m.miss}번`:`${m.miss} hata`)+(ok?(ko?' · 잘했어요!':' · Güzel!'):(ko?' · 다시 연습해 봐요':' · biraz daha pratik')):(ko?'모두 맞혔어요!':'Hepsi doğru!'),null)}}
function hFinish(){const n=HL.qs.length,sc=HL.score,st=sc>=n?3:sc>=Math.ceil(n*.7)?2:sc>0?1:0,ko=S.lang==='ko';S.a0=S.a0||{};
 if(HL.L)S.a0[HL.L.l]=Math.max(S.a0[HL.L.l]||0,st);
 if(sc)gain(sc);save();played=true;try{gcEv('tr/a0/'+(HL.L?HL.L.l:'test-'+HL.G.id))}catch(e){}
 const next=HL.L?A0L[A0L.indexOf(HL.L)+1]:null;
 $('hlProg').style.width='100%';$('hlCount').textContent='';
 const title=st===3?(ko?'완벽해요!':'Mükemmel!'):st===2?(ko?'잘했어요!':'Çok iyi!'):(ko?'조금만 더 연습해요':'Biraz daha pratik yapalım');
 $('hlBody').innerHTML=`<div class="hcard done"><div class="rmini">${art()}</div><h2>${title}</h2>${a0Stars(st)}
  <p>${ko?`${n}문제 중 ${sc}개 정답 · 양분 +${sc}`:`${n} sorudan ${sc} doğru · +${sc} besin`}</p></div>
  <div class="hbtns"><button class="secondary" type="button" data-act="again">${ko?'다시 하기':'Tekrar'}</button>${next?`<button class="primary" type="button" data-act="next">${ko?'다음 글자':'Sonraki harf'} <b lang="zh-CN">${next.l}</b> →</button>`:`<button class="primary" type="button" data-act="hub">${ko?'목록으로':'Listeye dön'}</button>`}</div>`;
 try{$('hlBody').querySelector('.rmini').classList.add('happy')}catch(e){}}

// ---------- Hece sekmesi: ünsüz × ünlü birleştir (가나다… / 아야어여… / 고노도… / 갸냐댜…) ----------
const GN_C=['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'],GN_V=['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ','ㅡ','ㅣ'];
let gnT=null,GANADA=[];
function gnList(){const m=S.gnMode==='v'?'v':'c';return m==='c'?GN_C.map(c=>syl(c,S.gnV||'ㅏ')):GN_V.map(v=>syl(S.gnC||'ㅇ',v))}
function ganadaHTML(ko){const m=S.gnMode==='v'?'v':'c',fixV=S.gnV||'ㅏ',fixC=S.gnC||'ㅇ';GANADA=gnList();
 const chips=(m==='c'?GN_V:GN_C).map(x=>`<button class="gnchip${(m==='c'?fixV:fixC)===x?' on':''} ${m==='c'?'v':'c'}" type="button" data-gfix="${x}" lang="zh-CN">${x}</button>`).join('');
 return `<section class="hsec gnd"><div class="gnmode"><button type="button" class="${m==='c'?'on':''}" data-gmode="c"><b lang="zh-CN">가나다</b><small>${ko?'자음 바꾸기':'Ünsüzleri değiştir'}</small></button><button type="button" class="${m==='v'?'on':''}" data-gmode="v"><b lang="zh-CN">아야어여</b><small>${ko?'모음 바꾸기':'Ünlüleri değiştir'}</small></button></div>
 <p class="tiny gnlab">${m==='c'?(ko?'모음을 고르세요':'Bir ünlü seç'):(ko?'자음을 고르세요':'Bir ünsüz seç')}</p><div class="gnchips">${chips}</div>
 <div class="hsh gnh"><h3 lang="zh-CN">${GANADA.slice(0,4).join(' ')} …</h3><button class="hsecq" type="button" id="gnAll">${ko?'▶ 전체 듣기':'▶ Hepsini dinle'}</button></div>
 <div class="gngrid${m==='v'?' g5':''}">${GANADA.map((g,i)=>{const j=jamo(g);return `<button class="gnt" type="button" data-gn="${i}"><b lang="zh-CN">${g}</b><span class="gnp" lang="zh-CN"><i class="c">${j[0]}</i>+<i class="v">${j[1]}</i></span></button>`}).join('')}</div>
 <p class="tiny gntip">${ko?'자음(분홍) + 모음(파랑) = 한 글자. ㅇ은 앞에서 소리가 없어요: ㅇ + ㅏ = 아':'Ünsüz (pembe) + ünlü (mavi) = bir hece. ㅇ başta ses vermez: ㅇ + ㅏ = 아 (a)'}</p></section>`}
function gnStop(){clearTimeout(gnT);gnT=null;document.querySelectorAll('.gnt.on').forEach(b=>b.classList.remove('on'));const a=$('gnAll');if(a)a.textContent=S.lang==='ko'?'▶ 전체 듣기':'▶ Hepsini dinle'}
function gnSay(i){document.querySelectorAll('.gnt.on').forEach(b=>b.classList.remove('on'));const b=document.querySelector(`.gnt[data-gn="${i}"]`);if(b){b.classList.add('on');b.scrollIntoView({block:'nearest',behavior:'smooth'})}try{speak(GANADA[i],true)}catch(e){}}
function gnPlayAll(){if(gnT){gnStop();return}const a=$('gnAll');if(a)a.textContent=S.lang==='ko'?'■ 멈추기':'■ Durdur';let i=0;
 const step=()=>{if($('hangul').hidden||!document.querySelector('.gnd')){gnStop();return}if(i>=GANADA.length){gnT=setTimeout(gnStop,700);return}gnSay(i++);gnT=setTimeout(step,820)};step()}
function gnRefresh(){gnStop();const ko=S.lang==='ko';$('hList').innerHTML=ganadaHTML(ko);gtPre(GANADA,14)}
$('hTabs').addEventListener('click',e=>{gnStop();const b=e.target.closest('[data-ht]');if(!b)return;S.a0tab=b.dataset.ht;save();renderHangul();$('hList').scrollTop=0});
$('hList').addEventListener('click',e=>{const gm=e.target.closest('[data-gmode]');if(gm){S.gnMode=gm.dataset.gmode;save();gnRefresh();return}const gf=e.target.closest('[data-gfix]');if(gf){if(S.gnMode==='v')S.gnC=gf.dataset.gfix;else S.gnV=gf.dataset.gfix;save();gnRefresh();return}const gn=e.target.closest('[data-gn]');if(gn){if(gnT)gnStop();gnSay(+gn.dataset.gn);return}if(e.target.closest('#gnAll')){gnPlayAll();return}const t=e.target.closest('[data-l]');if(t){openLetter(t.dataset.l);return}const g=e.target.closest('[data-gt]');if(g)startGroupTest(g.dataset.gt)});
$('hlBody').addEventListener('click',e=>{
 const ml=e.target.closest('[data-ml]'),mr=e.target.closest('[data-mr]');if(ml){hMatchTap('l',+ml.dataset.ml);return}if(mr){hMatchTap('r',+mr.dataset.mr);return}
 const a=e.target.closest('.answer');
 if(a){const i=+a.dataset.i,q=HL.qs[HL.i];if(a.classList.contains('haud')){if(HL.lock)return;sayA(q.opts[i].say);HL.sel=i;$('hlBody').querySelectorAll('.haud').forEach(b=>b.classList.toggle('sel',b===a));const pk=$('hlBody').querySelector('[data-act="pick"]');if(pk)pk.disabled=false}else hAnswer(i);return}
 const s=e.target.closest('[data-say]');if(s){sayA(s.dataset.say);s.classList.remove('play');void s.offsetWidth;s.classList.add('play');return}
 const b=e.target.closest('[data-act]');if(!b)return;const act=b.dataset.act;
 if(act==='quiz')startLetterQuiz();else if(act==='pick')hAnswer(HL.sel);
 else if(act==='write')renderWrite();
 else if(act==='wreset'){if(HL.w&&!HL.lock){HL.w.reset();const f=$('hFb');if(f)f.textContent=''}}
 else if(act==='wdemo'){if(HL.w)HL.w.demo()}
 else if(act==='wgive'){const q=HL.qs[HL.i];if(HL.lock||!q)return;HL.lock=true;HL.w.reveal();hResult(q,false,`<span lang="zh-CN">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span>`,q.ans)}
 else if(act==='again'){if(HL.L){HL={L:HL.L,G:HL.L.g};startLetterQuiz()}else startGroupTest(HL.G.id)}
 else if(act==='next'){openLetter(A0L[A0L.indexOf(HL.L)+1].l)}else if(act==='hub'){HL=null;openHangul()}});
$('hBack').onclick=()=>{show('home');renderHome();if(played){played=false;setTimeout(waterCheer,350)}};
$('hlBack').onclick=()=>{HL=null;openHangul()};
// ---------- A0 · Hece Yapısı (음절 구조): 9 kalıp, 3 oyun ----------
// B = hece başı (초성), O = hece ortası (중성), S = hece sonu (종성/받침)
const SY_V='ㅏㅐㅑㅒㅓㅔㅕㅖㅣ',SY_H='ㅗㅛㅜㅠㅡ';
const SY_TYPES=['V','H','C','V1','H1','C1','V2','H2','C2'];
const SY_AREAS={V:`'b o'`,H:`'b b' 'o o'`,C:`'b o' 'x o'`,V1:`'b o' 's s'`,H1:`'b b' 'o o' 's s'`,C1:`'b o' 'x o' 's s'`,V2:`'b o' 's t'`,H2:`'b b' 'o o' 's t'`,C2:`'b o' 'x o' 's t'`};
const SY_EX={V:'가',H:'고',C:'과',V1:'각',H1:'곡',C1:'곽',V2:'닭',H2:'흙',C2:'왔'};
// [hece, Türkçe, 한국어]
const SY_WORDS={
 V:[['나','ben','나'],['차','çay / araba','차'],['개','köpek','개'],['새','kuş','새'],['이','diş / iki','이'],['배','armut / gemi','배']],
 H:[['코','burun','코'],['소','inek','소'],['무','turp','무'],['오','beş','오'],['구','dokuz','구'],['두','iki (두 개)','두']],
 C:[['와','vay! / gel','와'],['귀','kulak','귀'],['왜','neden','왜'],['뭐','ne','뭐'],['쥐','fare','쥐'],['회','çiğ balık','회']],
 V1:[['밥','pilav','밥'],['산','dağ','산'],['집','ev','집'],['책','kitap','책'],['강','nehir','강'],['밤','gece','밤']],
 H1:[['물','su','물'],['손','el','손'],['눈','göz / kar','눈'],['곰','ayı','곰'],['문','kapı','문'],['돈','para','돈']],
 C1:[['왕','kral','왕'],['월','ay (takvim)','월'],['원','won (para)','원'],['귤','mandalina','귤'],['뭘','neyi','뭘'],['권','cilt (kitap)','권']],
 V2:[['닭','tavuk','닭'],['값','fiyat','값'],['삶','hayat','삶'],['앉','otur- (앉다)','앉'],['있','var (있다)','있'],['읽','oku- (읽다)','읽']],
 H2:[['흙','toprak','흙'],['몫','pay','몫'],['볶','kavur- (볶다)','볶'],['굶','aç kal- (굶다)','굶'],['옮','taşı- (옮기다)','옮']],
 C2:[['왔','geldi (왔다)','왔'],['됐','oldu (됐다)','됐'],['뒀','koydu (뒀다)','뒀']]
};
const SY_CONS='ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ';
const SY_CV={'ㅘ':['ㅗ','ㅏ'],'ㅙ':['ㅗ','ㅐ'],'ㅚ':['ㅗ','ㅣ'],'ㅝ':['ㅜ','ㅓ'],'ㅞ':['ㅜ','ㅔ'],'ㅟ':['ㅜ','ㅣ'],'ㅢ':['ㅡ','ㅣ']};
function syParts(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;const b=CHO[Math.floor(c/588)],o=JUNG[Math.floor(c%588/28)],f=JONG[c%28];
 const fs=f==='ㄲ'?['ㄱ','ㄱ']:f==='ㅆ'?['ㅅ','ㅅ']:[...f];return{b,o,f:fs}}
function syType(ch){const p=syParts(ch);if(!p)return'V';const k=SY_V.includes(p.o)?'V':SY_H.includes(p.o)?'H':'C';return k+(p.f.length?String(p.f.length):'')}
function syCompose(b,o,s,t){const fin=s&&t?(s===t&&(s==='ㄱ'||s==='ㅅ')?(s==='ㄱ'?'ㄲ':'ㅆ'):s+t):(s||'');const fi=JONG.indexOf(fin),bi=CHO.indexOf(b),oi=JUNG.indexOf(o);
 if(fi<0||bi<0||oi<0)return'';return String.fromCharCode(0xAC00+(bi*21+oi)*28+fi)}
const SY_LAB={tr:{b:'B',o:'O',s:'S'},ko:{b:'초',o:'중',s:'종'}};
// kalıp çizimi: fill = {b,o,s,t} (harf ya da boş), mode: 'lab' (B/O/S) | 'jamo'
function syFrame(type,fill,cls){const ko=S.lang==='ko',L=SY_LAB[ko?'ko':'tr'],has=a=>SY_AREAS[type].includes(a),f=fill||{};
 const cell=(a,k)=>{const v=f[a]!=null?f[a]:(fill||a==='x'?'':L[k]);return `<i class="sya sy-${k}${f[a]===''?' empty':''}" data-slot="${a}" style="grid-area:${a}">${v?`<span lang="zh-CN">${esc(v)}</span>`:''}${a==='x'?'<em class="syarr">⤴</em>':''}</i>`};
 let h=cell('b','b');h+=cell('o','o');if(has('x'))h+=cell('x','o').replace('class="sya sy-o','class="sya sy-o syx');
 if(has('s'))h+=cell('s','s');if(has('t'))h+=cell('t','s')+'<em class="sydbl">↔</em>';
 const rows={V:'1fr',H:'1fr 1fr',C:'1fr 1fr',V1:'1.3fr 1fr',V2:'1.3fr 1fr'}[type]||'1fr 1fr 1fr';
 return `<div class="syf ${cls||''}" style="grid-template-areas:${SY_AREAS[type]};grid-template-rows:${rows}">${h}</div>`}

// Deongi'nin evi: her doğru hecede bir parça (9 parça)
function syHouse(n,fresh,deo){const O='#5b4636',P=[
 `<rect x="34" y="98" width="132" height="10" rx="2" fill="#b9aa95" stroke="${O}" stroke-width="2"/><path d="M48 98v10M70 98v10M92 98v10M114 98v10M136 98v10M154 98v10" stroke="${O}" stroke-width="1" opacity=".4"/>`,
 `<rect x="42" y="60" width="58" height="38" fill="#fff4dc" stroke="${O}" stroke-width="2"/><path d="M42 72h58M42 85h58" stroke="#e6d6b0" stroke-width="1.4"/>`,
 `<rect x="100" y="60" width="58" height="38" fill="#fff4dc" stroke="${O}" stroke-width="2"/><path d="M100 72h58M100 85h58" stroke="#e6d6b0" stroke-width="1.4"/>`,
 `<rect x="89" y="72" width="22" height="26" rx="2" fill="#a8693a" stroke="${O}" stroke-width="2"/><path d="M100 72v26" stroke="${O}" stroke-width="1.2"/><circle cx="96" cy="86" r="1.5" fill="#f2c94c"/><circle cx="104" cy="86" r="1.5" fill="#f2c94c"/>`,
 `<rect x="53" y="68" width="22" height="18" fill="#9fd3ea" stroke="${O}" stroke-width="2"/><path d="M64 68v18M53 77h22" stroke="#fff" stroke-width="2"/><path d="M53 68h22" stroke="${O}" stroke-width="2"/>`,
 `<rect x="125" y="68" width="22" height="18" fill="#9fd3ea" stroke="${O}" stroke-width="2"/><path d="M136 68v18M125 77h22" stroke="#fff" stroke-width="2"/>`,
 `<path d="M24 62Q36 58 44 46L100 32L156 46Q164 58 176 62Q100 52 24 62Z" fill="#4a5873" stroke="${O}" stroke-width="2"/><path d="M40 52Q100 40 160 52" stroke="#6d7d9a" stroke-width="2" fill="none"/><path d="M34 57Q100 46 166 57" stroke="#6d7d9a" stroke-width="2" fill="none"/><path d="M92 32Q100 28 108 32" stroke="${O}" stroke-width="3" fill="none"/>`,
 `<rect x="128" y="30" width="11" height="16" fill="#c4704e" stroke="${O}" stroke-width="2"/><g fill="#e8453c" stroke="${O}" stroke-width="1"><path d="M30 98q-4-10 2-14q2 6 2 14z"/><path d="M170 98q4-10-2-14q-2 6-2 14z"/></g><path d="M32 98v-8M168 98v-8" stroke="#4f9a55" stroke-width="2"/><rect x="26" y="96" width="12" height="8" rx="1.5" fill="#3f6fa8" stroke="${O}" stroke-width="1.4"/><rect x="162" y="96" width="12" height="8" rx="1.5" fill="#3f6fa8" stroke="${O}" stroke-width="1.4"/>`,
 `<rect x="82" y="50" width="36" height="12" rx="3" fill="#fffaf0" stroke="#e2b75a" stroke-width="1.6"/><text x="100" y="59" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0b4da2" font-family="Noto Sans KR,sans-serif">덩이네 집</text><path d="M139 30V12" stroke="#ddd" stroke-width="1.6"/><path d="M139.5 12h16v10h-16z" fill="#e30a17"/><circle cx="145" cy="17" r="3" fill="#fff"/><circle cx="146" cy="17" r="2.4" fill="#e30a17"/>`
 ];
 const ghost=`<g fill="none" stroke="#c9bfae" stroke-width="1.4" stroke-dasharray="3 3"><rect x="34" y="98" width="132" height="10"/><rect x="42" y="60" width="116" height="38"/><path d="M24 62Q36 58 44 46L100 32L156 46Q164 58 176 62"/></g>`;
 const d=deo?`<g class="hdeo">${art().replace('<svg ','<svg x="70" y="50" width="60" height="62" ')}</g>`:'';
 return `<svg viewBox="0 0 200 112" class="hsvg"><ellipse cx="100" cy="109" rx="92" ry="4" fill="#c9dcae"/>${ghost}${P.slice(0,n).map((p,i)=>`<g class="${fresh&&i===n-1?'hnew':''}">${p}</g>`).join('')}${d}</svg>`}
let SY=null;
function syStars(g){S.sy=S.sy||{};return S.sy[g]||0}
function syHubHTML(ko){const L=SY_LAB[ko?'ko':'tr'];
 const leg=ko?`<span class="sy-b">초 = 첫소리 (자음)</span><span class="sy-o">중 = 가운데 (모음)</span><span class="sy-s">종 = 받침 (자음)</span><span class="sy-o">⤴ 겹모음</span><span class="sy-s">↔ 겹받침</span>`:`<span class="sy-b">B = Hece başı (ünsüz)</span><span class="sy-o">O = Hece ortası (ünlü)</span><span class="sy-s">S = Hece sonu (ünsüz)</span><span class="sy-o">⤴ Birleşik ünlü</span><span class="sy-s">↔ Birleşik ünsüz</span>`;
 const games=[['g1','↔↕',ko?'1. 모음 방향 찾기':'1. Ünlü nereye?',ko?'자음 옆? 아래? 모음을 보고 골라요':'Ünlü ünsüzün yanına mı, altına mı gelir?'],
  ['g2','🏠',ko?'2. 덩이의 블록 집 짓기':'2. Deongi\'nin evini kur',ko?'글자를 완성할 때마다 덩이의 집이 한 칸씩 올라가요':'Her heceyi kurdukça Deongi\'nin evi yükselir'],
  ['g3','🔍',ko?'3. 어느 틀일까?':'3. Hangi kalıp?',ko?'글자를 보고 맞는 틀 고르기':'Heceye bak, doğru kalıbı seç']];
 return `<section class="hsec syhub"><div class="hsh"><h3>${ko?'한글 음절의 9가지 틀':'Hangıl hecesinin 9 kalıbı'}</h3></div>
 <p class="tiny sytip">${ko?'한글은 낱자를 블록처럼 쌓아 한 글자를 만들어요. 틀을 눌러 예시를 들어 보세요.':'Hangıl\'da harfler blok gibi üst üste dizilip tek bir hece olur. Örneği dinlemek için bir kalıba dokun.'}</p>
 <div class="sygrid">${SY_TYPES.map(k=>`<button class="sycard" type="button" data-sy-ex="${k}">${syFrame(k)}<b lang="zh-CN">${SY_EX[k]}</b></button>`).join('')}</div>
 <div class="syleg">${leg}</div>
 <div class="sygames">${games.map(([g,ic,t,d])=>`<button class="sygame" type="button" data-sy-go="${g}"><span class="syic">${ic}</span><span class="sygt"><b>${t}</b><small>${d}</small></span>${a0Stars(syStars(g))}</button>`).join('')}</div></section>`}
function syTabStars(){return['g1','g2','g3'].reduce((a,g)=>a+syStars(g),0)}
// ---- oyun akışı ----
function syStart(g){SY={g,i:0,score:0,lock:false,qs:g==='g1'?syQsDir():g==='g2'?syQsBuild():syQsFrame()};HL=null;show('hlesson');syRender()}
function syQsDir(){const v=shufA([...'ㅏㅓㅣㅑㅕㅐㅔ']).slice(0,4),h=shufA([...'ㅗㅜㅡㅛㅠ']).slice(0,4),c=shufA([...'ㅘㅝㅟㅢㅚ']).slice(0,2);return shufA([...v,...h,...c]).map(o=>({o}))}
function syQsBuild(){return SY_TYPES.map(k=>({w:shufA(SY_WORDS[k])[0]}))}
function syQsFrame(){const pool=SY_TYPES.flatMap(k=>SY_WORDS[k]),pick=shufA(SY_TYPES).concat(shufA(SY_TYPES)).slice(0,10);
 return pick.map(k=>{const w=shufA(SY_WORDS[k])[0],row=SY_TYPES.filter(x=>x!==k&&(x[0]===k[0]||x.slice(1)===k.slice(1))),others=shufA(row).slice(0,2),rest=shufA(SY_TYPES.filter(x=>x!==k&&!others.includes(x))).slice(0,1);return{w,k,opts:shufA([k,...others,...rest])}})}
function syProg(){$('hlProg').style.width=(SY.i/SY.qs.length*100)+'%';$('hlCount').textContent=`${SY.i+1} / ${SY.qs.length}`}
function syRender(){if(!SY)return;const ko=S.lang==='ko',q=SY.qs[SY.i];SY.lock=false;syProg();
 if(SY.g==='g1'){const opts=[['V',ko?'모음이 오른쪽':'Ünlü sağda'],['H',ko?'모음이 아래':'Ünlü altta'],['C',ko?'아래 + 오른쪽':'Alt + sağ']];
  $('hlBody').innerHTML=`<div class="hcard sycard1"><span class="qkind">${ko?'모음 방향 찾기':'Ünlü nereye?'}</span><div class="hbig" lang="zh-CN">${q.o}</div>
  <p class="tiny">${ko?'이 모음은 자음(ㅇ)의 어디에 붙을까요?':'Bu ünlü, ünsüzün (ㅇ) neresine gelir?'}</p><p class="hfb" id="hFb"></p></div>
  <div class="syopts">${opts.map(([k,t])=>`<button class="syopt" type="button" data-sy-a="${k}">${syFrame(k,{b:'ㅇ',o:'?'})}<span>${t}</span></button>`).join('')}</div>`}
 else if(SY.g==='g2'){const w=q.w,p=syParts(w[0]),k=syType(w[0]);
  const ov=SY_CV[p.o]||[p.o],need=[p.b,...ov,...p.f],dc=shufA([...SY_CONS].filter(c=>!need.includes(c))).slice(0,2),dv=shufA([...'ㅏㅓㅗㅜㅡㅣ'].filter(v=>!ov.includes(v))).slice(0,1);
  q.k=k;q.p=p;q.ov=ov;q.fill={b:'',o:'',s:'',t:'',x:''};q.tiles=shufA([...need,...dc,...dv]).map((l,id)=>({l,id,used:false}));q.miss=q.miss||0;
  $('hlBody').innerHTML=`<div class="syhouse" id="syHouse">${syHouse(SY.i,false)}<span class="syhn">${SY.i}/9</span></div><div class="hcard sybuild"><span class="qkind">${ko?'블록 집 짓기':'Evi kur'} · ${esc(ko?'틀':'kalıp')} ${SY_TYPES.indexOf(k)+1}/9</span>
  <div class="sytarget"><button class="sysay" type="button" data-sy-say="${w[0]}">🔊</button><b class="syghost" lang="zh-CN">${w[0]}</b><small>${esc(ko?w[2]===w[0]?'':w[2]:w[1])}</small></div>
  <div class="sybox" id="syBox">${syFrame(k,q.fill,'big')}</div><p class="hfb" id="hFb">${ov.length>1?(ko?`겹모음! ${ov[0]} + ${ov[1]} = ${p.o}`:`Birleşik ünlü! ${ov[0]} + ${ov[1]} = ${p.o}`):(ko?'블록을 눌러 틀에 넣어요':'Bloklara dokunup kalıba yerleştir')}</p>
  <div class="sytiles" id="syTiles"></div></div>`;syTiles()}
 else{const w=q.w;
  $('hlBody').innerHTML=`<div class="hcard"><span class="qkind">${ko?'어느 틀일까?':'Hangi kalıp?'}</span><button class="hbig sybigsay" type="button" data-sy-say="${w[0]}" lang="zh-CN">${w[0]}</button><small class="sym">${esc(ko?'':w[1])}</small><p class="hfb" id="hFb"></p></div>
  <div class="syopts four">${q.opts.map(k=>`<button class="syopt" type="button" data-sy-a="${k}">${syFrame(k)}</button>`).join('')}</div>`;setTimeout(()=>sayA(w[0]),250)}
 $('hlBody').scrollTop=0}
function syTiles(){const q=SY.qs[SY.i];$('syTiles').innerHTML=q.tiles.map(t=>`<button class="sytile ${isV(t.l)?'v':'c'}${t.used?' used':''}" type="button" data-sy-t="${t.id}" ${t.used?'disabled':''} lang="zh-CN">${t.l}</button>`).join('');
 $('syBox').innerHTML=syFrame(q.k,q.fill,'big')}
function syPlace(id){const q=SY.qs[SY.i],t=q.tiles.find(x=>x.id===id);if(!t||t.used||SY.lock)return;
 const has=a=>SY_AREAS[q.k].includes(a),slot=isV(t.l)?(has('x')&&q.fill.x===''?'x':q.fill.o===''?'o':null):(q.fill.b===''?'b':has('s')&&q.fill.s===''?'s':has('t')&&q.fill.t===''?'t':null);
 if(!slot){const f=$('hFb');f.textContent=S.lang==='ko'?(isV(t.l)?'모음 칸이 이미 찼어요':'자음 칸이 이미 찼어요'):(isV(t.l)?'Ünlü yeri dolu':'Ünsüz yerleri dolu');return}
 q.fill[slot]=t.l;t.used=true;t.slot=slot;try{BGM.sfx('pop')}catch(e){}syTiles();
 const done=['b','o','x','s','t'].every(a=>!has(a)||q.fill[a]!=='');if(done)syCheckBuild()}
function syUnplace(slot){const q=SY.qs[SY.i];if(SY.lock||!q.fill||!q.fill[slot])return;const t=q.tiles.find(x=>x.used&&x.slot===slot);if(t){t.used=false;t.slot=null}q.fill[slot]='';syTiles()}
function syCheckBuild(){const q=SY.qs[SY.i],p=q.p,ko=S.lang==='ko',w=q.w;SY.lock=true;
 const want={b:p.b,x:q.ov.length>1?q.ov[0]:'',o:q.ov[q.ov.length-1],s:p.f[0]||'',t:p.f[1]||''},ok=q.fill.b===p.b&&q.fill.o===want.o&&(q.fill.x||'')===want.x&&(p.f[0]||'')===(q.fill.s||'')&&(p.f[1]||'')===(q.fill.t||'');
 if(ok){if(!q.miss)SY.score++;attend();try{BGM.sfx('ok')}catch(e){}$('syBox').classList.add('good');const hs=$('syHouse');if(hs)hs.innerHTML=syHouse(SY.i+1,true)+`<span class="syhn">${SY.i+1}/9</span>`;
  $('hFb').innerHTML=`<span lang="zh-CN">${[p.b,...q.ov,...p.f].join(' + ')} = <em>${w[0]}</em></span>${q.ov.length>1?` <small lang="zh-CN">(${q.ov.join('+')}=${p.o})</small>`:''} <small>${esc(ko?'':w[1])}</small>`;setTimeout(()=>sayA(w[0]),200);
  setTimeout(()=>{if(SY&&SY.qs[SY.i]===q)syNext()},1900)}
 else{q.miss++;try{BGM.sfx('no')}catch(e){}const s=$('hlesson');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');
  $('hFb').textContent=ko?'다시! 자리를 확인해요':'Tekrar dene! Yerlerini kontrol et';
  setTimeout(()=>{if(!SY||SY.qs[SY.i]!==q)return;['b','o','x','s','t'].forEach(a=>{if(q.fill[a]&&q.fill[a]!==want[a]){const t=q.tiles.find(x=>x.used&&x.slot===a);if(t){t.used=false;t.slot=null}q.fill[a]=''}});SY.lock=false;syTiles()},900)}}
function syAnswer(k){if(SY.lock)return;SY.lock=true;const q=SY.qs[SY.i],ko=S.lang==='ko';
 const right=SY.g==='g1'?(SY_V.includes(q.o)?'V':SY_H.includes(q.o)?'H':'C'):q.k,ok=k===right;
 $('hlBody').querySelectorAll('.syopt').forEach(b=>{if(b.dataset.syA===right)b.classList.add('ok');else if(b.dataset.syA===k)b.classList.add('no');b.disabled=true});
 attend();if(ok){SY.score++;try{BGM.sfx('ok')}catch(e){}}else{try{BGM.sfx('no')}catch(e){}const s=$('hlesson');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake')}
 let say,fb;
 if(SY.g==='g1'){say=syCompose('ㅇ',q.o);fb=`${syFrame(right,{b:'ㅇ',o:q.o},'mini')}<span lang="zh-CN">ㅇ + ${q.o} = <em>${say}</em></span>`}
 else{const p=syParts(q.w[0]);say=q.w[0];fb=`${syFrame(q.k,{b:p.b,o:p.o,s:p.f[0],t:p.f[1]},'mini')}<span lang="zh-CN">${[p.b,p.o,...p.f].join(' + ')} = <em>${say}</em></span>`}
 $('hFb').innerHTML=`<span class="syfb">${fb}</span>`;setTimeout(()=>sayA(say),250);
 setTimeout(()=>{if(SY&&SY.qs[SY.i]===q)syNext()},ok?1700:2700)}
function syNext(){SY.i++;if(SY.i<SY.qs.length)syRender();else syFinish()}
function syFinish(){const n=SY.qs.length,sc=SY.score,st=sc>=n?3:sc>=Math.ceil(n*.7)?2:sc>0?1:0,ko=S.lang==='ko';S.sy=S.sy||{};S.sy[SY.g]=Math.max(S.sy[SY.g]||0,st);
 if(sc)gain(sc);save();played=true;try{gcEv('tr/a0/hece-'+SY.g)}catch(e){}
 $('hlProg').style.width='100%';$('hlCount').textContent='';
 const title=st===3?(ko?'완벽해요!':'Mükemmel!'):st===2?(ko?'잘했어요!':'Çok iyi!'):(ko?'조금만 더 연습해요':'Biraz daha pratik yapalım'),nx=SY.g==='g1'?'g2':SY.g==='g2'?'g3':null;
 $('hlBody').innerHTML=`<div class="hcard done">${SY.g==='g2'?`<div class="syhouse fin">${syHouse(9,false,true)}</div><p class="tiny"><b>${ko?'덩이네 집 완성! 🏠':'Deongi\'nin evi tamam! 🏠'}</b></p>`:`<div class="rmini">${art()}</div>`}<h2>${title}</h2>${a0Stars(st)}<p class="tiny">${sc} / ${n}</p></div>
 <div class="hbtns"><button class="secondary" type="button" data-sy-go="${SY.g}">${ko?'다시 하기':'Tekrar'}</button>${nx?`<button class="primary" type="button" data-sy-go="${nx}">${ko?'다음 게임':'Sonraki oyun'} →</button>`:`<button class="primary" type="button" data-sy-hub="1">${ko?'목록으로':'Listeye dön'}</button>`}</div>`;
 try{if(st>=2)cheer()}catch(e){}}
$('hlBody').addEventListener('click',e=>{if(!SY)return;
 const go=e.target.closest('[data-sy-go]');if(go){syStart(go.dataset.syGo);return}
 if(e.target.closest('[data-sy-hub]')){SY=null;S.a0tab='s';openHangul();return}
 const sy=e.target.closest('[data-sy-say]');if(sy){sayA(sy.dataset.sySay);return}
 const a=e.target.closest('[data-sy-a]');if(a){syAnswer(a.dataset.syA);return}
 const t=e.target.closest('[data-sy-t]');if(t){syPlace(+t.dataset.syT);return}
 const sl=e.target.closest('#syBox [data-slot]');if(sl){syUnplace(sl.dataset.slot)}},true);
$('hList').addEventListener('click',e=>{const ex=e.target.closest('[data-sy-ex]');if(ex){const k=ex.dataset.syEx;sayA(SY_EX[k]);ex.classList.remove('play');void ex.offsetWidth;ex.classList.add('play');return}
 const go=e.target.closest('[data-sy-go]');if(go)syStart(go.dataset.syGo)});
$('hlBack').addEventListener('click',()=>{if(SY){SY=null;S.a0tab='s'}},true);

function openSoon2(m){$('soonArt').innerHTML=art();$('soonBadge').textContent='준비 중';$('soonTitle').textContent=m==='gram'?'문법':'쓰기';$('soonTxt').textContent=m==='gram'?'문법 자료를 준비하고 있어요. 그동안 단어와 짝꿍어휘를 입에 붙여 봐요!':'한자 쓰기 자료를 준비하고 있어요. 그동안 단어와 짝꿍어휘를 입에 붙여 봐요!';$('soonOk').textContent=t('ok');$('mSoon').hidden=false}
function openSoon(){const ko=S.lang==='ko';$('soonArt').innerHTML=art();$('soonBadge').textContent=ko?'개발 중':'Geliştiriliyor';$('soonTitle').textContent=ko?'A0 · 한글':'A0 · Hangıl';
 $('soonTxt').textContent=ko?'자음·모음과 글자마다 대표 단어 5개로 소리와 발음을 익히는 새 게임을 만들고 있어요. 곧 만나요!':'Ünsüzleri, ünlüleri ve her harf için 5 örnek kelimeyle Hangıl\'ın seslerini ve telaffuzunu öğreten yeni bir oyun hazırlıyoruz. Çok yakında!';
 $('soonOk').textContent=ko?'확인':'Tamam';$('mSoon').hidden=false}
$('soonOk').onclick=()=>{$('mSoon').hidden=true};$('mSoon').addEventListener('click',e=>{if(e.target.id==='mSoon')$('mSoon').hidden=true});
$('selUnit').onchange=e=>{S.unit=e.target.value;save();renderHome()};

// ---------- seçenekler: aynı bölüm, aynı tür, birbirine yakın ----------
function rankCands(e,list){
 // 같은 종류(명사 / 동사·형용사 / 인사·표현), 같은 모양(한 단어 / 여러 단어), 비슷한 길이의 뜻을 먼저 골라 엉뚱한 보기를 막아요
 const kind=w=>{const k=String(w.tr||'').trim();return /[?!]$|요[.!?]?$|세요/.test(k)?'x':/^[~～]/.test(k)?'g':w.verb?'v':'n'},multi=w=>String(w.ko||'').length>2,ek=kind(e),em=multi(e),el=String(e.tr||'').length;
 const sc=x=>(kind(x)!==ek?120:0)+(multi(x)!==em?45:0)+Math.min(Math.abs(String(x.tr||'').length-el)*.6,12)+(x.unit!==e.unit?10+Math.min(Math.abs(x.ui-e.ui),20):0)+(x.lv!==e.lv?50:0)+Math.random()*3;
 return list.map(x=>[sc(x),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
}
function optionsFor(e){
 let cand;
 if(e.parent){const w=e.parent,L=lvById(w.grp);
  const sib=shuffle(w.pairs.filter(p=>p!==e));
  const near=rankCands({...w,verb:e.verb},L.words.filter(x=>x!==w&&x.pairs.length));
  const others=near.flatMap(x=>{const ps=shuffle(x.pairs.slice());return ps.filter(p=>p.verb===e.verb).concat(ps.filter(p=>p.verb!==e.verb)).slice(0,1)});
  cand=[...sib,...others];
 }else{const L=lvById(e.grp);cand=rankCands(e,L.words.filter(x=>x!==e&&x.ko!==e.ko))}
 const wrong=[];
 for(const c of cand){if(clash(c.tr,e.tr)||wrong.some(w=>clash(w.tr,c.tr))||c.ko===e.ko)continue;wrong.push(c);if(wrong.length===3)break}
 return shuffle([e,...wrong]);
}

// ---------- test ----------
let state=null,deck=null,timer=null;
const SECONDS=12,BONUS_EXTRA=2,BASE=5,BONUS=3,STREAK_EVERY=5,STREAK_XP=3;
function show(id){['home','game','cards','prog','review','result','hangul','hlesson','yaz','daily','hman','gram','catrun','djump','tsc','hskx'].forEach(s=>$(s).hidden=s!==id);try{BGM.hush(id!=='home',IOSA&&['hlesson','hangul','yaz','tsc','hskx'].includes(id))}catch(e){}document.body.classList.toggle('ywide',id==='yaz'||id==='catrun')}
function buildQueue(){
 const score=w=>{const m=S.mem[w.id];return (m?m.c*2-m.w:-1)+Math.random()*1.5};
 // önce zayıf ve yeni kelimeler seçilir, sonra seçilen 10 kelimenin sırası tamamen karıştırılır
 const q=pool().slice().sort((x,y)=>score(x)-score(y)).slice(0,S.size||Infinity);
 // tekrar zamanı gelmiş 1–2 yanlış kelime normal teste de karışır (다시 만나기)
 const due=shuffle(dueIds().map(id=>BYID.get(id)).filter(w=>w&&(w.grp||(w.parent&&w.parent.grp))===S.lv&&!q.includes(w))).slice(0,q.length>=8?2:1);
 mixNext=new Set();if(due.length&&q.length>3){q.splice(q.length-due.length,due.length,...due);mixNext=new Set(due.map(w=>w.id))}
 return shuffle(q);
}
function start(kind,items){
 mixNext=new Set();const queue=items||(kind==='review'?shuffle(dueIds().sort((a,b)=>(S.rq[a]||{d:0}).d-(S.rq[b]||{d:0}).d).slice(0,20).map(id=>BYID.get(id)).filter(Boolean)):buildQueue());
 if(!queue.length)return;
 state={kind,queue,index:0,phase:'q',bonus:false,entry:null,options:[],correct:0,answered:0,xp:0,streak:0,bestStreak:0,mistakes:new Map(),offerBonus:false,chosen:null,again:new Set(),seen:new Set(),mixed:kind==='normal'&&!items?mixNext:new Set(),
  orig:queue.slice(),seed:kind==='ch'&&chIn?chIn.seed:(Math.random()*1e9)|0,ch:kind==='ch'?chIn:null,first:[],fms:0};
 if(kind==='ch')chIn=null;
 deck=null;gtPre(queue.slice(0,3).map(sayText));show('game');ask(false);
}
const sayText=e=>PRON[e.ko+'|'+e.hz]||e.ko;
const pyTag=(e,c)=>e&&e.hz?`<small class="${c||'qhz'}" lang="zh-Latn">${esc(e.hz)}</small>`:'';
function ask(bonus){
 clearInterval(timer);
 const item=state.queue[state.index];
 state.bonus=bonus;state.phase='q';state.chosen=null;
 state.entry=bonus?shuffle(item.pairs.slice())[0]:item;
 if(!bonus){state.reAskNow=state.seen.has(item.id);state.seen.add(item.id)}
 state.options=!bonus&&!state.reAskNow&&state.orig.includes(item)?seededOpts(state.entry,state.seed+state.orig.indexOf(item)*7919):optionsFor(state.entry);
 if(!bonus)state.qt0=performance.now();
 $('fb').hidden=true;
 renderQuestionText();
 $('answers').innerHTML=state.options.map((o,i)=>`<button class="answer" data-o="${esc(o.id)}"><span class="n">${i+1}</span><span>${esc(o.tr)}</span></button>`).join('');
 $('qMini').innerHTML=art();
 const secs=SECONDS+(bonus?BONUS_EXTRA:0)+(qzPic(state.entry)?4:0);// resme bakmak için biraz daha süre
 $('tLine').hidden=!S.timer;state.secs=secs;
 if(S.timer){state.deadline=performance.now()+secs*1000;tick();timer=setInterval(tick,100)}else $('gTime').textContent='';
 if(S.auto)speak(sayText(state.entry));
 gtPre(state.queue.slice(state.index+1,state.index+3).map(sayText));
 $('answers').querySelector('button').focus({preventScroll:true});
}
// deyim ve atasözlerinde yazma ekranındaki resim soruda da görünür
function qzPic(e){if(e.parent||!SPEC.includes(lvOf(e)))return'';const k=sayText(e);return YZSAJA[k]||SOKPIC[k]||''}
function renderQuestionText(){
 const e=state.entry,item=state.queue[state.index],m=S.mem[item.id];
 $('gCount').textContent=`${state.index+1} / ${state.queue.length}`;
 $('gXp').textContent=`+${state.xp} ${t('nutrient').toLowerCase()}`;
 $('gProg').style.width=(state.index/state.queue.length*100)+'%';
 $('gMode').textContent=S.timer?t('modeTimed'):t('modeFree');
 const k=$('qKind'),lvName=lvById(lvOf(item)).name;
 if(state.bonus){k.textContent=t('kBonus');k.className='qkind bonus'}
 else if(item.parent){k.textContent=t('kPairRev');k.className='qkind rev'}
 else if(state.reAskNow){k.textContent=L2('↺ Tekrar karşılaşma','↺ 다시 만나기')+' · '+lvName;k.className='qkind rev'}
 else if(state.kind==='review'||(state.mixed&&state.mixed.has(item.id))){k.textContent=t('kRev')+' · '+lvName;k.className='qkind rev'}
 else if(state.kind==='ch'){k.textContent=L2('⚔️ Meydan okuma','⚔️ 도전장')+' · '+lvName;k.className='qkind'}
 else{k.textContent=(m?t('kBase'):t('kNew'))+' · '+lvName;k.className='qkind'}
 $('qIns').textContent=e.parent?t('qPair'):e.hanja?t('qHanja'):t('qWord');
 {const qp=$('qPic'),pic=qzPic(e);if(qp.dataset.k!==(pic?e.id:'')){qp.innerHTML=pic;qp.dataset.k=pic?e.id:''}qp.hidden=!pic;$('game').classList.toggle('haspic',!!pic)}$('qWord').textContent=e.ko;$('qWord').insertAdjacentHTML('beforeend',numTag(e));if(S.py!==false)$('qWord').insertAdjacentHTML('beforeend',pyTag(e));if(e.lit)$('qWord').insertAdjacentHTML('beforeend',`<small class="qlit" lang="tr">(${esc(e.lit)})</small>`);$('qWord').classList.toggle('long',e.ko.length>6);
}
function tick(){
 if(!state||state.phase!=='q'||!$('mLv').hidden)return;
 const left=Math.max(0,(state.deadline-performance.now())/1000);
 $('gTimer').style.width=(left/state.secs*100)+'%';
 $('gTime').textContent=t('sec',left.toFixed(1));
 $('tLine').classList.toggle('urgent',left<=3);$('gTime').classList.toggle('urgent',left<=3);
 if(left<=0)answer(null);
}
function addRetry(id){if(!S.retry.includes(id))S.retry=[...S.retry,id].slice(-200);S.rq[id]={s:0,d:dayNo()}}
function gain(n){const before=S.level;S.xp+=n;S.level=Math.max(S.level,levelOf(S.xp));if(S.level>before&&!S.lvF)S.lvF=before;save();if(S.lvF)evBak(350)}
function answer(id){
 if(!state||state.phase!=='q')return;
 clearInterval(timer);state.phase='fb';
 const e=state.entry,item=state.queue[state.index],bonus=state.bonus,correct=id===e.id;
 state.chosen=id&&!correct?state.options.find(o=>o.id===id):null;state.timeout=id===null;
 document.querySelectorAll('.answer').forEach(b=>{b.disabled=true;const o=b.dataset.o;b.classList.add(o===e.id?'ok':o===id?'no':'dim')});
 if(S.auto)setTimeout(()=>{if(state&&state.entry===e)speak(sayText(e))},350);// otomatik okuma: cevaptan sonra doğru kelime bir kez daha
 if(!bonus){
  state.answered++;if(correct)state.correct++;
  if(state.kind==='ch'){todayN();if(!S.act.includes(S.dd.d)){S.act=[...S.act,S.dd.d].slice(-2000);save()}}// meydan okuma: yalnızca yoklama, çalışma kaydı yok
  else{const m=S.mem[item.id]||(S.mem[item.id]={c:0,w:0});if(correct)m.c++;else m.w++;
   if(correct)rqRight(item.id);
   studied(1);try{JR.word(item.id,correct)}catch(e){}}
  if(!state.reAskNow){state.first.push({id:item.id,ok:correct});state.fms+=performance.now()-(state.qt0||performance.now())}
 }
 if(!correct){state.mistakes.set(e.id,e);if(state.kind!=='ch')addRetry(e.id)}
 else if(bonus)rqRight(e.id);
 // yanlış kelimeler turun sonunda Tekrar listesine gider (aynı turda tekrar sorulmaz)
 state.reask=false;
 if(state.kind==='ob'&&!bonus){if(!correct){state.queue.splice(Math.min(state.index+4,state.queue.length),0,item);state.reask=true}ONB.ans(item.id,correct,state.queue.slice(state.index+1).map(w=>w.id))}
 let g=0,sb=0;
 if(!bonus){state.streak=correct?state.streak+1:0;state.bestStreak=Math.max(state.bestStreak,state.streak);S.best=Math.max(S.best,state.streak);
  }
 if(correct&&state.kind!=='ch')g=(bonus?BONUS:BASE)+sb;
 state.gain=g;state.sb=sb;state.correctNow=correct;state.xp+=g;
 state.offerBonus=state.kind!=='ch'&&!bonus&&correct&&!item.parent&&item.pairs.length>0;
 if(correct){$('qMini').classList.add('happy');setTimeout(()=>$('qMini').classList.remove('happy'),1500)}
 BGM.sfx(correct?'ok':'no');if(!correct&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const gm=$('game');gm.addEventListener('animationend',()=>gm.classList.remove('shake'),{once:true});gm.classList.remove('shake');void gm.offsetWidth;gm.classList.add('shake');setTimeout(()=>gm.classList.remove('shake'),600)}
 renderFeedback();const fbAt=state;setTimeout(()=>{if(state!==fbAt||state.phase!=='fb')return;$('fb').hidden=false;$('fNext').focus({preventScroll:true})},correct?750:650);
 gain(g);
}
function renderFeedback(){
 const e=state.entry,correct=state.correctNow;
 $('fIcon').textContent=correct?'✓':state.timeout?'◷':'↻';$('fIcon').className='ficon'+(correct?'':' no');
 $('fTitle').textContent=correct?(state.sb?t('streakT',state.streak):t('right')):state.timeout?t('timeup'):t('wrong');
 $('fReward').textContent=state.kind==='ch'?'':correct?t('plus',state.gain,state.sb):state.bonus?t('bonusFree'):state.reask?L2('Birazdan bir kez daha soracağım ↺','조금 뒤에 한 번 더 물어볼게요 ↺'):t('willRepeat');
 $('fWord').textContent=e.ko;$('fWord').insertAdjacentHTML('beforeend',pyTag(e,'fpy'));$('fMean').textContent=e.tr;
 const w=e.parent||e;
 $('fPairs').innerHTML=(w.lit&&!state.offerBonus?`<span class="note">(${esc(w.lit)}) → ${esc(w.tr)}</span>`:'')+(w.note&&!state.offerBonus?`<span class="note">${esc(w.note)}</span>`:'')+(!state.offerBonus?w.pairs:[]).map(p=>`<span>${esc(p.ko)} ${pyTag(p,'ppy')} ${esc(p.tr)}</span>`).join('');
 $('fMine').hidden=!state.chosen;if(state.chosen){const c=state.chosen,ck=sayText(c)||c.ko;$('fMine').innerHTML=`${esc(t('mine'))}<b>${esc(c.tr)}</b> = <button type="button" class="fmko" data-say="${esc(ck)}">🔊 ${esc(c.ko)} ${esc(c.hz||'')}</button>`;const bt=$('fMine').querySelector('.fmko');if(bt)bt.onclick=ev=>{ev.stopPropagation();speak(bt.dataset.say,true)}}
 $('fNote').textContent=state.offerBonus?t('askBonus'):correct?t('sayIt'):'';
 const last=state.index===state.queue.length-1;
 $('fNext').textContent=state.offerBonus?t('bonusBtn'):last?t('seeRes'):t('next');
}
function advance(){if(state.index>=state.queue.length-1){if(state.kind==='ob'&&ONB.revDone())return;finish();return}state.index++;ask(false)}
$('answers').addEventListener('click',e=>{const b=e.target.closest('.answer');if(b)answer(b.dataset.o)});
$('fNext').onclick=()=>{if(state.offerBonus){state.offerBonus=false;ask(true)}else advance()};
$('qSay').onclick=()=>speak(sayText(state.entry),true);
$('fSay').onclick=()=>speak(sayText(state.entry),true);
$('bQuit').onclick=()=>{clearInterval(timer);if(state.kind==='ob'&&ONB.kaldi()){state=null;show('home');renderHome();return}if(state.answered)finish();else{state=null;show('home');renderHome()}};

// ---------- kartlar (çevirmeli) ----------
// bir bölüm seçiliyse: bölümün TÜM kartları sırayla; kaldığın yerden devam; bildiklerin sonraki turda çıkmaz
function unitDeck(){if(!S.unit||S.unit==='all')return null;const ws=pool();if(!ws.length)return null;const key=S.lv+'|'+S.unit;S.cd=S.cd||{};let c=S.cd[key];
 if(!c||!c.rest||!c.rest.length){const kn=new Set((c&&c.kn)||[]);let rem=ws.filter(w=>!kn.has(w.id));if(!rem.length){kn.clear();rem=ws}c={rest:rem.map(w=>w.id),kn:[...kn],n:rem.length,round:((c&&c.round)||0)+1};S.cd[key]=c;save()}
 const list=c.rest.map(id=>BYID.get(id)).filter(Boolean);if(!list.length){delete S.cd[key];return null}return{key,c,list}}
function startCards(items,ob){
 const ud=items?null:unitDeck();const list=ud?ud.list:(items||buildQueue());if(!list.length)return;
 state=null;deck={list:list.slice(),i:0,known:0,unknown:new Map(),xp:0,again:new Set(),unit:ud?ud.key:null,off:ud?ud.c.n-ud.list.length:ob?ob.off:0,tot:ud?ud.c.n:ob?ob.tot:0,round:ud?ud.c.round:0,ob:!!ob};
 show('cards');renderCard();
 try{['flip'].forEach(k=>{if(!FLIPS[k]){FLIPS[k]=new Audio('sfx/'+k+'.wav');FLIPS[k].preload='auto'}})}catch(e){}
}
function renderCard(){
 const w=deck.list[deck.i];$('flip').classList.remove('on');
 $('cCount').textContent=deck.unit||deck.ob?`${deck.off+deck.i+1} / ${deck.tot}${deck.round>1?L2(` · ${deck.round}. tur`,` · ${deck.round}바퀴`):''}`:`${deck.i+1} / ${deck.list.length}`;$('cKnown').textContent=t('knownN',deck.known);
 $('cProg').style.width=(deck.unit||deck.ob?(deck.off+deck.i)/deck.tot:deck.i/deck.list.length)*100+'%';
 const base=w.parent||w;
 $('cUnit').textContent=w.parent?t('kPairRev'):`${lvById(base.grp).name} · ${t('unitN',base.unit)}`;
 $('cFront').textContent=w.ko;$('cFront').insertAdjacentHTML('beforeend',numTag(w));if(S.py!==false)$('cFront').insertAdjacentHTML('beforeend',pyTag(w));$('cFront').classList.toggle('long',w.ko.length>6);
 $('cBackKo').innerHTML=`<span>${esc(w.ko)}${pyTag(w,'fpy')}</span><button class="say sm" data-say="${esc(w.id)}" aria-label="${esc(t('listen'))}">${SPK}</button>`;
 $('cBackTr').innerHTML=(w.lit?`<small class="qlit">(${esc(w.lit)})</small>`:'')+esc(w.tr);{const pk=sayText(w),pic=w.parent?'':(YZSAJA[pk]||(typeof SOKPIC!=='undefined'?SOKPIC[pk]:'')||'');$('cPic').innerHTML=pic;$('cPic').hidden=!pic}
 $('cPairs').innerHTML=(w.note?`<li class="note"><div><span>${esc(w.note)}</span></div></li>`:'')+(w.pairs||[]).map(p=>`<li><div><b>${esc(p.ko)} ${pyTag(p,'ppy')}</b><span>${esc(p.tr)}</span></div><button class="say sm" data-say="${esc(p.id)}" aria-label="${esc(t('listen'))}">${SPK}</button></li>`).join('');
 $('cSwNo').textContent='← '+t('kNoBtn').replace('↺ ','');$('cSwYes').textContent=t('kYesBtn').replace('✓ ','')+' →';$('cNoL').textContent=t('kNoBtn').replace('↺ ','');$('cYesL').textContent=t('kYesBtn').replace('✓ ','');$('cNoN').textContent=deck.unknown.size;$('cYesN').textContent=deck.known;$('cOvl').className='covl';$('cOvl').style.opacity=0;$('cPNo').classList.remove('on');$('cPYes').classList.remove('on');const dg=$('cDrag');dg.className='cdrag';dg.style.transform='';dg.style.opacity='';
 gtPre([sayText(w),...(w.pairs||[]).map(p=>p.ko),...deck.list.slice(deck.i+1,deck.i+3).map(sayText)]);
 if(S.auto)setTimeout(()=>{if(deck&&deck.list[deck.i]===w&&!$('cards').hidden)speak(sayText(w))},250);// otomatik okuma açıksa: yeni kart çıkınca Korece bir kez
}
// kart çevirme sesi: her çevirmede 스르륵 (hışırtı), anlam yüzü açılınca 뾰로롱 (ayrı <audio>, web sesi kapalı olsa da çalar)
const FLIPS={};function flipSfx(back){if(S.sfx===false)return;try{const k='flip';const base=FLIPS[k]||(FLIPS[k]=new Audio('sfx/'+k+'.wav'));const a=base.paused?base:base.cloneNode();a.volume=.75;a.currentTime=0;a.play().catch(()=>{})}catch(e){}}
function cardFlip(){const on=$('flip').classList.toggle('on');flipSfx(on)}
$('flip').addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){e.stopPropagation();speak(sayText(BYID.get(s.dataset.say)),true);return}cardFlip()});
function cardAnswer(knew){
 if(!deck||$('cards').hidden)return;const w=deck.list[deck.i];
 const m=S.mem[w.id]||(S.mem[w.id]={c:0,w:0});
 attend();// kartlar: yoklama ve süre sayılır, bugünün hedefine sayılmaz
 if(knew){m.c++;deck.known++;deck.xp+=1;rqRight(w.id);gain(1)}
 else{m.w++;deck.unknown.set(w.id,w);addRetry(w.id);if(!deck.unit&&!deck.ob&&!deck.again.has(w.id)){deck.again.add(w.id);deck.list.push(w)}save()}
 if(deck.unit){const c=S.cd&&S.cd[deck.unit];if(c){if(knew&&!c.kn.includes(w.id))c.kn.push(w.id);c.rest=deck.list.slice(deck.i+1).map(x=>x.id);save()}}
 if(deck.ob){ONB.card1(w.id,knew);if(deck.i>=deck.list.length-1){deck=null;ONB.cDone();return}}
 if(deck.i>=deck.list.length-1){deck.done=1;finishCards();return}
 deck.i++;renderCard();
}

$('cQuit').onclick=()=>{if(deck.i&&!deck.ob)finishCards();else{deck=null;show('home');renderHome()}};
// GoatCounter: bitirilen oyunları say (çerez yok, kişisel veri yok)
function gcEv(p){try{const g=window.goatcounter;if(g&&g.count)g.count({path:p,title:p,event:true})}catch(e){}}
function finishCards(){played=true;save();if(!deck.unit||deck.done||deck.i>=15)try{ONB.onFinish()}catch(e){}gcEv('tr/kart/'+S.lv);show('result');renderResult();adAfter()}
// kartı basılı tutup kaydır: sağa = biliyorum, sola = bilmiyorum
{const dg=$('cDrag');let st=null,moved=false;
 const setX=dx=>{dg.style.transform=`translateX(${dx}px) rotate(${(dx/18).toFixed(2)}deg)`;const k=Math.min(1,Math.abs(dx)/90),o=$('cOvl');o.className='covl'+(dx>0?' yes':dx<0?' no':'');$('cOvlT').textContent=dx>0?t('kYesBtn').replace('✓ ',''):t('kNoBtn').replace('↺ ','');o.style.opacity=Math.max(0,(Math.abs(dx)-12)/70).toFixed(2)>1?1:Math.max(0,(Math.abs(dx)-12)/70).toFixed(2);$('cPYes').classList.toggle('on',dx>30);$('cPNo').classList.toggle('on',dx<-30)};
 dg.addEventListener('pointerdown',e=>{if(e.button>0||!deck||dg.classList.contains('fly'))return;st={x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId,dx:0,drag:false};moved=false;dg.classList.remove('back')});
 dg.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;
  if(!st.drag){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)){st.drag=true;moved=true;try{dg.setPointerCapture(e.pointerId)}catch(_){}}else if(Math.abs(dy)>14){st=null;return}else return}
  st.dx=dx;setX(dx)});
 const end=e=>{if(!st||e.pointerId!==st.id)return;const s=st;st=null;if(!s.drag)return;const v=s.dx/Math.max(1,Date.now()-s.t);
  if(Math.abs(s.dx)>Math.min(110,dg.clientWidth*.28)||(Math.abs(s.dx)>40&&Math.abs(v)>.6)){const dir=s.dx>0?1:-1;dg.classList.add('fly');dg.style.transform=`translateX(${dir*(innerWidth+80)}px) rotate(${dir*24}deg)`;dg.style.opacity='0';
   try{BGM.sfx(dir>0?'ok':'pop')}catch(_){}setTimeout(()=>{cardAnswer(dir>0)},260)}
  else{dg.classList.add('back');setX(0)}};
 dg.addEventListener('pointerup',end);dg.addEventListener('pointercancel',end);
 dg.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true)}

// ---------- ilerleme tablosu ----------
function status(w){if(S.retry.includes(w.id))return 'rv';const m=S.mem[w.id];return m&&m.c>0?'ok':m?'rv':'no'}
let progLv=null,openUnits=new Set(),progOpen=false;
const lvBadge=n=>{const m=n.match(/^(.*?) · (.+)$/);return m?`${esc(m[1])} <em>${esc(m[2])}</em>`:esc(n)};// "TOPIK Ⅰ · 무료 500" → ad + küçük etiket
const segBar=(ok,rv,n)=>`<i class="ok" style="width:${ok/n*100}%"></i><i class="rv" style="width:${rv/n*100}%"></i>`;
const pctOf=(n,all)=>n?Math.max(1,Math.floor(n/all*100)):0;
function renderProg(){
 progLv=progLv||S.lv;const ko=S.lang==='ko';
 const all=ALL.filter(w=>status(w)==='ok').length,L=lvById(progLv),nm=x=>ko&&x.nameKo?x.nameKo:x.name;
 $('pTotal').textContent=`${all} / ${ALL.length}`;
 const lo=L.words.filter(w=>status(w)==='ok').length,lr=L.words.filter(w=>status(w)==='rv').length,N=L.words.length;
 $('pName').innerHTML=lvBadge(nm(L));$('pPct').textContent=pctOf(lo,N)+'%';$('pSeg').innerHTML=segBar(lo,lr,N);
 $('pLeg').innerHTML=[['ok','stLearned',lo],['rv','stReview',lr],['no','stNew',N-lo-lr]].map(([c,k,n])=>`<span><i class="st ${c}"></i>${esc(t(k))} <b>${n}</b></span>`).join('');
 $('pSel').setAttribute('aria-expanded',progOpen);$('pTabs').hidden=!progOpen;$('pList').hidden=progOpen;
 if(progOpen)$('pTabs').innerHTML=LEVELS.map(L=>{const n=L.words.filter(w=>status(w)==='ok').length,p=pctOf(n,L.words.length);return `<button type="button" data-pl="${esc(L.id)}" aria-pressed="${L.id===progLv}"><span>${lvBadge(nm(L))}</span><span class="pbar"><i style="width:${p}%"></i></span><small>${p}%</small></button>`}).join('');
 $('pList').innerHTML=L.units.map(u=>{
  const st=u.words.map(status),n=u.words.length,ok=st.filter(x=>x==='ok').length,rv=st.filter(x=>x==='rv').length,k=L.id+'|'+u.key,open=openUnits.has(k),nt=t('unitN',u.key),m=nt.match(/^(.*?) \((.+)\)$/);
  return `<div class="unit${open?' open':''}${ok===n?' done':''}" data-u="${esc(k)}"><button aria-expanded="${open}"><b>${esc(m?m[1]:nt)}${m?`<small>${esc(m[2])}</small>`:''}</b><small>${ok===n?`✓ ${n}`:`${rv?`<span class="r">↺ ${rv}</span> · `:''}${ok?`<b>${ok}</b>`:0} / ${n}`}</small>${(ok&&ok<n)||rv?`<span class="pseg">${segBar(ok,rv,n)}</span>`:''}</button>
  <div class="ws">${open?u.words.map((w,i)=>{const m=S.mem[w.id];return `<div class="wrow" data-w="${esc(w.id)}"><i class="st ${st[i]}"></i><b>${esc(w.ko)}${numTag(w)}</b><span>${w.lit?`<i class="wlit">(${esc(w.lit)})</i> `:''}${esc(w.tr)}</span>${m?`<small>${m.c}✓ ${m.w}✗</small>`:''}</div>`}).join(''):''}</div></div>`}).join('');
}
$('bProg').onclick=()=>{progLv=S.lv;progOpen=false;show('prog');renderProg()};
$('pQuit').onclick=()=>{show('home');renderHome()};
$('pSel').onclick=()=>{progOpen=!progOpen;renderProg()};
$('pTabs').addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(b){progLv=b.dataset.pl;progOpen=false;renderProg();$('pList').scrollTop=0}});
$('pList').addEventListener('click',e=>{
 const r=e.target.closest('.wrow');if(r){speak(sayText(BYID.get(r.dataset.w)),true);return}
 const u=e.target.closest('.unit>button');if(u){const k=u.parentElement.dataset.u,was=openUnits.has(k),pl=$('pList'),y=pl.scrollTop;
  openUnits.clear();if(!was)openUnits.add(k);renderProg();pl.scrollTop=y;
  if(!was){const el=[...pl.querySelectorAll('.unit')].find(x=>x.dataset.u===k);if(el)pl.scrollTop+=el.getBoundingClientRect().top-pl.getBoundingClientRect().top-6}}
});


// ---------- Yazma: kelimeyi gri harflerin üzerinden yaz (sıra serbest, kapsama ile kontrol) ----------
let YZ=null;
const YZ_OK=w=>/^[가-힣]{1,5}$/.test(sayText(w));
// Yazma: hayvan resimleri (kendi çizimimiz, SVG)
const YZPIC={};
const YZSAJA={},SOKPIC={};
const PICMARK='<text x="314" y="194.5" text-anchor="end" font-family="Nunito,sans-serif" font-size="8.5" font-weight="800" fill="#4a3220" fill-opacity=".72" stroke="#fff" stroke-opacity=".6" stroke-width="2" paint-order="stroke">© Deongi</text>',picMark=s=>typeof s==='string'&&s.includes('viewBox="0 0 320 200"')&&!s.includes('© Deongi')?s.replace(/<\/svg>\s*$/,PICMARK+'</svg>'):s;
for(const O of [SOKPIC,YZSAJA])for(const n in O)O[n]=picMark(O[n]);
if(window.PREM_K&&typeof DecompressionStream!=='undefined')(async()=>{try{const u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),x=new Uint8Array(await (await fetch('p/pics.bin')).arrayBuffer()),k=await crypto.subtle.importKey('raw',u(PREM_K),'AES-GCM',false,['decrypt']),z=await crypto.subtle.decrypt({name:'AES-GCM',iv:x.slice(0,12)},k,x.slice(12)),P=JSON.parse(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).text());for(const n in P)SOKPIC[n]=picMark(P[n]);window.PREM_PICS=1}catch(e){}})();
// ---------- 문법 (Dil bilgisi) mini oyunları — Jindam Wonju Kim ve Aslıhan Erdoğan birlikte hazırladı; ilk 3 yapı ücretsiz ----------
// token: '~' ile başlayan parça önceki kelimeye bitişik yazılır. Hedef ek (t) ders başına belirlenir.
const GR_J=s=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172?c%28:0};
const GR_LV=[['A1',43,'이/가 아니다 · 에 있다 · 을/를 · -고 싶다 · -(으)ㄹ 거예요'],['A2',38,'-아/어 보다 · -는 것 같다 · -(으)ㄹ게요 · -지 말다'],['B1',43,'-잖아요 · -기 위해서 · -나 보다 · -더라고요'],['B2',40,'-(으)ㄹ까 봐 · -자마자 · -는 데다가 · 피동사'],['C1-C2',70,'-기 마련이다 · -고 말다 · -는 바람에 · -(으)ㄹ 리가 없다']];
const GR_N=[];
const GRAM=[];
if(window.PREM&&Array.isArray(PREM.gram))PREM.gram.forEach(g=>{if(!GRAM.some(x=>x.id===g.id))GRAM.push(Object.assign({ic:'📘',prem:1},g))});
const GR_FREE=3;
let GR=null;
function grJoin(tk,hole){let o='';tk.forEach((x,i)=>{const at=x[0]==='~',w=at?x.slice(1):x,v=i===hole?'<i class="grh">?</i>':esc(w);o+=(at||!o?'':' ')+v});return o}
function grTxt(tk){return tk.map((x,i)=>x[0]==='~'?x.slice(1):(i?' ':'')+x).join('')}
function grHole(g,tk){return tk.findIndex(x=>x[0]==='~'&&g.T.includes(x.slice(1)))}
function grPair(g,t){const P={'이에요':'예요','예요':'이에요','이야':'야','야':'이야','은':'는','는':'은','이':'가','가':'이'};return P[t]||null}
function grReg(t){return t==='입니다'?L2('Resmi','격식체'):['이야','야'].includes(t)?L2('Samimi','반말'):L2('Kibar (günlük)','해요체')}
function grStars(n,tot){const r=n/tot;return r>=.9?3:r>=.7?2:r>=.5?1:0}
// ---- soru üreticileri ----
// premium yapılar: genel soru üretici (hız turu yok)
function grQP(g,type){const st=x=>x[0]==='~'?x.slice(1):x;
 if(type==='bl'){const pool=[];g.s.forEach(s=>s[0].forEach((x,h)=>{if(g.T.includes(st(x)))pool.push([s,h])}));
  if(pool.length){const[[tk,tr,ctx],h]=pool[Math.random()*pool.length|0],t=st(tk[h]);const o=shuffle([...new Set(g.T.filter(x=>x!==t))]).slice(0,2);return{type,tk,tr,ctx,h,ok:t,opts:shuffle([t,...o]),reg:''}}
  type='ox'}
 if(type==='ox'){const[bad,good,tr]=g.ox[Math.random()*g.ox.length|0],r=Math.random()<.5;return{type,txt:r?good:bad,good,tr,ok:r}}
 const cand=g.s.filter(s=>s[0].length<=6),[tk,tr,ctx]=(cand.length?cand:g.s)[Math.random()*(cand.length||g.s.length)|0];
 let dis=null;const hi=tk.findIndex(x=>g.T.includes(st(x)));if(hi>=0){const alt=g.T.filter(x=>x!==st(tk[hi]));if(alt.length)dis=(tk[hi][0]==='~'?'~':'')+alt[Math.random()*alt.length|0]}
 const tiles=shuffle(tk.map((x,i)=>({x,i})).concat(dis?[{x:dis,i:-1}]:[]));return{type:'bd',tk,tr,ctx,tiles,pick:[]}}
function grQ(g,type){if(g.prem)return grQP(g,type);
 if(type==='sp'){const[n,tr]=GR_N[Math.random()*GR_N.length|0];return{type,n,tr,ok:GR_J(n)?g.sp[0]:g.sp[1]}}
 if(type==='ox'&&g.ox&&Math.random()<.3){const[bad,good,tr]=g.ox[Math.random()*g.ox.length|0],r=Math.random()<.5;return{type,txt:r?good:bad,good,tr,ok:r}}
 const pool=g.s.filter(s=>{const h=grHole(g,s[0]);if(h<0)return false;const t=s[0][h].slice(1);if(type==='ox'&&!grPair(g,t))return false;if(type==='bd'&&s[0].length>6)return false;return true});
 const[tk,tr,ctx]=pool[Math.random()*pool.length|0],h=grHole(g,tk),t=tk[h].slice(1),prev=tk[h-1]||'';
 if(type==='bl'){const b=GR_J(prev);let o=[t];
  if(g.id==='g1'){const pol=b?'이에요':'예요',cas=b?'이야':'야';if(t==='입니다')o.push(pol,cas);else if(t===pol||t===grPair(g,pol))o.push(grPair(g,t),'입니다');else o.push(grPair(g,t),pol)}
  else{o.push(grPair(g,t),g.th[b?1:0]);if(ctx&&g.id==='g3')o.push(b?'은':'는')}
  o=[...new Set(o.filter(Boolean))];return{type,tk,tr,ctx,h,ok:t,opts:shuffle(o),reg:g.id==='g1'?grReg(t):''}}
 if(type==='ox'){const r=Math.random()<.5,tk2=tk.slice();if(!r)tk2[h]='~'+grPair(g,t);return{type,tk,txt:grTxt(tk2)+'.',good:grTxt(tk)+'.',tr,ctx,ok:r}}
 // bd: cümle kur
 const dis=grPair(g,t)||(GR_J(prev)?'이에요':'예요');const tiles=shuffle(tk.map((x,i)=>({x,i})).concat([{x:'~'+dis,i:-1}]));return{type,tk,tr,ctx,tiles,pick:[]}}
function grSet(g,mode){const n=mode==='mix'?10:8;let types=mode==='mix'?['bl','ox','bd','sp','bl','ox','bd','bl','ox','sp']:Array(n).fill(mode);if(!g.sp)types=types.map((x,i)=>x==='sp'?(i%2?'bd':'bl'):x);
 const qs=[];let last='';types.forEach(ty=>{let q,k=0;do{q=grQ(g,ty);k++}while(k<8&&JSON.stringify(q.tk||q.n||q.txt)===last);last=JSON.stringify(q.tk||q.n||q.txt);qs.push(q)});return mode==='mix'?qs:qs}
// ---- ekranlar ----
function grOpen(id){const g=GRAM.find(x=>x.id===id);if(!g)return;try{JR.gram(g)}catch(e){}GR={g};show('gram');grIntro()}
function grBox(){return $('grBody')}
function grIntro(){const g=GR.g,ko=S.lang==='ko',st=(S.gram&&S.gram[g.id])||{};GR.qs=null;
 $('grTitle').textContent=g.ko;$('grCount').textContent=st.b!=null?'⭐'.repeat(st.st||0)||'':'';$('grProg').style.width='0%';
 const md=(m,i,b,s)=>`<button class="grmode" type="button" data-gm="${m}"><span class="gi">${i}</span><b>${b}</b><small>${s}</small></button>`;
 grBox().innerHTML=`<div class="grcard"><div class="grhead"><span class="grno">${g.no}</span><div><b lang="zh-CN">${esc(g.ko)}</b><small>${esc(ko?g.sub.ko:g.tr)}</small></div></div>
  <p class="grex">${ko?g.ex.ko:g.ex.tr}</p><div class="grrule">${g.rule.map(r=>`<div><span>${esc(r[0])}</span><b lang="zh-CN">${esc(r[1])}</b></div>`).join('')}</div>
  <div class="greg">${g.eg.map(e=>`<div><button class="say sm" type="button" data-say="${esc(e[0])}" aria-label="${esc(t('listen'))}">${SPK}</button><span><b lang="zh-CN">${esc(e[0])}</b><small>${esc(e[1])}</small></span></div>`).join('')}</div>
  ${g.tip?`<p class="grtip">${ko?g.tip.ko:g.tip.tr}</p>`:''}</div>
  <button class="primary grgo" type="button" data-gm="mix">🎲 ${L2('Karışık 10 soru','섞어서 10문제')}<small>${st.b!=null?L2('En iyi: ','최고: ')+st.b+'/10':L2('Yıldız topla','별을 모아 보세요')}</small></button>
  <div class="grmodes">${g.sp?md('sp','⚡',L2('Hızlı tur','스피드 게임'),L2('30 saniye, ek seç','30초 안에 조사 고르기')):''}${md('bl','🧩',L2('Boşluğu doldur','빈칸 채우기'),L2('Doğru eki bul','알맞은 말 찾기'))}${md('bd','🧱',L2('Cümle kur','문장 만들기'),L2('Blokları sırala','블록을 순서대로'))}${md('ox','⭕',L2('Doğru mu?','맞을까요?'),L2('Hatayı yakala','틀린 문장 찾기'))}</div>
  <p class="grcred">${L2('Hazırlayanlar: Jindam Wonju Kim ve Aslıhan Erdoğan','Jindam Wonju Kim · Aslıhan Erdoğan 함께 만들었어요')}</p>`;
 grBox().scrollTop=0}
function grStart(mode){const g=GR.g;GR.mode=mode;GR.i=0;GR.ok=0;GR.lock=false;GR.combo=0;
 if(mode==='sp'){GR.sp={t:30,sc:0,best:((S.gram||{})[g.id]||{}).sp||0};GR.q=grQ(g,'sp');grSpeed();clearInterval(GR.tm);GR.tm=setInterval(()=>{if(!GR||GR.mode!=='sp'){return}GR.sp.t-=.1;if(GR.sp.t<=0){GR.sp.t=0;grSpeedEnd()}else grSpBar()},100);return}
 GR.qs=grSet(g,mode);grAsk()}
function grSpBar(){const b=$('grProg');if(b)b.style.width=(GR.sp.t/30*100)+'%';const c=$('grCount');if(c)c.textContent=''+Math.ceil(GR.sp.t)}
function grSpeed(){const g=GR.g,q=GR.q;grSpBar();
 grBox().innerHTML=`<div class="grsp"><p class="ins">${L2('Hangi ek gelir?','어떤 조사가 올까요?')}</p><div class="grsc"><b>${GR.sp.sc}</b><small>${GR.combo>=3?'🔥 x'+GR.combo:''}</small></div>
  <div class="grword" lang="zh-CN"><span>${esc(q.n)}</span><i>+ ?</i><small>${esc(q.tr)}</small></div>
  <div class="grspb">${g.sp.map((x,j)=>`<button type="button" class="grsb s${j}" data-sp="${esc(x)}" lang="zh-CN">${esc(x)}</button>`).join('')}</div><p class="dqnote">${L2('İpucu: son hecenin altında ünsüz (받침) var mı?','힌트: 마지막 글자에 받침이 있나요?')}</p></div>`}
function grSpHit(x){if(!GR||GR.mode!=='sp'||GR.sp.t<=0)return;const q=GR.q,ok=x===q.ok;try{BGM.sfx(ok?'ok':'no')}catch(e){}
 if(ok){GR.sp.sc++;GR.combo++;if(GR.combo%5===0)GR.sp.t=Math.min(30,GR.sp.t+2)}else{GR.combo=0;GR.sp.t=Math.max(0,GR.sp.t-2)}
 const w=grBox().querySelector('.grword');if(w){w.classList.add(ok?'ok':'no')}
 let nq;do{nq=grQ(GR.g,'sp')}while(nq.n===q.n);GR.q=nq;setTimeout(()=>{if(GR&&GR.mode==='sp'&&GR.sp.t>0)grSpeed()},ok?160:420);if(!ok&&w)w.querySelector('i').textContent='+ '+q.ok}
function grSpeedEnd(){clearInterval(GR.tm);const g=GR.g,sc=GR.sp.sc;S.gram=S.gram||{};const st=S.gram[g.id]=S.gram[g.id]||{};const rec=sc>(st.sp||0);if(rec)st.sp=sc;if(sc)gain(Math.min(sc,20));save();
 grBox().innerHTML=`<div class="grend"><div class="big">${sc}</div><p>${L2('doğru cevap · 30 saniye','개 정답 · 30초')}</p>${rec&&sc?`<p class="grrec">🏆 ${L2('Yeni rekor!','신기록!')}</p>`:`<p class="dqnote">${L2('Rekor: ','최고 기록: ')}${st.sp||0}</p>`}
  <div class="kbtns"><button class="no" type="button" data-gx="back">${L2('Konuya dön','설명으로')}</button><button class="yes" type="button" data-gm="sp">${L2('Tekrar','다시')}</button></div></div>`;adAfter()}
function grAsk(){const q=GR.qs[GR.i],n=GR.qs.length;GR.lock=false;$('grProg').style.width=(GR.i/n*100)+'%';$('grCount').textContent=(GR.i+1)+' / '+n;
 const tr=`<p class="grtr">${esc(q.tr||'')}</p>`,ctx=q.ctx?`<p class="grctx" lang="zh-CN">💬 ${esc(q.ctx)}</p>`:'';let h='';
 if(q.type==='sp')h=`<p class="ins">${L2('Hangi ek gelir?','어떤 조사가 올까요?')}</p><div class="grword" lang="zh-CN"><span>${esc(q.n)}</span><i>+ ?</i><small>${esc(q.tr)}</small></div><div class="grans">${GR.g.sp.map(x=>`<button class="answer" data-a="${esc(x)}" lang="zh-CN"><span>${esc(x)}</span></button>`).join('')}</div>`;
 else if(q.type==='bl')h=`<p class="ins">${L2('Boşluğa ne gelir?','빈칸에 알맞은 말은?')}${q.reg?` <span class="grreg">${esc(q.reg)}</span>`:''}</p>${ctx}<div class="grs" lang="zh-CN">${grJoin(q.tk,q.h)}.</div>${tr}<div class="grans">${q.opts.map(x=>`<button class="answer" data-a="${esc(x)}" lang="zh-CN"><span>${esc(x)}</span></button>`).join('')}</div>`;
 else if(q.type==='ox')h=`<p class="ins">${L2('Bu cümle doğru mu?','이 문장이 맞을까요?')}</p>${ctx}<div class="grs" lang="zh-CN">${esc(q.txt)}</div>${tr}<div class="grox"><button class="answer gro" data-a="1"><span>⭕</span><b>${L2('Doğru','맞아요')}</b></button><button class="answer grx" data-a="0"><span>❌</span><b>${L2('Yanlış','틀려요')}</b></button></div>`;
 else h=`<p class="ins">${L2('Blokları sırayla dokun','블록을 순서대로 누르세요')}</p>${ctx}<p class="grtr big">${esc(q.tr)}</p><div class="grslot" lang="zh-CN"></div><div class="grtiles" lang="zh-CN">${q.tiles.map((x,k)=>`<button type="button" class="grtile${x.x[0]==='~'?' at':''}" data-k="${k}">${esc(x.x[0]==='~'?'-'+x.x.slice(1):x.x)}</button>`).join('')}</div><div class="kbtns"><button class="no" type="button" data-gx="clr">${L2('Temizle','지우기')}</button><button class="yes" type="button" data-gx="chk">${L2('Kontrol et','확인')}</button></div>`;
 grBox().innerHTML=`<div class="grq">${h}</div><div class="grxw"></div>`;grBox().scrollTop=0}
function grBdDraw(){const q=GR.qs[GR.i],tk=q.pick.map(k=>q.tiles[k].x);grBox().querySelector('.grslot').innerHTML=tk.length?tk.map((x,j)=>{const at=x[0]==='~';return `<button type="button" class="grpk${at?' at':''}" data-p="${j}">${esc(at?x.slice(1):x)}</button>`}).join(''):`<span class="grph">${L2('Buraya dokunarak kur…','여기에 문장이 만들어져요…')}</span>`;
 grBox().querySelectorAll('.grtile').forEach(b=>b.classList.toggle('used',q.pick.includes(+b.dataset.k)))}
function grDone(ok,why){const q=GR.qs[GR.i];GR.lock=true;if(ok)GR.ok++;try{BGM.sfx(ok?'ok':'no')}catch(e){}
 const good=q.type==='sp'?q.n+q.ok:q.type==='ox'?q.good:grTxt(q.tk)+'.';
 grBox().querySelector('.grxw').innerHTML=`<div class="dqx grfb ${ok?'ok':'no'}"><b>${ok?L2('Doğru! ✓','정답! ✓'):L2('Olsun, şimdi öğrendin ↻','괜찮아요, 이제 알았어요 ↻')}</b>${why?`<small>${why}</small>`:''}<div class="full"><span lang="zh-CN">${esc(good)}</span><button class="say sm" type="button" data-say="${esc(good)}" aria-label="${esc(t('listen'))}">${SPK}</button></div></div><button class="primary grnext" type="button">${GR.i+1<GR.qs.length?L2('Devam','다음'):L2('Sonuç','결과 보기')}</button>`;
 setTimeout(()=>{const n=grBox().querySelector('.grnext');if(n)n.scrollIntoView({block:'nearest',behavior:'smooth'})},60)}
function grWhy(q){const g=GR.g;if(!q.tk&&q.type!=='sp')return q.type==='ox'?L2('저 → 제가, 나 → 내가, 누구 → 누가','저 → 제가, 나 → 내가, 누구 → 누가'):'';if(q.type==='ox'&&g.ox&&g.ox.some(o=>o[1]===q.good&&!q.ok))return L2('저 → 제가, 나 → 내가, 누구 → 누가','저 → 제가, 나 → 내가, 누구 → 누가');
 const w=q.type==='sp'?q.n:q.tk[(q.h!=null?q.h:grHole(g,q.tk))-1]||'';if(!w)return '';const b=GR_J(w);
 return `<span lang="zh-CN">${esc(w.slice(-1))}</span> → ${b?L2('받침 var','받침 있음'):L2('받침 yok','받침 없음')}`}
function grAnswer(a){if(!GR||GR.lock)return;const q=GR.qs[GR.i];let ok;
 if(q.type==='ox')ok=(a==='1')===q.ok;else ok=a===q.ok;
 grBox().querySelectorAll('.answer').forEach(b=>{b.disabled=true;const v=b.dataset.a,c=q.type==='ox'?((v==='1')===q.ok):v===q.ok;b.classList.add(c?'ok':v===a?'no':'dim')});
 grDone(ok,grWhy(q))}
function grCheck(){const q=GR.qs[GR.i];if(GR.lock||!q.pick.length)return;const s=grTxt(q.pick.map(k=>q.tiles[k].x)),ok=s===grTxt(q.tk);
 grBox().querySelector('.grslot').classList.add(ok?'ok':'no');grBox().querySelectorAll('.grtiles button,.kbtns button').forEach(b=>b.disabled=true);grDone(ok,ok?'':grWhy(Object.assign({},q,{h:grHole(GR.g,q.tk)})))}
function grNext(){GR.i++;if(GR.i<GR.qs.length){grAsk();return}
 const g=GR.g,n=GR.qs.length,k=GR.ok,sr=grStars(k,n);S.gram=S.gram||{};const st=S.gram[g.id]=S.gram[g.id]||{};
 if(GR.mode==='mix'){if(st.b==null||k>st.b)st.b=k;if(sr>(st.st||0))st.st=sr}st.n=(st.n||0)+1;gain(k*2);save();$('grProg').style.width='100%';
 grBox().innerHTML=`<div class="grend"><div class="grstars">${[1,2,3].map(i=>`<span class="${i<=sr?'on':''}">★</span>`).join('')}</div><div class="big">${k} / ${n}</div><p>${sr===3?L2('Mükemmel! Deongi gurur duyuyor 🌱','완벽해요! 덩이가 뿌듯해해요 🌱'):sr?L2('Güzel gidiyorsun!','잘하고 있어요!'):L2('Bir tur daha deneyelim!','한 번 더 해 봐요!')}</p><p class="dqnote">+${k*2} ${L2('besin','영양분')}</p>
  <div class="kbtns"><button class="no" type="button" data-gx="back">${L2('Konuya dön','설명으로')}</button><button class="yes" type="button" data-gm="${GR.mode}">${L2('Tekrar','다시')}</button></div>
  ${GRAM[GRAM.indexOf(g)+1]?`<button class="secondary grnx" type="button" data-go="${GRAM[GRAM.indexOf(g)+1].id}">${L2('Sonraki konu','다음 문법')}: <span lang="zh-CN">${esc(GRAM[GRAM.indexOf(g)+1].ko)}</span> ›</button>`:`<p class="dqnote">${L2('Ücretsiz deneme bitti. Tam paket (234 yapı) yakında!','무료 체험 끝! 전체 팩(문법 234개)은 곧 공개돼요!')}</p>`}</div>`;adAfter()}
function grQuit(){if(GRK){GRK=null;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}show('home');renderHome();return}if(GR){clearInterval(GR.tm);if(GR.qs||GR.mode==='sp'){GR.qs=null;GR.mode=null;grIntro();return}}GR=null;show('home');renderHome();setTab('gram')}
$('grBody').addEventListener('click',e=>{const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 const m=e.target.closest('[data-gm]');if(m){grStart(m.dataset.gm);return}
 const go=e.target.closest('[data-go]');if(go){grOpen(go.dataset.go);return}
 const x=e.target.closest('[data-gx]');if(x){const v=x.dataset.gx;if(v==='back'){GR.qs=null;GR.mode=null;grIntro()}else if(v==='clr'){if(!GR.lock){GR.qs[GR.i].pick=[];grBdDraw()}}else if(v==='chk')grCheck();return}
 const s=e.target.closest('[data-sp]');if(s){grSpHit(s.dataset.sp);return}
 const a=e.target.closest('.answer[data-a]');if(a){grAnswer(a.dataset.a);return}
 const tl=e.target.closest('.grtile');if(tl&&!GR.lock){const q=GR.qs[GR.i],k=+tl.dataset.k;if(!q.pick.includes(k)){q.pick.push(k);grBdDraw()}return}
 const pk=e.target.closest('.grpk');if(pk&&!GR.lock){GR.qs[GR.i].pick.splice(+pk.dataset.p,1);grBdDraw();return}
 if(e.target.closest('.grnext')){grNext();return}});
$('grQuit').onclick=grQuit;
const GR_OPEN={A:true};
function grTab(){const ko=S.lang==='ko',st=S.gram||{};
 const card=g=>{const s=st[g.id]||{};return `<button class="mitem grit" type="button" data-gr="${g.id}"><span class="mi">${g.ic}</span><span><b lang="zh-CN">${esc(g.ko)}</b><small>${esc(ko?g.sub.ko:g.tr)}</small></span><span class="tag">${s.st?'⭐'.repeat(s.st):g.prem?'⭐ Premium':'🆓 '+L2('Ücretsiz','무료')}</span></button>`};
 return `<h2 class="hph">${L2('Dil bilgisi','문법')}</h2><p class="ysub" style="margin:0 2px 6px">${L2('Kısa açıklama, sonra oyun: hızlı tur, boşluk doldurma, cümle kurma, doğru mu?','짧은 설명 뒤에 게임으로: 스피드, 빈칸, 문장 만들기, OX')}</p>
  ${[['A1–A2',/^A/],['B1–B2',/^B/],['C1–C2',/^C/]].map(([nm,rx])=>{const L=GR_LV.filter(l=>rx.test(l[0])),tot=L.reduce((a,l)=>a+l[1],0),free=nm[0]==='A';
   return `<div class="grgrp${GR_OPEN[nm[0]]?' open':''}" data-grg="${nm[0]}"><button type="button" class="msec grsec" aria-expanded="${!!GR_OPEN[nm[0]]}"><b>${nm}</b> · ${tot} ${L2('yapı','개')}<i class="grcv"></i></button><div class="grgbody">${free?`<p class="grfree">${window.PREM?'⭐ '+L2('Premium açık · '+GRAM.length+' yapı','프리미엄 · 문법 '+GRAM.length+'개'):'🆓 '+L2('Ücretsiz deneme · ilk 3 yapı','무료 체험 · 처음 3개')}</p><div class="mlist">${GRAM.map(card).join('')}</div>`:''}<div class="mlist">${L.map(l=>{const n=GR_LV.indexOf(l)?l[1]:l[1]-GRAM.length;return `<div class="mitem lock"><span class="mi grlv">${l[0]}</span><span><b>${l[0]} · ${n} ${L2('yapı','개')}</b><small lang="zh-CN">${esc(l[2])}</small></span><span class="tag">🔒</span></div>`}).join('')}</div></div></div>`}).join('')}
  <p class="grsoon">${window.PREM?'⭐ '+L2('A1 dil bilgisi açık · kalan yapılar yakında','A1 문법 열림 · 나머지는 곧 공개'):'🎁 '+L2('Deneme kodun var mı? Tam paketi aç','무료 체험 코드가 있나요? 전체 팩 열기')}</p>
  <p class="grcred">${L2('Jindam Wonju Kim ve Aslıhan Erdoğan','Jindam Wonju Kim · Aslıhan Erdoğan')}</p>`}
// ---------- 🐱 지붕 사자 (Çatı Kedisi): 이스탄불 지붕 횡스크롤 러너 + 단어 고르기 ----------
const CR={on:false};
function crTier(id){const L=lvById(id);return(L?L.words:[]).filter(w=>!w.parent&&w.ko.length<=6&&w.tr&&w.tr.length<=40)}
function crWords(){const k=Math.max(0,Math.min(4,ORDER.indexOf(S.lv)));CR.tiers=[Math.max(0,k-1),k,Math.min(4,k+1)].map(i=>crTier('HSK'+(i+1))).filter(t=>t.length>=8);if(!CR.tiers.length)CR.tiers=[ALL.filter(w=>w.ko.length<=6)];return CR.tiers[0]}
function crPool(){const T=CR.tiers||[CR.ws],k=CR.t<25?0:CR.t<50?1:2;return T[Math.min(k,T.length-1)]}
// kısa anlam: parantezli notları at ("(olumsuzla) hiç" → "hiç"), ilk anlamı al; boş kalırsa tamamını göster
const crShort=t=>{const all=String(t||'').trim(),noP=all.replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim();let f=(noP.split(/[,;]/)[0]||'').trim();if(!f)f=all.split(/[,;]/)[0].trim()||all;return f.length>22?f.slice(0,21)+'…':f};
// 전체 화면 API는 쓰지 않아요: 안드로이드 Chrome이 '전체 화면 종료' 검은 안내를 계속 띄워서 게임을 가려요. 가로 고정만 시도(안 되면 회전 안내로)
function crLand(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}
// 세로 화면이면 게임 화면을 CSS로 90° 돌려 가로로 보여 줘요 (자동 회전이 꺼진 휴대폰도 바로 게임 가능)
function crRot90(){const el=$('catrun');if(!el)return;const p=CR.on&&innerHeight>innerWidth&&!CR.shP;el.classList.toggle('r90',p);if(p){el.style.width=innerHeight+'px';el.style.height=innerWidth+'px'}else{el.style.width='';el.style.height=''}}
function crPortrait(){return false}
function crOrient(){const r=$('crRot');if(!r||!CR.on)return;const p=crPortrait();r.hidden=!(p&&(CR.run||CR.rotP)&&!CR.over);if(p&&CR.run&&!CR.over){CR.run=false;CR.rotP=true;crMus(false)}else if(!p&&CR.rotP&&!CR.resuming){CR.resuming=true;const fresh=CR.t<1.5;
  // dikey başlatıldıysa: yan çevrilince dünyayı yatay ekrana göre sıfırdan kur (dar çatıdan düşmesin)
  setTimeout(()=>{CR.resuming=false;if(!CR.on||crPortrait()){return}CR.rotP=false;crSize();if(fresh)crReset();CR.run=true;CR.cd=3;CR.last=performance.now();crMus(true)},180)}}
setTimeout(()=>window.requestIdleCallback?requestIdleCallback(crImg,{timeout:1500}):crImg(),1200);
function crOpen(){crLand();show('catrun');CR.on=true;crRot90();CR.ws=crWords();crSize();crReset();crOverlay('start');crLoop0();setTimeout(crOrient,50)}
function crSize(){const cv=$('crCv'),r={width:cv.parentNode.clientWidth,height:cv.parentNode.clientHeight},d=Math.min(2,devicePixelRatio||1);if(r.width<50||r.height<50)return;const oW=CR.W,oH=CR.H,oS=CR.sc;CR.W=r.width;CR.H=r.height;if(oW===CR.W&&oH===CR.H&&CR.g2)return;cv.width=CR.W*d;cv.height=CR.H*d;cv.style.width='100%';cv.style.height='100%';CR.g2=cv.getContext('2d');CR.g2.setTransform(d,0,0,d,0,0);CR.far=null;CR.bgSky=null;CR.sc=Math.min(1.4,Math.max(.5,CR.H/620));
 // boyut değişince (döndürme, tam ekran) dünyayı yeni yüksekliğe uydur
 if(oH&&CR.roofs&&CR.roofs.length&&oH!==CR.H){const k=CR.H/oH,ks=CR.sc/(oS||CR.sc);CR.roofs.forEach(q=>{q.y*=k});const c=CR.cat;if(c){c.y*=k;c.vy*=k;c.x=CR.W*.28}CR.g=1900*CR.sc;CR.jv=Math.sqrt(2*CR.g*CR.H*.25);CR.cam*=1;CR.pfx=[]}}
function crReset(){const s=CR.sc,H=CR.H;Object.assign(CR,{t:0,cam:0,v:240*Math.min(s,CR.W/520),run:false,over:false,fish:0,ok:0,roofs:[],zoneIn:3,ts:1,next:null,shake:0,zoom:1,cd:0,dCheer:0,dSad:0,dash:0,dashUp:false,hit:0,pat:[],pfx:[],buf:0,coy:0,crow:0,quiz:null,
 cat:{land:null,skip:null,lr:null,sqv:0,tilt:0,af:0,flip:0,x:CR.W*.28,y:H*.66,vy:0,gr:true,ph:0,roof:null,sq:0,teeter:0,dead:false,rot:0,boost:0}});
 CR.g=1900*s;CR.jv=Math.sqrt(2*CR.g*H*.25);
 CR.roofs.push(crRoof(-40,CR.W*.9,H*.66));while(crLast().x+crLast().w<CR.W*2)crGen();$('crQ').hidden=true;$('crP').hidden=true;CR.quiz=null;crHud()}
function crLast(){return CR.roofs[CR.roofs.length-1]}
function crRoof(x,w,y,o={}){const pal=['#ffd98a','#f2a27a','#8fb8ea','#f29aa6','#b9a0e6','#a9d69a','#ffe6bc'],wood=['#d0503f','#eda544','#3f9a90','#a8603a','#dc7a4c','#5a80c8'],q=Math.random(),kind=o.st?'tile':q<.38?'tile':q<.58?'wood':q<.8?'flat':'terrace';return Object.assign({x,w,y,kind,col:kind==='wood'?wood[Math.random()*wood.length|0]:pal[Math.random()*pal.length|0],win:Math.random(),ch:Math.random()<.4?Math.random():-1,dome:kind==='tile'&&Math.random()<.22},o)}
function crGen(){const s=CR.sc,H=CR.H,last=crLast(),air=2*CR.jv/CR.g,maxGap=Math.min(CR.v*air*.82,340*s),gapMin=Math.min(maxGap*.85,(90+CR.t*1.7)*s),gap=gapMin+Math.random()*Math.max(0,maxGap-gapMin);
 const y=Math.min(H*.8,Math.max(H*.46,last.y+(Math.random()-.5)*H*.22));
 const big=last.st?CR.v*(2*1.3*CR.jv/CR.g)*1.45+60*s:gap;const sx2=last.x+last.w+big;
 CR.zoneIn--;
 if(!last.st&&CR.zoneIn<=0&&CR.ws.length>=4&&!CR.pat.length){CR.zoneIn=4+(Math.random()*3|0);CR.roofs.push(crRoof(sx2,Math.max(260*s,CR.v*1.3),Math.min(H*.74,Math.max(H*.56,y)),{st:{done:false,li:Math.random()*4|0},ch:-1,dome:false}));return}
 if(last.st){CR.roofs.push(crRoof(sx2,(190+Math.random()*200)*s,Math.max(H*.5,Math.min(H*.78,last.y+(Math.random()-.5)*H*.1))));return}
 // desenler: merdiven, seke seke kısa çatılar, uzun çatı, iniş
 if(!CR.pat.length&&CR.t>4&&Math.random()<.55){const P=Math.random(),up=last.y>H*.62;
  if(P<.28){const d=(up?-1:1)*H*.075;for(let i=0;i<3;i++)CR.pat.push({w:(150+Math.random()*50)*s,dy:d,gm:up?.75:.95})}
  else if(P<.55){for(let i=0;i<3;i++)CR.pat.push({w:(105+Math.random()*35)*s,dy:(Math.random()-.5)*H*.05,gm:.62})}
  else if(P<.78)CR.pat.push({w:(400+Math.random()*120)*s,dy:(Math.random()-.5)*H*.08,gm:1})
  else CR.pat.push({w:(220+Math.random()*80)*s,dy:Math.min(H*.16,H*.8-last.y),gm:1.12})}
 if(CR.pat.length){const p=CR.pat.shift(),ny=Math.min(H*.8,Math.max(H*.46,last.y+p.dy)),g2=Math.max(60*s,Math.min(maxGap*(ny<last.y?.85:1.1),gap*p.gm));CR.roofs.push(crRoof(last.x+last.w+g2,Math.max(p.w,CR.v*.6,crMinW(g2)),ny));return}
 CR.roofs.push(crRoof(sx2,Math.max((170+Math.random()*230)*s,crMinW(gap)),y))}
// 점프는 항상 끝까지(짧게 눌러도 같은 높이)라서: 가장자리에서 뛰어도 다음 지붕을 넘어가 버리지 않게 지붕을 충분히 넓게 (속도가 빨라지는 것까지 15% 여유)
function crMinW(gap){const air=2*CR.jv/CR.g;return CR.v*1.15*air*1.05-gap+40*CR.sc}
function crJump(){if(!CR.run||CR.over||CR.quiz&&!CR.quiz.done)return;CR.buf=.13}
// 손을 빨리 떼도 점프 높이를 줄이지 않아요: 휴대폰에서 짧게 톡 누르면 낮은 점프가 돼 건물 사이에 떨어지던 문제
function crRelease(){}
function crEnd(){if(CR.endDone)return;CR.endDone=true;crMus(false);CR.run=false;CR.over=true;$('crQ').hidden=true;const m=Math.floor(CR.cam/(40*CR.sc));
 S.cat=S.cat||{};const rec=m>(S.cat.best||0);if(rec)S.cat.best=m;S.cat.n=(S.cat.n||0)+1;save();
 crOverlay('end',{m,rec})}
function crFree(){if((window.SITE_CONFIG||{}).catDaily===false)return true;const c=S.cat||{};return c.day!==dayNo()}
function crCanAd(){try{return!!(window.Ads&&Ads.canReward())}catch(e){return false}}
function crUse(){S.cat=S.cat||{};S.cat.day=dayNo();save()}
function crPlayBtn(ko,again){return crFree()?`<button class="primary" type="button" id="crGo">${again?(ko?'다시 ↻':'Tekrar ↻'):((window.SITE_CONFIG||{}).catDaily===false?(ko?'시작 ▶':'Başla ▶'):(ko?'시작 ▶ <small>(오늘 무료 1판)</small>':'Başla ▶ <small>(bugün 1 ücretsiz tur)</small>'))}</button>`:crCanAd()?`<button class="primary" type="button" id="crAd">${ko?'광고 보고 한 판 더':'Reklam izle, bir tur daha'}</button>`:`<button class="secondary" type="button" disabled>${ko?'오늘 무료 판을 다 했어요 · 내일 또 만나요!':'Bugünkü ücretsiz turu oynadın · yarın yine gel!'}</button>`}
function crOverlay(k,o){const ko=S.lang==='ko',ov=$('crOv');ov.hidden=false;CR.ovLast=[k,o];if(k==='end'&&o&&o.m)try{JR.max('cat',Math.round(o.m))}catch(e){}{const v=k==='end'?1:0;if(CR.shP!==v){CR.shP=v;crRot90()}}
 if(k==='start')ov.innerHTML=`<div class="crcard"><div class="crcat" style="display:flex;justify-content:center;align-items:flex-end;gap:.2em"><svg viewBox="0 0 40 40" width="1.1em" height="1.1em" style="vertical-align:-.12em"><path d="M26 4A17 17 0 1 0 36 28A14 14 0 1 1 26 4Z" fill="#f6d66b" stroke="#c9a23a" stroke-width="1.5"/><circle cx="16" cy="22" r="2.2" fill="#e8c24f"/><circle cx="22" cy="31" r="1.5" fill="#e8c24f"/></svg><svg viewBox="0 0 44 42" width="1.35em" height="1.29em" style="vertical-align:-.12em"><g fill="#35b09a" stroke="#145c52" stroke-width="1.3"><circle cx="8" cy="12" r="5.500"/><circle cx="5" cy="22" r="5.500"/><circle cx="9" cy="32" r="5.500"/><circle cx="18" cy="37" r="5"/><circle cx="28" cy="37" r="5"/><circle cx="36" cy="31" r="5.500"/><circle cx="39" cy="21" r="5.500"/><circle cx="35" cy="11" r="5.500"/><circle cx="26" cy="6" r="5"/><circle cx="16" cy="6" r="5"/></g><ellipse cx="22" cy="22" rx="14.500" ry="13.500" fill="#ffcf58" stroke="#6e3d12" stroke-width="1.4"/><circle cx="22" cy="10" r="4" fill="#35b09a" stroke="#145c52" stroke-width="1.2"/><ellipse cx="18.500" cy="28" rx="5" ry="4" fill="#fff4d6"/><ellipse cx="25.500" cy="28" rx="5" ry="4" fill="#fff4d6"/><ellipse cx="15.500" cy="21" rx="2.300" ry="2.900" fill="#2b1a10"/><ellipse cx="28.500" cy="21" rx="2.300" ry="2.900" fill="#2b1a10"/><circle cx="16.300" cy="20" r=".8" fill="#fff"/><circle cx="29.300" cy="20" r=".8" fill="#fff"/><path d="M19.500 24.500Q22 23 24.500 24.500Q24 27 22 27T19.500 24.500Z" fill="#d9453a"/><path d="M22 27Q20.500 30.500 17.500 29M22 27Q23.500 30.500 26.500 29" fill="none" stroke="#7a3e18" stroke-width="1.200" stroke-linecap="round"/><path d="M12.500 16Q15.500 14 18 15.700M26 15.700Q28.500 14 31.500 16" fill="none" stroke="#e8432f" stroke-width="1.700" stroke-linecap="round"/></svg><span style="display:inline-block;width:1.05em;height:1.15em">${typeof art==='function'?art(1,'').replace(/viewBox="[^"]*"/,'viewBox="58 122 66 76" width="100%" height="100%"'):''}</span></div><h3>${ko?'지붕 사자 와와':'Çatı Kedisi Tarçın'}</h3><p>${ko?'밤이 되면 자금성 지붕 끝의 아기 사자 <b>와와</b>가 깨어나요. <b>덩이</b>와 함께 달빛 산책을 떠나요! 홍등 줄마다 덩이가 기다려요.':'İstanbul\'da akşam: kedi <b>Tarçın</b> ile <b>Deongi</b> çatılarda ay ışığı yürüyüşünde! Deongi her çamaşır ipinde bekliyor.'}</p><p>${ko?'터치하면 점프. 덩이 지붕에서 점프하면 문제가 나와요. 맞히면 덩이가 <b>휙 밀어 줘서</b> 아슬아슬 착지, 틀리면 추락!':'Dokun: zıpla. Deongi\'nin çatısında zıplayınca soru gelir. Bilirsen Deongi seni <b>havada iter</b>, son anda konarsın; bilemezsen düşersin!'}</p>
  ${S.cat&&S.cat.best?`<p class="crbest">${ko?'최고 기록':'Rekor'}: ${S.cat.best} m</p>`:''}${crPlayBtn(ko)}</div>`;
 else ov.innerHTML=`<div class="crcard"><div class="crdg">${typeof art==='function'?art(1,''):''}</div><h3>${o.rec&&o.m?(ko?'신기록!':'Yeni rekor!'):(ko?'끝!':'Oyun bitti!')}</h3><div class="crbig">${o.m} m</div><p>${CR.fish?(ko?`단어 <b>${CR.fish}개</b>를 맞혔어요! 덩이: "오늘 산책 최고였어!"`:`<b>${CR.fish} kelime</b> bildin! Deongi: "Harika bir gece yürüyüşüydü!"`):(ko?'이번엔 단어를 못 맞혔어요. 다시 해 봐요!':'Bu sefer kelime bilemedin. Tekrar dene!')}</p><p class="crbest">${ko?'최고 기록':'Rekor'}: ${S.cat.best||0} m</p>
  ${crPlayBtn(ko,true)}<button class="secondary" type="button" id="crShare">${CRT.share[ko?1:0]}</button><button class="secondary" type="button" id="crHome">${ko?'나가기':'Çık'}</button></div>`;
 const go=()=>{if(CR.shP){CR.shP=0;crRot90();crSize()}crLand();ov.hidden=true;CR.endDone=false;crReset();CR.run=true;CR.cd=3;CR.last=performance.now();crMus(true);crOrient()};
 const sb=$('crShare');if(sb)sb.onclick=e=>{e.stopPropagation();crShareView(o)};
 const gb=$('crGo');if(gb)gb.onclick=e=>{e.stopPropagation();crUse();go()};
 const ab=$('crAd');if(ab)ab.onclick=e=>{e.stopPropagation();ab.disabled=true;Ads.reward('cat_again').then(ok=>{if(ok)go();else ab.disabled=false}).catch(()=>{ab.disabled=false})};
 const h=$('crHome');if(h)h.onclick=e=>{e.stopPropagation();crQuit()}}
const CRT={hd:['Arkadaşına meydan oku!','친구에게 도전장!'],hs:['Skor kartın hazır. Gönder, bakalım seni geçebilecek mi?','점수 카드가 준비됐어요. 친구에게 보내고 누가 더 멀리 가나 겨뤄 봐요!'],share:['Arkadaşınla paylaş','친구에게 공유'],title:['Çatı Kedisi Tarçın','지붕 사자 와와'],words:['{n} kelime bildim','단어 {n}개 정답'],beat:['Beni geçebilir misin?','나를 이길 수 있어?'],sub:['Deongi · Korece Öğren & TOPIK','덩이 · 중국어 공부 HSK'],qrWeb:['QR\'ı tara, oyun hemen açılsın','QR을 찍으면 게임이 바로 시작돼요'],qrStore:['QR\'ı tara, Google Play\'den indir','QR을 찍고 Google Play에서 받아요'],go:['Paylaş','공유하기'],save:['Resmi kaydet','이미지 저장'],back:['Geri','뒤로'],txt:['Deongi\'nin Çatı Kedisi oyununda {m} m koştum! Beni geçebilir misin?','덩이 지붕 사자 게임에서 {m} m 달렸어! 나를 이길 수 있어?'],copied:['Bağlantı kopyalandı, arkadaşına gönder!','링크를 복사했어요. 친구에게 보내세요!'],saved:['Resim kaydedildi.','이미지를 저장했어요.'],fail:['Resim oluşturulamadı.','이미지를 만들지 못했어요.']};
const crT=(k,o)=>{let v=CRT[k][S.lang==='ko'?1:0];for(const q in o||{})v=v.split('{'+q+'}').join(o[q]);return v};
// 공유 링크: Play 공개 출시(playLive) + storeUrl 이 있으면 스토어, 아니면 웹에서 게임 바로 시작(#cat)
function crLink(){const C=window.SITE_CONFIG||{};return C.playLive&&C.storeUrl?C.storeUrl+(C.storeUrl.includes('?')?'&':'?')+'referrer=utm_source%3Dcat_share':CARD_URL+'#cat'}
async function crCard(m,n){const W=1080,H=1350,SH=1000,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F='Nunito,"Noto Sans KR","Apple SD Gothic Neo",sans-serif',s=SH/400;
 const keep=CR.bgSky;CR.bgSky=null;crSky(g,W,SH);CR.bgSky=keep;
 try{crLayer(g,crFar(SH,s),260*s,W,0);crLayer(g,crMid(SH,s),120*s,W,0)}catch(e){}
 const ry=Math.round(SH*.78);try{const r=crRoof(-40,W+80,ry,{kind:'flat',col:'#e9d6b0',win:.5,ch:-1,dome:false});crBuilding(g,r,r.x,SH+400,s)}catch(e){g.fillStyle='#e9d6b0';g.fillRect(0,ry,W,SH-ry)}
 try{crCat(g,W*.34,ry,s*1.25,{af:0,ph:.9,vy:0,tilt:0,sq:0})}catch(e){}
 try{const d0=CR.dCheer;CR.dCheer=0;crDeongiAt(g,W*.66,ry,s*1.25,'',false);CR.dCheer=d0}catch(e){}
 g.textAlign='center';g.textBaseline='alphabetic';g.shadowColor='rgba(10,10,40,.55)';g.shadowBlur=18;
 g.fillStyle='#fff';g.font=`800 46px ${F}`;g.fillText(crT('title'),W/2,110,W-120);
 g.fillStyle='#fff6d6';g.font=`900 170px ${F}`;g.fillText(m+' m',W/2,290,W-120);
 if(n>0){g.fillStyle='#ffd98a';g.font=`800 48px ${F}`;g.fillText(crT('words',{n:n}),W/2,365,W-120)}g.shadowBlur=0;
 // alt yaprak
 const py=SH-30;g.save();g.shadowColor='rgba(20,20,60,.35)';g.shadowBlur=30;g.fillStyle='#fffaf0';rrect(g,0,py,W,H-py+40,40);g.fill();g.restore();
 g.fillStyle='#e2b75a';g.fillRect(60,py+18,W-120,4);
 let qs=0,qx=W-60;try{const Q=qrMatrix(crLink());if(Q){const N=Q.length,u=Math.floor(270/(N+2));qs=u*(N+2);qx=W-70-qs;const qy=Math.round(py+(H-py-qs)/2+8);
  g.fillStyle='#fff';g.strokeStyle='#0b4da2';g.lineWidth=4;rrect(g,qx-6,qy-6,qs+12,qs+12,14);g.fill();g.stroke();g.fillStyle='#1f2d4a';for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(Q[r][k])g.fillRect(qx+u*(k+1),qy+u*(r+1),u,u)}}catch(e){}
 const lx=70,mw=qx-lx-40,cy=py+(H-py)/2+8;g.textAlign='left';
 g.fillStyle='#b33a2e';g.font=`900 60px ${F}`;g.fillText(crT('beat'),lx,cy-40,mw);
 g.fillStyle='#0b4da2';g.font=`800 34px ${F}`;g.fillText(crT('sub'),lx,cy+16,mw);
 const C=window.SITE_CONFIG||{};g.fillStyle='#a4460f';g.font=`800 30px ${F}`;g.fillText(crT(C.playLive&&C.storeUrl?'qrStore':'qrWeb'),lx,cy+66,mw);
 return await new Promise(r=>c.toBlob(r,'image/png'))}
async function crShareView(o){const ov=$('crOv');if(!ov)return;CR.ovLast=['share',o];CR.shP=1;crRot90();
 ov.innerHTML=`<div class="crcard crsh"><div class="crshi"><img id="crShImg" alt=""></div><div class="crshr"><b class="crsht">${crT('hd')}</b><p class="crshs">${crT('hs')}</p><div class="crshb"><button class="primary" type="button" id="crShGo" disabled>${crT('go')}</button><button class="crshx" type="button" id="crShBack">← ${crT('back')}</button></div><p class="crshm" id="crShMsg"></p></div></div>`;
 $('crShBack').onclick=e=>{e.stopPropagation();crOverlay('end',o)};
 let blob=null;try{blob=await crCard(o.m,CR.fish||0)}catch(e){}
 const msg=$('crShMsg');if(!msg)return;if(!blob){msg.textContent=crT('fail');return}
 const url=URL.createObjectURL(blob),im=$('crShImg');if(im)im.src=url;const f=new File([blob],'deongi-cat.png',{type:'image/png'}),can=!!(navigator.canShare&&navigator.canShare({files:[f]})),link=crLink(),text=crT('txt',{m:o.m});
 const go=$('crShGo');go.disabled=false;go.innerHTML=(can?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>')+'<span>'+(can?crT('go'):crT('save'))+'</span>';
 go.onclick=async e=>{e.stopPropagation();try{navigator.clipboard&&navigator.clipboard.writeText(text+'\n'+link).then(()=>{msg.textContent=crT('copied')}).catch(()=>{})}catch(er){}
  if(can){try{await navigator.share({files:[f],text:text+'\n'+link});return}catch(er){if(er&&er.name==='AbortError')return}}
  if(navigator.share){try{await navigator.share({text,url:link});return}catch(er){if(er&&er.name==='AbortError')return}}
  const a=document.createElement('a');a.href=url;a.download='deongi-cat.png';document.body.appendChild(a);a.click();a.remove();msg.textContent=crT('saved')}}
// 숫자 단어 표시: 이(2)·일(1)·사(4)처럼 다른 뜻과 헷갈리는 숫자 단어 뒤에 (숫자) 를 붙여요
const NUM_KO=new Set('영 일 이 삼 사 오 육 칠 팔 구 십 백 천 만 억 백만 천만 하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열 스물 서른 마흔 쉰 예순 일흔 여든 아흔'.split(' '));
const NUM_RX=/^(sıfır|bir|iki|üç|dört|dörd|beş|altı|yedi|yeddi|sekiz|səkkiz|dokuz|doqquz|on|yirmi|iyirmi|otuz|kırk|qırx|elli|əlli|altmış|yetmiş|seksen|səksən|doksan|doxsan|yüz|bin|min|milyon|milyar)(?=$|[\s(,;])/i;
const isNumW=w=>!!w&&NUM_KO.has(String(w.ko||'').trim())&&NUM_RX.test(String(w.tr||'').trim());
const numTag=w=>false?` <small class="qnum">(${S.lang==='ko'?'숫자':'sayı'})</small>`:'';
// 지붕 사자 음악도 미리 받아 둠
function crMusYuk(){if(CR.mYuk||CR.mus)return;CR.mYuk=1;fetch('music/catrun.mp3?v=c2').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(!CR.mus)CR.mUrl=URL.createObjectURL(b)}).catch(()=>{CR.mYuk=0})}
function crMus(on){try{if(on){if(!S.music)return;if(!CR.mus){CR.mus=new Audio(CR.mUrl||'music/catrun.mp3?v=c2');CR.mus.loop=true}CR.mus.volume=Math.min(1,(S.vol/100)*.55);const p=CR.mus.play();if(p&&p.catch)p.catch(()=>{})}else if(CR.mus)CR.mus.pause()}catch(e){}}
// iOS (özellikle ana ekrana eklenmiş uygulama): yatay→dikey dönünce dokunma noktaları kayıyor; görünümü sıfırla
function crFixView(){const f=()=>{try{window.scrollTo(0,1);window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;
  // oyun içindeyken: sabit katmanı yeniden çizdir, açık kart varsa yeniden kur (iOS dokunma kayması)
  if(CR.on&&!$('catrun').hidden){const cr=$('catrun');cr.style.transform=cr.classList.contains('r90')?'rotate(90deg) translateZ(0)':'translateZ(0)';void cr.offsetHeight;cr.style.transform='';return}const ap=document.querySelector('.app');if(ap){ap.style.transform='translateZ(0)';void ap.offsetHeight;ap.style.transform=''}}catch(e){}};[0,80,250,600,1200].forEach(d=>setTimeout(f,d))}
function crRelayout(){try{const ap=$('app'),p=ap&&ap.parentNode;if(!p)return;const n=ap.nextSibling;p.removeChild(ap);void document.body.offsetHeight;p.insertBefore(ap,n);window.scrollTo(0,0)}catch(e){}}
function crQuit(){if(CR.quitting)return;CR.quitting=true;crMus(false);CR.run=false;
 const done=()=>{CR.on=false;CR.quitting=false;CR.shP=0;$('crRot').hidden=true;crRot90();try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock()}catch(e){}try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}$('crOv').hidden=true;show('home');renderHome();CR.qt=Date.now();crRelayout();crFixView()};
 try{hmPortal(innerWidth/2,innerHeight/2,'',done,'cat',true)}catch(e){done()}}
function crLoop0(){CR.last=performance.now();const f=now=>{if(!CR.on)return;{const wr=$('crCv').parentNode,cw=wr.clientWidth,ch=wr.clientHeight;if(cw>50&&ch>50&&(Math.abs(cw-CR.W)>1||Math.abs(ch-CR.H)>1)){crSize();if(!CR.run&&!CR.rotP&&!CR.over&&!$('crOv').hidden)crReset();crOrient()}}const dt=Math.min(.033,(now-CR.last)/1000);CR.last=now;if(CR.cd>0){CR.cd-=dt;if(CR.cd<=0)CR.cd=0}
  const ts=CR.quiz&&!CR.quiz.done?.24:1;if(CR.flash>0)CR.flash-=dt;CR.ts+=(ts-CR.ts)*Math.min(1,dt*6);if(CR.run&&!CR.over&&CR.cd<=0)crStep(dt*CR.ts);crDraw();requestAnimationFrame(f)};requestAnimationFrame(f)}
// ---- çizim ----
// 그림: jump/cr-*.webp (tools/oyun_art.js). 불러오기 전에는 비슷한 색의 하늘만 보임
function crImg(){if(CR.im)return;CR.im={};['gok','uzak','orta'].forEach(n=>{const m=new Image();m.onload=async()=>{try{await m.decode()}catch(e){}CR.im[n]=m;CR.bgSky=CR.far=null;if(CR.on&&!CR.run)requestAnimationFrame(()=>{try{crDraw()}catch(e){}})};m.onerror=()=>{setTimeout(()=>{if(!CR.im[n])m.src='jump/cr-'+n+'.webp?v=c1&r=1'},1500)};m.src='jump/cr-'+n+'.webp?v=c1'})}
function crSky(g,W,H){if(!CR.bgSky||CR.bgSky.w!==W||CR.bgSky.h!==H){crImg();const d=Math.min(2,devicePixelRatio||1),c=document.createElement('canvas');c.width=W*d;c.height=H*d;const x=c.getContext('2d');x.scale(d,d);
  const gr=x.createLinearGradient(0,0,0,H);[[0,'#0f1238'],[.22,'#262a72'],[.42,'#5a479a'],[.55,'#b46a92'],[.64,'#f0a07c'],[.72,'#ffd39c'],[1,'#ffd39c']].forEach(q=>gr.addColorStop(q[0],q[1]));x.fillStyle=gr;x.fillRect(0,0,W,H);
  const m=CR.im.gok;if(m){const k=Math.max(W/m.width,H/m.height),w=m.width*k,h=m.height*k;x.imageSmoothingQuality='high';x.drawImage(m,W-w+(w-W)*.12,0,w,h)}c.w=W;c.h=H;CR.bgSky=c}
 g.drawImage(CR.bgSky,0,0,W,H)}
// 먼 이스탄불과 가운데 집들: 화면 크기에 맞춰 한 번 그려 두고 천천히 흘려보냄 (가로로 이어짐)
function crTile(n,TW,H,s,y0,alt){const d=Math.min(2,devicePixelRatio||1),w=Math.round(TW*s),c=document.createElement('canvas');c.width=Math.round(w*d);c.height=Math.round(H*d);c.tw=w;c.th=H;const m=CR.im&&CR.im[n];if(!m)return c;const x=c.getContext('2d');x.scale(c.width/w,d);x.imageSmoothingQuality='high';const h=m.height*w/m.width;x.fillStyle=alt;x.fillRect(0,y0+h-1,w,H);x.drawImage(m,0,y0,w,h);if(n==='orta'){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(58,44,110,.34)';x.fillRect(0,0,w,H)}return c}
function crFar(H,s){return crTile('uzak',1400,H,s,H*.62-330*s,'#2a336f')}
function crLayer(g,img,off,W,y){if(!img)return;const tw=img.tw||img.width,th=img.th||img.height;let x=-((off%tw)+tw)%tw;for(;x<W;x+=tw)g.drawImage(img,x,y,tw+.5,th)}
function crRoundRect(g,x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
function crBuilding(g,r,X,H,s){const top=r.y,w=r.w,fy=top+30*s,K=r.kind||'tile',INK='#1b1736';
 if(!r.d){const R=()=>{r._k=(r._k||r.win*1000+7)*9301+49297;r._k%=233280;return r._k/233280};r.d={lit:R(),moon:R()<.5,fen:R(),bst:3+(R()*3|0),bird:R()<.3,kite:R()}}
 const D=r.d,P=K==='wood'?{t:'#7d8794',t2:'#5c6573',r:'#98a2ae',e:'#4a5260',w:'#a9aeb4',b:'#8d939b'}:K==='flat'?{t:'#3f9a78',t2:'#2a7259',r:'#5fbb95',e:'#f0b93c',w:'#b8352f',b:'#8f2424'}:K==='terrace'?{t:'#3f7fc4',t2:'#2b5c97',r:'#6aa5e0',e:'#f0b93c',w:'#b8352f',b:'#8f2424'}:{t:'#f0ae35',t2:'#cc8420',r:'#ffd069',e:'#3f9a78',w:'#c23a32',b:'#96282a'};
 const eave=(y0,y1,x0,x1,o)=>{const p=()=>{g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y0);g.quadraticCurveTo(x1+3*s,y1-5*s,x1+o,y1-9*s);g.quadraticCurveTo(x1+o*.4,y1+3*s,x1-14*s,y1+3*s);g.lineTo(x0+14*s,y1+3*s);g.quadraticCurveTo(x0-o*.4,y1+3*s,x0-o,y1-9*s);g.quadraticCurveTo(x0-3*s,y1-5*s,x0,y0);g.closePath()};
  p();const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,P.r);q.addColorStop(.35,P.t);q.addColorStop(1,P.t2);g.fillStyle=q;g.fill();
  g.save();p();g.clip();g.strokeStyle='rgba(40,20,50,.32)';g.lineWidth=1.3*s;g.beginPath();const n=Math.max(4,Math.round((x1-x0)/(9*s)));for(let i=0;i<=n;i++){const t=i/n;g.moveTo(x0+(x1-x0)*t,y0);g.lineTo(x0-o*.7+(x1-x0+o*1.4)*t,y1+4*s)}g.stroke();g.restore();
  g.fillStyle=P.e;const m=Math.max(4,Math.round((x1-x0)/(9*s)));g.beginPath();for(let i=0;i<=m;i++){const x=x0+4*s+(x1-x0-8*s)*i/m;g.moveTo(x+2.6*s,y1+2*s);g.arc(x,y1+2*s,2.6*s,0,7)}g.fill();
  p();g.strokeStyle=INK;g.lineWidth=1.8*s;g.stroke()};
 g.lineJoin='round';
 // 벽
 g.fillStyle=P.w;g.fillRect(X,fy,w,H-fy);
 if(K==='wood'){g.strokeStyle='rgba(50,55,70,.28)';g.lineWidth=1;g.beginPath();for(let y=fy+8*s,k=0;y<H;y+=8*s,k++){g.moveTo(X,y);g.lineTo(X+w,y);for(let x=X+(k%2?10:20)*s;x<X+w;x+=20*s){g.moveTo(x,y);g.lineTo(x,Math.min(H,y+8*s))}}g.stroke()}
 const T=116*s;for(let y0=fy,k=0;y0<H;y0+=T,k++){
  if(k>0&&K!=='wood')eave(y0-16*s,y0+2*s,X+4*s,X+w-4*s,13*s);
  const n=Math.max(1,Math.round((w-20*s)/(62*s))),c=(w-16*s)/n;
  if(K!=='wood'){g.fillStyle='#2c6f9a';g.fillRect(X,y0+4*s,w,11*s);g.fillStyle='#3f9a78';for(let i=0;i<n*2;i++)g.fillRect(X+8*s+c/2*i+3*s,y0+6*s,c/2-6*s,7*s);g.fillStyle='#ffd057';for(let i=0;i<n*2;i++){g.beginPath();g.arc(X+8*s+c/2*(i+.5),y0+9.5*s,2.2*s,0,7);g.fill()}g.strokeStyle=INK;g.lineWidth=1.1*s;g.strokeRect(X,y0+4*s,w,11*s)}
  for(let i=0;i<n;i++){const cx=X+8*s+c*(i+.5),lit=((i*7+k*5+D.lit*20)|0)%3!==0,ww=Math.min(38*s,c-16*s),y=y0+26*s,h=50*s;
   if(K==='wood'&&i%3===1&&k===0){g.fillStyle='#b8332c';g.fillRect(cx-ww/2,y,ww,h+14*s);g.strokeStyle=INK;g.lineWidth=1.8*s;g.strokeRect(cx-ww/2,y,ww,h+14*s);g.beginPath();g.moveTo(cx,y);g.lineTo(cx,y+h+14*s);g.stroke();g.fillStyle='#ffd057';for(const d of[-5,5]){g.beginPath();g.arc(cx+d*s,y+h*.6,2.6*s,0,7);g.fill();g.lineWidth=1;g.stroke()}continue}
   const pt=()=>{g.beginPath();if(K==='wood'&&D.moon)g.arc(cx,y+h/2,ww/2,0,7);else g.rect(cx-ww/2,y,ww,h)};
   pt();g.fillStyle=lit?'#ffdb7a':'#4b4a78';g.fill();g.save();pt();g.clip();if(lit){g.fillStyle='rgba(255,140,80,.3)';g.fillRect(cx-ww/2,y+h*.6,ww,h*.4)}
   g.strokeStyle=K==='wood'?'#6a4030':'#8a2a26';g.lineWidth=1.7*s;g.beginPath();for(let q=1;q<4;q++){g.moveTo(cx-ww/2+ww*q/4,y);g.lineTo(cx-ww/2+ww*q/4,y+h);g.moveTo(cx-ww/2,y+h*q/4);g.lineTo(cx+ww/2,y+h*q/4)}g.stroke();g.restore();pt();g.strokeStyle=INK;g.lineWidth=3.6*s;g.stroke();g.strokeStyle=K==='wood'?'#e9e1d2':'#ffd057';g.lineWidth=1.5*s;g.stroke()}
  if(K!=='wood')for(let i=0;i<=n;i++){const cx=X+8*s+c*i-4*s,q=g.createLinearGradient(cx,0,cx+8*s,0);q.addColorStop(0,'#e2574a');q.addColorStop(1,P.b);g.fillStyle=q;g.fillRect(cx,y0+15*s,8*s,T-31*s);g.strokeStyle=INK;g.lineWidth=1.2*s;g.strokeRect(cx,y0+15*s,8*s,T-31*s)}}
 {const q=g.createLinearGradient(X,0,X+w,0);q.addColorStop(0,'rgba(255,255,255,.12)');q.addColorStop(.3,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(40,20,90,.4)');g.fillStyle=q;g.fillRect(X,fy,w,H-fy);const u=g.createLinearGradient(0,fy,0,fy+30*s);u.addColorStop(0,'rgba(27,23,54,.5)');u.addColorStop(1,'rgba(27,23,54,0)');g.fillStyle=u;g.fillRect(X,fy,w,30*s)}
 g.strokeStyle=INK;g.lineWidth=1.8*s;g.strokeRect(X,fy,w,H-fy+4);
 // 처마 밑 홍등
 const tn=performance.now()/1000;for(const t of D.fen<.5?[.12,.88]:[.5]){const lx=X+w*t,ly=fy+22*s,a=Math.sin(tn*1.6+t*9)*.08;g.save();g.translate(lx,fy+2*s);g.rotate(a);g.globalAlpha=.22;g.fillStyle='#ffb347';g.beginPath();g.arc(0,20*s,20*s,0,7);g.fill();g.globalAlpha=1;g.strokeStyle=INK;g.lineWidth=1.2*s;g.beginPath();g.moveTo(0,0);g.lineTo(0,10*s);g.stroke();g.fillStyle='#e8362f';g.beginPath();g.ellipse(0,20*s,11*s,9*s,0,0,7);g.fill();g.stroke();g.strokeStyle='#ffb04a';g.beginPath();g.ellipse(0,20*s,5*s,9*s,0,0,7);g.stroke();g.fillStyle='#ffd057';g.fillRect(-5*s,9.5*s,10*s,3*s);g.fillRect(-5*s,28*s,10*s,3*s);g.beginPath();g.moveTo(0,31*s);g.lineTo(0,40*s);g.strokeStyle='#ffd057';g.lineWidth=2*s;g.stroke();g.restore()}
 // 지붕: 용마루(달리는 길) + 처마
 eave(top+3*s,fy+3*s,X+2*s,X+w-2*s,22*s);
 for(const d of[-1,1]){const ex=d<0?X+2*s:X+w-2*s;for(let i=0;i<D.bst;i++){const t=.3+i*.6/D.bst,bx=ex+d*(3+16*t*t)*s,by=top+3*s+(16*t+2)*s;g.fillStyle=P.r;g.strokeStyle=INK;g.lineWidth=1*s;g.beginPath();g.ellipse(bx,by-3*s,2.3*s,3.4*s,0,0,7);g.fill();g.stroke()}}
 g.fillStyle=P.t;crRoundRect(g,X-3*s,top-6*s,w+6*s,10*s,3*s);g.fill();g.fillStyle=P.r;g.fillRect(X,top-5*s,w,3*s);g.strokeStyle='rgba(40,20,50,.3)';g.lineWidth=1*s;g.beginPath();for(let x=X+14*s;x<X+w-6*s;x+=22*s){g.moveTo(x,top-1*s);g.lineTo(x,top+3*s)}g.stroke();g.strokeStyle=INK;g.lineWidth=1.8*s;crRoundRect(g,X-3*s,top-6*s,w+6*s,10*s,3*s);g.stroke();
 // 용마루 끝 장식(치문)
 for(const d of[-1,1]){g.save();g.translate(d<0?X:X+w,top-5*s);g.scale(-d*s,s);g.fillStyle=P.t;g.strokeStyle=INK;g.lineWidth=1.6;g.beginPath();g.moveTo(-4,3);g.bezierCurveTo(-8,-6,-6,-18,3,-19);g.bezierCurveTo(8,-19,8,-12,3,-12);g.bezierCurveTo(5,-6,8,-4,12,1);g.lineTo(12,4);g.lineTo(-4,4);g.closePath();g.fill();g.stroke();g.fillStyle=INK;g.beginPath();g.arc(3,-4,1.3,0,7);g.fill();g.restore()}
 if(r.zone||r.st)return;
 if(D.bird&&w>180*s)for(const t of[.62,.7]){const bx=X+w*t,by=top-6*s;g.fillStyle='#8f97ab';g.strokeStyle=INK;g.lineWidth=1.1*s;g.beginPath();g.ellipse(bx,by-6*s,7*s,4.6*s,-.25,0,7);g.fill();g.stroke();g.beginPath();g.arc(bx+6*s,by-11*s,3.2*s,0,7);g.fill();g.stroke();g.fillStyle='#f2a53a';g.beginPath();g.moveTo(bx+9*s,by-11.6*s);g.lineTo(bx+13*s,by-10.4*s);g.lineTo(bx+9*s,by-9.6*s);g.fill()}
}
function crTerrace(g,r,X,H,s){// yüksek çatı: ahşap teras / sundurma
 const rc=r.rev?(r.ok?'#4f9a5a':'#b8483a'):'#d9663a';g.fillStyle='#7a5238';g.strokeStyle='#1b1736';g.lineWidth=1.6;
 for(const px of [X+10*s,X+r.w*.5,X+r.w-18*s]){g.fillRect(px,r.y,8*s,H*.2-14*s);g.strokeRect(px,r.y,8*s,H*.2-14*s)}
 g.fillStyle='#a8764a';g.fillRect(X-4*s,r.y-4*s,r.w+8*s,8*s);g.strokeRect(X-4*s,r.y-4*s,r.w+8*s,8*s);
 g.fillStyle=rc;g.fillRect(X-6*s,r.y-12*s,r.w+12*s,8*s);g.strokeRect(X-6*s,r.y-12*s,r.w+12*s,8*s);
 g.fillStyle='#ffffff55';for(let xx=X;xx<X+r.w;xx+=18*s)g.fillRect(xx,r.y-12*s,9*s,8*s);
 // fenerler
 g.strokeStyle='#1b1736';for(let xx=X+30*s;xx<X+r.w-20*s;xx+=60*s){g.beginPath();g.moveTo(xx,r.y+4*s);g.lineTo(xx,r.y+12*s);g.stroke();g.fillStyle='#ffd86b';g.beginPath();g.arc(xx,r.y+16*s,4.5*s,0,7);g.fill();g.stroke()}}
function crLabel(g,r,X,s){const t=r.lab,fs=Math.max(13,16*s);g.font=`800 ${fs}px "Nunito","Noto Sans KR",sans-serif`;const tw=g.measureText(t).width+22*s,cx=X+r.w/2,y=r.hi?r.y-40*s:r.y+40*s,h=fs+14*s;
 g.save();g.shadowColor='#0004';g.shadowOffsetY=3;g.fillStyle=r.rev?(r.ok?'#eaf7e3':'#fbe6e1'):'#fffaf0';crRoundRect(g,cx-tw/2,y-h/2,tw,h,9*s);g.fill();g.restore();g.save();g.strokeStyle='#7a5a40';g.lineWidth=1.8;g.globalAlpha=.85;crRoundRect(g,cx-tw/2,y-h/2,tw,h,9*s);g.stroke();g.globalAlpha=.4;g.lineWidth=1;crRoundRect(g,cx-tw/2+.8,y-h/2+.6,tw,h,9*s);g.stroke();g.restore();g.strokeStyle='#7a5a40';
 if(r.hi){g.beginPath();g.moveTo(cx-tw/3,y+h/2);g.lineTo(cx-tw/3,r.y-12*s);g.moveTo(cx+tw/3,y+h/2);g.lineTo(cx+tw/3,r.y-12*s);g.stroke()}
 g.fillStyle='#1f2a44';g.textAlign='center';g.textBaseline='middle';g.fillText(t,cx,y+1)}
// 지붕 아기 사자 와와: 황금 기와 빛 몸, 옥빛 곱슬 갈기
function crCat(g,x,y,s,c){const k=s*1.15,af=c.af||0,ph=c.ph,bob=Math.abs(Math.cos(ph))*2.2*k*(1-af),st=(c.tilt||0)+(1-af)*Math.sin(ph*2)*.03,now=performance.now()/1000,u=Math.max(-1,Math.min(1,-(c.vy||0)/(CR.jv||1))),e=(u+1)/2,L=(gnd,ai)=>gnd*(1-af)+ai*af;
 const OL='#6e3d12',F='#ffcf58',F2='#eda12a',Dk='#d08722',Wt='#fff4d6',M='#35b09a',M2='#1f8576',lw=1.3*k,top=(x,y,r,a)=>{g.fillStyle=M;g.strokeStyle='#145c52';g.lineWidth=lw;g.beginPath();g.arc(x*k,y*k,r*k,0,7);g.fill();g.stroke();g.strokeStyle='#8fe0cc';g.lineWidth=1.1*k;g.beginPath();g.arc(x*k,y*k,r*.5*k,a,a+4.3);g.stroke()};
 g.save();g.translate(x,y-bob);g.rotate(st);g.lineJoin='round';g.lineCap='round';
 if(af<.99){g.fillStyle=`rgba(20,10,40,${.22*(1-af)})`;g.beginPath();g.ellipse(2*k,bob+1,19*k,3.2*k,0,0,7);g.fill()}
 // 꼬리: 끝에 불꽃 같은 털
 c.tw=(c.tw||0)+((L(Math.sin(ph*.5)*.5,-.3-.5*e))-(c.tw||0))*.12;const tx=-26*k+c.tw*6*k,ty=-40*k-Math.abs(c.tw)*4*k;
 g.strokeStyle=OL;g.lineWidth=6.6*k;g.beginPath();g.moveTo(-15*k,-20*k);g.bezierCurveTo(-26*k,-20*k,-28*k,-30*k,tx,ty);g.stroke();g.strokeStyle=F;g.lineWidth=4.6*k;g.stroke();
 g.save();g.translate(tx,ty);g.rotate(c.tw*.5);g.fillStyle=M;g.strokeStyle='#145c52';g.lineWidth=lw;g.beginPath();g.moveTo(-1*k,3*k);g.bezierCurveTo(-11*k,1*k,-10*k,-9*k,-5*k,-13*k);g.quadraticCurveTo(-4*k,-9*k,-1*k,-9*k);g.quadraticCurveTo(-1*k,-14*k,3*k,-17*k);g.bezierCurveTo(3*k,-11*k,10*k,-8*k,7*k,-1*k);g.quadraticCurveTo(5*k,4*k,-1*k,3*k);g.fill();g.stroke();g.strokeStyle='#8fe0cc';g.lineWidth=1.1*k;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-4*k,-4*k,0,-8*k);g.stroke();g.restore();
 const leg=(lx,a,col,near)=>{g.save();g.translate(lx,-12*k);g.rotate(a);const lg=g.createLinearGradient(0,0,0,13*k);lg.addColorStop(0,col);lg.addColorStop(1,near?F2:Dk);g.fillStyle=lg;g.strokeStyle=OL;g.lineWidth=lw;crRoundRect(g,-3.8*k,0,7.6*k,12.5*k,3.6*k);g.fill();g.stroke();g.fillStyle=Wt;g.beginPath();g.ellipse(.6*k,12*k,4.8*k,2.7*k,0,0,7);g.fill();g.stroke();if(near){g.fillStyle=M;g.beginPath();g.arc(-3.6*k,5*k,2.4*k,0,7);g.fill()}g.restore()};
 leg(-11*k,L(Math.sin(ph)*.75,.6+.4*e),Dk,0);leg(12*k,L(-Math.sin(ph)*.75,-.4-.5*e),Dk,0);
 const stretch=L(1+Math.cos(ph*2)*.03,.97+.09*e);g.save();g.scale(stretch,1/stretch);
 const bg=g.createLinearGradient(0,-31*k,0,-9*k);bg.addColorStop(0,'#ffdf86');bg.addColorStop(1,F2);g.fillStyle=bg;g.strokeStyle=OL;g.lineWidth=lw;
 g.beginPath();g.moveTo(-18*k,-16*k);g.bezierCurveTo(-20*k,-31*k,10*k,-33*k,18*k,-24*k);g.bezierCurveTo(24*k,-18*k,20*k,-8.5*k,12*k,-8.5*k);g.lineTo(-12*k,-8.5*k);g.bezierCurveTo(-18*k,-8.5*k,-19*k,-12*k,-18*k,-16*k);g.closePath();g.fill();g.stroke();
 g.fillStyle=Wt;g.beginPath();g.ellipse(4*k,-11*k,11*k,3.2*k,0,0,7);g.fill();g.strokeStyle='#e8432f';g.lineWidth=1.8*k;g.globalAlpha=.8;for(const q of[-10,-3]){g.beginPath();g.arc(q*k,-21*k,3*k,.6,5);g.stroke()}g.globalAlpha=1;g.restore();
 leg(-6*k,L(-Math.sin(ph)*.85,.7+.45*e),F,1);leg(16*k,L(Math.sin(ph)*.85,-.6-.6*e),F,1);
 // 머리: 곱슬 갈기
 g.save();g.translate(22*k,-31*k);g.rotate(L(Math.sin(ph*2)*.035,-.1));
 g.fillStyle=M2;g.beginPath();g.arc(-1*k,1*k,15*k,0,7);g.fill();
 [[-13,-8,4.8,1],[-15.500,1,5,2],[-13,10,5,3],[-5,15,4.8,4],[4,15.500,4.4,5],[-6,-14,4.8,0],[3,-15,4.6,5.500],[11,-11.500,4.2,5]].forEach(q=>top(...q));
 for(const q of[-1,1]){g.fillStyle=F;g.strokeStyle=OL;g.lineWidth=lw;g.beginPath();g.ellipse((q<0?-7:9.500)*k,-9.500*k,4*k,3.600*k,q*.5,0,7);g.fill();g.stroke();g.fillStyle='#f39a8a';g.beginPath();g.ellipse((q<0?-7:9.500)*k,-9.200*k,2*k,1.800*k,q*.5,0,7);g.fill()}
 const hg=g.createRadialGradient(-2*k,-4*k,2*k,1*k,0,13*k);hg.addColorStop(0,'#ffe59a');hg.addColorStop(1,F2);g.fillStyle=hg;g.strokeStyle=OL;g.lineWidth=lw;g.beginPath();g.ellipse(2*k,1*k,11.6*k,10.4*k,0,0,7);g.fill();g.stroke();
 top(2,-9,3.300,2);
 g.fillStyle=Wt;g.beginPath();g.ellipse(1.700*k,6*k,4.400*k,3.700*k,0,0,7);g.ellipse(8.300*k,6*k,4.100*k,3.700*k,0,0,7);g.fill();
 if((now%3.6)<.12||c.flip>0){g.strokeStyle='#3a2414';g.lineWidth=1.5*k;g.beginPath();g.moveTo(-4*k,0);g.quadraticCurveTo(-2*k,1.5*k,0,0);g.moveTo(6*k,-.5*k);g.quadraticCurveTo(8*k,1*k,10*k,-.5*k);g.stroke()}
 else{const ey=c.dead?2:0;g.fillStyle='#2b1a10';g.beginPath();g.ellipse(-2*k,ey,2.300*k,3*k,0,0,7);g.ellipse(8*k,ey-.3*k,2.200*k,3*k,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-1.300*k,ey-1.100*k,.9*k,0,7);g.arc(8.700*k,ey-1.400*k,.9*k,0,7);g.fill()}
 g.strokeStyle='#e8432f';g.lineWidth=1.700*k;g.beginPath();g.moveTo(-4.500*k,-4.200*k);g.quadraticCurveTo(-2*k,-6*k,0,-4.500*k);g.moveTo(6*k,-4.800*k);g.quadraticCurveTo(8.500*k,-6*k,10.500*k,-4*k);g.stroke();
 g.fillStyle='#d9453a';g.beginPath();g.moveTo(2.600*k,3*k);g.quadraticCurveTo(5*k,1.700*k,7.400*k,3*k);g.quadraticCurveTo(7*k,5.500*k,5*k,5.600*k);g.quadraticCurveTo(3*k,5.500*k,2.600*k,3*k);g.fill();
 g.strokeStyle='#7a3e18';g.lineWidth=1.100*k;g.beginPath();g.moveTo(5*k,5.600*k);g.quadraticCurveTo(4*k,8.600*k,1.500*k,7.300*k);g.moveTo(5*k,5.600*k);g.quadraticCurveTo(6*k,8.600*k,8.500*k,7.300*k);g.stroke();
 g.fillStyle='rgba(240,110,100,.45)';g.beginPath();g.ellipse(-5.500*k,4.500*k,2.300*k,1.500*k,0,0,7);g.ellipse(12*k,4*k,1.600*k,1.300*k,0,0,7);g.fill();
 g.restore();
 // 목의 붉은 끈과 금방울
 g.strokeStyle='#e23a34';g.lineWidth=2.600*k;g.beginPath();g.moveTo(15*k,-15.500*k);g.quadraticCurveTo(22*k,-13*k,27*k,-18*k);g.stroke();g.fillStyle='#ffd057';g.strokeStyle=OL;g.lineWidth=1*k;g.beginPath();g.arc(22*k,-12.500*k,2.900*k,0,7);g.fill();g.stroke();
 g.restore()}
// Deongi: yumuşak gölgeli tohum, göz kırpar, filizi sallanır, kollarıyla el sallar
function crDeongiAt(g,X,Y,s,txt,bal){const now=performance.now()/1000,OL='#6b4a2a',lw=1.3*s;g.save();g.translate(X,Y);g.lineJoin='round';g.lineCap='round';
 const cheer=CR.dCheer>0&&!!txt&&txt===CR.cheerTxt,sad=txt.includes('…');
 g.fillStyle='rgba(20,10,40,.22)';g.beginPath();g.ellipse(0,1,17*s,3.5*s,0,0,7);g.fill();
 // Deongi: her zaman Lv1 마음씨 (tohum)
 const SP=CR.seedP||(CR.seedP={o:new Path2D('M91 96C52 107 48 152 67 177C87 201 121 178 126 148C128 124 110 103 91 96Z'),i:new Path2D('M91 100C56 110 53 151 70 174C88 196 117 176 121 148C123 126 107 106 91 100Z'),h:new Path2D('M84 106C66 118 60 140 66 158Q72 130 92 108Z'),sm:new Path2D('M92 108Q71 147 85 174'),ln:new Path2D('M108 126l10 6M104 166l9 -8'),he:new Path2D('M74 145q6 -10 12 0M94 145q6 -10 12 0'),hm:new Path2D('M83 152q7 4 14 0q-1 14-7 14t-7-14'),ht:new Path2D('M86 161q4 -4 8 0'),mo:new Path2D('M86 151Q90 155 94 151'),st:(()=>{try{const m=[...stache(90,144,1).matchAll(/ d="([^"]+)"/g)].map(x=>x[1]);return m.length>1?[new Path2D(m[0]),new Path2D(m[1])]:null}catch(e){return null}})()});
 const k=.72*s,hop=cheer?-Math.abs(Math.sin(now*9))*6*s:0,sq=1+Math.sin(now*4.4)*.025;
 g.save();g.translate(0,hop);g.rotate(Math.sin(now*2.2)*.05);g.scale(k/sq,k*sq);g.translate(-90,-188);
 g.fillStyle='#8a6a40';g.fill(SP.o);g.fillStyle='#b89360';g.fill(SP.i);g.globalAlpha=.8;g.fillStyle='#d4b383';g.fill(SP.h);g.globalAlpha=1;
 g.lineCap='round';g.strokeStyle='#ead3a8';g.lineWidth=4;g.stroke(SP.sm);g.globalAlpha=.6;g.strokeStyle='#8a6a40';g.lineWidth=1.6;g.stroke(SP.ln);g.globalAlpha=1;
 const blink=(now+X*.01)%4<.13,ink='#38442d';
 if(cheer){g.globalAlpha=.8;g.fillStyle='#eaa28d';g.beginPath();g.ellipse(71,153,6,3.5,0,0,7);g.ellipse(109,153,6,3.5,0,0,7);g.fill();g.globalAlpha=1}
 else{g.fillStyle='#aac875';g.beginPath();g.ellipse(72,151,4,2.5,0,0,7);g.ellipse(108,151,4,2.5,0,0,7);g.fill()}
 g.strokeStyle=ink;g.fillStyle=ink;
 if(cheer||blink){g.lineWidth=2.6;g.stroke(SP.he)}else{const r=sad?3.6:3;g.beginPath();g.arc(80,144,r,0,7);g.arc(100,144,r,0,7);g.fill()}
 if(S.stache){const k=KURDELE.seed;g.save();g.translate(k[0],k[1]);g.rotate(.28);g.scale(k[2],k[2]);g.lineJoin=g.lineCap='round';const ci=(p,f,st,w)=>{const q=new Path2D(p);if(f){g.fillStyle=f;g.fill(q)}if(st){g.strokeStyle=st;g.lineWidth=w;g.stroke(q)}};
  [-1,1].forEach(d=>{g.save();g.rotate(-d*.42);ci('M-6 1H6L7.5 27L0 22.5L-7.5 27Z','#cf2129','#6e1218',1.6);ci('M-3.7 3L-5 22.4L0 19.4L5 22.4L3.7 3',0,'#f6c64e',1.3);g.restore()});
  [-1,1].forEach(d=>{g.save();g.scale(d,1);ci('M3 -1C8 -16 25 -21 31 -13C35 -6 35 7 30 12C23 17 8 9 3 2Z','#e8332f','#6e1218',1.6);ci('M9 0C14 -6 22 -8 26 -5C28 -1 28 4 25 6C20 8 13 5 9 0Z','#a81820');ci('M6 -5C12 -15 23 -18 28.5 -11.5C32 -5 32 5 28 9.8C21 13.5 11 7.5 6 4',0,'#f6c64e',1.5);g.restore()});
  ci('M-7 -6.5Q0 -9 7 -6.5Q9 0 7 6.5Q0 9 -7 6.5Q-9 0 -7 -6.5Z','#f2b93a','#6e1218',1.6);g.restore()}
 
 if(cheer){g.fillStyle='#79473f';g.fill(SP.hm);g.strokeStyle='#edaaa0';g.lineWidth=3;g.stroke(SP.ht)}
 else if(sad){g.fillStyle='#68483a';g.beginPath();g.ellipse(90,154,4,5,0,0,7);g.fill()}
 else{g.strokeStyle=ink;g.lineWidth=2;g.stroke(SP.mo)}
 g.restore();
 if(txt){g.font=`800 ${Math.max(12,13.5*s)}px "Nunito","Noto Sans KR",sans-serif`;const tw=g.measureText(txt).width+18*s,by=-92*s+Math.sin(now*3)*1.5*s;let bo=10*s;const Wd=CR.W||800;if(X+bo-tw/2<8)bo=8-X+tw/2;if(X+bo+tw/2>Wd-8)bo=Wd-8-X-tw/2;g.fillStyle='#fffaf0';g.strokeStyle='#6b4a2a';g.lineWidth=1.4;crRoundRect(g,bo-tw/2,by-15*s,tw,28*s,12*s);g.fill();g.stroke();
  g.beginPath();g.moveTo(4*s,by+13*s);g.lineTo(0,by+21*s);g.lineTo(10*s,by+13*s);g.fill();g.fillStyle='#1f2a44';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,bo,by)}
 g.restore()}
function crMid(H,s){return crTile('orta',900,H,s,H*.72-110*s,'#4a3f7e')}
function crStep(dt){const s=CR.sc,H=CR.H,c=CR.cat;if(CR.hit>0){CR.hit-=dt;dt*=.2}CR.t+=dt;const hs=Math.min(s,CR.W/520);
 CR.v=Math.min(640*hs,(230+CR.t*6.5)*hs);if(c.dead){c.vy+=CR.g*dt*.8;c.y+=c.vy*dt;c.rot+=dt*7;CR.cam+=CR.v*dt*.4;crFx(dt);if(c.y>H+120*s)crEnd();return}
 CR.cam+=(CR.v+(CR.dash||0))*dt;
 while(crLast().x+crLast().w<CR.cam+CR.W*2)crGen();CR.roofs=CR.roofs.filter(r=>r.x+r.w>CR.cam-260*s);
 const wx=CR.cam+c.x;
 CR.buf-=dt;CR.coy-=dt;if(c.gr)CR.coy=.1;
 const qOpen=CR.quiz&&!CR.quiz.done;
 const leap=st=>{st.st.done=true;c.gr=false;c.roof=null;c.lr=null;CR.buf=0;CR.coy=0;crDust(wx,c.y,10);try{BGM.sfx('leap')}catch(er){}c.vy=-CR.jv*1.3;c.sqv=-7;c.skip=st;const ta=CR.jv*1.3/CR.g;CR.dash=Math.max(0,(st.x+st.w+24*s-wx)/ta-CR.v);CR.dashUp=true;CR.next=CR.roofs[CR.roofs.indexOf(st)+1];CR.flash=.35;if(CR.quiz){$('crP').hidden=true;CR.quiz=null}crAsk()};
 if(CR.buf>0&&CR.coy>0&&!qOpen){const rr=c.roof||c.lr,st=rr&&rr.st&&!rr.st.done?rr:null;
  if(st)leap(st);else{CR.buf=0;CR.coy=0;c.gr=false;c.roof=null;c.lr=null;crDust(wx,c.y,4);try{BGM.sfx('jump')}catch(er){}c.vy=-CR.jv;c.sqv=-5}}
 if(CR.dashUp&&c.vy>=0){CR.dash=0;CR.dashUp=false}
 const py=c.y;c.vy+=(c.gl||CR.g)*dt;c.y+=c.vy*dt;c.ph+=dt*CR.v/(30*s)*(1+Math.max(0,c.teeter||0)*2.2);
 if(c.gr){const r=c.roof;if(!r||wx>r.x+r.w+6*s||wx<r.x-6*s){c.gr=false;c.roof=null;c.lr=r;if(r&&r.st&&!r.st.done&&!qOpen){c.y=r.y;c.vy=0;leap(r)}}else{c.y=r.y;c.vy=0}}
 if(!c.gr&&c.vy>=0){for(const r of CR.roofs){if(r===c.skip)continue;const lk=c.land===r&&wx>=r.x-10*s&&wx<=r.x+r.w&&c.y>=r.y-2*s;if(lk||wx>=r.x-18*s&&wx<=r.x+r.w+6*s&&py<=r.y+2&&c.y>=r.y){const wasL=c.land===r;c.land=null;c.skip=null;c.lr=null;if(CR.quiz&&!CR.quiz.done){CR.quiz.done=true;$('crP').hidden=true;CR.quiz=null}try{BGM.sfx('land')}catch(er){}const hard=c.vy>900*s;c.y=r.y;c.vy=0;c.gr=true;c.roof=r;c.gl=0;CR.dash=0;c.sqv=Math.min(11,4+c.vy/(160*s));crDust(wx,r.y,hard?10:6);if(hard)CR.shake=.2;const lc=wasL;if(wx-r.x<(lc?30:20)*s){c.teeter=lc?1:.7;CR.hit=lc?.09:.04;CR.shake=.22;for(let i=0;i<5;i++)CR.pfx.push({k:'peb',x:r.x+Math.random()*6*s,y:r.y-2*s,vx:(-.5-Math.random())*50*s,vy:-Math.random()*80*s,gv:1100*s,t:0,life:1.1,r:(1.5+Math.random()*2)*s});if(lc||wx-r.x<12*s)CR.pfx.push({k:'phew',x:wx+6*s,y:r.y-78*s,vx:0,vy:-22*s,t:0,life:1.2})}break}}}
 // Deongi'nin ipi: balkon kenarında büyük atlayış + soru (zaman akmaya devam eder)
 if(CR.quiz&&!CR.quiz.done){const r=CR.next;if(r&&c.vy>0&&(c.y>r.y+H*.1||c.y>r.y+2*s&&wx>=r.x-14*s))crAnswer(null);else if(r){const q=CR.quiz;q.ap=Math.min(q.ap==null?c.y:q.ap,c.y);const ty=r.y+H*.1,est=q.y0-(CR.jv*1.3)**2/(2*CR.g),tot=(q.y0-est)+(ty-est),used=c.vy<0?(q.y0-c.y):(q.y0-q.ap)+(c.y-q.ap),f=Math.max(0,Math.min(1,1-used/Math.max(1,tot)));const b=$('crPt');if(b){b.style.width=(f*100)+'%';b.classList.toggle('hot',f<.35)}}}
 if(c.y>H+40*s&&!c.dead){if(CR.quiz){CR.quiz.done=true;CR.quiz=null}c.dead=true;c.vy=-200*s;c.rot=0;CR.shake=.4;try{if(!c.fs)BGM.sfx('fall')}catch(e){}$('crP').hidden=true}
 if(!c.gr&&!c.dead&&!c.fs&&c.vy>0&&c.y>H*.86){c.fs=1;try{BGM.sfx('fall')}catch(e){}}
 if(c.teeter>0)c.teeter=Math.max(0,c.teeter-dt/1.1);
 {const n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;for(let i=0;i<n;i++){c.sqv=(c.sqv||0)+(-420*(c.sq||0)-17*(c.sqv||0))*h;c.sq=Math.max(-.45,Math.min(.45,(c.sq||0)+c.sqv*h))}if(Math.abs(c.sq)<.002&&Math.abs(c.sqv)<.05){c.sq=0;c.sqv=0}}
 {const tg=c.gr?0:Math.max(-1,Math.min(1,c.vy/(CR.jv||1)))*.24,k=Math.min(1,dt*10);c.tilt=(c.tilt||0)+(tg-(c.tilt||0))*k;c.af=(c.af||0)+((c.gr?0:1)-(c.af||0))*Math.min(1,dt*16)}
 if(c.flip>0)c.flip=Math.max(0,c.flip-dt);if(c.boost>0)c.boost-=dt;if(CR.dCheer>0)CR.dCheer-=dt;if(CR.dSad>0)CR.dSad-=dt;
 crFx(dt);if((CR.hf=(CR.hf||0)+1)%6===0)crHud()}
function crFx(dt){const s=CR.sc;if(CR.shake>0)CR.shake-=dt;CR.pfx=CR.pfx.filter(p=>{p.t+=dt;if(p.vx!=null){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.gv||0)*dt}return p.t<p.life});
 // baca dumanı
 CR.smT=(CR.smT||0)-dt;if(CR.smT<=0){CR.smT=.18;for(const r of CR.roofs){if(r.ch>0&&!r.st&&Math.random()<.5){const X=r.x+r.w*(.15+r.ch*.6)+7*s;if(X-CR.cam>-40&&X-CR.cam<CR.W+40)CR.pfx.push({k:'smoke',x:X,y:r.y-34*s,vx:-14*s,vy:-26*s,t:0,life:2.4,r:4*s})}}}}
function crDust(x,y,n){const s=CR.sc;for(let i=0;i<n;i++)CR.pfx.push({k:'dust',x:x+(Math.random()-.5)*16*s,y:y-4*s,vx:(Math.random()-.6)*120*s,vy:-Math.random()*90*s,gv:200*s,t:0,life:.45+Math.random()*.25,r:(3+Math.random()*4)*s})}
function crAsk(){const ws=crPool(),w=ws[Math.random()*ws.length|0],opts=[w];
 for(let k=0;k<60&&opts.length<3;k++){const d=ws[Math.random()*ws.length|0];if(!opts.includes(d)&&!opts.some(o=>crShort(o.tr)===crShort(d.tr)))opts.push(d)}
 const list=shuffle(opts.slice());CR.quiz={w,list,done:false,t0:CR.t,y0:CR.cat.y};const p=$('crP');p.hidden=false;
 p.innerHTML=`<div class="crpt"><i id="crPt"></i></div><div class="crqw"><b lang="zh-CN">${esc(w.ko)}${S.py!==false?pyTag(w,'fpy'):''}</b><button class="say sm" type="button" id="crQsay" aria-label="Dinle">${SPK}</button></div>
  <div class="crqo">${list.map((o,i)=>`<button type="button" class="answer" data-i="${i}"><span>${esc(crShort(o.tr))}</span></button>`).join('')}</div>`;
 $('crQsay').onclick=e=>{e.stopPropagation();speak(sayText(w),true)};
 p.querySelectorAll('[data-i]').forEach(b=>b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();crAnswer(list[+b.dataset.i])})}
function crAnswer(pick){const q=CR.quiz;if(!q||q.done)return;q.done=true;const ok=pick===q.w,p=$('crP'),c=CR.cat,s=CR.sc;
 p.querySelectorAll('[data-i]').forEach(x=>{const o=q.list[+x.dataset.i];x.disabled=true;x.classList.add(o===q.w?'ok':o===pick?'no':'dim')});
 if(ok){CR.fish++;CR.ok++;try{BGM.sfx('ok')}catch(er){}
  try{BGM.sfx('leap')}catch(er){}const r=CR.next;if(r){const wx=CR.cam+c.x,tx=Math.max(wx+30*s,r.x+Math.max(10*s,Math.min(26*s,r.w*.1))),ya=Math.min(c.y-50*s,r.y-70*s),v0=Math.sqrt(2*CR.g*Math.max(1,c.y-ya)),T=v0/CR.g+Math.sqrt(2*Math.max(1,r.y-ya)/CR.g);CR.dashUp=false;CR.dash=Math.max(-CR.v*.75,(tx-wx)/T-CR.v);c.gl=0;c.vy=-v0;c.land=r}
  c.flip=.7;c.sqv=-7;CR.pfx.push({k:'ring',x:CR.cam+c.x,y:c.y-4*s,vx:0,vy:0,t:0,life:.5});CR.shake=.12
  c.boost=.5;for(let i=0;i<14;i++)CR.pfx.push({k:'spark',x:CR.cam+c.x,y:c.y-30*s,vx:(Math.random()-.5)*260*s,vy:(Math.random()-.8)*220*s,gv:300*s,t:0,life:.8,r:3*s});
  CR.pfx.push({k:'ok',x:CR.cam+c.x,y:c.y-80*s,vx:0,vy:-40*s,t:0,life:1.1});CR.dCheer=1.4}
 else{try{BGM.sfx('no')}catch(er){}c.land=null;c.vy=Math.max(c.vy,260*s);c.gl=CR.g*1.7;CR.dash=0;CR.dashUp=false;CR.dSad=1.6;CR.pfx.push({k:'ans',x:CR.cam+c.x,y:c.y-80*s,vx:0,vy:-30*s,t:0,life:1.6,txt:(pick==null?(S.lang==='ko'?'시간 초과 · ':'Süre bitti · '):'')+'→ '+crShort(q.w.tr)})}
 crHud();setTimeout(()=>{if(CR.quiz===q){p.hidden=true;CR.quiz=null}},ok?650:1100)}
const CR_STAR='<svg viewBox="0 0 24 24" width="1em" height="1em" style="vertical-align:-.14em" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#f5c542" stroke="#a87b12" stroke-width="1.4" stroke-linejoin="round"/></svg>';
function crHud(){$('crDist').textContent=Math.floor(CR.cam/(40*CR.sc))+' m';$('crFish').innerHTML=CR_STAR+' '+CR.fish;$('crHp').hidden=true}
// Deongi: iki bina arasındaki çamaşır ipinde
function crDeongi(g,s){const ko=S.lang==='ko',X0=CR.W*.55-CR.cam,Y0=CR.H*.66-6*s;if(X0>-80*s)crDeongiAt(g,X0,Y0,s,(!CR.run||CR.t<2.6)?(ko?'와와, 달 보러 가자!':'Tarçın, hadi Ay\'a koşalım!'):'',false);
 for(let i=0;i<CR.roofs.length-1;i++){const r=CR.roofs[i];if(!r.st)continue;const n=CR.roofs[i+1],ax=r.x+r.w-CR.cam,ay=r.y-30*s,bx=n.x-CR.cam,by=n.y-30*s;if(bx<-60||ax>CR.W+60)continue;
  const now=performance.now()/1000,sway=Math.sin(now*1.6)*4*s,mx=(ax+bx)/2,my=Math.max(ay,by)+4*s+sway;
  for(const [px,py] of [[ax,ay],[bx,by]]){crPen(g,'#9a6a45',3.2*s,px,py+30*s,px,py-6*s);crPen(g,'#6e4a33',1.2*s,px+1.1*s,py+29*s,px+.8*s,py-5*s)}
  g.save();g.lineCap='round';[[0,0,'#efe6d2',2.1,.95],[.7,-.6,'#c9b99a',1.1,.6],[-.5,.8,'#fffaf0',.9,.5]].forEach(([ox,oy,c,w,a])=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w*s;g.beginPath();g.moveTo(ax+ox,ay+oy);g.quadraticCurveTo(mx+ox*2,my+24*s+oy,bx+ox,by+oy);g.stroke()});g.restore();
  const pt=t=>{const u=1-t;return[u*u*ax+2*u*t*mx+t*t*bx,u*u*ay+2*u*t*(my+24*s)+t*t*by]};
  [.17,.3,.7,.83].forEach((t,k)=>{const [lx,ly]=pt(t),a=Math.sin(now*2.4+k)*.12;g.save();g.translate(lx,ly);g.rotate(a);g.globalAlpha=.2;g.fillStyle='#ffb347';g.beginPath();g.arc(0,13*s,16*s,0,7);g.fill();g.globalAlpha=1;g.strokeStyle='#5a1e1e';g.lineWidth=1.1*s;g.fillStyle='#e8362f';g.beginPath();g.ellipse(0,13*s,9*s,7.5*s,0,0,7);g.fill();g.stroke();g.strokeStyle='#ffb04a';g.beginPath();g.ellipse(0,13*s,4*s,7.5*s,0,0,7);g.stroke();g.fillStyle='#ffd057';g.fillRect(-4*s,4*s,8*s,2.6*s);g.fillRect(-4*s,19.5*s,8*s,2.6*s);g.fillRect(-.8*s,22*s,1.6*s,7*s);g.restore()});
  const [dx,dy]=pt(.5);const LN=ko?{a:['점프! 맞히면 밀어 줄게!','여기야! 점프!','문제 낼게, 점프해!','같이 날아 보자!'],c:['잘했어!','최고야!','휙~ 날아가!'],d:['앗…!','아이고…!']}:{a:['Zıpla! Bilirsen iterim!','Buraya! Zıpla!','Soru geliyor, zıpla!','Hadi birlikte uçalım!'],c:['Aferin!','Süpersin!','Uç bakalım!'],d:['Eyvah…!','Ah hayır…!']};const li=r.st.li||0;
  let txt='';if(!r.st.done)txt=LN.a[li%LN.a.length];if(CR.dCheer>0&&r.st.done)txt=CR.cheerTxt=LN.c[li%LN.c.length];if(CR.dSad>0&&r.st.done)txt=LN.d[li%LN.d.length];
  const bob=CR.dCheer>0&&r.st.done?Math.abs(Math.sin(now*14))*-10*s:CR.dSad>0&&r.st.done?Math.sin(now*30)*2*s:0;
  crDeongiAt(g,dx,dy+4*s+bob,s*1.1,txt,false)}
 }
// 연필로 그은 듯한 선(두 번 겹쳐 긋기)과 같은 색의 진한 테두리
function crPen(g,c,w,x1,y1,x2,y2){g.save();g.lineCap='round';g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=.9;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.globalAlpha=.45;g.lineWidth=w*.6;g.beginPath();g.moveTo(x1+w*.35,y1+.5);g.lineTo(x2-w*.25,y2);g.stroke();g.restore()}
function crDark(c){const n=parseInt(c.slice(1).padEnd(6,c.slice(1)),16);if(c.length===4){const r=parseInt(c[1]+c[1],16),g=parseInt(c[2]+c[2],16),b=parseInt(c[3]+c[3],16);return`rgb(${r*.62|0},${g*.62|0},${b*.62|0})`}return`rgb(${(n>>16)*.62|0},${(n>>8&255)*.62|0},${(n&255)*.62|0})`}
function crCatPC(g,s,c){crCat(g,0,0,s,c)}
function crDraw(){const g=CR.g2,W=CR.W,H=CR.H,s=CR.sc;if(!g)return;
 // 아주 느린 기기(초당 24프레임 아래가 몇 초 이어질 때)에서만 결을 빼요
 crSky(g,W,H);
 if(!CR.far||CR.farH!==H){CR.far=crFar(H,s);CR.mid=crMid(H,s);CR.farH=H}
 crLayer(g,CR.far,CR.cam*.12,W,0);
 // uçan martılar
 const now=performance.now()/1000;g.strokeStyle='#1f2a5a';g.lineWidth=1.6;for(let i=0;i<4;i++){const bx=((i*311-CR.cam*.22-now*30*(1+i*.2))%(W+200)+W+200)%(W+200)-100,by=H*(.22+i*.06)+Math.sin(now*2+i)*6,f=Math.sin(now*8+i*2)*5*s;g.beginPath();g.moveTo(bx-9*s,by-f);g.quadraticCurveTo(bx-4*s,by-4*s,bx,by);g.quadraticCurveTo(bx+4*s,by-4*s,bx+9*s,by-f);g.stroke()}
 crLayer(g,CR.mid,CR.cam*.35,W,0);
 g.save();
 // kamera: atlayışta hafif yakınlaştırma + sarsıntı
 const want=CR.quiz&&!CR.quiz.done?1.12:1;CR.zoom=(CR.zoom||1)+(want-(CR.zoom||1))*.08;const c=CR.cat,cx=c.x,cy=c.y-30*s;
 if(CR.shake>0){g.translate((Math.random()-.5)*10*s*CR.shake*3,(Math.random()-.5)*10*s*CR.shake*3)}
 g.translate(cx,cy);g.scale(CR.zoom,CR.zoom);g.translate(-cx,-cy);
 {const L=g;
 for(const r of CR.roofs){const X=r.x-CR.cam;if(X>W+40||X+r.w<-40)continue;crBuilding(L,r,X,H,s)}
 for(const p of CR.pfx){if(p.k!=='smoke')continue;const a=1-p.t/p.life;L.fillStyle=`rgba(220,215,235,${a*.45})`;L.beginPath();L.arc(p.x-CR.cam,p.y,p.r*(1+p.t*1.6),0,7);L.fill()}
 crDeongi(L,s)}
 // hız çizgileri
 if(CR.v>380*s||c.boost>0){g.strokeStyle='#ffffff55';g.lineWidth=2;for(let i=0;i<5;i++){const ly=c.y-12*s-i*9*s,len=(30+((now*900+i*37)%40))*s;g.beginPath();g.moveTo(cx-30*s-len,ly);g.lineTo(cx-26*s,ly);g.stroke()}}
 
 for(const p of CR.pfx){if(p.k!=='ring')continue;const a=1-p.t/p.life,R=(10+p.t*90)*s;g.strokeStyle=`rgba(255,240,180,${a})`;g.lineWidth=3*a+1;g.beginPath();g.ellipse(p.x-CR.cam,p.y,R,R*.35,0,0,7);g.stroke()}
 for(const p of CR.pfx){if(p.k!=='dust')continue;const a=1-p.t/p.life;g.fillStyle=`rgba(240,225,200,${a*.8})`;g.beginPath();g.arc(p.x-CR.cam,p.y,p.r*(1+p.t),0,7);g.fill()}
 // kedi: squash & stretch, kenarda sallanma, düşerken dönme
 g.save();g.translate(cx,c.y-6*s);let sx=1,sy=1;if(c.sq>0){sx=1+c.sq*.5;sy=1-c.sq*.5}else if(c.sq<0){sx=1+c.sq*.4;sy=1-c.sq*.6}else if(!c.gr){const st=Math.max(-1,Math.min(1,-c.vy/(CR.jv||1)));sy=1+st*.08;sx=1-st*.06}
 if(c.teeter>0){const t=(1-c.teeter)*1.1,an=-.42*Math.exp(-3.2*t)*Math.cos(9*t),px=16*s;g.translate(px,6*s);g.rotate(an);g.translate(-px,-6*s)}if(c.flip>0){const p=1-c.flip/.7,e=p<.5?2*p*p:1-2*(1-p)*(1-p);g.translate(0,-22*s);g.rotate(-e*Math.PI*2);g.translate(0,22*s)}if(c.dead){g.translate(0,-20*s);g.rotate(c.rot);g.translate(0,20*s)}
 g.scale(sx,sy);crCatPC(g,s,c);g.restore();
 
 for(const p of CR.pfx){if(p.k==='peb'){g.fillStyle='#6b4a3a';g.fillRect(p.x-CR.cam-p.r,p.y-p.r,p.r*2,p.r*2)}
  else if(p.k==='phew'){const a=Math.min(1,(1-p.t/p.life)*2.2),sc=p.t<.15?.4+p.t/.15*.75:1.15-Math.min(.15,(p.t-.15)*.6);g.save();g.globalAlpha=a;g.translate(p.x-CR.cam,p.y);g.scale(sc,sc);g.font=`900 ${Math.max(18,24*s)}px "Nunito","Noto Sans KR",sans-serif`;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#2b2018';g.fillStyle='#fff3c4';const T=S.lang==='ko'?'휴~ 간신히!':'Az kalsın!';g.strokeText(T,0,0);g.fillText(T,0,0);g.restore()}
  else if(p.k==='spark'){const a=1-p.t/p.life;g.fillStyle=`rgba(255,213,74,${a})`;g.beginPath();g.arc(p.x-CR.cam,p.y,p.r,0,7);g.fill()}
  else if(p.k==='ok'||p.k==='ans'){const a=1-p.t/p.life;g.globalAlpha=a;g.font=`900 ${p.k==='ok'?26*s:17*s}px "Nunito",sans-serif`;g.textAlign='center';g.fillStyle=p.k==='ok'?'#ffd54a':'#ffb0a0';g.strokeStyle='#2b2018';g.lineWidth=3;const t=p.k==='ok'?'+1':p.txt;let tx=p.x-CR.cam;if(p.k==='ok'){const R=11*s,cx=tx-20*s,cy=p.y-9*s;g.beginPath();for(let i=0;i<10;i++){const an=-Math.PI/2+i*Math.PI/5,rr=i%2?R*.45:R;g.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr)}g.closePath();g.fill();g.stroke();tx+=10*s}g.strokeText(t,tx,p.y);g.fillText(t,tx,p.y);g.globalAlpha=1}}
 g.restore();
 // atlayışta vinyet
 if(CR.zoom>1.01){const a=(CR.zoom-1)/.12*.45,vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(10,10,40,0)');vg.addColorStop(1,`rgba(10,10,40,${a})`);g.fillStyle=vg;g.fillRect(0,0,W,H)}
 if(CR.cd>0){const n=Math.ceil(CR.cd),f=CR.cd-Math.floor(CR.cd);g.save();g.globalAlpha=Math.min(1,f*2);g.font=`900 ${80*s*(1+(1-f)*.4)}px "Nunito",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.strokeStyle='#2b2018';g.lineWidth=6;g.strokeText(n,W/2,H*.4);g.fillText(n,W/2,H*.4);g.restore()}}
// ---- olaylar ----
(()=>{const cv=$('crCv'),wr=cv&&cv.parentNode;if(!wr)return;
 wr.addEventListener('pointerdown',e=>{if(e.target.closest('button,.crov'))return;e.preventDefault();crJump()});
 wr.addEventListener('pointerup',()=>crRelease());wr.addEventListener('pointercancel',()=>crRelease());
 addEventListener('keydown',e=>{if(!CR.on||$('catrun').hidden)return;if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();if(!e.repeat)crJump()}});
 addEventListener('keyup',e=>{if(CR.on&&(e.code==='Space'||e.code==='ArrowUp'))crRelease()});
 const rz=()=>{if(CR.on&&!$('catrun').hidden){crRot90();crSize();if(!CR.run&&!CR.rotP&&!CR.over&&!$('crOv').hidden)crReset();crOrient()}};addEventListener('resize',rz);{let lo=innerWidth>innerHeight;addEventListener('resize',()=>{const L=innerWidth>innerHeight;if(L!==lo){lo=L;if(CR.on&&!$('catrun').hidden){crFixView();setTimeout(()=>{const ov=$('crOv');if(ov&&!ov.hidden&&CR.ovLast&&CR.over)crOverlay(CR.ovLast[0],CR.ovLast[1])},450)}if(!CR.on||$('catrun').hidden){if(CR.qt&&Date.now()-CR.qt<20000)setTimeout(crRelayout,350);crFixView()}}})}addEventListener('orientationchange',()=>{if(!CR.on||$('catrun').hidden)crFixView()});addEventListener('orientationchange',()=>{setTimeout(rz,120);setTimeout(rz,450);setTimeout(rz,900)});document.addEventListener('fullscreenchange',()=>setTimeout(rz,150));try{new ResizeObserver(rz).observe(wr)}catch(e){}
 document.addEventListener('visibilitychange',()=>{if(!CR.on)return;if(document.hidden){CR.mCal=CR.mus&&!CR.mus.paused&&!CR.run;crMus(false);if(CR.run&&!CR.over){CR.run=false;crOverlayPause()}}else if(CR.mCal)crMus(true)});
 $('crQuit').onclick=crQuit;{const q2=$('crRotQ');if(q2)q2.onclick=e=>{e.stopPropagation();crQuit()}}$('crQs').innerHTML=SPK;$('crQs').onclick=e=>{e.stopPropagation();speak($('crQs').dataset.say,true)}})();
function crOverlayPause(){const ko=S.lang==='ko',ov=$('crOv');ov.hidden=false;ov.innerHTML=`<div class="crcard"><h3>${ko?'일시 정지':'Duraklatıldı'}</h3><button class="primary" type="button" id="crRes">${ko?'계속':'Devam'} ▶</button></div>`;$('crRes').onclick=e=>{e.stopPropagation();ov.hidden=true;CR.run=true;CR.last=performance.now();crMus(true)}}

// Premium yazma konuları: şimdilik yalnızca ücretsiz deneme (3 deyim), gerisi kilitli
const YZT_PF=[];
const YZT_P=[];
let YZTAB='free';
// konulara göre yazma kelimeleri
const YZT=[];
function startYaz(){YZ=null;show('yaz');$('yBody').hidden=true;$('yEnd').hidden=false;$('yCount').textContent='';$('yProg').style.width='0%';yzTopics($('yEnd'),startYaz)}
// ---------- 한글 글자 쓰기: 가갸거겨… (기본 140 · 쌍자음 50 · 겹모음 209) ----------
const HG_CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',HG_JU='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const HG_SETS={b:{rows:[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'],cols:[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'],tr:'Temel',ko:'기본'},d:{rows:[...'ㄲㄸㅃㅆㅉ'],cols:[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'],tr:'Çift ünsüz',ko:'쌍자음'},c:{rows:[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'],cols:[...'ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ'],tr:'Bileşik ünlü',ko:'겹모음'}};
const hgSyl=(c,v)=>String.fromCharCode(0xAC00+(HG_CH.indexOf(c)*21+HG_JU.indexOf(v))*28);
let HGSET='b';
const hgDone=ch=>!!(S.hgw&&S.hgw[ch]);
function hgCount(k){const s=HG_SETS[k];let n=0,t=0;s.rows.forEach(c=>s.cols.forEach(v=>{t++;if(hgDone(hgSyl(c,v)))n++}));return[n,t]}
function hgAll(){let n=0,t=0;for(const k in HG_SETS){const[a,b]=hgCount(k);n+=a;t+=b}return[n,t]}
function hgBoard(){const ko=S.lang==='ko',s=HG_SETS[HGSET];YZ=null;show('yaz');$('yBody').hidden=true;$('yEnd').hidden=false;$('yCount').textContent='';$('yProg').style.width='0%';
 const[n,t]=hgCount(HGSET);
 $('yEnd').innerHTML=`<div class="hcard hgcard"><h3>${ko?'한글 글자 쓰기':'Hangıl harf yazma'}</h3><p class="ysub">${ko?'줄을 누르면 한 줄씩, 글자를 누르면 그 글자부터 써요':'Bir satıra dokun: satırı yaz · bir harfe dokun: oradan başla'}</p>
  <div class="ytabs hgtabs">${Object.keys(HG_SETS).map(k=>{const[a,b]=hgCount(k);return `<button type="button" data-hgs="${k}" class="${k===HGSET?'on':''}">${ko?HG_SETS[k].ko:HG_SETS[k].tr}<small>${a}/${b}</small></button>`}).join('')}</div>
  <div class="hgwrap"><table class="hgt" lang="zh-CN"><thead><tr><th></th>${s.cols.map(v=>`<th>${v}</th>`).join('')}</tr></thead><tbody>
  ${s.rows.map((c,r)=>{const all=s.cols.every(v=>hgDone(hgSyl(c,v)));return `<tr><th><button type="button" class="hgrow${all?' ok':''}" data-hr="${r}">${c}</button></th>${s.cols.map((v,j)=>{const ch=hgSyl(c,v);return `<td><button type="button" class="hgc${hgDone(ch)?' ok':''}" data-hr="${r}" data-hj="${j}">${ch}</button></td>`}).join('')}</tr>`}).join('')}</tbody></table></div>
  <p class="hgnum">${n} / ${t} ${ko?'자 완료':'harf tamam'}</p>
  <button class="primary" type="button" id="hgGo">✍️ ${ko?'이어서 쓰기':'Kaldığın yerden yaz'}</button></div>`;
 $('yEnd').querySelectorAll('[data-hgs]').forEach(b=>b.onclick=()=>{HGSET=b.dataset.hgs;hgBoard()});
 $('yEnd').querySelectorAll('[data-hr]').forEach(b=>b.onclick=()=>hgStart(HGSET,+b.dataset.hr,b.dataset.hj?+b.dataset.hj:0));
 $('hgGo').onclick=()=>{const r=s.rows.findIndex(c=>!s.cols.every(v=>hgDone(hgSyl(c,v))));if(r<0){hgStart(HGSET,0,0);return}const j=s.cols.findIndex(v=>!hgDone(hgSyl(s.rows[r],v)));hgStart(HGSET,r,Math.max(0,j))}}
function hgStart(k,r,j){const s=HG_SETS[k],c=s.rows[r];
 const list=s.cols.slice(j).map(v=>{const ch=hgSyl(c,v);return{id:'hg_'+ch,ko:ch,tr:c+' + '+v}});
 YZ={list,i:0,stage:0,score:0,topic:{id:'hg_'+k,hg:true,set:k,row:r}};show('yaz');$('yCount').textContent='';$('yProg').style.width='0%';$('yBody').hidden=false;$('yEnd').hidden=true;
 const go=()=>{if(YZ&&YZ.list===list)renderYaz()};try{document.fonts.load('800 80px "Noto Sans KR"').then(go,go)}catch(e){go()}}
function hgEnd(){const ko=S.lang==='ko',tp=YZ.topic,s=HG_SETS[tp.set],nx=tp.row+1<s.rows.length?tp.row+1:-1,sc=YZ.score;if(sc)gain(sc);played=true;save();
 $('yProg').style.width='100%';$('yBody').hidden=true;$('yEnd').hidden=false;
 $('yEnd').innerHTML=`<div class="hcard yend done"><div class="rmini">${art()}</div><h3>${ko?'한 줄 완성!':'Satır tamam!'}</h3><div class="ywords">${YZ.list.map(w=>`<span lang="zh-CN">${esc(w.ko)}</span>`).join('')}</div><p>+${sc} ${ko?'양분':'besin'}</p></div>
  <div class="hbtns"><button class="secondary" type="button" id="hgB">${ko?'글자표':'Harf tablosu'}</button>${nx>=0?`<button class="primary" type="button" id="hgN">${ko?'다음 줄':'Sonraki satır'}: <span lang="zh-CN">${s.rows[nx]}</span> →</button>`:''}</div>`;
 $('hgB').onclick=hgBoard;if(nx>=0)$('hgN').onclick=()=>hgStart(tp.set,nx,0)}
function yzTopics(el,again){const ko=S.lang==='ko',tab=el.id==='tabWrite';
 el.innerHTML=`<div class="hcard ytopics${tab?' ytab':''}"><h3${tab?' class="hph"':''}>${tab?(ko?'쓰기':'Yazma'):(ko?'주제 고르기':'Konu seç')}</h3><p class="ysub">${ko?'회색 글씨 위에 단어를 따라 써 보세요':'Kelimeyi gri harflerin üzerinden yaz'}</p>
  <p class="ytip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z"/><path d="M13.5 7l3.5 3.5"/></svg><span>${standalone?(ko?'태블릿·터치펜을 쓰면 더 편하게 쓸 수 있어요':'Tablet ve kalemle daha rahat yazarsın'):(ko?'폰을 가로로 돌리거나 터치펜을 쓰면 더 편해요':'Telefonu yan çevir ya da kalem kullan, daha rahat yazarsın')}</span></p>
  <div class="ytabs"><button type="button" data-ytab="free" class="${YZTAB==='free'?'on':''}">${ko?'무료':'Ücretsiz'}</button><button type="button" data-ytab="prem" class="${YZTAB==='prem'?'on':''}">⭐ ${ko?'프리미엄':'Premium'}</button></div>
  ${YZTAB==='free'?`<button class="hgbig" type="button" data-hg="1"><span class="hgi" lang="zh-CN">가</span><span><b>${ko?'한글 글자 쓰기':'Hangıl harf yazma'}</b></span><span class="hgp">${hgAll()[0]}/${hgAll()[1]}</span></button><p class="msec">${ko?'단어 쓰기':'Kelime yazma'}</p><div class="ytgrid">${YZT.map(tp=>`<button class="ytbtn" type="button" data-yt="${tp.id}"><span class="yti">${YZPIC[tp.pic]||''}</span><b>${esc(ko?tp.ko:tp.tr)}</b><small>${tp.w.length} ${ko?'단어':'kelime'}</small></button>`).join('')}</div>`
  :`<div class="ytgrid">${YZT_P.map(tp=>`<button class="ytbtn" type="button" data-yt="${tp.id}"><span class="yti ytsj">${tp.ic||'四'}</span><b>${esc(ko?tp.ko:tp.tr)}</b><small>🆓 ${ko?`무료 체험 ${tp.trial}개`:`Ücretsiz deneme · ${tp.trial}`}</small></button>`).join('')}
   ${YZT_PF.length?YZT_PF.map(tp=>`<button class="ytbtn" type="button" data-yt="${tp.id}"><span class="yti ytsj">${tp.ic}</span><b>${esc(ko?tp.ko:tp.tr)}</b><small>⭐ ${tp.w.length} · Premium</small></button>`).join(''):`<div class="ytbtn ylock"><span class="yti ytsj">🔒</span><b>${ko?'사자성어 전체':'Tüm dörtlü deyimler'}</b><small>${ko?'103개 · 체험 코드로 열기':'103 · Deneme koduyla aç'}</small></div>
   <div class="ytbtn ylock"><span class="yti ytsj">🔒</span><b>${ko?'속담 전체':'Tüm atasözleri'}</b><small>${ko?'150개 · 체험 코드로 열기':'150 · Deneme koduyla aç'}</small></div>
   <div class="ytbtn ylock"><span class="yti ytsj">🔒</span><b>${ko?'관용구 전체':'Tüm deyimler'}</b><small>${ko?'250개 · 체험 코드로 열기':'250 · Deneme koduyla aç'}</small></div>`}
   <div class="ytbtn ylock yteach"><span class="yti ytsj">👩‍🏫</span><b>${ko?'선생님 첨삭':'Öğretmen düzeltmesi'}</b><small>${ko?'곧 공개':'Yakında'}</small></div></div>
   <p class="ysub" style="margin-top:8px">${ko?'그림으로 뜻을 익히고 따라 써 보세요':'Resimle anlamını öğren, sonra yaz'}</p><p class="ytip" style="margin-top:6px">📱 ${ko?'사자성어·속담·관용구는 한 번에 가로로 써요. 태블릿 같은 큰 화면에서 하는 걸 추천해요!':'Deyim ve atasözlerini tek seferde, yatay yazarsın. Tablet gibi büyük bir ekranda yapmanı öneririz!'}</p>`}</div>`;
 el.querySelectorAll('[data-ytab]').forEach(b=>b.onclick=()=>{YZTAB=b.dataset.ytab;again()});
 el.querySelectorAll('[data-yt]').forEach(b=>b.onclick=()=>startYazTopic(b.dataset.yt));{const h=el.querySelector('[data-hg]');if(h)h.onclick=hgBoard}}
function startYazTopic(id){const tp=YZT.find(x=>x.id===id)||YZT_P.find(x=>x.id===id)||YZT_PF.find(x=>x.id===id);if(!tp)return;
 let list=(tp.trial?(x=>x):shuffle)(tp.w.map(([k,m,hz])=>tp.long?{id:'yz_'+k,ko:k,tr:m,lit:hz}:{id:'yz_'+k,ko:k,tr:m,hz}));if(tp.full)list=list.slice(0,10);
 YZ={list,i:0,stage:0,score:0,topic:tp};show('yaz');$('yCount').textContent='';$('yProg').style.width='0%';const go=()=>{if(YZ&&YZ.list===list)renderYaz()};$('yBody').hidden=false;$('yEnd').hidden=true;try{document.fonts.load('800 80px "Noto Sans KR"').then(go,go)}catch(e){go()}}
function yzSize(){const pad=$('yPad'),r=pad.getBoundingClientRect();return{W:Math.max(200,Math.round(r.width)),H:Math.max(90,Math.round(r.height))}}
function renderYaz(){const ko=S.lang==='ko',w=YZ.list[YZ.i],word=sayText(w);
 $('yCount').textContent=`${YZ.i+1} / ${YZ.list.length}`;$('yProg').style.width=(YZ.i/YZ.list.length*100)+'%';
 $('yMean').textContent=w.tr;if(w.lit)$('yMean').insertAdjacentHTML('afterbegin',`<small class="qlit">(${esc(w.lit)})</small>`);if(w.hz)$('yMean').insertAdjacentHTML('beforeend',`<small class="qhz" lang="zh-CN">${esc(w.hz)}</small>`);if(w.full)$('yMean').innerHTML=`<span class="ysok" lang="zh-CN">${w.full.split(' ').map((x,j)=>j===w.part?`<b>${esc(x)}</b>`:esc(x)).join(' ')}</span>${w.lit?`<small class="qlit">(${esc(w.lit)})</small>`:''}<small>${esc(w.tr)}</small>`;{const big=YZSAJA[word]||(typeof SOKPIC!=='undefined'?SOKPIC[word]:'');$('yPic').innerHTML=big||YZPIC[word]||'';$('yPic').hidden=!(big||YZPIC[word]);$('yPic').classList.toggle('ycomic',!!big);$('yPic').closest('.ymean').classList.toggle('ycol',!!big)}$('yStep').textContent=(yzRowMode()&&Math.min(innerWidth,innerHeight)<600?(ko?'📱 태블릿 같은 큰 화면이나 가로 화면에서 쓰면 더 편해요 · ':'📱 Tablet gibi büyük bir ekranda ya da yatay ekranda yazmak daha rahat · '):'')+(ko?'회색 글씨를 따라 쓰고 「다음」을 눌러요':'Gri harflerin üzerinden yaz, sonra \'Sonraki\'ye bas');
 $('yFb').textContent='';$('yFb').className='hfb';
 $('yClear').textContent=ko?'지우기':'Sil';$('ySkip').textContent=ko?'다음 →':'Sonraki →';
 $('yBody').hidden=false;$('yEnd').hidden=true;$('ySay').innerHTML=SPK;
 yvBtn();requestAnimationFrame(()=>{yzSetup(word);if(!YZ.stage)setTimeout(()=>{try{speak(word,true);sayOn($('ySay'))}catch(e){}},200)})}
function yzRowMode(){return!!(YZ&&YZ.topic&&(YZ.topic.long||YZ.topic.id==='saja'))}
function yzSetup(word){const{W,H}=yzSize(),dpr=Math.min(3,window.devicePixelRatio||1),g=$('yGuide'),ink=$('yInk');
 [g,ink].forEach(c=>{c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';c.getContext('2d').setTransform(dpr,0,0,dpr,0,0)});
 // her hece kendi karesinde (Kore yazı defteri gibi): yatayda tek sıra, dikeyde 3+ hecede 2'şerli satırlar
 const chars=[...word],n=chars.length,gap=Math.max(6,Math.min(W,H)*.025);let S,boxes,wrapped=false;
 if(yzRowMode()){// 가로쓰기: 사자성어·속담은 한 번에, 어절 단위로 줄을 나눠 가로로
  const ws=word.split(' '),SP=.45;let best=null;
  for(let R=1;R<=Math.min(5,ws.length);R++){const tot=ws.reduce((s,x)=>s+x.length,0);let cap=Math.ceil(tot/R),lines;
   for(;;){lines=[[]];let u=0;ws.forEach(x=>{if(u&&u+x.length>cap){lines.push([]);u=0}lines[lines.length-1].push(x);u+=x.length});if(lines.length<=R)break;cap++}
   const lu=l=>l.reduce((s,x)=>s+x.length,0)+SP*(l.length-1),mu=Math.max(...lines.map(lu)),cells=Math.max(...lines.map(l=>l.reduce((s,x)=>s+x.length,0)));
   const s=Math.min((W-gap*(cells+1))/mu,(H-gap*(lines.length+1))/lines.length,W*.4);if(!best||s>best.s)best={s,lines}}
  S=best.s;wrapped=best.lines.length>1&&W<H;const L=best.lines,oy=(H-(L.length*S+(L.length-1)*gap))/2;boxes=[];
  L.forEach((l,r)=>{const cells=l.reduce((s,x)=>s+x.length,0),w=cells*S+(cells-1)*gap+(l.length-1)*(S*SP);let x=(W-w)/2;const y=oy+r*(S+gap);
   l.forEach((wd,j)=>{if(j){boxes.push({x,y,s:0,sp:1});x+=S*SP}else if(r)boxes.push({x,y,s:0,sp:1});[...wd].forEach((c,q)=>{boxes.push({x,y,s:S});x+=S+gap})})})}
 else{const cols=(W/H>1.25||n<=2)?n:Math.min(n,2),rows=Math.ceil(n/cols);wrapped=cols<n;S=Math.min((W-gap*(cols+1))/cols,(H-gap*(rows+1))/rows);const oy=(H-(rows*S+(rows-1)*gap))/2;
  boxes=chars.map((ch,k)=>{const r=Math.floor(k/cols),inRow=Math.min(cols,n-r*cols),rx=(W-(inRow*S+(inRow-1)*gap))/2;return{x:rx+(k-r*cols)*(S+gap),y:oy+r*(S+gap),s:S}})}
 const fs=S*.8,font=`800 ${fs}px "Noto Sans KR","Noto Sans CJK KR",sans-serif`,m=document.createElement('canvas').getContext('2d');m.font=font;
 const pos=chars.map((ch,k)=>{const b=boxes[k];if(!b.s)return[b.x,b.y];const mt=m.measureText(ch),asc=mt.actualBoundingBoxAscent||fs*.8,desc=mt.actualBoundingBoxDescent||0;
  return[b.x+(b.s-mt.width)/2,b.y+b.s/2+(asc-desc)/2]});
 YZ.cur={word,chars,fs,font,boxes,pos,W,H,dpr,done:chars.map((ch,k)=>!boxes[k].s),complete:false,lw:Math.max(3.5,fs*.055)};
 ink.getContext('2d').clearRect(0,0,W,H);yvInit();yzDrawGuide();
 if(wrapped&&!standalone&&!S.yzHelp)$('yFb').textContent=L2('Telefonu yan çevirirsen kutular büyür','폰을 가로로 돌리면 칸이 더 커져요')}
// ---------- 획순 도움: heceyi vuruş çizgilerine böler (kutular tools/vurus/fit.py ile Noto Sans KR'den ölçüldü) ----------
const YV_BOX={"ㅘ0":[18,16,56,46,11,50,61,71,74,4,89,86],"ㅘ1":[19,13,55,36,11,41,63,53,75,6,87,62,25,65,75,91],"ㅙ0":[17,16,47,47,10,52,52,70,63,6,81,84],"ㅙ1":[18,14,47,38,11,41,53,53,63,8,81,61,28,66,82,91],"ㅚ0":[20,16,58,47,13,50,64,71,78,11,78,89],"ㅚ1":[21,13,57,36,12,42,65,52,78,10,78,66,28,64,78,91],"ㅝ0":[20,12,57,38,12,55,64,87,52,12,79,90],"ㅝ1":[21,12,56,32,8,45,65,61,54,12,78,68,26,66,79,91],"ㅞ0":[18,15,47,38,9,53,53,83,47,12,81,89],"ㅞ1":[18,12,48,33,11,47,54,58,48,11,81,70,28,68,81,91],"ㅟ0":[21,13,57,39,14,56,63,87,79,11,79,89],"ㅟ1":[21,12,57,34,12,48,66,65,78,10,78,69,26,66,78,91],"ㅢ0":[20,16,58,46,12,70,75,70,78,11,78,88],"ㅢ1":[21,12,56,36,12,52,65,52,78,11,78,66,27,65,78,91],"ㅏ0":[16,16,51,68,74,4,90,83],"ㅏ1":[17,14,52,48,74,6,87,55,26,63,75,91],"ㅐ0":[16,17,44,68,61,4,81,83],"ㅐ1":[17,14,45,48,61,7,81,56,30,63,81,91],"ㅑ0":[16,16,51,68,74,-1,88,88],"ㅑ1":[16,14,51,47,74,1,87,60,26,62,75,91],"ㅒ0":[16,17,44,68,61,1,82,87],"ㅒ1":[17,14,45,48,61,4,81,58,29,64,81,91],"ㅓ0":[17,15,51,69,56,-1,79,82],"ㅓ1":[17,14,51,49,56,6,79,53,29,63,79,91],"ㅔ0":[16,17,44,68,46,2,82,83],"ㅔ1":[17,14,44,49,45,6,81,55,30,63,81,91],"ㅕ0":[17,15,51,69,56,0,79,81],"ㅕ1":[17,13,51,50,56,3,79,58,29,63,79,91],"ㅖ0":[16,17,44,68,48,2,82,83],"ㅖ1":[17,14,45,50,49,5,81,57,30,64,81,91],"ㅗ0":[23,15,77,52,14,57,85,80],"ㅗ1":[23,10,76,35,13,38,86,51,23,64,76,90],"ㅛ0":[23,15,78,52,7,57,93,81],"ㅛ1":[23,9,76,34,7,37,91,52,23,64,76,90],"ㅜ0":[23,10,77,39,13,57,86,88],"ㅜ1":[23,10,76,35,13,49,86,64,23,64,76,90],"ㅠ0":[23,10,77,39,3,57,96,88],"ㅠ1":[23,9,76,35,7,49,93,63,23,64,76,90],"ㅡ0":[23,15,77,53,14,80,85,80],"ㅡ1":[23,9,76,35,14,50,85,50,23,64,76,90],"ㅣ0":[18,16,54,68,78,12,78,88],"ㅣ1":[18,14,53,48,78,9,78,65,28,63,79,91]};
const YV_MIX={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜw','ㅞ':'ㅜW','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ'},YV_J2={'ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
// ünlünün soluna gelen ㄱ/ㅋ eğik yazılır; w, W = ㅝ/ㅞ içindeki ㅓ/ㅔ (kısa çizgi ㅜ'nun altında)
const YV_X={g:[GK(20,76,24,90,24)],k:[GK(20,76,24,90,24),[[24,54],[72,52]]],G:[GK(8,46,24,88,10),GK(54,92,24,88,56)],w:[[[0,78],[100,78]],[[100,0],[100,100]]],W:[[[0,78],[50,78]],[[50,4],[50,96]],[[100,0],[100,100]]]};
function yvStrokes(ch){const n=ch.charCodeAt(0)-0xAC00;if(!(n>=0&&n<11172))return[];const c=HG_CH[Math.floor(n/588)],v=HG_JU[Math.floor(n%588/28)],j=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'][n%28],b=YV_BOX[v+(j?1:0)],up=x=>x==='ㅎ'||x==='ㅊ'?6:0;
 const side='ㅏㅐㅑㅒㅓㅔㅕㅖㅣ'.includes(v),P=[[side&&c==='ㄱ'?'g':side&&c==='ㅋ'?'k':side&&c==='ㄲ'?'G':c,[b[0],b[1]-up(c),b[2],b[3]+(up(c)?2:0)]],...[...(YV_MIX[v]||v)].map((x,i)=>[x,b.slice(4+4*i,8+4*i)])];
 if(j){const q=b.slice(-4),two=YV_J2[j];if(two){const w=(q[2]-q[0]+6)/2;P.push([two[0],[q[0]-6,q[1],q[0]-6+w,q[3]]],[two[1],[q[2]+6-w,q[1],q[2]+6,q[3]]])}else P.push([j,[q[0],q[1]-up(j)/2,q[2],q[3]+up(j)/2]])}
 return yvMid(P.flatMap(([k,[x0,y0,x1,y1]])=>{const st=YV_X[k]||STK[k],a=st.flat(),lx=Math.min(...a.map(q=>q[0])),ly=Math.min(...a.map(q=>q[1])),w=Math.max(...a.map(q=>q[0]))-lx||1,h=Math.max(...a.map(q=>q[1]))-ly||1;
  return st.map(p=>p.map(([x,y])=>[x0+(x-lx)/w*(x1-x0),y0+(y-ly)/h*(y1-y0)]))}))}
// heceyi karenin tam ortasına al, taşıyorsa küçült (kalın çizgi de kare içinde kalsın)
function yvMid(st){const a=st.flat(),X=a.map(q=>q[0]),Y=a.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),k=Math.min(1,84/Math.max(x1-x0,y1-y0,1));return st.map(p=>p.map(([x,y])=>[50+(x-(x0+x1)/2)*k,50+(y-(y0+y1)/2)*k]))}
const yvPx=(b,p)=>p.map(([x,y])=>[b.x+b.s*(.04+x*.0092),b.y+b.s*(.04+y*.0092)]);
// vuruş sırası her zaman denetlenir; numara ve ok yalnızca yardım açıkken (ya da aynı çizgide 3 yanlıştan sonra) görünür
const yvSee=h=>S.yzHelp||h.miss>=3;
function yvInit(){const c=YZ.cur;c.h={st:c.chars.map((ch,k)=>c.boxes[k].s?yvStrokes(ch):[]),k:0,i:0,acc:[],miss:0},c.done=c.chars.map((ch,k)=>!c.h.st[k].length),yvSkip();yvHint();yvBtn()}
function yvSkip(){const h=YZ.cur.h;while(h.k<h.st.length&&h.i>=h.st[h.k].length){h.k++;h.i=0}}
function yvBtn(){const b=$('yHelpT'),on=!!S.yzHelp;b.setAttribute('aria-pressed',on);$('yaz').classList.toggle('yh',on);b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="4.6"/><path d="M6 11v5a3 3 0 0 0 3 3h10M15.5 15.5 19 19l-3.5 3.5"/></svg><span>${L2('Çizgi sırası','획순 도움')}</span><i></i>`}
function yvHint(){const c=YZ.cur,h=c.h,el=$('yHint');if(!h||h.k>=h.st.length||!yvSee(h)){el.innerHTML='';return}
 const b=c.boxes[h.k];let p=yvPx(b,h.st[h.k][h.i]);const shut=CLOSED(p);if(shut)p=p.slice(0,-4);const L=plen(p),R=Math.max(10,Math.min(17,b.s*.05)),lw=Math.max(2.5,b.s*.016),A=Math.min(lw*3.4,L*.45),e=p[p.length-1],q=p[p.length-2],an=Math.atan2(e[1]-q[1],e[0]-q[0]),s=p[0],a0=Math.atan2(p[1][1]-s[1],p[1][0]-s[0]);
 // kısa vuruşta numara çizgiyi kapatmasın: biraz geriye al
 const bk=shut||L<R*3.2?R+lw*1.5:0,nx=Math.max(R+1,Math.min(c.W-R-1,s[0]-Math.cos(a0)*bk*(shut?-.9:1))),ny=Math.max(R+1,Math.min(c.H-R-1,s[1]-(shut?R*.9:Math.sin(a0)*bk))),hd=[-2.5,2.5].map(t=>[e[0]+A*Math.cos(an+t),e[1]+A*Math.sin(an+t)]);
 el.setAttribute('viewBox',`0 0 ${c.W} ${c.H}`);el.style.width=c.W+'px';el.style.height=c.H+'px';const d=pd(p),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 el.innerHTML=`<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${d}" stroke="#fff" stroke-width="${lw*2.6}" opacity=".85"/><path d="${d}" stroke="#0b4da2" stroke-width="${lw}"/><path d="${pd([hd[0],e,hd[1]])}" stroke="#0b4da2" stroke-width="${lw*1.25}"/></g>${still?'':`<circle r="${lw*1.9}" fill="#d8202f"><animateMotion dur="${(1+L/420).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`}<circle cx="${nx}" cy="${ny}" r="${R}" fill="#d8202f" stroke="#fff" stroke-width="2"/><text x="${nx}" y="${ny}" dy=".36em" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif" font-weight="900" font-size="${R*1.25}">${h.i+1}</text>`}
// parmak çizgisi: noktaların ortasından geçen yumuşak eğri (i: çizilecek parça, son parça uca kadar)
function inkSeg(x,p,i){if(p.length<2)return;const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],n=p.length;x.lineWidth=p[Math.min(i,n-1)][2];x.beginPath();if(i<n){const a=i<2?p[0]:m(p[i-2],p[i-1]),c=p[i-1],b=m(p[i-1],p[i]);x.moveTo(a[0],a[1]);x.quadraticCurveTo(c[0],c[1],b[0],b[1])}else{const a=m(p[n-2],p[n-1]);x.moveTo(a[0],a[1]);x.lineTo(p[n-1][0],p[n-1][1])}x.stroke()}
function yvInk(){const c=YZ.cur,x=$('yInk').getContext('2d');x.clearRect(0,0,c.W,c.H);x.strokeStyle='#2b2b2b';x.lineCap=x.lineJoin='round';c.h.acc.forEach(p=>{for(let i=1;i<=p.length;i++)inkSeg(x,p,i)})}
function yvUp(pts){const c=YZ.cur,h=c.h;if(!h||h.k>=h.st.length)return;const b=c.boxes[h.k],T=h.st[h.k][h.i],U=pts.map(q=>[((q[0]-b.x)/b.s-.04)/.0092,((q[1]-b.y)/b.s-.04)/.0092]),n=h.st[h.k].length,fb=(t,k)=>{$('yFb').textContent=t;$('yFb').className='hfb'+(k?' '+k:'')};
 const D=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),tl=b.s<130?30:22,shut=CLOSED(T),E=T[T.length-1],e=U[U.length-1],ok=U.length>1&&(shut||D(U[0],T[0])<tl&&D(e,E)<tl)&&strokeOk(U,T,1,true);
 if(!ok){yvInk();h.miss++;const rev=!shut&&U.length>1&&D(U[0],E)<tl&&D(e,T[0])<tl;
  if(!S.yzHelp){const sira=!rev&&U.length>1&&h.st[h.k].slice(h.i+1).some(V=>(CLOSED(V)||D(U[0],V[0])<tl&&D(e,V[V.length-1])<tl)&&strokeOk(U,V,1,true));if(h.miss===3){yzDrawGuide();yvHint()}
   fb(h.miss>=3?L2('Numaradan başla, oku takip et','숫자에서 시작해 화살표를 따라 써요'):rev?L2('Yön ters! Diğer uçtan başla','방향이 반대예요! 반대쪽 끝에서 시작해요'):sira?L2('Sıra farklı! Önce yazılacak başka bir çizgi var','순서가 달라요! 먼저 쓸 획이 있어요'):L2('Tekrar dene! Gri çizginin üzerinden yaz','다시 한번! 회색 획을 따라 써요'),'no');return}
  fb(rev?L2('Yön ters! Oku takip et','방향이 반대예요! 화살표를 따라가요'):L2('Tekrar dene! Numaradan başla','다시 한번! 숫자에서 시작해요'),'no');return}
 h.acc.push(pts);h.miss=0;h.i++;const k0=h.k;if(h.i>=n)c.done[k0]=true;yvSkip();yzDrawGuide();yvHint();
 if(h.k>=h.st.length){c.complete=true;try{BGM.sfx('ok');speak(c.word,true);sayOn($('ySay'))}catch(x){}fb(L2("Harika! ✨ Şimdi 'Sonraki'ye bas",'잘 썼어요! ✨ 「다음」을 눌러요'),'ok')}
 else if(h.k!==k0){try{BGM.sfx('ok')}catch(x){}fb(L2('Güzel! Sıradaki hece','좋아요! 다음 글자예요'),'ok')}else fb(L2(`Güzel! Sıradaki çizgi (${h.i+1}/${n})`,`좋아요! 다음 획 (${h.i+1}/${n})`))}
function yzDrawGuide(){const c=YZ.cur,g=$('yGuide').getContext('2d');g.clearRect(0,0,c.W,c.H);
 c.boxes.forEach((b,k)=>{if(!b.s)return;const r=Math.min(14,b.s*.08);g.fillStyle='#fff';g.strokeStyle=c.done[k]?'rgba(120,100,60,.55)':'rgba(160,130,80,.45)';g.lineWidth=2;
  g.beginPath();g.roundRect?g.roundRect(b.x,b.y,b.s,b.s,r):g.rect(b.x,b.y,b.s,b.s);g.fill();g.stroke();
  g.strokeStyle='rgba(160,130,80,.25)';g.lineWidth=1.2;g.setLineDash([5,5]);g.beginPath();g.moveTo(b.x+b.s/2,b.y+6);g.lineTo(b.x+b.s/2,b.y+b.s-6);g.moveTo(b.x+6,b.y+b.s/2);g.lineTo(b.x+b.s-6,b.y+b.s/2);g.stroke();g.setLineDash([]);
  if(c.done[k]){g.fillStyle='#3f8a5a';g.font=`900 ${Math.max(14,b.s*.14)}px sans-serif`;g.textBaseline='top';g.fillText('✓',b.x+b.s-b.s*.16,b.y+b.s*.03)}});
 if(c.h){g.lineCap=g.lineJoin='round';c.h.st.forEach((st,k)=>st.forEach((s,i)=>{const b=c.boxes[k],ok=k<c.h.k||k===c.h.k&&i<c.h.i,now=k===c.h.k&&i===c.h.i&&yvSee(c.h);g.strokeStyle=ok?'#cfe8d8':now?'#c3daf6':'#dcdcdc';g.lineWidth=b.s*.082;g.beginPath();yvPx(b,s).forEach((q,z)=>z?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}))}
 // çizgisi olmayan işaretler (rakam, noktalama) yazı tipiyle
 g.font=c.font;g.textBaseline='alphabetic';
 c.chars.forEach((ch,k)=>{if(!c.boxes[k].s||c.h&&c.h.st[k].length)return;g.fillStyle='rgba(70,70,70,.28)';g.fillText(ch,c.pos[k][0],c.pos[k][1])})}
function yzNext(){YZ.stage=0;YZ.i++;if(YZ.i>=YZ.list.length)yzFinish();else renderYaz()}
function yzFinish(){if(YZ.topic&&YZ.topic.hg){hgEnd();return}const ko=S.lang==='ko',n=YZ.list.length,sc=YZ.score;try{JR.add('yz',n)}catch(e){}$('yProg').style.width='100%';
 if(sc)gain(sc);played=true;save();try{gcEv('tr/yaz/'+(YZ.topic?YZ.topic.id:'x'))}catch(e){}try{ONB.onFinish()}catch(e){}
 const st=sc>=n?3:sc>=Math.ceil(n*.6)?2:sc>0?1:0;
 $('yBody').hidden=true;$('yEnd').hidden=false;
 $('yEnd').innerHTML=`<div class="hcard yend done"><div class="rmini">${art()}</div><h3>${st>=3?(ko?'완벽해요!':'Mükemmel!'):st>=2?(ko?'아주 잘했어요!':'Çok iyi!'):(ko?'조금 더 연습해요':'Biraz daha pratik yapalım')}</h3>${a0Stars(st)}
  <p>${ko?`${n}개 중 ${sc}개를 썼어요 · +${sc} 양분`:`${n} kelimeden ${sc} tanesini yazdın · +${sc} besin`}</p>
  <div class="ywords">${YZ.list.map(w=>`<span lang="zh-CN">${esc(sayText(w))}</span>`).join('')}</div></div>
  <div class="hbtns"><button class="secondary" type="button" id="yAgain">${ko?'다시 하기':'Yeniden'}</button><button class="secondary" type="button" id="yTopics">${ko?'주제':'Konular'}</button><button class="primary" type="button" id="yHome">${ko?'로비로':'Lobiye dön'}</button></div>`;
 $('yAgain').onclick=()=>startYazTopic(YZ.topic.id);$('yHome').onclick=()=>{YZ=null;show('home');renderHome()};$('yTopics').onclick=()=>{YZ=null;HTAB='write';show('home');renderHome()}}
// X: her zaman doğrudan lobiye (yazılan kelimelerin besini korunur)
$('yQuit').onclick=()=>{if(YZ&&YZ.score&&$('yEnd').hidden){gain(YZ.score);played=true;save()}if(YZ&&YZ.topic&&YZ.topic.hg){hgBoard();return}YZ=null;show('home');renderHome()};
$('yClear').onclick=()=>{if(!YZ||!YZ.cur)return;YZ.cur.inked=false;const c=YZ.cur;$('yInk').getContext('2d').clearRect(0,0,c.W,c.H);c.done=c.chars.map((x,k)=>!c.boxes[k].s);c.complete=false;yvInit();yzDrawGuide();$('yFb').textContent='';$('yFb').className='hfb'};
$('yHelpT').onclick=()=>{S.yzHelp=S.yzHelp?0:1;save();if(!YZ||!YZ.cur){yvBtn();return}YZ.cur.inked=false;yvBtn();$('yFb').className='hfb';$('yFb').textContent=S.yzHelp?L2('Numaradan başla, oku takip et','숫자에서 시작해 화살표를 따라 써요'):'';yzSetup(YZ.cur.word)};
$('ySkip').onclick=()=>{if(!YZ)return;const c=YZ.cur;
 // yarım kalan kelime: bir kez uyar, ikinci basışta puansız geç
 if(c&&!c.complete&&c.h&&c.h.st.flat().length&&c.inked&&!c.warn){c.warn=1;$('yFb').textContent=L2("Henüz bitmedi! Geçmek için 'Sonraki'ye bir daha bas",'아직 다 안 썼어요! 넘어가려면 「다음」을 한 번 더 눌러요');$('yFb').className='hfb no';return}
 if(c&&(c.complete||c.h&&!c.h.st.flat().length)){YZ.score++;if(YZ.topic&&YZ.topic.hg){S.hgw=S.hgw||{};S.hgw[YZ.cur.word]=1}}yzNext()};
window.addEventListener('resize',()=>{clearTimeout(window.__yzR);window.__yzR=setTimeout(()=>{if(YZ&&YZ.cur&&!$('yaz').hidden&&!YZ.cur.complete){const c=YZ.cur,r=$('yPad').getBoundingClientRect();if(Math.abs(r.width-c.W)>20||Math.abs(r.height-c.H)>20)yzSetup(c.word)}},250)});
$('ySay').onclick=()=>{if(YZ&&YZ.cur)speak(YZ.cur.word,true)};
// kalem / parmak: basınca kalınlaşan çizgi, kalem kullanılırken avuç içi dokunuşları yok sayılır
{let pid=null,last=null,penAt=0,pts=null;const ink=$('yInk');
 const pos=e=>{const r=ink.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const wid=e=>{const c=YZ.cur;return e.pointerType==='pen'?Math.max(2.5,c.lw*(.55+(e.pressure||.5)*.9)):c.lw*1.15};
 ink.addEventListener('pointerdown',e=>{if(!YZ||!YZ.cur||YZ.cur.complete)return;if(e.pointerType==='pen')penAt=Date.now();else if(e.pointerType==='touch'&&Date.now()-penAt<4000)return;
  if(pid!==null)return;pid=e.pointerId;try{ink.setPointerCapture(pid)}catch(_){}last=pos(e);const x=ink.getContext('2d');x.fillStyle='#2b2b2b';x.beginPath();x.arc(last[0],last[1],wid(e)/2,0,7);x.fill();pts=[[...last,wid(e)]];e.preventDefault()});
 ink.addEventListener('pointermove',e=>{if(e.pointerId!==pid||!last)return;const x=ink.getContext('2d');x.strokeStyle='#2b2b2b';x.lineCap=x.lineJoin='round';
  const E=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const v of E.length?E:[e]){const q=pos(v);if(Math.hypot(q[0]-last[0],q[1]-last[1])<1.5)continue;last=[last[0]+(q[0]-last[0])*.7,last[1]+(q[1]-last[1])*.7];pts.push([...last,wid(v)]);inkSeg(x,pts,pts.length-1)}e.preventDefault()});
 const up=e=>{if(e.pointerId!==pid)return;pid=null;if(pts&&last){const q=e.type==='pointerup'?pos(e):last,x=ink.getContext('2d');if(Math.hypot(q[0]-last[0],q[1]-last[1])>.5){pts.push([...q,pts[pts.length-1][2]]);inkSeg(x,pts,pts.length-1)}inkSeg(x,pts,pts.length)}last=null;if(YZ&&YZ.cur){yvUp(pts);YZ.cur.warn=0;if(YZ.cur.h.acc.length)YZ.cur.inked=true}};ink.addEventListener('pointerup',up);ink.addEventListener('pointercancel',up)}

// ---------- sonuç ----------
function finish(){played=true;clearInterval(timer);gcEv('tr/test/'+(state&&state.kind||'normal')+'/'+S.lv);state.phase='done';save();try{ONB.onFinish()}catch(e){}show('result');renderResult();adAfter()}
let lastList=[];
// Deongi'nin övgüsü: Korelilerin sık kullandığı ifadeler
const PRAISE=[['真棒！','정말 잘했어!','zhēn bàng'],['太好了！','너무 좋아!','tài hǎo le'],['好极了！','아주 훌륭해!','hǎo jí le'],['真厉害！','정말 대단해!','zhēn lìhai'],['很聪明！','정말 똑똑해!','hěn cōngming'],['辛苦了！','수고했어!','xīnkǔ le'],['非常好！','아주 잘했어!','fēicháng hǎo']],
 CHEERUP=[['加油！','힘내!','jiāyóu'],['没关系！','괜찮아!','méi guānxi'],['慢慢来！','천천히 해도 돼!','mànmàn lái'],['再试一次！','한 번 더 해 보자!','zài shì yí cì'],['不要放弃！','포기하지 마!','búyào fàngqì']];
let praiseLast='';
function praiseSay(good){const L=good?PRAISE:CHEERUP;let p;do{p=L[Math.floor(Math.random()*L.length)]}while(L.length>1&&p[0]===praiseLast);praiseLast=p[0];praiseCur=p;
 $('rPraise').innerHTML=`<button type="button" class="rpb" data-pk="${esc(p[0])}"><b lang="zh-CN">${esc(p[0])}</b><small>${esc(p[2])} · ${esc(p[1])}</small><span class="rps">${SPK}</span></button>`;
 $('rPraise').classList.remove('pop');void $('rPraise').offsetWidth;$('rPraise').classList.add('pop');setTimeout(()=>{if(!$('result').hidden)speak(p[0],true)},650)}
$('rPraise').addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(b)speak(b.dataset.pk,true)});
function renderResult(){
 $('rMini').innerHTML=art(S.lvF||S.level);
 if(deck){$('rTitle').textContent=t('cardRes');$('rSub').textContent=t('cardSub',deck.known,deck.list.length);
  $('rCorrect').textContent=deck.known;$('rL1').textContent=t('known');$('rXp').textContent='+'+deck.xp;$('rStreak').textContent=deck.unknown.size;$('rL3').textContent=t('unknown');lastList=[...deck.unknown.values()]}
 else{$('rTitle').textContent=t('resTitle');$('rSub').textContent=t('resSub',state.correct,state.answered);
  $('rCorrect').textContent=state.correct;$('rL1').textContent=t('correct');$('rXp').textContent='+'+state.xp;$('rStreak').textContent=state.mistakes.size;$('rL3').textContent=L2('Tekrar edilecek','다시 익힐 단어');lastList=[...state.mistakes.values()]}
 $('rList').innerHTML=lastList.length?lastList.map(e=>`<div class="ritem"><div><strong>${esc(e.ko)}${numTag(e)}</strong><small>${e.lit?`(${esc(e.lit)}) · `:''}${esc(e.tr)}</small></div><button class="say sm" data-s="${esc(e.id)}" aria-label="${esc(t('listen'))}">${SPK}</button></div>`).join(''):`<div class="empty">${esc(t('noMistake'))}</div>`;
 $('rHome').textContent=t('home');$('rRetry').textContent=t('retryWrong');$('rRetry').disabled=!lastList.length;
 {const n=deck?deck.list.length:state.answered,k=deck?deck.known:state.correct;praiseSay(!n||k/n>=.6);shareData={cards:!!deck,a:k,b:n}}
 renderRGoal();renderChal();
 {let q=$('rQuiz');if(deck&&deck.unit){if(!q){q=document.createElement('button');q.id='rQuiz';q.type='button';q.className='primary';q.style.marginBottom='8px';$('rHome').parentNode.parentNode.insertBefore(q,$('rHome').parentNode);q.onclick=()=>{const u=deck&&deck.unit;deck=null;if(u){const[lv,...k]=u.split('|');S.lv=lv;S.unit=k.join('|');save()}start('normal')}}q.hidden=false;q.textContent=deck.done?L2('Şimdi bu bölümün testini çöz ›','이제 이 단원 퀴즈 풀기 ›'):L2(`Kaldığın yer kaydedildi (${deck.off+deck.i}/${deck.tot}) · Teste geç ›`,`여기까지 저장했어요 (${deck.off+deck.i}/${deck.tot}) · 퀴즈 풀기 ›`)}else if(q)q.hidden=true}
}
$('rList').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)speak(sayText(BYID.get(b.dataset.s)),true)});
$('rHome').onclick=()=>{state=null;deck=null;show('home');renderHome();if(played){played=false;if(!S.lvF)setTimeout(waterCheer,350)}};
$('rRetry').onclick=()=>{const list=shuffle(lastList.slice());if(deck)startCards(list);else start('review',list)};
$('bStart').onclick=()=>start('normal');
$('bCards').onclick=()=>startCards();$('bYaz').onclick=()=>startYaz();
$('bReview').onclick=()=>{if(dueIds().length){start('review');return}const d=dayNo(),ds=S.retry.map(id=>(S.rq[id]||{d:0}).d).filter(x=>x>d),m=ds.length?Math.min(...ds):0,c=ds.filter(x=>x===m).length;
 cheer(false,[`오늘 복습은 끝! `+(m?(m===d+1?`내일 ${c}개가 기다려요`:`${m-d}일 뒤에 ${c}개가 기다려요`):''),`Bugünlük tekrar bitti! `+(m?(m===d+1?`Yarın ${c} kelime seni bekliyor.`:`${m-d} gün sonra ${c} kelime seni bekliyor.`):''),'jump'])};

document.addEventListener('keydown',e=>{
 if(!$('mScroll').hidden||!$('mCh').hidden||!$('mDay').hidden||!$('mFb').hidden||!$('mShare').hidden||!$('mSoon').hidden||!$('mSong').hidden||!$('mName').hidden||!$('mLv').hidden||!$('mSet').hidden||!$('mWel').hidden||!$('mNotes').hidden||!$('mBook').hidden||!introDone||!$('review').hidden||!$('guide').hidden)return;
 if(state&&!$('game').hidden){
  if(state.phase==='q'&&/^[1-4]$/.test(e.key))answer(state.options[+e.key-1].id);
  else if(state.phase==='fb'&&e.key==='Enter'&&document.activeElement.tagName!=='BUTTON')$('fNext').click();
 }else if(deck&&!$('cards').hidden){
  if(e.key===' '||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cardFlip()}
  else if(e.key==='ArrowLeft')cardAnswer(false);else if(e.key==='ArrowRight')cardAnswer(true);
 }
});

// ---------- seviye atlama / evrim ----------
// 레벨이 오르면 하던 공부·게임을 막지 않고 적어 두었다가(S.lvF = 오르기 전 레벨), 첫 화면으로 돌아왔을 때 진화 장면을 보여 줌
let evT=0,evDev=null;
function evBak(ms){clearTimeout(evT);evT=setTimeout(evDene,ms)}
function evDene(){if(!S.lvF||EVRIM.acik())return;if(S.lvF>=S.level){S.lvF=0;save();return}
 if($('home').hidden)return;const e=document.elementFromPoint(innerWidth/2,innerHeight*.45);
 if(!introDone||document.hidden||document.querySelector('.portal,.modal:not([hidden])')||!e||!e.closest('#home')){evBak(700);return}
 const L=S.level,need=(L>=3&&!S.pet)||(L>=10&&!S.route)||(L>=15&&!S.branch),ko=S.lang==='ko',bil=()=>({yeni:art(),ad:growthName()});
 const bitti=()=>{S.lvF=0;save();renderHome();setTimeout(()=>{try{waterCheer()}catch(e){}},300)};
 EVRIM.oyna({eski:art(S.lvF),yeni:art(),ad:growthName(),sahne:MANZARA.ciz(sceneId,'dusk'),soz:ko?['어? 덩이가 이상해요…','무슨 일이 일어나는 걸까요?','곧 나와요!']:['A! Deongi\'ye bir şeyler oluyor…','Acaba altından ne çıkacak?','Çıkıyor!'],baslik:t('lvUp'),alt:t('lvSub',L),dugme:t('great'),ses:evSes,yeniden:bil,sec:need?f=>{evDev=f;levelUp()}:null,bitti})}
function evSes(k,v){if(k==='ac'){flipSfx();hmSparkle(true);try{BGM.sfx('ok')}catch(e){}return}if(k==='sar'){flipSfx();return}
 if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.01;
  [[110,48,.32,0,'sine'],[330+v*260,500+v*520,.07,.05,'triangle']].forEach(q=>{const o=c.createOscillator(),g=c.createGain(),s=t+q[3];o.type=q[4];o.frequency.setValueAtTime(q[0],s);o.frequency.exponentialRampToValueAtTime(q[1],s+.26);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(q[2]*v,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.34);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+.36)})}catch(e){}}
function levelUp(){
 const L=S.level;const box=$('lvBody');$('mLv').hidden=false;
 const need=L>=3&&!S.pet?'fam':L>=10&&!S.route?'route':L>=15&&!S.branch?'branch':null;
 if(need==='fam'){
  $('lvTitle').textContent=t('pickFam');$('lvSub').textContent=t('pickFamSub');
  box.innerHTML=`<div class="choice c3">${Object.keys(CH.GROWTH).map(p=>`<button class="pick" data-pet="${p}">${art(3,p,'','')}<span>${esc(TX[S.lang].fam[p])}</span></button>`).join('')}</div>`;
 }else if(need==='route'){
  $('lvTitle').textContent=t('pickRoute');$('lvSub').textContent=t('pickRouteSub');
  box.innerHTML=`<div class="choice c3">${CH.GROWTH[S.pet].routes.map(r=>`<button class="pick" data-route="${r.id}">${art(10,S.pet,r.id,'')}<span>${esc(TX[S.lang].route[r.id])}</span></button>`).join('')}</div>`;
 }else if(need==='branch'){
  $('lvTitle').textContent=t('pickBranch');$('lvSub').textContent=t('pickBranchSub');
  const r=CH.GROWTH[S.pet].routes.find(x=>x.id===S.route);
  box.innerHTML=`<div class="choice c2">${r.branches.map((b,i)=>`<button class="pick" data-branch="${b.id}">${art(15,S.pet,S.route,b.id)}<span>${esc(t('way'))} ${i+1}</span></button>`).join('')}</div>`;
 }else{
  $('lvTitle').textContent=t('lvUp');$('lvSub').textContent=t('lvSub',L);
  box.innerHTML=`<div class="rmini">${art()}</div><p style="font-weight:800;margin:4px 0 0">${esc(growthName())}</p><button class="primary" id="lvOk" style="margin-top:12px">${esc(t('great'))}</button>`;
  $('lvOk').onclick=closeLv;
 }
}
function closeLv(){$('mLv').hidden=true;if(evDev){const f=evDev;evDev=null;f();return}renderHome();if(state&&state.phase==='q'&&S.timer)state.deadline=performance.now()+state.secs*1000}
$('lvBody').addEventListener('click',e=>{const b=e.target.closest('.pick');if(!b)return;
 if(b.dataset.pet)S.pet=b.dataset.pet;if(b.dataset.route)S.route=b.dataset.route;if(b.dataset.branch)S.branch=b.dataset.branch;save();
 const L=S.level;if((L>=3&&!S.pet)||(L>=10&&!S.route)||(L>=15&&!S.branch))levelUp();else closeLv();
});

// ---------- ayarlar ----------
function renderSettings(){renderGoalChips();fbLabels();$('bMe').textContent=meLabel();try{$('rvSet').hidden=!(RV.unlocked||Object.keys(RV.items||{}).length)}catch(e){}
 $('sizeChips').innerHTML=[10,20,50].map(n=>`<button class="chip" data-size="${n}" aria-pressed="${n===S.size}">${n}</button>`).join('');
 $('bPy').textContent=S.py!==false?'병음: 보여요':'병음: 정답 뒤에만';$('bPy').setAttribute('aria-pressed',S.py!==false);$('bTimer').textContent=S.timer?t('timerOn'):t('timerOff');$('bTimer').setAttribute('aria-pressed',S.timer);
 $('geceH').textContent=L2('Gece modu','밤 모드');$('geceChips').innerHTML=[['oto',L2('Otomatik (akşam)','자동 (저녁에)')],['gunduz',L2('Kapalı','끄기')],['gece',L2('Açık','켜기')]].map(x=>`<button type="button" class="chip${GECE.mod()===x[0]?' on':''}" data-gece="${x[0]}" aria-pressed="${GECE.mod()===x[0]}">${x[1]}</button>`).join('');
 $('bAuto').textContent=S.auto?t('autoOn'):t('autoOff');$('bSfx').textContent=S.sfx===false?t('sfxOff'):t('sfxOn');$('bAuto').setAttribute('aria-pressed',S.auto);
 $('bMusic').textContent=S.music?t('musicOn'):t('musicOff');$('bMusic').setAttribute('aria-pressed',S.music);$('vol').value=S.vol;
 $('bStache').textContent=S.stache?t('stacheOn'):t('stacheOff');$('bStache').setAttribute('aria-pressed',S.stache);
 renderVoices();
 $('rateChips').innerHTML=RATES.map(([r,k])=>`<button class="chip" data-rate="${r}" aria-pressed="${S.rate==r}">${t(k)}</button>`).join('');
 $('nameSet').value=S.name;$('bReset').textContent=t('reset');$('bakH').textContent=S.lang==='ko'?'기록 백업':'İlerleme yedeği';$('bBackup').textContent=S.lang==='ko'?'💾 백업 · 불러오기':'💾 Yedekle · Yükle';try{CL.chip()}catch(e){}
}
$('sizeChips').addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b){S.size=+b.dataset.size;save();renderSettings()}});
$('bPy').onclick=()=>{S.py=S.py===false;save();renderSettings()};$('bTimer').onclick=()=>{S.timer=!S.timer;save();renderSettings()};
$('bStache').onclick=()=>{S.stache=!S.stache;save();renderSettings();renderHome()};
$('bAuto').onclick=()=>{S.auto=!S.auto;save();renderSettings()};
$('geceChips').onclick=e=>{const b=e.target.closest('[data-gece]');if(!b)return;GECE.set(b.dataset.gece);renderSettings();const y=$('geceChips').querySelector('.on');if(y)y.focus()};
$('bSfx').onclick=()=>{S.sfx=S.sfx===false;save();renderSettings();if(S.sfx)BGM.sfx('ok')};
$('bTest').onclick=()=>speak('认识你很高兴',true);
$('voiceSel').onchange=e=>{S.voice=e.target.value;save();pickVoice();speak('认识你很高兴',true)};
$('rateChips').addEventListener('click',e=>{const b=e.target.closest('[data-rate]');if(!b)return;S.rate=+b.dataset.rate;save();renderSettings();speak('천천히 따라 읽어 보세요.',true)});
$('nameSet').addEventListener('input',e=>{S.name=e.target.value.trim();S.named=true;save();renderHome();nameIntro=!!S.name});
$('bSet').onclick=()=>{renderSettings();$('mSet').hidden=false};
$('bSetOk').onclick=()=>{$('mSet').hidden=true;if(nameIntro)setTimeout(()=>cheer(),350)};
$('bReset').onclick=()=>{
 if(!confirm(L2('Tüm ilerlemen (seviye, kelimeler, besin) sıfırlanacak. Emin misin?','레벨, 단어, 양분 기록이 모두 초기화돼요. 정말 초기화할까요?')))return;const hadP=!!(window.PREM||window.PREM_K);DBK.put(true);try{localStorage.removeItem('cnPrem')}catch(e){}window.PREM=null;window.PREM_K=null;
 Object.assign(S,{xp:0,level:1,pet:'',route:'',branch:'',mem:{},retry:[],best:0,
  // günün sorusu, 풍선 탄 덩이, seri, günlük hedef, çalışma günleri/süresi ve tekrar takvimi de sıfırlanır (hedef ayarı korunur)
  gq:null,gqn:0,gqp:0,hm:null,hmw:0,days:[],dd:{d:dayNo(),n:0},act:[],tsec:0,since:dayNo(),rq:{},wiped:1,
   // yol da baştan: seviye ve hedef yeniden seçilir
   path:null,pathI:0,pathAsked:0,pathDay:0,pathRun:null,rtnDay:0,obH:0,obDay:0,ob:null,obY:null});goalJust=false;
 save();$('mSet').hidden=true;if(hadP){location.reload();return}renderHome();try{CATS.mount($('scene'),2,$('mascot'));HAVA.getir(sceneId)}catch(e){}setTimeout(()=>{try{ONB.pick()}catch(e){}},400)};

// ---------- iletişim bağlantıları ----------
function chromeURL(u){return /Android/i.test(navigator.userAgent)?'intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(u)+';end':u}
function renderLinks(){
 const h=[];
 if(WEB)h.push(`<a class="lk wb" data-c="${L2('Web sitesi','홈페이지')}" href="${esc(chromeURL(WEB+(S.lang==='ko'?'?dil=ko':'')))}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.5 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18"/></svg></span><span class="tx"><b>${L2('Web sitesi','홈페이지')}<span class="igs"> · ${L2('Deongi hakkında her şey','덩이 소식과 책')}</span></b><small>${esc(WEB.replace(/^https?:\/\/|\/$/g,''))}</small></span></a>`);
 if(DEO_YT)h.push(`<a class="lk yt" data-c="Deongi" href="${esc(chromeURL(DEO_YT))}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 7.5v9l7.5-4.500z" fill="currentColor"/></svg></span><span class="tx"><b>YouTube<span class="igs"> · ${L2('Deongi kanalı','덩이 채널')}</span></b><small>${esc((DEO_YT.match(/@[\w.-]+/)||['YouTube'])[0])}</small></span></a>`);
 if(INSTA)h.push(`<a class="lk ig" data-c="Instagram" href="${esc(chromeURL('https://www.instagram.com/'+encodeURIComponent(INSTA)+'/'))}" target="_blank" rel="noopener"><span class="ic"><svg><use href="#i-ig"/></svg></span><span class="tx"><b>Instagram<span class="igs"> · ${t('igSub')}</span></b><small>@${esc(INSTA)}</small></span></a>`);
 if(ASLI_YT){const hd=(ASLI_YT.match(/@[\w.-]+/)||[''])[0];h.push(`<a class="lk yt as" data-c="${L2('Aslı Hoca','아슬르 쌤')}" href="${esc(chromeURL(ASLI_YT))}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 7.5v9l7.5-4.5z" fill="currentColor"/></svg></span><span class="tx"><b>YouTube<span class="igs"> · ${S.lang==='ko'?'아슬르 선생님 채널':'Aslı ile Korece'}</span></b><small>${esc(hd||'YouTube')}</small></span></a>`)}
 if(CONTACT)h.push(`<a class="lk ml" data-c="E-mail" href="${esc('mailto:'+CONTACT+'?subject='+encodeURIComponent('[덩이 중국어] '+(S.lang==='ko'?'문의':'Soru')))}" rel="noopener"><span class="ic"><svg><use href="#i-mail"/></svg></span><span class="tx"><b>E-mail</b><small>${esc(CONTACT)}</small></span></a>`);
 ['links','linksW','linksN'].forEach(id=>{const e=$(id);if(e)e.innerHTML=h.join('')});
 if(ASLI_YT&&$('asliYt')){const a=$('asliYt');a.href=chromeURL(ASLI_YT);a.hidden=false;const m=ASLI_YT.match(/@[\w.-]+/);if(m)a.querySelector('span').innerHTML='<i class="ytp">YouTube · </i>'+esc(m[0])}
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const sm=b.querySelector('small');
 try{await navigator.clipboard.writeText(b.dataset.copy);sm.textContent=t('kakaoCopied');sm.classList.add('ok')}catch(err){}
 setTimeout(()=>{sm.textContent='ID · '+b.dataset.copy;sm.classList.remove('ok')},2200)});
// logo: bıyıklı gönül tohumu
function logoSVG(){CH.setProfile({routes:{},branches:{}});const g=CH.plantGeometry('tree',null,1,null),[fx,fy]=g.face;
 const s=CH.creatureSVG('tree',null,1).replace(/viewBox="[^"]*"/,'viewBox="57 119 66 74"');return withStache(s,fx,fy,1)}
document.querySelectorAll('.logo-seed').forEach(el=>el.innerHTML=logoSVG());

// ---------- bitki rehberi (도감) ----------
let bookFam=null;
// 색연필 그림(dogam/, tools/dogam.py): c- = 색, s- = 그림자
const bkImg=(n,lock)=>`<img src="dogam/${lock?'s':'c'}-${n}.webp?v=2" alt="" loading="lazy" decoding="async">`;
const bkAt=(pet,lv,route,branch,lock)=>bkImg(lv<2?'seed':lv<3?'sprout':lv<4?pet+'-3':lv<10?pet+'-6':lv<15?route:lv<20?branch+'-15':branch+'-20',lock);
function renderBook(){
 const L=S.level,stageIdx=L>=20?6:L>=15?5:L>=10?4:L>=4?3:L>=3?2:L>=2?1:0,mins=[1,2,3,4,10,15,20];
 const P=t('path'),IC=['🌰','🌱','🌿','🌳','✨','🔮','👑'];
 $('bkShort').textContent=S.lang==='ko'?'바람을 타고 북경에 온 작은 씨앗. 중국어 단어를 익힐수록 덩이가 자라요! 🌱':"Rüzgârla İstanbul'a gelen küçük bir tohum. Sen Korece öğrendikçe Deongi büyür! 🌱";
 $('bkMore').textContent=S.lang==='ko'?'이야기 더 보기 ›':'Hikâyenin devamı ›';
 // her aşamanın gerçek bitki çizimi (ulaşılmamış aşamalar gölge)
 {const f=S.pet||bookFam||Object.keys(CH.GROWTH)[0],rs=CH.GROWTH[f].routes,r=(S.pet===f&&S.route)||rs[0].id,rb=(rs.find(x=>x.id===r)||rs[0]).branches,br=(S.pet===f&&S.branch)||rb[0].id;
  $('bkPath').innerHTML=P.map(([lv],i)=>{const got=L>=mins[i];
   return `<div class="ps${got?' on':''}${i===stageIdx?' now':''}"><i>${bkAt(f,[1,2,3,6,10,15,20][i],r,br,!got)}</i><span>${esc(lv)}</span></div>`}).join('');
  $('bkMascot').innerHTML=true?art():bkAt(S.pet||f,S.pet||L<3?L:2,r,br,false)}
 {const c=P[stageIdx],nx=P[stageIdx+1];$('bkNow').innerHTML=`<b>${esc(c[1])}</b> · ${esc(c[2])}`+(nx?`<small>${S.lang==='ko'?'다음':'Sonraki'}: ${esc(nx[0])} · ${esc(nx[1])} — ${esc(nx[2])}</small>`:'')}
 const fams=Object.keys(CH.GROWTH);bookFam=bookFam||S.pet||fams[0];
 $('bkFam').innerHTML=fams.map(f=>`<button data-bf="${f}" aria-pressed="${f===bookFam}">${esc(TX[S.lang].fam[f])}${f===S.pet?' ★':''}</button>`).join('');
 const mine=bookFam===S.pet;
 $('bkFamTxt').textContent=t('famTxt',TX[S.lang].fam[bookFam],mine);
 const card=(svg,name,sub,ok,q)=>`<div class="ccard ${ok?'mine':'lock'}${q?' q':''}">${svg}<b>${esc(name)}</b><small>${esc(sub)}</small></div>`;
 const reach=(lv,route,branch)=>mine&&L>=lv&&(!route||S.route===route)&&(!branch||S.branch===branch);
 let h=`<div class="sep">${LVN(3)} · ${LVN(6)}</div>`;
 h+=card(bkAt(bookFam,3,null,null,!reach(3)),TX[S.lang].fam[bookFam],t('lvReq',3),reach(3));
 h+=card(bkAt(bookFam,6,null,null,!reach(6)),t('growing',TX[S.lang].fam[bookFam]),t('lvReq',6),reach(6));
 h+=`<div class="sep">${LVN(10)}</div>`;
 const routes=CH.GROWTH[bookFam].routes;
 routes.forEach(r=>{const ok=reach(10,r.id);h+=card(bkAt(bookFam,10,r.id,null,!ok),TX[S.lang].route[r.id],t('lvReq',10),ok)});
 routes.forEach(r=>{h+=`<div class="sep">${esc(TX[S.lang].route[r.id])} · ${LVN(15)} / ${LVN(20)}</div>`;
  r.branches.forEach((b,i)=>{
   const n15=S.lang==='ko'?b.name:t('magic',TX.tr.route[r.id])+' '+(i+1),n20=S.lang==='ko'?b.final:t('legend',TX.tr.route[r.id])+' '+(i+1);
   const o15=reach(15,r.id,b.id),o20=reach(20,r.id,b.id);
   h+=card(bkAt(bookFam,15,r.id,b.id,!o15),o15?n15:'?',t('lvReq',15),o15,1);
   h+=card(bkAt(bookFam,20,r.id,b.id,!o20),o20?n20:'?',t('lvReq',20),o20,1);
  })});
 $('bkGrid').innerHTML=h;
}
function openBook(){bookFam=S.pet||null;$('mBook').querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));renderBook();$('mBook').hidden=false;$('mBook').querySelector('.box').scrollTop=0}
$('bBook').onclick=openBook;$('mascot').addEventListener('click',()=>{CATS.knock();cheer(true)});$('nameTag').addEventListener('click',openName);
$('bBookX').onclick=()=>{$('mBook').hidden=true};
$('bkFam').addEventListener('click',e=>{const b=e.target.closest('[data-bf]');if(b){bookFam=b.dataset.bf;renderBook()}});

// ---------- kelime kontrolü (editör modu) ----------
let RV={items:{}};try{RV=JSON.parse(localStorage.getItem('deongiCNReview')||'{"items":{}}')}catch(e){}
RV.drafts=RV.drafts||{};
const rvSave=()=>{try{localStorage.setItem('deongiCNReview',JSON.stringify(RV))}catch(e){}};
let rvLv=null,rvUnit='all',rvFilter='all',rvList=[],rvI=0;
// A0 telaffuz ipuçları da kontrol edilebilir (yalnızca Türkçe ipucu metni)
const TIPLV=(()=>{const units=(window.A0||[]).map(G=>({key:G.tr,words:G.letters.map(L=>({id:'tip:'+L.l,lv:'A0-tip',ko:L.l,n:L.n,tr:L.tr,pairs:[],unit:G.tr}))}));return{id:'__TIP',name:'A0 · Telaffuz ipuçları',units,words:units.flatMap(u=>u.words)}})();
const rvL=id=>id==='__TIP'?TIPLV:lvById(id);const rvTip=()=>rvLv==='__TIP';
const NEWSET=new Set(window.NEW_WORDS||[]);const isNew=w=>NEWSET.has(w.id);
// nerede kaldığını hatırla
function rvSavePos(){const w=rvList[rvI];RV.pos={lv:rvLv,unit:rvUnit,filter:rvFilter,id:w?w.id:null};rvSave()}
// yazılan ama kaydedilmeyen değişiklikler (taslak)
function rvDraft(){const w=rvList[rvI];if(!w)return;const v=rvRead(),r=RV.items[w.id]||{},c=rvCur(w);
 if(v.tr===c.tr&&JSON.stringify(v.pairs)===JSON.stringify(c.pairs)&&(v.note||'')===(r.note||''))delete RV.drafts[w.id];else RV.drafts[w.id]=v;rvSave()}
const rvOrig=w=>({tr:w.tr,pairs:w.pairs.map(p=>[p.ko,p.tr])});
function rvCur(w){const r=RV.items[w.id];return r&&r.st!=='del'&&r.tr!=null?{tr:r.tr,pairs:r.pairs}:rvOrig(w)}
function rvBuild(){
 const L=rvL(rvLv);let ws=rvUnit==='all'?L.words:(L.units.find(u=>u.key===rvUnit)||L).words;
 if(rvFilter==='new')ws=ws.filter(isNew);else if(rvFilter!=='all')ws=ws.filter(w=>{const st=(RV.items[w.id]||{}).st;return rvFilter==='todo'?!st:st===rvFilter});
 rvList=ws;if(rvI>=rvList.length)rvI=Math.max(0,rvList.length-1);
}
function rvRender(){
 const L=rvL(rvLv);
 $('rvLv').innerHTML=LEVELS.concat([TIPLV]).map(x=>`<option value="${esc(x.id)}"${x.id===rvLv?' selected':''}>${esc(x.name)}</option>`).join('');
 $('rvUnit').innerHTML=`<option value="all">${esc(t('allUnits'))}</option>`+L.units.map(u=>`<option value="${esc(u.key)}"${u.key===rvUnit?' selected':''}>${esc(t('unitN',u.key))}</option>`).join('');
 $('rvFil').innerHTML=(L.words.some(isNew)?[['new','rvNewF']]:[]).concat([['all','rvAll'],['todo','rvTodo'],['ok','rvOkF'],['edit','rvEditF'],['del','rvDelF']]).map(([k,l])=>`<button data-rf="${k}" aria-pressed="${k===rvFilter}"${k==='new'?' class="rvnew"':''}>${esc(t(l))}${k==='new'?' · '+L.words.filter(isNew).length:''}</button>`).join('');
 const all=rvFilter==='new'?L.words.filter(isNew):L.words,st=all.map(w=>(RV.items[w.id]||{}).st),d=st.filter(Boolean).length;
 $('rvBar').style.width=(d/all.length*100)+'%';
 $('rvStat').textContent=t('rvStat',d,all.length,st.filter(x=>x==='edit').length,st.filter(x=>x==='del').length);
 const w=rvList[rvI];
 ['rvTr','rvNote','rvAdd','rvPairs'].forEach(id=>$(id).hidden=!w);$('rvEmpty').hidden=!!w;
 document.querySelectorAll('#rvCard .rvl,#rvCard .rvhead').forEach(el=>el.hidden=!w);
 if(!w){$('rvOk').disabled=$('rvDel').disabled=true;return}
 $('rvOk').disabled=$('rvDel').disabled=false;
 const r=RV.items[w.id]||{},dr=RV.drafts[w.id],c=dr?{tr:dr.tr,pairs:dr.pairs}:rvCur(w);
 $('rvKo').textContent=w.ko;$('rvKo').insertAdjacentHTML('beforeend',numTag(w));$('rvWhere').textContent=`${L.name} · ${t('unitN',w.unit)} · ${rvI+1}/${rvList.length}`;
 $('rvSt').className='rvst '+(r.st||'');$('rvSt').textContent=r.st?t({ok:'rvStOk',edit:'rvStEdit',del:'rvStDel'}[r.st]):'';
 $('rvTr').value=c.tr;$('rvNote').value=dr?(dr.note||''):(r.note||'');
 $('rvSt').hidden=false;if(dr){$('rvSt').className='rvst edit';$('rvSt').textContent=t('rvDraft')}
 $('rvPairs').innerHTML=c.pairs.map(([k,v],i)=>`<div class="rvpair" data-i="${i}"><input value="${esc(k)}" lang="zh-CN"><input value="${esc(v)}"><button aria-label="sil">✕</button></div>`).join('');
 $('rvDel').textContent=r.st==='del'?t('rvUndel'):t('rvDelBtn');
 const tip=rvTip();$('rvPairs').hidden=$('rvAdd').hidden=tip;const lb=document.querySelectorAll('#rvCard .rvl');if(lb[1])lb[1].hidden=tip;if(lb[0])lb[0].textContent=tip?(S.lang==='ko'?'튀르키예어 발음 팁':'Telaffuz ipucu (Türkçe)'):t('rvMean');$('rvDel').hidden=tip;
 if(tip)$('rvWhere').textContent=`${w.n} · ${w.unit} · ${rvI+1}/${rvList.length}`;
 rvRefreshOk();rvSavePos();
}
function rvRead(){return {tr:$('rvTr').value.trim(),pairs:[...document.querySelectorAll('#rvPairs .rvpair')].map(r=>{const [a,b]=r.querySelectorAll('input');return [a.value.trim(),b.value.trim()]}).filter(p=>p[0]&&p[1]),note:$('rvNote').value.trim()}}
function rvChanged(w,v){const o=rvOrig(w);return v.tr!==o.tr||JSON.stringify(v.pairs)!==JSON.stringify(o.pairs)}
function rvRefreshOk(){const w=rvList[rvI];if(!w)return;$('rvOk').textContent=rvChanged(w,rvRead())?t('rvSaveBtn'):t('rvOkBtn')}
function rvStore(st){const w=rvList[rvI];if(!w)return;const v=rvRead();
 const ch=rvChanged(w,v);const rec={st:st||(ch?'edit':'ok'),lv:w.lv,ko:w.ko,otr:w.tr,note:v.note||undefined};
 if(rec.st==='edit'){rec.tr=v.tr;rec.pairs=v.pairs}
 if(rec.st==='del'&&ch){rec.tr=v.tr;rec.pairs=v.pairs}
 RV.items[w.id]=rec;delete RV.drafts[w.id];RV.updated=new Date().toISOString();rvSave()}
function rvGo(d){rvBuild();rvI=Math.max(0,Math.min(rvList.length-1,rvI+d));rvRender();$('rvCard').scrollTop=0}
// Kontrol modu parolası: burada yalnızca özeti (hash) durur. Doğru parola bu telefonda bir kez sorulur.
const EDK={s:'Qq9XzR3x5+0eniBLHBRHEw==',h:'8fbkU7aCnYKEd5QIRGZs5Zcj3VE7wIPzjA+EU6SLLFU='};let edM=null;
function edKapi(go){try{if(localStorage.getItem('cnEd')===EDK.h.slice(0,16)){go();return}}catch(e){}
 if(edM)edM.remove();const m=edM=document.createElement('div');m.className='modal';m.id='mEd';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','edT');
 m.innerHTML=`<div class="box" style="text-align:center"><h2 id="edT">${L2('Kontrol modu','검수 모드')}</h2><p id="edD" style="margin:4px 0 14px;word-break:keep-all">${L2('Bu bölüm yalnızca editörler için. Lütfen parolayı yaz.','편집자만 쓰는 곳이에요. 비밀번호를 넣어 주세요.')}</p><form id="edF"><div class="field"><input id="edI" type="text" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" aria-label="${L2('Parola','비밀번호')}" aria-describedby="edE" style="text-align:center;letter-spacing:1px"></div><p id="edE" role="alert" style="min-height:1.4em;margin:8px 0;color:#b4231b;font-weight:700"></p><button class="primary" id="edGo" type="submit" style="width:100%">${L2('Aç','열기')}</button><button class="secondary" id="edNo" type="button" style="width:100%;margin-top:10px">${L2('Vazgeç','닫기')}</button></form></div>`;
 (document.querySelector('.app')||document.body).appendChild(m);
 const kapat=()=>{m.remove();if(edM===m)edM=null;if(/^#(kontrol|gramkontrol|metin)$/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}};
 m.querySelector('#edNo').onclick=kapat;m.onclick=e=>{if(e.target===m)kapat()};m.onkeydown=e=>{if(e.key==='Escape')kapat()};
 m.querySelector('#edF').onsubmit=async e=>{e.preventDefault();const b=m.querySelector('#edGo'),er=m.querySelector('#edE'),v=m.querySelector('#edI').value.trim();if(!v||b.disabled)return;b.disabled=true;er.textContent='';
  try{const u=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0)),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(v),'PBKDF2',false,['deriveBits']),r=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:u(EDK.s),iterations:600000},k,256));
   if(btoa(String.fromCharCode(...r))===EDK.h){try{localStorage.setItem('cnEd',EDK.h.slice(0,16))}catch(e){}m.remove();edM=null;go();return}
   er.textContent=L2('Parola doğru değil.','비밀번호가 달라요.')}catch(e){er.textContent=L2('Bir sorun oldu, tekrar dene.','문제가 생겼어요. 다시 해 보세요.')}
  b.disabled=false;m.querySelector('#edI').select()};
 setTimeout(()=>m.querySelector('#edI')&&m.querySelector('#edI').focus({preventScroll:true}),80)}
function openReview(){edKapi(openReview0)}
function openReview0(){if(!RV.unlocked){RV.unlocked=true;rvSave()}$('rvSet').hidden=false;
 if(NEWSET.size&&RV.newStart!==(window.NEW_BATCH||1)){RV.newStart=window.NEW_BATCH||1;rvSave();const f=[...NEWSET][0];rvLv=f.slice(0,f.indexOf(':'));rvUnit='all';rvFilter='new';rvI=0}
 if(!rvLv&&RV.pos&&(RV.pos.lv==='__TIP'||LEVELS.some(L=>L.id===RV.pos.lv))){const P=RV.pos;rvLv=P.lv;rvUnit=P.unit||'all';rvFilter=P.filter||'all';rvBuild();const i=rvList.findIndex(w=>w.id===P.id);rvI=i>=0?i:0}
 rvLv=rvLv||S.lv;rvBuild();show('review');rvRender()}
$('bReview2').onclick=()=>{$('mSet').hidden=true;openReview()};
window.addEventListener('hashchange',()=>{if(location.hash==='#kontrol'&&introDone)openReview();if(location.hash==='#metin'&&introDone)openMetinReview()});
$('rvQuit').onclick=()=>{show('home');renderHome()};
$('rvLv').onchange=e=>{rvLv=e.target.value;rvUnit='all';rvI=0;if(rvFilter==='new'&&!rvL(rvLv).words.some(isNew))rvFilter='all';rvBuild();rvRender()};
$('rvUnit').onchange=e=>{rvUnit=e.target.value;rvI=0;rvBuild();rvRender()};
$('rvFil').addEventListener('click',e=>{const b=e.target.closest('[data-rf]');if(b){rvFilter=b.dataset.rf;rvI=0;rvBuild();rvRender()}});
$('rvPrev').onclick=()=>rvGo(-1);$('rvNext').onclick=()=>rvGo(1);
$('rvOk').onclick=()=>{const w=rvList[rvI];rvStore();const keep=rvFilter!=='all';rvBuild();if(!keep||rvList[rvI]===w)rvGo(1);else rvRender()};
$('rvDel').onclick=()=>{const w=rvList[rvI];if((RV.items[w.id]||{}).st==='del'){delete RV.items[w.id];delete RV.drafts[w.id];rvSave();rvRender()}else{rvStore('del');rvBuild();if(rvList[rvI]===w)rvGo(1);else rvRender()}};
$('rvAdd').onclick=()=>{const d=document.createElement('div');d.className='rvpair';d.innerHTML='<input lang="zh-CN"><input><button aria-label="sil">✕</button>';$('rvPairs').append(d);d.querySelector('input').focus();rvRefreshOk()};
$('rvPairs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){b.parentElement.remove();rvRefreshOk();rvDraft()}});
$('rvCard').addEventListener('input',()=>{rvRefreshOk();rvDraft()});
addEventListener('pagehide',()=>{if(!$('review').hidden)rvDraft()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('review').hidden)rvDraft()});
$('rvSay').onclick=()=>{const w=rvList[rvI];if(w)speak(w.lv==='A0-tip'?w.n:sayText(w),true)};
// gönderme
function rvPayload(){const items=RV.items;return {app:'덩어리숲',kind:'review',reviewer:S.name||'',updated:RV.updated||new Date().toISOString(),count:Object.keys(items).length,items}}
function rvFileName(ext){const d=new Date();return `deongeori-kontrol-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}-${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}.${ext}`}
function rvCSV(){const q=x=>'"'+String(x??'').replace(/"/g,'""')+'"';const rows=[['seviye','korece','eski_anlam','durum','yeni_anlam','yeni_es_kelimeler','not']];
 for(const [id,r] of Object.entries(RV.items))rows.push([r.lv,r.ko,r.otr,r.st,r.tr||'',(r.pairs||[]).map(p=>p.join('=')).join('; '),r.note||'']);
 return '﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')}
function rvDownload(text,name,type){const b=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
$('rvSend').onclick=()=>{const its=Object.values(RV.items);$('rvxStat').textContent=t('rvxStat',its.length,its.filter(x=>x.st==='edit').length,its.filter(x=>x.st==='del').length);$('mRvx').hidden=false};
$('rvxClose').onclick=()=>{$('mRvx').hidden=true};
$('rvxDown').onclick=()=>rvDownload(JSON.stringify(rvPayload(),null,1),rvFileName('json'),'application/json');
$('rvxCsv').onclick=()=>rvDownload(rvCSV(),rvFileName('csv'),'text/csv');
$('rvxShare').onclick=async()=>{const f=new File([JSON.stringify(rvPayload(),null,1)],rvFileName('json'),{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'덩이 kontrol'})}catch(e){}}
 else{alert(t('rvxNoShare'));rvDownload(JSON.stringify(rvPayload(),null,1),rvFileName('json'),'application/json')}};


// ---------- Dil bilgisi kontrolü (Aslı için): #gramkontrol — Türkçe metinleri düzelt, not yaz, JSON gönder ----------
let GRK=null;
function grkItems(){const it=[],strip=h=>h.replace(/<[^>]+>/g,'');
 GRAM.forEach(g=>{const L=g.no+'. '+g.ko;
  it.push({k:g.id+':title',sec:L,ko:g.ko,tr:g.tr,lab:'Başlık'},{k:g.id+':sub',sec:L,ko:g.sub.ko,tr:g.sub.tr,lab:'Alt başlık'},{k:g.id+':ex',sec:L,ko:strip(g.ex.ko),tr:strip(g.ex.tr),lab:'Açıklama',long:1});
  g.rule.forEach((r,i)=>it.push({k:g.id+':rule'+i,sec:L,ko:r[0]+'  →  '+r[1],tr:'',lab:'Kural satırı'}));
  if(g.tip)it.push({k:g.id+':tip',sec:L,ko:strip(g.tip.ko),tr:strip(g.tip.tr),lab:'İpucu',long:1});
  g.eg.forEach((e,i)=>it.push({k:g.id+':eg'+i,sec:L,ko:e[0],tr:e[1],lab:'Örnek cümle',say:1}));
  g.s.forEach((s,i)=>it.push({k:g.id+':s'+i,sec:L,ko:grTxt(s[0])+'.',ctx:s[2]||'',tr:s[1],lab:'Soru cümlesi '+(i+1),say:1}));
  (g.ox||[]).forEach((o,i)=>it.push({k:g.id+':ox'+i,sec:L,ko:o[1],bad:o[0],tr:o[2],lab:'Doğru mu? (yanlış → doğru)',say:1}))});
 GR_N.forEach(([n,tr])=>it.push({k:'n:'+n,sec:'Hızlı tur kelimeleri',ko:n,tr,lab:'',say:1,sm:1}));return it}
function grkLoad(k){try{return JSON.parse(localStorage.getItem(k||'cn_grk')||'{}')}catch(e){return{}}}
function grkSave(){try{localStorage.setItem(GRK.key||'cn_grk',JSON.stringify(GRK.ed))}catch(e){}}
// yeni arayüz metinleri kontrolü (Aslı için): #metin — data/metin.js gerektiğinde yüklenir
function openMetinReview(){edKapi(openMetinReview0)}
function openMetinReview0(){const go=()=>{GRK={ed:grkLoad('cn_mtk'),key:'cn_mtk',type:'deongi-metin-kontrol',title:'Yeni metin kontrolü',sub:'Aslı Hoca için · 12 Aralık güncellemesi',items:(window.MTK||[]).map((x,i)=>({k:'m'+(i+1),sec:x.s,ko:x.ko,tr:x.tr,lab:'#'+(i+1)}))};GR=null;show('gram');$('grCount').textContent='';$('grProg').style.width='0%';grkRender()};if(window.MTK)go();else{const sc=document.createElement('script');sc.src='data/metin.js?v='+((document.querySelector('script[src*="app.js?v="]')||{}).src||'').replace(/.*v=/,'');sc.onload=go;document.head.appendChild(sc)}}
function openGramReview(){edKapi(openGramReview0)}
function openGramReview0(){GRK={ed:grkLoad(),items:grkItems()};GR=null;show('gram');$('grCount').textContent='';$('grProg').style.width='0%';grkRender()}
function grkRender(){const E=GRK.ed,secs=[...new Set(GRK.items.map(x=>x.sec))];let sec='',h=`<div class="grcard"><div class="grhead"><span class="grno">✓</span><div><b>${esc(GRK.title||'Dil bilgisi kontrolü')}</b><small>${esc(GRK.sub||'Aslı Hoca için · ücretsiz 3 konu')}</small></div></div>
  <p class="grex">Her kartta üstte <b>Korece</b>, altta <b>Türkçe</b> var. Türkçe doğruysa <b>✓</b>'ye dokun; değilse <b>✎</b>'ye dokun: Korece ve Türkçe metnin doğrusunu yazabilir, not bırakabilirsin. ${GRK.key==='cn_mtk'?'(Korece: ekranda anlatmak istediğimiz anlam · Türkçe: uygulamada görünen metin. “…” yerine sayı ya da kelime gelir.)':'(Açıklamalar, kurallar ve örnekler dahil her şey burada.)'} Bitince en alttaki <b>Gönder</b>. (Kayıtlar bu telefonda kalır.)</p>
  <div class="grknav">${secs.map((s,i)=>`<button type="button" data-sec="${i}" lang="zh-CN">${esc(s)}</button>`).join('')}</div></div>`;
 GRK.items.forEach(x=>{const e=E[x.k]||{};if(x.sec!==sec){sec=x.sec;h+=`<h3 class="grks" id="grks${secs.indexOf(sec)}" lang="zh-CN">${esc(sec)}</h3>`}
  h+=`<div class="grki${x.sm?' sm':''}${e.ok?' ok':''}${e.tr||e.note||e.ko?' ed':''}" data-k="${esc(x.k)}">${x.lab?`<small class="grkl">${esc(x.lab)}</small>`:''}
   ${x.ctx?`<div class="grkctx" lang="zh-CN">💬 ${esc(x.ctx)}</div>`:''}${x.bad?`<div class="grkbad" lang="zh-CN">✗ ${esc(x.bad)}</div>`:''}
   <div class="grkko${x.long?' long':''}" lang="zh-CN">${x.bad?'✓ ':''}${esc(x.ko)}${x.say?`<button class="say sm" type="button" data-say="${esc(x.ko)}" aria-label="dinle">${SPK}</button>`:''}</div>
   <div class="grkr">${x.tr?`<span class="grktag">TR</span><span class="grko">${esc(x.tr)}</span>`:'<span class="grko"></span>'}<button type="button" class="grkok grked" data-ed="1" aria-label="düzelt">✎</button><button type="button" class="grkok" data-ok="1">✓</button></div>
   <div class="grkfix"${e.tr||e.note||e.ko?'':' hidden'}>${x.long?`<textarea class="grkin ko" data-f="ko" rows="3" lang="zh-CN" placeholder="Düzeltilmiş Korece (gerekirse)">${esc(e.ko||'')}</textarea>`:`<input class="grkin ko" data-f="ko" lang="zh-CN" placeholder="Düzeltilmiş Korece (gerekirse)" value="${esc(e.ko||'')}">`}${!x.tr?'':x.long?`<textarea class="grkin" data-f="tr" rows="3" placeholder="Düzeltilmiş Türkçe (gerekirse)">${esc(e.tr||'')}</textarea>`:`<input class="grkin" data-f="tr" placeholder="Düzeltilmiş Türkçe (gerekirse)" value="${esc(e.tr||'')}">`}
   <input class="grkin" data-f="note" placeholder="Not (Korece cümle, öneri…)" value="${esc(e.note||'')}"></div></div>`});
 const n=GRK.items.length,done=GRK.items.filter(x=>{const e=E[x.k]||{};return e.ok||e.tr||e.note||e.ko}).length;
 h+=`<div class="grend"><p><b>${done} / ${n}</b> satır kontrol edildi</p><button class="primary" type="button" id="grkSend">📤 Gönder (JSON)</button><button class="secondary" type="button" id="grkDown">⬇️ Dosyayı indir</button></div>`;
 grBox().innerHTML=h;
 grBox().querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>{const t=$('grks'+b.dataset.sec);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});
 grBox().querySelectorAll('.grki').forEach(r=>{const k=r.dataset.k;
  r.querySelector('[data-ok]').onclick=()=>{const e=E[k]=E[k]||{};e.ok=!e.ok;r.classList.toggle('ok',!!e.ok);grkSave()};
  r.querySelector('[data-ed]').onclick=()=>{const f=r.querySelector('.grkfix');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('.grkin').focus()};
  const sp=r.querySelector('[data-say]');if(sp)sp.onclick=()=>speak(sp.dataset.say,true);
  r.querySelectorAll('.grkin').forEach(inp=>inp.oninput=()=>{const e=E[k]=E[k]||{};e[inp.dataset.f]=inp.value.trim();if(!e[inp.dataset.f])delete e[inp.dataset.f];r.classList.toggle('ed',!!(e.tr||e.note||e.ko));grkSave()})});
 const pay=()=>{const d=new Date();return{type:GRK.type||'deongi-gram-kontrol',at:d.toISOString(),items:GRK.items.map(x=>{const e=E[x.k]||{};return{k:x.k,ko:x.ko,eski:x.tr,ok:!!e.ok,yeniKo:e.ko||'',yeni:e.tr||'',not:e.note||''}}).filter(x=>x.ok||x.yeni||x.yeniKo||x.not)}};
 const name=()=>rvFileName('json').replace('kontrol',GRK.key==='cn_mtk'?'metin-kontrol':'gram-kontrol');
 $('grkDown').onclick=()=>rvDownload(JSON.stringify(pay(),null,1),name(),'application/json');
 $('grkSend').onclick=async()=>{const f=new File([JSON.stringify(pay(),null,1)],name(),{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'덩이 gram kontrol'})}catch(e){}}else rvDownload(JSON.stringify(pay(),null,1),name(),'application/json')}}
window.addEventListener('hashchange',()=>{if(location.hash==='#gramkontrol'&&introDone)openGramReview()});

// ---------- İlerleme yedeği: dosya ya da kod ile başka telefona / Play uygulamasına taşı ----------
const BK=(()=>{const ko=()=>S.lang==='ko',T=(a,b)=>ko()?b:a;
 const enc=b=>{let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
 const dec=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
 const payload=()=>{const p={app:'deongi-tr',v:1,date:new Date().toISOString(),S};try{if(RV&&Object.keys(RV.items||{}).length)p.RV=RV}catch(e){}return p};
 async function toCode(){const js=JSON.stringify(payload());if(typeof CompressionStream!=='undefined'){try{const b=await new Response(new Blob([js]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();return'DEONGI1.'+enc(b)}catch(e){}}return'DEONGI0.'+enc(new TextEncoder().encode(js))}
 async function fromCode(c){c=(c||'').trim().replace(/\s+/g,'');const m=c.match(/^DEONGI([01])\.(.+)$/);if(!m)throw 0;const u=dec(m[2]);
  if(m[1]==='0')return JSON.parse(new TextDecoder().decode(u));const t=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();return JSON.parse(t)}
 const fname=()=>{const d=new Date();return`deongi-yedek-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}.json`};
 function msg(t,ok){const m=$('bkMsg');m.textContent=t;m.style.color=ok?'var(--ok)':'#c8402e'}
 function apply(p){if(!p||p.app!=='deongi-tr'||!p.S||typeof p.S!=='object'){msg(T('Bu bir Deongi yedeği değil.','덩이 백업 파일이 아니에요.'));return}
  const L=p.S.level||1,nm=p.S.name||'Deongi',d=(p.date||'').slice(0,10);
  if(!confirm(T(`Yedek bulundu: ${nm} · Seviye ${L} (${d}).\nBu telefondaki ilerlemenin yerine geçsin mi?`,`백업을 찾았어요: ${nm} · 레벨 ${L} (${d}).\n지금 이 폰의 기록을 이 백업으로 바꿀까요?`)))return;
  try{DBK.put(true);for(const k of ['cu','cv'])if(S[k]==null)delete p.S[k];else p.S[k]=S[k];p.S.ch='';p.S.rev=Math.max(S.rev,+lsGet(SKR)||0,+p.S.rev||0)+1;writeRec(p.S);if(p.RV)localStorage.setItem('deongiCNReview',JSON.stringify(p.RV))}catch(e){msg(T('Kaydedilemedi.','저장하지 못했어요.'));return}
  msg(T('Yüklendi! Uygulama yeniden açılıyor…','불러왔어요! 앱을 다시 열어요…'),true);setTimeout(()=>location.reload(),900)}
 function open(){$('bkT').textContent=T('İlerleme yedeği','기록 백업');$('bkSub').textContent=T('Seviyen, Deongi, yıldızların ve yanlış kelimelerin başka bir telefona ya da Google Play uygulamasına taşınır.','레벨, 덩이, 별, 틀린 단어를 다른 폰이나 Google Play 앱으로 옮길 수 있어요.');
  $('bkOutH').textContent=T('1. Bu telefonda: yedeği al','1. 지금 폰에서: 백업하기');$('bkOutP').textContent=T('Dosyayı kendine gönder (WhatsApp, e-posta…) ya da kodu kopyala.','파일을 나에게 보내거나(카카오톡, WhatsApp, 메일…) 코드를 복사해요.');
  $('bkShare').textContent=T('📤 Yedek dosyası','📤 백업 파일');$('bkCode').textContent=T('🔑 Kod göster','🔑 코드 보기');$('bkCopy').textContent=T('Kopyala','복사');
  $('bkInH').textContent=T('2. Yeni telefonda: yedeği yükle','2. 새 폰에서: 불러오기');$('bkInP').textContent=T('Yedek dosyasını seç ya da kodu buraya yapıştır.','백업 파일을 고르거나 코드를 붙여 넣어요.');
  $('bkFileL').textContent=T('📥 Dosyadan yükle','📥 파일에서 불러오기');$('bkCodeIn').placeholder=T('DEONGI1.… kodunu yapıştır','DEONGI1.… 코드 붙여 넣기');$('bkLoadCode').textContent=T('Kodla yükle','코드로 불러오기');$('bkClose').textContent=T('Kapat','닫기');
  $('bkCodeBox').hidden=true;$('bkMsg').textContent='';$('bkCodeIn').value='';$('mBak').hidden=false}
 // 자동 백업 목록 (이 휴대폰에 저장된 이전 기록)
 async function list(){const box=$('bkAuto');box.hidden=true;const a=await DBK.all();if(!a.length)return;
  $('bkAutoH').textContent=T('Otomatik yedekler (bu telefonda)','자동 백업 (이 휴대폰)');$('bkAutoP').textContent=T('Kaydın kaybolduysa buradan geri yükleyebilirsin.','기록이 사라졌다면 여기서 되돌릴 수 있어요.');
  $('bkAutoL').innerHTML=a.map((x,i)=>`<button class="chip" type="button" data-bk="${i}">↩ ${esc(new Date(x.t).toLocaleDateString(ko()?'ko-KR':'tr-TR',{month:'short',day:'numeric'}))} · ${LVN(+x.level||1)} · ${+x.xp||0} ${T('besin','양분')}</button>`).join('');
  $('bkAutoL').onclick=e=>{const b=e.target.closest('[data-bk]');if(!b)return;const x=a[+b.dataset.bk];try{apply({app:'deongi-tr',date:new Date(x.t).toISOString(),S:JSON.parse(x.js)})}catch(err){msg(T('Yüklenemedi.','불러오지 못했어요.'))}};box.hidden=false}
 $('bBackup').onclick=()=>{open();list()};$('bkClose').onclick=()=>{$('mBak').hidden=true};
 $('bkShare').onclick=async()=>{const js=JSON.stringify(payload()),f=new File([js],fname(),{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Deongi yedek'});return}catch(e){if(e&&e.name==='AbortError')return}}
  rvDownload(js,fname(),'application/json');msg(T('Dosya indirildi (İndirilenler klasörü).','파일을 내려받았어요 (다운로드 폴더).'),true)};
 $('bkCode').onclick=async()=>{$('bkCodeOut').value=await toCode();$('bkCodeBox').hidden=false;$('bkCodeOut').select()};
 $('bkCopy').onclick=async()=>{const v=$('bkCodeOut').value;try{await navigator.clipboard.writeText(v)}catch(e){$('bkCodeOut').select();try{document.execCommand('copy')}catch(_){}}msg(T('Kod kopyalandı! Kendine gönder.','코드를 복사했어요! 나에게 보내 두세요.'),true)};
 $('bkFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const t=await f.text();let p;try{p=JSON.parse(t)}catch(_){p=await fromCode(t)}apply(p)}catch(err){msg(T('Dosya okunamadı.','파일을 읽지 못했어요.'))}};
 $('bkLoadCode').onclick=async()=>{try{apply(await fromCode($('bkCodeIn').value))}catch(e){msg(T('Kod geçersiz. Tamamını kopyaladığından emin ol.','코드가 올바르지 않아요. 전체를 복사했는지 확인해 주세요.'))}};
 return{open:()=>{open();list()}}})();
// ---------- 날짜별 자동 백업 (IndexedDB, 최근 10개) ----------
const DBK=(()=>{let dbp=null;
 const db=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open('deongiCN',1);r.onupgradeneeded=()=>r.result.createObjectStore('bk',{keyPath:'k'});r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>no(r.error)}));
 const has=()=>S.xp>0||Object.keys(S.mem||{}).length>0;
 const rd=d=>new Promise((ok,no)=>{const r=d.transaction('bk').objectStore('bk').getAll();r.onsuccess=()=>ok(r.result.sort((a,b)=>b.t-a.t));r.onerror=()=>no(r.error)});
 // force: 초기화·불러오기 직전 기록은 따로 남긴다. 평소에는 하루 1개, 양분이 더 적은 기록으로는 바꾸지 않는다
 async function put(force){try{if(!has())return;const now=Date.now(),x={k:force?'r'+now:'d'+dayNo(),t:now,level:S.level,xp:S.xp,js:JSON.stringify(S)};
  const d=await db(),a=await rd(d),old=a.find(o=>o.k===x.k);if(old&&old.xp>x.xp)return;
  const st=d.transaction('bk','readwrite').objectStore('bk');st.put(x);a.filter(o=>o.k!==x.k).slice(9).forEach(o=>st.delete(o.k))}catch(e){}}
 async function all(){try{return await rd(await db())}catch(e){return[]}}
 return{put,all,has}})();
setTimeout(()=>DBK.put(),4000);document.addEventListener('visibilitychange',()=>{if(document.hidden)DBK.put()});
// 브라우저가 저장 공간을 정리할 때 기록을 지우지 않도록 요청 (Chrome 계열은 묻지 않고 처리)
document.addEventListener('click',()=>{try{if(!/Firefox/i.test(navigator.userAgent)&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}},{once:true});
// 기록이 비어 있는데 자동 백업이 있으면 한 번 물어본다 (직접 초기화한 경우는 제외)
async function offerRestore(){try{if(DBK.has()||S.wiped||S.noRest)return;const a=await DBK.all();if(!a.length||DBK.has())return;S.noRest=1;save();
 if(confirm(L2('Bu telefonda eski bir kaydın var. Yedek listesini açalım mı?','이 휴대폰에 이전 기록이 있어요. 백업 목록을 열까요?')))BK.open()}catch(e){}}
// ---------- güncelleme notları ----------
const NOTES=[
 ['1.11','2026-12-30',{ko:['HSK와 TSC 탭을 일정 및 소개, 단어, 부분별 연습, 모의시험 네 칸으로 나누었어요','다음 시험까지 며칠 남았는지 바로 보여요','TSC 단어 칸에서 부마다 짝꿍 표현을 모아 듣고 따라 말해요']}],
 ['1.10','2026-12-30',{ko:['TSC 4부 답안을 초·중·고 학생용과 성인용으로 골라 볼 수 있어요','학생용 답안은 학교, 친구, 방학 이야기로 썼어요. 50문제 모두 있어요']}],
 ['1.9','2026-12-30',{ko:['배우기에 성조 표기법이 생겼어요. 부호가 앉는 자리를 그림 한 장으로 보고 게임으로 익혀요','발음 사전이 생겼어요. 得, 着, 还처럼 소리가 여러 개인 글자 25개를 표현째로 만나요','병음 19곳을 바로잡고 관련 소리를 다시 만들었어요']}],
 ['1.8','2026-12-30',{ko:['HSK 4급 시험 연습이 열렸어요. 듣기, 독해, 쓰기, 말하기를 부분별로 연습하고 모의시험 두 회를 볼 수 있어요','새 HSK 3.0 구성에 맞춘 150문제예요. 틀린 문제는 다시 만나요']}],
 ['1.7','2026-12-30',{ko:['TSC 모의시험 5회가 열렸어요. 시험과 같은 차례와 시간으로 이어서 말하고, 중간에 멈춰도 이어서 할 수 있어요']}],
 ['1.6','2026-12-30',{ko:['급수별 단어를 HSK 탭으로 옮겼어요. 급수를 고르면 단어부터 바로 시작해요']}],
 ['1.5','2026-12-30',{ko:['TSC 무료 문제가 144개로 늘었어요: 2부 40문제, 3부와 4부 50문제씩','문제마다 번호와 완료·다시 도전 표시가 생겼어요','질문은 소리만 먼저 들려요. 한자와 병음은 글자 보기를 누르면 나와요']}],
 ['1.4','2026-12-30',{ko:['아래쪽 탭을 홈 · 배우기 · HSK · TSC · 게임으로 나누었어요. 메뉴는 오른쪽 위에 있어요','HSK 탭이 생겼어요. 듣기, 독해, 쓰기, 말하기를 급수별로 준비하고 있어요','TSC 1~4부를 시작할 때 시험 안내말이 들려요']}],
 ['1.3','2026-12-29',{ko:['오늘의 5분이 달라졌어요: 카드는 한 번에 최대 20장, 문제는 ‘몰라요’ 단어와 확인 문제 3개만','틀린 단어는 맞힐 때까지 다시 나오고, 다음 날 한 번 더 만나요. 중간에 나가도 이어서 할 수 있어요','짝꿍어휘 문제에서 ‘내가 고른 답’을 누르면 고른 표현 그대로 들려요','단어를 맞히면 짝꿍어휘 문제까지 건너뛰지 않고 이어서 풀어요']}],
 ['1.2','2026-12-29',{ko:['TSC 말하기 연습이 열렸어요: 1~4부 열여덟 문제, 준비 시간과 답변 시간까지 실전처럼','내 목소리를 녹음해서 바로 들어 볼 수 있어요. 녹음은 이 기기에서만 들어요','쉬운 답과 한 단계 더 답, 짝꿍 표현, 나만의 문장 틀']}],
 ['1.1','2026-12-29',{ko:['HSK 4급 1,000개와 5급 1,600개, 짝꿍어휘까지 들어왔어요','중국어 AI 목소리 다섯 가지: 샤오샤오, 윈시, 샤오이, 샤오솽, 윈젠 (설정 → 소리)','자금성, 각루, 이화원, 만리장성 풍경을 새로 그렸어요','배경음악을 중국 민요 6곡으로 바꿨어요','덩이가 빨간 리본을 선물받아요']}],
 ['1.0','2026-12-29',{ko:['덩이 중국어가 태어났어요! 새 HSK 3.0 1~3급 단어 1,000개와 짝꿍어휘 3,000개','병음과 성조, 단어 퀴즈와 카드, 진도표와 복습','풍선 탄 덩이, 덩이점프, 지붕 사자, 오늘의 문제','자금성, 천단, 만리장성, 후통, 이화원, 전문대가… 날마다 바뀌는 북경 풍경']}]
];
const BUILD=((document.querySelector('script[src*="app.js?v="]')||{}).src||'').replace(/.*v=(\d+).*/,'$1');
function renderNotes(){// tarihe göre grupla; yalnızca en yeni gün açık, diğerleri kapalı
 const ko=S.lang==='ko',g=[];NOTES.forEach(([v,d,n,b])=>{let x=g.find(y=>y.d===d);if(!x)g.push(x={d,v:[],it:[],b:0});x.v.push(v);if(b>x.b)x.b=b;x.it.push(...n[S.lang])});
 const day=(x,i)=>`<details class="nday"${i===0?' open':''}><summary><span>${x.d.replace(/-/g,'.')}${x.b?` · v${x.b}`:''}</span><small>${x.it.length} ${ko?'개':'yenilik'}</small></summary><ul>${x.it.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`;
 const N=3,old=g.slice(N);
 $('notesBody').innerHTML=(BUILD?`<p style="margin:0 0 8px;font-size:13px;opacity:.75;text-align:center">${ko?'지금 버전':'Şu anki sürüm'} v${NOTES[0][0]} · v${BUILD}</p>`:'')+g.slice(0,N).map(day).join('')+(old.length?`<details class="nold"><summary>${ko?`이전 업데이트 보기 (${old.length}일)`:`Daha eski güncellemeler (${old.length} gün)`}</summary>${old.map((x)=>day(x,1)).join('')}</details>`:'')}
$('bNotesX').onclick=()=>{$('mNotes').hidden=true};
$('mBook').addEventListener('click',e=>{if(e.target.id==='mBook')$('mBook').hidden=true});
$('bNotes').onclick=()=>{renderNotes();$('mSet').hidden=true;$('mNotes').hidden=false;$('mNotes').querySelector('.box').scrollTop=0};
$('bNotesOk').onclick=()=>{$('mNotes').hidden=true};

// ---------- arka plan müziği (WebAudio ile üretilir) ----------
let lastSpeak=-1e9;
// iOS: web sesi (müzik/efekt) ile cihaz okuması aynı anda çalınca okuma gecikir ve cızırdar
const IOSA=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const BGM=(()=>{
 // Fon müziği: önceden kaydedilmiş halk ezgileri (music/*.mp3), rastgele sırayla.
 // Eskiden müzik cihazda anlık sentezleniyordu; zayıf telefonlarda takılıp susuyordu.
 //  · Kâtibim, Dere Geliyor Dere, Hey Onbeşli, Entarisi Ala Benziyor (Türk) · 아리랑, 밀양아리랑, 도라지타령 (Kore)
 const N=m=>440*Math.pow(2,(m-69)/12);
 const SONGS=['molihua','zizhudiao','fengyang','wuxijing','mengjiangnu','xiuhebao'];
 let hushSfx=false,hushOn=false,hushWas=false,hushT=null,studyOn=false,duckWatch=null,ctx=null,master=null,el=null,routed=false,on=false,song=null,lastSong=-1,offT=null;
 // Efekt sesleri ctx'ten (hızlı), müzik ayrı yoldan çalar: telefon meşgulken cızırdamasın.
 // iOS dışında müzik doğrudan <audio> ile (WebAudio'dan geçmez); iOS'ta el.volume değişmediği için büyük tamponlu ayrı bir ctx (mctx) kullanılır.
 let mctx=null,cur=0,tgt=0,rate=1,dk=1,dkT=1,rT=null,sonT=-1,takil=0;
 function init(){ctx=new (window.AudioContext||window.webkitAudioContext)()}
 function uygula(){const v=Math.max(0,Math.min(1,cur*dk));if(routed)master.gain.setTargetAtTime(v,mctx.currentTime,.03);else if(el)el.volume=v}
 function adim(){if(rT)return;let o=performance.now();rT=setInterval(()=>{const n=performance.now(),d=Math.min(.2,(n-o)/1000);o=n;const git=(a,b,r)=>a<b?Math.min(b,a+r*d):Math.max(b,a-r*d);cur=git(cur,tgt,rate);dk=git(dk,dkT,dkT<dk?4:1.2);uygula();if(cur===tgt&&dk===dkT){clearInterval(rT);rT=null}},30)}
 // iOS: <audio> → WebAudio yolu, başka bir ses çalınca sık sık susuyor. Şarkıyı belleğe açıp efektlerle aynı yoldan çalan, <audio> gibi davranan küçük bir çalar
 function tampon(c,out){let buf=null,src=null,off=0,t0=0,url='',want=false,ver=0,bitti=false,yuk=false;const H={},cal=(k)=>(H[k]||[]).forEach(f=>f());
  const bas=()=>{if(!buf||src||!want)return;const x=c.createBufferSource();x.buffer=buf;x.connect(out);x.onended=()=>{if(src!==x)return;src=null;off=0;want=false;bitti=true;cal('ended')};if(off>=buf.duration-.05)off=0;x.start(0,off);t0=c.currentTime;src=x;bitti=false};
  const al=()=>{const v=ver;if(yuk||buf||!url)return;yuk=true;fetch(url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((y,n)=>c.decodeAudioData(a,y,n))).then(b=>{if(v!==ver)return;yuk=false;buf=b;bas()}).catch(()=>{if(v!==ver)return;yuk=false;cal('error')})};
  return{yeni(c2,o2){if(src){off+=c.currentTime-t0;src.onended=null;try{src.stop()}catch(e){}src=null}c=c2;out=o2;bas()},get paused(){return!want},get ended(){return bitti},get loading(){return yuk},get currentTime(){return src?off+c.currentTime-t0:off},get src(){return url},
   set src(u){this.pause();ver++;yuk=false;buf=null;off=0;bitti=false;url=u},addEventListener(k,f){(H[k]=H[k]||[]).push(f)},
   play(){want=true;al();bas();return Promise.resolve()},pause(){want=false;if(!src)return;off+=c.currentTime-t0;const x=src;src=null;x.onended=null;try{x.stop()}catch(e){}}}}
 function mYap(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
   const m=mctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'playback'});m.onstatechange=()=>{if(m===mctx&&on&&m.state!=='running'&&!document.hidden)setTimeout(()=>BGM.wake(),300)};
   master=m.createGain();master.gain.value=Math.max(0,Math.min(1,cur*dk));master.connect(m.destination)}
 // 다른 앱에 다녀오면 아이폰이 소리 장치를 끊어 놓음: 돌아와서 처음 누를 때 새로 만들고, 듣던 곳부터 이어서
 let kirik=false;function tazele(){if(hushOn)return;
  if(kirik){kirik=false;try{if(ctx){const o=ctx;init();o.close().catch(()=>{})}}catch(e){}
   if(routed&&el&&el.yeni)try{const o=mctx;mYap();el.yeni(mctx,master);try{o.onstatechange=null;o.close().catch(()=>{})}catch(e){}sonT=-1;takil=0;if(on&&el.paused)play()}catch(e){}}
  if(on){if(mctx&&mctx.state!=='running')mctx.resume().catch(()=>{});if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{});if(el&&el.paused&&!voiceBusy())play()}}
 ['pointerup','touchend','click'].forEach(n=>document.addEventListener(n,()=>{if(el&&(kirik||on&&(mctx&&mctx.state!=='running'||el.paused)))tazele()},true));
 function mkEl(){if(el)return;
  if(IOSA)try{mYap();el=tampon(mctx,master);routed=true}catch(e){mctx=null;el=null;routed=false}
  if(!el){el=new Audio();el.preload='auto';el.setAttribute('playsinline','')}
  el.addEventListener('ended',()=>{if(on){pick();play()}});
  el.addEventListener('error',()=>{if(on)setTimeout(()=>{if(on){pick();play()}},4000)});}
 function pick(){let i;do i=Math.floor(Math.random()*SONGS.length);while(i===lastSong&&SONGS.length>1);lastSong=i;song=SONGS[i];el.src='music/'+song+'.mp3?v=c2';try{npShow(song)}catch(e){}}
 function play(){try{const p=el.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
 function vol(){return (S.vol/100)*.5}
 function ramp(v,sec){tgt=v;rate=Math.max(.02,Math.abs(v-cur)/sec);adim()}
 return{
  start(fast){if(!S.music)return;if(hushOn){hushWas=true;return}try{if(!ctx)init();mkEl();ctx.resume();if(mctx)mctx.resume();if(on)return;on=true;clearTimeout(offT);if(!song||el.ended)pick();if(el.paused)cur=0;play();
   ramp(vol(),fast?.6:2.5);uygula();try{npShow(song)}catch(e){}}catch(e){}},
  stop(){if(!on)return;on=false;ramp(0,.8);clearTimeout(offT);offT=setTimeout(()=>{if(!on&&el)el.pause()},900)},
  setVol(){if(on)ramp(vol(),.15)},
  // çalışma ekranlarında müzik hep kısık kalır, okuma için açılıp kapanmaz (iOS'ta gecikme olmasın)
  study(v){studyOn=v;clearInterval(duckWatch);dkT=v?.32:1;adim()},
  duck(d){if(!el||studyOn)return;dkT=d?.3:1;adim();
   clearInterval(duckWatch);if(d){let n=0;duckWatch=setInterval(()=>{n++;if(n>2&&!voiceBusy()||n>40)BGM.duck(false)},400)}else this.wake()},
  // okuma (TTS) sürerken ya da yeni bittiyse müziği yeniden başlatma: iOS'ta müzik çalmaya başlayınca okuma yarıda kesilir
  // say: 2,5 saniyede bir gelen denetim. Çalıyor görünüp ilerlemiyorsa (telefon sesi kestiyse) durdurup yeniden başlatır, olmazsa başka türküye geçer
  wake(say){const gec=performance.now()-lastSpeak,anlat=typeof GDA!=='undefined'&&!GDA.paused&&!GDA.ended; // okuma bitti haberi hiç gelmezse 15 sn sonra beklemeyi bırak
   if(hushOn||!on||document.hidden||anlat||gec<2500||gec<15000&&voiceBusy()){sonT=-1;takil=0;return}
   if(mctx&&mctx.state!=='running')try{mctx.resume().catch(()=>{})}catch(e){}
   if(!el)return;if(el.paused){play();return}
   if(say){if(el.loading){takil=0;return}if(el.currentTime===sonT){takil++;if(takil===2||takil===4){el.pause();if(mctx)mctx.suspend().then(()=>mctx.resume()).catch(()=>{});play()}else if(takil>=6){takil=0;pick();play()}}else takil=0;sonT=el.currentTime}},
  sfx(kind){if(S.sfx===false||hushOn&&hushSfx)return;try{if(!ctx)init();if(ctx.state!=='running'){if(voiceBusy())return;ctx.resume()}
   const t0=ctx.currentTime+.02,out=ctx.createGain();out.gain.value=.9;out.connect(ctx.destination);
   const pl=(m,t,v,len,bright,tri)=>{const f=ctx.createBiquadFilter();f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(bright,t);f.frequency.exponentialRampToValueAtTime(bright*.25,t+len*.6);
    const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0005,t+len);
    [[0,tri?'triangle':'sawtooth',.6,1],[5,'triangle',.5,1],[-3,'sine',.25,2]].forEach(([dt,ty,gv,mul])=>{const o=ctx.createOscillator();o.type=ty;o.frequency.value=N(m)*mul;o.detune.value=dt;const og=ctx.createGain();og.gain.value=gv;o.connect(og);og.connect(f);o.start(t);o.stop(t+len+.05)});
    f.connect(g);g.connect(out)};
   const sw=(f1,f2,len,v,ty,tt)=>{tt=tt||t0;const o=ctx.createOscillator(),g=ctx.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f1,tt);o.frequency.exponentialRampToValueAtTime(f2,tt+len*.8);g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(v,tt+.008);g.gain.exponentialRampToValueAtTime(.0005,tt+len);o.connect(g);g.connect(out);o.start(tt);o.stop(tt+len+.02)};
   const wh=(len,v,f1,f2)=>{const n=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*len),ctx.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const src=ctx.createBufferSource();src.buffer=n;const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(f1,t0);f.frequency.exponentialRampToValueAtTime(f2,t0+len);const g=ctx.createGain();g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+len*.3);g.gain.exponentialRampToValueAtTime(.0005,t0+len);src.connect(f);f.connect(g);g.connect(out);src.start(t0);src.stop(t0+len)};
   // 물 주는 소리: 부드러운 물줄기 + 똑똑 떨어지는 방울
   if(kind==='su'){wh(1.5,.09,2300,1700);for(let i=0;i<13;i++){const f=620+Math.random()*900;sw(f,f*1.7,.07,.05,'sine',t0+.12+i*.105+Math.random()*.05)}return}
   if(kind==='jump'){sw(380,820,.18,.32,'triangle');sw(760,1640,.14,.09,'sine');wh(.14,.1,700,2200);return}
   if(kind==='leap'){sw(300,1150,.34,.32,'triangle');sw(600,2300,.28,.09,'sine',t0+.03);wh(.42,.26,500,2600);return}
   if(kind==='land'){sw(160,70,.12,.32,'sine');wh(.1,.12,900,300);return}
   // 떨어질 때: 내려가는 휘파람 + 바람 소리 + 쿵
   if(kind==='fall'){sw(1100,140,.75,.3,'triangle');sw(2200,280,.7,.07,'sine');wh(.7,.2,2400,300);sw(140,40,.3,.45,'sine',t0+.72);return}
   if(kind==='ok'){[74,75,78,79,81,86].forEach((m,i)=>pl(m,t0+i*.055,i===5?.16:.11,i===5?1.4:.7,6500,true));
    // zil (parmak zili) ışıltısı
    [2637,3520].forEach((fq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=fq;const tt=t0+.3+i*.02;g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.035,tt+.005);g.gain.exponentialRampToValueAtTime(.0004,tt+1.1);o.connect(g);g.connect(out);o.start(tt);o.stop(tt+1.2)})}
   else{pl(69,t0,.16,.5,2600,false);pl(64,t0+.17,.17,.9,1800,false);
    const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(110,t0+.17);o.frequency.exponentialRampToValueAtTime(55,t0+.4);g.gain.setValueAtTime(.18,t0+.17);g.gain.exponentialRampToValueAtTime(.001,t0+.45);o.connect(g);g.connect(out);o.start(t0+.17);o.stop(t0+.5)}
  }catch(e){}},
  // iOS Hangıl dersi: müziği ve web sesini tamamen sustur (okuma temiz ve hızlı çıksın), çıkınca geri aç
  hush(v,quiet){hushSfx=!!quiet;if(v===hushOn)return;hushOn=v;clearTimeout(hushT);
   if(v){hushWas=hushWas||on;if(on)this.stop();if(ctx&&quiet)hushT=setTimeout(()=>{try{if(hushOn){ctx.suspend();if(mctx)mctx.suspend()}}catch(e){}},900)}
   else if(hushWas&&S.music){hushWas=false;this.start(true)}},
  kir(){if(IOSA)kirik=true},taze:tazele,durum(){return[on,el&&el.paused,mctx&&mctx.state,el&&el.currentTime]},
  pause(){if(el&&on)el.pause();if(ctx)ctx.suspend();if(mctx)mctx.suspend()},resume(){if(ctx)ctx.resume();if(on){if(mctx)mctx.resume();play()}},
  // kullanıcı kontrolleri: çal/duraklat, sonraki türkü
  playing(){return on},cur(){return song},
  toggle(){if(on){this.stop();try{npShow(song)}catch(e){}}else{S.music=true;save();this.start(true)}return on},
  skip(){try{if(!ctx)init();mkEl();if(on){ramp(0,.35);setTimeout(()=>{if(!on)return;pick();play();ramp(vol(),.8)},380)}else{pick();this.start(true)}}catch(e){}}
 };
})();
$('bMusic').onclick=()=>{S.music=!S.music;save();renderSettings();if(S.music)BGM.start();else{BGM.stop();npShow(null)}};
$('vol').addEventListener('input',e=>{S.vol=+e.target.value;save();BGM.setVol()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){BGM.pause();BGM.kir();try{if(hmAC){hmAC.close();hmAC=null}}catch(e){}}else BGM.resume()});
function voiceBusy(){try{return speechSynthesis.speaking||(!GTcur.paused&&!GTcur.ended)||(typeof GDA!=='undefined'&&!GDA.paused&&!GDA.ended)}catch(err){return false}}
document.addEventListener('pointerdown',()=>setTimeout(()=>BGM.wake(),1500),{capture:true});
// iOS sesi yalnızca dokunma anında yeniden açar: gecikmesiz de dene
['touchend','click'].forEach(k=>document.addEventListener(k,()=>BGM.wake(),{capture:true,passive:true}));
setInterval(()=>{BGM.wake(true);try{if(CR.on&&CR.run&&S.music&&CR.mus&&CR.mus.paused&&!document.hidden)crMus(true)}catch(e){}},2500);

// ---------- şu an çalan türkü (küçük durum çubuğu) ----------
const NP={molihua:['','모리화 茉莉花','cn'],zizhudiao:['','자죽조 紫竹调','cn'],fengyang:['','봉양화고 凤阳花鼓','cn'],wuxijing:['','무석경 无锡景','cn'],mengjiangnu:['','맹강녀 孟姜女','cn'],xiuhebao:['','수하포 绣荷包','cn']};
let npCur=null;
function npShow(n){npCur=n;const e=$('nowPlay');if(!e)return;const d=n&&NP[n];if(!d||!S.music){e.classList.remove('on');if(!$('mSong').hidden)$('mSong').hidden=true;return}
 const ko=S.lang==='ko',org=d[2]==='cn'?'중국 민요':d[2]==='cd'?'중국에서 사랑받는 노래':'한국 민요',pl=BGM.playing();
 e.innerHTML=`<i aria-hidden="true">${pl?'♪':'❚❚'}</i><b>${esc(ko?d[1]:d[0])}</b><small>· ${esc(org)}</small>`;e.classList.add('on');e.classList.toggle('paused',!pl);
 e.setAttribute('aria-label',(ko?'곡 정보 보기: ':'Türkü bilgisi: ')+(ko?d[1]:d[0]));
 if(!$('mSong').hidden)renderSong()}
// türkü açıklamaları (kendi sözlerimizle)
const SONG_INFO={
 molihua:{ko:"중국에서 가장 널리 알려진 민요예요. 하얗고 향기로운 재스민꽃(茉莉花)을 꺾고 싶지만 꽃이 다칠까 망설이는 마음을 노래해요. 푸치니의 오페라 〈투란도트〉에도 이 가락이 나와요."},
 zizhudiao:{ko:"강남 지방의 옛 가락이에요. 자죽(紫竹)은 피리를 만드는 자줏빛 대나무예요. 맑고 경쾌해서 피리와 얼후로 자주 연주해요."},
 fengyang:{ko:"안후이성 봉양 지방의 민요예요. 화고(花鼓)는 꽃북, 곧 작은 북이에요. 북과 징을 치며 부르던 흥겨운 노래예요."},
 wuxijing:{ko:"장쑤성 무석(无锡)의 아름다운 풍경을 자랑하는 민요예요. 无锡景은 '무석의 경치'라는 뜻이에요."},
 mengjiangnu:{ko:"만리장성을 쌓으러 간 남편을 찾아 먼 길을 떠난 맹강녀의 전설을 노래해요. 만리장성 풍경과 함께 들어 보세요."},
 xiuhebao:{ko:"하포(荷包)는 허리에 차는 작은 주머니예요. 사랑하는 사람에게 줄 주머니에 수를 놓는 마음을 담은 민요예요."}};
const IC_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',IC_PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.3" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.3" fill="currentColor"/></svg>',
 IC_NEXT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6v12l8.5-6z" fill="currentColor"/><path d="M12 6v12l8.5-6z" fill="currentColor" opacity=".55"/></svg>';
function renderSong(){const n=npCur||BGM.cur(),d=NP[n],I=SONG_INFO[n];if(!d||!I)return;const ko=S.lang==='ko',songLang=d[2]==='ko'?'ko':'tr',pl=BGM.playing();
 $('sgNow').textContent=pl?(ko?'지금 나오는 곡':'Şu an çalıyor'):(ko?'일시정지됨':'Duraklatıldı');
 $('sgTitle').textContent=ko?d[1]:d[0];$('sgOrg').textContent=d[2]==='cn'?'중국 민요':d[2]==='cd'?'중국에서 사랑받는 노래':'한국 민요';
 $('sgDesc').textContent=ko?I.ko:I.tr;
 $('sgPlay').innerHTML=pl?IC_PAUSE:IC_PLAY;$('sgPlay').setAttribute('aria-label',pl?(ko?'일시정지':'Duraklat'):(ko?'재생':'Çal'));$('sgNext').innerHTML=IC_NEXT;$('sgNext').setAttribute('aria-label',ko?'다음 곡':'Sonraki türkü');

 $('sgClose').textContent=ko?'닫기':'Kapat'}
function openSong(){renderSong();$('mSong').hidden=false;$('mSong').querySelector('.box').scrollTop=0}
$('nowPlay').addEventListener('click',openSong);
$('sgPlay').onclick=()=>{BGM.toggle();renderSettings&&renderSettings();npShow(BGM.cur());renderSong()};
$('sgNext').onclick=()=>{BGM.skip();setTimeout(()=>{npShow(BGM.cur());renderSong()},500)};
$('sgClose').onclick=()=>{$('mSong').hidden=true};
$('mSong').addEventListener('click',e=>{if(e.target.id==='mSong')$('mSong').hidden=true});
// ---------- 덩이 응원 말풍선 ----------
const CHEERS=[["오늘도 한 걸음!", "Bugün de bir adım!"], ["HSK 합격을 응원해요! 加油!", "TOPIK'te başarılar dilerim!"], ["천천히 해도 괜찮아요.", "Yavaş gitmek de olur."], ["할 수 있어요!", "Yapabilirsin!"], ["꾸준함이 실력이에요.", "Düzenli çalışmak en büyük güç."], ["틀려도 괜찮아요. 다시 하면 돼요!", "Yanlış yapmak sorun değil, tekrar dene!"], ["오늘은 단어 10개, 어때요?", "Bugün 10 kelimeye ne dersin?"], ["시험 잘 볼 거예요!", "Sınavın çok iyi geçecek!"], ["어제보다 오늘 더 잘하고 있어요.", "Bugün dünden daha iyisin."], ["중국어 실력이 쑥쑥 자라고 있어요!", "Korecen hızla büyüyor!"], ["파이팅!", "Haydi, sen yaparsın!"], ["조금씩, 매일매일.", "Azar azar, her gün."], ["포기하지 마세요!", "Sakın pes etme!"], ["잠깐 쉬어도 괜찮아요.", "Biraz mola vermek de iyidir."], ["열심히 하는 모습이 멋져요!", "Bu kadar çalışman harika!"], ["시험 날까지 같이 가요!", "Sınav gününe kadar birlikteyiz!"], ["단어 하나가 모여 문장이 돼요.", "Kelimeler birleşip cümle olur."], ["오늘의 노력이 내일의 합격!", "Bugünün emeği, yarının başarısı!"], ["{N}도 같이 공부할게요!", "{N} de seninle çalışıyor!"], ["물 한 잔 마시고 시작해요!", "Bir bardak su iç, sonra başlayalım!"]];
const TAPS=[["히히, 간지러워요!", "Hihi, gıdıklanıyorum!", "laugh"], ["불렀어요?", "Beni mi çağırdın?", "jump"], ["같이 공부할까요?", "Birlikte çalışalım mı?", "bounce"], ["{N} 여기 있어요!", "{N} burada!", "wiggle"], ["오늘 기분 어때요?", "Bugün nasılsın?", "squish"], ["한 문제만 더 풀어요!", "Bir soru daha çözelim!", "excited"], ["우와, 반가워요!", "Vay, seni gördüğüme sevindim!", "spin"], ["공부할수록 저도 자라요!", "Sen çalıştıkça ben de büyüyorum!", "jump"], ["데굴데굴~ 구르기 보여 줄게요!", "Bak, sana takla atıyorum!", "roll"], ["제 빨간 리본 어때요? 예쁘죠?", "", "spin"]];
const M_ACTS=['jump','spin','wiggle','squish','bounce','roll','laugh','excited'];
let chLast=-1,tpLast=-1,chHide=null,mActT=null;
function mAct(a){const m=$('mascot');clearTimeout(mActT);m.className='mascot';void m.offsetWidth;m.className='mascot happy m-'+a;mActT=setTimeout(()=>m.className='mascot',a==='roll'?1300:1100)}
function cheerY(){const m=$('mascot'),hab=m.parentElement,hr=hab.getBoundingClientRect();
 try{const sv=m.querySelector('svg'),bb=sv.getBBox(),vb=sv.viewBox.baseVal,r=sv.getBoundingClientRect();
  if(vb&&vb.height){const k=Math.min(r.width/vb.width,r.height/vb.height),oy=(r.height-vb.height*k)/2;return Math.max(40,Math.round(hr.bottom-(r.top+oy+(bb.y-vb.y)*k)+18))}}catch(e){}
 return hab.clientHeight-m.offsetTop+4}
// 말풍선이 위로 잘리지 않게
function cheerB(){const c=$('cheer'),h=c.parentElement;return Math.max(40,Math.min(cheerY(),h.clientHeight-c.offsetHeight-8))}
const NM_INTRO=[["안녕! 내 이름은 {N}! 앞으로 잘 부탁해요!", "Merhaba! Benim adım {N}. Tanıştığıma çok sevindim!", "excited"], ["새 이름 {N}, 정말 마음에 들어요!", "Yeni adım {N}, çok beğendim!", "spin"], ["저는 {N}! 같이 쑥쑥 자라요!", "Ben {N}! Birlikte büyüyelim!", "jump"]],NM_TAP=[["저 {N} 여기 있어요!", "Ben {N}, buradayım!", "wiggle"], ["제 이름 기억하죠? {N}!", "Adımı hatırlıyor musun? {N}!", "bounce"], ["{N}도 오늘 열심히 자랄게요!", "{N} de bugün çok çalışıp büyüyecek!", "excited"]];
let nameIntro=false,played=false,wTimer=[];
// bir oyun bitince lobiye dönüşte: sulama + mutlu tepki + konuşma balonu
const WATER=[["시원하다~ 고마워요!", "Oh, ferahladım! Teşekkürler!"], ["물 맛있어요! 꿀꺽꿀꺽", "Su çok lezzetli! Lık lık…"], ["{N} 쑥쑥 자라는 중!", "{N} hızla büyüyor!"], ["오늘도 수고했어요!", "Bugün de çok emek verdin!"], ["한 판 더 할까요?", "Bir el daha oynayalım mı?"], ["덕분에 힘이 나요!", "Senin sayende güçlendim!"], ["온몸이 반짝반짝해졌어요!", "Her yerim pırıl pırıl oldu!"], ["정답 하나하나가 다 양분이에요!", "Her doğru cevap bana besin oldu!"], ["와, 키가 조금 큰 것 같아요!", "Vay, sanki biraz uzadım!"], ["물이 신선하네요~ 더 줄 수 있나요?", "Su çok taze~ Biraz daha verir misin?"]];let wLast=-1;
let wBekle=0,wSu=0;
function waterCheer(){
 const h=$('home'),m=$('mascot');if(!m||h.hidden||document.querySelector('.modal:not([hidden])')||!$('guide').hidden)return;
 const hab=m.parentElement,hr=hab.getBoundingClientRect(),mr=m.getBoundingClientRect();
 if(!mr.width||!hr.width){wBekle=Date.now();return} // başka sekmede (배우기·게임): Deongi görünmüyor, ana sekmeye geçince sula
 wBekle=0;wSu=Date.now();wTimer.forEach(clearTimeout);wTimer=[];SULA.dur();
 $('cheer').classList.remove('show');
 const cx=mr.left+mr.width/2-hr.left,top=hr.height-(cheerY()-18);
 SULA.basla(hab,cx,top);
 wTimer.push(setTimeout(()=>{try{BGM.sfx('su')}catch(e){}},560));
 wTimer.push(setTimeout(()=>{m.classList.add('happy');try{BGM.sfx('ok')}catch(e){}},1100));
 wTimer.push(setTimeout(()=>{let i;do i=Math.floor(Math.random()*WATER.length);while(i===wLast&&WATER.length>1);wLast=i;
  wSu=0;cheer(false,[WATER[i][0],WATER[i][1],Math.random()<.5?'excited':'jump']);hab.querySelectorAll('.wspark').forEach(e=>e.remove());
  const sp=document.createElement('div');sp.className='wspark';sp.style.left=(cx-60)+'px';sp.style.top=(top-10)+'px';sp.innerHTML='<i></i><i></i><i></i><i></i>';hab.append(sp);wTimer.push(setTimeout(()=>sp.remove(),1400))},2650));
}
function cheer(tap,line){
 if(!tap&&Date.now()-wSu<2900)return; // sulanırken balon çıkmasın
 if(tap)wSu=0;
 const b=$('cheer'),h=$('home'),m=$('mascot');if(!b||h.hidden||(typeof HTAB!=='undefined'&&HTAB!=='home')||document.querySelector('.modal:not([hidden])')||!$('guide').hidden)return;
 let ko,tr,act;
 if(tap){let i;do i=Math.floor(Math.random()*TAPS.length);while(i===tpLast&&TAPS.length>1);tpLast=i;[ko,tr,act]=TAPS[i]}
 else{let i;do i=Math.floor(Math.random()*CHEERS.length);while(i===chLast&&CHEERS.length>1);chLast=i;[ko,tr]=CHEERS[i];act=M_ACTS[Math.floor(Math.random()*M_ACTS.length)]}
 if(nameIntro&&S.name){nameIntro=false;[ko,tr,act]=NM_INTRO[Math.floor(Math.random()*NM_INTRO.length)]}
 else if(tap&&S.name&&Math.random()<.35)[ko,tr,act]=NM_TAP[Math.floor(Math.random()*NM_TAP.length)];
 if(!tap&&!line&&!seaSaid&&SEA_SAY[seaDone]){seaSaid=true;line=SEA_SAY[seaDone]}
 if(!tap&&!line)line=HAVA.soz();
 if(line)[ko,tr,act]=line;
 let inv=false,invH=false;if(!tap&&!line&&dqInviteOn()){inv=true;[ko,tr,act]=['오늘의 문제 풀고 공부 시작해 봐요~','Günün sorusunu çöz, sonra derse başlayalım!','excited']}
 else if(!tap&&!line&&hmInviteOn()){inv=invH=true;[ko,tr,act]=['풍선이 날 기다려! 오늘의 풍선 탄 덩이 할래?','Balonlar beni bekliyor! Bugünün Deongi oyununu oynayalım mı?','excited']}
 ko=ko.split('{N}').join(PN());tr=tr.split('{N}').join(PN());
 b.innerHTML=`<b>${esc(ko)}</b>`+(S.lang==='ko'?'':`<small>${esc(tr)}</small>`)+(inv?`<span class="dqgo">${invH?'🎈':'📜'} ${L2('Dokun, başla','눌러서 시작')} ›</span>`:'');b.classList.toggle('dq',inv);b.classList.toggle('hm',invH);
 b.style.bottom=cheerB()+'px';requestAnimationFrame(()=>{b.style.bottom=cheerB()+'px'});
 b.classList.remove('show');void b.offsetWidth;b.classList.add('show');mAct(act);
 clearTimeout(chHide);chHide=setTimeout(()=>b.classList.remove('show'),inv?9500:6000);
}
$('cheer').addEventListener('click',e=>{e.stopPropagation();const c=$('cheer');if(c.classList.contains('hm')&&!hmDone()){c.classList.remove('show','dq','hm');hmEnter($('cheer'));return}if(c.classList.contains('dq')&&!dqDone()){c.classList.remove('show','dq');openScroll();return}cheer(true)});
setInterval(()=>{if(!document.hidden&&!$('cheer').classList.contains('show'))cheer()},10000);
window.addEventListener('resize',()=>{const c=$('cheer');if(c&&c.classList.contains('show'))requestAnimationFrame(()=>{c.style.bottom=cheerB()+'px'})});

// ---------- isim etiketi + isim değiştirme ----------
function renderNameTag(){const b=$('nameTag');if(!b)return;$('cName').textContent=PN();b.classList.toggle('new',!S.named);$('ntHint').textContent=t('nmHint');b.setAttribute('aria-label',t('nmEdit')+': '+PN())}
function openName(){const m=$('mName');m.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));$('nmIn').value=S.name;$('nmIn').placeholder='덩이';$('nmArt').innerHTML=art();
 $('cheer').classList.remove('show');m.hidden=false;setTimeout(()=>{try{$('nmIn').focus({preventScroll:true})}catch(e){}},80)}
function saveName(){const n=$('nmIn').value.trim().slice(0,14),changed=n!==S.name;S.name=n;S.named=true;save();$('mName').hidden=true;renderHome();
 if(changed)nameIntro=!!n;setTimeout(()=>cheer(),350)}
$('nmOk').onclick=saveName;$('nmNo').onclick=()=>{$('mName').hidden=true};
$('nmIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();saveName()}});
$('mName').addEventListener('click',e=>{if(e.target.id==='mName')$('mName').hidden=true});
// ---------- hoş geldin ----------
$('bMsg').onclick=()=>{renderNotices();$('mWel').hidden=false;markNotices()};
$('bWel').onclick=()=>{$('mWel').hidden=true;renderHome();setTimeout(()=>cheer(),400)};

// ---------- ses (kadın sesi öncelikli) ----------
let voice=null,KOV=[],maleReal=null;
const RATES=[[.4,'rSlow2'],[.65,'rSlow'],[1,'rNorm']];
if(!RATES.some(([r])=>r===S.rate))S.rate=S.rate<.6?.4:S.rate<.8?.65:1;
// doğal/kaliteli sesler önce (Windows'taki eski Microsoft Heami sesi robotik ve garip duyulur)
const GOODV=/google|online|natural|premium|enhanced|neural/i;
const FEMALE=/ting-?ting|婷婷|xiaoxiao|晓晓|xiaoyi|huihui|yaoyao|lili|shasha|yue|female|普通话|google/i;
const MALE=/kangkang|yunxi|yunyang|yunjian|li-?mu|\bbo\b|\bhan\b|\bmale\b|남성/i;
function pickVoice(){try{if(((window.SITE_CONFIG&&SITE_CONFIG.aiVoice)||'')&&S.voice&&!/^az:/.test(S.voice))S.voice='';// eski ses seçenekleri kaldırıldı
 const ZV=speechSynthesis.getVoices().filter(v=>/^(zh|cmn)/i.test(v.lang)&&!/HK|yue|cantonese/i.test(v.lang+v.name)),CNV=ZV.filter(v=>/CN|Hans/i.test(v.lang)||/^(zh|cmn)$/i.test(v.lang));KOV=CNV.length?CNV:ZV;
 maleReal=KOV.find(v=>MALE.test(v.name))||null;
 const fem=KOV.find(v=>GOODV.test(v.name+' '+v.voiceURI)&&!MALE.test(v.name))||KOV.find(v=>FEMALE.test(v.name))||KOV.find(v=>!MALE.test(v.name))||KOV[0]||null;
 voice=S.voice==='male'?(maleReal||fem):(S.voice&&KOV.find(v=>v.voiceURI===S.voice||v.name===S.voice))||fem}catch(e){}
 if($('mSet')&&!$('mSet').hidden)renderVoices()}
function voiceLabel(v){let n=v.name.replace(/^Microsoft\s+/,'').replace(/\s*\(.*?\)\s*/g,' ').replace(/Online|Natural/g,'').replace(/\s*-\s*Chinese.*$/i,'').replace(/\s+/g,' ').trim();
 if(/google/i.test(v.name))n='Google 普通话 (Chrome)';
 if(/premium/i.test(v.voiceURI+v.name))n+=' · '+t('vHQ2');else if(/enhanced/i.test(v.voiceURI+v.name))n+=' · '+t('vHQ');
 return n+(v.localService===false&&!/google/i.test(v.name)?' · '+t('vOnline'):'')}
function renderVoices(){const sel=$('voiceSel');if(!sel)return;
 const seen=new Set(),vs=[...KOV].sort((a,b)=>(/google/i.test(b.name)-/google/i.test(a.name))).filter(v=>{const k=voiceLabel(v);if(seen.has(k))return false;seen.add(k);return true});
 if(AZ.ready){sel.innerHTML=AZV.map(v=>`<option value="${v[0]}">${v[1]} · ${v[2]}</option>`).join('');sel.value=AZ.cur();return}
 sel.innerHTML=`<option value="">${esc(t('vAuto'))}</option><option value="low1">${esc(t('vLow1'))}</option><option value="low2">${esc(t('vLow2'))}</option>`+(maleReal?`<option value="male">${esc(t('vMale'))}</option>`:'')+`<option value="gt">${esc(t('vGT'))}</option>`
  +vs.map(v=>`<option value="${esc(v.voiceURI)}">${esc(voiceLabel(v))}</option>`).join('');
 if(S.voice==='male'&&!maleReal)S.voice='low2';
 sel.value=(['gt','low1','low2'].includes(S.voice)||(S.voice==='male'&&maleReal)||vs.some(v=>v.voiceURI===S.voice))?S.voice:''}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice;setTimeout(pickVoice,800)}catch(e){}
// Google Çeviri sesi (internet gerekir; olmazsa cihaz sesine döner)
const GTA=new Audio();GTA.preload='auto';try{GTA.referrerPolicy='no-referrer';GTA.crossOrigin=null}catch(e){}
let gtUnlocked=false;
// Google ses önbelleği: sıradaki sesleri önceden indir, dokununca hemen çal
const GTC=new Map();let GTcur=GTA;
const gtSrc=t=>'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q='+encodeURIComponent(String(t).slice(0,190));
// otomatik modda yalnızca eski/robotik bir Korece ses varsa (ör. Windows Heami) Google sesini kullan
// Windows'ta otomatik mod: Chrome'un çevrimiçi sesi bazen takılıp İngilizce sese düşer → doğrudan Google ses dosyası (daha kararlı)
function weakAuto(){try{return !S.voice&&/Windows/i.test(navigator.userAgent)}catch(e){return false}}
function noKoVoice(){try{return speechSynthesis.getVoices().length>0&&!KOV.length||!('speechSynthesis' in window)}catch(e){return true}}
function gtPre(list,max){try{if(AZ.on()){AZ.pre(list,max);return}if((S.voice!=='gt'&&!noKoVoice()&&!weakAuto())||navigator.onLine===false)return;
 [...new Set((list||[]).filter(Boolean).map(String))].slice(0,max||14).forEach((t,i)=>{const src=gtSrc(t);if(GTC.has(src)){const a=GTC.get(src);GTC.delete(src);GTC.set(src,a);return}
  const a=new Audio();a.preload='auto';try{a.referrerPolicy='no-referrer'}catch(e){}GTC.set(src,a);setTimeout(()=>{if(GTC.get(src)!==a||a.src)return;a.src=src;try{a.load()}catch(e){}},i*140);
  while(GTC.size>90){const k=GTC.keys().next().value,o=GTC.get(k);if(o===GTcur)break;GTC.delete(k);try{o.removeAttribute('src');o.load()}catch(e){}}})}catch(e){}}
const SILENT=(()=>{const n=800,b=new ArrayBuffer(44+n),d=new DataView(b),w=(o,t)=>{for(let k=0;k<t.length;k++)d.setUint8(o+k,t.charCodeAt(k))};
 w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);for(let k=0;k<n;k++)d.setUint8(44+k,128);
 return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))})();
document.addEventListener('pointerdown',()=>{if(gtUnlocked)return;gtUnlocked=true;
 try{GTA.src=SILENT;GTA.play().catch(()=>{})}catch(e){}
 try{if(!GDA.src||GDA.src===location.href){GDA.src=SILENT;GDA.play().catch(()=>{})}}catch(e){}},{capture:true});
// iOS ses motorunu önceden ısıt: ilk dokunuşta sessiz kısa okuma (ilk kelimede gecikme olmasın)
let ttsWarm=false;function ttsWarmUp(){if(ttsWarm)return;ttsWarm=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='zh-CN';if(voice)u.voice=voice;speechSynthesis.speak(u)}catch(e){}}
document.addEventListener('pointerdown',()=>ttsWarmUp(),{capture:true,once:true});
// 아이폰은 손을 뗀 뒤(click)의 말하기만 허락으로 침: 첫 click 에서 한 번 더 열어 두어야 자동으로 나오는 기기 목소리가 막히지 않음
if(IOSA)document.addEventListener('click',()=>{try{if(GTA.paused&&(!GTA.src||GTA.src===location.href||GTA.src===SILENT)){GTA.src=SILENT;GTA.play().catch(()=>{})}}catch(e){}
 try{if(speechSynthesis.speaking||speechSynthesis.pending)return;ttsWarm=false;ttsWarmUp()}catch(e){}},{capture:true,once:true});
// basılan hoparlör düğmesi: ses bitene kadar dalgalar oynar
let sayBtn=null,sayPoll=null;
function sayOn(btn){if(sayBtn)sayBtn.classList.remove('on');sayBtn=btn;btn.classList.add('on');clearInterval(sayPoll);const t0=performance.now();
 sayPoll=setInterval(()=>{const el=performance.now()-t0;if(el>8000||(el>700&&!voiceBusy())){clearInterval(sayPoll);btn.classList.remove('on');if(sayBtn===btn)sayBtn=null}},150)}
document.addEventListener('click',e=>{const b=e.target.closest('.say,.hbigsay,.haud,.hmR');if(b&&!b.disabled)sayOn(b)},true);
let ttsT=null;function ttsWait(on){clearTimeout(ttsT);document.body.classList.toggle('tts-wait',on);if(on)ttsT=setTimeout(()=>document.body.classList.remove('tts-wait'),2500)}
function speakDevice(text,male,noGT){
 const busy=speechSynthesis.speaking||speechSynthesis.pending;if(busy)speechSynthesis.cancel();try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';
 const v=male?(maleReal||voice):voice;if(v)u.voice=v;
 const r=+S.rate||1;u.rate=r;
 u.pitch=male?(maleReal?1:.65):S.voice==='low1'?.8:S.voice==='low2'?.62:(v&&FEMALE.test(v.name)||S.voice)?1:1.15;
 window.__utt=u;BGM.duck(true);ttsWait(true);let started=false;u.onstart=()=>{started=true;ttsWait(false)};
 // cihaz sesi hiç başlamazsa (ör. Korece ses verisi yüklü değil) Google sesine geç
 setTimeout(()=>{if(noGT||started||window.__utt!==u||navigator.onLine===false)return;try{speechSynthesis.cancel()}catch(e){}window.__utt=null;ttsWait(false);try{if(AZ.ready)AZ.say(String(text));else speakGT(text)}catch(e){}},1800);u.onend=u.onerror=()=>{if(window.__utt===u)window.__utt=null;ttsWait(false);BGM.duck(false)};
 if(busy)setTimeout(()=>{if(window.__utt===u)speechSynthesis.speak(u)},IOSA?150:60);else speechSynthesis.speak(u);
 // 기기 목소리가 시작되지 않으면(온라인 목소리가 멈춘 때) 기기에 든 다른 목소리로 한 번 더
 if(noGT)setTimeout(()=>{if(started||window.__utt!==u)return;const y=KOV.find(k=>k.localService&&k!==u.voice&&!MALE.test(k.name))||u.voice,w=new SpeechSynthesisUtterance(text);u.onend=u.onerror=null;w.lang='zh-CN';if(y)w.voice=y;w.rate=r;w.onstart=()=>{started=true;ttsWait(false)};w.onend=w.onerror=()=>{if(window.__utt===w)window.__utt=null;ttsWait(false);BGM.duck(false)};try{speechSynthesis.cancel()}catch(e){}window.__utt=w;setTimeout(()=>{if(window.__utt===w)speechSynthesis.speak(w)},120)},1500)}
function speakGT(text){
 try{if(speechSynthesis.speaking)speechSynthesis.cancel()}catch(e){}
 const src=gtSrc(text),r=+S.rate||1;let done=false;
 const fail=()=>{if(done)return;done=true;BGM.duck(false);if(noKoVoice())return;try{speakDevice(text,false)}catch(e){}};
 const playOn=(a,onFail)=>{GTcur=a;a.onended=()=>{done=true;BGM.duck(false)};a.onerror=onFail;
  try{a.preservesPitch=true;a.playbackRate=Math.max(.35,r)}catch(e){}try{a.currentTime=0}catch(e){}
  BGM.duck(true);const p=a.play();if(p&&p.catch)p.catch(onFail)};
 const pre=GTC.get(src);
 // önceden indirilmiş ses varsa onu çal (iOS engellerse normal yola dön)
 if(pre&&pre.readyState>=2&&!pre.error){playOn(pre,()=>{if(done)return;pre.onerror=null;GTA.src=src;playOn(GTA,fail)});return}
 if(GTA.src!==src||GTA.readyState<2)GTA.src=src;playOn(GTA,fail)}
// ---------- AI sesleri (önceden üretilmiş Azure mp3'leri): 선희 · 지민 · 인준 ----------
// config.js → aiVoice adresi boşsa seçenekler görünmez. Dosya yapısı: {adres}/{ses}/{00-ff}.bin + .json ({metin:[başlangıç,uzunluk]})
// Adreste /audio/ geçmeli: sw.js bu yolu atlar (Range isteği bozulmasın).
const AZV=[['az:xiaoxiao','샤오샤오 晓晓','여자 선생님'],['az:yunxi','윈시 云希','남자 선생님'],['az:xiaoyi','샤오이 晓伊','밝은 여자'],['az:xiaoshuang','샤오솽 晓双','어린이'],['az:yunjian','윈젠 云健','힘 있는 남자']];
const APPLE=IOSA||/Macintosh/.test(navigator.userAgent);
// tam paket sesleri: şifreli (p/a/<ses>/<hash>.j|.b), kuponla açılan anahtarla çözülür
const PAZ=new Map();
async function premAudio(v,h,t){if(!window.PREM||!window.PREM_K)return null;const sub=crypto.subtle;
 const dec=async u=>{const r=await fetch(u);if(!r.ok)throw 0;const x=new Uint8Array(await r.arrayBuffer());const k=await sub.importKey('raw',Uint8Array.from(atob(PREM_K),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);return sub.decrypt({name:'AES-GCM',iv:x.slice(0,12)},k,x.slice(12))};
 const ck=v+'/'+h;if(!PAZ.has(ck)){const q=dec('p/a/'+ck+'.j').then(b=>JSON.parse(new TextDecoder().decode(b)));PAZ.set(ck,q);q.catch(()=>PAZ.delete(ck))}
 let ix;try{ix=await PAZ.get(ck)}catch(e){return null}if(!ix||!Object.prototype.hasOwnProperty.call(ix,t))return null;
 const bk=ck+'.b';if(!PAZ.has(bk)){const q=dec('p/a/'+bk);PAZ.set(bk,q);q.catch(()=>PAZ.delete(bk));while(PAZ.size>40)PAZ.delete(PAZ.keys().next().value)}
 let buf;try{buf=await PAZ.get(bk)}catch(e){return null}const[o,n]=ix[t];return new Blob([buf.slice(o,o+n)],{type:'audio/mpeg'})}
const CLOUD_URL='./cloud.js?v=425';
const AZ=(()=>{const base=((window.SITE_CONFIG&&SITE_CONFIG.aiVoice)||'').replace(/\/$/,''),IX=new Map(),BL=new Map();let id=0,url='',pd=0;
 // seçilen ses; seçilmemişse Apple cihazlarda Apple'ın Korece sesi (''), diğerlerinde 선희
 const cur=()=>!base?'':AZV.some(v=>v[0]===S.voice)?S.voice:AZV[0][0],on=()=>!!cur();
 const hash=t=>{let x=2166136261;for(let i=0;i<t.length;i++)x=Math.imul(x^t.charCodeAt(i),16777619)>>>0;return((x^(x>>>8)^(x>>>16)^(x>>>24))&255).toString(16).padStart(2,'0')};
 const idx=p=>{if(!IX.has(p)){const q=fetch(p+'.json').then(r=>{if(r.status===404)return{};if(!r.ok)throw 0;return r.json()});IX.set(p,q);q.catch(()=>IX.delete(p))}return IX.get(p)};
 // ek ses paketleri (yeni eklenen cümleler): SITE_CONFIG.aiVoiceAdd = ['audio/x1', …]
 const adds=((window.SITE_CONFIG&&SITE_CONFIG.aiVoiceAdd)||[]).map(x=>x.replace(/\/$/,''));
 // 공용 음성: 목소리마다 index.json(번호·길이) + 12개씩 묶은 .bin
 const SH=((window.SITE_CONFIG&&SITE_CONFIG.aiVoiceShared)||'').replace(/\/$/,''),BK=new Map();
 const kitap=v=>{if(!BK.has(v)){const q=fetch(SH+'/'+v+'/index.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const m=new Map();let i=0;j.packs.forEach((n,no)=>{for(let k=0,at=0;k<n;k++,i++){const l=parseInt(j.lens.substr(i*4,4),36);m.set(j.ids.substr(i*10,10),[no,at,l]);at+=l}});return m});BK.set(v,q);q.catch(()=>BK.delete(v))}return BK.get(v)};
 const no=t=>{t=String(t).normalize('NFC');const k=t.replace(/[^0-9A-Za-z\u3400-\u9fff]/g,'')+(/[?？]\s*[”’」』"']*\s*$/.test(t)?'?':'');let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<k.length;i++){const c=k.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(a>>>0).toString(16).padStart(8,'0')+(b&255).toString(16).padStart(2,'0')};
 async function ortak(v,t){if(!SH)return null;const w=(await kitap(v)).get(no(t));if(!w)return null;const r=await fetch(SH+'/'+v+'/'+w[0]+'.bin',{headers:{Range:`bytes=${w[1]}-${w[1]+w[2]-1}`}});if(!r.ok)return null;let b=await r.arrayBuffer();if(r.status!==206)b=b.slice(w[1],w[1]+w[2]);return b.byteLength===w[2]?new Blob([b],{type:'audio/mpeg'}):null}
 async function load(v,t){let p=base+'/'+v.slice(3)+'/'+hash(t),key=p+'.bin?t='+encodeURIComponent(t);let c=null;
  try{c=await caches.open('deongi-cn-voice-1');const m=await c.match(key);if(m)return await m.blob()}catch(e){}
  for(const bs of [base].concat(adds))idx(bs+'/'+v.slice(3)+'/'+hash(t)).catch(()=>{});// 한꺼번에 찾아 기다리는 시간을 줄임
  let ix=null;for(const bs of [base,'*'].concat(adds)){if(bs==='*'){const pb=/^.！$/.test(t)?null:await ortak(v.slice(3),t).catch(()=>null);if(pb){try{if(c)await c.put(key,new Response(pb))}catch(e){}return pb}continue}const pp=bs+'/'+v.slice(3)+'/'+hash(t);let j=null;try{j=await idx(pp)}catch(e){}if(j&&Object.prototype.hasOwnProperty.call(j,t)){p=pp;ix=j;break}}if(!ix){const tb=((window.SITE_CONFIG&&SITE_CONFIG.aiVoiceTemp)||'');if(tb)try{const pp=tb+'/'+hash(t),j=await idx(pp);if(Object.prototype.hasOwnProperty.call(j,t)){const[o,n]=j[t],r=await fetch(pp+'.bin',{headers:{Range:`bytes=${o}-${o+n-1}`}});if(r.ok){let b=await r.arrayBuffer();if(r.status!==206)b=b.slice(o,o+n);if(b.byteLength===n)return new Blob([b],{type:'audio/mpeg'})}}}catch(e){}
   const pb=await premAudio(v.slice(3),hash(t),t);if(pb){try{if(c)await c.put(key,new Response(pb))}catch(e){}return pb}throw 0}const[o,n]=ix[t],r=await fetch(p+'.bin',{headers:{Range:`bytes=${o}-${o+n-1}`}});if(!r.ok)throw 0;
  let b=await r.arrayBuffer();if(r.status!==206)b=b.slice(o,o+n);if(b.byteLength!==n)throw 0;b=new Blob([b],{type:'audio/mpeg'});
  try{if(c)await c.put(key,new Response(b))}catch(e){}return b}
 const get=t=>{const v=cur()||AZV[0][0],k=v+'|'+t;if(!BL.has(k)){const q=load(v,t);BL.set(k,q);q.catch(()=>BL.delete(k));while(BL.size>120)BL.delete(BL.keys().next().value)}return BL.get(k)};
 // ses yoksa ya da internet yoksa telefonun kendi sesi okur
 function say(t){const me=pd=++id;try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}window.__utt=null;
  const fail=()=>{if(me!==id)return;id++;BGM.duck(false);ttsWait(false);try{speakDevice(t,false,true)}catch(e){}};
  ttsWait(true);const late=setTimeout(fail,5000);
  get(t).then(b=>{clearTimeout(late);if(me!==id)return;pd=0;ttsWait(false);if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);GTcur=GTA;
   GTA.onended=()=>BGM.duck(false);GTA.onerror=fail;GTA.src=url;try{GTA.preservesPitch=true;GTA.playbackRate=Math.max(.35,(+S.rate||1)*(/~$/.test(t)?1:window.SESY||1))}catch(e){}
   BGM.duck(true);const p=GTA.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='AbortError')return;fail()})}).catch(()=>{clearTimeout(late);fail()})}
 return{on,cur,say,get,wait:()=>pd>0&&pd===id,ready:!!base,stop:()=>{id++},pre:(l,m)=>{if(navigator.onLine!==false)[...new Set((l||[]).filter(Boolean).map(String))].slice(0,m||14).forEach(t=>get(t).catch(()=>{}))}}})();
function speak(text,force){window.SESY=1;
 if(!S.auto&&!force)return;lastSpeak=performance.now();
 try{try{GTA.pause();if(GTcur!==GTA)GTcur.pause()}catch(e){}
  AZ.stop();if(AZ.on()){AZ.say(String(text));return}
  // cihazda Korece ses yoksa (ör. Windows'ta Firefox) yabancı ses Hangıl'ı garip okur → Google sesine geç
  if((S.voice==='gt'||noKoVoice()||weakAuto())&&navigator.onLine!==false)speakGT(text);else speakDevice(text,S.voice==='male')}catch(e){}
}


// ---------- Duyurular / 공지: hata çözümleri ve haberler (yenisini EN ÜSTE ekle) ----------
// tag: 'fix' (hata çözümü) | 'news' (haber); only: bu kullanıcıya özel göster (ör. Samsung)
const IS_SAMSUNG=/SamsungBrowser/i.test(navigator.userAgent||'');
const NOTICES=[
 {id:'cn-10',date:'2026-12-30',tag:'news',ko:{t:'HSK와 TSC 탭이 한눈에 보여요!',b:'<p>위쪽에 <b>일정 및 소개 · 단어 · 부분별 연습 · 모의시험</b> 네 칸이 생겼어요. 2027년 시험 날짜와 남은 날, 어떤 시험이고 어디에 쓰는지 보고 차근차근 준비해요.</p><p>TSC <b>단어</b> 칸에는 답안에 나오는 짝꿍 표현을 모았어요. 눌러 듣고 덩어리째 따라 말해요.</p>'}},
 {id:'cn-9',date:'2026-12-30',tag:'news',ko:{t:'TSC 4부에 학생용 답안이 생겼어요!',b:'<p>TSC 4부 답안 화면에서 <b>초·중·고 학생용</b>과 <b>성인용</b>을 골라요. 학교, 친구, 방학, 용돈 이야기로 쓴 답안이라 내 이야기로 바꿔 말하기 쉬워요.</p><p>한 번 고르면 다음 문제에도 그대로 이어져요. 50문제 모두 <b>기본에 충실</b>과 <b>점수 좀 더 받기</b> 답안이 있어요.</p>'}},
 {id:'cn-8',date:'2026-12-30',tag:'news',ko:{t:'성조 표기법과 발음 사전이 생겼어요!',b:'<p>아래쪽 <b>배우기</b> 탭에서 만나요. <b>성조 표기법</b>은 부호가 앉는 자리를 그림 한 장으로 보여 줘요.</p><p><b>발음 사전</b>에는 得, 着, 还처럼 소리가 여러 개인 글자 25개가 있어요. 표현을 눌러 듣고, 짧은 게임으로 입에 붙여요. 틀린 글자는 뒤에서 또 만나요.</p>'}},
 {id:'cn-7',date:'2026-12-30',tag:'news',ko:{t:'HSK 4급 시험 연습이 열렸어요!',b:'<p>아래쪽 <b>HSK</b> 탭에서 <b>4급</b>을 골라요. 듣기, 독해, 쓰기, 말하기를 <b>부분별로</b> 연습하면 바로 풀이가 나와요.</p><p>준비가 되면 <b>모의시험 두 회</b>를 시험과 같은 시간으로 풀어 봐요. 틀린 문제는 ‘다시 만날 문제’에 모여서, 익숙해질 때까지 또 만나요.</p>'}},
 {id:'cn-6',date:'2026-12-30',tag:'news',ko:{t:'TSC 모의시험 다섯 회가 열렸어요!',b:'<p>아래쪽 <b>TSC</b> 탭 맨 아래에서 <b>1회부터 5회</b>까지 골라요. 지금은 1~4부 열여덟 문제를 시험과 같은 차례와 시간으로 말해요.</p><p>중간에 멈춰도 괜찮아요. 다음에 이어서 하고, 끝나면 내 목소리와 답안을 견주어 봐요. 1·2회의 5~7부는 유료로 준비하고 있어요.</p>'}},
 {id:'cn-5',date:'2026-12-30',tag:'news',ko:{t:'TSC 무료 문제가 144개로 늘었어요!',b:'<p>2부 40문제, 3부와 4부는 50문제씩이에요. 새 그림도 가득해요.</p><p>질문은 <b>소리만</b> 먼저 들려요. 막히면 <b>글자 보기</b>를 눌러요. 헷갈린 문제는 <b>다시 도전</b>에 모아 두었다가 또 만나요.</p>'}},
 {id:'cn-4',date:'2026-12-30',tag:'news',ko:{t:'아래쪽 탭이 새로워졌어요',b:'<p><b>홈 · 배우기 · HSK · TSC · 게임</b>으로 나누었어요. 병음은 배우기에서, 급수별 단어와 시험 연습은 HSK와 TSC에서 만나요.</p><p>진도표, 공지, 설정이 있는 메뉴는 <b>오른쪽 위 단추</b>로 옮겼어요. HSK 듣기, 독해, 쓰기, 말하기는 준비하고 있어요. 곧 만나요!</p>'}},
 {id:'cn-3',date:'2026-12-29',tag:'news',ko:{t:'TSC 말하기 연습이 열렸어요!',b:'<p>아래쪽 <b>TSC</b> 탭에서 1~4부를 무료로 연습해요. 질문을 듣고 말한 다음, 내 목소리와 답안을 바로 들어 봐요.</p><p>틀려도 괜찮아요. 헷갈린 문제는 <b>다시 만날 문제</b>에서 또 만나요. 5~7부는 준비하고 있어요.</p>'}},
 {id:'cn-2',date:'2026-12-29',tag:'news',ko:{t:'병음과 성조 코스가 열렸어요!',b:'<p>소리 기차, 입속 지도, 성조 피라미드까지 <b>열네 걸음</b>. 움직이는 그림으로 만나고 짧은 게임으로 입에 붙여요. 처음 화면의 <b>병음과 성조</b>에서 시작해 보세요.</p>'}},
 {id:'cn-1',date:'2026-12-29',tag:'news',ko:{t:'덩이가 북경에 도착했어요!',b:'<p>한국에서 날아온 덩이와 함께 중국어를 배워요. 지금은 <b>HSK 1~5급 단어 3,600개</b>와 짝꿍어휘, 게임 네 가지가 있어요.</p><p><b>문법과 쓰기</b>는 준비하고 있어요. 단어가 틀렸거나 필요한 기능이 있으면 언제든 알려 주세요!</p>'}}
];
function ntcSeen(){return S.ntcSeen||(S.ntcSeen=[])}
function renderNotices(){try{const ko=S.lang==='ko',seen=ntcSeen(),list=NOTICES.filter(n=>!n.only||n.only());
 const unread=list.some(n=>!seen.includes(n.id));$('bMsg').classList.toggle('dot',unread);
 $('ntc').hidden=!list.length;if(!list.length)return;
 $('ntc').innerHTML=`<h3>📢 ${ko?'공지':'Duyurular'}</h3><div class="nl">${list.map((n,i)=>{const L=n[ko?'ko':'tr']||n.tr,open=(n.hot&&n.hot())||(!seen.includes(n.id)&&i===0);
  return `<details${open?' open':''}><summary>${seen.includes(n.id)?'':'<i class="new"></i>'}<span class="tg${n.tag==='fix'?' fix':''}">${n.tag==='fix'?(ko?'해결법':'Çözüm'):(ko?'소식':'Haber')}</span><span>${esc(L.t)}</span></summary><span class="nd">${n.date}</span><div class="nb">${L.b}</div></details>`}).join('')}</div>`}catch(e){}}
function markNotices(){const seen=ntcSeen();let ch=false;NOTICES.filter(n=>!n.only||n.only()).forEach(n=>{if(!seen.includes(n.id)){seen.push(n.id);ch=true}});if(ch)save();$('bMsg').classList.remove('dot')}

// ---------- uygulama içi tarayıcı → Chrome ----------
const URL0='https://jindam1799.github.io/deongi_chinese_ko/';
const ua=navigator.userAgent||'';
const inApp=/KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER|DaumApps|everytimeApp|Twitter|Snapchat|TikTok|musical_ly|WhatsApp|Telegram|; wv\)/i.test(ua);
const isAndroid=/Android/i.test(ua),isIOS=/iPhone|iPad|iPod/i.test(ua);
const bare=URL0.replace(/^https?:\/\//,'');
$('openChrome').href=/KAKAOTALK/i.test(ua)?'kakaotalk://web/openExternal?url='+encodeURIComponent(URL0)
 :isAndroid?'intent://'+bare+'#Intent;scheme=https;package=com.android.chrome;end'
 :isIOS?'googlechromes://'+bare:URL0;
// Uygulama içi tarayıcıdan (KakaoTalk, Instagram…) otomatik olarak Chrome'a geç (bir kez)
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(inApp&&!standalone&&(isAndroid||/KAKAOTALK/i.test(ua))){
 let tried=false;try{tried=sessionStorage.getItem('toChrome')==='1';sessionStorage.setItem('toChrome','1')}catch(e){}
 if(!tried)setTimeout(()=>{location.href=$('openChrome').href},300);
}
// Samsung Internet (web, yüklü uygulama değil): yeni gelen kullanıcıyı bir kez Chrome'a geçir (zorunlu karanlık mod uygulanmasın).
// Kaydı olan kullanıcı geçirilmez (tarayıcı değişince kayıt görünmez); meydan okuma bağlantısıyla gelen de geçirilmez.
{const fresh=!S.xp&&(S.level||1)<=1&&!Object.keys(S.mem||{}).length;
 if(IS_SAMSUNG&&isAndroid&&!standalone&&!inApp&&fresh&&!/^#c/.test(location.hash)){
  let tried=false;try{tried=sessionStorage.getItem('toChromeS')==='1';sessionStorage.setItem('toChromeS','1')}catch(e){}
  if(!tried)setTimeout(()=>{location.href='intent://'+bare+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(URL0)+';end'},400)}}
// Google Play çubuğu: Android'de uygulama yerine web'den (Chrome vb.) açanlara Play Store bağlantısı.
// Yüklü uygulamada (TWA), ana ekran sürümünde ve uygulama içi tarayıcıda görünmez. Yayından önce kapalı:
// config.js → playLive:true yapılınca açılır. Denemek için adresin sonuna ?play=1 eklenebilir.
{const PLAY_ID='com.jindamlab.deongi',live=!!(window.SITE_CONFIG&&SITE_CONFIG.playLive),force=/[?&]play=1/.test(location.search);
 let twa=false,hide=0;try{if(/^android-app:\/\//.test(document.referrer))sessionStorage.setItem('twa','1');twa=sessionStorage.getItem('twa')==='1';hide=+localStorage.getItem('cnPlayBar')||0}catch(e){}
 if(isAndroid&&!standalone&&!twa&&!inApp&&(live||force)&&(force||Date.now()>hide)){
  const ko=S.lang==='ko',bar=document.createElement('div');bar.className='playbar';bar.setAttribute('translate','no');
  bar.innerHTML=`<img src="icons/icon-192.png?v=5" alt=""><div class="pbt"><b>${ko?'덩이 앱이 나왔어요!':'Deongi uygulaması çıktı!'}</b></div><a class="pbgo" href="https://play.google.com/store/apps/details?id=${PLAY_ID}&referrer=utm_source%3Dweb_bar" target="_blank" rel="noopener">▶ Google Play</a><button class="pbx" type="button" aria-label="${ko?'닫기':'Kapat'}">✕</button>`;
  // yalnızca giriş ekranında (ana sayfa düğmelerini kapatmasın); dokunuş giriş ekranını kapatmasın
  const host=$('intro');if(host&&!host.hidden){host.appendChild(bar);bar.addEventListener('click',e=>e.stopPropagation());requestAnimationFrame(()=>bar.classList.add('on'))}
  bar.querySelector('.pbx').onclick=()=>{bar.classList.remove('on');setTimeout(()=>bar.remove(),300);try{localStorage.setItem('cnPlayBar',String(Date.now()+7*864e5))}catch(e){}};
 }}
// Resmî olmayan kopya uyarısı (복제 사이트 경고)
{const okHost=['jindam1799.github.io','localhost','127.0.0.1',''];
 if(!okHost.includes(location.hostname)){const ko=S.lang==='ko',d=document.createElement('div');d.className='offc';
  d.innerHTML=(ko?'⚠ 덩이 공식 사이트가 아니에요. 공식 주소: ':"⚠ Burası Deongi'nin resmî sitesi değil. Resmî adres: ")+`<a href="https://deongi.com/">deongi.com</a>`;
  document.body.appendChild(d)}}
// Reklam altyapısı (ads.js): config.js ads.live:false iken hiçbir şey görünmez
function adAfter(){try{if(window.Ads)setTimeout(()=>Ads.afterRound('result'),800)}catch(e){}}
try{window.Ads&&Ads.attach({state:()=>S,save,lang:()=>S.lang,day:dayNo,mute:()=>{try{speechSynthesis.cancel()}catch(e){}try{BGM.hush(true)}catch(e){}}})}catch(e){}
// Ana ekrana ekleme
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;});
renderNotices();

// ---------- başlat ----------
xpGoc(S);S.level=Math.max(S.level,levelOf(S.xp));
applyLang();

$('iScene').innerHTML=(DSC.turkiye||DSC.istSVG0||DSC.istSVG)('auto');DSC.istFit($('iScene'));{const sk=S.stache;S.stache=true;$('iMascot').innerHTML=art(1);S.stache=sk}/* 시작 화면 덩이: 앱의 원래 씨앗 덩이에 빨간 리본 */try{INTRO_SCENE(DSC.istMode())}catch(e){}
/* ── 오프닝 안내 (덩이의 소개) ── */
const GD={ko:{ui:{skip:'건너뛰기 ›',tap:'터치 ›',start:'시작!'},s:[
 ['hello','<b>你好!</b> 저는 덩이예요. 한국에서 바람을 타고 북경까지 날아왔어요!','jump'],
 ['wonju','<b>덩이</b>는 한국 사람을 위한 중국어 학습 앱이에요. 저도 여러분과 같이 처음부터 배우고 있어요.','wave'],
 ['levels','새 HSK 3.0 단어 3,600개를 <b>1급부터 5급</b>까지 나눴어요. 단어마다 짝꿍어휘가 세 개씩 있어요.','bounce'],
 ['pair','단어를 따로 외우지 않아도 괜찮아요. <b>喝水</b>, <b>喝茶</b>처럼 <b>덩어리로</b> 만나면 입에 더 잘 붙어요.','wiggle'],
 ['roof','풍선 탄 덩이, 덩이점프, 지붕 사자로 놀다 보면 배운 단어를 자꾸 다시 만나요.','spin'],
 ['grow','틀려도 괜찮아요. 익숙해질 때까지 다시 나와요. 맞힐 때마다 물 한 방울, 저는 쑥쑥 자라요!','squish'],
 ['end','그럼 북경에서 같이 시작해 볼까요? <b>我们开始吧!</b>','jump']]}};
let gdLang=null;
const gdT=()=>GD[gdLang]||GD[S.lang]||GD[Object.keys(GD)[0]];
/* 음성 나레이션: audio/guide/<언어>/01.mp3 … 09.mp3 를 올린 뒤 해당 언어를 true 로 바꾸세요. */
const GD_VOICE={}/* 사용자 요청으로 음성 뺌 (2026-12-27) */; // tr: Aslı'nın sesi, ko: Wonju'nun sesi (a=6)
const GDA=new Audio();GDA.preload='auto';let gdAuto=null;
function gdStopVoice(){clearTimeout(gdAuto);try{GDA.pause()}catch(e){}GDA.onended=GDA.onerror=GDA.onloadedmetadata=null;BGM.duck(false)}
const GDPRE={};function gdPre(i){const g=gdT();if(i>=g.s.length)return;const src=`audio/guide/${gdLang}/${String(i+1).padStart(2,'0')}.mp3?a=6`;if(!GDPRE[src]){const a=new Audio();a.preload='auto';a.src=src;GDPRE[src]=a}}
function gdVoice(n,len){
 gdStopVoice();if(!GD_VOICE[gdLang]||S.gdMute)return 26;
 GDA.src=`audio/guide/${gdLang}/${String(n+1).padStart(2,'0')}.mp3?a=6`;
 GDA.onended=()=>{BGM.duck(false);const g=gdT();if(gdI===n&&n<g.s.length-1)gdAuto=setTimeout(()=>{if(gdI===n&&!$('guide').hidden){gdFinishType();gdShow(n+1)}},1400)};
 GDA.onerror=()=>BGM.duck(false);
 GDA.onloadedmetadata=()=>{if(isFinite(GDA.duration)&&gdI===n)gdSpeed=Math.max(18,Math.min(90,GDA.duration*1000*.85/Math.max(1,len)))};
 BGM.duck(true);const pr=GDA.play();if(pr&&pr.catch)pr.catch(()=>BGM.duck(false));
 gdPre(n+1);
 return 40;
}
let gdSpeed=26;
let gdI=0,gdTy=null,gdFull='',gdDone=null,gdBusy=false;
function gdAct(kind){
 const m=$('gdM');if(!m)return;const acts=['jump','spin','wiggle','squish','bounce','wave'];
 kind=kind||acts[Math.random()*acts.length|0];
 m.className='gm';void m.offsetWidth;
 if(kind==='jump'||kind==='spin'){m.classList.add('f-lift',kind==='spin'?'a-spin':'a-jump');setTimeout(()=>{m.classList.remove('f-lift');m.classList.add('f-land')},430);setTimeout(()=>{m.classList.remove('f-land');m.classList.add('happy')},620)}
 else{m.classList.add('a-'+kind,'happy')}
 clearTimeout(m._t);m._t=setTimeout(()=>{m.className='gm'+(gdTy?' talk':'')},1500);
}
function gdSparks(n){const ph=$('guide'),H=ph.clientHeight||700,W=Math.min(ph.clientWidth||390,520);for(let k=0;k<n;k++){const s=document.createElement('span'),y=((k*.618+.2)%1-.5)*.94,h=.4+.34*Math.random();s.className='gsp';s.innerHTML='<i>'+['✨','🌱','⭐','🍃'][k%4]+'</i>';s.style.setProperty('--x',(y*W).toFixed(0)+'px');s.style.setProperty('--y',(-h*H).toFixed(0)+'px');s.style.setProperty('--r',(y*160).toFixed(0)+'deg');s.style.animationDelay=(k*.07).toFixed(2)+'s';ph.insertBefore(s,$('gdStage'));setTimeout(()=>s.remove(),3600+k*70)}}
function gdVis(v){
 const g=gdT(),st=$('gdStage');st.innerHTML='<div class="gvis"></div>';const box=st.firstChild;
 const add=(h,d=0)=>{const e=document.createElement('div');e.className='gpop';e.style.animationDelay=d+'s';e.innerHTML=h;box.appendChild(e);return e};
 if(v==='hello')gdSparks(10);
 if(v==='wonju')add(`<div class="gcard gwj"><span class="gheart">💚</span><b>덩이</b><small>JINDAM LANGUAGE LAB</small></div>`);
 if(v==='roof')add(`<div class="groof"><svg viewBox="0 0 250 170"><defs><clipPath id="grc"><path d="M8 74Q30 70 46 54L82 20H168L204 54Q220 70 242 74Q214 82 196 76H54Q36 82 8 74Z"/></clipPath></defs><rect x="30" y="72" width="190" height="94" rx="10" fill="#f3e6cc"/><rect x="30" y="72" width="190" height="94" rx="10" fill="#fffaf0" transform="translate(4 0) scale(.97 1)"/><rect x="36" y="72" width="8" height="94" fill="#9a6a42"/><rect x="206" y="72" width="8" height="94" fill="#9a6a42"/><rect x="30" y="72" width="190" height="8" fill="#7a5034"/><path d="M8 74Q30 70 46 54L82 20H168L204 54Q220 70 242 74Q214 82 196 76H54Q36 82 8 74Z" fill="#3e5a8a"/><g clip-path="url(#grc)">${Array.from({length:34},(_,i)=>`<path d="M${8+i*7} 80L${48+i*4.6} 18" stroke="#5274a8" stroke-width="3"/>`).join('')}</g><path d="M8 74Q30 70 46 54L82 20M242 74Q220 70 204 54L168 20" stroke="#24406a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M78 20H172" stroke="#24406a" stroke-width="9" stroke-linecap="round"/><path d="M80 25H170" stroke="#e9c46a" stroke-width="2"/><path d="M74 18Q68 8 60 10M176 18Q182 8 190 10" stroke="#24406a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="125" cy="48" r="11" fill="#fff6dc" stroke="#e9c46a" stroke-width="3"/><path d="M125 39v18M116 48h18" stroke="#e9c46a" stroke-width="2"/></svg><div class="gin"><span>A1–C2</span><span>TOPIK Ⅰ</span><span>TOPIK Ⅱ</span><span>漢字</span></div></div>`);
 if(v==='levels'){['1급|300','2급|200','3급|500','4급|1,000','5급|1,600'].forEach((x,k)=>{const q=x.split('|');add(`<div class="gcard glv">HSK ${q[0]}<small>단어 ${q[1]}개</small></div>`,.1+k*.3)})}
 if(v==='pair')[['喝水','hē shuǐ','물을 마시다'],['喝茶','hē chá','차를 마시다'],['喝牛奶','hē niúnǎi','우유를 마시다']].forEach((x,k)=>add(`<div class="gcard gpr"><b lang="zh-CN">${x[0]}</b><i>${x[1]}</i><small>${x[2]}</small></div>`,.1+k*.3));
 if(v==='grow'){const pet=S.pet||'petal';add(`<div class="ggrow"><div class="gp">${art(1,pet,'','')}</div><span class="gar">›</span><div class="gp">${art(3,pet,'','')}</div><span class="gar">›</span><div class="gp">${art(7,pet,'','')}</div><span class="gar">›</span><div class="gp gbig">${art(12,pet,S.route||(pet==='petal'?'sunflower':''),'')}</div></div>`);[...box.querySelectorAll('.ggrow>*')].forEach((e,k)=>{e.classList.add('gpop');e.style.animationDelay=(.15+k*.3)+'s'})}
 if(v==='all'){['HSK 1','HSK 2','HSK 3','짝꿍어휘','🌱'].forEach((x,k)=>add(`<span class="gtag">${x}</span>`,.08*k))}
 if(v==='end')gdSparks(16);
 $('gdGo').hidden=v!=='end';
}
function gdType(h){
 clearInterval(gdTy);const b=$('gdBub'),t=$('gdTxt'),m=$('gdM');b.classList.remove('done');gdFull=h;
 const parts=h.split(/(<[^>]+>)/).filter(Boolean);let out='',pi=0,ci=0;m.classList.add('talk');
 gdTy=setInterval(()=>{
  while(pi<parts.length&&parts[pi].startsWith('<')){out+=parts[pi];pi++}
  if(pi>=parts.length){clearInterval(gdTy);gdTy=null;t.innerHTML=gdFull;b.classList.add('done');m.classList.remove('talk');return}
  out+=parts[pi][ci++];if(ci>=parts[pi].length){pi++;ci=0}
  t.innerHTML=out+'<span class="gcur">▍</span>';
 },gdSpeed);
}
function gdFinishType(){if(gdTy){clearInterval(gdTy);gdTy=null;$('gdTxt').innerHTML=gdFull;$('gdBub').classList.add('done');$('gdM').classList.remove('talk')}}
function sahneDeg(b,id,m){if(!b)return;const kay=0,o=b.cloneNode(true);if(b.firstElementChild){o.removeAttribute('id');o.classList.add('sahcik');b.after(o);setTimeout(()=>o.remove(),700)}b.innerHTML=MANZARA.sahne(id,m||'auto','',kay);DSC.istFit(b)}
const GDY=['gg','qm','tt','ht','cc','yh','jl'];
function gdShow(n){if(n!==gdI||!$('gdScene').firstElementChild)sahneDeg($('gdScene'),GDY[n%GDY.length]);
 const g=gdT();gdI=n;[...$('gdDots').children].forEach((d,k)=>d.classList.toggle('on',k===gdI));
 const [v,txt,act]=g.s[gdI];gdVis(v);gdSpeed=gdVoice(gdI,txt.replace(/<[^>]+>/g,'').length);gdType(txt);setTimeout(()=>gdAct(act),120);
}
function gdApplyLang(){const g=gdT();$('gdLang').innerHTML='';$('gdMute').textContent=S.gdMute?'🔇':'🔊';$('gdMute').hidden=!GD_VOICE[gdLang];$('gdSkip').textContent=g.ui.skip;$('gdNext').textContent=g.ui.tap;$('gdGoB').innerHTML=esc(g.ui.start)+SPROUT;$('gdDots').innerHTML=g.s.map(()=>'<i></i>').join('')}
function openGuide(done){try{document.querySelector('#gdBub .gname').textContent='덩이'}catch(e){}
 gdDone=done||null;gdLang=GD[S.lang]?S.lang:Object.keys(GD)[0];gdI=-1;$('gdScene').innerHTML='';$('gdM').innerHTML=art();gdApplyLang();$('guide').hidden=false;requestAnimationFrame(()=>$('guide').classList.add('in'));gdShow(0);
}
function closeGuide(){
 if($('guide').hidden)return;clearInterval(gdTy);gdTy=null;gdStopVoice();S.guideSeen=true;save();
 $('guide').classList.remove('in');setTimeout(()=>{$('guide').hidden=true;$('gdStage').innerHTML='';const f=gdDone;gdDone=null;if(f)f()},350);
}
$('guide').addEventListener('click',e=>{
 if(e.target.closest('#gdSkip'))return closeGuide();
 const gl=e.target.closest('[data-gl]');if(gl){gdLang=gl.dataset.gl;gdApplyLang();gdShow(gdI);return}
 if(e.target.closest('#gdMute')){S.gdMute=!S.gdMute;save();gdApplyLang();if(S.gdMute)gdStopVoice();else gdShow(gdI);return}
 if(e.target.closest('#gdGo'))return closeGuide();
 if(e.target.closest('#gdMw')){gdAct();return}
 if(gdTy){clearInterval(gdTy);gdTy=null;$('gdTxt').innerHTML=gdFull;$('gdBub').classList.add('done');$('gdM').classList.remove('talk');return}
 clearTimeout(gdAuto);const g=gdT();if(gdI<g.s.length-1)gdShow(gdI+1);
});
document.addEventListener('keydown',e=>{if($('guide').hidden)return;if(e.key==='Escape')closeGuide();else if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();$('guide').click()}});
$('bGuide').onclick=()=>{$('mSet').hidden=true;openGuide(()=>{})};
// ayarlar: sekmeler (kaydırmasız) · tekrar izle penceresi (Daha fazla'dan)
document.querySelectorAll('#mSet [data-st]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#mSet [data-st]').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#mSet [data-sp]').forEach(p=>p.hidden=p.dataset.sp!==b.dataset.st)});
$('bSetX').onclick=()=>$('bSetOk').click();
$('mReplay').addEventListener('click',e=>{if(e.target===$('mReplay')||e.target.closest('.rplc,#bRplX'))$('mReplay').hidden=true});
// ================= Öğrenme günlüğü (yalnızca bu cihazda / kendi hesabında) =================
// ---------- 🎁 Kupon: kodla tam paketi aç (쿠폰으로 프리미엄 열기) ----------
const CP={open(){},left:()=>0,kisa:()=>'',uyeAc:async()=>'',uyeSil:()=>false};
const JR=(()=>{
 const today=()=>dayNo(),get=d=>{if(!S.jr||typeof S.jr!=='object')S.jr={};return S.jr[d]||(S.jr[d]={})};
 const prune=()=>{const ks=Object.keys(S.jr||{}).map(Number).sort((a,b)=>a-b);while(ks.length>400)delete S.jr[ks.shift()]};
 const word=(id,ok)=>{const r=get(today());r.q=(r.q||0)+1;if(ok){r.ok=(r.ok||0)+1;r.w=r.w||[];if(!r.w.includes(id)&&r.w.length<80)r.w.push(id)}prune()};
 const add=(k,v)=>{const r=get(today());r[k]=(r[k]||0)+(v||1);save()};
 const max=(k,v)=>{const r=get(today());if(!(r[k]>=v)){r[k]=v;save()}};
 const gram=g=>{const r=get(today());r.g=r.g||[];if(!r.g.includes(g.id))r.g.push(g.id);save()};
 let sel=today(),mon=null;
 const dt=d=>new Date(d*864e5),loc=()=>S.lang==='ko'?'ko-KR':'tr-TR';
 const fmt=(d,o)=>dt(d).toLocaleDateString(loc(),Object.assign({timeZone:'UTC'},o));
 const lvl=d=>{const r=(S.jr||{})[d],act=S.act.includes(d),gl=S.days.includes(d);if(gl)return 3;if(r&&(r.q||0)>=10)return 2;if(act||r)return 1;return 0};
 function cal(){const t=dt(mon),y=t.getUTCFullYear(),m=t.getUTCMonth(),first=Date.UTC(y,m,1)/864e5,len=new Date(Date.UTC(y,m+1,0)).getUTCDate(),
  off=(new Date(first*864e5).getUTCDay()+6)%7,td=today();
  const wd=[0,1,2,3,4,5,6].map(i=>fmt(4+i,{weekday:'narrow'}));// 1970-01-05 Pazartesi
  let h=wd.map(w=>`<b>${esc(w)}</b>`).join('')+'<i></i>'.repeat(off);
  for(let i=0;i<len;i++){const d=first+i,l=lvl(d);h+=`<button type="button" data-jd="${d}" class="jl${l}${d===sel?' on':''}${d===td?' td':''}"${d>td?' disabled':''}>${i+1}</button>`}
  return h}
 function day(){const r=(S.jr||{})[sel]||{},ko=S.lang==='ko',chips=[];
  if(r.q)chips.push(`⭕ ${r.ok||0}/${r.q} ${ko?'정답':'doğru'}`);
  if(r.yz)chips.push(`✍ ${ko?'쓰기':'Yazma'} ${r.yz}`);
  if(r.cat)chips.push(`🐱 ${r.cat} m`);
  (r.g||[]).forEach(id=>{const g=GRAM.find(x=>x.id===id);if(g)chips.push(`⭐ ${esc(g.ko)}`)});
  if(!chips.length&&S.act.includes(sel))chips.push(ko?'🌱 공부한 날':'🌱 Çalıştığın gün');
  const ws=(r.w||[]).map(id=>BYID.get(id)).filter(Boolean);
  return `<h3>${esc(fmt(sel,{day:'numeric',month:'long',weekday:'long'}))}</h3>
   ${chips.length?`<div class="jchips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:r.m?'':`<p class="jnone">${ko?'이날은 기록이 없어요.':'Bu gün için kayıt yok.'}</p>`}
   ${ws.length?`<p class="jlab">${ko?'맞힌 단어':'Bildiğin kelimeler'} · ${ws.length}</p><div class="jws">${ws.slice(0,60).map(w=>`<button type="button" class="jw" data-jw="${esc(w.id)}" lang="zh-CN">${esc(w.ko)}</button>`).join('')}${ws.length>60?`<span>+${ws.length-60}</span>`:''}</div>`:''}
   <div class="jmw"><textarea id="jMemo" rows="2" maxlength="100" placeholder="${ko?'오늘 무엇을 배웠나요? 헷갈린 것, 외운 문장…':'Bugün ne öğrendin? Zorlandığın şey, ezberlediğin cümle…'}">${esc(r.m||'')}</textarea><button type="button" id="jSave">${ko?'저장':'Kaydet'}</button></div><div class="jsv"><small id="jCnt">${(r.m||'').length}/100</small><span id="jOk"></span></div>`}
 function render(){const el=$('jrBody');if(!el)return;const ko=S.lang==='ko',sd=streakDays(),nd=new Set(S.act).size;
  el.innerHTML=`<div class="jtop"><span>🔥 ${sd}${ko?'일 연속':' gün üst üste'}</span><span>🌱 ${ko?'공부한 날':'Çalıştığın gün'} ${nd}</span></div>
   <div class="jmon"><button type="button" data-jm="-1" aria-label="‹">‹</button><b>${esc(fmt(mon,{month:'long',year:'numeric'}))}</b><button type="button" data-jm="1" aria-label="›"${mon+40>today()?' disabled':''}>›</button></div>
   <div class="jcal">${cal()}</div><p class="jleg"><i class="jl1"></i>${ko?'공부함':'Çalıştın'} <i class="jl2"></i>${ko?'10문제+':'10+ soru'} <i class="jl3"></i>${ko?'오늘 목표 달성':'Günlük hedef'}</p>
   <div class="jday">${day()}</div>`;
  const m=$('jMemo');if(m){const cnt=$('jCnt'),ok=$('jOk');m.oninput=()=>{cnt.textContent=m.value.length+'/100';ok.textContent=''};
   $('jSave').onclick=()=>{const r=get(sel),v=m.value.trim().slice(0,100);if(v)r.m=v;else delete r.m;save();render();const k=$('jOk');if(k)k.textContent=L2('Kaydedildi ✓','저장했어요 ✓')}}}
 function open(){const t=dt(today());mon=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),1)/864e5;sel=today();
  if(!$('mJr')){const d=document.createElement('div');d.className='modal';d.id='mJr';d.hidden=true;
   d.innerHTML=`<div class="box jr"><div class="sthead"><h2 id="jrH"></h2><button class="stclose" id="bJrX" type="button" aria-label="x">✕</button></div><div id="jrBody"></div></div>`;
   (document.querySelector('.modal')||document.body).parentNode.appendChild(d);
   d.addEventListener('click',e=>{if(e.target===d||e.target.closest('#bJrX')){save();d.hidden=true;return}
    const b=e.target.closest('[data-jd]');if(b){sel=+b.dataset.jd;render();return}
    const mm=e.target.closest('[data-jm]');if(mm){const t=dt(mon),k=+mm.dataset.jm;mon=Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+k,1)/864e5;render();return}
    const w=e.target.closest('[data-jw]');if(w){const x=BYID.get(w.dataset.jw);if(x)speak(sayText(x))}})}
  $('jrH').textContent=L2('Öğrenme günlüğü','학습 일기');render();$('mJr').hidden=false;try{ev('gunluk')}catch(e){}}
 return{word,add,max,gram,open}})();
function openReplay(){$('mReplay').hidden=false}$('bOnbH').onclick=()=>{$('mSet').hidden=true;ONB.lesson()};$('bOnbP').onclick=()=>{$('mSet').hidden=true;ONB.pick()};

let introDone=false;

// ---------- Deongi'nin hikâyesi (ilk açılışta otomatik, Ayarlar'dan tekrar izlenir) ----------
/* ── 덩이 이야기 (hikâye) · tanıtım rehberiyle aynı stil: sahne + konuşma balonu + TR/KO ── */
const SPROUT='<svg class="bsprout" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 30V16" stroke="#3f7a3a" stroke-width="3" stroke-linecap="round"/><path d="M16 17C10 17 5 13 4 7C10 6 15 10 16 17Z" fill="#5fae54"/><path d="M16 17C11 16 7 12 5.5 8C10 8 14 11 16 17Z" fill="#8cd06a"/><path d="M16 15C17 9 22 5 28 5C28 11 23 15 16 15Z" fill="#6fbe5c"/><path d="M16 15C18 10 22 7 26.5 6.5C25 11 21 14 16 15Z" fill="#a4e07c"/></svg>';
const STUI={tr:{skip:'Geç ›',tap:'dokun ›',start:'Başla!',n:'📖 Hikâye',a:'Aslı',m:'Berk',u:'Haydar Amca',kr:'Kore',ist:'İstanbul'},
 ko:{skip:'건너뛰기 ›',tap:'터치 ›',start:'시작!',n:'📖 이야기',a:'샤오메이 小美',m:'샤오룽 小龙',u:'왕 할머니 王奶奶',kr:'한국',ist:'북경'}};
const K_=(sc,who,ko,fx)=>[sc,who,'',ko,fx];
const STB=[
 K_(0,'n',"산과 소나무가 아름다운 나라, <b>한국</b>에 마음씨 착한 작은 씨앗이 살고 있었어요."),
 K_(0,'d',"안녕하세요! 저는 <b>덩이</b>예요. 햇살이랑 비, 그리고 새로운 친구를 정말 좋아해요!",'hop'),
 K_(1,'n',"그런데 어느 날… 아주 강한 바람이 불기 시작했어요!",'shake'),
 K_(1,'d',"으아아! 날아간다~! 살려 주세요!",'fly'),
 K_(2,'n',"덩이는 바다를 건너고 산을 넘어 멀리멀리 날아갔어요…"),
 K_(3,'n',"…그리고 중국의 수도 <b>북경</b>에 쿵! 떨어졌어요!",'land'),
 K_(3,'d',"아야야… 여기가 어디지? 지붕이 온통 황금빛이야!",'dizzy'),
 K_(4,'a',"<b>你好!</b> (nǐ hǎo) 어머, 귀여운 씨앗이다!",'meet'),
 K_(4,'d',"목말라요… <b>물, 물 좀 주세요…</b>",'thirst'),
 K_(4,'m',"<b>什么?</b> (shénme) 뭐라고? 무슨 말인지 모르겠어!",'q'),
 K_(5,'n',"덩이는 한국어만 할 줄 알았거든요. 북경 친구들은 덩이의 말을 알아듣지 못했어요."),
 K_(5,'a',"아! 혹시 이거? <b>水</b> (shuǐ), 물이야. 따라 해 봐, <b>喝水!</b>",'idea'),
 K_(5,'d',"슈에이… <b>水! 喝水!</b> 와, 통했다! 저도 중국어를 배울래요!",'hop'),
 K_(11,'n',"전문대가를 구경하던 날, 마음씨 좋은 왕 할머니가 작은 <b>선물 상자</b>를 내밀었어요.",'kutu'),
 K_(11,'u',"<b>欢迎你来北京!</b> 북경에 잘 왔다, 꼬마야! 정성껏 만든 <b>빨간 리본</b>을 달아 주마.",'biyik'),
 K_(11,'d',"우와, 빨간 리본이다! <b>谢谢奶奶!</b> (xièxie nǎinai) 할머니, 고맙습니다!",'bhop'),
 K_(6,'n',"그런데 신기한 일이 생겼어요. 중국어 단어를 하나 익힐 때마다 덩이가 쑥쑥 자라는 거예요!",'grow'),
 K_(9,'n',"덩이는 책 읽는 북경 사람들을 따라다니며 한 마디씩 입에 붙였어요."),
 K_(10,'d',"틀려도 괜찮아요. 익숙해질 때까지 다시 만나면 되니까요!",'hop'),
 K_(7,'n',"친구들과 함께 배우다 보면 덩이는 언젠가 <b>전설의 나무</b>가 될 거예요!",'legend'),
 K_(8,'d',"이제 같이 배워 볼까요? 제 이름은 홈에서 바꿀 수 있어요. <b>我们一起学汉语吧!</b>",'end')
];
const HED=STB.findIndex(x=>x[0]===11);// 리본은 이 장면에서 선물받음: 그 전에는 없음
let STR=null,stLang='tr';
function stDeo(L,pet,route,branch,cx,base,w,cls){const sk=S.stache;try{S.stache=true;const h=w*210/180,a=art(L,pet,route,branch);S.stache=sk;
 return `<g class="deo ${cls||''}"><g class="deoin">${a.replace('<svg ',`<svg x="${cx-w/2}" y="${base-h}" width="${w}" height="${h}" overflow="visible" `)}</g></g>`}catch(e){return ''}finally{S.stache=sk}}
const stP=(w,x,pose,flip,s)=>s?DSC.person(w,x,648,s,pose,flip):DSC.person(w,x<500?Math.max(x,385):Math.min(x,615),644,1.18,pose,flip);
const stPop=(x,y,txt,cls,col)=>`<g class="stpop ${cls}" transform="translate(${x} ${y})"><g class="stpopi"><path d="M-26 -22h52a10 10 0 0 1 10 10v16a10 10 0 0 1 -10 10h-18l-8 10 -8 -10h-18a10 10 0 0 1 -10 -10v-16a10 10 0 0 1 10 -10z" fill="#fff" stroke="${col||'#0b4da2'}" stroke-width="3"/><text y="5" text-anchor="middle" font-size="22" font-weight="900" font-family="Nunito,'Noto Sans KR',sans-serif" fill="${col||'#0b4da2'}">${txt}</text></g></g>`;
const stK=()=>innerWidth<560?-62:0,yildiz=(x,y,z,d)=>`<g transform="translate(${x} ${y}) scale(${z})"><path class="pirilti" style="animation-delay:${d}s" d="M0 -13C2 -4 4 -2 13 0C4 2 2 4 0 13C-2 4 -4 2 -13 0C-4 -2 -2 -4 0 -13Z" fill="#ffd54a" stroke="#1b1736" stroke-width="1.4"/></g>`;
// 이스탄불 곳곳에서 한국어를 공부하는 사람들
const stOku=(m,k)=>[[322,648,.86,{ust:'#1f9c90',etek:2,ort:'#f0d9b0',desen:'#d8303c',kitap:'#d8303c'}],[404,640,.76,{ust:'#4f7fb0',biyik:1,yaka:'#fffaf0',ayak:'#5a3a2c'}],[596,640,.76,{ust:'#f0a04a',etek:1,uzun:1,sac:'#7a4a2c',yaka:'#fffaf0',ayak:'#d8303c',kitap:'#2f8f5b'}],[678,648,.86,{ust:'#fdf8ee',cizgi:'#2f6fc0',gozluk:1}]].map(q=>DSC.halk(k?1000-q[0]:q[0],q[1],q[2],{...q[3],ters:q[0]>500})).join('');
// 머리 둘레를 도는 별 6개: 가로·세로 움직임을 따로 주어 별 모양은 찌그러지지 않음
const stYildiz=c=>`<g class="dizzy ${c}" transform="translate(500 561)">${[0,1,2,3,4,5].map(i=>{const d=`animation-delay:${(-i*.5).toFixed(2)}s`;return `<g class="yx" style="${d}"><g class="yy" style="animation-delay:${(-i*.5-.75).toFixed(2)}s"><g class="yg" style="${d}"><path d="M0 -10L3 -3.600L10 -3.100L4.700 1.600L6.300 8.500L0 4.800L-6.300 8.500L-4.700 1.600L-10 -3.100L-3 -3.600Z" fill="#ffd54a" stroke="#1b1736" stroke-width="1.600" stroke-linejoin="round"/></g></g></g>`}).join('')}</g>`;
const STSC=[
 ()=>({floor:'transparent',uzun:1,bg:DSC.koreaSVG(false,stDeo(1,'','','',500,668,225,'bob')),petals:1}),
 ()=>({floor:'transparent',uzun:1,bg:DSC.koreaSVG(true,`<g class="wind">${[[-60,250,1],[-120,360,1.15],[-40,470,.9],[-160,560,1.05],[-90,150,.8]].map((q,i)=>`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><path pathLength="100" d="M0 30C160 -6 330 44 520 14C640 -6 660 -66 604 -74C566 -78 560 -34 598 -34" style="animation-delay:${(i*.42).toFixed(2)}s"/></g>`).join('')}</g>`+stDeo(1,'','','',500,668,225,'blow')),petals:2}),
 ()=>({floor:'transparent',uzun:1,cam:1,bg:`<div class="ucus"><canvas></canvas><div class="ucy"><span>${STUI[stLang].kr}</span><em><i></i></em><span>${STUI[stLang].ist}</span><b></b></div><div class="ucb"></div><div class="ucd">${(()=>{try{return art(1,'','','')}catch(e){return ''}})()}</div></div>`}),
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('gg','day',stYildiz('arka')+stDeo(1,'','','',500,656,225,'fall')+`<g class="toz2">${[[-62,0,15],[-40,-7,11],[44,-8,12],[66,0,16],[-88,4,9],[92,4,9]].map((q,i)=>`<circle cx="${500+q[0]}" cy="${648+q[1]}" r="${q[2]}" style="--x:${q[0]*.7}px;animation-delay:${(1.02+i*.03).toFixed(2)}s"/>`).join('')}</g><g transform="translate(500 505)"><g class="bum"><path d="M0 -66L13 -36L42 -56L37 -23L74 -26L48 -2L80 17L44 20L52 52L22 34L4 66L-12 35L-44 54L-37 21L-76 20L-46 0L-74 -25L-37 -22L-44 -56L-14 -36Z" fill="#ffd54a" stroke="#1b1736" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -46L10 -25L30 -39L26 -15L52 -18L34 -1L56 11L31 14L36 36L15 24L3 46L-9 24L-31 37L-26 14L-52 13L-32 0L-51 -17L-26 -15L-31 -39L-10 -25Z" fill="#fff6cf"/><text y="11" text-anchor="middle" font-size="31" font-weight="900" font-family="Nunito,'Noto Sans KR',sans-serif" fill="#d8303c" stroke="#1b1736" stroke-width="1.2">${'쿵!'}</text></g></g>${stYildiz('on')}`)}),
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('ht','day',stP('a',372,'wave',0,1.18)+stP('m',628,'stand',1,1.18)+stDeo(1,'','','',500,656,215,'sad')+stPop(500,502,'💧 물…','thirst','#1f6fb4')+stPop(628,412,'?  ?','qm','#c0392b'))}),
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('ht','day',stP('a',372,'book',0,1.18)+stP('m',628,'book',1,1.18)+stDeo(1,'','','',500,656,215,'bob')+`<g class="hfloat">${['水','喝','你','好','茶','人','大','中'].map((c,i)=>`<text x="${322+i*51}" y="${420-(i%3)*38}" style="animation-delay:${(i*.45).toFixed(2)}s">${c}</text>`).join('')}</g><g transform="translate(372 398)"><g class="bulb"><circle r="34" fill="#ffe066" opacity=".35"/><path d="M-17 -4A17 17 0 1 1 17 -4C17 6 9 9 8 17H-8C-9 9 -17 6 -17 -4Z" fill="#ffe066" stroke="#1b1736" stroke-width="2.4" stroke-linejoin="round"/><path d="M-6 -2L0 5L6 -2M0 5V16" stroke="#e8862a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-8 17H8V24Q0 30 -8 24Z" fill="#9aa8c4" stroke="#1b1736" stroke-width="2.2" stroke-linejoin="round"/><path d="M-27 -20l-8 -7M27 -20l8 -7M0 -32v-10M-32 -2h-10M32 -2h10" stroke="#f2b134" stroke-width="4" stroke-linecap="round"/></g></g>`,0)}),
 ()=>({floor:DSC.istFloor('sunset'),bg:MANZARA.sahne('yh','sunset',stP('m',634,'cheer',1,1.1)+`<g class="grow3">${stDeo(1,'','','',500,656,205,'g1')}${stDeo(3,'tree','','',500,656,190,'g2')}${stDeo(7,'tree','','',500,656,225,'g3')}</g>`+stP('a',322,'can',0,1.1)+`<g class="akis">${[0,1,2,3,4].map(i=>`<path d="M${404+i*1.6} ${574+i*2.6}Q${436+i*3} ${558+i*5} ${466+i*9} ${638+[2,8,11,8,2][i]}" style="animation-delay:-${(i*.13).toFixed(2)}s"/>`).join('')}</g><g class="sicra">${[[466,642],[480,650],[496,651],[506,644]].map((q,i)=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="6" ry="2.600" style="animation-delay:-${(i*.23).toFixed(2)}s"/>`).join('')}</g><g class="wdrop">${['水','爱','朋友','天','你好'].map((w,i)=>`<text x="${412+i*44}" y="330" style="animation-delay:${(i*.62).toFixed(2)}s">${w}</text>`).join('')}</g>`+[[430,430,1,0],[570,450,.8,.5],[540,380,1.1,1],[456,500,.7,1.4]].map(q=>yildiz(...q)).join(''),0)}),
 ()=>({floor:DSC.istFloor('dusk'),bg:MANZARA.sahne('tt','dusk',`<defs><radialGradient id="lgisik"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".55" stop-color="#ffcf6a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient></defs><circle class="hale" cx="500" cy="505" r="290" fill="url(#lgisik)"/>`+`<g class="leg1">${stDeo(12,'tree','oak','',500,656,265,'')}</g><g class="leg2">${stDeo(20,'tree','oak','elderoak',500,660,345,'')}</g>`+stP('a',322,'cheer',0,.86)+stP('m',678,'cheer',1,.86)+[[372,392,1.2,0],[628,372,1.1,.4],[430,300,1,.9],[572,286,1.3,1.3],[500,226,1.1,.6],[352,470,.9,1.7],[654,462,1,1.1]].map(q=>yildiz(...q)).join(''))}),
 ()=>({floor:DSC.istFloor('sunset'),bg:MANZARA.sahne('jl','sunset',stP('a',372,'wave',0,1.18)+stP('m',628,'wave',1,1.18)+stDeo(1,'','','',500,656,215,'hello'),0)}),
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('qm','day','<rect x="-200" y="-1300" width="1400" height="1920" fill="#4a5684" opacity=".34"/>'+[[330,150,1.7],[560,96,2],[760,190,1.6],[470,226,1.3]].map(q=>MANZARA.Y.bulut(q[0],q[1],q[2],'firtina','')).join('')+stOku('day',0)+stDeo(1,'','','',500,656,205,'hello')+`<g class="wdrop">${['雨','水','爱','朋友','伞'].map((w,i)=>`<text x="${412+i*44}" y="352" style="animation-delay:${(i*.62).toFixed(2)}s">${w}</text>`).join('')}</g>`+MANZARA.yagis('yagmur',60),0)}),
 ()=>({floor:DSC.istFloor('dusk'),bg:MANZARA.sahne('jl','dusk',stOku('dusk',1)+stDeo(2,'','','',500,656,215,'hello')+[[430,470,1,0],[566,452,.8,.6],[500,400,1.1,1.1]].map(q=>yildiz(...q)).join('')+MANZARA.yagis('kar',70),0)}),
 // 전문대가: 빨간 리본 선물
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('qm','day',DSC.amca(604,652,1.18)+stDeo(1,'','','',438,656,235,'hed')+`<g transform="translate(531 556)"><g class="hkutu"><circle class="hisik" r="54" fill="#ffe9a8"/><path d="M-23 -10H23V24H-23Z" fill="#1f63b8" stroke="#1b1736" stroke-width="2.600" stroke-linejoin="round"/><path d="M-5 -10H5V24H-5Z" fill="#ffd54a" stroke="#1b1736" stroke-width="1.800"/><g class="hkapak"><path d="M-27 -20H27V-8H-27Z" fill="#2f7ad6" stroke="#1b1736" stroke-width="2.600" stroke-linejoin="round"/><path d="M-5 -20H5V-8H-5Z" fill="#ffd54a" stroke="#1b1736" stroke-width="1.800"/><path d="M0 -20C-20 -42 -26 -20 0 -20C20 -42 26 -20 0 -20Z" fill="#ffd54a" stroke="#1b1736" stroke-width="2.400" stroke-linejoin="round"/></g></g></g>`+`<g class="hpar">${[[396,500,1,0],[480,478,.9,.5],[420,452,1.2,.9],[506,452,.8,1.3],[366,556,.8,.3]].map(q=>yildiz(...q)).join('')}</g>`)})
];
function stPetals(n){const box=$('stFx');box.innerHTML='';if(!n)return;for(let k=0;k<18;k++){const i=document.createElement('i');i.style.left=(Math.random()*100)+'%';i.style.animationDelay=(-Math.random()*6)+'s';i.style.animationDuration=(n===2?1.6+Math.random():5+Math.random()*4)+'s';box.appendChild(i)}box.className='stfx'+(n===2?' gust':'')}
function stApplyLang(){const U=STUI[stLang];$('stLang').innerHTML='';$('stSkip').textContent=U.skip;$('stNx').textContent=U.tap;$('stGoB').innerHTML='<span>시작!</span><small lang="zh-CN">开始</small>'+SPROUT;$('stDots').innerHTML=STB.map(()=>'<i></i>').join('')}
// 한국에서 이스탄불까지 날아가는 장면 (ucus.js)
function stMapCam(){const k=$('stBg').querySelector('.ucus');if(k&&window.UCUS)UCUS.basla(k,stLang,()=>STR&&STR.sc===2)}
function stScene(n){const sc=STSC[n]();let bg=$('stBg');if(STR.raf)cancelAnimationFrame(STR.raf);STR.sc=n;if(bg.firstElementChild){const o=bg;bg=o.cloneNode(false);o.removeAttribute('id');o.classList.add('stcik');o.before(bg);setTimeout(()=>o.remove(),900)}bg.classList.toggle('harita',!!sc.cam);bg.classList.toggle('uzun',!!sc.uzun);bg.innerHTML=sc.bg+(sc.over||'');DSC.istFit(bg);bg.style.background=sc.stage||'';$('stFloor').style.background=sc.floor;stPetals(sc.petals||0);bg.classList.remove('in');void bg.offsetWidth;bg.classList.add('in');if(sc.cam)stMapCam();if(n<2&&window.UCUS)setTimeout(()=>{try{UCUS.hazirla()}catch(e){}},700)}
let stTy=null,stFull='';
function stType(h){clearInterval(stTy);const b=$('stBub'),t=$('stTxt');b.classList.remove('done');stFull=h;const parts=h.split(/(<[^>]+>)/).filter(Boolean);let out='',pi=0,ci=0;
 stTy=setInterval(()=>{while(pi<parts.length&&parts[pi].startsWith('<')){out+=parts[pi];pi++}
  if(pi>=parts.length){clearInterval(stTy);stTy=null;t.innerHTML=stFull;b.classList.add('done');return}
  out+=parts[pi][ci++];if(ci>=parts[pi].length){pi++;ci=0}t.innerHTML=out+'<span class="gcur">▍</span>'},30)}
function stShow(i,force){STR.i=i;const [sc,who,tr,ko,fx]=STB[i],U=STUI[stLang];
 if(force||STR.sc!==sc)stScene(sc);
 const st=$('story');st.className='dstory in fx-'+(fx||'none')+' who-'+who+(i<HED?' bsiz':'');
 $('stName').textContent=who==='d'?'덩이':U[who];const b=$('stBub');b.dataset.who=who;
 stType(stLang==='ko'?ko:tr);[...$('stDots').children].forEach((d,k)=>d.classList.toggle('on',k===i));
 $('stGo').hidden=i!==STB.length-1;
 if(fx==='hop'||fx==='thanks'){try{BGM.sfx('ok')}catch(e){}}}
function openStory(done){stLang=S.lang==='ko'?'ko':'tr';STR={i:0,done,sc:-1};stApplyLang();$('story').hidden=false;requestAnimationFrame(()=>$('story').classList.add('in'));stShow(0);setTimeout(()=>{try{UCUS.hazirla()}catch(e){}},500)}
function stNext(){if(!STR)return;if(stTy){clearInterval(stTy);stTy=null;$('stTxt').innerHTML=stFull;$('stBub').classList.add('done');return}if(STR.i<STB.length-1)stShow(STR.i+1)}
function stEnd(){if(!STR)return;clearInterval(stTy);stTy=null;const d=STR.done;STR=null;$('story').hidden=true;$('stBg').innerHTML='';$('stFx').innerHTML='';S.storySeen=true;save();try{renderHome()}catch(e){}if(d)d()}
$('story').addEventListener('click',e=>{if(e.target.closest('#stSkip')){stEnd();return}const l=e.target.closest('[data-sl]');if(l){stLang=l.dataset.sl;stApplyLang();stShow(STR.i,true);return}if(e.target.closest('#stGoB')){stEnd();return}stNext()});
document.addEventListener('keydown',e=>{if(!STR||$('story').hidden)return;if(e.key==='Escape')stEnd();else if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();stNext()}});
$('bStory').onclick=()=>{$('mSet').hidden=true;openStory(null)};
// ---------- Yolum (seviye + hedef → bitmeyen yol) · Bugün 5 dakika · Deongi ile Hangıl dersi / 나의 길 · 오늘의 5분 · 덩이와 한글 ----------
// ---------- 오늘의 5분: 지난번 몰라요 복습 → 카드 최대 20장 → 몰라요 + 알아요 3개 문제 (틀리면 맞힐 때까지), 오늘의 문제, 복습 ----------
// S.ob = 하던 묶음 {lv,u,ph:'rev'|'card'|'quiz',ids,i,no,ok,q,n2} · S.obY = 지난번 몰라요 {d,ids}
const ONB=(()=>{
 const css=`#obDay{display:flex;align-items:center;gap:10px;width:100%;border:2px solid var(--green);background:#fff;border-radius:18px;padding:8px 12px;margin:0 0 8px;font:inherit;text-align:left;cursor:pointer;color:var(--ink);min-height:0}#obDay .odm{flex:none;width:40px;height:40px}#obDay .odm svg,#mDay5 .odm svg{width:100%;height:100%;transform:scale(1.3);transform-origin:50% 90%}#obDay .odt{flex:1;min-width:0}#obDay .odt b{display:flex;align-items:center;gap:4px;font:900 15.5px Nunito,sans-serif}#obDay .odt b .dfl{width:14px;height:17px}#obDay .odt b small{font:900 13px Nunito;color:#d58a1c}#obDay .odt>small{display:block;font-size:12.5px;font-weight:700;color:#a2512b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#obDay .odn{flex:none;display:flex;flex-direction:column;align-items:center;gap:3px;font:900 13px Nunito;color:var(--green)}#obDay .odbar{display:flex;gap:3px}#obDay .odbar i{width:10px;height:10px;border-radius:50%;background:var(--line)}#obDay .odbar i.on{background:var(--ok)}#obDay.all{border-color:var(--ok);background:#f3f8ee}#obDay.all .odt>small{color:var(--ok)}#mDay5 .box{max-width:420px;font-family:Nunito,"Noto Sans KR",system-ui,sans-serif}#mDay5 .odh{display:flex;align-items:center;gap:8px;margin:2px 0 10px}#mDay5 .odm{flex:none;width:46px;height:46px}#mDay5 .odh b{font:900 19px Nunito,sans-serif;flex:1}#mDay5 .odh .dfl{width:16px;height:19px}#mDay5 .odh small{font:900 13px Nunito;color:#d58a1c}#mDay5 .odh em{font-style:normal;font:900 13px Nunito;color:var(--green);background:#e9eff8;border-radius:99px;padding:2px 9px}#mDay5 .odx{width:34px;height:34px;min-height:0;flex:none;border:0;border-radius:50%;background:#f1f3f6;font:900 15px Nunito;color:var(--muted);cursor:pointer}#mDay5 .odf{font-size:14px;font-weight:800;color:#a2512b;background:#fff3ea;border-radius:12px;padding:9px 12px;margin:0 0 6px;line-height:1.4}#mDay5 .odf.all{color:var(--ok);background:#e5efdc}#mDay5 .odi{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;border:0;border-top:1.5px solid var(--line);background:none;padding:8px 2px;font:inherit;text-align:left;cursor:pointer;color:var(--ink)}#mDay5 .odi .ck{flex:none;width:28px;height:28px;border-radius:50%;border:2.5px solid var(--line);display:flex;align-items:center;justify-content:center;font:900 14px Nunito;color:#fff}#mDay5 .odi.ok .ck{background:var(--ok);border-color:var(--ok)}#mDay5 .odi span b{display:block;font-size:15.5px;font-weight:800}#mDay5 .odi span small{color:var(--muted);font-size:12.5px}#mDay5 .odi.ok span b{color:var(--muted);text-decoration:line-through}#mDay5 .odi.more span b{text-decoration:none;color:var(--ok)}#mDay5 .odi .arr{margin-left:auto;color:var(--green);font-size:22px}#mDay5 .odall{text-align:center;font:900 15px Nunito;color:var(--ok);padding:8px 0 2px}#mDay5 .odp{text-align:center;color:var(--muted);font-size:13px;margin:8px 0 0}#mPick .pkr{display:flex;align-items:center;gap:12px;width:100%;min-height:68px;border:2px solid var(--line);background:#fff8f3;border-radius:18px;padding:10px 14px;margin-top:10px;font:inherit;text-align:left;cursor:pointer;color:var(--ink)}#mPick .pkr i{flex:none;min-width:52px;height:46px;border-radius:14px;background:var(--green);color:#fff;font:900 19px/46px "Noto Sans SC","Noto Sans KR",sans-serif;text-align:center}#mPick .pkr b{display:block;font-size:16px}#mPick .pkr small{color:var(--muted);font-size:13px}#mPick .pkart{width:110px;height:110px;margin:-4px auto 0}#mPick .pkart svg{width:100%;height:100%}#mPick h2{text-align:center;margin:4px 0 2px}#mPick p{text-align:center;color:var(--muted);font-size:14px;margin:0}`;
 let ok=0;const el=()=>{if(ok)return;ok=1;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)};
 const FUN=['덩이가 목이 말라요! 5분짜리 중국어 비가 필요해요.','덩이가 화분에서 기다리고 있어요. 오늘 잎 하나 더 피울 수 있을까요?','덩이의 흙이 마르기 시작했어요. 단어 하나만 주면 바로 살아나요!','이제 5분만 있으면 돼요. 가볍게 시작해요!','덩이가 오늘따라 궁금한 게 많아요: 새 단어 배울 거죠?','차 한 잔 우러나는 동안 중국어! 덩이가 찻잔을 준비했어요.','덩이가 혼자라 심심해요. 조금 놀고, 조금 배울까요?','덩이가 잎을 흔들어요: “你好! 안녕!” 이제 당신 차례예요.','와와는 지붕에서 기다리고, 덩이는 단어 카드를 준비했어요. 가요!'],
  FUNY=['덩이가 물을 마시고 신나게 살랑거려요. 내일 또 와요!','최고예요! 덩이가 오늘 잎을 하나 더 피웠어요.','덩이 배가 불러요. 이제 햇볕 쬘 시간!','오늘의 비 완료! 덩이가 谢谢!래요.'];
 const known=w=>{const m=S.mem[w.id];return !!(m&&m.c>0&&m.c>=m.w)},pct=u=>u.words.filter(known).length/u.words.length;
 const list=()=>{const k=ORDER.indexOf((S.path||{}).lv);return LEVELS.filter(L=>ORDER.indexOf(L.id)>=k).flatMap(L=>L.units.map(u=>({L,u})))};
 const cur=()=>{const a=list(),i=a.findIndex(x=>pct(x.u)<.8);return{a,i,x:a[i]}};
 const OBN=20,CHK=3,REV=10,W=l=>(l||[]).map(id=>BYID.get(id)).filter(Boolean);
 // 아직 모르는 단어를 20장이 넘지 않게 고르게 나눔 (24개 → 12 + 12)
 const grup=u=>{const m=u.words.filter(w=>!known(w));return m.slice(0,Math.ceil(m.length/Math.ceil(m.length/OBN)))};
 const ob=()=>{const o=S.ob;if(!o)return null;const L=LEVELS.find(x=>x.id===o.lv),u=L&&L.units.find(x=>x.key===o.u);return u&&(o.ph==='card'?o.i<o.ids.length:o.q&&o.q.length)?{o,L,u}:null};
 function items(){const d=dayNo(),it=[];
  if(S.path){const h=ob(),x=h||cur().x,dn=S.pathDay===d;it.push(x?{k:'step',ok:dn,more:dn,t:dn?'오늘의 한 칸 완료':x.L.name+' · '+x.u.key,s:(h?(h.o.ph==='card'?`카드 이어서 · ${h.o.i}/${h.o.ids.length}장`:h.o.ph==='rev'?`지난번 단어 복습 이어서 · ${h.o.q.length}개 남음`:`문제 이어서 · ${h.o.q.length}개 남음`):(dn?'다음: '+x.u.key+' · ':'')+`카드 ${grup(x.u).length}장 · 몰라요만 문제로`)+` · ${Math.round(pct(x.u)*100)}%`}:{k:'done',ok:true,t:'지금 있는 단어를 모두 익혔어요!',s:'복습과 게임으로 계속 만나요'})}
  else it.push({k:'pick',ok:false,t:'공부할 급수 고르기',s:'HSK 1급부터 5급까지'});
  if(window.DAILY)it.push({k:'daily',ok:dqDone(),t:'오늘의 문제',s:'매일 1문제'});
  const due=dueIds().length;it.push(due?{k:'review',ok:false,t:`복습: ${due}단어`,s:'잊기 전에 다시 만나기'}:{k:'hman',ok:hmDone(),t:'풍선 탄 덩이',s:'오늘의 단어 게임'});return it}
 function card(){try{const c=$('hCont');if(!c)return;el();let k=$('obDay');if(!k){k=document.createElement('button');k.type='button';k.id='obDay';c.parentNode.insertBefore(k,c);k.onclick=openDay}
  const it=items(),n=it.filter(x=>x.ok).length,all=n===it.length,sk=streakDays();k.className=all?'all':'';
  k.innerHTML=`<span class="odm">${art()}</span><span class="odt"><b>오늘의 5분</b><span class="odr"><span class="odbar">${it.map(x=>`<i class="${x.ok?'on':''}"></i>`).join('')}</span>${n}/${it.length}${sk?`<small>${FLAME(true)} ${sk}</small>`:''}</span></span>`;
  const m=$('mDay5');if(m&&!m.hidden)fill()}catch(e){}}
 const pen=(id,f)=>{let m=$(id);if(!m){m=document.createElement('div');m.className='modal';m.id=id;m.hidden=true;m.innerHTML='<div class="box"></div>';$('mNotes').parentNode.appendChild(m);m.addEventListener('click',f)}return m};
 function openDay(){const m=pen('mDay5',e=>{if(e.target.id==='mDay5'||e.target.closest('[data-odx]')){$('mDay5').hidden=true;return}const b=e.target.closest('[data-od]');if(!b)return;const k=b.dataset.od;$('mDay5').hidden=true;if(k==='step')run();else if(k==='pick')pick();else if(k==='daily')openScroll();else if(k==='review')start('review');else if(k==='hman')hmEnter()});fill();m.hidden=false}
 function fill(){const d=dayNo(),it=items(),n=it.filter(x=>x.ok).length,all=n===it.length,sk=streakDays(),F=all?FUNY:FUN;
  $('mDay5').firstChild.innerHTML=`<div class="odh"><span class="odm">${art()}</span><b>오늘의 5분</b>${sk?`${FLAME(true)}<small>연속 ${sk}일</small>`:''}<em>${n}/${it.length}</em><button class="odx" type="button" data-odx="1" aria-label="닫기">✕</button></div><div class="odf${all?' all':''}">${esc(F[d%F.length])}</div>${it.map(x=>`<button class="odi${x.ok?' ok':''}${x.more?' more':''}" type="button" data-od="${x.k}"><span class="ck">${x.ok?'✓':''}</span><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${x.ok&&!x.more?'':'<span class="arr">›</span>'}</button>`).join('')}${all?'<div class="odall">오늘 완료! 내일 또 만나요</div>':'<p class="odp">셋 다 하고 연속 기록을 이어 가요!</p>'}`}
 function run(){let h=ob();if(!h){const{x}=cur();S.ob=null;if(!x)return;const y=S.obY,d=dayNo();let q=[];
   if(y&&y.d<d){q=W(y.ids).filter(w=>S.retry.includes(w.id)&&rqDue(w.id)).slice(0,REV).map(w=>w.id);S.obY=null}
   S.ob={lv:x.L.id,u:x.u.key,ph:q.length?'rev':'card',ids:grup(x.u).map(w=>w.id),i:0,no:[],ok:[],q:shuffle(q),n2:[]};h=ob()}
  S.lv=h.o.lv;S.unit=h.o.u;save();
  if(h.o.ph==='card')startCards(W(h.o.ids.slice(h.o.i)),{off:h.o.i,tot:h.o.ids.length});else start('ob',W(h.o.q))}
 const put=(l,id)=>{if(!l.includes(id))l.push(id)};
 function card1(id,knew){const o=S.ob;if(!o)return;put(knew?o.ok:o.no,id);o.i++;save()}
 function ara(b,s,g){el();show('home');renderHome();const m=pen('mObN',e=>{if(e.target.closest('#obGo')){$('mObN').hidden=true;run()}else if(e.target.closest('#obNx')){$('mObN').hidden=true;renderHome()}});
  m.firstChild.innerHTML=`<div class="pkart" style="width:130px;height:130px;margin:0 auto">${art()}</div><h2 style="text-align:center">${b}</h2><p style="text-align:center">${s}</p><button class="primary" type="button" id="obGo" style="width:100%">${g}</button><button class="secondary" type="button" id="obNx" style="width:100%;margin-top:8px">나중에 이어서</button>`;m.hidden=false}
 function cDone(){const o=S.ob;if(!o)return;const k=shuffle(o.ok.slice()).slice(0,CHK);o.q=shuffle(o.no.concat(k));o.ph='quiz';save();
  ara(`카드 ${o.ids.length}장 끝!`,o.no.length?`몰라요 ${o.no.length}개${k.length?`와 확인 ${k.length}개`:''}만 풀어 봐요.<br>틀려도 괜찮아요. 맞힐 때까지 다시 나와요.`:`모두 아는 단어네요! ${k.length}개만 가볍게 확인해요.`,`문제 ${o.q.length}개 풀기 ›`)}
 function ans(id,ok,rest){const o=S.ob;if(!o)return;if(!ok)put(o.ph==='rev'?o.n2:o.no,id);o.q=rest;save()}
 function revDone(){const o=S.ob;if(!o||o.ph!=='rev')return false;o.ph='card';save();state=null;ara('지난번 단어 복습 끝!',`이제 새 카드 ${o.ids.length}장을 만나요.`,'카드 보기 ›');return true}
 function onFinish(){const o=S.ob;if(!o||o.ph!=='quiz'||!state||state.kind!=='ob'||o.q.length)return;const d=dayNo(),y=S.obY&&S.obY.d===d?S.obY.ids:[];
  S.obY={d,ids:[...new Set([...y,...o.no,...o.n2])]};S.ob=null;S.pathDay=d;save()}
 function pick(){el();const m=pen('mPick',e=>{const b=e.target.closest('[data-pk]');if(b){S.path={lv:b.dataset.pk,since:dayNo()};S.lv=b.dataset.pk;S.unit='all';S.ob=null;save();$('mPick').hidden=true;renderHome();return}if(e.target.id==='mPick'&&S.path)$('mPick').hidden=true});
  const P={HSK1:['一','처음 만나요','인사, 숫자, 가족, 음식'],HSK2:['二','조금 알아요','길 찾기, 여행, 학교, 취미'],HSK3:['三','꽤 익숙해요','생각과 느낌, 도시, 날씨'],HSK4:['四','대화가 돼요','감정, 회사, 여행, 건강'],HSK5:['五','깊이 배워요','사회, 문화, 일, 생각']};
  m.firstChild.innerHTML=`<div class="pkart">${art()}</div><h2>어디서부터 시작할까요?</h2><p>언제든 설정에서 바꿀 수 있어요</p>${LEVELS.map(L=>`<button class="pkr" type="button" data-pk="${L.id}"><i lang="zh-CN">${(P[L.id]||[L.id])[0]}</i><span><b>${L.name} · ${(P[L.id]||['','' ])[1]}</b><small>${(P[L.id]||['','',''])[2]} · 단어 ${L.words.length}개</small></span></button>`).join('')}`;m.hidden=false}
 setTimeout(()=>{try{card()}catch(e){}},0);
 return{pick,lesson(){PYL.open()},card,onFinish,card1,cDone,ans,revDone,hangulBtn(){},busy:()=>false,kaldi:()=>!!ob()}})();
// ---------- 병음과 성조: 눌러서 듣기, 성조 귀 열기 ----------
const PYL=(()=>{
 const TON=[['ā','1성','높고 평평하게','M6 12H54'],['á','2성','아래에서 위로 올려요','M6 34L54 10'],['ǎ','3성','내려갔다가 살짝 올려요','M6 22Q24 44 34 38T54 18'],['à','4성','위에서 아래로 뚝','M6 8L54 40'],['a','경성','짧고 가볍게','M24 26h12']],
 MA=[['妈','mā','엄마'],['麻','má','삼베'],['马','mǎ','말'],['骂','mà','꾸짖다'],['妈妈','māma','엄마']],
 EX=[[['喝','hē','마시다'],['书','shū','책'],['他','tā','그']],[['人','rén','사람'],['茶','chá','차'],['来','lái','오다']],[['我','wǒ','나'],['好','hǎo','좋다'],['水','shuǐ','물']],[['是','shì','~이다'],['去','qù','가다'],['大','dà','크다']],[['爸爸','bàba','아빠'],['谢谢','xièxie','고마워요'],['名字','míngzi','이름']]],
 SM=[['입술 소리',[['b','ㅃ·ㅂ','八','bā'],['p','ㅍ','怕','pà'],['m','ㅁ','妈','mā'],['f','영어 f','饭','fàn']]],['혀끝 소리',[['d','ㄸ·ㄷ','大','dà'],['t','ㅌ','他','tā'],['n','ㄴ','你','nǐ'],['l','ㄹ','来','lái']]],['목 안쪽 소리',[['g','ㄲ·ㄱ','高','gāo'],['k','ㅋ','看','kàn'],['h','ㅎ','好','hǎo']]],['혀 앞면 소리',[['j','ㅈ','家','jiā'],['q','ㅊ','七','qī'],['x','ㅅ','西','xī']]],['혀를 말아 올리는 소리',[['zh','혀 말고 ㅈ','中','zhōng'],['ch','혀 말고 ㅊ','吃','chī'],['sh','혀 말고 ㅅ','是','shì'],['r','혀 말고 ㄹ','人','rén']]],['혀끝을 이에 대는 소리',[['z','ㅉ','字','zì'],['c','ㅊ','次','cì'],['s','ㅆ','三','sān']]]],
 YM=[['기본 모음',[['a','아','大','dà'],['o','오어','我','wǒ'],['e','으어','喝','hē'],['i','이','一','yī'],['u','우','五','wǔ'],['ü','입을 오므리고 이','女','nǚ']]],['둘이 만난 소리',[['ai','아이','爱','ài'],['ei','에이','杯','bēi'],['ao','아오','好','hǎo'],['ou','어우','走','zǒu'],['ia','이아','家','jiā'],['ie','이에','姐','jiě'],['ua','우아','花','huā'],['uo','우오','多','duō'],['üe','위에','学','xué']]],['셋이 만난 소리',[['iao','이아오','小','xiǎo'],['iu','이어우','九','jiǔ'],['uai','우아이','快','kuài'],['ui','우에이','水','shuǐ']]],['ㄴ으로 끝나요',[['an','안','三','sān'],['en','언','很','hěn'],['ian','이앤','天','tiān'],['in','인','您','nín'],['uan','우안','晚','wǎn'],['un','우언','问','wèn'],['üan','위앤','远','yuǎn'],['ün','윈','运','yùn']]],['ㅇ으로 끝나요',[['ang','앙','忙','máng'],['eng','엉','冷','lěng'],['ong','옹','中','zhōng'],['iang','이앙','想','xiǎng'],['ing','잉','听','tīng'],['iong','이옹','熊','xióng'],['uang','우앙','王','wáng']]]],
 KU=[['3성 + 3성','앞의 3성은 2성처럼 읽어요',[['你好','nǐ hǎo → ní hǎo','안녕하세요'],['很好','hěn hǎo → hén hǎo','아주 좋다']]],['不 (bù)','4성 앞에서는 2성 bú로 바뀌어요',[['不是','bú shì','아니다'],['不好','bù hǎo','좋지 않다']]],['一 (yī)','4성 앞에서는 yí, 나머지 성조 앞에서는 yì',[['一个','yí ge','한 개'],['一天','yì tiān','하루']]],['ü 위의 점','j, q, x, y 뒤에서는 점을 쓰지 않아요. 소리는 그대로 ü!',[['去','qù','가다'],['学习','xuéxí','공부하다']]]];
 const KR=window.SORI?SORI({$,esc,speak,art,SPK,S,save,gain,attend,BGM,show,oneOf:a=>a[Math.floor(Math.random()*a.length)],pre:l=>AZ.pre(l),var:t=>AZ.get(t),done(){played=true},open:()=>{tab='c';open()}}):null,TB=[...(KR?[['c','★','코스']]:[]),['t','ā','성조'],['s','b','성모'],['y','a','운모'],['k','不','변화']];let tab=KR?'c':'t',Q=null;
 const sty=()=>{if($('pyCss'))return;const s=document.createElement('style');s.id='pyCss';s.textContent=`.pytn{display:flex;align-items:center;gap:12px;background:#fff;border:1.5px solid var(--line);border-radius:18px;padding:10px 12px}.pytn svg{flex:none;width:60px;height:48px;background:#fff6ef;border-radius:12px}.pytn>div{flex:1;min-width:0}.pytn h3{margin:0;font-size:16px}.pytn h3 small{color:var(--muted);font-weight:700;font-size:13px;margin-left:5px}.pyx{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}.pyx button,.pygr button{border:1.5px solid var(--line);background:#fffaf5;border-radius:12px;padding:5px 9px;font:inherit;color:var(--ink);cursor:pointer;text-align:left;min-height:0}.pyx b,.pygr em{font:800 18px "Noto Sans SC","Noto Sans KR",sans-serif;font-style:normal}.pyx i{font-style:normal;color:#b8402f;font-weight:800;font-size:13px;margin-left:4px}.pyx small{display:block;font-size:11.5px;color:var(--muted)}.pygr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pygr button{text-align:center;padding:8px 4px}.pygr b{display:block;font:900 24px Nunito,sans-serif;color:#0b4da2}.pygr small{display:block;font-size:12px;color:var(--muted);min-height:16px}.pygr em{font-size:15px;color:#b8402f}.pysc h3{margin:0 0 8px;font-size:15px}.pytn.on,.pyx button.on,.pygr button.on{border-color:#d8402f;background:#fff0ea}.pyq{text-align:center;background:#fff;border:1.5px solid var(--line);border-radius:20px;padding:18px 14px}.pyq .bg{font:800 54px/1.2 "Noto Sans SC",sans-serif}.pyq .op{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.pyq .op button{border:2px solid var(--line);background:#fff8f3;border-radius:16px;padding:8px;font:800 15px Nunito,"Noto Sans KR",sans-serif;color:var(--ink);cursor:pointer}.pyq .op button.ok{border-color:#3f8a5a;background:#eaf6ee}.pyq .op button.no{border-color:#c0392b;background:#fdeeec}.pyq .op svg{display:block;width:60px;height:44px;margin:0 auto}.pyq p{min-height:24px;margin:10px 0 0;font-weight:800}`;document.head.appendChild(s)};
 const kon=d=>`<svg viewBox="0 0 60 48" aria-hidden="true"><path d="M4 46H56" stroke="#efd9c8" stroke-width="2"/><path d="${d}" fill="none" stroke="#d8402f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,ch=x=>`<button type="button" data-ps="${x[0]}"><b lang="zh-CN">${x[0]}</b><i lang="zh-Latn">${x[1]}</i><small>${x[2]}</small></button>`;
 function open(){sty();PRX.cik();$('hTitle').textContent='병음과 성조';$('hStars').innerHTML='';show('hangul');render();$('hList').scrollTop=0}
 function render(){$('hSub').textContent={c:'한 걸음씩, 움직이는 그림으로 만나고 게임으로 입에 붙여요.',t:'중국어는 높낮이로 뜻이 달라져요. 눌러서 듣고 따라 해 봐요.',s:'첫소리예요. 비슷한 우리말 소리는 참고만 하고, 소리를 듣고 따라 해요.',y:'가운뎃소리와 끝소리예요. 눌러서 들어 봐요.',k:'외우지 않아도 괜찮아요. 듣다 보면 저절로 익숙해져요.',q:'소리를 듣고 성조를 골라요.'}[tab];
  $('hTabs').innerHTML=TB.map(x=>`<button class="htab${x[0]===tab?' on':''}" type="button" role="tab" aria-selected="${x[0]===tab}" data-pt="${x[0]}"><b lang="zh-CN">${x[1]}</b><span>${x[2]}</span></button>`).join('');
  const L=$('hList');if(tab==='q')return soru();if(tab==='c'){L.innerHTML=KR.list();return}
  if(tab==='t')L.innerHTML=TON.map((x,i)=>`<div class="pytn">${kon(x[3])}<div><h3>${x[1]} <span lang="zh-Latn" style="color:#d8402f">${x[0]}</span><small>${x[2]}</small></h3><div class="pyx">${ch(MA[i])}${EX[i].slice(0,2).map(ch).join('')}</div></div></div>`).join('')+'<button class="primary" type="button" data-pt="q" style="flex:none">성조 귀 열기 · 듣고 맞히기 ▶</button>';
  else if(tab==='k')L.innerHTML=KU.map(x=>`<div class="pytn"><div><h3>${x[0]}</h3><small style="color:var(--muted);font-weight:700">${x[1]}</small><div class="pyx">${x[2].map(ch).join('')}</div></div></div>`).join('');
  else L.innerHTML=(tab==='s'?SM:YM).map(g=>`<div class="pysc"><h3>${g[0]}</h3><div class="pygr">${g[1].map(x=>`<button type="button" data-ps="${x[2]}"><b lang="zh-Latn">${x[0]}</b><small>${x[1]}</small><em lang="zh-CN">${x[2]} <span lang="zh-Latn">${x[3]}</span></em></button>`).join('')}</div></div>`).join('')}
 const ton=p=>{const n=p.normalize('NFD');return/\u0304/.test(n)?0:/\u0301/.test(n)?1:/\u030c/.test(n)?2:/\u0300/.test(n)?3:4};
 function yeni(){const P=ALL.filter(w=>w.lv==='HSK1'&&w.ko.length===1&&w.hz&&ton(w.hz)<4&&!PRON[w.ko+'|'+w.hz]&&!'一不'.includes(w.ko)),by=[0,1,2,3].map(k=>shuffle(P.filter(w=>ton(w.hz)===k))),qs=[];for(let i=0;i<8;i++)qs.push(by[i%4][i>>2]);return{i:0,ok:0,qs:shuffle(qs.filter(Boolean)),bad:[]}}
 function soru(){if(!Q)Q=yeni();const L=$('hList');if(Q.i>=Q.qs.length){const n=Q.qs.length,ok=Q.ok;L.innerHTML=`<div class="pyq"><div class="bg">${ok===n?'太棒了!':'加油!'}</div><p>${n}문제 중 ${ok}개를 한 번에 맞혔어요</p><small style="color:var(--muted)">헷갈린 소리는 마지막에 다시 들었어요. 매일 조금씩 귀가 열려요!</small><button class="primary" type="button" data-pr="1" style="width:100%;margin-top:14px">한 번 더 ↻</button><button class="secondary" type="button" data-pt="t" style="width:100%;margin-top:8px">성조로 돌아가기</button></div>`;attend();if(ok)gain(ok);Q=null;return}
  const w=Q.qs[Q.i];Q.don=0;L.innerHTML=`<div class="pyq"><small>${Q.i+1} / ${Q.qs.length}</small><div class="bg" lang="zh-CN">${w.ko}</div><button class="say" type="button" data-ps="${w.ko}" aria-label="듣기">${SPK}</button><div class="op">${TON.slice(0,4).map((x,k)=>`<button type="button" data-pa="${k}">${kon(x[3])}${x[1]}</button>`).join('')}</div><p id="pyMs"></p></div>`;setTimeout(()=>{speak(w.ko,true);window.SESY=.94},200)}
 function cevap(b){if(!Q||Q.don)return;const w=Q.qs[Q.i],t=ton(w.hz),k=+b.dataset.pa,ok=k===t;Q.don=1;$('hList').querySelectorAll('[data-pa]').forEach(x=>{if(+x.dataset.pa===t)x.classList.add('ok');else if(x===b)x.classList.add('no')});
  if(ok&&!Q.bad.includes(w))Q.ok++;if(!ok&&!Q.bad.includes(w)){Q.bad.push(w)}if(!ok)Q.qs.push(w);$('pyMs').innerHTML=`${ok?'맞았어요!':'괜찮아요, 뒤에서 다시 들어요.'} <span lang="zh-CN">${w.ko}</span> <span lang="zh-Latn" style="color:#d8402f">${w.hz}</span> ${esc(w.tr)}`;try{BGM.sfx(ok?'ok':'no')}catch(e){}
  if(Q.qs.length>24)Q.qs.length=Math.max(Q.i+1,24);setTimeout(()=>speak(w.ko,true),650);const q=Q;setTimeout(()=>{if(Q!==q||tab!=='q'||$('hangul').hidden)return;Q.i++;soru()},2100)}
 $('hangul').addEventListener('click',e=>{const sr=e.target.closest('[data-sr]');if(sr){KR.start(sr.dataset.sr);return}const p=e.target.closest('[data-ps]');if(p){$('hList').querySelectorAll('.on').forEach(x=>x.classList.remove('on'));p.classList.add('on');speak(p.dataset.ps,true);window.SESY=.94;return}const t=e.target.closest('[data-pt]');if(t){tab=t.dataset.pt;Q=null;render();$('hList').scrollTop=0;return}if(e.target.closest('[data-pr]')){Q=null;soru();return}const a=e.target.closest('[data-pa]');if(a)cevap(a)});
 return{open,KR}})();
const PRX=PRONX({$,esc,SPK,KR:PYL.KR,show,pre:l=>AZ.pre(l)});
function closeIntro(){if(introDone)return;introDone=true;$('intro').classList.add('out');try{INTRO_END()}catch(e){}BGM.start();setTimeout(()=>{$('intro').remove();if(location.hash==='#kontrol')openReview();else if(location.hash==='#gramkontrol'){openGramReview();return}else if(location.hash==='#metin'){openMetinReview();return}else if(location.hash==='#cat'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}setTimeout(()=>{try{crEnter()}catch(e){}},200);return}else if(location.hash==='#jump'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}setTimeout(()=>{try{djEnter()}catch(e){}},200);return}else if(!S.storySeen&&!(typeof chPending!=='undefined'&&chPending))openStory(()=>{if(!S.pathAsked)ONB.pick()});else if(!S.pathAsked&&!(typeof chPending!=='undefined'&&chPending))setTimeout(()=>{if(!ONB.busy())!S.path&&ONB.pick()},400);offerRestore()},550)}
$('intro').addEventListener('click',closeIntro);
document.addEventListener('keydown',e=>{if(!introDone){e.preventDefault();closeIntro()}},{capture:true});
$('intro').focus();
// lobi alt bilgisi: telif · sürüm · güncelleme tarihi (dokununca yenilikler)
function renderFoot(){if(!NOTES.length)return;const tx=`<span>© 2026 JINDAM LANGUAGE LAB (WONJU)<i> ·</i></span> <span>v${NOTES[0][0]}${BUILD?` (v${BUILD})`:''} · ${NOTES[0][1].replace(/-/g,'.')}${IS_SAMSUNG?' · Samsung':''}</span>`;for(const e of [$('hFoot'),document.querySelector('.icopy')])if(e)e.innerHTML=tx}
renderFoot();$('hFoot').onclick=()=>$('bNotes').click();
// kaydırma, yakınlaştırma ve kopyalama engeli (yazı alanları hariç)
{const ed=el=>el&&el.closest&&el.closest('input,textarea,select,[contenteditable]');
 const scrollable=el=>{for(;el&&el!==document.body;el=el.parentElement){const cs=getComputedStyle(el),o=cs.overflowY,ox=cs.overflowX;if(((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+1)||((ox==='auto'||ox==='scroll')&&el.scrollWidth>el.clientWidth+1))return true}return false};
 ['gesturestart','gesturechange','gestureend'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
 document.addEventListener('touchmove',e=>{if(e.touches.length>1||(!scrollable(e.target)&&!ed(e.target)))e.preventDefault()},{passive:false});
 document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
 ['contextmenu','copy','cut','dragstart','selectstart'].forEach(ev=>document.addEventListener(ev,e=>{if(!ed(e.target))e.preventDefault()}));
 document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0'].includes(e.key))e.preventDefault()});}

// ---------- TSC 말하기 (tsc.js) ----------
const TSCL=TSC({$,esc,speak,SPK,S,save,gain,attend,BGM,show,KR:PYL.KR,IOS:IOSA,busy:voiceBusy,wait:()=>AZ.wait(),pre:l=>AZ.pre(l,20),done(){played=true},ev(){show('home');HTAB='tsc';renderHome()},
 sus(){try{AZ.stop();GTA.pause();if(GTcur!==GTA)GTcur.pause();window.__utt=null;if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();ttsWait(false);BGM.duck(false)}catch(e){}}});
const HSKL=HSK({$,esc,speak,SPK,S,save,gain,attend,BGM,show,kit:TSCL.kit,done(){played=true},ev(){show('home');HTAB='hsk';renderHome()}});

// ---------- 공부 기록: 공부한 날 · 공부 시간 (çalışma günleri ve süresi, 2026-12-03'ten itibaren) ----------
let lastInput=Date.now();['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{lastInput=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(document.hidden||Date.now()-lastInput>60000)return;if(state&&state.kind==='ch'&&!$('game').hidden)return;
 if(['game','cards','hlesson','yaz','daily','hangul','prog','hman','djump','tsc','hskx'].some(id=>{const e=$(id);return e&&!e.hidden})){S.tsec+=5;if(S.tsec%60===0)save()}},5000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function bestStreak(){const a=[...new Set(S.days)].sort((x,y)=>x-y);let b=0,c=0,p=null;for(const d of a){c=p!=null&&d===p+1?c+1:1;b=Math.max(b,c);p=d}return b}
function wordsLearned(){return Object.values(S.mem||{}).filter(m=>m&&m.c>0).length}
function fmtTime(sec){const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);return h?L2(`${h} sa ${m} dk`,`${h}시간 ${m}분`):L2(`${m} dk`,`${m}분`)}
function fmtDay(d){const x=new Date(d*864e5);return `${x.getUTCFullYear()}.${x.getUTCMonth()+1}.${x.getUTCDate()}`}

// ---------- 오늘의 퀴즈 (Günün Quiz'i): her gün herkese aynı 5 soru ----------
function rng32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function seededShuf(arr,seed){const r=rng32(seed),a=arr.slice();for(let i=a.length-1;i>0;i--){const j=(r()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a}
// her havuz kendi sırasında döner: bir tur bitmeden aynı soru tekrar gelmez, her turda sıra yeniden karışır
function dqPick(key,list,g){const n=list.length,cyc=Math.floor(g/n),perm=seededShuf([...Array(n).keys()],key*7919+cyc*104729+13);return list[perm[g%n]]}

function dqBuild(d){const D=window.DAILY;if(!D)return[];
 // günün konusu tarihe göre rastgele; her konu kendi havuzunda tekrar etmeden döner
 // atasözü/deyim çıkarıldı: yalnızca Kore–Türkiye tarih, sanat, kültür, kişiler, toplum
 const cats=['bj','cul','food','lang','hist'].filter(c=>D[c]&&D[c].length),cat=cats[Math.floor(rng32(d*2654435761>>>0)()*cats.length)],key={bj:3,cul:4,food:5,lang:6,hist:7}[cat],pool=D[cat];
 let g=0;for(let k=20788;k<d;k++)if(cats[Math.floor(rng32(k*2654435761>>>0)()*cats.length)]===cat)g++;// 2026-12-01'den beri bu konunun kaçıncı günü
 const q={cat,p:dqPick(key,pool,g)},s0=d*31;
 if(cat==='prov')q.opts=seededShuf(q.p.o,s0).map(o=>({lab:o,ok:o===q.p.a,ko:1}));
 else if(cat==='idiom'){const oth=seededShuf(D.idiom.filter(x=>x!==q.p),s0).slice(0,3);q.opts=seededShuf([q.p,...oth],s0+1).map(x=>({x,ok:x===q.p}))}
 else q.opts=seededShuf([0,1,2,3],s0).map(j=>({j,ok:j===q.p.a}));
 return [q]}
let DQ=null;
function dqDone(){return !!(S.gq&&S.gq.d===dayNo())}
function dqCatL(c){const x={prov:['Atasözü','속담'],idiom:['Dört heceli deyim · 사자성어','사자성어'],bj:['','북경 이야기'],cul:['','중국 문화'],food:['','중국 음식'],lang:['','중국어 상식'],hist:['','역사와 명절']}[c]||['',''];return L2(x[0],x[1])}
function dqLabel(q,o){if(q.cat==='prov')return o.lab;if(q.cat==='idiom')return L2(o.x.tr,o.x.ko);return (S.lang==='ko'?q.p.ko:q.p.tr).o[o.j]}
function dqStart(){const d=dayNo();DQ={d,qs:dqBuild(d),i:0,ans:[],ms:0};if(!DQ.qs.length)return;
 $('dqTime').textContent='';show('daily');dqAsk()}
function dqBox(){return $(DQ&&DQ.el||'dqBody')}
function dqAsk(){const q=DQ.qs[DQ.i];if(!DQ.el){$('dqCount').textContent=fmtDay(DQ.d);$('dqProg').style.width='0%'}
 let head='';
 if(q.cat==='prov')head=`<p class="ins">${L2('Boşluğa hangi kelime gelir?','빈칸에 들어갈 말은?')}</p><div class="ko" lang="zh-CN">${esc(q.p.q).replace('( )','<i>?</i>')}</div>`;
 else if(q.cat==='idiom')head=`<p class="ins">${L2('Bu deyimin anlamı nedir?','이 사자성어의 뜻은?')}</p><div class="ko" lang="zh-CN">${esc(q.p.k)}<span class="hj">${esc(q.p.h)}</span></div>`;
 else head=`<div class="tx">${esc((S.lang==='ko'?q.p.ko:q.p.tr).q)}</div>`;
 dqBox().innerHTML=`<span class="dqcat ${q.cat}">${esc(dqCatL(q.cat))}</span><div class="dqq">${head}</div><div class="dqans">${q.opts.map((o,j)=>`<button class="answer" data-j="${j}"${q.cat==='prov'?' lang="zh-CN"':''}><span class="n">${j+1}</span><span>${esc(dqLabel(q,o))}</span></button>`).join('')}</div><div class="dqxw"></div>`;
 dqBox().scrollTop=0;DQ.lock=false;DQ.t0=performance.now();
}
function dqAnswer(j,review){if(!DQ||DQ.lock)return;DQ.lock=true;const q=DQ.qs[DQ.i],ok=q.opts[j].ok;if(!review)try{BGM.sfx(ok?'ok':'no')}catch(e){}
 if(!review&&DQ.el&&!DQ.rec){try{BGM.sfx(ok?'ok':'no')}catch(e){}}
 if(!review&&(!DQ.el||DQ.rec)){DQ.ms+=performance.now()-DQ.t0;DQ.ans.push(ok);try{BGM.sfx(ok?'ok':'no')}catch(e){}
  if(!dqDone()){S.gq={d:DQ.d,sc:ok?1:0,t:Math.round(DQ.ms/100)/10,r:[ok],j};S.gqn=(S.gqn||0)+1;if(ok)S.gqp=(S.gqp||0)+1;save()}}
 if(DQ.el)$('scRes').classList.add(ok?'dogru':'yanlis');dqBox().querySelectorAll('.answer').forEach((b,k)=>{b.disabled=true;b.classList.add(q.opts[k].ok?'ok':k===j?'no':'dim')});
 const ko=S.lang==='ko';let x='';
 if(q.cat==='prov')x=`<div class="full"><span lang="zh-CN">${esc(q.p.full)}</span><button class="say sm" data-say="${esc(q.p.full)}" aria-label="${esc(t('listen'))}">${SPK}</button></div><div>${esc(ko?q.p.ko:q.p.tr)}</div>`+(q.p.eq?`<div class="eq"><b>${L2('Benzer Türk atasözü','비슷한 튀르키예 속담')}</b>${esc(q.p.eq)}</div>`:'');
 else if(q.cat==='idiom')x=`<div class="full"><span lang="zh-CN">${esc(q.p.k)} · ${esc(q.p.h)}</span><button class="say sm" data-say="${esc(q.p.k)}" aria-label="${esc(t('listen'))}">${SPK}</button></div><div>${esc(ko?q.p.ko:q.p.tr)}</div>`;
 else x=`<div>${esc((ko?q.p.ko:q.p.tr).x)}</div>`;
 dqBox().querySelector('.dqxw').innerHTML=`<div class="dqx"><b style="color:${ok?'#3f8a5a':'#b33a2e'}">${ok?L2('Doğru! ✓','정답이에요! ✓'):L2('Olsun, şimdi öğrendin ↻','괜찮아요, 이제 알았어요 ↻')}</b><br>${x}</div><p class="dqnote" style="margin-top:8px">${L2('Yarın yeni bir soru seni bekliyor! 📜','내일 새 문제가 기다려요! 📜')}</p><button class="primary dqok" style="margin-top:6px;width:100%">${esc(t('ok'))}</button>`;if(DQ.el)dqSig();

 setTimeout(()=>{const n=dqBox().querySelector('.dqok');if(n)n.scrollIntoView({block:'nearest',behavior:'smooth'})},80)}
$('dqBody').addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(b){dqAnswer(+b.dataset.j);return}
 const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 if(e.target.closest('.dqok')){DQ=null;show('home');renderHome();return}
 });
// yarıda bırakılırsa: en az bir cevap verildiyse kalanlar yanlış sayılır ve günün kaydı kapanır (soruları görüp yeniden başlamayı önler)
$('dqQuit').onclick=()=>{DQ=null;show('home');renderHome()};
// ---------- 두루마리 (rulo): bugünkü soruyu yeniden aç, tekrar çöz ve açıklamayı oku (kayıt değişmez) ----------
function scrollIcon(ok){return `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="12" width="28" height="24" rx="2" fill="#f7ecd0" stroke="#7a4520" stroke-width="2"/><path d="M15 19h18M15 24h18M15 29h11" stroke="#c9b68a" stroke-width="2.2" stroke-linecap="round"/><rect x="5" y="7" width="38" height="7" rx="3.5" fill="#8a4f26" stroke="#5a3216" stroke-width="1.5"/><rect x="5" y="34" width="38" height="7" rx="3.5" fill="#8a4f26" stroke="#5a3216" stroke-width="1.5"/><circle cx="5" cy="10.5" r="3.4" fill="#e2b75a" stroke="#a97a22"/><circle cx="43" cy="10.5" r="3.4" fill="#e2b75a" stroke="#a97a22"/><circle cx="5" cy="37.5" r="3.4" fill="#e2b75a" stroke="#a97a22"/><circle cx="43" cy="37.5" r="3.4" fill="#e2b75a" stroke="#a97a22"/><path d="M30 33l3 9 3-4 3 4 1-9" fill="#b33a2e"/></svg><span class="ck ${ok==null?'new':ok?'':'no'}">${ok==null?'?':ok?'✓':'✗'}</span>`}
// 첫 화면 단추 네 개의 자리: 식물이 크면 위로 밀지 않고 옆으로 비킴. 위 줄은 노래·목표 표시 아래까지만
// 식물 크기 한도: 높이는 장면의 58%, 너비는 34%까지. 레벨이 오를수록 한도도 조금씩 커져서 자라는 느낌은 남김
function petFit(){try{const m=$('mascot'),sv=m.querySelector('svg'),h=m.parentElement,H=h.clientHeight,W=h.clientWidth;if(!sv||!H||!W)return;const bb=sv.getBBox(),vb=sv.viewBox.baseVal;if(!bb.height||!vb.height)return;
 const w=m.clientWidth,mh=m.clientHeight,k=Math.min(w/vb.width,mh/vb.height),oy=(mh-vb.height*k)/2,g=(.84+.16*Math.min(20,S.level)/20)*(sceneId==='car'?.86:1),s=Math.min(1,.47*H*g/(bb.height*k),(S.level>14?.38:.28)*W*g/(bb.width*k));
 sv.style.transformOrigin='50% '+(oy+(bb.y+bb.height-vb.y)*k).toFixed(1)+'px';sv.style.transform=s<.995?'scale('+s.toFixed(3)+')':'';if(typeof HAVA!=='undefined')HAVA.giy()}catch(e){}}
function sidePos(){petFit();const m=$('mascot'),hab=m.parentElement,hr=hab.getBoundingClientRect(),mr=m.getBoundingClientRect();if(!mr.width||!hr.width)return null;
 let half=0;try{const sv=m.querySelector('svg'),bb=sv.getBBox(),vb=sv.viewBox.baseVal;half=bb.width*Math.abs(sv.getScreenCTM().a)/2}catch(e){}
 const H=hr.height,W=hr.width,dar=H<236;hab.classList.toggle('dar',dar);const cx=mr.left-hr.left+mr.width/2,top=Math.max(64,H-104),low=Math.max(Math.min(64,Math.max(44,top-76)),Math.min(cheerY()-78,top-94)),up=Math.min(top,low+94),off=Math.min(Math.max(52,half+4),W/2-78);
 if(dar)return{low:Math.max(8,H-150),up:Math.max(60,H-96),l:Math.max(6,cx-off-50),r:Math.min(W-56,cx+off)};
 return{low,up,l:Math.max(6,cx-off-50),r:Math.min(W-56,cx+off)}}
function renderScrollBtn(){requestAnimationFrame(petFit)}
window.addEventListener('resize',()=>{if(!$('home').hidden)renderScrollBtn()});
// 문제와 어울리는 풍경 띠: 한국 문제는 궁궐, 나머지는 이스탄불 여섯 곳을 날마다 돌아가며. 덩이가 답에 따라 뛰거나 갸웃함
function dqRes(){const q=DQ.qs[0],kr=['kr','prov','idiom'].includes(q.cat),L=MANZARA.L,yer=L[((DQ.d%L.length)+L.length)%L.length].id,b=$('scRes');b.className='scres';
 const sv=kr?DSC.koreaSVG(true):MANZARA.sahne(yer,sceneMode,'',0);
 b.innerHTML=sv.trim().replace(/viewBox="[^"]*"/,'viewBox="130 336 740 330"').replace(/preserveAspectRatio="[^"]*"/,'preserveAspectRatio="xMidYMax slice"')+`<div class="scdeo">${art(S.lvF||S.level)}</div>`;
 try{const s=b.querySelector('.scdeo svg'),x=s.getBBox();if(x.height)s.setAttribute('viewBox',[x.x-3,x.y-3,x.width+6,x.height+6].join(' '));s.setAttribute('preserveAspectRatio','xMidYMax meet')}catch(e){}}
// 스크롤 없이 한눈에: 넘치면 그림과 글자를 조금 줄임
function dqSig(){const w=$('scWrap'),p=w.querySelector('.paper');w.classList.remove('sik');const mh=innerHeight*.82;if(p.scrollHeight>mh)w.classList.add('sik')}
function openScroll(){if(!window.DAILY)return;const done=dqDone(),g=S.gq,d=done?g.d:dayNo();DQ={d,qs:dqBuild(d),i:0,ans:[],ms:0,el:'scBody',rec:!done};if(!DQ.qs.length)return;
 $('scT').textContent='📜 '+L2("Günün sorusu","오늘의 문제")+' · '+fmtDay(d);
 $('scSub').textContent=done?L2('Bugünkü cevabın: ','오늘 내 답: ')+(g.sc?L2('Doğru ✓','정답 ✓'):L2('Yanlış ✗','오답 ✗'))+L2(' · Tekrar çözebilirsin, kayıt değişmez.',' · 다시 풀어도 기록은 그대로예요.')
  :L2('Herkese aynı soru, günde bir kez. İlk cevabın kaydedilir.','모두에게 같은 문제, 하루 한 번. 첫 답이 기록돼요.');
 dqAsk();$('cheer').classList.remove('show');const w=$('scWrap');w.classList.remove('open');$('mScroll').hidden=false;dqRes();dqSig();void w.offsetWidth;
 try{flipSfx(true)}catch(e){}setTimeout(()=>w.classList.add('open'),60)}
function closeScroll(){const w=$('scWrap');w.classList.remove('open');setTimeout(()=>{$('mScroll').hidden=true;$('scBody').innerHTML='';if(DQ&&DQ.el)DQ=null;if(!$('home').hidden)renderHome()},450)}
$('mScroll').addEventListener('click',e=>{if(e.target.id==='mScroll'||e.target.closest('#scX')||e.target.closest('.rod')){closeScroll();return}
 const b=e.target.closest('[data-j]');if(b){dqAnswer(+b.dataset.j);return}
 const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 if(e.target.closest('.dqok'))closeScroll()});
// ---------- 풍선 탄 덩이 (Deongi'yi Kurtar): harf (자모) tahmin et; her yanlışta bir balon patlar, son balonda Türkçe ipucu ----------
const HM_VS={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜㅓ','ㅞ':'ㅜㅔ','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ'};
const HM_KEYS=[[...'qwertyuiop'],[...'asdfghjkl'],[...'zxcübnm']];
// 오늘의 풍선 단어: HSK 1·2급의 두 글자 이상 단어, 병음 4~9글자
window.NOUNS=ALL.filter(w=>/^HSK[12]$/.test(w.lv)&&w.ko.length>1&&/^[a-zü]{4,9}$/.test(pyFlat(w.hz))).map(w=>[w.ko,w.tr,w.hz]);
const HM_MAX=6,HM_COL=['#e8554e','#f0a030','#ffd54a','#5cb85c','#4aa3df','#9b6bd6'];
let HM=null;
function hmParts(ch){const [c,v,...j]=jamo(ch);return {c,v:[...(HM_VS[v]||v)],j}}
function hmNew(){const W=window.NOUNS||[];if(!W.length)return;const d=dayNo(),n=W.length,g=d-20788,perm=seededShuf([...Array(n).keys()],911+Math.floor(g/n)*104729),k=W[perm[((g%n)+n)%n]];
 HM={d,ko:k[0],tr:k[1],hz:k[2],syl:[...pyFlat(k[2])].map((c,i)=>({c,v:[],j:[],t:k[2].normalize('NFC')[i]})),got:new Set(),bad:[],done:false,win:false};HM.need=new Set(HM.syl.flatMap(p=>[p.c,...p.v,...p.j]));
 const st=S.hm&&S.hm.d===d?S.hm:null;if(st){HM.got=new Set(st.got||[]);HM.bad=(st.bad||[]).slice();HM.done=!!st.done;HM.win=!!st.win;HM.cont=!!st.cont;HM.gu=!!st.gu;HM.show=HM.done;HM.restored=HM.done}}
function hmSave(){S.hm={d:HM.d,got:[...HM.got],bad:HM.bad.slice(),done:HM.done,win:HM.win,cont:!!HM.cont,gu:!!HM.gu};save()}
// kaybedince önce cevabı göstermeden 'reklam izle, bir şans daha' sorulur
function hmOffer(){try{return !!(HM&&HM.done&&!HM.win&&!HM.cont&&!HM.gu&&window.Ads&&Ads.canReward())}catch(e){return false}}
function hmDone(){return !!(S.hm&&S.hm.d===dayNo()&&S.hm.done)}
function hmOpen(){if(!window.NOUNS)return;hmNew();$('cheer').classList.remove('show');show('hman');hmRender();if(!HM.done&&!HM.got.size&&!HM.bad.length&&!S.hmNoHow)hmHow(true)}
// oyunun nasıl oynandığı: yeni oyun başlarken çıkar, sağ üstteki ? ile yeniden açılır
function hmHow(on){const p=$('hmHow');if(!on){if(!p.hidden){S.hmNoHow=$('hmNoHow').checked?1:0;save()}p.hidden=true;return}
 const bal=(n,x)=>`<svg viewBox="0 0 ${n*19+4} 34" aria-hidden="true">${HM_COL.slice(0,n).map((c,i)=>i===x?`<g transform="translate(${i*19+11} 14)" stroke="${c}" stroke-width="2.6" stroke-linecap="round"><path d="M-7 0h-2M7 0h2M0-8v-3M0 8v3M-5-5l-2-3M5-5l2-3M-5 5l-2 3M5 5l2 3"/></g>`:`<path d="M${i*19+11} 23v9" stroke="#5b6b85" stroke-width="1.4"/><ellipse cx="${i*19+11}" cy="13" rx="8.4" ry="10.4" fill="${c}" stroke="#1f2d4a" stroke-width="1.4"/><ellipse cx="${i*19+8}" cy="9" rx="2" ry="3" fill="#fff" opacity=".6"/>`).join('')}</svg>`,
 row=(v,a)=>`<li><span class="hwv" aria-hidden="true">${v}</span><p>${a}</p></li>`;
 p.innerHTML=`<div class="hmcard how" role="dialog" aria-modal="true" aria-labelledby="hwT"><b class="hmres" id="hwT">${L2("Deongi'yi Kurtar nasıl oynanır?",'풍선 탄 덩이, 이렇게 해요')}</b>
  <p class="hwp">${L2('Gizli Korece kelimeyi bul, Deongi suya düşmesin!','숨은 중국어 단어의 병음을 찾아 덩이를 구해 주세요!')}</p>
  <ol>${row('<i>h</i><i>a</i><i>o</i>',L2('Kelimede olabilecek <b>harflere</b> tek tek dokun.','병음에 들어 있을 것 같은 <b>알파벳</b>을 하나씩 눌러요.'))}
  ${row('<i class="g">ǎ</i>',L2('<b>Doğruysa</b> tuş yeşil olur, harf kutudaki yerine geçer.','<b>맞으면</b> 초록색이 되고, 글자가 칸에 들어가요.'))}
  ${row(bal(3,2),L2(`<b>Yanlışsa</b> bir balon patlar. ${HM_MAX} balonun var.`,`<b>틀리면</b> 풍선이 하나 터져요. 풍선은 모두 ${HM_MAX}개예요.`))}
  ${row(bal(3),L2('<b>Son balonda</b> kelimenin Türkçesi ipucu olarak çıkar.','<b>풍선이 셋</b> 남으면 한국어 뜻을 힌트로 보여 줘요.'))}</ol>
  <p class="hwn">${L2('ㅘ gibi harfleri iki tuşla bul: ㅗ + ㅏ','성조는 맞히면 저절로 붙어요. ü도 있어요.')}<br>${L2('Her gün yeni bir kelime var.','단어는 날마다 새로 나와요.')}</p>
  <button class="primary" id="hwGo" type="button">${HM&&(HM.got.size||HM.bad.length)?L2('Oyuna dön','계속하기'):L2('Başla','시작하기')}</button>
  <label class="hwc"><input type="checkbox" id="hmNoHow"${S.hmNoHow?' checked':''}> ${L2('Oyun başlarken bir daha gösterme','다음부터 시작할 때 보지 않기')}</label></div>`;
 p.hidden=false;$('hwGo').focus({preventScroll:true})}
// sahne: rüzgârda süzülen balon demeti + sepet içinde Deongi (koordinatlar düğüm noktasına göre)
const HMB=[[-62,-58],[-38,-82],[-13,-96],[13,-96],[38,-82],[62,-58]];
let HMA=null;
function hmSceneSVG(){// 크즈 쿨레시 앞바다. 풍선·바구니·물결은 풍경과 같은 먹선 그림체 (덩이에는 테두리 없음)
 const K='#1b1736',Y=MANZARA.Y,kr=Y.karis;
 const bal=HMB.map(([x,y],i)=>{const c=HM_COL[i];return`<g class="hmbal" data-b="${i}" style="animation-delay:${(-i*.37).toFixed(2)}s"><path d="M${x} ${y+20}Q${x*.55} ${y*.45+12} 0 0" stroke="${K}" stroke-width="1.1" fill="none" opacity=".8"/><path d="M${x} ${y-19}C${x+13} ${y-19} ${x+17} ${y-8} ${x+15} ${y+2}C${x+13} ${y+11} ${x+5} ${y+17} ${x} ${y+18.5}C${x-5} ${y+17} ${x-13} ${y+11} ${x-15} ${y+2}C${x-17} ${y-8} ${x-13} ${y-19} ${x} ${y-19}Z" fill="url(#hmb${i})" stroke="${K}" stroke-width="1.2"/><path d="M${x-3.4} ${y+22.5}L${x} ${y+17.5}L${x+3.4} ${y+22.5}Q${x} ${y+21} ${x-3.4} ${y+22.5}Z" fill="${c}" stroke="${K}" stroke-width="1" stroke-linejoin="round"/><path d="M${x-10.5} ${y-3}Q${x-10} ${y-12} ${x-4} ${y-14.5}" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"/><circle cx="${x-10}" cy="${y+3}" r="1.3" fill="#fff" opacity=".7"/></g>`}).join('');
 const bd=HM_COL.map((c,i)=>`<radialGradient id="hmb${i}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="${kr(c,'#ffffff',.45)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${kr(c,'#3a1c6a',.42)}"/></radialGradient>`).join('');
 const deo=art(1,'','','').replace(/viewBox="[^"]*"/,'viewBox="58 116 66 82"').replace(/^<svg/,'<svg x="-29" y="52" width="58" height="72"');
 const ist=MANZARA.sahne('jl',sceneMode,'',40).trim().replace(/^<svg[^>]*>/,'<svg id="hmIst" x="-150" y="-40" width="600" height="420" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMax slice">');
 const sweat=[[-30,62],[33,58],[-38,82],[40,80],[-24,46],[28,44]].map(([x,y],i)=>`<path class="hmsw" data-s="${i}" d="M${x} ${y}c-3 5 -5 8 -5 11a5 5 0 0 0 10 0c0 -3 -2 -6 -5 -11z" fill="#8fd6fb" stroke="${K}" stroke-width="1" style="animation-delay:${(i*.23).toFixed(2)}s"/>`).join('');
 const n=sceneMode==='dusk',g=sceneMode==='sunset',S1=n?['#5a63b4','#39408c','#8fa0ee']:g?['#6f74c4','#4a4f9e','#ffd9b8']:['#62b4ec','#3787d2','#ffffff'],S2=n?['#3f478f','#20265c']:g?['#5058a8','#2c3278']:['#3f8fd8','#1f62b0'];
 const dal=(y,b,adim)=>{let p=`M-120 ${y}`;for(let x=-120,k=0;x<420;x+=adim,k++)p+=`q${adim/2} ${k%2?b:-b} ${adim} 0`;return p};
 let or='';for(let k=0;k<5;k++)or+=`<path d="M${-37+k*1.6} ${113+k*6.3}H${37-k*1.6}" stroke="${K}" stroke-width=".9" opacity=".55"/>`;for(let k=-4;k<=4;k++)or+=`<path d="M${k*8.2} 110L${k*6.6} 143" stroke="#8a4a26" stroke-width="1.6" opacity=".7"/>`;
 return `<svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" class="hmsvg" aria-hidden="true">
  <defs>${bd}<linearGradient id="hmsp"><stop offset="0" stop-color="#f3b46a"/><stop offset=".35" stop-color="#e09a50"/><stop offset="1" stop-color="#9a5638"/></linearGradient><linearGradient id="hmd1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S1[0]}"/><stop offset="1" stop-color="${S1[1]}"/></linearGradient><linearGradient id="hmd2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S2[0]}"/><stop offset="1" stop-color="${S2[1]}"/></linearGradient></defs>
  <rect id="hmBg" width="300" height="420" fill="${S1[1]}"/>${ist}
  <g id="hmGrp"><g id="hmRope"><path d="M0 0L-31 110M0 0L31 110M0 0L-12 108M0 0L12 108" stroke="${K}" stroke-width="2.4"/><path d="M0 0L-31 110M0 0L31 110M0 0L-12 108M0 0L12 108" stroke="#d9a35c" stroke-width="1.2"/></g><g id="hmBals">${bal}</g><circle r="3" fill="#ffd45a" stroke="${K}" stroke-width="1"/>
   <g id="hmDeo">${deo}</g>
   <g id="hmBasket"><path d="M-36 108h72l-6 32q-1 5 -6 5h-48q-5 0 -6 -5z" fill="url(#hmsp)" stroke="${K}" stroke-width="1.4" stroke-linejoin="round"/>${or}<path d="M-34 117H34L32.500 126H-32.500Z" fill="#fff" stroke="${K}" stroke-width="1"/>${[-24,-12,0,12,24].map((x,k)=>k%2?`<path d="M${x} 118.500l3 3-3 3-3-3z" fill="#e8303f"/>`:`<path d="M${x} 118l4 3.500-4 3.500-4-3.500z" fill="#1c5fc0"/>`).join('')}<rect x="-40" y="103" width="80" height="8.500" rx="4.200" fill="#c97a45" stroke="${K}" stroke-width="1.4"/><path d="M-35 105.800H28" stroke="#ffd7a0" stroke-width="1.600" stroke-linecap="round" opacity=".8"/></g>
   <g id="hmSweat">${sweat}</g><g id="hmFx"></g></g>
  <g id="hmSplash" opacity="0"><path d="M122 352q-14 -26 -4 -40M178 352q14 -26 4 -40M150 348v-34M134 350q-6 -18 0 -26M166 350q6 -18 0 -26" stroke="#e8f6fd" stroke-width="5" stroke-linecap="round" fill="none"/></g>
  <g class="hmsea"><g class="hmw1"><path d="${dal(350,11,25)}V420H-120Z" fill="url(#hmd1)" stroke="${K}" stroke-width="1.2"/><path d="${dal(353.500,11,25)}" stroke="${S1[2]}" stroke-width="2" fill="none" opacity=".85"/></g>
   <g class="hmw2"><path d="${dal(366,12,30)}V420H-120Z" fill="url(#hmd2)" stroke="${K}" stroke-width="1.2"/><path d="${dal(369.500,12,30)}" stroke="${S1[2]}" stroke-width="2.200" fill="none" opacity=".9"/></g>
   <g class="hmw3" fill="none" stroke="${S1[2]}" stroke-width="1.6" stroke-linecap="round" opacity=".55"><path d="M28 392q6 -3 12 0t12 0M140 400q6 -3 12 0t12 0M238 388q6 -3 12 0t12 0"/></g></g>
 </svg>`}
function hmAnimStart(){cancelAnimationFrame(HMA&&HMA.raf);HMA={t0:performance.now(),last:performance.now(),p:[Math.random()*6,Math.random()*6,Math.random()*6],wx:0,wv:0,y:hmTop+118*Math.min(1,(352-hmTop-16)/262),vy:0,fall:false,raf:0};
 if(HM.restored&&!HM.win){HMA.fall=true;HMA.y=560;HMA.splash=1}
 const step=now=>{if(!HM||$('hman').hidden){HMA.raf=0;return}const dt=Math.min(.05,(now-HMA.last)/1000),t=(now-HMA.t0)/1000;HMA.last=now;
  // rüzgâr: yavaş rastgele yürüyüş + iki sinüs
  HMA.wv+=(Math.random()-.5)*28*dt-HMA.wx*.35*dt;HMA.wv*=.985;HMA.wx=Math.max(-30,Math.min(30,HMA.wx+HMA.wv*dt*8));
  const bad=HM.bad.length,shake=1+bad*.15,x=150+HMA.wx+Math.sin(t*.43+HMA.p[0])*12*shake+Math.sin(t*1.07+HMA.p[1])*5;
  const rot=Math.sin(t*.8+HMA.p[2])*5*shake+HMA.wv*.15;
  const k=Math.min(1,(352-hmTop-16)/262),base=hmTop+118*k,low=352-150*k-14,stepY=Math.max(2,(low-base)/(HM_MAX-1));let target=HM.done&&HM.win?base-4:Math.min(low,base+bad*stepY);HMA.k=k;
  if(HMA.fall){HMA.vy+=520*dt;HMA.y+=HMA.vy*dt}else HMA.y+=(target-HMA.y)*Math.min(1,dt*2.2);
  const bob=HMA.fall?0:Math.sin(t*1.4)*5;
  $('hmGrp').setAttribute('transform',`translate(${x.toFixed(1)} ${(HMA.y+bob).toFixed(1)}) rotate(${(HMA.fall?Math.min(35,HMA.vy*.05):rot).toFixed(2)}) scale(${(HMA.k||1).toFixed(3)})`);
  if(HMA.fall&&HMA.y>255&&!HMA.splash){HMA.splash=1;hmSplashSfx();const s=$('hmSplash');s.setAttribute('transform',`translate(${(x-150).toFixed(0)} 0)`);s.classList.add('on')}
  HMA.raf=requestAnimationFrame(step)};
 HMA.raf=requestAnimationFrame(step)}
function hmSceneUpdate(popIdx){const left=HM_MAX-HM.bad.length;
 document.querySelectorAll('#hmBals .hmbal').forEach(g=>{const i=+g.dataset.b;g.style.display=i<left?'':'none'});
 if(popIdx!=null){const [x,y]=HMB[popIdx],fx=$('hmFx');fx.insertAdjacentHTML('beforeend',`<g class="hmpop" transform="translate(${x} ${y})"><path d="M-16 0h-8M16 0h8M0 -18v-8M-12 -12l-6 -6M12 -12l6 -6M-12 12l-6 6M12 12l6 6" stroke="${HM_COL[popIdx]}" stroke-width="3" stroke-linecap="round"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#b33a2e" font-family="Nunito,sans-serif">POP!</text></g>`);
  const last=fx.lastElementChild;setTimeout(()=>last&&last.remove(),700)}
 const nSw=Math.min(6,HM.bad.length);document.querySelectorAll('#hmSweat .hmsw').forEach(p=>p.classList.toggle('on',+p.dataset.s<nSw&&!(HM.done&&HM.win)));
 $('hmRope').style.display=left>0||HM.win?'':'none';
 $('hmDeo').classList.toggle('happy',HM.done&&HM.win)}
function hmUI(){const left=HM_MAX-HM.bad.length,showHint=!HM.done&&left<=3;
 $('hmTitle').textContent=L2("Deongi'yi Kurtar",'풍선 탄 덩이');$('hmWins').textContent='';
 const sylTxt=HM.syl.map(x=>x.t),bx=HM.syl.map((p,i)=>{const all=[p.c,...p.v,...p.j];
  if(all.every(x=>HM.got.has(x)))return `<span class="hmbox full" lang="zh-CN">${esc(sylTxt[i])}</span>`;
  if(HM.done&&HM.show&&!hmOffer())return `<span class="hmbox rev" lang="zh-CN">${esc(sylTxt[i])}</span>`;
  // hece içindeki yerine göre: 초성 sol üst, dikey ünlü sağ, yatay ünlü orta alt, 받침 en alt
  const H='ㅗㅛㅜㅠㅡ',g=x=>HM.got.has(x)?esc(x):'',vh=p.v.filter(x=>H.includes(x)),vv=p.v.filter(x=>!H.includes(x));
  return `<span class="hmbox" lang="zh-Latn"><i class="c1">${g(p.c)}</i><i class="vv">${vv.map(g).join('')}</i><i class="vh${vv.length?'':' w'}">${vh.map(g).join('')}</i><i class="j">${p.j.map(g).join('')}</i></span>`});
 const used=new Set([...HM.got,...HM.bad]);
 const kb=HM_KEYS.map(r=>`<div class="wdkr">${r.map(k=>`<button class="wdk ${HM.got.has(k)?'g':HM.bad.includes(k)?'b':''}" data-k="${k}"${used.has(k)||HM.done?' disabled':''}>${k}</button>`).join('')}</div>`).join('');
 hmPopup();
 $('hmUI').innerHTML=`<div class="hmword">${bx.join('')}</div>`+
  `<div class="hminfo"><span>한자 ${[...HM.ko].length}글자 · 병음 ${HM.syl.length}글자 · 🎈 ${left}/${HM_MAX}</span>${HM.bad.length?`<span class="hmbad">✗ <b lang="zh-CN">${esc(HM.bad.join(' '))}</b></span>`:''}</div>`+
  (showHint?`<div class="hmhint">💡 ${L2('Son balon! İpucu','힌트')}: <b>${esc(HM.tr)}</b></div>`:'')+
  `<div class="wdkb">${kb}</div>`}
// sonuç penceresi: kelime, dinle düğmesi, anlam, eş kelimeler ve örnekler (otomatik okuma yok)
function hmPopup(){const p=$('hmPop');if(!p)return;if(!(HM&&HM.done&&HM.show)){p.hidden=true;return}HMM.stop();
 if(hmOffer()){p.innerHTML=`<div class="hmcard lose"><b class="hmres">${L2('Eyvah, Deongi suya düştü! 💦','앗, 덩이가 물에 빠졌어요! 💦')}</b>
  <p class="dqnote" style="text-align:center;margin:8px 0 4px">${L2('Cevabı görmeden bir şans daha ister misin?','정답을 보기 전에 한 번 더 도전할까요?')}</p>
  <button class="ghost hmad" id="hmAd" style="width:100%;margin-top:8px">🎬 ${L2('Reklam izle, bir şans daha','광고 보고 한 번 더')}</button>
  <button class="primary" id="hmGiveUp" style="width:100%;margin-top:10px">${L2('Cevabı göster','정답 보기')}</button></div>`;p.hidden=false;return}
 let rows='';try{const hit=ALL.find(x=>x.ko===HM.ko);if(hit)rows=(hit.pairs||[]).slice(0,4).map(q=>`<div class="hmex"><span lang="zh-CN">${esc(q.ko)} ${pyTag(q,'ppy')}</span><button class="say sm" data-say="${esc(q.ko)}" aria-label="${esc(t('listen'))}">${SPK}</button><small>${esc(q.tr)}</small></div>`).join('')}catch(e){}
 p.innerHTML=`<div class="hmcard ${HM.win?'win':'lose'}"><b class="hmres">${HM.win?L2('Deongi kurtuldu! 🎈','덩이를 구했어요! 🎈'):L2('Eyvah, Deongi suya düştü! 💦','앗, 덩이가 물에 빠졌어요! 💦')}</b>
  <div class="wdans"><span lang="zh-CN">${esc(HM.ko)}<small class="fpy" lang="zh-Latn">${esc(HM.hz)}</small></span><button class="say" data-say="${esc(HM.ko)}" aria-label="${esc(t('listen'))}">${SPK}</button></div><div class="wdtr">${esc(HM.tr)}</div>
  ${rows?`<div class="hmexh">${L2('Eş kelimeler · örnekler','짝꿍어휘 · 예문')}</div><div class="hmexs">${rows}</div>`:''}
  <button class="primary" id="hmHome" style="width:100%;margin-top:10px">${esc(t('home'))}</button><p class="dqnote" style="text-align:center;margin:6px 0 0">${L2('Yarın yeni bir kelimeyle Deongi yine uçacak! 🎈','내일 새 단어로 덩이가 또 날아올라요! 🎈')}</p></div>`;
 p.hidden=false}
// suya düşme sesi: filtreli gürültü (şapırtı) + inen kabarcık tonları
let hmAC=null;function hmSplashSfx(){if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.02;
 const n=c.createBuffer(1,c.sampleRate*.9,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.2);
 const src=c.createBufferSource();src.buffer=n;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(260,t+.7);
 const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.55,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.85);src.connect(f);f.connect(g);g.connect(c.destination);src.start(t);
 [0,.12,.22,.36].forEach((dt,i)=>{const o=c.createOscillator(),og=c.createGain(),s0=t+.18+dt,f0=700-i*90;o.type='sine';o.frequency.setValueAtTime(f0,s0);o.frequency.exponentialRampToValueAtTime(f0*1.9,s0+.08);
  og.gain.setValueAtTime(.0001,s0);og.gain.exponentialRampToValueAtTime(.16,s0+.01);og.gain.exponentialRampToValueAtTime(.0001,s0+.11);o.connect(og);og.connect(c.destination);o.start(s0);o.stop(s0+.13)})}catch(e){}}
// 풍선 탄 덩이 müziği: Hicaz makamında saz + darbuka (9/8 aksak), yanlış sayısı arttıkça hızlanır. Sonuç penceresinde susar.
const HMM=(()=>{let c=null,master=null,timer=0,next=0,step=0,on=false;
 const HZ=[0,1,4,5,7,8,10,12,13,16],root=146.83;// D3 tabanlı Hicaz (D Eb F# G A Bb C D Eb F#)
 const MEL=[7,null,8,7,5,null,4,5,4, 2,null,4,5,7,null,5,4,2, 0,2,1,null,0,null,2,4,5, 7,8,9,8,7,5,4,2,1];
 const f=n=>root*Math.pow(2,HZ[((n%10)+10)%10]/12+Math.floor(n/10));
 function nz(t,d,fr,q,g){const b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;
  const s=c.createBufferSource();s.buffer=b;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fr;bp.Q.value=q;const gg=c.createGain();
  gg.gain.setValueAtTime(g,t);gg.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(bp);bp.connect(gg);gg.connect(master);s.start(t)}
 function doum(t){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(52,t+.18);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g);g.connect(master);o.start(t);o.stop(t+.27)}
 function tek(t,v){nz(t,.05,3200,1.2,.32*v);const o=c.createOscillator(),g=c.createGain();o.frequency.value=780;g.gain.setValueAtTime(.08*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.04);o.connect(g);g.connect(master);o.start(t);o.stop(t+.05)}
 function saz(t,fr,d){[1,1.004].forEach((k,i)=>{const o=c.createOscillator(),lp=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=fr*k*(i?2:1)/(i?2:1);
  lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(i?.05:.09,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(lp);lp.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)})}
 function drone(t,d){const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=root/2;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.07,t+.05);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.05)}
 function sched(){const bpm=150+((HM&&HM.bad.length)||0)*10,e=60/bpm/2;
  while(next<c.currentTime+.12){const s=step%9,bar=Math.floor(step/9)%4;
   if(s===0||s===4)doum(next);if(s===2||s===6||s===7)tek(next,1);if(s===8)tek(next,.5);if(s===0)drone(next,e*9);
   const m=MEL[(bar*9+s)%MEL.length];if(m!=null)saz(next,f(m),e*1.6);
   next+=e;step++}}
 function vol(){return (S.vol/100)*.55}
 ['pointerup','touchend','click'].forEach(n=>document.addEventListener(n,()=>{if(on&&c&&c.state!=='running')c.resume().catch(()=>{})},true));
 return{kir(){if(!IOSA||!c)return;const o=c;c=null;setTimeout(()=>{try{o.close()}catch(e){}},500)},unlock(){try{c=c||new (window.AudioContext||window.webkitAudioContext)();if(c.state!=='running')c.resume();const b=c.createBuffer(1,1,22050),x=c.createBufferSource();x.buffer=b;x.connect(c.destination);x.start(0)}catch(e){}},
  start(){if(!S.music||on)return;try{c=c||new (window.AudioContext||window.webkitAudioContext)({latencyHint:'playback'});if(c.state==='suspended')c.resume();
   master=c.createGain();master.gain.value=0;master.gain.linearRampToValueAtTime(vol(),c.currentTime+.4);master.connect(c.destination);on=true;step=0;next=c.currentTime+.08;timer=setInterval(sched,25);sched()}catch(e){}},
  stop(){if(!on)return;on=false;clearInterval(timer);try{const m=master;m.gain.cancelScheduledValues(c.currentTime);m.gain.setValueAtTime(m.gain.value,c.currentTime);m.gain.linearRampToValueAtTime(0,c.currentTime+.3);setTimeout(()=>{try{m.disconnect()}catch(e){}},400)}catch(e){}}}})();
document.addEventListener('visibilitychange',()=>{if(document.hidden){HMM.stop();HMM.kir()}else if(HM&&!$('hman').hidden&&!HM.done)HMM.start()});
// sahneyi ekran oranına uydur: balonlar ve deniz her zaman görünür
let hmTop=0;
function hmFit(){const sc=document.querySelector('#hman .hmscene');if(!sc)return;const sv=sc.querySelector('svg.hmsvg');const W=sc.clientWidth,H=sc.clientHeight;if(!sv||!W||!H)return;
 const vh=Math.max(250,300*H/W);hmTop=420-vh;sv.setAttribute('viewBox',`0 ${hmTop.toFixed(1)} 300 ${vh.toFixed(1)}`);
 const ist=$('hmIst');if(ist){ist.setAttribute('y',hmTop.toFixed(1));ist.setAttribute('height',(422-hmTop).toFixed(1))}
 const bg=$('hmBg');if(bg){bg.setAttribute('y',(hmTop-10).toFixed(1));bg.setAttribute('height',(440-hmTop).toFixed(1))}}
let hmRO=null;
// balon patlama: keskin 'pat' (yüksek geçiren gürültü) + kısa boğuk vuruş
function hmPopSfx(){if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.01;
 const n=c.createBuffer(1,c.sampleRate*.16,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,5);
 const s=c.createBufferSource();s.buffer=n;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=900;const g=c.createGain();g.gain.value=.9;s.connect(hp);hp.connect(g);g.connect(c.destination);s.start(t);
 const o=c.createOscillator(),og=c.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(55,t+.12);og.gain.setValueAtTime(.5,t);og.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(og);og.connect(c.destination);o.start(t);o.stop(t+.18)}catch(e){}}
// 뾰로롱: yukarı çıkan çan sesleri (doğru harf kısa, kurtarınca uzun)
function hmSparkle(big){if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.01;
 const notes=big?[1046.5,1318.5,1568,2093,2637,3136]:[1318.5,1760,2349.3];notes.forEach((f,i)=>{const s0=t+i*(big?.07:.055);[1,2.01].forEach((m,j)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f*m;
  g.gain.setValueAtTime(.0001,s0);g.gain.exponentialRampToValueAtTime(j?.04:.16,s0+.006);g.gain.exponentialRampToValueAtTime(.0001,s0+(big?.5:.32));o.connect(g);g.connect(c.destination);o.start(s0);o.stop(s0+.55)})})}catch(e){}}
function hmRender(){$('hmBody').innerHTML=`<div class="hmscene">${hmSceneSVG()}</div><div class="hmui" id="hmUI"></div>`;hmFit();hmSceneUpdate();hmUI();hmAnimStart();
 try{if(hmRO)hmRO.disconnect();hmRO=new ResizeObserver(()=>hmFit());hmRO.observe(document.querySelector('#hman .hmscene'))}catch(e){}
 if(!HM.done)HMM.start();else HMM.stop()}
function hmKey(k){if(!HM||HM.done||HM.got.has(k)||HM.bad.includes(k))return;let pop=null;
 if(HM.need.has(k)){HM.got.add(k);hmSparkle(false)}else{HM.bad.push(k);pop=HM_MAX-HM.bad.length;hmPopSfx();
  const sc=document.querySelector('#hman .hmscene');if(sc&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sc.classList.remove('shk');void sc.offsetWidth;sc.classList.add('shk')}}
 const win=[...HM.need].every(x=>HM.got.has(x)),lose=HM.bad.length>=HM_MAX;
 if(win)setTimeout(()=>hmSparkle(true),120);
 if(win||lose){HM.done=true;HM.win=win;if(win){S.hmw=(S.hmw||0)+1}
  if(lose&&HMA){HMA.fall=true;HMA.vy=-60}
  const cur=HM;setTimeout(()=>{if(HM!==cur)return;HM.show=true;hmUI()},win?250:1600)}
 hmSave();hmSceneUpdate(pop);hmUI()}

$('hmPop').addEventListener('click',e=>{const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 if(e.target.closest('#hmGiveUp')){HM.gu=true;hmSave();hmUI();return}
 const ad=e.target.closest('#hmAd');if(ad){ad.disabled=true;const cur=HM;Ads.reward('hm_continue').then(ok=>{if(HM!==cur)return;if(ok)hmContinue();else ad.disabled=false});return}if(e.target.closest('#hmHome'))hmClose()});
$('hmBody').addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k){hmKey(k.dataset.k);return}
 const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 if(e.target.closest('#hmHome'))hmClose()});
// ödüllü reklamdan sonra: son balonu geri ver, oyuna devam (oyun başına bir kez)
function hmContinue(){if(!HM||HM.win||HM.cont)return;HM.cont=true;HM.done=false;HM.show=false;HM.restored=false;HM.bad.pop();$('hmPop').hidden=true;hmSave();hmRender()}
function hmCloseNow(){HMM.stop();HM=null;$('hmHow').hidden=true;$('hmPop').hidden=true;show('home');renderHome()}
// başka bir dünyaya geçiş: düğmeden açılan gökyüzü çemberi, dönen balon girdabı, başlık
function hmPortal(x,y,title,mid,kind,fix){const app=document.querySelector('.app');if(!app||matchMedia('(prefers-reduced-motion: reduce)').matches){mid();return}
 const o=document.createElement('div');o.className='portal';o.style.setProperty('--px',x+'px');o.style.setProperty('--py',y+'px');
 let b='';for(let i=0;i<30;i++){const a=i*0.62,r=40+i*26,cx=Math.cos(a)*r,cy=Math.sin(a)*r,s=10+i*.9;b+=kind==='lale'?`<g transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)}) rotate(${(a*57).toFixed(0)}) scale(${(s/11).toFixed(2)})" stroke="#1f2d4a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path d="M0 3V17M0 14Q6 12 7 6" stroke="#2f8f5b" stroke-width="2.6" fill="none"/><path d="M-8 -10L-4 -6L0 -12L4 -6L8 -10Q10 4 0 5Q-10 4 -8 -10Z" fill="${['#d8202f','#fffdf8','#ffd54a'][i%3]}"/></g>`:kind==='cat'?`<g transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)}) rotate(${(a*57).toFixed(0)})" fill="${i%3?'#f0a24a':'#fff3c4'}" stroke="#1f2d4a" stroke-width="1.4"><ellipse cy="${s*.25}" rx="${s*.62}" ry="${s*.5}"/><circle cx="${-s*.55}" cy="${-s*.45}" r="${s*.24}"/><circle cx="${-s*.2}" cy="${-s*.75}" r="${s*.24}"/><circle cx="${s*.2}" cy="${-s*.75}" r="${s*.24}"/><circle cx="${s*.55}" cy="${-s*.45}" r="${s*.24}"/></g>`:`<g transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)})"><path d="M0 ${s}v${s*1.4}" stroke="#ffffffaa" stroke-width="1.5"/><ellipse rx="${s*.82}" ry="${s}" fill="${HM_COL[i%6]}" stroke="#1f2d4a" stroke-width="1.5"/><ellipse cx="${-s*.3}" cy="${-s*.35}" rx="${s*.2}" ry="${s*.3}" fill="#fff" opacity=".55"/></g>`}
 o.innerHTML=`<svg class="pswirl" viewBox="-900 -900 1800 1800">${b}</svg><div class="pring"></div>`;
 if(fix){o.style.position='fixed';o.style.zIndex='200';document.body.appendChild(o)}else app.appendChild(o);hmWhoosh();void o.offsetWidth;o.classList.add('in');
 setTimeout(()=>{mid();o.classList.add('out')},780);setTimeout(()=>o.remove(),1500)}
function hmWhoosh(){if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.01;
 const n=c.createBuffer(1,c.sampleRate*1.1,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const s=c.createBufferSource();s.buffer=n;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.6;f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(2400,t+.75);f.frequency.exponentialRampToValueAtTime(900,t+1.05);
 const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.5);g.gain.exponentialRampToValueAtTime(.0001,t+1.05);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);
 [523.3,659.3,784,1046.5].forEach((fr,i)=>{const o=c.createOscillator(),og=c.createGain(),s0=t+.55+i*.06;o.type='sine';o.frequency.value=fr;og.gain.setValueAtTime(.0001,s0);og.gain.exponentialRampToValueAtTime(.08,s0+.01);og.gain.exponentialRampToValueAtTime(.0001,s0+.35);o.connect(og);og.connect(c.destination);o.start(s0);o.stop(s0+.4)})}catch(e){}}
function hmAt(el){try{const a=document.querySelector('.app').getBoundingClientRect(),r=el.getBoundingClientRect();return [r.left-a.left+r.width/2,r.top-a.top+r.height/2]}catch(e){return [innerWidth/2,innerHeight/2]}}
// giriş animasyonu her zaman ekranın ortasından (düğmenin yeri fark etmez)
function crEnter(){if(CR.on&&!$('catrun').hidden)return;S.crIn=(S.crIn||0)+1;try{save()}catch(e){}try{BGM.hush(true);crMus(true)}catch(e){}const a=document.querySelector('.app');hmPortal(a?a.clientWidth/2:innerWidth/2,a?a.clientHeight/2:innerHeight/2,'지붕 사자',crOpen,'cat')}
function hmEnter(){try{HMM.unlock();if(!hmDone()){BGM.hush(true);HMM.start()}}catch(e){}const a=document.querySelector('.app');hmPortal(a?a.clientWidth/2:innerWidth/2,a?a.clientHeight/2:innerHeight/2,'풍선 탄 덩이 🎈',hmOpen)}
function hmClose(){const a=document.querySelector('.app');hmPortal(a?a.clientWidth/2:innerWidth/2,a?a.clientHeight/2:innerHeight/2,'덩이 🏠',hmCloseNow)}
$('hmQuit').onclick=hmClose;$('hmAsk').onclick=()=>hmHow(true);
$('hmHow').addEventListener('click',e=>{if(e.target===e.currentTarget||e.target.closest('#hwGo'))hmHow(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('hmHow').hidden)hmHow(false)});
// lobide Deongi'nin solunda balon düğmesi
function renderHmBtn(){const b=$('bMnz');if(b){b.textContent=L2('Manzara seç','풍경 고르기');$('mnzSH').textContent=L2('Manzara','풍경')}} // mini oyunlar ilk ekranda değil, Oyunlar sekmesinde
// ---------- 덩이점프: 로비 단추와 여는 곳. 게임은 jump.js (처음 열 때 불러옴) ----------
function djLink(){const C=window.SITE_CONFIG||{};return C.playLive&&C.storeUrl?C.storeUrl+(C.storeUrl.includes('?')?'&':'?')+'referrer=utm_source%3Djump_share':CARD_URL+'#jump'}
let djL=null;function djYuk(){return djL||(djL=new Promise((ok,no)=>{if(window.DJUMP)return ok();const x=document.createElement('script');x.src='jump.js?v='+BUILD;x.onload=ok;x.onerror=()=>{djL=null;no()};document.head.appendChild(x)}))}
// 첫 화면이 한가할 때 덩이점프 그림을 미리 받아 둠 (데이터 절약 모드면 안 함)
let djOn=false;function djHazir(simdi){if(djOn)return;const c=navigator.connection;if(!simdi&&c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;djOn=true;const go=()=>djYuk().then(()=>{setTimeout(crMusYuk,1500);return DJUMP.load()}).catch(()=>{djOn=false});simdi?go():setTimeout(()=>window.requestIdleCallback?requestIdleCallback(go,{timeout:4000}):go(),2500)}
let djGec=0;function djEnter(){if(djGec||!$('djump').hidden)return;djGec=1;djHazir(1);if(S.music||S.sfx!==false)djYuk().then(()=>DJUMP.uyan()).catch(()=>{});if(window.DJUMP)try{DJUMP.uyan()}catch(e){}try{BGM.hush(true)}catch(e){}try{hmPortal(innerWidth/2,innerHeight/2,'',()=>{djGec=0;djOpen()},'lale',true)}catch(e){djGec=0;djOpen()}}
function djOpen(){if(!$('djump').hidden)return;$('cheer').classList.remove('show','dq','hm');
 const load=djYuk();
 show('djump');S.dj=S.dj||{};const lv=curLevel(),ws=lv.words.filter(w=>w.ko.length<=12&&w.tr.length<=46);
 const back=()=>{show('home');renderHome()};
 load.then(()=>{if($('djump').hidden)return;DJUMP.open({lang:()=>S.lang,esc,lvName:()=>lv.name,py:()=>S.py!==false,say:w=>speak(sayText(w),true),words:()=>ws,units:()=>lv.units.map(u=>({key:u.key,n:ws.filter(w=>w.unit===u.key).length})).filter(u=>u.n>=12),
  unitName:k=>{const m=k.match(/^(.*?)\s*\((.*)\)\s*$/);return m?(S.lang==='ko'?m[1]:m[2]):k},weight:w=>{const m=S.mem[w.id];return(m?m.c*2-m.w:-1)+Math.random()*2},set:()=>S.dj,save,
  speak:t=>{try{speak(t,true)}catch(e){}},sus:()=>{try{AZ.stop();GTA.pause();if(GTcur!==GTA)GTcur.pause();speechSynthesis.cancel();window.__utt=null;ttsWait(false)}catch(e){}},sfx:k=>{try{BGM.sfx(k)}catch(e){}},sesVar:()=>S.sfx!==false,vol:()=>S.music?(S.vol==null?60:S.vol)/100:0,
  mark:(w,ok)=>{const m=S.mem[w.id]||(S.mem[w.id]={c:0,w:0});if(ok)m.c++;else m.w++;attend();try{JR.word(w.id,ok)}catch(e){}if(ok){rqRight(w.id);gain(1)}else{addRetry(w.id);save()}},
  done:m=>{try{JR.max('dj',m)}catch(e){}save();try{PUAN.oyun()}catch(e){}},magaza:()=>!!((window.SITE_CONFIG||{}).playLive&&(window.SITE_CONFIG||{}).storeUrl),link:djLink,qr:()=>qrMatrix(djLink()),quit:()=>{try{speechSynthesis.cancel()}catch(e){}if(djGec)return;djGec=1;const f=()=>{djGec=0;back()};try{hmPortal(innerWidth/2,innerHeight/2,'',f,'lale',true)}catch(e){f()}}})}).catch(back)}
window.addEventListener('resize',()=>{if(!$('home').hidden)renderHmBtn()});
function hmInviteOn(){try{return !!window.NOUNS&&introDone&&dqDone()&&!hmDone()}catch(e){return false}}
function dqInviteOn(){try{return !!window.DAILY&&introDone&&!dqDone()}catch(e){return false}}

// ---------- 도전장 (meydan okuma): normal testin 10 kelimesi + seçenek sırası bağlantıda ----------
let chIn=null,chRound=null,chPending=/^#ch?=/.test(location.hash);
function seededOpts(e,seed){const R=Math.random;Math.random=rng32(seed);try{return optionsFor(e)}finally{Math.random=R}}
// kısa bağlantı: tohum~puan~soru~süre~kelime sıraları(36 tabanı)~isim  →  #c=...
let CHK=null;const chKeys=()=>CHK||(CHK=Array.from(BYID.keys()));
function b64u(str){const u=new TextEncoder().encode(str);let s='';u.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function ub64(b){b=b.replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';return new TextDecoder().decode(Uint8Array.from(atob(b),x=>x.charCodeAt(0)))}
function chShort(p){const K=chKeys(),ix=p.ids.map(id=>K.indexOf(id));if(ix.some(i=>i<0))return null;
 return [(p.seed>>>0).toString(36),p.s.toString(36),p.q.toString(36),Math.round(p.t*10).toString(36),ix.map(i=>i.toString(36)).join('.'),p.n&&p.n!=='덩이'?b64u(p.n):''].join('~')}
// 링크로 들어온 값은 믿지 않음: 숫자는 숫자로만, 이름은 짧은 글자로만, 낱말은 앱에 있는 것만
function chTemiz(p){const N=(x,m)=>{x=Number(x);return Number.isFinite(x)?Math.min(m,Math.max(0,x)):0};return{v:2,seed:N(p.seed,4294967295)>>>0,s:Math.round(N(p.s,999)),q:Math.round(N(p.q,999)),t:Math.round(N(p.t,99999)*10)/10,ids:p.ids.slice(0,200).filter(x=>BYID.has(x)),n:typeof p.n==='string'?p.n.replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e]/g,'').slice(0,24):''}}
function chUnshort(c){const [sd,s,q,t,ix,n]=c.split('~');const K=chKeys();return {v:2,seed:parseInt(sd,36),s:parseInt(s,36),q:parseInt(q,36),t:parseInt(t,36)/10,ids:ix.split('.').map(x=>K[parseInt(x,36)]).filter(Boolean),n:n?ub64(n):''}}
async function chEncode(p){const js=JSON.stringify(p);let bytes=new TextEncoder().encode(js),tag='0';
 if(typeof CompressionStream!=='undefined'){try{bytes=new Uint8Array(await new Response(new Blob([js]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());tag='1'}catch(e){}}
 let s='';bytes.forEach(b=>s+=String.fromCharCode(b));return tag+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function chDecode(c){const tag=c[0];let b=c.slice(1).replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';const u=Uint8Array.from(atob(b),x=>x.charCodeAt(0));
 const tx=tag==='1'?await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(u);return JSON.parse(tx)}
function chScore(st){const f=st.first||[];return {s:f.filter(x=>x.ok).length,q:f.length,t:Math.round((st.fms||0)/100)/10}}
function renderChal(){const b=$('rChal'),c=$('rCh');b.hidden=true;c.hidden=true;chRound=null;
 if(deck||!state||!['normal','ch'].includes(state.kind)||!state.orig||state.orig.length<5)return;
 const me=chScore(state);chRound={...me,seed:state.seed,ids:state.orig.map(w=>w.id)};
 const full=me.q>=10&&me.q>=state.orig.length&&me.s===me.q;// tüm tur (en az 10 soru) eksiksiz ve hepsi doğrub.hidden=false;b.disabled=!full;b.classList.toggle('lock',!full);
 b.textContent=!full?L2(`🔒 ${me.q}/${me.q} yaparsan arkadaşına meydan okuyabilirsin`,`🔒 ${me.q}문제를 모두 맞히면 도전장을 보낼 수 있어요`):state.ch?L2('⚔️ Rövanş için meydan oku','⚔️ 다시 도전장 보내기'):L2('⚔️ Arkadaşına meydan oku','⚔️ 친구에게 도전장 보내기');
 if(state.ch){const o=state.ch,win=me.s>o.s||(me.s===o.s&&me.t<o.t),tie=me.s===o.s&&me.t===o.t;
  c.hidden=false;c.innerHTML=`<div class="p"><b>${me.s}/${me.q}</b><small>${L2('Sen','나')} · ${me.t} ${L2('sn','초')}</small></div><span class="vs">VS</span><div class="p"><b>${+o.s}/${+o.q}</b><small>${esc(o.n||'?')} · ${+o.t} ${L2('sn','초')}</small></div>`+
   `<div class="res">${tie?L2('Berabere! 🤝','무승부! 🤝'):win?L2('Kazandın! 🎉','이겼어요! 🎉'):L2('Bu sefer o kazandı. Rövanş? 💪','이번엔 졌어요. 다시 도전? 💪')}</div>`}}
// 도전장 주소: deongi.com/oyna(앱 열기 화면). 깃허브 주소는 밖으로 보이지 않게
const DAVET='https://deongi.com/oyna/';
$('rChal').onclick=async()=>{if(!chRound||chRound.s!==chRound.q)return;const b=$('rChal'),r=chRound;
 const pl={v:1,n:PN(),s:r.s,q:r.q,t:r.t,seed:r.seed,ids:r.ids},sh=chShort(pl),B=DAVET,url=sh?B+'#c='+sh:B+'#ch='+await chEncode(pl);
 const text=L2(`Deongi'de ${r.q} Korece kelimede ${r.s}/${r.q} yaptım (${r.t} sn). Aynı kelimelerle beni geçebilir misin? ⚔️`,`덩이에서 중국어 단어 ${r.q}문제 중 ${r.s}개 정답 (${r.t}초)! 같은 문제로 나를 이길 수 있을까? ⚔️`);
 if(navigator.share){try{await navigator.share({text,url});return}catch(e){if(e&&e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(text+'\n'+url);const o=b.textContent;b.textContent=L2('✓ Bağlantı kopyalandı, arkadaşına gönder!','✓ 링크를 복사했어요. 친구에게 보내세요!');setTimeout(()=>{b.textContent=o},2600)}catch(e){}};
function chReady(){return introDone&&!$('home').hidden&&!document.querySelector('.modal:not([hidden])')&&$('guide').hidden&&(!$('story')||$('story').hidden)}
let chT=0;function chOffer(){if(!chIn)return;clearInterval(chT);const t0=chT=setInterval(()=>{if(!chIn){clearInterval(t0);return}if(!chReady())return;clearInterval(t0);chPending=false;
 const o=chIn;$('chArt').innerHTML=art();$('chT').textContent=L2(`⚔️ ${o.n||'Bir arkadaşın'} sana meydan okudu!`,`⚔️ ${o.n||'친구'}의 도전장이 왔어요!`);
 $('chSub').textContent=L2(`${o.q}/${o.q} · ${o.t} sn. Aynı ${o.q} kelime, aynı sıra. Kabul ediyor musun?`,`${o.q}문제 모두 정답 · ${o.t}초. 같은 ${o.q}문제, 같은 순서예요. 받아들일까요?`);
 $('chGo').textContent=L2('Kabul et ⚔️','받아들이기 ⚔️');$('chNo').textContent=L2('Hayır','다음에');$('mCh').hidden=false},700)}
$('chGo').onclick=()=>{$('mCh').hidden=true;const o=chIn;if(!o)return;const items=(o.ids||[]).map(id=>BYID.get(id)).filter(Boolean);
 if(items.length<3){chIn=null;cheer(false,['이 도전장은 열 수 없어요','Bu bağlantı açılamadı','jump']);return}start('ch',items)};
$('chNo').onclick=()=>{$('mCh').hidden=true;chIn=null};
async function chFromHash(){const m=location.hash.match(/^#c(h?)=([\w.~-]+)/);if(!m)return;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 try{const p=m[1]?await chDecode(m[2]):chUnshort(m[2]);if(p&&Array.isArray(p.ids)&&p.ids.length){chIn=chTemiz(p);chOffer()}}catch(e){}}
window.addEventListener('hashchange',chFromHash);if(chPending){try{closeIntro()}catch(e){}}chFromHash();
if(location.hash==='#gramkontrol'){try{closeIntro()}catch(e){}}if(location.hash==='#ilk'||location.hash==='#yol'||location.hash==='#metin'){try{closeIntro()}catch(e){}} // Aslı'nın kontrol bağlantısı: giriş ekranı beklemeden doğrudan açılır

// ---------- 내 덩이 카드 (Deongi kartım) ----------
function meLabel(){return L2('🪪 Deongi kartımı paylaş','🪪 내 덩이 카드 자랑하기')}
$('dyMe').onclick=()=>{$('mDay').hidden=true;openShare('me')};
$('bMe').onclick=()=>{$('mSet').hidden=true;openShare('me')};


// Android geri tuşu: önce açık pencereyi kapat, sonra ana sayfaya dön; ana sayfada iki kez basınca çık
{const MCL=[['mShare','shClose'],['mFb','fbClose'],['mCh','chNo'],['mScroll','scX'],['mDay','dyOk'],['mBak','bkClose'],['mCl','clClose'],['mPuan','puNo'],['mObN','obNx'],['mAsk','caNo'],['mSet','bSetOk'],['mNotes','bNotesOk'],['mRvx','rvxClose'],['mBook','bBookX'],['mLv',null],['mName','nmNo'],['mSong','sgClose'],['mSoon','soonOk'],['mWel','bWel']];
 const SCR=[['djump','djQn'],['catrun','crQuit'],['result','rHome'],['hman','hmQuit'],['daily','dqQuit'],['review','rvQuit'],['prog','pQuit'],['cards','cQuit'],['yaz','yQuit'],['game','bQuit'],['hlesson','hlBack'],['hangul','hBack']];
 const vis=id=>{const e=$(id);return e&&!e.hidden};
 function backStep(){
  if($('mPic')&&!$('mPic').hidden){picClose();return true}
  if(vis('intro'))return false;
  if(vis('djump')){$('djX').click();return true}
  if(vis('story')){try{stEnd()}catch(e){$('story').hidden=true}return true}
  if(vis('guide')){try{closeGuide()}catch(e){$('guide').hidden=true}return true}
  for(const [m,b] of MCL)if(vis(m)){const bt=b&&$(b);if(bt)bt.click();else $(m).hidden=true;return true}
  if(vis('mBack')){$('mBack').hidden=true;return true}
  if(vis('hman')&&!$('hmHow').hidden){hmHow(false);return true}
  if(vis('home')&&typeof HTAB!=='undefined'&&HTAB!=='home'){setTab(HSUB[HTAB]||'home');return true}
  if(vis('gram')){$('grQuit').click();return true}
  if(vis('tsc')){$('tsBack').click();return true}
  if(vis('hskx')){$('hxBack').click();return true}
  for(const [sc,b] of SCR)if(vis(sc)){const go=()=>{const bt=$(b);if(bt)bt.click();else{show('home');renderHome()}};
   if(sc==='result')go();else askHome(go);return true}
  return false}
 function askHome(go){let m=$('mBack');
  if(!m){m=document.createElement('div');m.className='modal';m.id='mBack';m.innerHTML='<div class="box bkbox"><h2 id="mbT"></h2><div class="btns"><button class="primary" id="mbYes" type="button"></button><button class="secondary" id="mbNo" type="button"></button></div></div>';
   (document.querySelector('.app')||document.body).appendChild(m);m.addEventListener('click',e=>{if(e.target===m)m.hidden=true});$('mbNo').onclick=()=>{m.hidden=true}}
  $('mbT').textContent=L2('Ana sayfaya dönülsün mü?','홈으로 돌아갈까요?');$('mbYes').textContent=L2('Evet, ana sayfa','네, 홈으로');$('mbNo').textContent=L2('Hayır, devam et','아니요, 계속');
  $('mbYes').onclick=()=>{m.hidden=true;go()};m.hidden=false}
 // Chrome, kullanıcı dokunmadan eklenen geçmiş kayıtlarını geri tuşunda atlar: kaydı yalnızca dokunuş/tuş anında ekle
 // her dokunuşta geride 2 kayıt hazır tutulur (ör. geri → "ana sayfa?" sorusu → geri → soruyu kapat)
 let armT=null;const dep=()=>(history.state&&history.state.dg)||0;const arm=()=>{try{let k=dep();while(k<2)history.pushState({dg:++k},'')}catch(e){}};
 // dokunmatikte kullanıcı etkinliği parmak kalkınca (pointerup/touchend) başlar; pointerdown/touchstart'ta eklenen kayıt yine atlanır
 ['pointerup','touchend','click','keydown','mousedown'].forEach(ev=>addEventListener(ev,()=>{if(!navigator.userActivation||navigator.userActivation.isActive)arm()},{capture:true,passive:true}));
 addEventListener('popstate',()=>{
  if(backStep())return;
  // ana sayfa: ilk basışta uyar; 2 sn içinde tekrar basılırsa uygulamadan çıkılır
  if(armT){clearTimeout(armT);armT=null;try{document.querySelector('.bktoast').remove()}catch(e){}history.back();return}
  const tt=document.createElement('div');tt.className='bktoast';tt.textContent=L2('Çıkmak için tekrar geri bas','한 번 더 누르면 종료돼요');document.body.appendChild(tt);
  armT=setTimeout(()=>{armT=null;tt.remove()},2000)});
}
// ---------- Google hesabı ile kayıt (isteğe bağlı) · Google 로그인 기록 저장 ----------
// config.js → cloudLive:true olana kadar gizli. Denemek için adrese ?cloud=1 (kapatmak için ?cloud=0) eklenir; o tarayıcıda kalır.
const CL=(()=>{const G='tr',FL='deongiCloud',T=L2;
 try{const m=location.search.match(/[?&]cloud=([01])/);if(m)localStorage.setItem(FL+'Test',m[1]);const h=location.search.match(/[?&]hesap=([01])/);if(h)localStorage.setItem('cnHesapTest',h[1])}catch(e){}
 const on=()=>!!(window.SITE_CONFIG&&SITE_CONFIG.cloudLive)||lsGet(FL+'Test')==='1',signed=()=>lsGet(FL)==='1',mark=v=>{try{v?localStorage.setItem(FL,'1'):localStorage.removeItem(FL)}catch(e){}};
 // cihaza özel ayarlar ve eşitleme bilgileri buluta karışmaz
 const LOC=['voice','vol','music','rate','sfx','auto','lang','timer','size','lv','unit','gdMute','a0tab','gnMode','gnV','gnC','goal'],META=['rev','cu','cv','ch','noRest'];
 const prog=o=>{const r={};for(const k of Object.keys(o).sort())if(!LOC.includes(k)&&!META.includes(k))r[k]=o[k];return r};
 const sum=o=>{const t=JSON.stringify(prog(o));let x=2166136261,y=5381;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);x=Math.imul(x^c,16777619);y=Math.imul(y,33)+c|0}return(x>>>0).toString(36)+(y>>>0).toString(36)};
 const has=o=>(+o.xp||0)>0||Object.keys(o.mem||{}).length>0||(o.retry||[]).length>0||Object.keys(o.a0||{}).length>0;
 const b64=u=>{let t='';for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(t)},un=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
 async function pack(o){const js=JSON.stringify(prog(o));if(typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined')try{return'1'+b64(new Uint8Array(await new Response(new Blob([js]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()))}catch(e){}return'0'+js}
 async function unpack(t){if(t[0]==='0')return JSON.parse(t.slice(1));if(typeof DecompressionStream==='undefined')throw new Error('old-browser');return JSON.parse(await new Response(new Blob([un(t.slice(1))]).stream().pipeThrough(new DecompressionStream('deflate'))).text())}
 // iki cihazdaki kaydı birleştir: hiçbir ilerleme kaybolmaz, aynı kelime iki kez sayılmaz
 function merge(a,b){a=xpGoc({...a});b=xpGoc({...b});const[x,y]=(+b.xp||0)>(+a.xp||0)?[b,a]:[a,b],r={...y,...x},mx=k=>{r[k]=Math.max(+x[k]||0,+y[k]||0)};
  ['xp','level','tsec','best','gqn','gqp','hmw'].forEach(mx);r.level=Math.max(1,r.level);
  r.mem={};for(const o of[y.mem||{},x.mem||{}])for(const k in o){const p=r.mem[k]||{c:0,w:0};r.mem[k]={...p,...o[k],c:Math.max(p.c||0,o[k].c||0),w:Math.max(p.w||0,o[k].w||0)}}
  for(const n of['a0','sy'])if(x[n]||y[n]){const p=x[n],q=y[n];r[n]={...q,...p};for(const k in q||{})if(p&&typeof p[k]==='number'&&typeof q[k]==='number')r[n][k]=Math.max(p[k],q[k])}
  for(const n of['days','act','ntcSeen','retry'])r[n]=[...new Set([...(x[n]||[]),...(y[n]||[])])];r.days.sort((p,q)=>p-q);r.act.sort((p,q)=>p-q);r.retry=r.retry.slice(-200);r.rq={...(y.rq||{}),...(x.rq||{})};
  const late=n=>{const p=x[n],q=y[n];r[n]=!p?q:!q?p:(q.d||0)>(p.d||0)?q:p};['gq','hm','dd'].forEach(late);if(x.dd&&y.dd&&x.dd.d===y.dd.d)r.dd={d:x.dd.d,n:Math.max(x.dd.n,y.dd.n)};
  if(x.hm&&y.hm&&x.hm.d===y.hm.d&&y.hm.done)r.hm=y.hm;r.since=Math.min(x.since||1e9,y.since||1e9);if(r.since===1e9)delete r.since;
  for(const n of['name','pet','route','branch'])r[n]=x[n]||((n==='name'||!x.pet||x.pet===y.pet)?y[n]:'')||'';for(const n of['named','storySeen','guideSeen'])if(x[n]||y[n])r[n]=true;if(r.xp>0)delete r.wiped;return prog(r)}
 function put(p){const keep={};for(const k of[...LOC,...META])if(k in S)keep[k]=S[k];for(const k of Object.keys(S))delete S[k];Object.assign(S,JSON.parse(S_DEF),p,keep);if(!S.autoMig){S.auto=false;S.autoMig=1}
  S.retry=(S.retry||[]).filter(id=>BYID.has(id));for(const k of['days','act'])if(!Array.isArray(S[k]))S[k]=[];S.mem=S.mem||{};S.rq=S.rq||{};S.tsec=+S.tsec||0;if(!S.since)S.since=dayNo();S.level=Math.max(S.level||1,levelOf(S.xp))}
 let M=null,mod=null,busy=null,last=0,tm=null,err='',at=0;
 const load=()=>M||(M=import(CLOUD_URL).then(m=>mod=m).catch(e=>{M=null;throw e}));
 // 게임 중에는 화면의 기록을 바꾸지 않는다 (저장만 하고, 홈에 돌아오면 받아 온다)
 const idle=()=>!$('home').hidden&&$('mLv').hidden;
 async function run(force){if(!on()||!signed()||navigator.onLine===false)return;const m=await load(),u=m.user();if(!u){mark(false);ui();return}
  syncRec();
  // 이 폰의 기록이 다른 계정 것이면 섞지 않는다
  if(S.cu&&S.cu!==u.uid){let c=null;await m.tx(G,x=>{c=x;return null});if(has(S))await DBK.put(true);
   const use=!c&&has(S)&&confirm(T('Bu telefondaki kayıt başka bir hesaba ait. Bu hesapta da aynı kayıtla devam edilsin mi?\n(İptal: sıfırdan başla)','이 폰의 기록은 다른 계정의 기록이에요. 이 계정에서도 이어서 쓸까요?\n(취소: 새로 시작)'));
   if(!use)put({storySeen:true,guideSeen:true});S.cu=u.uid;S.cv=0;S.ch=use?'':sum(S);save()}
  const free=idle();let snap,res,adopt=false;
  const out=await m.tx(G,async c=>{snap=sum(S);adopt=false;res=null;const dirty=snap!==S.ch,v=c?+c.v||0:0;
   if(c&&v!==(+S.cv||0)){if(!free&&!force)return null;const p=await unpack(c.data),use=dirty&&has(S);res=use?merge(prog(S),p):p;adopt=true;if(!use||sum(res)===sum(p))return null}
   else if(!dirty&&c)return null;else{if(!c&&!has(S))return null;res=prog(S)}
   return{v:v+1,rev:S.rev,xp:+res.xp||0,level:+res.level||1,data:await pack(res)}}).then(o=>o);
  let v=out?out.v:null;if(v===null&&adopt){let c=null;await m.tx(G,x=>{c=x;return null});if(!c)return;v=c.v;res=await unpack(c.data)}
  if(adopt){if(has(S)&&sum(S)!==sum(res))await DBK.put(true);const same=sum(S)===snap,h=sum(res);put(same?res:merge(prog(S),res));S.ch=h;S.cv=v;S.cu=u.uid;save();try{renderHome()}catch(e){}}
  else if(out){S.ch=snap;S.cv=v;S.cu=u.uid;save()}
  else if(!S.cu){S.cu=u.uid;save()}
  at=Date.now();err=''}
 function sync(force){if(busy)return busy;last=Date.now();clearTimeout(tm);tm=null;return busy=run(force).catch(e=>{err=String(e&&(e.code||e.message)||e)}).finally(()=>{busy=null;ui();webGun()})}
 CL_soon=()=>{if(busy||tm||!on()||!signed())return;tm=setTimeout(()=>{tm=null;if(sum(S)!==S.ch)sync()},Math.max(15e3,last+3e5-Date.now()))};
 document.addEventListener('visibilitychange',()=>{if(!on()||!signed())return;if(document.hidden){if(mod&&Date.now()-last>3e4&&sum(S)!==S.ch)sync()}else if(Date.now()-last>6e4)sync()});
 addEventListener('online',()=>{if(signed())sync()});
 const say=e=>{const c=String(e&&(e.code||e.message)||e);return/popup-closed|cancelled-popup|user-cancelled/.test(c)?T('Giriş tamamlanmadı.','로그인을 마치지 않았어요.'):/popup-blocked/.test(c)?T('Giriş penceresi engellendi. Tekrar dene.','로그인 창이 막혔어요. 다시 눌러 주세요.'):/network|fetch|import/i.test(c)?T('İnternet bağlantını kontrol et.','인터넷 연결을 확인해 주세요.'):T('Bir sorun oluştu: ','문제가 생겼어요: ')+c.slice(0,60)};
 function chip(){$('clSet').hidden=!on();$('clH').textContent=T('Hesap','계정');$('bCloud').textContent=signed()?T('👤 Hesabımı yönet','👤 내 계정 관리'):T('☁️ Google ile kaydet','☁️ Google로 기록 저장');$('bOut').textContent=T('Çıkış yap','로그아웃');$('bDel').textContent=T('Hesabı sil','계정 삭제');$('clSt').textContent=T('☁️ Kaydın Google hesabına kaydediliyor.','☁️ 기록을 Google 계정에 저장하고 있어요.');$('bOut').hidden=$('bDel').hidden=$('clSt').hidden=!signed()}
 function ui(){chip();if($('mCl').hidden)return;webYaz();const u=mod&&mod.user(),s=signed();
  $('clT').textContent=s?T('Hesabım','내 계정'):T('Google ile kaydet','Google로 기록 저장');$('clOut').hidden=s;$('clIn').hidden=!s;
  $('clP').innerHTML=T('Giriş yaparsan kaydın Google hesabına bağlanır. Telefon değiştirsen de kaldığın yerden devam edersin.','로그인하면 기록이 Google 계정에 저장돼요. 폰을 바꿔도 이어서 할 수 있어요.');
  $('clL').innerHTML=T('<li>Bu telefondaki kaydın silinmez, hesabınla birleşir.</li><li>Google\'dan adın, e-postan ve profil fotoğrafı bağlantın alınır; yalnızca giriş için kullanılır.</li><li>Öğrenme kaydın <b>Almanya\'daki</b> Google Firebase sunucusunda saklanır.</li><li>İstediğin zaman hesabını ve kaydını silebilirsin.</li><li>18 yaşından küçüksen velinden izin al.</li>','<li>이 폰의 기록은 지워지지 않고 계정 기록과 합쳐져요.</li><li>Google에서 이름, 이메일, 프로필 사진 주소를 받고 로그인에만 써요.</li><li>학습 기록은 <b>독일에 있는</b> Google Firebase 서버에 저장돼요.</li><li>언제든지 계정과 기록을 지울 수 있어요.</li><li>18세 미만이면 보호자에게 허락을 받아 주세요.</li>');
  $('clGo').textContent=T('Google ile devam et','Google로 계속하기');$('clOkT').textContent=T('Gizlilik Politikası\'nı okudum. Adımın, e-postamın ve öğrenme kaydımın Almanya\'daki sunucuda saklanmasına açıkça rıza veriyorum.','개인정보처리방침을 읽었고, 내 이름·이메일·학습 기록이 독일 서버에 저장되는 것에 동의해요.');if(!busyGo)$('clGo').disabled=!mod||!$('clOk').checked;$('clPriv').textContent=T('Gizlilik Politikası','개인정보처리방침');
  $('clWho').textContent=u?u.email||'':'';$('clAt').textContent=err?T('Son kayıt başarısız. Tekrar denenecek.','마지막 저장에 실패했어요. 다시 시도할게요.')+' ('+err.slice(0,40)+')':at?T('Kaydedildi ✓ ','저장했어요 ✓ ')+new Date(at).toLocaleTimeString(S.lang==='ko'?'ko-KR':'tr-TR',{hour:'2-digit',minute:'2-digit'}):T('Kaydediliyor…','저장하는 중…');
  $('clNow').textContent=T('Şimdi kaydet','지금 저장');$('clBye').textContent=T('Çıkış yap','로그아웃');$('clDel').textContent=T('Hesabı ve buluttaki kaydı sil','계정과 저장된 기록 삭제');$('clClose').textContent=T('Kapat','닫기')}
 // deongi.com üyeliği: aynı Google hesabı → web sitesindeki üyelik türü. Yalnızca hesap penceresi açıkken sorulur
 let web=null,webU='';const webOn=()=>!!((window.SITE_CONFIG||{}).hesapUrl&&((window.SITE_CONFIG||{}).hesapLive||lsGet('cnHesapTest')==='1'));
 async function webSor(){if(!webOn()||!mod||!mod.user())return;webT=Date.now();const u=mod.user().uid;if(webU!==u){web=null;webU=u}webYaz();
  try{const c=new AbortController(),z=setTimeout(()=>c.abort(),9e3),r=await fetch(SITE_CONFIG.hesapUrl,{method:'POST',body:new URLSearchParams({t:await mod.token()}),credentials:'omit',signal:c.signal});clearTimeout(z);const j=r.ok?await r.json():{hata:1};if(mod.user()&&mod.user().uid===u){web=j;if(!j.hata){try{localStorage.setItem('cnUyeSor',u+' '+Date.now())}catch(e){}try{const d=await CP.uyeAc(u,j);if(d)yenile()}catch(e){}}}}catch(e){web={hata:1}}webYaz()}
 // Premium açılınca ya da kapanınca: oyunun ortasında değil, ana ekran boşken yeniden açılır
 let webT=0,yT=0;function yenile(){if(yT)return;yT=setInterval(()=>{const it=$('intro');if(document.hidden||!idle()||(it&&!it.hidden&&it.isConnected)||document.querySelector('.modal:not([hidden]):not(#mCl)')||(window.CR&&CR.on)||busy||busyGo)return;clearInterval(yT);save();location.reload()},1500)}
 // günde bir kez (uygulama açılınca) sessizce sorulur
 const webGun=()=>{if(!webOn()||!signed()||navigator.onLine===false||!mod||!mod.user()||Date.now()-webT<6e5)return;const[a,b]=(lsGet('cnUyeSor')||'').split(' ');if(a===mod.user().uid&&Date.now()-b<20*36e5)return;webSor()};
 function webYaz(){let p=$('clWeb');if(!webOn()||!signed()){if(p)p.hidden=true;return}if(!p){p=document.createElement('p');p.id='clWeb';p.setAttribute('role','status');p.style.cssText='margin:8px 0 12px;font-weight:700';$('clAt').insertAdjacentElement('afterend',p)}p.hidden=false;
  p.textContent=!web?T('deongi.com üyeliğin kontrol ediliyor…','홈페이지 회원 정보를 확인하고 있어요…'):web.hata?T('deongi.com üyeliğin şu an kontrol edilemedi.','지금은 홈페이지 회원 정보를 확인하지 못했어요.'):!web.uye?T('Bu hesapla deongi.com üyeliğin yok.','이 계정으로 가입한 홈페이지 회원이 없어요.'):'deongi.com: '+(web.tur==='ucretli'?T('Premium üye','프리미엄 회원')+(web.bitis?' · '+web.bitis.split('-').reverse().join('.'):''):T('Ücretsiz üye','무료 회원'))}
 var busyGo=0;$('clOk').onchange=()=>ui();
 const msg=t=>{$('clMsg').textContent=t||''},lock=async(b,f)=>{if(b.disabled)return;b.disabled=true;b.classList.add('bekle');if(b.id==='clGo')busyGo=1;msg('');try{await f()}catch(e){msg(say(e))}finally{b.disabled=!1;b.classList.remove('bekle');busyGo=0;ui()}};
 function open(){$('mCl').hidden=false;msg('');$('clOk').checked=false;ui();load().then(()=>{ui();if(signed()){sync();webSor()}ui()}).catch(e=>msg(say(e)))}
 $('bCloud').onclick=open;
 // 설정에서 바로 로그아웃·계정 삭제. 삭제는 Google 확인 창이 막히지 않게, 준비가 끝났을 때만 누른 자리에서 바로 이어 간다
 $('bOut').onclick=async()=>{open();try{await load()}catch(e){return}if(mod.user())$('clBye').click()};
 $('bDel').onclick=()=>{if(mod&&mod.user()){$('mCl').hidden=false;msg('');ui();$('clDel').click()}else{open();msg(T('Silmek için "Hesabı ve buluttaki kaydı sil" düğmesine dokun.','지우려면 "계정과 저장된 기록 삭제"를 눌러 주세요.'))}};
$('clClose').onclick=()=>{$('mCl').hidden=true};
 $('clGo').onclick=()=>lock($('clGo'),async()=>{const p=mod.signIn(S.lang);await p;mark(true);ui();webSor();await sync(true);renderHome();if(!err)msg(T('Hazır! Kaydın artık hesabında 🌱','완료! 이제 기록이 계정에 저장돼요 🌱'))});
 $('clNow').onclick=()=>lock($('clNow'),()=>sync(true));
 $('clBye').onclick=()=>lock($('clBye'),async()=>{await sync(true);if(err&&!confirm(T('Son ilerlemen hesaba kaydedilemedi. Yine de çıkılsın mı?','마지막 기록을 계정에 저장하지 못했어요. 그래도 로그아웃할까요?')))return;await mod.signOut();mark(false);at=0;if(CP.uyeSil())yenile();msg(T('Çıkış yapıldı. Kaydın bu telefonda duruyor.','로그아웃했어요. 이 폰의 기록은 그대로 있어요.'))});
 $('clDel').onclick=()=>{if(!confirm(T('Hesabın ve buluttaki kaydın kalıcı olarak silinecek. Bu telefondaki kayıt kalır. Silinsin mi?','계정과 서버에 저장된 기록이 완전히 삭제돼요. 이 폰의 기록은 남아요. 삭제할까요?')))return;
  lock($('clDel'),async()=>{if(busy)await busy;mark(false);try{await mod.removeAccount()}catch(e){if(mod.user())mark(true);throw e}if(CP.uyeSil())yenile();delete S.cu;delete S.cv;delete S.ch;save();at=0;msg(T('Hesabın ve buluttaki kaydın silindi.','계정과 저장된 기록을 삭제했어요.'))})};
 if(on()&&signed())setTimeout(()=>sync(),1500);
 // 로그인 권유: 기록이 있는 사람은 앱을 열 때, 새 사용자는 첫 게임을 마치고 홈에 돌아왔을 때. 최대 2번(7일 간격), 언제든 건너뛸 수 있다
 const AK=FL+'Ask',asked=()=>{try{return JSON.parse(lsGet(AK))||{n:0,t:0}}catch(e){return{n:0,t:0}}};
 const canAsk=()=>{const a=asked();return on()&&!signed()&&!inApp&&navigator.onLine!==false&&has(S)&&a.n<2&&(!a.n||Date.now()-a.t>7*864e5)};
 let arm=has(S),calm=0,wasRes=false;
 setInterval(()=>{if(!$('result').hidden){wasRes=true;return}if(wasRes&&!$('home').hidden){wasRes=false;arm=true;calm=0}
  if(!arm||document.hidden)return;if(!chReady()||(typeof chPending!=='undefined'&&chPending)){calm=0;return}if(++calm<3)return;arm=false;if(!canAsk())return;
  const a=asked();try{localStorage.setItem(AK,JSON.stringify({n:a.n+1,t:Date.now()}))}catch(e){return}
  $('caT').textContent=T('Kaydını güvene alalım mı?','기록을 안전하게 저장할까요?');$('caP').textContent=T('Telefon değiştirsen de kaldığın yerden devam edersin.','폰을 바꿔도 이어서 할 수 있어요.');
  $('caGo').textContent=T('Google ile devam et','Google로 계속하기');$('caNo').textContent=T('Daha sonra','나중에 하기');$('caS').textContent=T('İstediğin zaman: Ayarlar → Hesap','언제든지 설정 → 계정에서 할 수 있어요');$('cheer').classList.remove('show');$('mAsk').hidden=false},1000);
 $('caNo').onclick=()=>{$('mAsk').hidden=true};$('caGo').onclick=()=>{$('mAsk').hidden=true;open()};
 return{open,chip,sync,merge,on}})();
if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller,t0=Date.now();let pend=false,done=false;const go=()=>{if(done)return;done=true;location.reload()};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had)return;if(Date.now()-t0<12000||document.hidden)go();else pend=true});
 document.addEventListener('visibilitychange',()=>{if(pend&&document.hidden)go()});
 navigator.serviceWorker.register('sw.js').then(r=>{document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{})}

// ---------- resmi büyüt: 사자성어/속담/관용구 resmine dokununca büyük açılır; sorudaki süre durur ----------
{let zt=0,zs=null;const zc=()=>{const m=$('mPic');if(!m||m.hidden)return;m.hidden=true;m.innerHTML='';if(zs&&zs===state&&state.phase==='zoom'){state.phase='q';state.deadline+=performance.now()-zt}zs=null};window.picClose=zc;
 const zo=(src,ko)=>{if(!src||!src.innerHTML)return;let m=$('mPic');if(!m){m=document.createElement('div');m.className='modal';m.id='mPic';m.hidden=true;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');(document.querySelector('.app')||document.body).appendChild(m);m.addEventListener('click',e=>{const p=e.target.closest('.pzi');if(!p){zc();return}const q=p.getBoundingClientRect(),fx=(e.clientX-q.left)/q.width,fy=(e.clientY-q.top)/q.height,on=p.classList.toggle('on');p.parentNode.classList.toggle('z2',on);if(on){p.scrollLeft=p.scrollWidth*fx-p.clientWidth/2;p.scrollTop=p.scrollHeight*fy-p.clientHeight/2}})}
  m.setAttribute('aria-label',ko);m.innerHTML=`<div class="pzb"><div class="pzi">${src.innerHTML}</div><b lang="zh-CN">${esc(ko)}</b><small>${L2('Daha da büyütmek için resme bir daha dokun','그림을 한 번 더 누르면 더 커져요')}</small><button type="button" class="pzx" aria-label="${L2('Kapat','닫기')}">×</button></div>`;m.hidden=false;m.querySelector('.pzx').focus({preventScroll:true});
  if(state&&state.phase==='q'&&!$('game').hidden){zs=state;zt=performance.now();state.phase='zoom'}};
 const zb=(id,ok,ko)=>{const el=$(id);el.classList.add('pzt');el.removeAttribute('aria-hidden');el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label',L2('Resmi büyüt','그림 크게 보기'));const f=e=>{if(!ok())return;e.stopPropagation();e.preventDefault();zo(el,ko())};el.addEventListener('click',f);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')f(e)})};
 zb('qPic',()=>state&&(state.phase==='q'||state.phase==='fb'),()=>sayText(state.entry));zb('cPic',()=>deck,()=>sayText(deck.list[deck.i]));zb('yPic',()=>YZ&&$('yPic').classList.contains('ycomic'),()=>YZ.cur?YZ.cur.word:'');
 document.addEventListener('keydown',e=>{const m=$('mPic');if(!m||m.hidden)return;if(e.key==='Escape'||e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();zc()}},true)}
// ---------- logoya uzun basınca: balonlu Deongi (sürpriz; tanıtılmaz) ----------
function DEONGI_BALON(o){ // 덩이가 풍선을 타고 날아감 (로고를 길게 누르면)
 if(document.querySelector('.dgegg'))return;
 var still=matchMedia('(prefers-reduced-motion:reduce)').matches,N='http://www.w3.org/2000/svg',d=document.createElement('div');d.className='dgegg';d.setAttribute('aria-hidden','true');
 function bl(x,y,c,k){return '<g transform="translate('+x+' '+y+') rotate('+k+')"><path d="M0 34C-24 14 -26 -24 0 -26C26 -24 24 14 0 34Z" fill="'+c+'"/><path d="M-5 40L0 33L5 40Z" fill="'+c+'"/><path d="M-11 -12Q-9 -19 -3 -20" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/></g>'}
 var A='<path d="M91 96C52 107 48 152 67 177C87 201 121 178 126 148C128 124 110 103 91 96Z" fill="#8a6a40"/><path d="M91 100C56 110 53 151 70 174C88 196 117 176 121 148C123 126 107 106 91 100Z" fill="#b89360"/><path d="M84 106C66 118 60 140 66 158Q72 130 92 108Z" fill="#d4b383" opacity=".8"/><path d="M92 108Q71 147 85 174" stroke="#ead3a8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M108 126l10 6M104 166l9 -8" stroke="#8a6a40" stroke-width="1.6" stroke-linecap="round" opacity=".6"/><g class="dgz"><circle cx="80" cy="144" r="3" fill="#38442d"/><circle cx="100" cy="144" r="3" fill="#38442d"/></g><ellipse cx="70" cy="153" rx="6" ry="3.5" fill="#eaa28d" opacity=".8"/><ellipse cx="110" cy="153" rx="6" ry="3.5" fill="#eaa28d" opacity=".8"/><path d="M82 164q8 11 16 0Z" fill="#79473f"/><g class="dgb"><path d="M90 153C84.2 149 75 149 68.1 153C63.5 156 59 156 56.6 151C54.3 157 59 163 68.1 162C76.2 161 84.2 159 90 158ZM90 153C95.7 149 105 149 111.8 153C116.4 156 121 156 123.3 151C125.6 157 121 163 111.8 162C103.8 161 95.7 159 90 158Z" fill="#3a2a1f"/></g>';
 d.innerHTML='<div class="dgu"><p>'+o.a+'</p><svg xmlns="'+N+'" viewBox="0 0 180 230"><g fill="none" stroke="#7c8aa3" stroke-width="1.6"><path d="M48 72Q60 110 91 130"/><path d="M92 54V130"/><path d="M136 74Q122 110 91 130"/></g>'+bl(48,38,'#d8202f',-10)+bl(136,40,'#0b4da2',10)+bl(92,28,'#f6c94a',0)+'<g transform="translate(0 32)">'+A+'</g></svg></div>';
 for(var i=0;i<(still?0:9);i++){var b=document.createElementNS(N,'svg');b.setAttribute('viewBox','-30 -30 60 76');b.setAttribute('class','dgk');b.innerHTML=bl(0,0,['#d8202f','#0b4da2','#f6c94a','#7ab4e6'][i%4],0);b.style.cssText='left:'+(4+i*11)+'%;width:'+(22+i*7%18)+'px;animation-delay:'+(i*37%10/8)+'s';d.appendChild(b)}
 document.body.appendChild(d);setTimeout(function(){d.remove()},still?2600:6200)}
function DEONGI_UZUN(el,cb){ // 0.65초 동안 누르면 cb. 손가락이 움직이면 취소
 var t=0,p=null,ok=false;function x(){clearTimeout(t);t=0;el.classList.remove('dgbas')}
 el.addEventListener('pointerdown',function(e){if(e.button)return;ok=false;p=[e.clientX,e.clientY];x();el.classList.add('dgbas');t=setTimeout(function(){x();ok=true;cb()},650)});
 el.addEventListener('pointermove',function(e){if(t&&Math.hypot(e.clientX-p[0],e.clientY-p[1])>12)x()});
 ['pointerup','pointercancel','pointerleave'].forEach(function(n){el.addEventListener(n,x)});
 el.addEventListener('contextmenu',function(e){e.preventDefault()});el.addEventListener('dragstart',function(e){e.preventDefault()});
 el.addEventListener('click',function(e){if(ok){ok=false;e.preventDefault();e.stopPropagation()}},true)}
DEONGI_UZUN($('brandL'),()=>{try{BGM.sfx('ok')}catch(e){}DEONGI_BALON({a:L2('Sırrımı buldun!','비밀을 찾았네요!')})});
// ---------- 구글 플레이 평가 부탁: 플레이에서 받은 앱에서만, 게임 5판 뒤 첫 화면으로 돌아왔을 때 ----------
// 규칙: 만족도를 먼저 묻지 않고, 별점을 정해 주지 않고, 보상을 주지 않음. 「나중에」는 14일과 5판 뒤 한 번만 더. 시험: 주소 끝에 ?puan=1
const PUAN=(()=>{const K='dgPuan',N=5,GUN=14*864e5,force=/[?&]puan=1/.test(location.search),C=window.SITE_CONFIG||{},url=C.storeUrl||'';
 const get=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}},put=o=>{try{localStorage.setItem(K,JSON.stringify(o));return true}catch(e){return false}};
 const play=()=>{if(force)return true;try{return sessionStorage.getItem('twa')==='1'}catch(e){return false}};
 const oyun=()=>{const o=get();if(o.ok)return;o.g=(o.g||0)+1;put(o)};
 const ready=()=>{const o=get();if(!C.playLive||!url||!play()||o.ok||(o.n||0)>=2||(o.g||0)<N||navigator.onLine===false)return false;if(o.t&&Date.now()-o.t<GUN)return false;
  try{const q=JSON.parse(localStorage.getItem('cnAskSeen')||'0');if(Date.now()-q<6e5)return false}catch(e){}return true};
 let was=false,calm=0,arm=false,m=null;
 let NAT=false;try{const v=+((location.search.match(/[?&]app=(\d+)/)||[])[1]||0);if(v)sessionStorage.setItem('cnApp',v);NAT=play()&&(v||+sessionStorage.getItem('cnApp')||0)>=100}catch(e){}
 const nat=()=>{const o=get();o.n=(o.n||0)+1;o.t=Date.now();o.g=0;if(put(o))PUAN.git('intent://degerlendir#Intent;scheme=deongi;package=com.jindamlab.deongi;end')};
 const kapat=()=>{if(m)m.hidden=true};
 const ac=()=>{const o=get();o.n=(o.n||0)+1;o.t=Date.now();o.g=0;if(!put(o))return;
  if(!m){m=document.createElement('div');m.className='modal';m.id='mPuan';m.hidden=true;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','puT');(document.querySelector('.app')||document.body).appendChild(m);
   m.addEventListener('click',e=>{if(e.target===m||e.target.closest('#puNo'))kapat();else if(e.target.closest('#puGo')){const q=get();q.ok=1;put(q);kapat();
    const id=(url.match(/[?&]id=([\w.]+)/)||[])[1];if(id&&/Android/i.test(navigator.userAgent))location.href='intent://details?id='+id+'#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url='+encodeURIComponent(url)+';end';else window.open(url,'_blank','noopener')}});
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)kapat()})}
  m.innerHTML=`<div class="box" tabindex="-1" style="text-align:center;word-break:keep-all;text-wrap:balance;outline:none"><img src="icons/icon-192.png?v=5" alt="" width="84" height="84" style="border-radius:20px;display:block;margin:2px auto 12px"><h2 id="puT">${L2('Deongi’yi Google Play’de değerlendir','구글 플레이에 평가를 남겨 주세요')}</h2><p style="margin:6px 0 14px">${L2('Düşünceni yazarsan uygulamayı ona göre geliştiririz.','의견을 남겨 주시면 앱을 고치는 데 큰 도움이 돼요.')}</p><button class="primary" id="puGo" type="button">${L2('Google Play’i aç','구글 플레이 열기')}</button><button class="secondary" id="puNo" type="button" style="margin-top:8px">${L2('Daha sonra','나중에')}</button></div>`;
  $('cheer').classList.remove('show');m.hidden=false;m.firstChild.focus({preventScroll:true})};
 setInterval(()=>{let bitti=false;try{bitti=!$('result').hidden||(CR.on&&!$('crOv').hidden&&CR.ovLast&&CR.ovLast[0]==='end')||!!(HM&&HM.done&&HM.show&&!HM.restored)}catch(e){}
  if(bitti&&!was)oyun();was=bitti;if(bitti||$('home').hidden)arm=true;
  if(!$('mAsk').hidden)try{localStorage.setItem('cnAskSeen',''+Date.now())}catch(e){}
  if(NAT){if(!arm||document.hidden||$('home').hidden||bitti||!$('mAsk').hidden)return;arm=false;if(ready()&&navigator.userActivation&&navigator.userActivation.isActive)nat();return} // yeni kurulum dosyası (app=100+): Google'ın kendi değerlendirme penceresi
  if(!arm||document.hidden)return;if(!chReady()||(typeof chPending!=='undefined'&&chPending)){calm=0;return}if(++calm<5)return;calm=0;arm=false;if(ready())ac()},1000);
 return{oyun,ac,get,git:u=>{location.href=u}}})();
}
