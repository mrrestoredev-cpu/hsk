/* Dữ liệu bài học.
   words:    [chữ Hán, pinyin, nghĩa, âm Hán Việt]
   dialogue: [người nói, chữ Hán, pinyin, nghĩa]
   grammar:  { t: tiêu đề, d: giải thích, ex: [[chữ Hán, pinyin, nghĩa]] }
   order:    câu dùng cho bài sắp xếp từ: [các từ cách nhau bằng dấu cách, pinyin, nghĩa] */
const LESSONS = [
  {
    title: "Chào hỏi", zh: "你好", goal: "Chào, cảm ơn, xin lỗi và tạm biệt.",
    words: [
      ["你", "nǐ", "bạn, anh, chị", "nhĩ"],
      ["您", "nín", "ngài, ông, bà (kính trọng)", ""],
      ["好", "hǎo", "tốt, khỏe", "hảo"],
      ["你好", "nǐ hǎo", "xin chào", "nhĩ hảo"],
      ["你们", "nǐmen", "các bạn", "nhĩ môn"],
      ["早上好", "zǎoshang hǎo", "chào buổi sáng", "tảo thượng hảo"],
      ["谢谢", "xièxie", "cảm ơn", "tạ tạ"],
      ["不客气", "bú kèqi", "đừng khách sáo", "bất khách khí"],
      ["对不起", "duìbuqǐ", "xin lỗi", "đối bất khởi"],
      ["没关系", "méi guānxi", "không sao đâu", "một quan hệ"],
      ["再见", "zàijiàn", "tạm biệt", "tái kiến"]
    ],
    dialogue: [
      ["A", "你好！", "Nǐ hǎo!", "Xin chào!"],
      ["B", "您好！", "Nín hǎo!", "Chào ông ạ!"],
      ["A", "谢谢你！", "Xièxie nǐ!", "Cảm ơn bạn!"],
      ["B", "不客气。", "Bú kèqi.", "Đừng khách sáo."],
      ["A", "再见！", "Zàijiàn!", "Tạm biệt!"]
    ],
    grammar: [
      { t: "Hai thanh 3 đi liền nhau", d: "Khi hai âm tiết thanh 3 đứng cạnh nhau, âm đầu đọc thành thanh 2. Viết pinyin vẫn giữ nguyên: viết nǐ hǎo, đọc “ní hǎo”.", ex: [["你好", "nǐ hǎo", "xin chào"]] },
      { t: "您 lịch sự hơn 你", d: "Dùng 您 với người lớn tuổi, cấp trên hoặc khách hàng. Dùng 你 với bạn bè và người ngang hàng.", ex: [["您好！", "Nín hǎo!", "Kính chào ông/bà!"]] },
      { t: "们 tạo số nhiều cho người", d: "Thêm 们 (men) sau đại từ chỉ người: 你 → 你们, 我 → 我们, 他 → 他们.", ex: [["你们好！", "Nǐmen hǎo!", "Chào các bạn!"]] }
    ],
    order: []
  },
  {
    title: "Giới thiệu bản thân", zh: "我叫…", goal: "Nói tên, quốc tịch, nghề nghiệp và hỏi lại người khác.",
    words: [
      ["我", "wǒ", "tôi", "ngã"],
      ["他", "tā", "anh ấy, ông ấy", "tha"],
      ["她", "tā", "cô ấy, bà ấy", "tha"],
      ["是", "shì", "là", "thị"],
      ["叫", "jiào", "tên là, gọi", "khiếu"],
      ["什么", "shénme", "cái gì", "thập ma"],
      ["名字", "míngzi", "tên", "danh tự"],
      ["人", "rén", "người", "nhân"],
      ["越南", "Yuènán", "Việt Nam", "Việt Nam"],
      ["中国", "Zhōngguó", "Trung Quốc", "Trung Quốc"],
      ["学生", "xuésheng", "học sinh, sinh viên", "học sinh"],
      ["老师", "lǎoshī", "thầy giáo, cô giáo", "lão sư"],
      ["不", "bù", "không", "bất"],
      ["吗", "ma", "… không? (từ để hỏi)", ""],
      ["认识", "rènshi", "quen biết", "nhận thức"],
      ["高兴", "gāoxìng", "vui mừng", "cao hứng"]
    ],
    dialogue: [
      ["A", "你好！你叫什么名字？", "Nǐ hǎo! Nǐ jiào shénme míngzi?", "Chào bạn! Bạn tên là gì?"],
      ["B", "我叫阿明。你呢？", "Wǒ jiào Ā Míng. Nǐ ne?", "Mình tên là Minh. Còn bạn?"],
      ["A", "我叫王丽。你是中国人吗？", "Wǒ jiào Wáng Lì. Nǐ shì Zhōngguó rén ma?", "Mình là Vương Lệ. Bạn là người Trung Quốc à?"],
      ["B", "不是，我是越南人。", "Bú shì, wǒ shì Yuènán rén.", "Không, mình là người Việt Nam."],
      ["A", "认识你很高兴！", "Rènshi nǐ hěn gāoxìng!", "Rất vui được quen bạn!"]
    ],
    grammar: [
      { t: "A 是 B: A là B", d: "是 nối hai danh từ, giống “là”. Phủ định thêm 不 phía trước.", ex: [["我是学生。", "Wǒ shì xuésheng.", "Tôi là học sinh."], ["他不是老师。", "Tā bú shì lǎoshī.", "Anh ấy không phải là giáo viên."]] },
      { t: "Hỏi có/không bằng 吗", d: "Giữ nguyên câu kể, thêm 吗 vào cuối là thành câu hỏi.", ex: [["你是老师吗？", "Nǐ shì lǎoshī ma?", "Bạn là giáo viên phải không?"]] },
      { t: "不 đổi thanh", d: "不 vốn đọc bù. Trước một âm tiết thanh 4, nó đổi thành bú.", ex: [["不是", "bú shì", "không phải"], ["不好", "bù hǎo", "không tốt"]] }
    ],
    order: [
      ["我 是 越南 人", "Wǒ shì Yuènán rén", "Tôi là người Việt Nam"],
      ["你 叫 什么 名字", "Nǐ jiào shénme míngzi", "Bạn tên là gì"],
      ["他 不 是 老师", "Tā bú shì lǎoshī", "Anh ấy không phải là giáo viên"]
    ]
  },
  {
    title: "Số đếm và tuổi", zh: "一二三", goal: "Đếm từ 0 đến 99, hỏi và nói tuổi.",
    words: [
      ["零", "líng", "số 0", "linh"], ["一", "yī", "số 1", "nhất"], ["二", "èr", "số 2", "nhị"],
      ["三", "sān", "số 3", "tam"], ["四", "sì", "số 4", "tứ"], ["五", "wǔ", "số 5", "ngũ"],
      ["六", "liù", "số 6", "lục"], ["七", "qī", "số 7", "thất"], ["八", "bā", "số 8", "bát"],
      ["九", "jiǔ", "số 9", "cửu"], ["十", "shí", "số 10", "thập"],
      ["两", "liǎng", "hai (khi đếm đồ vật)", "lưỡng"],
      ["几", "jǐ", "mấy (dưới 10)", "kỷ"],
      ["个", "gè", "cái, người (lượng từ chung)", "cá"],
      ["岁", "suì", "tuổi", "tuế"]
    ],
    dialogue: [
      ["A", "你几岁？", "Nǐ jǐ suì?", "Cháu mấy tuổi?"],
      ["B", "我八岁。", "Wǒ bā suì.", "Cháu 8 tuổi."],
      ["A", "你哥哥多大？", "Nǐ gēge duō dà?", "Anh trai cháu bao nhiêu tuổi?"],
      ["B", "他二十一岁。", "Tā èrshíyī suì.", "Anh ấy 21 tuổi."]
    ],
    grammar: [
      { t: "Ghép số đến 99", d: "Hàng chục + 十 + hàng đơn vị, y như “hai mươi mốt”. 11 là 十一, 20 là 二十, 35 là 三十五.", ex: [["十二", "shí'èr", "12"], ["四十六", "sìshíliù", "46"], ["九十九", "jiǔshíjiǔ", "99"]] },
      { t: "Số + lượng từ + danh từ", d: "Giữa số và danh từ phải có lượng từ, giống “hai con mèo”. 个 là lượng từ dùng được nhiều nhất.", ex: [["三个学生", "sān ge xuésheng", "ba học sinh"]] },
      { t: "二 hay 两?", d: "Đọc số thì dùng 二. Đứng trước lượng từ thì dùng 两.", ex: [["两个人", "liǎng ge rén", "hai người"]] }
    ],
    order: [
      ["我 二十 岁", "Wǒ èrshí suì", "Tôi 20 tuổi"],
      ["他 是 三 个 学生 的 老师", "Tā shì sān ge xuésheng de lǎoshī", "Anh ấy là thầy của ba học sinh"]
    ]
  },
  {
    title: "Gia đình", zh: "我的家", goal: "Kể về người thân, nói “có” và “không có”.",
    words: [
      ["家", "jiā", "nhà, gia đình", "gia"],
      ["爸爸", "bàba", "bố", ""],
      ["妈妈", "māma", "mẹ", "ma ma"],
      ["哥哥", "gēge", "anh trai", "ca ca"],
      ["姐姐", "jiějie", "chị gái", "tỷ tỷ"],
      ["弟弟", "dìdi", "em trai", "đệ đệ"],
      ["妹妹", "mèimei", "em gái", "muội muội"],
      ["儿子", "érzi", "con trai", "nhi tử"],
      ["女儿", "nǚ'ér", "con gái", "nữ nhi"],
      ["朋友", "péngyou", "bạn bè", "bằng hữu"],
      ["有", "yǒu", "có", "hữu"],
      ["没有", "méiyǒu", "không có", "một hữu"],
      ["的", "de", "của", "đích"],
      ["谁", "shéi", "ai", "thùy"],
      ["爱", "ài", "yêu", "ái"]
    ],
    dialogue: [
      ["A", "你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"],
      ["B", "我家有四口人。", "Wǒ jiā yǒu sì kǒu rén.", "Nhà mình có bốn người."],
      ["A", "她是谁？", "Tā shì shéi?", "Cô ấy là ai?"],
      ["B", "她是我姐姐。", "Tā shì wǒ jiějie.", "Chị ấy là chị gái mình."],
      ["A", "你有弟弟吗？", "Nǐ yǒu dìdi ma?", "Bạn có em trai không?"],
      ["B", "我没有弟弟。", "Wǒ méiyǒu dìdi.", "Mình không có em trai."]
    ],
    grammar: [
      { t: "有 và 没有", d: "“Có” là 有. Phủ định luôn là 没有, không bao giờ nói 不有.", ex: [["我有一个妹妹。", "Wǒ yǒu yí ge mèimei.", "Tôi có một em gái."], ["他没有儿子。", "Tā méiyǒu érzi.", "Anh ấy không có con trai."]] },
      { t: "的: của, nhưng ngược thứ tự", d: "Tiếng Việt nói “bạn của tôi”, tiếng Trung nói “tôi 的 bạn”: người sở hữu đứng trước. Với người thân thường bỏ 的.", ex: [["老师的名字", "lǎoshī de míngzi", "tên của thầy giáo"], ["我妈妈", "wǒ māma", "mẹ tôi"]] }
    ],
    order: [
      ["我 有 两 个 妹妹", "Wǒ yǒu liǎng ge mèimei", "Tôi có hai em gái"],
      ["她 没有 哥哥", "Tā méiyǒu gēge", "Cô ấy không có anh trai"],
      ["她 是 我 的 朋友", "Tā shì wǒ de péngyou", "Cô ấy là bạn của tôi"]
    ]
  },
  {
    title: "Ngày và giờ", zh: "几点了", goal: "Hỏi giờ, nói ngày tháng và thứ trong tuần.",
    words: [
      ["今天", "jīntiān", "hôm nay", "kim thiên"],
      ["明天", "míngtiān", "ngày mai", "minh thiên"],
      ["昨天", "zuótiān", "hôm qua", "tạc thiên"],
      ["现在", "xiànzài", "bây giờ", "hiện tại"],
      ["点", "diǎn", "giờ (trên đồng hồ)", "điểm"],
      ["分", "fēn", "phút", "phân"],
      ["半", "bàn", "nửa, rưỡi", "bán"],
      ["年", "nián", "năm", "niên"],
      ["月", "yuè", "tháng", "nguyệt"],
      ["号", "hào", "ngày (trong tháng)", "hiệu"],
      ["星期", "xīngqī", "tuần, thứ", "tinh kỳ"],
      ["上午", "shàngwǔ", "buổi sáng", "thượng ngọ"],
      ["下午", "xiàwǔ", "buổi chiều", "hạ ngọ"],
      ["晚上", "wǎnshang", "buổi tối", "vãn thượng"]
    ],
    dialogue: [
      ["A", "现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ mấy giờ?"],
      ["B", "现在三点半。", "Xiànzài sān diǎn bàn.", "Bây giờ là 3 giờ rưỡi."],
      ["A", "今天几号？", "Jīntiān jǐ hào?", "Hôm nay ngày mấy?"],
      ["B", "今天五月八号，星期五。", "Jīntiān wǔ yuè bā hào, xīngqīwǔ.", "Hôm nay mùng 8 tháng 5, thứ Sáu."]
    ],
    grammar: [
      { t: "Từ lớn đến nhỏ", d: "Thời gian đi từ đơn vị lớn đến nhỏ, ngược với tiếng Việt: năm → tháng → ngày → buổi → giờ.", ex: [["五月八号上午九点", "wǔ yuè bā hào shàngwǔ jiǔ diǎn", "9 giờ sáng mùng 8 tháng 5"]] },
      { t: "Thứ trong tuần lệch một số", d: "星期一 (tuần + 1) là thứ Hai, 星期二 là thứ Ba… 星期六 là thứ Bảy. Chủ nhật là 星期天.", ex: [["星期一", "xīngqīyī", "thứ Hai"], ["星期天", "xīngqītiān", "Chủ nhật"]] }
    ],
    order: [
      ["现在 下午 两 点 半", "Xiànzài xiàwǔ liǎng diǎn bàn", "Bây giờ là 2 giờ rưỡi chiều"],
      ["今天 五 月 八 号", "Jīntiān wǔ yuè bā hào", "Hôm nay là mùng 8 tháng 5"]
    ]
  },
  {
    title: "Ăn uống", zh: "吃什么", goal: "Gọi món, nói mình muốn ăn và uống gì.",
    words: [
      ["吃", "chī", "ăn", "cật"],
      ["喝", "hē", "uống", "hát"],
      ["水", "shuǐ", "nước", "thủy"],
      ["茶", "chá", "trà", "trà"],
      ["咖啡", "kāfēi", "cà phê", ""],
      ["米饭", "mǐfàn", "cơm", "mễ phạn"],
      ["面条", "miàntiáo", "mì sợi", "miến điều"],
      ["菜", "cài", "món ăn, rau", "thái"],
      ["水果", "shuǐguǒ", "hoa quả", "thủy quả"],
      ["苹果", "píngguǒ", "quả táo", "bình quả"],
      ["想", "xiǎng", "muốn, nhớ", "tưởng"],
      ["要", "yào", "cần, muốn lấy", "yếu"],
      ["和", "hé", "và, với", "hòa"],
      ["好吃", "hǎochī", "ngon", "hảo cật"],
      ["饭馆", "fànguǎn", "quán ăn", "phạn quán"]
    ],
    dialogue: [
      ["A", "你想吃什么？", "Nǐ xiǎng chī shénme?", "Bạn muốn ăn gì?"],
      ["B", "我想吃面条。", "Wǒ xiǎng chī miàntiáo.", "Mình muốn ăn mì."],
      ["A", "你喝茶吗？", "Nǐ hē chá ma?", "Bạn uống trà không?"],
      ["B", "不，我要一杯咖啡。", "Bù, wǒ yào yì bēi kāfēi.", "Không, cho mình một cốc cà phê."],
      ["A", "这个菜很好吃！", "Zhège cài hěn hǎochī!", "Món này ngon lắm!"]
    ],
    grammar: [
      { t: "想 + động từ: muốn làm gì", d: "Đặt 想 trước động từ, giống hệt “muốn ăn”. Khi gọi món, dùng 要 nghe dứt khoát hơn.", ex: [["我想喝水。", "Wǒ xiǎng hē shuǐ.", "Tôi muốn uống nước."], ["我要两个苹果。", "Wǒ yào liǎng ge píngguǒ.", "Tôi lấy hai quả táo."]] },
      { t: "Từ để hỏi đứng nguyên chỗ", d: "什么 nằm đúng vị trí của câu trả lời, không phải đảo lên đầu câu, giống tiếng Việt.", ex: [["你喝什么？", "Nǐ hē shénme?", "Bạn uống gì?"], ["我喝茶。", "Wǒ hē chá.", "Tôi uống trà."]] }
    ],
    order: [
      ["你 想 吃 什么", "Nǐ xiǎng chī shénme", "Bạn muốn ăn gì"],
      ["我 要 两 个 苹果", "Wǒ yào liǎng ge píngguǒ", "Tôi lấy hai quả táo"],
      ["妈妈 不 喝 咖啡", "Māma bù hē kāfēi", "Mẹ không uống cà phê"]
    ]
  },
  {
    title: "Mua sắm", zh: "多少钱", goal: "Hỏi giá, chê đắt và mặc cả.",
    words: [
      ["买", "mǎi", "mua", "mãi"],
      ["卖", "mài", "bán", "mại"],
      ["钱", "qián", "tiền", "tiền"],
      ["多少", "duōshao", "bao nhiêu", "đa thiểu"],
      ["块", "kuài", "đồng, tệ (khẩu ngữ)", "khối"],
      ["贵", "guì", "đắt", "quý"],
      ["便宜", "piányi", "rẻ", "tiện nghi"],
      ["太", "tài", "quá, lắm", "thái"],
      ["这", "zhè", "này, đây", "giá"],
      ["那", "nà", "kia, đó", "na"],
      ["大", "dà", "to, lớn", "đại"],
      ["小", "xiǎo", "nhỏ, bé", "tiểu"],
      ["衣服", "yīfu", "quần áo", "y phục"],
      ["东西", "dōngxi", "đồ, đồ vật", "đông tây"],
      ["商店", "shāngdiàn", "cửa hàng", "thương điếm"]
    ],
    dialogue: [
      ["A", "这件衣服多少钱？", "Zhè jiàn yīfu duōshao qián?", "Cái áo này bao nhiêu tiền?"],
      ["B", "一百块。", "Yìbǎi kuài.", "100 tệ."],
      ["A", "太贵了！便宜一点儿吧。", "Tài guì le! Piányi yìdiǎnr ba.", "Đắt quá! Rẻ chút đi."],
      ["B", "好，八十块。", "Hǎo, bāshí kuài.", "Được, 80 tệ."],
      ["A", "我买！谢谢。", "Wǒ mǎi! Xièxie.", "Tôi mua! Cảm ơn."]
    ],
    grammar: [
      { t: "太 + tính từ + 了: … quá!", d: "Hai chữ kẹp tính từ ở giữa để nhấn mạnh.", ex: [["太贵了！", "Tài guì le!", "Đắt quá!"], ["太好了！", "Tài hǎo le!", "Tuyệt quá!"]] },
      { t: "这 / 那 + lượng từ + danh từ", d: "“Cái áo này” trong tiếng Trung là “này + cái + áo”.", ex: [["这个商店", "zhège shāngdiàn", "cửa hàng này"], ["那个东西", "nàge dōngxi", "món đồ kia"]] },
      { t: "买 và 卖 chỉ khác thanh điệu", d: "mǎi (thanh 3) là mua, mài (thanh 4) là bán. Chữ 卖 có thêm hai nét phía trên.", ex: [["买", "mǎi", "mua"], ["卖", "mài", "bán"]] }
    ],
    order: [
      ["这 个 东西 多少 钱", "Zhège dōngxi duōshao qián", "Món đồ này bao nhiêu tiền"],
      ["我 想 买 衣服", "Wǒ xiǎng mǎi yīfu", "Tôi muốn mua quần áo"]
    ]
  },
  {
    title: "Đi lại và địa điểm", zh: "去哪儿", goal: "Hỏi đường, nói mình ở đâu và đi bằng gì.",
    words: [
      ["去", "qù", "đi (đến)", "khứ"],
      ["来", "lái", "đến, lại đây", "lai"],
      ["在", "zài", "ở, tại", "tại"],
      ["哪儿", "nǎr", "ở đâu", ""],
      ["坐", "zuò", "ngồi, đi (xe)", "tọa"],
      ["怎么", "zěnme", "như thế nào, bằng cách nào", "chẩm ma"],
      ["学校", "xuéxiào", "trường học", "học hiệu"],
      ["医院", "yīyuàn", "bệnh viện", "y viện"],
      ["火车站", "huǒchēzhàn", "ga tàu hỏa", "hỏa xa trạm"],
      ["机场", "jīchǎng", "sân bay", "cơ trường"],
      ["出租车", "chūzūchē", "taxi", "xuất tô xa"],
      ["飞机", "fēijī", "máy bay", "phi cơ"],
      ["前面", "qiánmiàn", "phía trước", "tiền diện"],
      ["后面", "hòumiàn", "phía sau", "hậu diện"]
    ],
    dialogue: [
      ["A", "你去哪儿？", "Nǐ qù nǎr?", "Bạn đi đâu đấy?"],
      ["B", "我去火车站。", "Wǒ qù huǒchēzhàn.", "Mình đến ga tàu."],
      ["A", "你怎么去？", "Nǐ zěnme qù?", "Bạn đi bằng gì?"],
      ["B", "坐出租车去。火车站在哪儿？", "Zuò chūzūchē qù. Huǒchēzhàn zài nǎr?", "Đi taxi. Ga tàu ở đâu nhỉ?"],
      ["A", "在医院后面。", "Zài yīyuàn hòumiàn.", "Ở phía sau bệnh viện."]
    ],
    grammar: [
      { t: "A 在 B: A ở B", d: "在 dùng như “ở”. Từ chỉ vị trí đứng sau địa điểm: “bệnh viện + phía sau”.", ex: [["学校在前面。", "Xuéxiào zài qiánmiàn.", "Trường học ở phía trước."], ["他在医院。", "Tā zài yīyuàn.", "Anh ấy ở bệnh viện."]] },
      { t: "Phương tiện đứng trước 去", d: "Tiếng Việt nói “đi Bắc Kinh bằng máy bay”, tiếng Trung nói “ngồi máy bay đi Bắc Kinh”.", ex: [["我坐飞机去中国。", "Wǒ zuò fēijī qù Zhōngguó.", "Tôi đi Trung Quốc bằng máy bay."]] }
    ],
    order: [
      ["我 坐 飞机 去 中国", "Wǒ zuò fēijī qù Zhōngguó", "Tôi đi Trung Quốc bằng máy bay"],
      ["学校 在 医院 前面", "Xuéxiào zài yīyuàn qiánmiàn", "Trường học ở phía trước bệnh viện"],
      ["你 怎么 去 机场", "Nǐ zěnme qù jīchǎng", "Bạn đến sân bay bằng cách nào"]
    ]
  },
  {
    title: "Thời tiết và sức khỏe", zh: "天气", goal: "Nói trời nóng lạnh, hỏi thăm sức khỏe.",
    words: [
      ["天气", "tiānqì", "thời tiết", "thiên khí"],
      ["热", "rè", "nóng", "nhiệt"],
      ["冷", "lěng", "lạnh", "lãnh"],
      ["下雨", "xiàyǔ", "mưa", "hạ vũ"],
      ["下雪", "xiàxuě", "tuyết rơi", "hạ tuyết"],
      ["太阳", "tàiyáng", "mặt trời", "thái dương"],
      ["夏天", "xiàtiān", "mùa hè", "hạ thiên"],
      ["冬天", "dōngtiān", "mùa đông", "đông thiên"],
      ["很", "hěn", "rất", "ngận"],
      ["怎么样", "zěnmeyàng", "thế nào, ra sao", "chẩm ma dạng"],
      ["累", "lèi", "mệt", "lụy"],
      ["漂亮", "piàoliang", "đẹp, xinh", "phiêu lượng"],
      ["身体", "shēntǐ", "cơ thể, sức khỏe", "thân thể"],
      ["生病", "shēngbìng", "bị ốm", "sinh bệnh"]
    ],
    dialogue: [
      ["A", "今天天气怎么样？", "Jīntiān tiānqì zěnmeyàng?", "Hôm nay thời tiết thế nào?"],
      ["B", "很冷，下雪了。", "Hěn lěng, xiàxuě le.", "Lạnh lắm, tuyết rơi rồi."],
      ["A", "你身体好吗？", "Nǐ shēntǐ hǎo ma?", "Bạn có khỏe không?"],
      ["B", "不太好，我生病了。", "Bú tài hǎo, wǒ shēngbìng le.", "Không khỏe lắm, mình bị ốm rồi."],
      ["A", "多喝热水！", "Duō hē rè shuǐ!", "Uống nhiều nước nóng nhé!"]
    ],
    grammar: [
      { t: "Tính từ không cần 是", d: "“Trời rất nóng” là 天气很热, không nói 天气是热. Câu kể thường có 很 trước tính từ, nhiều khi không mang nghĩa “rất”.", ex: [["今天很热。", "Jīntiān hěn rè.", "Hôm nay nóng."], ["她很漂亮。", "Tā hěn piàoliang.", "Cô ấy đẹp."]] },
      { t: "了 cuối câu: đã, rồi", d: "Đặt 了 cuối câu để báo tình hình vừa thay đổi.", ex: [["下雨了。", "Xiàyǔ le.", "Mưa rồi."], ["我累了。", "Wǒ lèi le.", "Tôi mệt rồi."]] }
    ],
    order: [
      ["北京 的 冬天 很 冷", "Běijīng de dōngtiān hěn lěng", "Mùa đông Bắc Kinh rất lạnh"],
      ["你 身体 怎么样", "Nǐ shēntǐ zěnmeyàng", "Sức khỏe bạn thế nào"]
    ]
  },
  {
    title: "Học tập và sở thích", zh: "学汉语", goal: "Nói mình biết làm gì, thích làm gì.",
    words: [
      ["学习", "xuéxí", "học tập", "học tập"],
      ["汉语", "Hànyǔ", "tiếng Trung", "Hán ngữ"],
      ["说", "shuō", "nói", "thuyết"],
      ["听", "tīng", "nghe", "thính"],
      ["看", "kàn", "xem, nhìn", "khán"],
      ["读", "dú", "đọc", "độc"],
      ["写", "xiě", "viết", "tả"],
      ["字", "zì", "chữ", "tự"],
      ["书", "shū", "sách", "thư"],
      ["会", "huì", "biết (do học được)", "hội"],
      ["能", "néng", "có thể", "năng"],
      ["喜欢", "xǐhuan", "thích", "hỉ hoan"],
      ["工作", "gōngzuò", "làm việc, công việc", "công tác"],
      ["电影", "diànyǐng", "phim điện ảnh", "điện ảnh"],
      ["睡觉", "shuìjiào", "ngủ", "thụy giác"]
    ],
    dialogue: [
      ["A", "你会说汉语吗？", "Nǐ huì shuō Hànyǔ ma?", "Bạn biết nói tiếng Trung không?"],
      ["B", "会一点儿。", "Huì yìdiǎnr.", "Biết một chút."],
      ["A", "你喜欢做什么？", "Nǐ xǐhuan zuò shénme?", "Bạn thích làm gì?"],
      ["B", "我喜欢看中国电影。", "Wǒ xǐhuan kàn Zhōngguó diànyǐng.", "Mình thích xem phim Trung Quốc."],
      ["A", "我也喜欢！", "Wǒ yě xǐhuan!", "Mình cũng thích!"]
    ],
    grammar: [
      { t: "会 và 能", d: "会 là biết nhờ học (nói, viết, lái xe). 能 là có đủ điều kiện để làm vào lúc đó.", ex: [["我会写汉字。", "Wǒ huì xiě Hànzì.", "Tôi biết viết chữ Hán."], ["我今天不能来。", "Wǒ jīntiān bù néng lái.", "Hôm nay tôi không đến được."]] },
      { t: "喜欢 + động từ hoặc danh từ", d: "Dùng y như “thích”.", ex: [["我喜欢看书。", "Wǒ xǐhuan kàn shū.", "Tôi thích đọc sách."], ["她喜欢咖啡。", "Tā xǐhuan kāfēi.", "Cô ấy thích cà phê."]] }
    ],
    order: [
      ["我 会 说 汉语", "Wǒ huì shuō Hànyǔ", "Tôi biết nói tiếng Trung"],
      ["我 喜欢 看 中国 电影", "Wǒ xǐhuan kàn Zhōngguó diànyǐng", "Tôi thích xem phim Trung Quốc"],
      ["他 不 会 写 汉字", "Tā bú huì xiě Hànzì", "Anh ấy không biết viết chữ Hán"]
    ]
  }
];

/* Thanh điệu: [tên, ký hiệu, chữ mẫu, pinyin, nghĩa, mô tả, đường vẽ cao độ] */
const TONES = [
  ["Thanh 1", "ˉ", "妈", "mā", "mẹ", "Cao và ngang, kéo đều. Giống thanh ngang tiếng Việt nhưng cao hơn.", "M12 18 H108"],
  ["Thanh 2", "ˊ", "麻", "má", "cây gai", "Đi từ giữa lên cao. Gần giống dấu sắc, kéo dài hơn.", "M12 52 Q60 44 108 16"],
  ["Thanh 3", "ˇ", "马", "mǎ", "con ngựa", "Xuống thấp rồi vòng lên. Gần giống dấu hỏi đọc chậm.", "M12 64 Q44 104 64 84 T108 34"],
  ["Thanh 4", "ˋ", "骂", "mà", "mắng", "Từ cao rơi thẳng xuống, dứt khoát như ra lệnh. Đừng đọc thành dấu huyền.", "M12 16 Q66 34 108 88"]
];

/* [âm, gợi ý cho người Việt, chữ mẫu, pinyin] */
const INITIALS = [
  ["Âm môi", [["b", "như “p” không bật hơi", "八", "bā"], ["p", "“p” bật hơi mạnh", "怕", "pà"], ["m", "như “m”", "妈", "mā"], ["f", "như “ph”", "饭", "fàn"]]],
  ["Đầu lưỡi", [["d", "như “t” trong “ta”", "大", "dà"], ["t", "như “th”", "他", "tā"], ["n", "như “n”", "你", "nǐ"], ["l", "như “l”", "来", "lái"]]],
  ["Gốc lưỡi", [["g", "như “c” trong “ca”", "高", "gāo"], ["k", "“c” bật hơi mạnh", "看", "kàn"], ["h", "giữa “h” và “kh”", "好", "hǎo"]]],
  ["Mặt lưỡi", [["j", "như “ch” trong “chị”", "家", "jiā"], ["q", "“ch” bật hơi mạnh", "七", "qī"], ["x", "như “x”, miệng cười", "小", "xiǎo"]]],
  ["Cong lưỡi", [["zh", "như “tr” cong lưỡi", "这", "zhè"], ["ch", "“tr” bật hơi mạnh", "吃", "chī"], ["sh", "như “s” cong lưỡi", "是", "shì"], ["r", "“r” cong lưỡi, không rung", "人", "rén"]]],
  ["Sát răng", [["z", "“ts”, không bật hơi", "字", "zì"], ["c", "“ts” bật hơi mạnh", "菜", "cài"], ["s", "như “x”, lưỡi sát răng", "四", "sì"]]]
];
const FINALS = [
  ["Nguyên âm đơn", [["a", "như “a”", "大", "dà"], ["o", "gần “ua”, tròn môi", "破", "pò"], ["e", "giữa “ơ” và “ưa”", "喝", "hē"], ["i", "như “i”; sau zh ch sh r z c s đọc “ư”", "你", "nǐ"], ["u", "như “u”", "书", "shū"], ["ü", "đọc “i” với môi tròn, gần “uy”", "女", "nǚ"], ["er", "“ơ” rồi cong lưỡi", "二", "èr"]]],
  ["Nguyên âm ghép", [["ai", "như “ai”", "爱", "ài"], ["ei", "như “ây”", "累", "lèi"], ["ao", "như “ao”", "好", "hǎo"], ["ou", "như “âu”", "有", "yǒu"], ["ie", "gần “iê”", "写", "xiě"], ["uo", "gần “ua”", "我", "wǒ"], ["iu", "gần “iêu”", "六", "liù"], ["ui", "gần “uây”", "贵", "guì"], ["üe", "gần “uê”", "月", "yuè"]]],
  ["Vần mũi", [["an", "như “an”", "半", "bàn"], ["en", "như “ân”", "很", "hěn"], ["in", "như “in”", "您", "nín"], ["ian", "như “iên”", "钱", "qián"], ["ang", "như “ang”", "忙", "máng"], ["eng", "như “âng”", "冷", "lěng"], ["ing", "như “inh”, kéo dài", "听", "tīng"], ["ong", "như “ung”", "东", "dōng"]]]
];
