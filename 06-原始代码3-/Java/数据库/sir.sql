-- MySQL dump 10.13  Distrib 8.0.28, for Win64 (x86_64)
--
-- Host: localhost    Database: sir
-- ------------------------------------------------------
-- Server version	8.0.28

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cloud`
--

DROP TABLE IF EXISTS `cloud`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cloud` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `value` varchar(255) NOT NULL,
  `event` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=232 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cloud`
--

LOCK TABLES `cloud` WRITE;
/*!40000 ALTER TABLE `cloud` DISABLE KEYS */;
INSERT INTO `cloud` VALUES (152,'质疑','322','covid'),(153,'数学','319','covid'),(154,'老师','285','covid'),(155,'姜萍','279','covid'),(156,'作弊','160','covid'),(157,'天才','120','covid'),(158,'决赛','116','covid'),(159,'中专','107','covid'),(160,'成绩','105','covid'),(161,'天赋','95','covid'),(162,'阿里','145','covid'),(163,'竞赛','93','covid'),(164,'公布','87','covid'),(165,'造假','86','covid'),(166,'证明','84','covid'),(167,'支持','77','covid'),(168,'媒体','79','covid'),(169,'希望','72','covid'),(170,'优秀','67','covid'),(171,'帮助','63','covid'),(172,'PPT','226','earthquake'),(173,'出轨','127','earthquake'),(174,'导师','106','earthquake'),(175,'举报','61','earthquake'),(176,'工作','25','earthquake'),(177,'老师','55','earthquake'),(178,'博士','50','earthquake'),(179,'学术','50','earthquake'),(180,'结婚','46','earthquake'),(181,'女友','45','earthquake'),(182,'南师大','43','earthquake'),(183,'女博士','23','earthquake'),(184,'炸裂','31','earthquake'),(185,'恶心','31','earthquake'),(186,'已婚','30','earthquake'),(187,'问题','29','earthquake'),(188,'分手','22','earthquake'),(189,'毕业','22','earthquake'),(190,'猪猪','26','earthquake'),(191,'教授','26','earthquake'),(192,'老师','393','sing'),(193,'学生','125','sing'),(194,'青春','116','sing'),(195,'酒囊饭袋','92','sing'),(196,'问题','72','sing'),(197,'大学生','67','sing'),(198,'学校','66','sing'),(199,'河南','59','sing'),(200,'教育','54','sing'),(201,'支持','46','sing'),(202,'社会','43','sing'),(203,'开封','43','sing'),(204,'夜骑','41','sing'),(205,'言论','41','sing'),(206,'单车','33','sing'),(207,'骑行','33','sing'),(208,'华侨大学','30','sing'),(209,'话糙理不糙','50','sing'),(210,'造粪机','25','sing'),(211,'年轻人','23','sing'),(212,'3000','259','commerce'),(213,'800','113','commerce'),(214,'支持','173','commerce'),(215,'取消','159','commerce'),(216,'锻炼','116','commerce'),(217,'长跑','20','commerce'),(218,'大学生','93','commerce'),(219,'体测','84','commerce'),(220,'及格','82','commerce'),(221,'三千米','74','commerce'),(222,'1000','71','commerce'),(223,'体育','71','commerce'),(224,'成绩','68','commerce'),(225,'运动','56','commerce'),(226,'满分','47','commerce'),(227,'中南','43','commerce'),(228,'体育课','42','commerce'),(229,'身体素质','35','commerce'),(230,'校园','31','commerce'),(231,'配速','22','commerce');
/*!40000 ALTER TABLE `cloud` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `commits`
--

DROP TABLE IF EXISTS `commits`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `commits` (
  `event` varchar(255) NOT NULL,
  `user` varchar(45) NOT NULL,
  `remark` varchar(255) NOT NULL,
  `time` datetime NOT NULL,
  `target` varchar(45) NOT NULL,
  PRIMARY KEY (`remark`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `commits`
--

LOCK TABLES `commits` WRITE;
/*!40000 ALTER TABLE `commits` DISABLE KEYS */;
INSERT INTO `commits` VALUES ('commerce','julypeach','……我觉得晨光也行，之前贪便宜为了包邮买了100只铅笔芯，结果用了一年多（天天用）居然还有40多根','2023-09-28 00:00:00','事件利益相关者'),('covid','上犹发布','【#江西省首例危重型新冠肺炎患者治愈出院#】患者罗某，55岁，1月15日咳嗽咳痰、发热5天，体温高达39度，并伴有胸闷气促等症状，被送往抚州市东乡区人民医院就医。经专家会诊，确诊为新冠肺炎危重型。经过20天的持续治疗以及医护人员的不断鼓励，罗某2月10日治愈康复，符合出院标准。?展开全文c','2020-02-12 00:00:00','事件利益相关者'),('covid','FM963','【武汉滞留宠物面临断粮威胁当地协会已救援近5000只】受新冠肺炎影响，武汉“封城”。滞留城内无人看管的一些小动物面临断水、断粮，甚至死亡的威胁。武汉市小动物保护协会从半个多月前启动救援计划。截至2月12日，该协会通过线上线下、相互帮扶等渠道，在志愿者和工作人员的努力下，先后为近5000只小?展开全文c','2020-02-12 00:00:00','事件利益相关者'),('covid','GalaxyShark','//@凤凰网财经:【美国放射肿瘤学会院士：#用CT作为新型肺炎确诊标准刻不容缓#】张玉蛟呼吁：时不我待，时间就是生命。恳请有关部门，尽早制定CT在检测新冠肺炎病人诊断原则与标准，同时向全国医院范围推出诊断指南。','2020-02-04 00:00:00','事件利益相关者'),('covid','龙眼看世界007','//@凯雷:陈北洋是湖北省司法厅退休副厅长，一家三口经核酸检测确诊。因当时医疗资源极度紧张，医院无法提供厅级干部对应的单人或双人病房，陈认为就诊条件达不到厅级干部标准，拒绝在院治疗，开了药后返回家中','2020-02-15 00:00:00','事件利益相关者'),('covid','南宁吃货王','#广西身边事#【喜讯！广西柳州首例治愈的新冠肺炎患者今早出院，收治于柳州市人民医院】2月4日早上，柳州市人民医院收治的1名新冠肺炎确诊患者经救治后，恢复良好，符合出院标准，可以出院啦！这是柳州市新型冠状病毒感染的肺炎第一例出院患者。韩某某，女，33岁，1月18日坐高铁从武汉回柳州?展开全文c','2020-02-04 00:00:00','事件利益相关者'),('covid','风萧萧070518','#新型冠状病毒#财政部、卫生健康委联合发布通知，对于确诊患者发生的医疗费用，在基本医保、大病保险、医疗救助等按规定支付后，个人负担部分由中央和地方财政给予补助。对参加防治工作的医务人员和防疫工作者发放临时性工作补助，中央财政按照规定的标准安排经费。?','2020-01-26 00:00:00','事件利益相关者'),('covid','煌淡','#用CT作为新型肺炎确诊标准刻不容缓#我也想不通为什么重症都要等核酸','2020-02-04 00:00:00','事件利益相关者'),('commerce','泼天的富贵下一个是我','79块钱的2b铅笔大部分人可以用一辈子了','2023-09-28 00:00:00','事件利益相关者'),('earthquake','奏是辣个綰桃','b太真的好！看到了我们这的卫岗牛奶也真好！','2023-12-23 00:00:00','事件利益相关者'),('commerce','十万个郑狗蛋','hxz这个比喻好奇怪','2023-09-28 00:00:00','事件利益相关者'),('commerce','跟许鑫蓁犯错','一开始被李佳琦坑了，后来凭自己本事找骂','2023-09-28 00:00:00','事件利益相关者'),('earthquake','昨日+A2:H338初晴_Sunshine','下集预告那个b太&自由点，是卫生巾吗？我真的哭了','2023-12-23 00:00:00','事件利益相关者'),('earthquake','细水长流慢慢貮','不建议去，不建议网红去','2023-12-23 00:00:00','事件利益相关者'),('commerce','大头爱哈哈','不懂 花西子至少拉踩比较也应该和同类产品 你一个眉笔和铅笔比价格？？我看他是鲨笔','2023-09-28 00:00:00','事件利益相关者'),('earthquake','微角SHOW','为社会传播正能量，这才是网红主播的责任所在。榜样的力量','2023-12-23 00:00:00','事件利益相关者'),('sing','阿阿是阿烁','五月天粉丝到现在都还在洗，还不嫌假唱丢人','2024-01-03 00:00:00','事件利益相关者'),('sing','_Oracion_','五月天粉丝真是拼了老命想害死自家鸽鸽','2024-01-03 00:00:00','事件利益相关者'),('sing','昔就','今年各大演唱会的票价你要不要看看 都是花钱的 非揪着五月天 真的是硬蹭了','2024-01-03 00:00:00','事件利益相关者'),('sing','三尹','从头到尾只有你在愚弄大众','2024-01-03 00:00:00','事件利益相关者'),('commerce','-緑菟葵-','他举的例子就完全不恰当啊。。自动铅笔贵是因为那个壳可不是芯，铅芯一盒多少个芯才0.5','2023-09-28 00:00:00','事件利益相关者'),('commerce','宝我的头','但凡花西子解释一下它好在哪，贵有贵的道理也不是不可以。不会吧不会吧，它该不会没有优点吧','2023-09-28 00:00:00','事件利益相关者'),('sing','冰块还没融化你在看表我笑的尴尬','作为声理学二十年老粉，我打算脱粉了。之前看高考，中考的时候，都是靠着他鉴定视频微博坚持下来的。现在我的青春结束了。 唉，只能说太可惜了 ','2024-01-03 00:00:00','事件利益相关者'),('sing','特立独行的猪精女仔','你的意思是，你认为sing就是没有底线，道德败坏，行为恶劣，其他歌手假唱就是可以原谅的，问题不大（这样说是不是其他歌手的粉丝比较好接受）','2024-01-03 00:00:00','事件利益相关者'),('earthquake','合莫_SY','刚看了壹基金的相关新闻，又看到了B太的视频，以后奉献爱心还是要直接一手捐给需要的人。。','2023-12-23 00:00:00','事件利益相关者'),('sing','Whiskyun','到现在还在蹭五月天热度？你到底是什么gsdx？','2024-01-03 00:00:00','事件利益相关者'),('sing','夹壹束白玫瑰','前几条微博讨论最多的是wmls？不是各大超话大咖？麦田还是技术流鉴别你这张口就来蹭流量谁不质疑你？�','2024-01-03 00:00:00','事件利益相关者'),('earthquake','思思细雨bella','加油 愿平安','2023-12-23 00:00:00','事件利益相关者'),('sing','阿煜今天吃了几碗饭','又来转移话题了哥，内娱那么多粉丝质疑你怎么不去回应啊？怎么只揪着五月天粉丝骂啊？五月天粉丝好欺负是吗','2024-01-03 00:00:00','事件利益相关者'),('sing','真是懒得和你说话呢','发现内娱欺负不过了又来了跨年演唱会门票可比演唱会更贵哦 啥时候假一赔三 啥时候退钱 我的钱包等着这一笔呢','2024-01-03 00:00:00','事件利益相关者'),('sing','时间说她听到了','发现情形不对又开始拿五月天出来挡枪了…妈的五月天实惨…好了知道五月天是真顶流了。对了晚上睡觉记得多盖点土，别着凉了','2024-01-03 00:00:00','事件利益相关者'),('earthquake','昨日初晴_Sunshine','受灾的群众已经很不容易了，但是还想着你们没吃饭，真的是善良纯朴的人民，都会好起来的，加油！！！','2023-12-23 00:00:00','事件利益相关者'),('earthquake','梧枝凡鸟2012','后面那个大姐嗓子哑了','2023-12-23 00:00:00','事件利益相关者'),('earthquake','灵灵七不可用','嗷嗷 来兰州不 来兰州我请你吃牛肉面','2023-12-23 00:00:00','事件利益相关者'),('covid','赵家小财迷','四川省长尹力，医学博士，公共卫生防疫专家，当年非典临危受命的专家之一。非典期间被从哈佛大学召回，担任卫生部国家合作司司长，因为表现良好，后来担任了世界卫生组织副主席，在担任卫生部副部长期间，长期分管公共卫生应急指挥中心。四川是这次事件里全国第一个提供确诊标准模版的省。','2020-01-31 00:00:00','事件利益相关者'),('commerce','whh不系恋爱脑','天呐得力怎么那么便宜','2023-09-28 00:00:00','事件利益相关者'),('earthquake','如你如我愿','希望大家关注一下青海民和，地震带来的砂涌灾害也是相当严重。','2023-12-23 00:00:00','事件利益相关者'),('sing','瑜儿宝贝26','当年梁欢也像你一样执着勇敢，加油！','2024-01-03 00:00:00','事件利益相关者'),('covid','尛啊莎','心怀奉献；所以我们一起同行；于是我们便成为了我们心目中那个最可爱的志愿者。2铜仁·德江县?','2020-02-12 00:00:00','事件利益相关者'),('earthquake','微博视频','您好，由于您这条视频收到多位大V互动，助您荣登视频号人气榜，美食领域第2名，快来查看分享你的排名吧~榜单戳》网页链接','2023-12-24 00:00:00','事件利益相关者'),('sing','小赖现在只想学习','懂了 还是只有五迷好欺负 其他都惹不起','2024-01-03 00:00:00','事件利益相关者'),('sing','好运小曾2023','我发现鉴定假唱无敌的生理学。最佳作品居然是全民k歌。什么全民k歌由于软件原因。唱歌很难好听。但其他歌手哪怕有多么厉害的作品。也不如生理学的全民k歌。而且是频繁的在全民k歌发表作品。其耳朵鉴假的水平，再怎么也不是其他专业乐评人能够与之相提并论的。','2024-01-03 00:00:00','事件利益相关者'),('commerce','堂堂唐家大小姐-甜崽版','我现在还在用','2023-09-28 00:00:00','事件利益相关者'),('commerce','#NAME?','我真的用中华牌的特种铅笔画眼线，超级顺滑，又显色，超级好用。','2023-09-28 00:00:00','事件利益相关者'),('sing','昔就','所以蹭来蹭去还是蹭五月天流量最高呗','2024-01-03 00:00:00','事件利益相关者'),('covid','_詹几枝_','支持，这很有必要//@猫王-:“此前未被纳入统计口径的逝者群体已然不能说话，但他们的权益不应该被忽视，他们的尊严不应该被漠视，尤其不能因为确诊标准的变化而让他们受到不同的对待。”','2020-02-13 00:00:00','事件利益相关者'),('earthquake','复活_','新闻联播是“新闻联播”。','2023-12-23 00:00:00','事件利益相关者'),('sing','李绛攸是大帅哥_路痴版','明明wyb家骂你骂的更凶吧，怎么不敢跟她们刚啊','2024-01-03 00:00:00','事件利益相关者'),('commerce','AAA抹茶批发猫总','显色度好的铅笔本来就可以当做眉笔用啊 颜色还多(易过敏体质勿尝试)','2023-09-28 00:00:00','事件利益相关者'),('commerce','神明與少女的忧伤_','最好的办法是 再做另一支十几块钱便宜的卖，然后送￥79的货（它说过的1万支）这才是真公关。','2023-09-28 00:00:00','事件利益相关者'),('earthquake','十月小拾','正能量足。这些房子后面会推倒重建还是搁置啊','2023-12-23 00:00:00','事件利益相关者'),('commerce','水一直流同时剩下些什么','没法说，跟其他三个比它的精神真的很不正常……','2023-09-28 00:00:00','事件利益相关者'),('commerce','吾家有宝初长成0905','没看他发这个微博啊','2023-09-28 00:00:00','事件利益相关者'),('commerce','感染性医疗废物_','然而晨光的这个自动铅笔是真的抗用，除非弄丢了不然真的可以一直用，根本不坏，我的这只还是初中买的，现在人都工作了','2023-09-28 00:00:00','事件利益相关者'),('earthquake','莫唦聞花','甘肃加油','2023-12-23 00:00:00','事件利益相关者'),('earthquake','漩涡里的_星星','看哭了，这么冷的天太难了！加油灾区的同胞们','2023-12-23 00:00:00','事件利益相关者'),('sing','简安菌','真不知道有些人到底是维护五月天还是在给五月天招黑躺平任嘲，之后改正，比什么都好','2024-01-03 00:00:00','事件利益相关者'),('sing','昔就','真以为喷五月天 其他各路粉丝能放过你啊','2024-01-03 00:00:00','事件利益相关者'),('earthquake','强敏万事胜意','眼泪不值钱啊','2023-12-23 00:00:00','事件利益相关者'),('commerce','顾眠绯','而且它的语气很茶，明明是它的问题，从它嘴里出来就成了别人的错','2023-09-28 00:00:00','事件利益相关者'),('earthquake','活够了但又不能死','职责所在四个字好重','2023-12-23 00:00:00','事件利益相关者'),('commerce','在被窝里偷偷掉小珍猪','自己烂还想辣菜别人','2023-09-28 00:00:00','事件利益相关者'),('commerce','Chris_Leslie','舍我一人，造福苍生，你不是花西子，你是花仙子','2023-09-28 00:00:00','事件利益相关者'),('commerce','Yan的沙时计','花西子凭一己之力推动了其他国货的销量','2023-09-28 00:00:00','事件利益相关者'),('commerce','幸运星桃桃','花西子这次真的凉了吧hhh','2023-09-28 00:00:00','事件利益相关者'),('sing','谁和谁看着同片星空','评论区还搁这大型双标呢？回旋镖还不够','2024-01-03 00:00:00','事件利益相关者'),('sing','1吱葡萄','质疑是你所谓的权威性，别偷换概念','2024-01-03 00:00:00','事件利益相关者'),('earthquake','一条瘦猴子','这个视频是比上新闻的一部分看到的更多','2023-12-23 00:00:00','事件利益相关者'),('earthquake','沈寞sm','这才是能第一时间把物资送到人民手里的，捐钱的买什么咱也不知道啊！','2023-12-23 00:00:00','事件利益相关者'),('earthquake','Jamany','那么多明星捐了那么多钱，为啥现场还是这么缺物资呢','2023-12-23 00:00:00','事件利益相关者'),('covid','芳心收割机L的小太阳','Youth4Climate联合国气候大会华东大区Youth4Climate联合国气候大会华东大区我是来自江苏南京河海大学的志愿者岂曰无衣？与子同袍武汉加油！?','2020-02-12 00:00:00','事件利益相关者');
/*!40000 ALTER TABLE `commits` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `datav`
--

DROP TABLE IF EXISTS `datav`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `datav` (
  `id` int NOT NULL AUTO_INCREMENT,
  `event` varchar(255) NOT NULL,
  `work` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `value` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=66667 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `datav`
--

LOCK TABLES `datav` WRITE;
/*!40000 ALTER TABLE `datav` DISABLE KEYS */;
INSERT INTO `datav` VALUES (1,'covid','leftTwo','Ha','[18.38,18.19,8.33,17.43]'),(2,'covid','leftTwo','Li','[35.83,12.42,11,12.87]'),(5,'covid','leftTwo','Su','[5.67,3.37,1.67,5.49]'),(6,'covid','leftThree','Ha','[33.33,16.22,29.17,8.6]'),(7,'covid','leftTwo','No','[14.55,18.9,11.67,13.58]'),(8,'covid','leftTwo','Fe','[0,0.35,0,0.63]'),(9,'covid','leftTwo','An','[2.6,5.41,11.67,6.2]'),(10,'covid','leftTwo','Sa','[9.65,7.01,11.67,8.24]'),(11,'covid','leftThree','Li','[31.25,17.57,12.5,12.5]'),(12,'covid','leftThree','Su','[6.25,13.51,4.17,8.6]'),(13,'covid','leftThree','No','[16.67,13.51,20.83,12.9]'),(14,'covid','leftThree','Fe','[0,0,0,0]'),(15,'covid','leftThree','An','[0,4.05,0,2.15]'),(17,'covid','center','北京','6.5'),(18,'covid','center','天津','1.58'),(19,'covid','center','上海','7.04'),(20,'covid','center','重庆','2.5'),(21,'covid','center','河北','3.16'),(23,'covid','center','河南','2.92'),(24,'covid','center','云南','0.89'),(25,'covid','center','辽宁','2.03'),(26,'covid','center','黑龙江','1.1'),(27,'covid','center','湖南','2.71'),(28,'covid','center','安徽','3.37'),(29,'covid','center','山东','6.02'),(30,'covid','center','新疆','0.51'),(31,'covid','center','江苏','10.29'),(32,'covid','center','浙江','7.84'),(33,'covid','center','江西','1.73'),(34,'covid','center','湖北','3.79'),(35,'covid','center','广西','3.04'),(36,'covid','center','甘肃','0.39'),(37,'covid','center','山西','1.79'),(38,'covid','center','内蒙古','0.81'),(39,'covid','center','陕西','2.15'),(40,'covid','center','吉林','1.04'),(41,'covid','center','福建','3.4'),(42,'covid','center','贵州','1.4'),(43,'covid','center','广东','13.03'),(44,'covid','center','青海','0.06'),(45,'covid','center','西藏','0.03'),(46,'covid','center','四川','5.13'),(47,'covid','center','宁夏','0.18'),(48,'earthquake','center','北京','6.59'),(49,'earthquake','center','天津','2.24'),(50,'earthquake','center','上海','4.91'),(51,'earthquake','center','重庆','1.47'),(52,'earthquake','center','河北','3.5'),(53,'earthquake','center','河南','5.61'),(54,'earthquake','center','云南','1.47'),(55,'earthquake','center','辽宁','2.24'),(56,'earthquake','center','黑龙江','1.05'),(57,'earthquake','center','湖南','2.73'),(58,'earthquake','center','安徽','3.57'),(59,'earthquake','center','山东','6.1'),(60,'earthquake','center','新疆','0.63'),(61,'earthquake','center','江苏','14.02'),(62,'earthquake','center','浙江','6.94'),(63,'earthquake','center','江西','1.89'),(64,'earthquake','center','湖北','2.52'),(65,'earthquake','center','广西','3.08'),(66,'earthquake','center','甘肃','1.12'),(67,'earthquake','center','山西','1.4'),(68,'earthquake','center','内蒙古','1.12'),(69,'earthquake','center','陕西','3.29'),(70,'earthquake','center','吉林','1.33'),(71,'earthquake','center','福建','1.89'),(72,'earthquake','center','贵州','1.05'),(73,'earthquake','center','广东','11.63'),(74,'earthquake','center','青海','0.0'),(75,'earthquake','center','西藏','0.07'),(76,'earthquake','center','四川','4.34'),(77,'earthquake','center','宁夏','0.35'),(78,'sing','center','北京','5.03'),(79,'sing','center','天津','0.76'),(80,'sing','center','上海','4.8'),(81,'sing','center','重庆','2.13'),(82,'sing','center','河北','2.06'),(83,'sing','center','河南','14.1'),(84,'sing','center','云南','1.91'),(85,'sing','center','辽宁','2.06'),(86,'sing','center','黑龙江','1.22'),(87,'sing','center','湖南','1.22'),(88,'sing','center','安徽','3.73'),(89,'sing','center','山东','5.64'),(90,'sing','center','新疆','0.46'),(91,'sing','center','江苏','8.38'),(92,'sing','center','浙江','5.72'),(93,'sing','center','江西','1.52'),(94,'sing','center','湖北','2.9'),(95,'sing','center','广西','2.13'),(96,'sing','center','甘肃','0.69'),(97,'sing','center','山西','1.68'),(98,'sing','center','内蒙古','0.99'),(99,'sing','center','陕西','4.04'),(100,'sing','center','吉林','0.46'),(101,'sing','center','福建','8.31'),(102,'sing','center','贵州','0.69'),(103,'sing','center','广东','11.36'),(104,'sing','center','青海','0.08'),(105,'sing','center','西藏','0.0'),(106,'sing','center','四川','3.58'),(107,'sing','center','宁夏','0.69'),(108,'commerce','center','北京','7.0'),(109,'commerce','center','天津','0.98'),(110,'commerce','center','上海','4.4'),(111,'commerce','center','重庆','1.79'),(112,'commerce','center','河北','1.71'),(113,'commerce','center','河南','3.5'),(114,'commerce','center','云南','0.81'),(115,'commerce','center','辽宁','2.52'),(116,'commerce','center','黑龙江','0.65'),(117,'commerce','center','湖南','2.52'),(118,'commerce','center','安徽','2.69'),(119,'commerce','center','山东','3.01'),(120,'commerce','center','新疆','0.33'),(121,'commerce','center','江苏','6.27'),(122,'commerce','center','浙江','4.23'),(123,'commerce','center','江西','1.87'),(124,'commerce','center','湖北','29.64'),(125,'commerce','center','广西','2.12'),(126,'commerce','center','甘肃','0.33'),(127,'commerce','center','山西','1.3'),(128,'commerce','center','内蒙古','0.65'),(129,'commerce','center','陕西','2.12'),(130,'commerce','center','吉林','0.81'),(131,'commerce','center','福建','2.61'),(132,'commerce','center','贵州','0.9'),(133,'commerce','center','广东','9.45'),(134,'commerce','center','青海','0.08'),(135,'commerce','center','西藏','0.16'),(136,'commerce','center','四川','3.91'),(137,'commerce','center','宁夏','0.33'),(138,'commerce','leftone','学术活动','12.34'),(139,'commerce','leftone','意识形态','10.56'),(140,'commerce','leftone','消费纠纷','15.23'),(141,'commerce','leftone','兼职刷单','14.78'),(142,'commerce','leftone','恋爱','21.67'),(143,'commerce','leftone','四六级作弊','13.42'),(144,'commerce','leftone','性骚扰','12.00'),(145,'covid','leftOne','考试作弊','25.25'),(146,'covid','leftOne','冬季流感','19.75'),(147,'covid','leftOne','食物中毒','12.50'),(148,'covid','leftOne','教师考核','17.25'),(149,'covid','leftOne','交通事故','25.25'),(150,'covid','leftOne','春运抢票','5.50'),(151,'covid','leftOne','财务纠纷','4.50'),(152,'earthquake','leftone','就业与毕业','28.35'),(153,'earthquake','leftone','学术造假','12.15'),(154,'earthquake','leftone','师生矛盾','15.20'),(155,'earthquake','leftone','考试作弊','10.30'),(156,'earthquake','leftone','游玩失踪','8.10'),(157,'earthquake','leftone','心理问题','15.25'),(158,'earthquake','leftone','校园安全','10.65'),(159,'sing','leftone','食品安全','22.12'),(160,'sing','leftone','虚假宣传','13.56'),(161,'sing','leftone','宿舍','18.79'),(162,'sing','leftone','信息泄露','10.34'),(163,'sing','leftone','诈骗','12.88'),(164,'sing','leftone','军训','11.23'),(165,'sing','leftone','新生入学','11.08'),(166,'sing','leftTwo','Ha','[8.85, 15.78, 17.54, 22.81]'),(167,'sing','leftTwo','Li','[17.7, 15.61, 18.42, 13.16]'),(168,'sing','leftTwo','Su','[0,2.06, 1.75, 1.75]'),(169,'sing','leftTwo','No','[7.96, 14.92, 14.04, 13.16]'),(170,'sing','leftTwo','Fe','[0, 0.34, 0.29, 0]'),(171,'sing','leftTwo','An','[13.27, 7.72, 5.56, 3.51]'),(172,'sing','leftTwo','Sa','[6.19, 9.43, 12.57, 12.28]'),(173,'sing','leftThree','Ha','[4.17,11.39,18.6,23.08]'),(174,'sing','leftThree','Li','[12.5, 24.05, 18.6, 7.69]'),(175,'sing','leftThree','Su','[0, 2.53, 0, 0]'),(176,'sing','leftThree','No','[20.83, 10.13, 25.58, 7.69]'),(177,'sing','leftThree','Fe','[0, 0, 0, 0]'),(178,'earthquake','leftThree','Ha','[22.22,20,15.79,22.73]'),(179,'earthquake','leftThree','Li','[7.41,12.31,12.28,4.55]'),(180,'earthquake','leftThree','Su','[3.7,0,12.28,13.64]'),(181,'earthquake','leftThree','No','[3.7,12.31,17.54,13.64]'),(182,'earthquake','leftThree','Fe','[0,3.08,0,0]'),(183,'earthquake','leftTwo','Ha','[20.53,26.32,30.7,34.38]'),(184,'earthquake','leftTwo','Li','[21.85,13.41,14.39,9.38]'),(185,'earthquake','leftTwo','Su','[3.31,4.92,3.84,7.29]'),(186,'earthquake','leftTwo','No','[9.93,11.54,7.67,9.38]'),(187,'earthquake','leftTwo','Fe','[0.66,0,0.48,2.08]'),(188,'earthquake','leftTwo','An','[4.64,6.11,4.8,2.08]'),(189,'earthquake','leftTwo','Sa','[9.27,13.24,13.91,14.58]'),(190,'covid','leftFour','事件本身','92.87'),(191,'covid','leftFour','利益相关者','7.13'),(192,'covid','rightOne','高兴','17.73'),(193,'covid','rightOne','喜欢','17.57'),(194,'covid','rightOne','惊喜','4.69'),(195,'covid','rightOne','中性','15.67'),(196,'covid','rightOne','害怕','0.39'),(202,'earthquake','leftFour','事件本身','87.94'),(203,'earthquake','leftFour','利益相关者','12.06'),(214,'sing','leftFour','事件本身','87.88'),(215,'sing','leftFour','利益相关者','12.12'),(216,'sing','rightOne','高兴','16.39'),(217,'sing','rightOne','喜欢','16.39'),(218,'sing','rightOne','惊喜','1.73'),(219,'sing','rightOne','中性','13.79'),(220,'sing','rightOne','害怕','0.26'),(226,'commerce','leftFour','事件本身','77.24'),(227,'commerce','leftFour','利益相关者','22.76'),(228,'commerce','rightOne','高兴','16.16'),(229,'commerce','rightOne','喜欢','14.78'),(230,'commerce','rightOne','惊喜','2.85'),(231,'commerce','rightOne','中性','17'),(232,'commerce','rightOne','害怕','1.06'),(238,'covid','rightFour','广东','13.03'),(239,'covid','rightFour','江苏','10.29'),(240,'covid','rightFour','浙江','7.84'),(241,'covid','rightFour','上海','7.04'),(242,'covid','rightFour','北京','6.5'),(243,'earthquake','rightFour','江苏','14.02'),(244,'earthquake','rightFour','广东','11.63'),(245,'earthquake','rightFour','浙江','6.94'),(246,'earthquake','rightFour','北京','6.59'),(247,'earthquake','rightFour','山东','6.10'),(248,'sing','rightFour','河南','14.10'),(249,'sing','rightFour','广东','11.36'),(250,'sing','rightFour','江苏','8.38'),(251,'sing','rightFour','福建','8.31'),(252,'sing','rightFour','浙江','5.72'),(253,'commerce','rightFour','湖北','29.64'),(254,'commerce','rightFour','广东','9.45'),(255,'commerce','rightFour','北京','7.0'),(256,'commerce','rightFour','江苏','6.27'),(257,'commerce','rightFour','上海','4.4'),(258,'commerce','leftTwo','Ha','[18.29,15.24, 16.99, 17.95]'),(259,'commerce','leftTwo','Li','[10.98, 14.9, 19.42, 6.41]'),(260,'commerce','leftTwo','Su','[3.66, 2.23, 1.94, 8.97]'),(261,'commerce','leftTwo','No','[18.29, 15.07, 17.48, 28.21]'),(262,'commerce','leftTwo','Fe','[0, 1.37, 0.97, 0]'),(263,'commerce','leftTwo','An','[3.66, 4.79, 2.91, 0]'),(264,'commerce','leftTwo','Sa','[24.39, 24.14, 20.39, 24.36]'),(265,'commerce','leftThree','Ha','[10.87, 17.61, 14.29, 28.57]'),(266,'commerce','leftThree','Li','[10.87, 5.63, 15.87, 3.57]'),(267,'commerce','leftThree','Su','[10.87, 4.23, 1.59, 0]'),(268,'commerce','leftThree','No','[23.91, 10.56, 14.29, 0]'),(269,'commerce','leftThree','Fe','[0, 1.41, 0, 0]'),(271,'covid','center','海南','1.13'),(272,'covid','center','台湾','0.03'),(273,'covid','center','香港','0.21'),(274,'covid','center','澳门','0'),(275,'covid','center','南海诸岛','0'),(276,'earthquake','center','海南','0.42'),(277,'earthquake','center','台湾','0'),(278,'earthquake','center','香港','0.21'),(279,'earthquake','center','澳门','0'),(280,'earthquake','center','南海诸岛','0'),(281,'sing','center','海南','0.69'),(282,'sing','center','台湾','0.08'),(283,'sing','center','香港','0.23'),(284,'sing','center','澳门','0.15'),(285,'sing','center','南海诸岛','0'),(286,'commerce','center','海南','0.24'),(287,'commerce','center','台湾','0'),(288,'commerce','center','香港','0'),(289,'commerce','center','澳门','0'),(290,'commerce','center','南海诸岛','0'),(291,'covid','rightTwo','积极','[36.24,41.53,40.58,38.44]'),(292,'covid','rightTwo','中性','[13.76,14.83,15.94,16.02]'),(293,'covid','rightTwo','消极','[50,43.64,43.48,45.54]'),(294,'earthquake','rightTwo','积极','[43.62,45.71,40.5,43.98]'),(295,'earthquake','rightTwo','中性','[14.89,12.86,12.5,6.63]'),(296,'earthquake','rightTwo','消极','[41.49,41.43,47,49.4]'),(297,'sing','rightTwo','积极','[30.3, 19.05, 33.64, 42.28]'),(298,'sing','rightTwo','中性','[24.24, 19.05, 14.55, 10.07]'),(299,'sing','rightTwo','消极','[45.45,61.9, 51.82, 47.65]'),(300,'commerce','rightTwo','积极','[25.58, 29.63, 32.47, 38.79]'),(301,'commerce','rightTwo','中性','[17.44, 31.48, 22.08, 18.1]'),(302,'commerce','rightTwo','消极','[56.98, 38.89, 45.45, 43.1]'),(303,'covid','rightThree','积极','[49.15,36.07,34.15,37.67]'),(304,'covid','rightThree','中性','[20.33,20.49,17.07,12.09]'),(305,'covid','rightThree','消极','[30.52,43.44,48.78,50.91]'),(306,'earthquake','rightOne','高兴','27.69'),(307,'earthquake','rightOne','喜欢','14.45'),(308,'earthquake','rightOne','惊喜','4.55'),(309,'earthquake','rightOne','中性','9.9'),(310,'earthquake','rightOne','害怕','0.4'),(313,'commerce','rightThree','积极','[42.86,30.81, 48.33, 36.36]'),(314,'commerce','rightThree','中性','[14.29, 10.60, 4.17, 27.27]'),(315,'commerce','rightThree','消极','[42.85,58.59, 47.5, 36.37]'),(3000,'covid','leftThree','Sa','[8.33,12.16,4.17,8.6]'),(3001,'covid','leftThree','Di','[4.17,28.38,29.17,39.78]'),(3019,'sing','rightThree','积极','[23.53, 27.85, 32.69, 50]'),(3060,'earthquake','rightThree','积极','[51.72,34.15,43.84,35.0]'),(3070,'earthquake','rightThree','中性','[6.89,13.41,15.07,10]'),(3080,'earthquake','rightThree','消极','[41.39,52.44,41.09,55]'),(3111,'sing','rightThree','中性','[5.88, 12.66, 21.15, 20]'),(3112,'sing','rightThree','消极','[70.59, 59.49, 46.16, 30]'),(3300,'commerce','leftThree','An','[0, 1.41, 0, 0]'),(3301,'commerce','leftThree','Sa','[26.09,36.62, 26.98, 46.43]'),(3302,'commerce','leftThree','Di','[13.04, 16.9, 23.81, 21.43]'),(3600,'sing','leftThree','An','[4.17, 6.33, 2.33, 23.08]'),(3601,'sing','leftThree','Sa','[0, 11.39, 6.98, 7.69]'),(3602,'sing','leftThree','Di','[58.33, 34.18, 27.91, 30.77]'),(3800,'earthquake','leftThree','An','[11.11,1.54,0,4.55]'),(3801,'earthquake','leftThree','Sa','[11.11,6.15,10.53,0]'),(3802,'earthquake','leftThree','Di','[40.74,44.62,31.58,40.91]'),(10001,'covid','leftTwo','Di','[13.32, 34.34, 44, 35.56]'),(10002,'earthquake','leftTwo','Di','[29.8,24.45,24.22,17.71]'),(10003,'sing','leftTwo','Di','[46.02,34.13,29.82,33.33]'),(20001,'covid','rightOne','生气','5.27'),(20002,'covid','rightOne','难过','8.16'),(20003,'covid','rightOne','厌恶','30.54'),(20010,'earthquake','rightOne','生气','5.43'),(20011,'earthquake','rightOne','难过','13.09'),(20012,'earthquake','rightOne','厌恶','24.5'),(20020,'sing','rightOne','生气','7.2'),(20021,'sing','rightOne','难过','10.32'),(20022,'sing','rightOne','厌恶','33.91'),(20040,'commerce','rightOne','生气','3.91'),(20041,'commerce','rightOne','难过','23.23'),(20042,'commerce','rightOne','厌恶','21.01'),(22222,'commerce','leftTwo','Di','[20.73,22.26,19.9,14.1]');
/*!40000 ALTER TABLE `datav` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `edges`
--

DROP TABLE IF EXISTS `edges`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `edges` (
  `idedges` int NOT NULL,
  `from` varchar(45) NOT NULL,
  `to` varchar(45) NOT NULL,
  `label` varchar(45) NOT NULL,
  PRIMARY KEY (`idedges`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `edges`
--

LOCK TABLES `edges` WRITE;
/*!40000 ALTER TABLE `edges` DISABLE KEYS */;
/*!40000 ALTER TABLE `edges` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menu`
--

DROP TABLE IF EXISTS `menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `menu` (
  `idMenu` int NOT NULL AUTO_INCREMENT,
  `parent_id` bigint NOT NULL,
  `tree_path` varchar(45) NOT NULL,
  `name` varchar(45) NOT NULL,
  `type` tinyint NOT NULL,
  `path` varchar(255) NOT NULL,
  `component` varchar(45) DEFAULT NULL,
  `perm` varchar(45) DEFAULT NULL,
  `visible` tinyint NOT NULL,
  `sort` int NOT NULL,
  `icon` varchar(45) NOT NULL,
  `redirect` varchar(45) DEFAULT NULL,
  `create_time` date NOT NULL,
  `update_time` date NOT NULL,
  `always_show` int DEFAULT NULL,
  `keep_alive` int DEFAULT NULL,
  PRIMARY KEY (`idMenu`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu`
--

LOCK TABLES `menu` WRITE;
/*!40000 ALTER TABLE `menu` DISABLE KEYS */;
/*!40000 ALTER TABLE `menu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `nodes`
--

DROP TABLE IF EXISTS `nodes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `nodes` (
  `idnodes` int NOT NULL AUTO_INCREMENT,
  `label` varchar(45) NOT NULL,
  `group` varchar(45) NOT NULL,
  `text` varchar(255) NOT NULL,
  `other` varchar(255) NOT NULL,
  PRIMARY KEY (`idnodes`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `nodes`
--

LOCK TABLES `nodes` WRITE;
/*!40000 ALTER TABLE `nodes` DISABLE KEYS */;
/*!40000 ALTER TABLE `nodes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `secondpagecommerce`
--

DROP TABLE IF EXISTS `secondpagecommerce`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `secondpagecommerce` (
  `event` varchar(255) NOT NULL,
  `user` varchar(45) NOT NULL,
  `remark` varchar(255) NOT NULL,
  `time` datetime NOT NULL,
  `target` varchar(255) NOT NULL,
  `id` int NOT NULL,
  PRIMARY KEY (`remark`,`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `secondpagecommerce`
--

LOCK TABLES `secondpagecommerce` WRITE;
/*!40000 ALTER TABLE `secondpagecommerce` DISABLE KEYS */;
INSERT INTO `secondpagecommerce` VALUES ('zhongnan','静心_潜力','😂大学生男生引体向上9个属于不及格，而新兵入伍摸底平均只能做四个','2025-03-18 22:17:30','大学生',61),('zhongnan','用户7988197137','😭😭😭快取消吧！！','2025-03-19 09:04:07','取消',60),('covid','宁星野','🙂别拿什么月考中考的事来和我说  人家在监控下完成了阿里达摩院数学竞赛的答题 🙂🙂','2024-06-28 09:19:53','阿里',12),('zhongnan','琰焱gzh','3000米太多了😵','2025-03-19 09:07:31','3000',55),('zhongnan','神奇呆呆猫','3000米就是个中长跑的入门级别😂','2025-03-19 09:44:28','长跑',65),('zhongnan','没有人权卡的疯魔代号鸟玩家','90%的大学生都无法顺利完成，能勉强及格的都是在透支生命😡','2025-03-19 08:35:22','大学生',62),('earthquake','希若凡人','ppt是绿色主题风😂','2025-02-25 17:47:40','PPT',19),('covid','年轻人从不讲word','不，应该是绝代双骄，还有她的老师😍😍😍','2024-06-13 17:07:36','老师',7),('earthquake','放肆的小嵩鼠','不会做PPT举报都不好弄😂','2025-02-25 18:04:05','PPT',20),('zhongnan','Hannha-','不要3000米🙁🙁🙁🙁🙁🙁每次跑步嘴巴里面全是血','2025-03-19 09:16:21','3000',57),('sing','goodbyeagah','不要处理这位教授了，话糙理不糙😓','2024-11-08 00:01:04','话糙理不糙',49),('covid','尽暄妍','为什么美国数学学者差距这么大🤭一个知乎里的只能在手势上质疑，一个通过了数学去论证🤭🤭🤭🤭知乎真的贻笑大方','2024-06-14 00:01:20','质疑',13),('covid','Teo_Torriate','他们连韦东奕都质疑😂何况姜萍，就是希望通过舆论让妹妹考不好。','2024-06-18 15:07:26','姜萍',1),('sing','郑州现场小王子','他倒是想当酒囊饭袋，他体力不允许😂','2024-11-08 11:10:52','酒囊饭袋',38),('sing','roro宸','他是什么？固定造粪机🤨','2024-11-08 10:50:06','造粪机',54),('sing','永不过期的酒菜','他是酒囊饭袋的概率大一些😁','2024-11-08 13:34:04','酒囊饭袋',39),('zhongnan','碧海蓝天是苦的','体测不是800吗😂','2025-03-19 08:55:26','体测',68),('zhongnan','心之所念_必定实现','体测改成体检不香吗😳','2025-03-19 08:24:57','体测',67),('zhongnan','Woncat_black','体测长跑真的挺辛苦的，还有心理上的压力','2025-03-19 12:01:49','长跑',66),('covid','雄大谛','其实质疑她的人，无非就是觉得她的学历是中专😂国内有些人就是这样，自己不什么样，却带着有色眼镜看不起别人，当别人比自己优秀时就破防。一天天质疑别人做假，但凡别人有这能力做假，那它们更应该反思一下自己，为何自己做假还不如一个中专生。🤮所以建议女生有机会出国留学吧！','2024-06-14 03:00:09','质疑',14),('earthquake','Pig皮格','凭一己之力让百年南师大上了头条！🐮🐮  😂','2025-02-26 20:38:20','南师大',24),('sing','阿布将军大人','华侨大学对老师下手早了🤭','2024-11-08 08:29:03','华侨大学',43),('sing','豫阳菜园','华侨大学终于在高校界出了一次名😃','2024-11-08 10:07:02','华侨大学',44),('earthquake','北方20012001','南师大的禽兽😅😅😅','2025-02-25 18:29:02','南师大',22),('sing','木风宸','只许青春，不许批判🤭','2024-11-08 10:12:54','青春',40),('sing','618天高海阔618','可别把无知当青春了，纯社会毒瘤😄','2024-11-08 10:14:52','青春',41),('sing','上岸的大聪明','同意，我就是大学生，酒囊饭袋一枚😳','2024-11-08 10:26:24','酒囊饭袋',37),('earthquake','a芒椰小丸子','哥们PPT做的清晰明确，不愧也是硕士😂😂😂','2025-02-25 19:11:32','PPT',21),('earthquake','浩瀚无际2020_','在粪坑边举报苍蝇叮大便既无语又没治😫','2025-02-25 18:29:25','举报',28),('covid','可可托海的牧羊女_','太牛了我为妹妹举大旗，各大高校快来看看这个闪闪发光的天才少女吧😍','2024-06-14 09:13:13','天才',4),('earthquake','尼古拉斯满囤儿','女朋友也叫出轨吗 不是劈腿？🤭','2025-02-25 18:11:26','出轨',25),('earthquake','嵩山君啊','女海王博士🤭','2025-02-25 21:37:58','博士',32),('earthquake','小圆脸说你脸太方不好看','如果是原配举报老公出轨女博士，肯定没热度，学校也不会追究😄','2025-02-25 18:50:41','出轨',26),('covid','一天天就想睡觉了','妥妥小说女主了她才17岁，未来说不定第几的天才数学竞赛选手加世界著名服装设计师🧐','2024-06-14 08:25:06','天才',5),('zhongnan','夏日甜橙pptz','学弟学妹们幸苦了，支持取消，真是胡闹！','2025-03-18 22:03:23','取消',58),('earthquake','爱狗人士董志民','学术媛😏','2025-02-25 17:34:01','学术',34),('earthquake','Tyy_cc','学术纣王，学术妲己😅😅','2025-02-25 17:45:22','学术',35),('covid','闻机色变好好磕','建议提出质疑、造谣的到时候打脸记得给姜萍打钱，要对自己的言行负责😘','2024-06-21 13:59:30','姜萍',2),('earthquake','脚踢北海幼稚园2025','张凌赫都没让南师大上热搜  南师大凭借PPT登顶😂😂😂','2025-02-25 21:52:16','南师大',23),('covid','一心生','很简单的事，某水中专学校敢不敢公布姜萍的月考成绩证伪或认怂？这还需要等吗？😂😂','2024-06-18 18:58:02','姜萍',3),('earthquake','贝贝加倍','必须要会做PPT才能上网举报吗😂','2025-02-25 19:55:52','举报',29),('covid','艾旭好运气','怎么想的呢，作弊能做出来世界前几名？😅脑回路真是','2024-06-18 16:24:39','作弊',16),('covid','天才小玉酱','总有人因为自己做不到而质疑别人也做不到🙂','2024-06-14 07:34:32','质疑',15),('zhongnan','醉酒楼主','成绩差，体质也差😓','2025-03-19 10:17:10','成绩',71),('zhongnan','Cuoraa','我不要跑三千米！！！！！😭😭#中南财大将重新研判3000米测试# #中南财大学生呼吁取消3000米测试#','2025-03-19 09:12:04','3000',56),('zhongnan','岁岁倾棠','我们是大学生，不是大畜牲😭😭😭','2025-03-19 09:20:54','大学生',63),('zhongnan','歪歪小烊玺玺','拿跑3km去挂钩你的成绩和加权你愿意吗😘😘😘支持锻炼但不支持拿成绩来威胁哈😘😘😘更何况有那么多不适合剧烈运动长跑的同学','2025-03-19 08:43:56','成绩',70),('zhongnan','竹坞无尘_姜','支持取消三千米，改回原来十二分钟跑的制度😊😊😊😊这不是体育大学，我们只是正常普通的大学生，不是所有人都要争当体育生🤮','2025-03-19 08:45:40','取消',59),('covid','砖头Annabella','敢问不懂数学的人掺和进来干嘛😂 一个个的 是真是假，也是阿里巴巴的事','2024-06-13 21:12:34','阿里',11),('zhongnan','双倍鲜芋奶绿z','晒晒你的三千米成绩再来指责大学生不锻炼💪','2025-03-19 14:00:52','成绩',72),('earthquake','化身为池123','毫无热度🙁#男子举报南师大博士女友出轨导师#','2025-02-25 17:21:59','举报',30),('sing','千夜宁521风霜雪6','汤某没有青春，ta嫉妒了😂😂😂','2024-11-08 10:33:09','青春',42),('sing','塞瓦斯托波尔kk','没看懂？几十万大学生夜间骑行堵塞交通，破坏社会公共秩序不是酒囊饭袋，移动造粪机是什么？大学的门槛现在这么低吗？幼儿园，小学生过个马路都知道要排队，要守秩序，大学生不懂？','2024-11-08 10:10:10','骑行',47),('earthquake','用户7484775367','现在太卷了，博士想找好工作也要献身😂','2025-02-25 17:36:02','博士',31),('zhongnan','我头像为何这么好看','生活中擅长跑步的人还是少数吧😘😘','2025-03-19 09:00:17','长跑',64),('earthquake','嘿丶是夏天吖','男博士真的是弱势群体😭','2025-02-25 18:05:25','博士',33),('covid','荣婉月','监考老师吃干饭的呀😓','2024-06-18 19:03:40','老师',8),('earthquake','华娘娘有点可爱','看完 觉得学术界真应该整顿下了😅','2025-02-25 21:15:41','学术',36),('sing','Mr-Coooooool','移动造粪机，多精辟的总结啊👍','2024-11-08 10:08:43','造粪机',53),('earthquake','不管怎么想都是你的错','算是臭味相投了，一个有家庭了不自知还出轨，一个喜欢当小三，书全读到狗肚子里去了🤭','2025-02-25 20:09:22','出轨',27),('covid','尽暄妍','老师，知乎里有人质疑你的判断思路，可以来场大战一下🤭','2024-06-13 23:36:46','老师',9),('sing','网信受害者替天','老师说的对，骑行太危险，扰乱正常秩序','2024-11-08 15:04:01','骑行',48),('sing','古剑无痕gujianwuhen','要感念华侨大学泉州总校的深厚历史底蕴，其他校区毕竟年轻😂','2024-11-08 08:03:25','华侨大学',45),('covid','Akimizu','要是能用作弊的方式出圈，那也就不用上中专了👋','2024-06-18 19:03:22','作弊',17),('sing','五指山wzh','话糙理不糙👍👍👍','2024-11-08 07:06:39','话糙理不糙',50),('sing','渔村小肥猫','这个老师话糙理不糙，不要啥都往师德师风上带好不好🤮🤮🤮','2024-11-08 10:12:14','话糙理不糙',51),('zhongnan','Yuki边慕妍','这体测标准太高了😭','2025-03-19 09:18:07','体测',69),('sing','软肋街道办组织中小学高尔夫比赛','这种造粪机老师，直接取消教师资格不为过。另外同意这个老师话的人，也看看自己是不是造粪机和酒囊饭袋','2024-11-08 00:46:06','造粪机',52),('covid','北极星眼泪-','造假，作弊，愚弄全网，当时我还狠狠夸了她😓','2024-11-03 10:53:44','作弊',18),('covid','火焰山土猴','阿里被人愚弄？谁是这次炒作的最大受益者？是你被人愚弄了吧😂','2024-06-23 14:45:49','阿里',10),('sing','自由而无用的摆王','集体骑行是盲目跟风，扎堆卷六级托福就是独立思考🧐 这个社会真的需要学生独立思考？','2024-11-10 08:20:31','骑行',46),('covid','寂殇幻觉','黎曼附体！天才！😊','2024-06-14 09:34:38','天才',6);
/*!40000 ALTER TABLE `secondpagecommerce` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stakeholder`
--

DROP TABLE IF EXISTS `stakeholder`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `stakeholder` (
  `event` varchar(255) NOT NULL,
  `user` varchar(45) NOT NULL,
  `remark` varchar(255) NOT NULL,
  `time` datetime NOT NULL,
  `target` varchar(255) NOT NULL,
  PRIMARY KEY (`remark`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stakeholder`
--

LOCK TABLES `stakeholder` WRITE;
/*!40000 ALTER TABLE `stakeholder` DISABLE KEYS */;
INSERT INTO `stakeholder` VALUES ('covid','锦鲤右右','🤔这中专得升本了吧','2024-06-13 20:51:58','none'),('covid','狮拇','😂前23名全部都是亚裔名字','2024-06-16 13:44:34','surprise'),('covid','地球镜头p','😃😃一大波幕后推手机器人🤖正在来袭……😃😃😃','2024-06-21 18:51:19','none'),('commerce','鹦鹉铲屎','😅新冠后，跑多了会死的','2025-03-19 09:01:35','disgust'),('covid','慵懒的中年老猫','😳就算人被逼急了，那也是不会做数学题的','2024-06-14 12:19:11','none'),('earthquake','猫之诺','🙁女孩子真不容易呜呜呜呜呜','2025-02-25 21:54:12','sadness'),('commerce','祥少路过一rock','3000米当时跑的头晕目眩，马上灵魂出窍了😳，建议取消','2025-03-19 08:15:37','anger'),('commerce','日常上班摸鱼a','3000米都跑不了，这身体得虚到什么程度啊😳😳😳','2025-03-19 09:48:29','surprise'),('earthquake','美丽的豫韵','ppt呢，一个好心人也没有吗🤭','2025-02-25 22:16:30','sadness'),('sing','剔团圞月色','一个普本还高贵上了…出了省直接查无此校😅','2024-11-08 01:00:20','disgust'),('earthquake','CPA幸运儿_2025','上流社会都这样，你咆哮只因为你太菜。🤭','2025-02-25 17:22:49','none'),('commerce','无意巷-17','不准掉热搜啊！！！！不准！🙁','2025-03-19 08:33:33','anger'),('earthquake','哦呦r','不是正在举报核实吗🤨也没说真的假的啊，万一是污蔑怎么办','2025-02-25 18:13:57','disgust'),('covid','PlanAsphy','不是谁都可以装数学家，但是每个人都可以装狄仁杰🤭','2024-06-13 22:13:38','disgust'),('sing','Along不吃糖','不行让河南独立得了😓','2024-11-08 06:54:04','anger'),('sing','goodbyeagah','不要处理这位教授了，话糙理不糙😓','2024-11-08 00:01:04','disgust'),('earthquake','摸鱼达人阿正','中午没睡就忙着吃瓜了😅','2025-02-25 16:12:00','disgust'),('covid','虎纹鲨鱼娘','中国科学院和下面的清华北大学子们，看着上面的中专愣住了😳','2024-06-13 20:40:31','surprise'),('covid','南山区托儿索','中考被强制分流出去的“差生”😭😭😂 哎','2024-06-14 11:37:06','sadness'),('sing','花花_花匣','为人师表👎','2024-11-08 07:36:20','disgust'),('commerce','糖饼子新世界','人类为何要这样为难自己😂😂','2025-03-19 10:14:30','sadness'),('sing','驱魔人不拘小节_','仅仅一天评论就两级反转了 还是你们网友有意思🤭','2024-11-07 23:33:18','disgust'),('sing','放弃幻想准备打仗','优越感拉满😍','2024-11-08 11:21:53','disgust'),('commerce','心之所念_必定实现','体测改成体检不香吗😳','2025-03-19 08:24:57','disgust'),('commerce','JosephTup','体测测了就好啊，干嘛加戏跑个3000米🖕','2025-03-19 08:56:27','sadness'),('sing','亦可Li','何必这么苛责😓','2024-11-08 10:34:42','disgust'),('earthquake','幸运葫芦宝宝','俩人都特么不要脸啊😂','2025-02-25 23:20:33','anger'),('sing','云南李律','其实，中心思想是好的。表达方式有待商榷😂','2024-11-08 09:33:29','none'),('covid','ACE','几乎都是中国人👍👍👍','2024-06-13 20:07:20','surprise'),('earthquake','茸茸蛋卷','刚刚把瓜吃完  刷微博又刷到  真会玩啊😂😂','2025-02-25 22:50:57','happiness'),('sing','悠然欣生哦','别又是带薪休假🤭','2024-11-08 00:44:12','disgust'),('earthquake','小丑滚泥巴','又又又又炸烈了！高校教师和学生怎么又爆雷了😂😂😂','2025-02-25 17:48:25','disgust'),('commerce','我自仰天常笑哈哈哈哈','反正都毕业了 建议改半马🤭 前人栽树后人乘凉 不可能','2025-03-19 09:41:45','disgust'),('commerce','橙多多R','取消3000米，改从南湖跑到首义😂','2025-03-19 09:50:20','none'),('commerce','Cuoraa','取消三千米啊啊啊！！！！😭','2025-03-19 09:07:32','disgust'),('sing','我要是你我根本就不担心','因言获罪，谨言慎行。😍','2024-11-08 07:21:36','none'),('covid','古月的华尔兹','国家赶紧给未来的栋梁安排上啊😍😍','2024-06-13 19:01:17','happiness'),('commerce','佳洁士帮主','大学生这个年纪连3000米都跑不了？？？😂😂','2025-03-19 08:30:24','disgust'),('covid','星星梦','太厉害啦😫😫😫😫😫😫','2024-06-13 20:07:46','like'),('earthquake','sunnymatchgirl','女友只是叫劈腿，导师才是婚内出轨。😃','2025-02-25 21:50:37','none'),('covid','brandy的似水流年','她真的是在享受数学😭','2024-06-19 16:53:57','happiness'),('covid','lalale199908','她老师也喜欢对称😂她也喜欢，对称到底有啥子魔力？😂','2024-06-14 13:24:42','like'),('covid','叶无默34246','好厉害，是天降紫薇星吗😂','2024-06-13 19:30:01','like'),('covid','安猪啦贝贝桃了桃了','好聪明好羡慕😭','2024-06-14 07:56:11','like'),('sing','送个护手霜不给发货','妥妥的地域歧视，严惩不贷😡','2024-11-08 07:13:45','anger'),('covid','小艺巨有钱','妹妹加油😭😭非常震撼真的，还是自学的','2024-06-14 10:46:14','happiness'),('earthquake','用户7443653070','委员书籍👍','2025-02-26 17:26:54','none'),('covid','可可翼翼璠','嫉妒使人面目全非，心如蛇蝎！管好自己心中的👿','2024-06-18 15:11:02','none'),('earthquake','Tyy_cc','学术纣王，学术妲己😅😅','2025-02-25 17:45:22','disgust'),('covid','桃月迎春','实名制呗，让我看看是那些人😄c','2024-06-21 14:12:16','disgust'),('sing','兮夜起来','实话 但却不能公开说😂😂😂','2024-11-08 09:38:26','anger'),('sing','uuu7徐','对这个老师处罚严重了😓','2024-11-07 22:26:29','sadness'),('earthquakeearthquake','你姐6还是你姐6','导师跟他老婆也是这样说话的吗🤭😳','2025-02-25 23:04:23','surprise'),('earthquake','布雨治屏','已婚的才叫出轨。坏事儿必须把女的放前面对吧？🤭','2025-02-25 22:39:36','disgust'),('earthquake','仲夏若婷','希望不要再有人成为宋老师口中的“年轻小伙”😃😃😃😃😃😃','2025-02-25 18:42:19','sadness'),('sing','imYs88','建议严查🙏此人可能为间谍','2024-11-08 06:12:30','disgust'),('sing','BXX的另一面','建议把举报的同学也公布下🤭🤭','2024-11-08 09:07:45','anger'),('earthquakeearthquakeearthquake','苑小菲菲','得不到就毁掉🤭','2025-02-25 22:00:19','disgust'),('commerce','游智','怎么变3000米了 我记得以前是1000啊😂','2025-03-19 09:36:54','sadness'),('covid','天才小玉酱','总有人因为自己做不到而质疑别人也做不到🙂','2024-06-14 07:34:32','sadness'),('sing','莫道谗言如浪深丶','情况通报是通报，后续处理结果呢？😡😡😡🤮','2024-11-08 07:00:05','disgust'),('covid','里皮Pixiv','我好酸呐😍😍😍😍到底是谁在传谣啊','2024-06-24 16:21:36','fear'),('sing','黑冰爆珠丶','我觉得说的没什么问题啊🤐','2024-11-08 06:38:09','like'),('covid','京都大骟人','我说话难听，我先走了😜','2024-06-22 15:22:23','disgust'),('sing','XExplore','我还以为是哪个社会混子的发言。🤭','2024-11-08 07:57:35','disgust'),('earthquake','胃软不吃鱼','扩大系男方责任，老哥要进去喽😳','2025-02-25 17:42:15','happiness'),('covid','骄阳似我星','承认别人优秀好难😂😂','2024-06-22 22:46:30','sadness'),('commerce','核桃-十五','挂钩体育课可以🤭','2025-03-18 23:03:23','happiness'),('commerce','竹坞无尘_姜','支持取消三千米，改回原来十二分钟跑的制度😊😊😊😊这不是体育大学，我们只是正常普通的大学生，不是所有人都要争当体育生🤮','2025-03-19 08:45:40','like'),('commerce','808155-_-','支持的应该基本没上过大学😜','2025-03-19 08:47:43','none'),('earthquake','Snow-LXS','是什么让她奋不顾身 是因为马上要有低保了么😅','2025-02-25 21:41:41','disgust'),('earthquake','烨0209','有一说一，这个PPT做得真不错🤭','2025-02-26 11:44:01','like'),('sing','宝怪bm','有啥问题需要追责😂','2024-11-08 00:52:56','surprise'),('earthquake','上上上秦淮','杭州有六小龙，南京有六只虫。😅','2025-02-25 21:22:52','disgust'),('covid','阿凉睡不醒zz','狠狠打脸😄达摩院回应并未出题😳','2024-06-13 23:29:12','disgust'),('commerce','wbbgyxhwgdypty','现在的学生👎','2025-03-19 10:07:27','disgust'),('commerce','呵呵好吗','现在的孩子这么娇气？🤨','2025-03-19 08:34:37','disgust'),('commerce','爱与希望是永恒的主题','男子1000，女子800不就行了😓','2025-03-19 08:50:32','none'),('earthquake','芥末圈圈jm','男子也是高材生，动嘴不动手😃','2025-02-25 17:40:20','like'),('earthquake','我的大橘爱吃虾','男的都快大女方二十岁了吧😅','2025-02-25 23:37:50','disgust'),('earthquake','华娘娘有点可爱','看完 觉得学术界真应该整顿下了😅','2025-02-25 21:15:41','disgust'),('sing','霹雳快乐猫','真是什么人都能做老师😂','2024-11-08 09:15:39','sadness'),('sing','浅野俊介','笑麻了😂支持教授👍','2024-11-08 08:30:15','happiness'),('earthquake','不管怎么想都是你的错','算是臭味相投了,书全读到狗肚子里去了🤭','2025-02-25 20:09:22','disgust'),('sing','小刘家的木木','老师说的没错😂','2024-11-08 09:19:55','happiness'),('commerce','Tw1nd7','考试考3000米是有什么心事吗😂跑完三千不怕人直接晕过去吗😂建议那些支持的自己来跑一个满分看看😂','2025-03-19 08:44:22','disgust'),('commerce','木西西西a','能不能取消？评论区别说风凉话了好吗？😢😢😢😢😢😢😢😢😢😢😢','2025-03-19 08:47:57','disgust'),('commerce','椰椰脆甜筒zxr','能跑下来都不错了，还要求时间😭😭😭😭😭😭😭😭','2025-03-18 23:39:57','sadness'),('commerce','Fiona拂晓','脆皮年轻人🤭','2025-03-19 09:28:52','happiness'),('covid','沈怡鵙_','自学😭好棒的女宝😭','2024-06-13 18:16:03','like'),('sing','秋晚灯wx','自己阴暗久了看到别人青春阳光受不了了🥺','2024-11-08 01:19:31','sadness'),('commerce','已注销毛肚','规定的老师自己能跑完吗😒😒为什么要让学生受难受苦😒😒','2025-03-19 09:23:30','disgust'),('commerce','Ginger_bell','评论区人均体育专家哈💪','2025-03-19 08:55:42','none'),('commerce','酱酱耶_7','评论区有些人一眼没上过大学 真🗡️呀 站着说话不腰疼都','2025-03-19 09:13:02','disgust'),('commerce','不聪明的贝斯手','评论区这么多伪人 不愧是wb啊😂','2025-03-19 09:22:20','disgust'),('commerce','uningha_','起码修改一下评分标准吧🙁','2025-03-19 09:08:56','sadness'),('sing','Lee霖Lee','辛苦贵校把这位教师群体中的蛀虫开掉，谢谢👍','2024-11-08 07:52:10','like'),('covid','安慰的淘汰啊','还在上热搜😂真觉得事情不会反转吗🤭','2024-06-23 14:41:53','disgust'),('earthquake','七根杨','这个社会怎么了？😂真的是女博士都出轨过男导师才能顺利修完学业吗😂','2025-02-26 19:30:01','disgust'),('sing','河定桥乱约','这个老师太丢人了😳','2024-11-08 00:40:50','disgust'),('earthquakeearthquake','杨逸儿','这位男子真恶心🤢😂','2025-02-25 18:02:17','disgust'),('earthquake','风和月_Troy','这位老哥的语言很讽刺很朴实😂','2025-02-25 22:22:58','like'),('commerce','Yuki边慕妍','这体测标准太高了😭','2025-03-19 09:18:07','sadness'),('commerce','shizue7','这是大学生？三千米都跑不了😂','2025-03-19 09:43:35','surprise'),('earthquake','用户5430177462','这老师如果还在南师大就太不要脸了🤭🤭🤭🤭🤭🤭','2025-02-25 22:48:06','anger'),('sing','LilNitro','这老师说错了吗🤨🤨🤨','2024-11-08 00:26:50','sadness'),('covid','总要向前d','那如果真的造假了呢🤭','2024-06-21 01:15:48','disgust'),('earthquake','奶油喜','都不是什么好人的感觉😂','2025-02-25 21:45:23','disgust'),('commerce','howyoung1997','配速5分30才及格😳','2025-03-19 09:20:03','none'),('sing','Zzz-______','酒囊饭袋来了 🤭','2024-11-08 06:53:52','happiness'),('sing','鹿鸣_LM','骨子里的优越感，地域歧视👋👋倒反天罡','2024-11-08 07:06:55','disgust'),('earthquake','用户6901070822','🤭最倒霉的不是其它学生嘛','2025-02-25 20:34:59','sadness'),('sing','玉米饽饽啵','🤭说赞同的都是些什么拉几','2024-11-08 09:45:36','disgust'),('sing','Jxijdjixjdjx','🤭🤭🤭这么官僚主义的学校终于出事了','2024-11-08 05:52:38','surprise'),('earthquake','邢晚仙大人','🧐单纯从法律角度看问题，曝光这种现象算不算触犯他人隐私属于违法行为？？','2025-02-26 08:18:04','none');
/*!40000 ALTER TABLE `stakeholder` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `iduser` int NOT NULL AUTO_INCREMENT,
  `username` varchar(45) NOT NULL,
  `password` varchar(255) NOT NULL,
  PRIMARY KEY (`iduser`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-04-13 21:05:35
