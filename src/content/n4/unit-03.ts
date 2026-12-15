import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n4-03',
  level: 'N4',
  index: 3,
  title: '名詞修飾（連體修飾句）',
  summary: '能把句子直接放在名詞前面修飾，描述人物的外表、個性與物品的特徵。',
  vocab: [
    { id: 'n4-03-v-kami', word: '髪', reading: 'かみ', meaning: '頭髮', pos: '名詞', example: { ja: '姉は髪が長いです。', kana: 'あねはかみがながいです。', zh: '我姊姊頭髮很長。' } },
    { id: 'n4-03-v-se', word: '背', reading: 'せ', meaning: '身高；背部', pos: '名詞', example: { ja: '兄は背が高いです。', kana: 'あにはせがたかいです。', zh: '我哥哥個子很高。' }, note: '「個子高／矮」說「背が高い／低い」。' },
    { id: 'n4-03-v-yasashii', word: '優しい', reading: 'やさしい', meaning: '溫柔、體貼', pos: 'い形容詞', example: { ja: '優しい先生が好きです。', kana: 'やさしいせんせいがすきです。', zh: '我喜歡溫柔的老師。' }, note: '同音的「易しい」是「簡單」。' },
    { id: 'n4-03-v-teinei', word: '丁寧', reading: 'ていねい', meaning: '有禮貌；仔細', pos: 'な形容詞', example: { ja: '山田さんはいつも丁寧な言葉で話します。', kana: 'やまださんはいつもていねいなことばではなします。', zh: '山田先生總是用很有禮貌的措辭說話。' } },
    { id: 'n4-03-v-majime', word: '真面目', reading: 'まじめ', meaning: '認真、老實', pos: 'な形容詞', example: { ja: '弟は真面目な学生です。', kana: 'おとうとはまじめながくせいです。', zh: '我弟弟是個認真的學生。' } },
    { id: 'n4-03-v-futoru', word: '太る', reading: 'ふとる', meaning: '變胖', pos: '動詞(五段)', example: { ja: '最近少し太りました。', kana: 'さいきんすこしふとりました。', zh: '最近胖了一點。' }, note: '描述「（現在）很胖」用「太っている」。' },
    { id: 'n4-03-v-kakkou', word: '格好', reading: 'かっこう', meaning: '外表、打扮', pos: '名詞', example: { ja: '今日の格好はすてきですね。', kana: 'きょうのかっこうはすてきですね。', zh: '你今天的打扮很好看耶。' }, note: '「かっこいい（帥）」就是從這個字來的。' },
    { id: 'n4-03-v-niru', word: '似る', reading: 'にる', meaning: '像、相似', pos: '動詞(一段)', example: { ja: '私は母に似ています。', kana: 'わたしはははににています。', zh: '我長得像媽媽。' }, note: '用「〜に似ている」，不說「〜と似ます」。' },
    { id: 'n4-03-v-hosoi', word: '細い', reading: 'ほそい', meaning: '細的、窄的', pos: 'い形容詞', example: { ja: '細い道を歩きました。', kana: 'ほそいみちをあるきました。', zh: '走了一條窄窄的路。' } },
    { id: 'n4-03-v-katachi', word: '形', reading: 'かたち', meaning: '形狀', pos: '名詞', example: { ja: '星の形のクッキーです。', kana: 'ほしのかたちのクッキーです。', zh: '這是星星形狀的餅乾。' } },
    { id: 'n4-03-v-hige', word: 'ひげ', reading: 'ひげ', meaning: '鬍子', pos: '名詞', example: { ja: 'ひげがある男の人は私の父です。', kana: 'ひげがあるおとこのひとはわたしのちちです。', zh: '留鬍子的那位男士是我爸爸。' } },
  ],
  grammar: [
    {
      id: 'n4-03-g-verb-modify',
      pattern: '動詞普通形＋名詞',
      meaning: '（做了／在做……）的＋名詞',
      formation: '動詞普通形（辭書形・ない形・た形・ている）＋名詞',
      explanation: '日文的修飾句直接放在名詞前面，不需要像中文那樣加「的（の）」。修飾句可以是現在、過去、否定或「ている」。修飾句裡的主語用「が」，也可以換成「の」，但不能用「は」。',
      examples: [
        { ja: '眼鏡をかけている人は田中さんです。', kana: 'めがねをかけているひとはたなかさんです。', zh: '戴眼鏡的人是田中先生。' },
        { ja: 'これは昨日買った本です。', kana: 'これはきのうかったほんです。', zh: '這是昨天買的書。' },
        { ja: '私が作った料理を食べてください。', kana: 'わたしがつくったりょうりをたべてください。', zh: '請吃我做的菜。' },
        { ja: 'お酒を飲まない人もいます。', kana: 'おさけをのまないひともいます。', zh: '也有不喝酒的人。' },
      ],
      pitfalls: '中文「我買的書」受「的」影響，常誤說成「私が買ったの本」✗。修飾句的主語用「は」也是錯的（私は作った料理 ✗）。修飾句的時態看那個動作本身，不是整句。',
    },
    {
      id: 'n4-03-g-adj-modify',
      pattern: '〜が＋形容詞＋名詞（特徵描述）',
      meaning: '（某部位）……的人／物',
      formation: 'い形容詞＋名詞；な形容詞＋な＋名詞；名詞＋が（の）＋形容詞＋名詞',
      explanation: '描述人或物的特徵時，常用「部位が＋形容詞」組成小句來修飾名詞，例如「背が高い人」「目が大きい猫」。小句裡的「が」可以換成「の」（髪の長い人）。形容詞的否定、過去也能直接放在名詞前：「あまり高くない時計」。',
      examples: [
        { ja: '背が高い人が林さんです。', kana: 'せがたかいひとがりんさんです。', zh: '個子高的那位是林先生。' },
        { ja: '髪の長い女の人は誰ですか。', kana: 'かみのながいおんなのひとはだれですか。', zh: '那位長頭髮的女生是誰？' },
        { ja: '親切な店員さんがいる店です。', kana: 'しんせつなてんいんさんがいるみせです。', zh: '這是一家有親切店員的店。' },
        { ja: 'あまり高くない時計がほしいです。', kana: 'あまりたかくないとけいがほしいです。', zh: '我想要不太貴的手錶。' },
      ],
      pitfalls: 'な形容詞修飾名詞要加「な」（親切人 ✗）；い形容詞後面不加「の」（高いの人 ✗）。「が→の」只能在修飾句裡換，句子主語不能隨便換成「の」。',
    },
  ],
  exercises: [
    { id: 'n4-03-x-1', type: 'cloze', grammarId: 'n4-03-g-verb-modify', sentence: 'これは昨日＿＿ケーキです。', answers: ['作った', 'つくった'], zh: '這是昨天做的蛋糕。', hint: '作る' },
    { id: 'n4-03-x-2', type: 'choice', grammarId: 'n4-03-g-verb-modify', prompt: '「我買的書」的正確說法是？', options: ['私が買ったの本', '私が買った本', '私は買った本', '私を買った本'], answer: 1, explanation: '修飾句直接接名詞，不加「の」；修飾句主語用「が」。' },
    { id: 'n4-03-x-3', type: 'reorder', grammarId: 'n4-03-g-verb-modify', tokens: ['眼鏡', 'を', 'かけている', '人', 'は', '田中さん', 'です'], zh: '戴眼鏡的人是田中先生。' },
    { id: 'n4-03-x-4', type: 'translate', grammarId: 'n4-03-g-verb-modify', zh: '這是我拍的照片。（禮貌體）', answers: ['これは私が撮った写真です', 'これはわたしがとったしゃしんです', 'これは私の撮った写真です', 'これはわたしのとったしゃしんです'] },
    { id: 'n4-03-x-5', type: 'cloze', grammarId: 'n4-03-g-verb-modify', sentence: '私＿＿住んでいる町は小さいです。', answers: ['が', 'の'], zh: '我住的城鎮很小。', explanation: '修飾句裡的主語用「が」或「の」，不用「は」。' },
    { id: 'n4-03-x-6', type: 'translate', grammarId: 'n4-03-g-verb-modify', zh: '有不喝酒的人嗎？（禮貌體）', answers: ['お酒を飲まない人はいますか', 'おさけをのまないひとはいますか'] },
    { id: 'n4-03-x-7', type: 'cloze', grammarId: 'n4-03-g-adj-modify', sentence: '林さんはとても親切＿＿人です。', answers: ['な'], zh: '林先生是非常親切的人。' },
    { id: 'n4-03-x-8', type: 'choice', grammarId: 'n4-03-g-adj-modify', prompt: '「頭髮長的女生」的正確說法是？', options: ['髪が長い女の人', '髪が長いの女の人', '髪は長い女の人', '髪が長くて女の人'], answer: 0, explanation: '「髪の長い女の人」也對；修飾句內不用「は」，い形容詞後不加「の」。' },
    { id: 'n4-03-x-9', type: 'reorder', grammarId: 'n4-03-g-adj-modify', tokens: ['背', 'が', '高い', '人', 'が', '好きです'], zh: '我喜歡個子高的人。' },
    { id: 'n4-03-x-10', type: 'translate', grammarId: 'n4-03-g-adj-modify', zh: '我想要不太貴的手錶。（禮貌體）', answers: ['あまり高くない時計がほしいです', 'あまりたかくないとけいがほしいです', 'あまり高くない時計が欲しいです'] },
    { id: 'n4-03-x-11', type: 'cloze', grammarId: 'n4-03-g-adj-modify', sentence: '目＿＿大きい猫を飼っています。', answers: ['が', 'の'], zh: '我養了一隻眼睛很大的貓。' },
    { id: 'n4-03-x-12', type: 'choice', grammarId: 'n4-03-g-adj-modify', prompt: '哪一句正確？', options: ['静かの部屋がいいです。', '静かな部屋がいいです。', '静か部屋がいいです。', '静かい部屋がいいです。'], answer: 1, explanation: 'な形容詞修飾名詞要加「な」。' },
  ],
};

export default unit;
