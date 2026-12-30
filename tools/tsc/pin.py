"""한자 → 병음 (hsk1~5 자료와 pypinyin, jieba). pip install pypinyin jieba"""
import os;KOK=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/'
import re,json,subprocess,unicodedata,logging
import jieba;jieba.setLogLevel(logging.ERROR)
from pypinyin import pinyin,Style
R=KOK
D={}
for i in range(1,6):
    for l in open(R+f'data/hsk{i}.js',encoding='utf8'):
        c=l.strip().split('|')
        if len(c)<3 or not re.match('[\u4e00-\u9fff]',c[0]):continue
        w=c[0].split('#')[0]
        if re.fullmatch('[\u4e00-\u9fff]+',w):D.setdefault(w,c[1])
FIX={'的':'de','了':'le','着':'zhe','过':'guo','得':'de','地':'de','还':'hái','长':'cháng','为':'wèi','只':'zhǐ','好':'hǎo','种':'zhǒng','重':'zhòng','大':'dà','都':'dōu','会':'huì','要':'yào','给':'gěi','和':'hé','看':'kàn','背':'bēi','当':'dāng','教':'jiāo','差':'chà','行':'xíng','一':'yī','不':'bù','个':'ge','里':'lǐ','上':'shàng','下':'xià','们':'men','吧':'ba','吗':'ma','呢':'ne','啊':'a','更':'gèng','谁':'shéi','倒':'dǎo','空':'kōng','假':'jià','条':'tiáo','件':'jiàn','次':'cì','走':'zǒu','脏':'zāng','干':'gān','正':'zhèng','少':'shǎo','待':'dāi','那':'nà','哪':'nǎ','几':'jǐ','两':'liǎng','间':'jiān','挺':'tǐng','号':'hào','把':'bǎ','本':'běn',
'过周末':'guò zhōumò','过几天':'guò jǐ tiān','怎么过':'zěnme guò','过了十二点':'guò le shíèr diǎn','过生日':'guò shēngrì','过年':'guò nián','朋友':'péngyou','喜欢':'xǐhuan','觉得':'juéde','时候':'shíhou','认识':'rènshi','休息':'xiūxi','早上':'zǎoshang','晚上':'wǎnshang','东西':'dōngxi','学生':'xuésheng','先生':'xiānsheng','舒服':'shūfu','便宜':'piányi','漂亮':'piàoliang','意思':'yìsi','有意思':'yǒu yìsi','没意思':'méi yìsi','地方':'dìfang','麻烦':'máfan','精神':'jīngshen','妈妈':'māma','爸爸':'bàba','爷爷':'yéye','奶奶':'nǎinai','哥哥':'gēge','姐姐':'jiějie','弟弟':'dìdi','妹妹':'mèimei','孩子':'háizi','还是':'háishi','告诉':'gàosu','知道':'zhīdào','打算':'dǎsuàn','商量':'shāngliang','衣服':'yīfu','眼睛':'yǎnjing','凉快':'liángkuai','暖和':'nuǎnhuo','热闹':'rènao','明白':'míngbai','清楚':'qīngchu','客气':'kèqi','关系':'guānxi','没关系':'méi guānxi','事情':'shìqing','名字':'míngzi','什么':'shénme','怎么':'zěnme','怎么样':'zěnmeyàng','为什么':'wèishénme','这么':'zhème','那么':'nàme','多少':'duōshao','路上':'lùshang','看看':'kànkan','试试':'shìshi','尝尝':'chángchang','说说':'shuōshuo','想想':'xiǎngxiang','走走':'zǒuzou','聊聊':'liáoliao','等等':'děngdeng','听听':'tīngting','问问':'wènwen','谢谢':'xièxie','常常':'chángcháng','刚刚':'gānggāng','点儿':'diǎnr','一点儿':'yìdiǎnr','有点儿':'yǒudiǎnr','一会儿':'yíhuìr','哪儿':'nǎr','那儿':'nàr','这儿':'zhèr','聊天儿':'liáotiānr','玩儿':'wánr','一下':'yíxià','一起':'yìqǐ','一样':'yíyàng','一般':'yìbān','一定':'yídìng','一直':'yìzhí','一共':'yígòng','一边':'yìbiān','一些':'yìxiē','一切':'yíqiè','第一':'dì yī','第二':'dì èr','不错':'búcuò','不过':'búguò','不用':'búyòng','不要':'búyào','不但':'búdàn','不好意思':'bù hǎoyìsi','对不起':'duìbuqǐ','来不及':'láibují','差不多':'chàbuduō','大部分':'dàbùfen','钥匙':'yàoshi','葡萄':'pútao','包子':'bāozi','饺子':'jiǎozi','行李':'xíngli','窗户':'chuānghu','豆腐':'dòufu','味道':'wèidào','部分':'bùfen','师傅':'shīfu','大夫':'dàifu','护士':'hùshi','亲戚':'qīnqi','邻居':'línjū','篮球':'lánqiú','好处':'hǎochu','坏处':'huàichu','哪个':'nǎge','那个':'nàge','这个':'zhège','每个':'měi ge','几个':'jǐ ge','小时':'xiǎoshí','分钟':'fēnzhōng','中国':'Zhōngguó','韩国':'Hánguó','中文':'Zhōngwén','汉语':'Hànyǔ','北京':'Běijīng','上海':'Shànghǎi','首尔':"Shǒu'ěr",'釜山':'Fǔshān','济州岛':'Jìzhōudǎo','日本':'Rìběn','日语':'Rìyǔ','英语':'Yīngyǔ','春节':'Chūnjié','中秋节':'Zhōngqiūjié','长城':'Chángchéng','听说':'tīngshuō','起床':'qǐchuáng','睡觉':'shuìjiào','上班':'shàngbān','下班':'xiàbān','上学':'shàngxué','上课':'shàngkè','下课':'xiàkè','下雨':'xià yǔ','下雪':'xià xuě','吃饭':'chīfàn','做饭':'zuò fàn','做菜':'zuò cài','生日':'shēngrì','礼物':'lǐwù','好看':'hǎokàn','好吃':'hǎochī','好喝':'hǎohē','好听':'hǎotīng','银行':'yínháng','音乐':'yīnyuè','快乐':'kuàilè','睡着':'shuìzháo','得了':'dé le','觉':'jiào','长大':'zhǎngdà','头发':'tóufa','重新':'chóngxīn','数':'shù','量':'liàng','着急':'zháojí','干净':'gānjìng','因为':'yīnwèi','以为':'yǐwéi','方便':'fāngbiàn','散步':'sànbù','爬山':'pá shān','出生':'chūshēng','每天':'měi tiān','今天':'jīntiān','明天':'míngtiān','昨天':'zuótiān','好多了':'hǎo duō le','多了':'duō le','哈哈':'hāha','女的':'nǚ de','男的':'nán de','不好':'bù hǎo','不太':'bú tài','上个月':'shàng ge yuè','下个月':'xià ge yuè','上个星期':'shàng ge xīngqī','下个星期':'xià ge xīngqī','下次':'xià cì','上次':'shàng cì','太好了':'tài hǎo le','起来':'qǐlái','出去':'chūqù','进去':'jìnqù','回来':'huílái','回去':'huíqù','过来':'guòlái','过去':'guòqù','下来':'xiàlái','上去':'shàngqù','出来':'chūlái','得多':'de duō','认为':'rènwéi','成为':'chéngwéi','变得':'biànde','睡得':'shuì de','说得':'shuō de','学得':'xué de','过得':'guò de','吃得':'chī de','做得':'zuò de','玩得':'wán de','跑得':'pǎo de','玩儿得':'wánr de'}
D.pop('个人',None)
FIX.update({'有空':'yǒu kòng','还书':'huán shū','成都':'Chéngdū','成都人':'Chéngdūrén','学不了':'xué bu liǎo','慢慢':'mànmàn','慢慢儿':'mànmānr','好好儿':'hǎohāor','做做':'zuòzuo','洗洗':'xǐxi','走走路':'zǒuzou lù','爷爷奶奶':'yéye nǎinai','王经理':'Wáng jīnglǐ','小李':'Xiǎo Lǐ','小美':'Xiǎoměi','北京烤鸭':'Běijīng kǎoyā','欢迎光临':'huānyíng guānglín','锻炼身体':'duànliàn shēntǐ','身体健康':'shēntǐ jiànkāng','鸡蛋炒饭':'jīdàn chǎofàn','生日歌':'shēngrì gē','炒鸡蛋':'chǎo jīdàn','头疼':'tóu téng','嗓子疼':'sǎngzi téng','豆豆':'Dòudou','先':'xiān','存':'cún','发现':'fāxiàn','自己':'zìjǐ','年糕汤':'niángāo tāng','年糕':'niángāo','拜年':'bàinián','出差':'chūchāi','见面':'jiànmiàn','搬家':'bānjiā','帮忙':'bāngmáng','帮帮':'bāngbang','想起':'xiǎngqǐ','安安静静':'ānānjìngjìng','起不来':'qǐ bu lái','睡不着':'shuì bu zháo','运动运动':'yùndòng yùndòng','照张相':'zhào zhāng xiàng','周一':'zhōuyī','周三':'zhōusān','周五':'zhōuwǔ','周六':'zhōuliù','周日':'zhōurì','二号线':'èr hào xiàn','热咖啡':'rè kāfēi','热茶':'rè chá','画画儿':'huà huàr','画画':'huà huà','别提了':'bié tí le','差点儿':'chàdiǎnr','两三次':'liǎng sān cì','两三个':'liǎng sān ge','公共汽车':'gōnggòng qìchē','营业时间':'yíngyè shíjiān','学生们':'xuéshengmen','同学们':'tóngxuémen','照相':'zhàoxiàng','生病':'shēngbìng','看病':'kànbìng',**{'星期'+c:'xīngqī'+p for c,p in zip('一二三四五六天日',['yī','èr','sān','sì','wǔ','liù','tiān','rì'])},'大海':'dàhǎi','上下班':'shàngxiàbān','聊聊天儿':'liáoliao tiānr','小狗':'xiǎogǒu','小猫':'xiǎomāo','送给':'sònggěi','说出':'shuōchū','行李箱':'xínglixiāng','长时间':'cháng shíjiān','越来越':'yuè lái yuè','美极了':'měi jí le','极了':'jí le','年月日':'nián yuè rì','出生':'chūshēng','于':'yú','三四个':'sān sì ge','一两个':'yì liǎng ge','两三个':'liǎng sān ge','多长':'duō cháng','多久':'duō jiǔ','多远':'duō yuǎn','多大':'duō dà','不但':'búdàn','什么时候':'shénme shíhou','有时候':'yǒu shíhou','女孩儿':'nǚháir','男孩儿':'nánháir','留下':'liúxià','发烧':'fāshāo','洗澡':'xǐzǎo','在家':'zài jiā','有事':'yǒu shì','金民秀':'Jīn Mínxiù','属':'shǔ','看书':'kàn shū','买菜':'mǎi cài','中国菜':'Zhōngguó cài','中国人':'Zhōngguórén','韩国人':'Hánguórén','韩国菜':'Hánguó cài','半个':'bàn ge','一个人':'yí ge rén','睡懒觉':'shuì lǎn jiào','没有':'méiyǒu','好久':'hǎojiǔ','好像':'hǎoxiàng','得':'de'})
FIX.update({'一场雪':'yì cháng xuě','第一场雪':'dì yī cháng xuě','一场雨':'yì cháng yǔ','过周末':'guò zhōumò','过几天':'guò jǐ tiān','过了几天':'guòle jǐ tiān','怎么过':'zěnme guò','过生日':'guò shēngrì','过年':'guònián','过节':'guòjié'}) # 过: 지내다·지나다는 guò
D.update(FIX)
STOP=set('一二三四五六七八九十百千两几半不在我你他她您它们家个有会很太喝吃看学坐天年月号点块次杯只种件张本条口岁分钟是的了着过得地也都就才还再又最更比跟和对给把被让请能想要可去来到从买卖听说做打开穿玩走住上下里前后多少大小新旧这那哪每没别好难早晚快慢真')
MX=max(map(len,D))
BIL=set()
TM={'\u0304':1,'\u0301':2,'\u030c':3,'\u0300':4}
def ton(s):# 첫 음절의 성조
    d=unicodedata.normalize('NFD',s);m=re.match(r"[^aeiouAEIOU]*[aeiou\u0308]*",d)
    v=0
    for c in d:
        if c in TM:return TM[c]
        if v and not c.isalpha():break
        if c in 'aeiouAEIOU':v+=1
    return 0
def ilk(s):
    d=unicodedata.normalize('NFD',s.split()[0]);i=0
    g=re.match(r"(?:[zcs]h|[bpmfdtnlgkhjqxrzcsyw])?((?:[aeiou\u0308]|[\u0300-\u0304\u030c])+)",d.lower())
    for c in (g.group(1) if g else d):
        if c in TM:return TM[c]
    return 0
def py(z):
    out=[];z0=z;ov={}
    def rep(m):ov[len(ov)]=(m.group(1),m.group(2));return chr(0xE000+len(ov)-1)
    SA=dict(zip('一二三四五六七八九',['yī','èr','sān','sì','wǔ','liù','qī','bā','jiǔ']))
    def sayi(m):
        t=m.group(0);o=''
        for c in t:o+='shí' if c=='十' else SA[c]
        return chr(0xE000+(ov.__setitem__(len(ov),(t,o)) or len(ov)-1))
    def vv(m):
        c,o=m.group(1),m.group(2);a=D.get(c) or pinyin(c,style=Style.TONE)[0][0]
        return chr(0xE000+(ov.__setitem__(len(ov),(m.group(0),a+(' yi ' if o=='一' else ' bu ')+a)) or len(ov)-1))
    z=re.sub('([聊看走笑摸冷忙想好要能])([一不])\\1(?![的])',vv,z)
    z=re.sub('(过了)()(?=[一二三四五六七八九十])',lambda m:chr(0xE000+(ov.__setitem__(len(ov),('过了','guòle')) or len(ov)-1)),z)
    z=re.sub('[一二三四五六七八九]十[一二三四五六七八九]?|十[一二三四五六七八九]',sayi,z)
    z=re.sub('([\u4e00-\u9fff])\\{([^}]*)\\}',lambda m:rep(m),z)
    for seg in re.findall('[\u4e00-\u9fff]+|[\ue000-\uf8ff]|[^\u4e00-\u9fff\ue000-\uf8ff]',z):
        if seg[0]>='\ue000' and seg[0]<='\uf8ff':out.append(ov[ord(seg)-0xE000][1]);continue
        if not '\u4e00'<=seg[0]<='\u9fff':out.append(('P',seg));continue
        # 최소 조각 수로 나누기 (동점이면 jieba 경계)
        n=len(seg);B={0};k=0
        for w in jieba.cut(seg,HMM=False):k+=len(w);B.add(k)
        best=[(0,0,[])]+[None]*n
        for i in range(n):
            if best[i] is None:continue
            for l in range(1,min(MX,n-i)+1):
                w=seg[i:i+l];known=w in D
                if not known and l>1 and STOP&set(w):continue
                if not known and l>1 and not(i in B and i+l in B and all(x not in B for x in range(i+1,i+l))):continue
                c=best[i][0]+1+(0 if known else .3);e=best[i][1]+((i+l) not in B)
                if best[i+l] is None or (c+e*.6)<(best[i+l][0]+best[i+l][1]*.6):best[i+l]=(c,e,best[i][2]+[w])
        for w in best[n][2]:
            if w not in D and len(w)>1:BIL.add(w)
            p=D.get(w) or ''.join(("'" if j and re.match('[aeoāáǎàēéěèōóǒò]',x[0]) else '')+x[0] for j,x in enumerate(pinyin(w,style=Style.TONE)))
            out.append(p if w not in('一','不') else ('S',w))
    # 一·不 성조 변화
    r=[]
    for i,x in enumerate(out):
        if isinstance(x,tuple) and x[0]=='S':
            nx=next((y for y in out[i+1:i+2]),None);t=0
            if isinstance(nx,str):t=ilk(nx);t=4 if nx.split()[0] in('ge',) else t
            prev=out[i-1] if i else None
            digit=isinstance(prev,str) and prev.split()[-1] in('shí','sān','èr','sì','wǔ','liù','qī','bā','jiǔ','líng')
            if x[1]=='不':r.append('bú' if t==4 else 'bù')
            else:r.append('yī' if not isinstance(nx,str) or digit or nx in('líng','jiǔ') or nx in('yuè','hào') else 'yí' if t==4 else 'yì')
        else:r.append(x)
    for i in range(1,len(r)):
        if r[i]=='zhǐ' and out[i]=='zhǐ' and (r[i-1] in('yī','yì','yí') or out[i-1] in('liǎng','sān','sì','wǔ','jǐ','zhè','nà')):r[i]='zhī'
    # 了·着·过 은 앞말에 붙임
    q=[]
    for i,x in enumerate(r):
        if x in('le','zhe','guo') and q and isinstance(q[-1],str) and i+1<len(r) and isinstance(r[i+1],str) or x in('zhe',) and q and isinstance(q[-1],str):q[-1]+=x
        else:q.append(x)
    r=q
    PM={'，':', ','。':'. ','？':'? ','！':'! ','、':', ','；':'; ','：':': ','“':'“','”':'”','／':' / ','《':'“','》':'”'}
    s='';cap=False;first=True
    for x in r:
        if isinstance(x,tuple):s=s.rstrip()+PM.get(x[1],x[1]);cap=x[1] in'。？！' or cap;continue
        if first or cap:x=x[0].upper()+x[1:];first=cap=False
        s+=x+' '
    s=re.sub(' +',' ',s).strip().replace('’',"'")
    if not re.search('[。？！]',z0):s=s[0].lower()+s[1:] if not re.match('(中|韩|北京|上海)',z0) else s
    return s
def temiz(z):return re.sub('\\{[^}]*\\}','',z)
if __name__=='__main__':
    Q=json.loads(subprocess.check_output(['node','-e',"global.window={};require('%sdata/tsc1.js');console.log(JSON.stringify(window.TSC1.q.slice(0,18)))"%R]));n=b=0
    for q in Q:
        for z,p,k in [q['q']]+[s for a in q['a'] for s in a]+q['c']:
            n+=1;a=py(z)
            if a!=p:b+=1;print(z,'\n   손',p,'\n   기',a)
    print(n,b)
