import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n5-01',
  level: 'N5',
  index: 1,
  title: '自我介紹：〜は〜です',
  summary: '能用「は」「です／じゃありません」介紹自己的名字、國籍與職業，並用「か」發問。',
  vocab: [
    { id: 'n5-01-v-watashi', word: '私', reading: 'わたし', meaning: '我', pos: '代名詞', example: { ja: '私は陳です。', kana: 'わたしはちんです。', zh: '我姓陳。' } },
    { id: 'n5-01-v-gakusei', word: '学生', reading: 'がくせい', meaning: '學生', pos: '名詞', example: { ja: '私は学生じゃありません。', kana: 'わたしはがくせいじゃありません。', zh: '我不是學生。' } },
    { id: 'n5-01-v-kaishain', word: '会社員', reading: 'かいしゃいん', meaning: '公司職員、上班族', pos: '名詞', example: { ja: '父は会社員です。', kana: 'ちちはかいしゃいんです。', zh: '我爸爸是上班族。' } },
    { id: 'n5-01-v-sensei', word: '先生', reading: 'せんせい', meaning: '老師；醫生（尊稱）', pos: '名詞', example: { ja: '田中さんは先生です。', kana: 'たなかさんはせんせいです。', zh: '田中先生是老師。' }, note: '不能用來稱呼自己的職業，自稱老師要說「教師（きょうし）」。' },
    { id: 'n5-01-v-isha', word: '医者', reading: 'いしゃ', meaning: '醫生', pos: '名詞', example: { ja: '兄は医者です。', kana: 'あにはいしゃです。', zh: '我哥哥是醫生。' } },
    { id: 'n5-01-v-taiwanjin', word: '台湾人', reading: 'たいわんじん', meaning: '台灣人', pos: '名詞', example: { ja: '私は台湾人です。', kana: 'わたしはたいわんじんです。', zh: '我是台灣人。' } },
    { id: 'n5-01-v-nihonjin', word: '日本人', reading: 'にほんじん', meaning: '日本人', pos: '名詞', example: { ja: '山田さんは日本人ですか。', kana: 'やまださんはにほんじんですか。', zh: '山田先生是日本人嗎？' } },
    { id: 'n5-01-v-namae', word: '名前', reading: 'なまえ', meaning: '名字', pos: '名詞', example: { ja: 'お名前は何ですか。', kana: 'おなまえはなんですか。', zh: '您叫什麼名字？' } },
    { id: 'n5-01-v-hajimemashite', word: 'はじめまして', reading: 'はじめまして', meaning: '初次見面', pos: '表現', example: { ja: 'はじめまして、林です。', kana: 'はじめまして、りんです。', zh: '初次見面，我姓林。' } },
    { id: 'n5-01-v-yoroshiku', word: 'よろしくお願いします', reading: 'よろしくおねがいします', meaning: '請多指教', pos: '表現', example: { ja: 'どうぞよろしくお願いします。', kana: 'どうぞよろしくおねがいします。', zh: '請多多指教。' } },
  ],
  grammar: [
    {
      id: 'n5-01-g-wa-desu',
      pattern: 'AはBです／じゃありません',
      meaning: 'A 是 B／A 不是 B',
      formation: '名詞＋は＋名詞＋です（否定：じゃありません／ではありません）',
      explanation: '「は」標示主題，讀作「わ」。「です」讓句子變成禮貌的肯定句；否定把「です」換成「じゃありません」（口語）或「ではありません」（較正式）。',
      examples: [
        { ja: '私は会社員です。', kana: 'わたしはかいしゃいんです。', zh: '我是上班族。' },
        { ja: '林さんは学生じゃありません。', kana: 'りんさんはがくせいじゃありません。', zh: '林先生不是學生。' },
        { ja: '私は日本人ではありません。', kana: 'わたしはにほんじんではありません。', zh: '我不是日本人。' },
      ],
      pitfalls: '主題助詞寫成「は」但唸「わ」；輸入時請打 ha。介紹自己時不要加「さん」。',
    },
    {
      id: 'n5-01-g-ka',
      pattern: '〜ですか',
      meaning: '……嗎？（疑問句）',
      formation: '句尾＋か',
      explanation: '在禮貌句尾加上「か」就變成疑問句，不需要改變語序。回答用「はい、そうです」或「いいえ、〜じゃありません」。',
      examples: [
        { ja: '田中さんは先生ですか。', kana: 'たなかさんはせんせいですか。', zh: '田中先生是老師嗎？' },
        { ja: 'はい、そうです。', kana: 'はい、そうです。', zh: '是的，沒錯。' },
        { ja: 'いいえ、医者じゃありません。', kana: 'いいえ、いしゃじゃありません。', zh: '不，不是醫生。' },
      ],
      pitfalls: '日文正式書寫的疑問句通常用「。」而不是「？」。',
    },
  ],
  exercises: [
    { id: 'n5-01-x-1', type: 'cloze', grammarId: 'n5-01-g-wa-desu', sentence: '私＿＿台湾人です。', answers: ['は'], zh: '我是台灣人。', explanation: '「は」標示主題。' },
    { id: 'n5-01-x-2', type: 'cloze', grammarId: 'n5-01-g-wa-desu', sentence: '山田さんは学生＿＿。', answers: ['じゃありません', 'ではありません'], zh: '山田先生不是學生。' },
    { id: 'n5-01-x-3', type: 'reorder', grammarId: 'n5-01-g-wa-desu', tokens: ['父', 'は', '会社員', 'です'], zh: '我爸爸是上班族。' },
    { id: 'n5-01-x-4', type: 'translate', grammarId: 'n5-01-g-wa-desu', zh: '我是醫生。', answers: ['私は医者です', 'わたしはいしゃです'] },
    { id: 'n5-01-x-5', type: 'choice', grammarId: 'n5-01-g-wa-desu', prompt: '「我不是老師」的正確說法是？', options: ['私は先生です。', '私は先生じゃありません。', '私は先生ですか。', '私の先生です。'], answer: 1 },
    { id: 'n5-01-x-6', type: 'cloze', grammarId: 'n5-01-g-ka', sentence: '田中さんは日本人です＿＿。', answers: ['か'], zh: '田中先生是日本人嗎？' },
    { id: 'n5-01-x-7', type: 'reorder', grammarId: 'n5-01-g-ka', tokens: ['お名前', 'は', '何', 'です', 'か'], zh: '您叫什麼名字？' },
    { id: 'n5-01-x-8', type: 'translate', grammarId: 'n5-01-g-ka', zh: '林先生是學生嗎？', answers: ['林さんは学生ですか', 'りんさんはがくせいですか'] },
    { id: 'n5-01-x-9', type: 'choice', grammarId: 'n5-01-g-ka', prompt: '「先生ですか。」若答案是否定，應回答？', options: ['はい、そうです。', 'いいえ、先生じゃありません。', 'いいえ、先生です。'], answer: 1 },
    { id: 'n5-01-x-10', type: 'cloze', grammarId: 'n5-01-g-ka', sentence: 'はい、＿＿です。', answers: ['そう'], zh: '是的，沒錯。' },
  ],
};

export default unit;
