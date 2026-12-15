import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n5-12',
  level: 'N5',
  index: 12,
  title: '會做什麼：辞書形・〜ことができます・趣味は〜ことです',
  summary: '學會動詞辭書形，能用「〜ことができます」說自己會什麼，並用「趣味は〜ことです」介紹興趣。',
  vocab: [
    { id: 'n5-12-v-shumi', word: '趣味', reading: 'しゅみ', meaning: '興趣、嗜好', pos: '名詞', example: { ja: '私の趣味は旅行です。', kana: 'わたしのしゅみはりょこうです。', zh: '我的興趣是旅行。' }, note: '日文「趣味」是「嗜好」，不是中文「有趣」的意思。' },
    { id: 'n5-12-v-oyogu', word: '泳ぐ', reading: 'およぐ', meaning: '游泳', pos: '動詞(五段)', example: { ja: '夏は海で泳ぎます。', kana: 'なつはうみでおよぎます。', zh: '夏天在海裡游泳。' } },
    { id: 'n5-12-v-hiku', word: '弾く', reading: 'ひく', meaning: '彈（樂器）', pos: '動詞(五段)', example: { ja: '姉はギターを弾くことができます。', kana: 'あねはギターをひくことができます。', zh: '姊姊會彈吉他。' }, note: '和「引く（拉）」同音不同字。' },
    { id: 'n5-12-v-piano', word: 'ピアノ', reading: 'ピアノ', meaning: '鋼琴', pos: '名詞', example: { ja: '毎日ピアノを練習します。', kana: 'まいにちピアノをれんしゅうします。', zh: '每天練習鋼琴。' } },
    { id: 'n5-12-v-untensuru', word: '運転する', reading: 'うんてんする', meaning: '開（車）、駕駛', pos: '動詞(不規則)', example: { ja: '父は毎日車を運転します。', kana: 'ちちはまいにちくるまをうんてんします。', zh: '爸爸每天開車。' } },
    { id: 'n5-12-v-kanji', word: '漢字', reading: 'かんじ', meaning: '漢字', pos: '名詞', example: { ja: '漢字を書くことができますか。', kana: 'かんじをかくことができますか。', zh: '你會寫漢字嗎？' } },
    { id: 'n5-12-v-tsukuru', word: '作る', reading: 'つくる', meaning: '做、製作', pos: '動詞(五段)', example: { ja: '母はケーキを作りました。', kana: 'はははケーキをつくりました。', zh: '媽媽做了蛋糕。' } },
    { id: 'n5-12-v-e', word: '絵', reading: 'え', meaning: '畫、圖畫', pos: '名詞', example: { ja: '妹の趣味は絵をかくことです。', kana: 'いもうとのしゅみはえをかくことです。', zh: '妹妹的興趣是畫畫。' }, note: '畫畫說「絵をかく」（漢字可寫「描く」）。' },
    { id: 'n5-12-v-utau', word: '歌う', reading: 'うたう', meaning: '唱（歌）', pos: '動詞(五段)', example: { ja: '日本の歌を歌うことができます。', kana: 'にほんのうたをうたうことができます。', zh: '我會唱日文歌。' } },
    { id: 'n5-12-v-jitensha', word: '自転車', reading: 'じてんしゃ', meaning: '腳踏車', pos: '名詞', example: { ja: '自転車で学校へ行きます。', kana: 'じてんしゃでがっこうへいきます。', zh: '騎腳踏車去學校。' }, note: '「騎腳踏車」說「自転車に乗る」，助詞用「に」。' },
    { id: 'n5-12-v-sukoshi', word: '少し', reading: 'すこし', meaning: '一點點、稍微', pos: '副詞', example: { ja: '日本語が少しできます。', kana: 'にほんごがすこしできます。', zh: '我會一點日文。' } },
  ],
  grammar: [
    {
      id: 'n5-12-g-koto-ga-dekiru',
      pattern: '辞書形＋ことができます',
      meaning: '會……、能夠……',
      formation: '辭書形：五段 ます前的い段→う段（泳ぎます→泳ぐ）／一段 ます→る（借ります→借りる）／します→する、来ます→くる；辭書形＋ことができます（名詞＋ができます）',
      explanation: '辭書形就是字典裡查到的原形。在辭書形後加「こと」把動作變成名詞，再接「ができます」，表示有能力做某事，或在某處可以做某事。名詞可以直接接「ができます」，例如「日本語ができます」。',
      examples: [
        { ja: '私は泳ぐことができます。', kana: 'わたしはおよぐことができます。', zh: '我會游泳。' },
        { ja: '林さんは漢字を読むことができます。', kana: 'りんさんはかんじをよむことができます。', zh: '林先生會讀漢字。' },
        { ja: '父は車を運転することができます。', kana: 'ちちはくるまをうんてんすることができます。', zh: '爸爸會開車。' },
        { ja: 'この図書館で本を借りることができます。', kana: 'このとしょかんでほんをかりることができます。', zh: '在這間圖書館可以借書。' },
        { ja: '陳さんは英語ができます。', kana: 'ちんさんはえいごができます。', zh: '陳先生會英文。' },
      ],
      pitfalls: '不能接ます形：×泳ぎますことができます。助詞是「が」：×ことをできます。否定是「〜ことができません」。',
    },
    {
      id: 'n5-12-g-shumi',
      pattern: '趣味は〜ことです',
      meaning: '（我的）興趣是……',
      formation: '趣味は＋動詞辭書形＋ことです（或：趣味は＋名詞＋です）',
      explanation: '介紹興趣時，如果興趣是一個動作，要用「辭書形＋こと」把它變成名詞，才能放進「〜は〜です」的句子裡。興趣本身是名詞時（旅行、音楽）就直接接「です」。',
      examples: [
        { ja: '私の趣味は歌を歌うことです。', kana: 'わたしのしゅみはうたをうたうことです。', zh: '我的興趣是唱歌。' },
        { ja: '姉の趣味はピアノを弾くことです。', kana: 'あねのしゅみはピアノをひくことです。', zh: '姊姊的興趣是彈鋼琴。' },
        { ja: '父の趣味は料理を作ることです。', kana: 'ちちのしゅみはりょうりをつくることです。', zh: '爸爸的興趣是做菜。' },
        { ja: '趣味は何ですか。', kana: 'しゅみはなんですか。', zh: '你的興趣是什麼？' },
      ],
      pitfalls: '動詞不能直接接「です」：×趣味は泳ぐです、×趣味は泳ぎます。正確是「趣味は泳ぐことです」。',
    },
  ],
  exercises: [
    { id: 'n5-12-x-1', type: 'cloze', grammarId: 'n5-12-g-koto-ga-dekiru', sentence: '私はピアノを弾く＿＿ができます。', answers: ['こと'], zh: '我會彈鋼琴。' },
    { id: 'n5-12-x-2', type: 'choice', grammarId: 'n5-12-g-koto-ga-dekiru', prompt: '「泳ぎます」的辭書形是？', options: ['およぐ', 'およく', 'およぎる'], answer: 0, explanation: '五段動詞把ます前的い段音改成う段：ぎ→ぐ。' },
    { id: 'n5-12-x-3', type: 'cloze', grammarId: 'n5-12-g-koto-ga-dekiru', sentence: '父は車を＿＿ことができます。', answers: ['うんてんする', '運転する'], zh: '爸爸會開車。', hint: '運転します' },
    { id: 'n5-12-x-4', type: 'reorder', grammarId: 'n5-12-g-koto-ga-dekiru', tokens: ['私', 'は', '漢字', 'を', '書く', 'こと', 'が', 'できます'], zh: '我會寫漢字。' },
    { id: 'n5-12-x-5', type: 'translate', grammarId: 'n5-12-g-koto-ga-dekiru', zh: '我會游泳。', answers: ['私は泳ぐことができます', 'わたしはおよぐことができます', '泳ぐことができます', 'およぐことができます'] },
    { id: 'n5-12-x-6', type: 'choice', grammarId: 'n5-12-g-koto-ga-dekiru', prompt: '下列哪一句正確？', options: ['日本語を話すことができます。', '日本語を話しますことができます。', '日本語を話すことをできます。'], answer: 0, explanation: '「こと」前接辭書形，後面的助詞用「が」。' },
    { id: 'n5-12-x-7', type: 'cloze', grammarId: 'n5-12-g-shumi', sentence: '私の趣味は絵をかく＿＿です。', answers: ['こと'], zh: '我的興趣是畫畫。' },
    { id: 'n5-12-x-8', type: 'cloze', grammarId: 'n5-12-g-shumi', sentence: '姉の＿＿は歌を歌うことです。', answers: ['しゅみ', '趣味'], zh: '姊姊的興趣是唱歌。' },
    { id: 'n5-12-x-9', type: 'reorder', grammarId: 'n5-12-g-shumi', tokens: ['父', 'の', '趣味', 'は', '料理', 'を', '作る', 'こと', 'です'], zh: '爸爸的興趣是做菜。' },
    { id: 'n5-12-x-10', type: 'translate', grammarId: 'n5-12-g-shumi', zh: '我的興趣是彈鋼琴。', answers: ['私の趣味はピアノを弾くことです', 'わたしのしゅみはピアノをひくことです', '趣味はピアノを弾くことです', 'しゅみはピアノをひくことです'] },
    { id: 'n5-12-x-11', type: 'choice', grammarId: 'n5-12-g-shumi', prompt: '「我的興趣是游泳」的正確說法是？', options: ['私の趣味は泳ぎます。', '私の趣味は泳ぐことです。', '私の趣味は泳ぐです。'], answer: 1, explanation: '動作要先用「辭書形＋こと」名詞化，才能接「です」。' },
    { id: 'n5-12-x-12', type: 'translate', grammarId: 'n5-12-g-shumi', zh: '你的興趣是什麼？', answers: ['趣味は何ですか', 'しゅみはなんですか', 'ご趣味は何ですか', 'ごしゅみはなんですか'] },
  ],
};

export default unit;
