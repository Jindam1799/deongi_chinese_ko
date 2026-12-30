# 4부 초·중등 학생용 답안: ogr4.txt → data/tsc4o.js (window.TSC4O[문제 번호]={a:[쉬운 답,한 단계 더],c:[짝꿍]})
import json,re,sys,os
BU=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,BU);import pin
D='''打雪仗=dǎ xuězhàng|睡懒觉=shuì lǎnjiào|烤红薯=kǎo hóngshǔ|炸鸡=zhájī|方便面=fāngbiànmiàn|冰淇淋=bīngqílín|作业本=zuòyèběn|书包=shūbāo|贝壳=bèiké|同桌=tóngzhuō|炒年糕=chǎo niángāo|年糕汤=niángāo tāng|跆拳道=táiquándào|摔倒=shuāidǎo|拿了奖=ná le jiǎng|小男孩儿=xiǎo nánháir|歌词=gēcí|桌游=zhuōyóu|声调=shēngdiào|动画片=dònghuàpiàn|长高=zhǎng gāo|长得很快=zhǎng de hěn kuài|大麦茶=dàmàichá|珍珠奶茶=zhēnzhū nǎichá|恐龙=kǒnglóng|豆豆=Dòudou|手表=shǒubiǎo|准时=zhǔnshí|卡片=kǎpiàn|贴在=tiē zài|乡下=xiāngxià|鸡蛋=jīdàn|蔬菜=shūcài|闹钟=nàozhōng|大田=Dàtián|小螃蟹=xiǎo pángxiè|浇水=jiāo shuǐ|玩具=wánjù|秋游=qiūyóu|三明治=sānmíngzhì|火腿=huǒtuǐ|酱=jiàng|幼儿园=yòu'éryuán|铅笔盒=qiānbǐhé|补习班=bǔxíbān|初中=chūzhōng|烤鸭=kǎoyā|成都=Chéngdū|大熊猫=dàxióngmāo|小卖部=xiǎomàibù|压岁钱=yāsuìqián|韩服=hánfú|拜年=bài nián|堂哥=tánggē|堂姐=tángjiě|掷柶=zhìsì|消防员=xiāofángyuán|消防车=xiāofángchē|厨师=chúshī|小点心=xiǎo diǎnxin|零花钱=línghuāqián|巧克力=qiǎokèlì|胡萝卜=húluóbo|沙子=shāzi|打铃=dǎ líng|文具=wénjù|文具店=wénjùdiàn|存钱=cún qián|存了=cún le|存一点儿=cún yìdiǎnr|班主任=bānzhǔrèn|转学来=zhuǎnxué lái|吉他=jítā|手指=shǒuzhǐ|会弹=huì tán|晚会=wǎnhuì|接力跑=jiēlìpǎo|运动会=yùndònghuì|得了第一名=dé le dì yī míng|一辈子=yíbèizi|忘不了=wàng bu liǎo|吃不到=chī bu dào|做不完=zuò bu wán|听不见=tīng bu jiàn|睡得很香=shuì de hěn xiāng|背=bèi|洗手=xǐ shǒu|早睡=zǎo shuì|多动=duō dòng|好好儿=hǎohāor|慢慢儿=mànmānr|说说话=shuōshuo huà|笑一笑=xiào yi xiào|跑一跑=pǎo yi pǎo|说一说=shuō yi shuō|叫我起床=jiào wǒ qǐchuáng|好笑=hǎoxiào|好玩儿=hǎowánr|踢得=tī de|写得=xiě de|画得=huà de|语文=yǔwén|数学=shùxué|体育课=tǐyùkè|美术课=měishùkè|舞蹈队=wǔdǎoduì|济州岛=Jìzhōudǎo|两站=liǎng zhàn|只要=zhǐyào|还要=hái yào|说着说着=shuōzhe shuōzhe|得很=de hěn|数=shǔ|约好=yuēhǎo|堆雪人=duī xuěrén|下雪天=xiàxuětiān|窗边=chuāngbiān|当动物医生=dāng dòngwù yīshēng|动物=dòngwù|长大=zhǎngdà|老板阿姨=lǎobǎn āyí|故事书=gùshishū|漫画=mànhuà|漫画书=mànhuàshū|觉得=juéde|只小=zhī xiǎo|一只=yì zhī|等了一年=děng le yì nián|认识=rènshi|干净=gānjìng|小黄车=xiǎo huángchē|接我=jiē wǒ|住到=zhù dào|一整天=yì zhěng tiān|大海=dàhǎi|拿到=ná dào|想当=xiǎng dāng|让人=ràng rén|让别人=ràng biérén|班上=bān shàng|第一节课=dì yī jié kè|困=kùn|画儿=huàr|课上学的=kè shàng xué de|每个人的话=měi ge rén de huà|说的话还多=shuō de huà hái duō|考完试=kǎo wán shì|爸爸妈妈=bàba māma|互相帮助=hùxiāng bāngzhù|生日礼物=shēngrì lǐwù|动画电影=dònghuà diànyǐng|踢足球=tī zúqiú|踢球=tī qiú|唱歌=chàng gē|洗碗=xǐ wǎn|洗脸=xǐ liǎn|刷牙=shuā yá|孩子们=háizimen|朋友们=péngyoumen|忍不住=rěnbuzhù|最后面=zuì hòumiàn|熊猫宝宝=xióngmāo bǎobao'''
for l in D.split('|'):a,b=l.split('=');pin.D[a]=b
try:pin.MX=max(map(len,pin.D))
except Exception:pass
R={};q=None
for n,l in enumerate(open(BU+'ogr4.txt',encoding='utf8'),1):
    l=l.rstrip('\n')
    if not l:continue
    k,v=l[0],l[1:]
    if k=='@':q=R.setdefault(v,{'a':[[],[]],'c':[]});continue
    z,t=v.split('=');x=[z,pin.py(z),t]
    {'-':q['a'][0],'+':q['a'][1],'*':q['c']}[k].append(x)
assert len(R)==50 and all(len(q['a'][0])==3 and len(q['a'][1])>=3 and len(q['c'])==2 for q in R.values())
open(BU+'../../data/tsc4o.js','w',encoding='utf8').write('/* TSC 4부 초·중등 학생용 답안. tools/tsc/ogr4.txt → ogr.py */\nwindow.TSC4O='+json.dumps(R,ensure_ascii=False,separators=(',',':'))+';\n')
for i,q in R.items():
    c=sum(len(re.findall('[\u4e00-\u9fff]',s[0])) for s in q['a'][1])
    if c>92:print('길다',i,c)
if len(sys.argv)>1:
    for i,q in R.items():
        for x in q['a'][0]+q['a'][1]+q['c']:print(i,x[1])
    print({w:pin.py(w) for w in pin.BIL})
