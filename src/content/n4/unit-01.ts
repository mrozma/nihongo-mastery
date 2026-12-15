import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n4-01',
  level: 'N4',
  index: 1,
  title: '普通形（常體）會話',
  summary: '能把動詞、形容詞、名詞句改成普通形，用常體和朋友聊天、發問與回答。',
  vocab: [
    { id: 'n4-01-v-hisashiburi', word: '久しぶり', reading: 'ひさしぶり', meaning: '好久不見；隔了好久', pos: 'な形容詞・表現', example: { ja: '久しぶり！元気だった？', kana: 'ひさしぶり！げんきだった？', zh: '好久不見！最近好嗎？' }, note: '對長輩說「お久しぶりです」。' },
    { id: 'n4-01-v-saikin', word: '最近', reading: 'さいきん', meaning: '最近', pos: '名詞・副詞', example: { ja: '最近、忙しい？', kana: 'さいきん、いそがしい？', zh: '最近忙嗎？' } },
    { id: 'n4-01-v-renraku', word: '連絡', reading: 'れんらく', meaning: '聯絡', pos: '名詞・する動詞', example: { ja: 'あとで連絡するね。', kana: 'あとでれんらくするね。', zh: '等一下再聯絡你喔。' } },
    { id: 'n4-01-v-yakusoku', word: '約束', reading: 'やくそく', meaning: '約定、承諾', pos: '名詞・する動詞', example: { ja: '約束、忘れないでね。', kana: 'やくそく、わすれないでね。', zh: '別忘了我們的約定喔。' } },
    { id: 'n4-01-v-youji', word: '用事', reading: 'ようじ', meaning: '（要辦的）事情', pos: '名詞', example: { ja: 'ごめん、今日は用事がある。', kana: 'ごめん、きょうはようじがある。', zh: '抱歉，我今天有事。' }, note: '婉拒邀約時常說「用事がある」。' },
    { id: 'n4-01-v-joudan', word: '冗談', reading: 'じょうだん', meaning: '玩笑', pos: '名詞', example: { ja: '冗談だよ。', kana: 'じょうだんだよ。', zh: '開玩笑的啦。' } },
    { id: 'n4-01-v-sasou', word: '誘う', reading: 'さそう', meaning: '邀約、約（人）', pos: '動詞(五段)', example: { ja: '昨日、友達を映画に誘った。', kana: 'きのう、ともだちをえいがにさそった。', zh: '昨天約了朋友去看電影。' }, note: '約人做某事用「人を〜に誘う」。' },
    { id: 'n4-01-v-kaiwa', word: '会話', reading: 'かいわ', meaning: '對話、會話', pos: '名詞', example: { ja: '友達との会話は楽しい。', kana: 'ともだちとのかいわはたのしい。', zh: '和朋友聊天很開心。' } },
    { id: 'n4-01-v-okureru', word: '遅れる', reading: 'おくれる', meaning: '遲到、晚了', pos: '動詞(一段)', example: { ja: 'ごめん、ちょっと遅れる。', kana: 'ごめん、ちょっとおくれる。', zh: '抱歉，我會晚一點到。' }, note: '「遅れる」是動詞（遲到）；「遅い」是形容詞（慢、晚）。' },
    { id: 'n4-01-v-atsumaru', word: '集まる', reading: 'あつまる', meaning: '聚集、集合', pos: '動詞(五段)', example: { ja: '明日、みんなで駅に集まる？', kana: 'あした、みんなでえきにあつまる？', zh: '明天大家要在車站集合嗎？' } },
  ],
  grammar: [
    {
      id: 'n4-01-g-plain-form',
      pattern: '普通形（常體）',
      meaning: '不加です／ます的口語說法，用於朋友、家人之間',
      formation: '動詞：書く／書かない／書いた／書かなかった；い形容詞：高い／高くない／高かった／高くなかった；な形容詞・名詞：静かだ／静かじゃない／静かだった／静かじゃなかった',
      explanation: '普通形是把「です／ます」拿掉後的形式，和朋友、家人或晚輩說話時使用。動詞用辭書形、ない形、た形；い形容詞直接結束句子；な形容詞與名詞的肯定加「だ」，但口語中「だ」常省略或改成「だよ」。普通形也是之後許多句型（と思う、とき、名詞修飾）的接續基礎，一定要熟。',
      examples: [
        { ja: '昨日はすごく忙しかった。', kana: 'きのうはすごくいそがしかった。', zh: '昨天超忙的。' },
        { ja: '今日は雨じゃない。', kana: 'きょうはあめじゃない。', zh: '今天沒下雨。' },
        { ja: '宿題、もうやった？', kana: 'しゅくだい、もうやった？', zh: '作業寫了沒？' },
        { ja: 'このケーキ、おいしくない。', kana: 'このケーキ、おいしくない。', zh: '這個蛋糕不好吃。' },
      ],
      pitfalls: 'い形容詞後面不能加「だ」（高いだ ✗）。「行かない」的五段ない形是 あ段＋ない，「ある」的否定是「ない」（あらない ✗）。對老師、上司請維持です／ます，突然用常體會很失禮。',
    },
    {
      id: 'n4-01-g-plain-question',
      pattern: '〜？／〜の？（常體疑問句）',
      meaning: '常體的問句：……嗎？',
      formation: '普通形＋？（語調上揚）；普通形＋の？（名詞・な形容詞：〜なの？）',
      explanation: '常體疑問句通常不加「か」，直接把句尾語調上揚即可。句尾加「の」帶有「想確認、想了解情況」的語氣，較柔和，例如「どうしたの？」。名詞與な形容詞接「の」時要變成「なの」。回答時用「うん」（是）、「ううん」（不是）。',
      examples: [
        { ja: '明日、来る？——うん、行く。', kana: 'あした、くる？——うん、いく。', zh: '明天你會來嗎？——嗯，會去。' },
        { ja: 'どうしたの？', kana: 'どうしたの？', zh: '怎麼了？' },
        { ja: 'それ、本当なの？', kana: 'それ、ほんとうなの？', zh: '那是真的嗎？' },
        { ja: '明日のパーティー、来ないの？', kana: 'あしたのパーティー、こないの？', zh: '你不來明天的派對嗎？' },
      ],
      pitfalls: '常體問句加「か」（行くか？）聽起來很粗魯，多為男性用語，一般不要用。名詞直接接「の」是錯的（学生の？ ✗ → 学生なの？）。對方問「来る？」時，自己回答要從自己的角度說「行く」。',
    },
  ],
  exercises: [
    { id: 'n4-01-x-1', type: 'cloze', grammarId: 'n4-01-g-plain-form', sentence: '昨日は本当に忙し＿＿。', answers: ['かった'], zh: '昨天真的很忙。', hint: 'い形容詞過去式' },
    { id: 'n4-01-x-2', type: 'cloze', grammarId: 'n4-01-g-plain-form', sentence: '今日は雨＿＿。', answers: ['じゃない', 'ではない'], zh: '今天沒下雨。', hint: '名詞否定（常體）' },
    { id: 'n4-01-x-3', type: 'choice', grammarId: 'n4-01-g-plain-form', prompt: '「我明天不去」的常體說法是？', options: ['明日は行きません。', '明日は行かない。', '明日は行くない。', '明日は行かなかった。'], answer: 1, explanation: '「行く」的ない形是「行かない」；「行かなかった」是過去否定。' },
    { id: 'n4-01-x-4', type: 'reorder', grammarId: 'n4-01-g-plain-form', tokens: ['この', 'ケーキ', 'は', 'おいしくない'], zh: '這個蛋糕不好吃。' },
    { id: 'n4-01-x-5', type: 'translate', grammarId: 'n4-01-g-plain-form', zh: '我昨天沒喝酒。（常體）', answers: ['昨日はお酒を飲まなかった', 'きのうはおさけをのまなかった', '昨日お酒を飲まなかった', 'きのうおさけをのまなかった'] },
    { id: 'n4-01-x-6', type: 'choice', grammarId: 'n4-01-g-plain-form', prompt: '哪一句常體是錯的？', options: ['この部屋は広い。', 'この部屋は広いだ。', 'この部屋は静かだ。', 'あの人は先生だ。'], answer: 1, explanation: 'い形容詞本身就能結束句子，後面不加「だ」。' },
    { id: 'n4-01-x-7', type: 'cloze', grammarId: 'n4-01-g-plain-question', sentence: 'どうした＿＿？', answers: ['の'], zh: '怎麼了？' },
    { id: 'n4-01-x-8', type: 'cloze', grammarId: 'n4-01-g-plain-question', sentence: 'それ、本当＿＿？', answers: ['なの'], zh: '那是真的嗎？', explanation: '名詞後接「の？」時要加「な」：本当なの？' },
    { id: 'n4-01-x-9', type: 'choice', grammarId: 'n4-01-g-plain-question', prompt: '朋友問「明日、来る？」，你要去，最自然的回答是？', options: ['うん、来る。', 'うん、行く。', 'ううん、行く。'], answer: 1, explanation: '從自己的角度是「去」對方那裡，所以回答「行く」；「うん」表示肯定。' },
    { id: 'n4-01-x-10', type: 'reorder', grammarId: 'n4-01-g-plain-question', tokens: ['明日', 'の', 'パーティー', 'に', '来ない', 'の'], zh: '你不來明天的派對嗎？' },
    { id: 'n4-01-x-11', type: 'translate', grammarId: 'n4-01-g-plain-question', zh: '你明天要去打工嗎？（常體）', answers: ['明日アルバイトに行く', 'あしたアルバイトにいく', '明日はアルバイトに行く', 'あしたはアルバイトにいく', '明日アルバイトに行くの', 'あしたアルバイトにいくの'] },
    { id: 'n4-01-x-12', type: 'choice', grammarId: 'n4-01-g-plain-question', prompt: '用常體問朋友「你是學生嗎？」，哪個最自然？', options: ['学生だ？', '学生の？', '学生なの？'], answer: 2, explanation: '名詞接「の」要變成「なの」；常體問句不用「だ」結尾。也可以只說「学生？」。' },
  ],
};

export default unit;
