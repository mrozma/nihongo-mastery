import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n5-14',
  level: 'N5',
  index: 14,
  title: '比較：〜より〜のほうが・〜の中で〜がいちばん',
  summary: '能比較兩樣東西（季節、交通工具），並說出三者以上之中「最……」的是哪一個。',
  vocab: [
    { id: 'n5-14-v-haru', word: '春', reading: 'はる', meaning: '春天', pos: '名詞', example: { ja: '春は暖かいです。', kana: 'はるはあたたかいです。', zh: '春天很溫暖。' } },
    { id: 'n5-14-v-natsu', word: '夏', reading: 'なつ', meaning: '夏天', pos: '名詞', example: { ja: '台湾の夏はとても暑いです。', kana: 'たいわんのなつはとてもあついです。', zh: '台灣的夏天非常熱。' } },
    { id: 'n5-14-v-aki', word: '秋', reading: 'あき', meaning: '秋天', pos: '名詞', example: { ja: '日本の秋はきれいです。', kana: 'にほんのあきはきれいです。', zh: '日本的秋天很美。' } },
    { id: 'n5-14-v-fuyu', word: '冬', reading: 'ふゆ', meaning: '冬天', pos: '名詞', example: { ja: '北海道の冬はとても寒いです。', kana: 'ほっかいどうのふゆはとてもさむいです。', zh: '北海道的冬天非常冷。' } },
    { id: 'n5-14-v-kisetsu', word: '季節', reading: 'きせつ', meaning: '季節', pos: '名詞', example: { ja: '季節の中で、春がいちばん好きです。', kana: 'きせつのなかで、はるがいちばんすきです。', zh: '四季之中，我最喜歡春天。' } },
    { id: 'n5-14-v-hikouki', word: '飛行機', reading: 'ひこうき', meaning: '飛機', pos: '名詞', example: { ja: '飛行機で東京へ行きます。', kana: 'ひこうきでとうきょうへいきます。', zh: '搭飛機去東京。' } },
    { id: 'n5-14-v-chikatetsu', word: '地下鉄', reading: 'ちかてつ', meaning: '地下鐵、捷運', pos: '名詞', example: { ja: '地下鉄はバスより速いです。', kana: 'ちかてつはバスよりはやいです。', zh: '地鐵比公車快。' } },
    { id: 'n5-14-v-takushii', word: 'タクシー', reading: 'タクシー', meaning: '計程車', pos: '名詞', example: { ja: 'タクシーは高いです。', kana: 'タクシーはたかいです。', zh: '計程車很貴。' } },
    { id: 'n5-14-v-fune', word: '船', reading: 'ふね', meaning: '船', pos: '名詞', example: { ja: '船は飛行機より遅いです。', kana: 'ふねはひこうきよりおそいです。', zh: '船比飛機慢。' } },
    { id: 'n5-14-v-noru', word: '乗る', reading: 'のる', meaning: '搭乘、騎', pos: '動詞(五段)', example: { ja: '毎朝、地下鉄に乗ります。', kana: 'まいあさ、ちかてつにのります。', zh: '每天早上搭地鐵。' }, note: '搭乘的交通工具用「に」：×電車を乗ります。' },
    { id: 'n5-14-v-dochira', word: 'どちら', reading: 'どちら', meaning: '哪一個（兩者之中）', pos: '疑問詞', example: { ja: 'コーヒーと紅茶と、どちらが好きですか。', kana: 'コーヒーとこうちゃと、どちらがすきですか。', zh: '咖啡和紅茶，你比較喜歡哪個？' }, note: '口語可說「どっち」。' },
  ],
  grammar: [
    {
      id: 'n5-14-g-yori-hou',
      pattern: 'AはBより〜；AとBとどちらが〜か／Aのほうが〜',
      meaning: 'A 比 B……；A 和 B 哪個比較……？／A 比較……',
      formation: '名詞A＋は＋名詞B＋より＋形容詞＋です；AとBと、どちらが＋形容詞＋ですか → Aのほうが＋形容詞＋です',
      explanation: '「より」接在被比較的對象後面，意思是「比起B」。要問兩者中哪一個時用「どちらが」，回答用「〜のほうが」。也可以合起來說「AのほうがBより〜」。',
      examples: [
        { ja: '地下鉄はバスより速いです。', kana: 'ちかてつはバスよりはやいです。', zh: '地鐵比公車快。' },
        { ja: '夏と冬と、どちらが好きですか。', kana: 'なつとふゆと、どちらがすきですか。', zh: '夏天和冬天，你比較喜歡哪個？' },
        { ja: '冬のほうが好きです。', kana: 'ふゆのほうがすきです。', zh: '我比較喜歡冬天。' },
        { ja: 'タクシーのほうが電車より高いです。', kana: 'タクシーのほうがでんしゃよりたかいです。', zh: '計程車比電車貴。' },
      ],
      pitfalls: '語序和中文不同：中文「A比B快」，日文是「AはBより速い」，「より」放在B後面。比較兩者用「どちら」，不能用「どれ」或「何」。',
    },
    {
      id: 'n5-14-g-ichiban',
      pattern: '〜の中で〜がいちばん〜',
      meaning: '在……之中，……最……',
      formation: '名詞（範圍）＋の中で＋疑問詞＋が＋いちばん＋形容詞＋ですか → 名詞＋が＋いちばん＋形容詞＋です',
      explanation: '用於三個以上的比較。「〜の中で」設定範圍，「いちばん」是「最」。疑問詞依對象改變：人用「だれ」、地點用「どこ」、時間季節用「いつ」、東西用「どれ」或「何」。',
      examples: [
        { ja: '季節の中で、いつがいちばん好きですか。', kana: 'きせつのなかで、いつがいちばんすきですか。', zh: '四季之中，你最喜歡哪個季節？' },
        { ja: '秋がいちばん好きです。', kana: 'あきがいちばんすきです。', zh: '我最喜歡秋天。' },
        { ja: '電車とバスとタクシーの中で、どれがいちばん速いですか。', kana: 'でんしゃとバスとタクシーのなかで、どれがいちばんはやいですか。', zh: '電車、公車和計程車之中，哪個最快？' },
        { ja: '家族の中で、だれがいちばん背が高いですか。', kana: 'かぞくのなかで、だれがいちばんせがたかいですか。', zh: '家人之中，誰最高？' },
      ],
      pitfalls: '疑問詞後面用「が」，不用「は」：×何はいちばん。三者以上不要用「どちら」。「いちばん」漢字是「一番」。',
    },
  ],
  exercises: [
    { id: 'n5-14-x-1', type: 'cloze', grammarId: 'n5-14-g-yori-hou', sentence: '地下鉄はバス＿＿速いです。', answers: ['より'], zh: '地鐵比公車快。' },
    { id: 'n5-14-x-2', type: 'cloze', grammarId: 'n5-14-g-yori-hou', sentence: '夏と冬と、＿＿が好きですか。', answers: ['どちら', 'どっち'], zh: '夏天和冬天，你比較喜歡哪個？' },
    { id: 'n5-14-x-3', type: 'cloze', grammarId: 'n5-14-g-yori-hou', sentence: '冬の＿＿が好きです。', answers: ['ほう', '方'], zh: '我比較喜歡冬天。' },
    { id: 'n5-14-x-4', type: 'reorder', grammarId: 'n5-14-g-yori-hou', tokens: ['飛行機', 'は', '船', 'より', '速い', 'です'], zh: '飛機比船快。' },
    { id: 'n5-14-x-5', type: 'translate', grammarId: 'n5-14-g-yori-hou', zh: '計程車比公車貴。', answers: ['タクシーはバスより高いです', 'タクシーはバスよりたかいです', 'タクシーのほうがバスより高いです', 'タクシーのほうがバスよりたかいです'] },
    { id: 'n5-14-x-6', type: 'choice', grammarId: 'n5-14-g-yori-hou', prompt: '「台北比高雄冷」的正確說法是？', options: ['台北は高雄より寒いです。', '高雄は台北より寒いです。', '台北より高雄は寒いです。'], answer: 0, explanation: '「より」接在被比較的對象（高雄）後面：台北は高雄より寒い。' },
    { id: 'n5-14-x-7', type: 'cloze', grammarId: 'n5-14-g-ichiban', sentence: '季節の＿＿で、秋がいちばん好きです。', answers: ['なか', '中'], zh: '四季之中，我最喜歡秋天。' },
    { id: 'n5-14-x-8', type: 'cloze', grammarId: 'n5-14-g-ichiban', sentence: '家族の中で、＿＿がいちばん背が高いですか。', answers: ['だれ', '誰'], zh: '家人之中，誰最高？' },
    { id: 'n5-14-x-9', type: 'choice', grammarId: 'n5-14-g-ichiban', prompt: '「日本の中で、＿＿がいちばんきれいですか。」空格應填？', options: ['どこ', 'だれ', 'いつ'], answer: 0, explanation: '問「地方」用「どこ」。' },
    { id: 'n5-14-x-10', type: 'reorder', grammarId: 'n5-14-g-ichiban', tokens: ['季節', 'の', '中で', '冬', 'が', 'いちばん', '好きです'], zh: '四季之中，我最喜歡冬天。' },
    { id: 'n5-14-x-11', type: 'translate', grammarId: 'n5-14-g-ichiban', zh: '四季之中，我最喜歡春天。', answers: ['季節の中で春がいちばん好きです', 'きせつのなかではるがいちばんすきです', '季節の中で、春がいちばん好きです', 'きせつのなかで、はるがいちばんすきです', '季節の中で春が一番好きです'] },
    { id: 'n5-14-x-12', type: 'choice', grammarId: 'n5-14-g-ichiban', prompt: '「電車とバスとタクシーの中で、＿＿がいちばん速いですか。」空格應填？', options: ['どちら', 'どれ', 'だれ'], answer: 1, explanation: '三個以上的東西用「どれ」；「どちら」只用於兩者之間。' },
  ],
};

export default unit;
