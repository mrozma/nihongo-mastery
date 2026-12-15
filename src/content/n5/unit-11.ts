import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n5-11',
  level: 'N5',
  index: 11,
  title: '請不要／必須：ない形・〜ないでください・〜なければなりません',
  summary: '學會動詞ない形，能用「〜ないでください」請別人不要做某事，並用「〜なければなりません」說明生活中必須做的事。',
  vocab: [
    { id: 'n5-11-v-kusuri', word: '薬', reading: 'くすり', meaning: '藥', pos: '名詞', example: { ja: '毎日この薬を飲まなければなりません。', kana: 'まいにちこのくすりをのまなければなりません。', zh: '每天都必須吃這個藥。' }, note: '「吃藥」日文用「薬を飲む」，不用「食べる」。' },
    { id: 'n5-11-v-ha', word: '歯', reading: 'は', meaning: '牙齒', pos: '名詞', example: { ja: '歯が痛いです。', kana: 'はがいたいです。', zh: '牙齒痛。' } },
    { id: 'n5-11-v-migaku', word: '磨く', reading: 'みがく', meaning: '刷（牙）、擦亮', pos: '動詞(五段)', example: { ja: '毎朝、歯を磨きます。', kana: 'まいあさ、はをみがきます。', zh: '每天早上刷牙。' } },
    { id: 'n5-11-v-arau', word: '洗う', reading: 'あらう', meaning: '洗', pos: '動詞(五段)', example: { ja: '手を洗ってください。', kana: 'てをあらってください。', zh: '請洗手。' }, note: 'ない形是「洗わない」：う結尾的動詞變成「わ」，不是「あ」。' },
    { id: 'n5-11-v-soujisuru', word: '掃除する', reading: 'そうじする', meaning: '打掃', pos: '動詞(不規則)', example: { ja: '日曜日に部屋を掃除します。', kana: 'にちようびにへやをそうじします。', zh: '星期天打掃房間。' } },
    { id: 'n5-11-v-sentakusuru', word: '洗濯する', reading: 'せんたくする', meaning: '洗衣服', pos: '動詞(不規則)', example: { ja: '今日は洗濯しなければなりません。', kana: 'きょうはせんたくしなければなりません。', zh: '今天必須洗衣服。' }, note: '「洗濯」本身就是洗衣服，不需要再加「服を」。' },
    { id: 'n5-11-v-wasureru', word: '忘れる', reading: 'わすれる', meaning: '忘記；忘了帶', pos: '動詞(一段)', example: { ja: '宿題を忘れないでください。', kana: 'しゅくだいをわすれないでください。', zh: '請不要忘記作業。' } },
    { id: 'n5-11-v-kaesu', word: '返す', reading: 'かえす', meaning: '歸還', pos: '動詞(五段)', example: { ja: '図書館に本を返します。', kana: 'としょかんにほんをかえします。', zh: '把書還給圖書館。' }, note: '和「帰る（かえる，回家）」發音很像，意思不同。' },
    { id: 'n5-11-v-ofuro', word: 'お風呂', reading: 'おふろ', meaning: '浴缸、洗澡', pos: '名詞', example: { ja: '毎晩お風呂に入ります。', kana: 'まいばんおふろにはいります。', zh: '每天晚上泡澡。' }, note: '泡澡說「お風呂に入る」。' },
    { id: 'n5-11-v-shawaa', word: 'シャワー', reading: 'シャワー', meaning: '淋浴', pos: '名詞', example: { ja: '朝、シャワーを浴びます。', kana: 'あさ、シャワーをあびます。', zh: '早上沖澡。' }, note: '淋浴的動詞用「浴びる（あびる）」。' },
    { id: 'n5-11-v-hayaku', word: '早く', reading: 'はやく', meaning: '早點、快點', pos: '副詞', example: { ja: '今日は早く帰ります。', kana: 'きょうははやくかえります。', zh: '今天早點回家。' } },
  ],
  grammar: [
    {
      id: 'n5-11-g-nai-de-kudasai',
      pattern: 'ない形；〜ないでください',
      meaning: '動詞否定的普通形；請不要……',
      formation: '五段：ます前的い段→あ段＋ない（う→わ：洗う→洗わない）／一段：去る＋ない（食べる→食べない）／する→しない、来る→こない；ない形＋でください',
      explanation: 'ない形是動詞「不做」的普通形，很多句型都靠它變化。在ない形後面加「でください」，就是有禮貌地請對方不要做某事，常用於提醒與規定。',
      examples: [
        { ja: 'ここでたばこを吸わないでください。', kana: 'ここでたばこをすわないでください。', zh: '請不要在這裡抽菸。' },
        { ja: '薬を忘れないでください。', kana: 'くすりをわすれないでください。', zh: '請不要忘記吃藥（帶藥）。' },
        { ja: '窓を開けないでください。', kana: 'まどをあけないでください。', zh: '請不要開窗。' },
        { ja: '写真を撮らないでください。', kana: 'しゃしんをとらないでください。', zh: '請不要拍照。' },
      ],
      pitfalls: '「う」結尾的五段動詞變「わ」：会う→会わない（×会あない）。「ある」的否定是「ない」。是「ないでください」不是「ないてください」。',
    },
    {
      id: 'n5-11-g-nakereba',
      pattern: '〜なければなりません',
      meaning: '必須……、不得不……',
      formation: 'ない形去「い」＋ければなりません（飲まない→飲まなければなりません）',
      explanation: '表示義務或必要，相當於中文的「必須、得」。句子很長，可以拆成「ない形」→「なけれ ば」→「なりません」三段來記。朋友之間口語常說成「〜なきゃ」。',
      examples: [
        { ja: '毎日薬を飲まなければなりません。', kana: 'まいにちくすりをのまなければなりません。', zh: '每天都必須吃藥。' },
        { ja: '明日は早く起きなければなりません。', kana: 'あしたははやくおきなければなりません。', zh: '明天得早起。' },
        { ja: '図書館に本を返さなければなりません。', kana: 'としょかんにほんをかえさなければなりません。', zh: '必須把書還給圖書館。' },
        { ja: '毎晩歯を磨かなければなりません。', kana: 'まいばんはをみがかなければなりません。', zh: '每天晚上都必須刷牙。' },
      ],
      pitfalls: '容易漏掉「け」或「ば」：×なれば なりません、×なけりません。不要直接把中文「必須」翻成「必要です」。',
    },
  ],
  exercises: [
    { id: 'n5-11-x-1', type: 'cloze', grammarId: 'n5-11-g-nai-de-kudasai', sentence: '教室で写真を撮ら＿＿ください。', answers: ['ないで'], zh: '請不要在教室拍照。' },
    { id: 'n5-11-x-2', type: 'choice', grammarId: 'n5-11-g-nai-de-kudasai', prompt: '「洗う」的ない形是？', options: ['あらない', 'あらわない', 'あらあない'], answer: 1, explanation: '「う」結尾的五段動詞，ない形把「う」變成「わ」：洗う→洗わない。' },
    { id: 'n5-11-x-3', type: 'cloze', grammarId: 'n5-11-g-nai-de-kudasai', sentence: '宿題を＿＿ないでください。', answers: ['わすれ', '忘れ'], zh: '請不要忘記作業。', hint: '忘れる', explanation: '一段動詞去掉「る」再加「ない」。' },
    { id: 'n5-11-x-4', type: 'reorder', grammarId: 'n5-11-g-nai-de-kudasai', tokens: ['ここ', 'で', 'たばこ', 'を', '吸わないで', 'ください'], zh: '請不要在這裡抽菸。' },
    { id: 'n5-11-x-5', type: 'translate', grammarId: 'n5-11-g-nai-de-kudasai', zh: '請不要開窗戶。', answers: ['窓を開けないでください', 'まどをあけないでください'] },
    { id: 'n5-11-x-6', type: 'choice', grammarId: 'n5-11-g-nai-de-kudasai', prompt: '「する」的ない形是？', options: ['すない', 'さない', 'しない'], answer: 2, explanation: '「する」是不規則動詞，ない形是「しない」；「来る」則是「こない」。' },
    { id: 'n5-11-x-7', type: 'cloze', grammarId: 'n5-11-g-nakereba', sentence: '毎日薬を飲ま＿＿なりません。', answers: ['なければ'], zh: '每天都必須吃藥。' },
    { id: 'n5-11-x-8', type: 'cloze', grammarId: 'n5-11-g-nakereba', sentence: '図書館に本を＿＿なければなりません。', answers: ['かえさ', '返さ'], zh: '必須把書還給圖書館。', hint: '返す' },
    { id: 'n5-11-x-9', type: 'reorder', grammarId: 'n5-11-g-nakereba', tokens: ['今日', 'は', '部屋', 'を', '掃除しなければ', 'なりません'], zh: '今天必須打掃房間。' },
    { id: 'n5-11-x-10', type: 'translate', grammarId: 'n5-11-g-nakereba', zh: '今天必須洗衣服。', answers: ['今日は洗濯しなければなりません', 'きょうはせんたくしなければなりません', '今日洗濯しなければなりません', 'きょうせんたくしなければなりません'] },
    { id: 'n5-11-x-11', type: 'choice', grammarId: 'n5-11-g-nakereba', prompt: '「明日は早く起きなければなりません。」的意思是？', options: ['明天必須早起', '明天不用早起', '明天不可以早起'], answer: 0 },
    { id: 'n5-11-x-12', type: 'translate', grammarId: 'n5-11-g-nakereba', zh: '必須洗手。', answers: ['手を洗わなければなりません', 'てをあらわなければなりません'] },
  ],
};

export default unit;
