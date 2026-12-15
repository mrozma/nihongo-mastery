import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n4-06',
  level: 'N4',
  index: 6,
  title: '意向形；〜ようと思っています',
  summary: '能用意向形邀約朋友、表達決心，並用「〜ようと思っています」說出新年目標與未來打算。',
  vocab: [
    { id: 'n4-06-v-shougatsu', word: '正月', reading: 'しょうがつ', meaning: '新年、正月', pos: '名詞', example: { ja: 'お正月に家族と神社へ行こうと思っています。', kana: 'おしょうがつにかぞくとじんじゃへいこうとおもっています。', zh: '過年時打算和家人去神社。' }, note: '日本的「正月」是國曆新年，常說「お正月」。' },
    { id: 'n4-06-v-mokuhyou', word: '目標', reading: 'もくひょう', meaning: '目標', pos: '名詞', example: { ja: '今年の目標は何ですか。', kana: 'ことしのもくひょうはなんですか。', zh: '你今年的目標是什麼？' } },
    { id: 'n4-06-v-keikaku', word: '計画', reading: 'けいかく', meaning: '計畫', pos: '名詞・する動詞', example: { ja: '夏休みの計画を立てよう。', kana: 'なつやすみのけいかくをたてよう。', zh: '來訂暑假的計畫吧。' }, note: '「訂計畫」說「計画を立てる」。' },
    { id: 'n4-06-v-kimeru', word: '決める', reading: 'きめる', meaning: '決定', pos: '動詞(一段)', example: { ja: '旅行の場所を決めよう。', kana: 'りょこうのばしょをきめよう。', zh: '來決定旅行的地點吧。' } },
    { id: 'n4-06-v-tsuzukeru', word: '続ける', reading: 'つづける', meaning: '繼續、持續', pos: '動詞(一段)', example: { ja: 'ピアノの練習を続けようと思っています。', kana: 'ピアノのれんしゅうをつづけようとおもっています。', zh: '我打算繼續練鋼琴。' } },
    { id: 'n4-06-v-ganbaru', word: '頑張る', reading: 'がんばる', meaning: '努力、加油', pos: '動詞(五段)', example: { ja: '今年は仕事を頑張ろう。', kana: 'ことしはしごとをがんばろう。', zh: '今年工作要好好努力。' } },
    { id: 'n4-06-v-shiken', word: '試験', reading: 'しけん', meaning: '考試', pos: '名詞', example: { ja: '来月、日本語の試験を受けようと思っています。', kana: 'らいげつ、にほんごのしけんをうけようとおもっています。', zh: '我打算下個月去考日文檢定。' }, note: '「參加考試」說「試験を受ける」。' },
    { id: 'n4-06-v-undou', word: '運動', reading: 'うんどう', meaning: '運動', pos: '名詞・する動詞', example: { ja: 'もっと運動しようと思っています。', kana: 'もっとうんどうしようとおもっています。', zh: '我打算多運動。' } },
    { id: 'n4-06-v-yameru', word: 'やめる', reading: 'やめる', meaning: '戒掉、停止、辭掉', pos: '動詞(一段)', example: { ja: '父はお酒をやめようと思っています。', kana: 'ちちはおさけをやめようとおもっています。', zh: '爸爸打算戒酒。' } },
    { id: 'n4-06-v-shourai', word: '将来', reading: 'しょうらい', meaning: '將來', pos: '名詞・副詞', example: { ja: '将来、先生になろうと思っています。', kana: 'しょうらい、せんせいになろうとおもっています。', zh: '我將來想當老師。' } },
    { id: 'n4-06-v-ryuugaku', word: '留学', reading: 'りゅうがく', meaning: '留學', pos: '名詞・する動詞', example: { ja: '来年、東京へ留学しようと思っています。', kana: 'らいねん、とうきょうへりゅうがくしようとおもっています。', zh: '我打算明年去東京留學。' } },
  ],
  grammar: [
    {
      id: 'n4-06-g-volitional',
      pattern: '意向形（〜よう／〜おう）',
      meaning: '（一起）……吧；（我）要……',
      formation: '五段：う段→お段＋う（行く→行こう、帰る→帰ろう）；一段：る→よう（食べる→食べよう）；来る→来よう（こよう）；する→しよう',
      explanation: '意向形是「〜ましょう」的常體。對朋友使用時表示邀約「一起……吧」；自言自語時表示下定決心「我要……」。加上「か」變成「〜ようか」，表示提議「要不要……？」。',
      examples: [
        { ja: '一緒に帰ろう。', kana: 'いっしょにかえろう。', zh: '一起回去吧。' },
        { ja: '疲れたね。ちょっと休もうか。', kana: 'つかれたね。ちょっとやすもうか。', zh: '好累喔，要不要休息一下？' },
        { ja: '明日は早く起きよう。', kana: 'あしたははやくおきよう。', zh: '明天要早起。' },
        { ja: '週末、映画を見に行こう。', kana: 'しゅうまつ、えいがをみにいこう。', zh: '週末去看電影吧。' },
      ],
      pitfalls: '「帰る」「走る」「入る」看似一段，其實是五段：帰ろう（帰よう ✗）。拼寫是「行こう」，不是「行こお」。對上司、長輩邀約要用「〜ましょう／〜ませんか」，不用意向形。',
    },
    {
      id: 'n4-06-g-you-to-omotte-iru',
      pattern: '〜ようと思っています',
      meaning: '打算……、想要……',
      formation: '動詞意向形＋と思っています／と思います',
      explanation: '表達說話者的打算或計畫。「〜ようと思っています」表示這個想法已經持續一段時間；「〜ようと思います」則偏向說話當下剛決定。說第三人稱（哥哥、朋友）的打算時，要用「〜ようと思っています」。',
      examples: [
        { ja: '今年はたばこをやめようと思っています。', kana: 'ことしはたばこをやめようとおもっています。', zh: '我打算今年戒菸。' },
        { ja: '来年、日本へ留学しようと思っています。', kana: 'らいねん、にほんへりゅうがくしようとおもっています。', zh: '我打算明年去日本留學。' },
        { ja: '明日から毎朝走ろうと思います。', kana: 'あしたからまいあさはしろうとおもいます。', zh: '我想從明天開始每天早上跑步。' },
        { ja: '兄は新しい車を買おうと思っています。', kana: 'あにはあたらしいくるまをかおうとおもっています。', zh: '哥哥打算買新車。' },
      ],
      pitfalls: '「行くと思っています」是「（我）認為會去」的推測，不是「打算去」；打算要用意向形「行こうと思っています」。第三人稱不能用「〜ようと思います」（兄は買おうと思います ✗）。',
    },
  ],
  exercises: [
    { id: 'n4-06-x-1', type: 'cloze', grammarId: 'n4-06-g-volitional', sentence: '疲れたね。ちょっと＿＿か。', answers: ['休もう', 'やすもう'], zh: '好累喔，要不要休息一下？', hint: '休む' },
    { id: 'n4-06-x-2', type: 'cloze', grammarId: 'n4-06-g-volitional', sentence: 'もう遅いから、＿＿。', answers: ['帰ろう', 'かえろう'], zh: '已經很晚了，回去吧。', hint: '帰る（五段）' },
    { id: 'n4-06-x-3', type: 'choice', grammarId: 'n4-06-g-volitional', prompt: '「起きる」的意向形是？', options: ['起こう', '起きよう', '起きろう', '起きおう'], answer: 1, explanation: '「起きる」是一段動詞：る→よう。' },
    { id: 'n4-06-x-4', type: 'choice', grammarId: 'n4-06-g-volitional', prompt: '「する」的意向形是？', options: ['しよう', 'すろう', 'さよう'], answer: 0 },
    { id: 'n4-06-x-5', type: 'reorder', grammarId: 'n4-06-g-volitional', tokens: ['一緒に', '昼ご飯', 'を', '食べよう'], zh: '一起吃午餐吧。' },
    { id: 'n4-06-x-6', type: 'translate', grammarId: 'n4-06-g-volitional', zh: '一起回去吧。（常體）', answers: ['一緒に帰ろう', 'いっしょにかえろう'] },
    { id: 'n4-06-x-7', type: 'cloze', grammarId: 'n4-06-g-you-to-omotte-iru', sentence: '来年、日本へ＿＿と思っています。', answers: ['留学しよう', 'りゅうがくしよう'], zh: '我打算明年去日本留學。', hint: '留学する' },
    { id: 'n4-06-x-8', type: 'cloze', grammarId: 'n4-06-g-you-to-omotte-iru', sentence: '今年はたばこを＿＿と思っています。', answers: ['やめよう'], zh: '我打算今年戒菸。', hint: 'やめる' },
    { id: 'n4-06-x-9', type: 'choice', grammarId: 'n4-06-g-you-to-omotte-iru', prompt: '「我打算明年去日本」最正確的是？', options: ['来年、日本へ行くと思っています。', '来年、日本へ行こうと思っています。', '来年、日本へ行きましょうと思っています。'], answer: 1, explanation: '「行くと思っています」是推測；表示打算要用意向形。' },
    { id: 'n4-06-x-10', type: 'reorder', grammarId: 'n4-06-g-you-to-omotte-iru', tokens: ['毎朝', '運動', 'を', 'しよう', 'と', '思っています'], zh: '我打算每天早上運動。' },
    { id: 'n4-06-x-11', type: 'translate', grammarId: 'n4-06-g-you-to-omotte-iru', zh: '我打算繼續學日文。（禮貌體）', answers: ['日本語の勉強を続けようと思っています', 'にほんごのべんきょうをつづけようとおもっています', '日本語の勉強を続けようと思います', 'にほんごのべんきょうをつづけようとおもいます'] },
    { id: 'n4-06-x-12', type: 'choice', grammarId: 'n4-06-g-you-to-omotte-iru', prompt: '「哥哥打算買車」的正確說法是？', options: ['兄は車を買おうと思います。', '兄は車を買おうと思っています。', '兄は車を買いましょうと思っています。'], answer: 1, explanation: '第三人稱的打算要用「〜ようと思っています」。' },
  ],
};

export default unit;
