import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n4-05',
  level: 'N4',
  index: 5,
  title: '可能形',
  summary: '能把動詞變成可能形，說出自己會做、能做的技能與語言能力。',
  vocab: [
    { id: 'n4-05-v-unten', word: '運転', reading: 'うんてん', meaning: '駕駛', pos: '名詞・する動詞', example: { ja: '父は車の運転が上手です。', kana: 'ちちはくるまのうんてんがじょうずです。', zh: '爸爸很會開車。' } },
    { id: 'n4-05-v-honyaku', word: '翻訳', reading: 'ほんやく', meaning: '翻譯（筆譯）', pos: '名詞・する動詞', example: { ja: 'このメールを日本語に翻訳してください。', kana: 'このメールをにほんごにほんやくしてください。', zh: '請把這封信翻譯成日文。' } },
    { id: 'n4-05-v-hatsuon', word: '発音', reading: 'はつおん', meaning: '發音', pos: '名詞', example: { ja: '日本語の発音はあまり難しくないです。', kana: 'にほんごのはつおんはあまりむずかしくないです。', zh: '日文的發音不太難。' } },
    { id: 'n4-05-v-bunpou', word: '文法', reading: 'ぶんぽう', meaning: '文法', pos: '名詞', example: { ja: 'この文法がよく分かりません。', kana: 'このぶんぽうがよくわかりません。', zh: '這個文法我不太懂。' } },
    { id: 'n4-05-v-tango', word: '単語', reading: 'たんご', meaning: '單字', pos: '名詞', example: { ja: '毎日単語を十個覚えます。', kana: 'まいにちたんごをじゅっこおぼえます。', zh: '每天背十個單字。' } },
    { id: 'n4-05-v-ji', word: '字', reading: 'じ', meaning: '字、字跡', pos: '名詞', example: { ja: '林さんはきれいな字が書けます。', kana: 'りんさんはきれいなじがかけます。', zh: '林小姐能寫一手漂亮的字。' } },
    { id: 'n4-05-v-suiei', word: '水泳', reading: 'すいえい', meaning: '游泳（運動項目）', pos: '名詞', example: { ja: '水泳は体にいいです。', kana: 'すいえいはからだにいいです。', zh: '游泳對身體很好。' } },
    { id: 'n4-05-v-juudou', word: '柔道', reading: 'じゅうどう', meaning: '柔道', pos: '名詞', example: { ja: '兄は柔道ができます。', kana: 'あにはじゅうどうができます。', zh: '哥哥會柔道。' } },
    { id: 'n4-05-v-kyoumi', word: '興味', reading: 'きょうみ', meaning: '興趣', pos: '名詞', example: { ja: '日本の文化に興味があります。', kana: 'にほんのぶんかにきょうみがあります。', zh: '我對日本文化有興趣。' }, note: '「對〜有興趣」說「〜に興味がある」，助詞用「に」。' },
    { id: 'n4-05-v-fukushuu', word: '復習', reading: 'ふくしゅう', meaning: '複習', pos: '名詞・する動詞', example: { ja: '授業のあとで復習します。', kana: 'じゅぎょうのあとでふくしゅうします。', zh: '下課後複習。' }, note: '預習是「予習（よしゅう）」。' },
  ],
  grammar: [
    {
      id: 'n4-05-g-potential',
      pattern: '可能形（書ける・食べられる）',
      meaning: '能……、會……',
      formation: '五段：う段→え段＋る（書く→書ける、話す→話せる）；一段：る→られる（食べる→食べられる）；来る→来られる（こられる）；する→できる',
      explanation: '可能形表示能力（會游泳）或在某情況下的可能性（這裡可以吃）。變成可能形的動詞都會變成一段動詞，所以可以再變成「〜ます」「〜ない」「〜た」。口語中一段動詞常說「見れる」「食べれる」（ら抜き言葉），但考試與正式場合請用「られる」。',
      examples: [
        { ja: '私は漢字が書けます。', kana: 'わたしはかんじがかけます。', zh: '我會寫漢字。' },
        { ja: '辛い料理が食べられません。', kana: 'からいりょうりがたべられません。', zh: '我不能吃辣的菜。' },
        { ja: '明日のパーティーに来られますか。', kana: 'あしたのパーティーにこられますか。', zh: '明天的派對你能來嗎？' },
        { ja: 'ピアノが弾けますか。', kana: 'ピアノがひけますか。', zh: '你會彈鋼琴嗎？' },
      ],
      pitfalls: '「する」的可能形是「できる」（しられる ✗）。五段動詞不要套一段規則（書かれる ✗ → 書ける；「書かれる」是被動形）。「帰る」「入る」是五段，可能形是「帰れる」「入れる」。',
    },
    {
      id: 'n4-05-g-ga-potential',
      pattern: '〜が＋可能形',
      meaning: '（能做某事）時，受詞改用「が」',
      formation: '名詞＋が＋可能形（原本的「を」通常改成「が」；に・で・へ不變）',
      explanation: '動詞變成可能形後，原本表示受詞的「を」通常改成「が」，例如「日本語を話す→日本語が話せる」。其他助詞如「に」「で」「へ」保持不變。可能形和 N5 學過的「〜ことができます」意思幾乎一樣，但可能形更口語、更常用。',
      examples: [
        { ja: '私は日本語が話せます。', kana: 'わたしはにほんごがはなせます。', zh: '我會說日文。' },
        { ja: '英語で手紙が書けます。', kana: 'えいごでてがみがかけます。', zh: '我能用英文寫信。' },
        { ja: 'この店ではおいしいラーメンが食べられます。', kana: 'このみせではおいしいラーメンがたべられます。', zh: '在這家店可以吃到好吃的拉麵。' },
        { ja: '車の運転ができますか。', kana: 'くるまのうんてんができますか。', zh: '你會開車嗎？' },
      ],
      pitfalls: '「日本語を話せます」在口語中也聽得到，但標準說法是「が」。「名詞＋ができる」前面不能再用「を」（運転をできます 較不自然；車を運転ができます ✗ → 車の運転ができます／車が運転できます）。',
    },
  ],
  exercises: [
    { id: 'n4-05-x-1', type: 'cloze', grammarId: 'n4-05-g-potential', sentence: '私は漢字が少し＿＿。', answers: ['書けます', 'かけます'], zh: '我會寫一點漢字。', hint: '書く→可能形（ます形）' },
    { id: 'n4-05-x-2', type: 'cloze', grammarId: 'n4-05-g-potential', sentence: '辛い料理は＿＿。', answers: ['食べられません', 'たべられません'], zh: '我不能吃辣的菜。', hint: '食べる→可能形（ません）' },
    { id: 'n4-05-x-3', type: 'choice', grammarId: 'n4-05-g-potential', prompt: '「する」的可能形是？', options: ['しれる', 'される', 'できる', 'しられる'], answer: 2 },
    { id: 'n4-05-x-4', type: 'choice', grammarId: 'n4-05-g-potential', prompt: '「来る」的可能形（正式說法）是？', options: ['きられる', 'こられる', 'くられる'], answer: 1, explanation: '口語常說「これる」，但正式寫法是「こられる」。' },
    { id: 'n4-05-x-5', type: 'reorder', grammarId: 'n4-05-g-potential', tokens: ['明日', 'の', 'パーティー', 'に', '来られますか'], zh: '明天的派對你能來嗎？' },
    { id: 'n4-05-x-6', type: 'translate', grammarId: 'n4-05-g-potential', zh: '我會游泳。（禮貌體）', answers: ['私は泳げます', 'わたしはおよげます', '泳げます', 'およげます'] },
    { id: 'n4-05-x-7', type: 'cloze', grammarId: 'n4-05-g-ga-potential', sentence: '林さんは英語＿＿話せます。', answers: ['が', 'を'], zh: '林先生會說英文。', explanation: '標準用「が」；口語中「を」也聽得到。' },
    { id: 'n4-05-x-8', type: 'choice', grammarId: 'n4-05-g-ga-potential', prompt: '哪一句正確？', options: ['私は車を運転ができます。', '私は車の運転ができます。', '私は車が運転ができます。'], answer: 1, explanation: '「名詞＋ができる」時，前面的名詞用「の」連接：車の運転ができる。' },
    { id: 'n4-05-x-9', type: 'reorder', grammarId: 'n4-05-g-ga-potential', tokens: ['私', 'は', 'ピアノ', 'が', '弾けます'], zh: '我會彈鋼琴。' },
    { id: 'n4-05-x-10', type: 'translate', grammarId: 'n4-05-g-ga-potential', zh: '你會說日文嗎？（禮貌體）', answers: ['日本語が話せますか', 'にほんごがはなせますか', '日本語を話せますか', 'にほんごをはなせますか'] },
    { id: 'n4-05-x-11', type: 'cloze', grammarId: 'n4-05-g-ga-potential', sentence: '図書館＿＿本が借りられます。', answers: ['で'], zh: '在圖書館可以借書。', explanation: '只有「を」會改成「が」，表示場所的「で」不變。' },
    { id: 'n4-05-x-12', type: 'translate', grammarId: 'n4-05-g-ga-potential', zh: '這個漢字我不會唸。（禮貌體）', answers: ['この漢字が読めません', 'このかんじがよめません', 'この漢字は読めません', 'このかんじはよめません'] },
  ],
};

export default unit;
