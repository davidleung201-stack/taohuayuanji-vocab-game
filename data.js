// 《桃花源記》完整 38 個文言字詞題庫（分 5 關，每題均經防兩可有誤項審核）
window.GAME_STAGES = [
  {
    id: 1,
    code: "第一關",
    title: "緣溪逢林",
    subtitle: "武陵漁人初入桃花溪畔",
    badge: "舟",
    color: "#d9534f",
    rangeText: "原表 #1–#8"
  },
  {
    id: 2,
    code: "第二關",
    title: "捨船探幽",
    subtitle: "穿過狹口，眼前豁然開朗",
    badge: "幽",
    color: "#2a7b6f",
    rangeText: "原表 #9–#15"
  },
  {
    id: 3,
    code: "第三關",
    title: "桃源款待",
    subtitle: "村中熱誠設酒殺雞相迎",
    badge: "宴",
    color: "#c87d28",
    rangeText: "原表 #16–#21"
  },
  {
    id: 4,
    code: "第四關",
    title: "避秦絕境",
    subtitle: "細說秦亂往事與臨別叮囑",
    badge: "語",
    color: "#5b5ea6",
    rangeText: "原表 #22–#28"
  },
  {
    id: 5,
    code: "第五關",
    title: "尋蹤難覓",
    subtitle: "處處留誌，終成千古幻夢",
    badge: "覓",
    color: "#a83e5b",
    rangeText: "原表 #29–#38"
  }
];

window.VOCAB_DATA = [
  // ===== 第一關：緣溪逢林 (#1–#8) =====
  {
    id: 1,
    stage: 1,
    sentence: "晉太元中，武陵人，捕魚為業",
    target: "業",
    highlightSentence: "晉太元中，武陵人，捕魚為【業】",
    worksheetGloss: "業：職業",
    answer: "職業",
    distractors: ["學業", "功業", "已經"],
    hint: "這句介紹武陵人的謀生方式，他靠捕魚維持生活。",
    explanation: "「捕魚為業」意指把捕魚當作謀生的「職業」。切勿受現代詞「學業／功業」或文言虛詞「業已（已經）」干擾。"
  },
  {
    id: 2,
    stage: 1,
    sentence: "緣溪行，忘路之遠近",
    target: "緣",
    highlightSentence: "【緣】溪行，忘路之遠近",
    worksheetGloss: "緣：沿著",
    answer: "沿著",
    distractors: ["因為", "跨越", "遇見"],
    hint: "漁人正駕著小船順著溪流往前划，描寫行船的方向路線。",
    explanation: "「緣」在此作動詞／介詞，意為「沿著」。注意勿以今義「緣由（因為）」或「緣分（遇見）」誤解。"
  },
  {
    id: 3,
    stage: 1,
    sentence: "忽逢桃花林",
    target: "逢",
    highlightSentence: "忽【逢】桃花林",
    worksheetGloss: "逢：遇到",
    answer: "遇到",
    distractors: ["縫補", "迎合", "每當"],
    hint: "漁人原本漫無目的划船，忽然之間映入眼簾一片桃花林。",
    explanation: "「忽逢桃花林」指忽然「遇到」一片桃花林。注意區分同音「縫補」、成語「逢迎（迎合）」及「每逢（每當）」。"
  },
  {
    id: 4,
    stage: 1,
    sentence: "夾岸數百步",
    target: "夾岸",
    highlightSentence: "【夾岸】數百步",
    worksheetGloss: "夾岸：兩岸",
    answer: "兩岸",
    distractors: ["登岸", "靠岸", "狹窄"],
    hint: "描寫桃花林沿著溪流左右兩邊綿延數百步的景象。",
    explanation: "「夾岸」指溪流的左右「兩岸」。並非動詞「登岸／靠岸」，也不是形容詞「狹窄」。"
  },
  {
    id: 5,
    stage: 1,
    sentence: "芳草鮮美，落英繽紛",
    target: "英",
    highlightSentence: "芳草鮮美，落【英】繽紛",
    worksheetGloss: "英：花",
    answer: "花朵",
    distractors: ["樹葉", "果實", "英才"],
    hint: "此時身處盛開的桃花林中，隨風飄落滿地的是枝頭最美之物。",
    explanation: "文言中「英」本義為「花」（花朵）。同學常把「落英」誤當作「落葉」，亦非今義「英才」。"
  },
  {
    id: 6,
    stage: 1,
    sentence: "芳草鮮美，落英繽紛",
    target: "繽紛",
    highlightSentence: "芳草鮮美，落英【繽紛】",
    worksheetGloss: "繽紛：繁多",
    answer: "繁多",
    distractors: ["五彩", "芬芳", "稀少"],
    hint: "形容桃花瓣不斷飄落、鋪滿地面的數量狀態。",
    explanation: "文言「繽紛」指數量「繁多」（雜亂盛多）。桃花林僅有桃花單色，切勿受現代成語「五彩繽紛」影響誤選「五彩」，亦不受前句「芳草」干擾誤選「芬芳」。"
  },
  {
    id: 7,
    stage: 1,
    sentence: "漁人甚異之",
    target: "甚",
    highlightSentence: "漁人【甚】異之",
    worksheetGloss: "甚：很",
    answer: "非常",
    distractors: ["甚麼", "甚至", "曾經"],
    hint: "這是程度副詞，用來修飾漁人內心詫異的強烈程度。",
    explanation: "「甚」在文言中作程度副詞，意為「很、非常」。切勿以今詞「甚麼」「甚至」望文生義。"
  },
  {
    id: 8,
    stage: 1,
    sentence: "漁人甚異之",
    target: "異",
    highlightSentence: "漁人甚【異】之",
    worksheetGloss: "異：詫異／感到奇怪",
    answer: "感到奇怪",
    distractors: ["感到害怕", "認為不同", "十分喜愛"],
    hint: "漁人見到深山溪畔竟有整片桃花林，內心起了強烈的疑惑與好奇。",
    explanation: "「異」在此為意動用法（以之為異），解作「詫異／感到奇怪」。非今義「不同」，漁人也並非感到害怕。"
  },

  // ===== 第二關：捨船探幽 (#9–#15) =====
  {
    id: 9,
    stage: 2,
    sentence: "復前行，欲窮其林",
    target: "復",
    highlightSentence: "【復】前行，欲窮其林",
    worksheetGloss: "復：再次",
    answer: "再次",
    distractors: ["回覆", "報復", "恢復"],
    hint: "漁人感到奇異後，決定繼續又往前划行。",
    explanation: "「復」為副詞，解作「再次、又」。非現代常用動詞「回覆／報復／恢復」。"
  },
  {
    id: 10,
    stage: 2,
    sentence: "復前行，欲窮其林",
    target: "窮",
    highlightSentence: "復前行，欲【窮】其林",
    worksheetGloss: "窮：窮盡",
    answer: "窮盡",
    distractors: ["貧窮", "陷入", "離開"],
    hint: "漁人好奇桃花林到底有多深，想要一直走到樹林的盡頭。",
    explanation: "「窮」在此作動詞，意為「窮盡（走到盡頭）」。非現代形容詞「貧窮」，與「離開」語意相反。"
  },
  {
    id: 11,
    stage: 2,
    sentence: "山有小口，髣髴若有光",
    target: "髣髴",
    highlightSentence: "山有小口，【髣髴】若有光",
    worksheetGloss: "髣髴：仿佛／隱約",
    answer: "隱約",
    distractors: ["模仿", "徘徊", "徬徨"],
    hint: "小洞口深處似乎透出一點點光亮，看不太真切。",
    explanation: "「髣髴」解作「仿佛／隱約」（似有似無的樣子）。切勿混淆音近詞「模仿」，亦非表示走動或猶豫的聯綿詞「徘徊／徬徨」。"
  },
  {
    id: 12,
    stage: 2,
    sentence: "便舍船，從口入",
    target: "舍",
    highlightSentence: "便【舍】船，從口入",
    worksheetGloss: "舍：捨",
    answer: "捨棄",
    distractors: ["房屋", "住宿", "修理"],
    hint: "山洞口十分狹窄，小船開不進去，漁人只好不帶船步行入內。",
    explanation: "「舍」通「捨」，意為「捨（捨棄）」。注意區分下文「屋舍儼然」的「房屋」及古義「住宿」。"
  },
  {
    id: 13,
    stage: 2,
    sentence: "復行數十步，豁然開朗",
    target: "豁然",
    highlightSentence: "復行數十步，【豁然】開朗",
    worksheetGloss: "豁然：開闊的樣子",
    answer: "開闊的樣子",
    distractors: ["寬容的樣子", "破缺的樣子", "危險的樣子"],
    hint: "由極狹窄的洞口走出來後，眼前視野瞬間變得十分寬廣。",
    explanation: "「豁然」形容空間「開闊的樣子」。並非指性格「寬容（豁達）」，也非物體「破缺（豁口）」。"
  },
  {
    id: 14,
    stage: 2,
    sentence: "土地平曠，屋舍儼然",
    target: "儼然",
    highlightSentence: "土地平曠，屋舍【儼然】",
    worksheetGloss: "儼然：整齊的樣子",
    answer: "整齊的樣子",
    distractors: ["彷彿的樣子", "莊嚴的樣子", "簡陋的樣子"],
    hint: "描寫田園村落中一排排農舍排列有序的視覺畫面。",
    explanation: "「儼然」在此解作「整齊的樣子」。現代漢語雖常把「儼然」當「彷彿」用，但本句並無喻體，絕不可解作「彷彿」；田園農舍亦非「莊嚴」。"
  },
  {
    id: 15,
    stage: 2,
    sentence: "有良田、美池、桑、竹之屬",
    target: "屬",
    highlightSentence: "有良田、美池、桑、竹之【屬】",
    worksheetGloss: "屬：類",
    answer: "類別",
    distractors: ["歸屬", "親屬", "囑咐"],
    hint: "列舉完田地、池塘、桑樹、竹林後，用來總括「這類事物」。",
    explanation: "「屬」解作「類（類別、這一類）」。切勿誤作今義「歸屬／親屬」，亦非通假字「囑咐」。"
  },

  // ===== 第三關：桃源款待 (#16–#21) =====
  {
    id: 16,
    stage: 3,
    sentence: "其中往來種作，男女衣着，悉如外人",
    target: "悉",
    highlightSentence: "其中往來種作，男女衣着，【悉】如外人",
    worksheetGloss: "悉：全／都／全部",
    answer: "全部",
    distractors: ["熟悉", "知道", "愛惜"],
    hint: "表示村裏不論男女的穿著打扮，無一例外都像桃花源外面的人。",
    explanation: "「悉」為範圍副詞，意為「全／都／全部」。注意避開今詞「熟悉」「知悉（知道）」及同音字「惜（愛惜）」。"
  },
  {
    id: 17,
    stage: 3,
    sentence: "見漁人，乃大驚",
    target: "乃",
    highlightSentence: "見漁人，【乃】大驚",
    worksheetGloss: "乃：便",
    answer: "便",
    distractors: ["是", "卻", "仍"],
    hint: "桃花源多年不見外人，村民一看到漁人立刻大吃一驚。",
    explanation: "「乃」在此表順承，解作「便（於是、就）」。切勿套用「乃＝是」的判斷義，此句亦非轉折（卻）或持續（仍）。"
  },
  {
    id: 18,
    stage: 3,
    sentence: "問所從來。具答之",
    target: "具",
    highlightSentence: "問所從來。【具】答之",
    worksheetGloss: "具：全",
    answer: "全部",
    distractors: ["器具", "具備", "假裝"],
    hint: "村民詢問漁人從哪裡來，漁人毫無保留地一一回答。",
    explanation: "工作紙此處釋「具」為「全（全部）」。切勿受今詞「器具」「具備」干擾。"
  },
  {
    id: 19,
    stage: 3,
    sentence: "便要還家，設酒、殺雞，作食",
    target: "要",
    highlightSentence: "便【要】還家，設酒、殺雞，作食",
    worksheetGloss: "要：邀請",
    answer: "邀請",
    distractors: ["要求", "需要", "重要"],
    hint: "熱情好客的村民想帶漁人回家款待酒菜。",
    explanation: "「要」通「邀」（讀作 yāo），解作「邀請」。與今義帶有命令意味的「要求」或「需要／重要」截然不同。"
  },
  {
    id: 20,
    stage: 3,
    sentence: "便要還家，設酒、殺雞，作食",
    target: "設",
    highlightSentence: "便要還家，【設】酒、殺雞，作食",
    worksheetGloss: "設：預備",
    answer: "預備",
    distractors: ["設計", "假設", "建立"],
    hint: "與後面的「殺雞、作食」並列，都是張羅飯菜款待客人的動作。",
    explanation: "「設酒」指「預備」美酒款待賓客。並非現代常用義「設計／假設／建立」。"
  },
  {
    id: 21,
    stage: 3,
    sentence: "村中聞有此人，咸來問訊",
    target: "咸",
    highlightSentence: "村中聞有此人，【咸】來問訊",
    worksheetGloss: "咸：全／都／全部",
    answer: "全部",
    distractors: ["感受", "喊叫", "減少"],
    hint: "村子裏的人聽說來了陌生訪客，每個人都跑來打聽消息。",
    explanation: "「咸」與「悉」「皆」同為文言高頻範圍副詞，解作「全／都／全部」。小心防範形近字「感／減」與音近字「喊」。"
  },

  // ===== 第四關：避秦絕境 (#22–#28) =====
  {
    id: 22,
    stage: 4,
    sentence: "先世避秦時亂，率妻子邑人來此絕境",
    target: "率",
    highlightSentence: "先世避秦時亂，【率】妻子邑人來此絕境",
    worksheetGloss: "率：帶領",
    answer: "帶領",
    distractors: ["草率", "坦率", "跟隨"],
    hint: "祖先當年為了躲避戰亂，領著家人與同鄉一同遷居至此。",
    explanation: "「率」作動詞，解作「帶領」。並非今義形容詞「草率／坦率」，與「跟隨」則主客倒置。"
  },
  {
    id: 23,
    stage: 4,
    sentence: "遂與外人間隔",
    target: "遂",
    highlightSentence: "【遂】與外人間隔",
    worksheetGloss: "遂：於是／便",
    answer: "於是",
    distractors: ["跟隨", "如願", "追逐"],
    hint: "承接前文「不復出焉」，表示因為不再外出，結果便與外界斷絕往來。",
    explanation: "「遂」表因果承接，解作「於是／便」。切勿與音近字「隨（跟隨）」、形近字「逐（追逐）」或「遂願（如願）」混淆。"
  },
  {
    id: 24,
    stage: 4,
    sentence: "此人一一為具言所聞",
    target: "具",
    highlightSentence: "此人一一為【具】言所聞",
    worksheetGloss: "具：具體／詳盡",
    answer: "詳盡",
    distractors: ["器具", "具備", "簡略"],
    hint: "配合前面的「一一」，形容漁人把外面朝代更迭的事說得非常仔細。",
    explanation: "「具言所聞」的「具」解作「具體／詳盡」，與「簡略」正好相反，亦非名詞「器具」或動詞「具備」。"
  },
  {
    id: 25,
    stage: 4,
    sentence: "皆歎惋",
    target: "皆",
    highlightSentence: "【皆】歎惋",
    worksheetGloss: "皆：全／都／全部",
    answer: "全部",
    distractors: ["台階", "和諧", "幾乎"],
    hint: "聽完漁人訴說外界的動盪變遷後，在場的所有村民都感嘆惋惜。",
    explanation: "「皆」意為「全／都／全部」，與「悉」「咸」同義。切勿受形音近字「階（台階）」「諧（和諧）」干擾。"
  },
  {
    id: 26,
    stage: 4,
    sentence: "餘人各復延至其家",
    target: "延",
    highlightSentence: "餘人各復【延】至其家",
    worksheetGloss: "延：邀請（原表「繳請」已修訂）",
    answer: "邀請",
    distractors: ["延長", "拖延", "蔓延"],
    hint: "其他村民也輪流請漁人到自己家中作客，與前文「便要還家」呼應。",
    explanation: "「延」在此解作「邀請」（如「延請」「延師」），非今義「延長／拖延／蔓延」。（註：原工作紙「繳請」屬手民之誤，應為「邀請」。）"
  },
  {
    id: 27,
    stage: 4,
    sentence: "停數日，辭去",
    target: "辭",
    highlightSentence: "停數日，【辭】去",
    worksheetGloss: "辭：道別",
    answer: "道別",
    distractors: ["推辭", "言辭", "辭退"],
    hint: "漁人在村裏住了幾天，臨走前向熱情的村民打招呼告別。",
    explanation: "「辭去」指「道別」後離去。若誤作今義「推辭」，「推辭離開」反而與原意相反；亦非名詞「言辭」或「辭退」。"
  },
  {
    id: 28,
    stage: 4,
    sentence: "不足為外人道也",
    target: "足",
    highlightSentence: "不【足】為外人道也",
    worksheetGloss: "足：值得",
    answer: "值得",
    distractors: ["足夠", "滿足", "腳步"],
    hint: "桃花源人謙稱這裏沒什麼了不起，不須拿去向外人提起。",
    explanation: "「不足」在文言中常作「不值得」解，並非現代漢語表示數量不夠的「足夠」，亦非「滿足」或本義「腳步」。"
  },

  // ===== 第五關：尋蹤難覓 (#29–#38) =====
  {
    id: 29,
    stage: 5,
    sentence: "既出，得其船",
    target: "既",
    highlightSentence: "【既】出，得其船",
    worksheetGloss: "既：已經",
    answer: "已經",
    distractors: ["既然", "即將", "即使"],
    hint: "表示動作已經完成：漁人走出桃花源洞口之後，找回了自己原本的小船。",
    explanation: "「既」作時間副詞，解作「已經」。切勿誤套現代因果連詞「既然」或假設連詞「即使」，「即將」則時態相反。"
  },
  {
    id: 30,
    stage: 5,
    sentence: "便扶向路，處處誌之",
    target: "扶",
    highlightSentence: "便【扶】向路，處處誌之",
    worksheetGloss: "扶：沿著",
    answer: "沿著",
    distractors: ["攙扶", "幫助", "尋找"],
    hint: "與第一關「緣溪行」的「緣」同義，指漁人順著原路往回划。",
    explanation: "「扶」在此解作「沿著」，與「緣」同義。切勿以今義「攙扶／幫助」誤解，也不要受下文「尋向所誌」干擾而誤選「尋找」。"
  },
  {
    id: 31,
    stage: 5,
    sentence: "便扶向路，處處誌之",
    target: "向",
    highlightSentence: "便扶【向】路，處處誌之",
    worksheetGloss: "向：之前",
    answer: "之前",
    distractors: ["朝向", "一向", "面對"],
    hint: "指漁人「原本來時」走過的那條舊路。",
    explanation: "「向」在此表時間，解作「之前（從前、先前）」。非空間動詞「朝向／面對」；漁人初次進出桃花源，亦不合「一向」。"
  },
  {
    id: 32,
    stage: 5,
    sentence: "便扶向路，處處誌之",
    target: "誌",
    highlightSentence: "便扶向路，處處【誌】之",
    worksheetGloss: "誌：留下記號",
    answer: "留下記號",
    distractors: ["立下志向", "編寫雜誌", "停下觀賞"],
    hint: "漁人擔心以後忘記路，於是沿途每到一處就做些標記。",
    explanation: "「誌」在此作動詞，意為「留下記號」。切勿因音近聯想到「立下志向」或現代詞「編寫雜誌」。"
  },
  {
    id: 33,
    stage: 5,
    sentence: "及郡下。詣太守，說如此",
    target: "及",
    highlightSentence: "【及】郡下。詣太守，說如此",
    worksheetGloss: "及：到達",
    answer: "到達",
    distractors: ["以及", "涉及", "追上"],
    hint: "交代漁人離開桃花源後，終於回到了武陵郡城。",
    explanation: "「及」作動詞，解作「到達」。切勿誤作現代連詞「以及」或動詞「涉及」；「郡下」為靜止地名，亦不可解作「追上」。"
  },
  {
    id: 34,
    stage: 5,
    sentence: "及郡下。詣太守，說如此",
    target: "詣",
    highlightSentence: "及郡下。【詣】太守，說如此",
    worksheetGloss: "詣：去／前往",
    answer: "前往",
    distractors: ["造詣", "稟報", "旨意"],
    hint: "漁人回到郡城後，特意到太守衙門那裡去見太守。",
    explanation: "「詣」解作「去／前往（多指前往見尊長）」。切勿受今詞「造詣」、形近字「旨意」或後文「說如此」的語境干擾而誤選「稟報」。"
  },
  {
    id: 35,
    stage: 5,
    sentence: "太守即遣人隨其往",
    target: "遣",
    highlightSentence: "太守即【遣】人隨其往",
    worksheetGloss: "遣：差派",
    answer: "差派",
    distractors: ["消遣", "譴責", "遺留"],
    hint: "太守聽完大感興趣，馬上派手下跟著漁人一起去找桃花源。",
    explanation: "「遣」解作「差派（派遣）」。切勿混淆今詞「消遣」及形音近字「譴責／遺留」。"
  },
  {
    id: 36,
    stage: 5,
    sentence: "尋向所誌",
    target: "誌",
    highlightSentence: "尋向所【誌】",
    worksheetGloss: "誌：記號",
    answer: "記號",
    distractors: ["志向", "雜誌", "路徑"],
    hint: "他們想尋找漁人先前沿路留下來的東西，此處作名詞使用。",
    explanation: "「所誌」為名詞性短語，「誌」解作「記號」（呼應第 32 題動詞「留下記號」）。非「志向」「雜誌」，亦非「路徑」。"
  },
  {
    id: 37,
    stage: 5,
    sentence: "聞之，欣然規往",
    target: "規",
    highlightSentence: "聞之，欣然【規】往",
    worksheetGloss: "規：計劃",
    answer: "計劃",
    distractors: ["規定", "規勸", "規範"],
    hint: "高尚士人劉子驥聽聞此事，興高采烈地籌算著要動身探訪。",
    explanation: "「規往」指「計劃」前往。切勿誤以今義「規定／規勸／規範」釋詞。"
  },
  {
    id: 38,
    stage: 5,
    sentence: "尋病終",
    target: "尋",
    highlightSentence: "【尋】病終",
    worksheetGloss: "尋：不久",
    answer: "不久",
    distractors: ["尋找", "詢問", "平常"],
    hint: "劉子驥還沒來得及實現願望，沒過多久就生病去世了。",
    explanation: "「尋」在此作時間副詞，解作「不久（隨即）」。這是全篇最高頻陷阱：切勿受前文「尋向所誌（尋找）」影響而誤選「尋找」，亦非「詢問」或「尋常（平常）」。"
  }
];
