import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n5-02',
  level: 'N5',
  index: 2,
  title: '身邊物品：これ／それ／あれ；名詞の名詞',
  summary: '能用「これ／それ／あれ」指出身邊的東西，並用「の」說明東西是誰的、是什麼樣的。',
  vocab: [
    { id: 'n5-02-v-hon', word: '本', reading: 'ほん', meaning: '書', pos: '名詞', example: { ja: 'これは私の本です。', kana: 'これはわたしのほんです。', zh: '這是我的書。' } },
    { id: 'n5-02-v-kaban', word: 'かばん', reading: 'かばん', meaning: '包包、書包', pos: '名詞', example: { ja: 'それは林さんのかばんですか。', kana: 'それはりんさんのかばんですか。', zh: '那是林小姐的包包嗎？' } },
    { id: 'n5-02-v-tokei', word: '時計', reading: 'とけい', meaning: '時鐘、手錶', pos: '名詞', example: { ja: 'あれはだれの時計ですか。', kana: 'あれはだれのとけいですか。', zh: '那是誰的手錶？' } },
    { id: 'n5-02-v-kasa', word: 'かさ', reading: 'かさ', meaning: '傘、雨傘', pos: '名詞', example: { ja: 'これは山田さんのかさです。', kana: 'これはやまださんのかさです。', zh: '這是山田先生的傘。' }, note: '漢字寫作「傘」，但不在 N5 範圍內，初學先用假名。' },
    { id: 'n5-02-v-kagi', word: 'かぎ', reading: 'かぎ', meaning: '鑰匙；鎖', pos: '名詞', example: { ja: 'これは車のかぎです。', kana: 'これはくるまのかぎです。', zh: '這是車子的鑰匙。' } },
    { id: 'n5-02-v-jisho', word: '辞書', reading: 'じしょ', meaning: '字典、辭典', pos: '名詞', example: { ja: 'それは英語の辞書ですか。', kana: 'それはえいごのじしょですか。', zh: '那是英文字典嗎？' } },
    { id: 'n5-02-v-zasshi', word: '雑誌', reading: 'ざっし', meaning: '雜誌', pos: '名詞', example: { ja: 'あれは日本の雑誌です。', kana: 'あれはにほんのざっしです。', zh: '那是日本的雜誌。' } },
    { id: 'n5-02-v-shinbun', word: '新聞', reading: 'しんぶん', meaning: '報紙', pos: '名詞', example: { ja: 'これは台湾の新聞です。', kana: 'これはたいわんのしんぶんです。', zh: '這是台灣的報紙。' }, note: '日文「新聞」是「報紙」，不是中文的「新聞」；新聞（消息）要說「ニュース」。' },
    { id: 'n5-02-v-saifu', word: 'さいふ', reading: 'さいふ', meaning: '錢包', pos: '名詞', example: { ja: 'それは父のさいふです。', kana: 'それはちちのさいふです。', zh: '那是我爸爸的錢包。' }, note: '漢字寫作「財布」。' },
    { id: 'n5-02-v-pen', word: 'ペン', reading: 'ペン', meaning: '筆（原子筆等）', pos: '名詞', example: { ja: 'これはだれのペンですか。', kana: 'これはだれのペンですか。', zh: '這是誰的筆？' } },
    { id: 'n5-02-v-dare', word: 'だれ', reading: 'だれ', meaning: '誰', pos: '疑問詞', example: { ja: 'あの人はだれですか。', kana: 'あのひとはだれですか。', zh: '那個人是誰？' }, note: '漢字寫作「誰」。較禮貌的說法是「どなた」。' },
    { id: 'n5-02-v-nihongo', word: '日本語', reading: 'にほんご', meaning: '日語、日文', pos: '名詞', example: { ja: 'これは日本語の本です。', kana: 'これはにほんごのほんです。', zh: '這是日文書。' } },
  ],
  grammar: [
    {
      id: 'n5-02-g-kore-sore-are',
      pattern: 'これ／それ／あれは〜です',
      meaning: '這個／那個（你那邊）／那個（遠處）是～',
      formation: 'これ／それ／あれ＋は＋名詞＋です（問「哪一個」：どれですか）',
      explanation: '「これ」指靠近說話者的東西，「それ」指靠近聽話者的東西，「あれ」指離雙方都遠的東西。它們是代名詞，可以單獨當主題。問「哪一個」用「どれ」。如果要直接放在名詞前面，要改用「この／その／あの＋名詞」，例如「この本」。',
      examples: [
        { ja: 'これは時計です。', kana: 'これはとけいです。', zh: '這是手錶。' },
        { ja: 'それは何ですか。', kana: 'それはなんですか。', zh: '（你手上的）那是什麼？' },
        { ja: 'あれは新聞ですか。', kana: 'あれはしんぶんですか。', zh: '那（遠處的）是報紙嗎？' },
        { ja: 'いいえ、あれは雑誌です。', kana: 'いいえ、あれはざっしです。', zh: '不，那是雜誌。' },
      ],
      pitfalls: '中文「這」「那」只分兩種，日文分三種：對方手上或身邊的東西要用「それ」，不是「あれ」。「これ本」是錯的，後面接名詞要說「この本」。',
    },
    {
      id: 'n5-02-g-no',
      pattern: '名詞の名詞',
      meaning: '～的～（所有、內容、所屬）',
      formation: '名詞＋の＋名詞',
      explanation: '「の」連接兩個名詞，前面的名詞修飾後面的名詞，很像中文的「的」。可以表示所有（私の本）、內容（日本語の本）、產地或所屬（日本の雑誌）。前後文已經清楚時，後面的名詞可以省略：「それは私のです」（那是我的）。',
      examples: [
        { ja: 'これは私のかばんです。', kana: 'これはわたしのかばんです。', zh: '這是我的包包。' },
        { ja: 'それは日本語の辞書です。', kana: 'それはにほんごのじしょです。', zh: '那是日文字典。' },
        { ja: 'あの時計は先生のです。', kana: 'あのとけいはせんせいのです。', zh: '那支手錶是老師的。' },
      ],
      pitfalls: '中文常省略「的」（我爸爸、日文書），但日文名詞接名詞一定要有「の」：「日本語本」是錯的，要說「日本語の本」。家人稱謂也一樣：「私の父」。',
    },
  ],
  exercises: [
    { id: 'n5-02-x-1', type: 'cloze', grammarId: 'n5-02-g-kore-sore-are', sentence: '（指著自己手上的東西）＿＿は本です。', answers: ['これ'], zh: '這是書。', explanation: '東西在說話者自己身邊用「これ」。' },
    { id: 'n5-02-x-2', type: 'cloze', grammarId: 'n5-02-g-kore-sore-are', sentence: '（指著對方手上的東西）＿＿は何ですか。', answers: ['それ'], zh: '你手上那個是什麼？', explanation: '東西靠近聽話者時用「それ」，不是「あれ」。' },
    { id: 'n5-02-x-3', type: 'choice', grammarId: 'n5-02-g-kore-sore-are', prompt: '指著遠處的建築物問「那是什麼？」，應該說？', options: ['これは何ですか。', 'それは何ですか。', 'あれは何ですか。', 'どれは何ですか。'], answer: 2 },
    { id: 'n5-02-x-4', type: 'reorder', grammarId: 'n5-02-g-kore-sore-are', tokens: ['それ', 'は', '何', 'です', 'か'], zh: '那是什麼？' },
    { id: 'n5-02-x-5', type: 'translate', grammarId: 'n5-02-g-kore-sore-are', zh: '這是手錶。', answers: ['これは時計です', 'これはとけいです'] },
    { id: 'n5-02-x-6', type: 'choice', grammarId: 'n5-02-g-kore-sore-are', prompt: '「這本書」的正確說法是？', options: ['これ本', 'この本', 'これの本'], answer: 1, explanation: '「これ」是代名詞，不能直接接名詞；要修飾名詞時用「この＋名詞」。' },
    { id: 'n5-02-x-7', type: 'cloze', grammarId: 'n5-02-g-no', sentence: 'これは私＿＿かさです。', answers: ['の'], zh: '這是我的傘。' },
    { id: 'n5-02-x-8', type: 'cloze', grammarId: 'n5-02-g-no', sentence: 'それは日本語＿＿辞書です。', answers: ['の'], zh: '那是日文字典。', explanation: '中文說「日文字典」不用「的」，但日文名詞接名詞一定要加「の」。' },
    { id: 'n5-02-x-9', type: 'reorder', grammarId: 'n5-02-g-no', tokens: ['これは', 'だれ', 'の', 'かぎ', 'です', 'か'], zh: '這是誰的鑰匙？' },
    { id: 'n5-02-x-10', type: 'translate', grammarId: 'n5-02-g-no', zh: '那是我爸爸的錢包。', answers: ['それは父のさいふです', 'それはちちのさいふです', 'あれは父のさいふです', 'あれはちちのさいふです', 'それは父の財布です', 'あれは父の財布です'] },
    { id: 'n5-02-x-11', type: 'choice', grammarId: 'n5-02-g-no', prompt: '「日文雜誌」的正確日文是？', options: ['日本語雑誌', '日本語の雑誌', '日本語な雑誌'], answer: 1 },
    { id: 'n5-02-x-12', type: 'cloze', grammarId: 'n5-02-g-no', sentence: 'A：これはだれのペンですか。B：林さん＿＿です。', answers: ['の'], zh: 'A：這是誰的筆？B：是林小姐的。', explanation: '前面已經說過「ペン」，所以「林さんのペン」可以省略成「林さんの」。' },
  ],
};

export default unit;
