import type { Unit } from '../schema';

const unit: Unit = {
  id: 'n5-10',
  level: 'N5',
  index: 10,
  title: '可以／不可以：〜てもいいです・〜てはいけません',
  summary: '能用「〜てもいいですか」徵求許可，並看懂、說出公共場所的禁止規則「〜てはいけません」。',
  vocab: [
    { id: 'n5-10-v-shashin', word: '写真', reading: 'しゃしん', meaning: '照片', pos: '名詞', example: { ja: 'ここで写真を撮ってもいいですか。', kana: 'ここでしゃしんをとってもいいですか。', zh: '可以在這裡拍照嗎？' } },
    { id: 'n5-10-v-toru', word: '撮る', reading: 'とる', meaning: '拍（照）', pos: '動詞(五段)', example: { ja: '駅の前で写真を撮りました。', kana: 'えきのまえでしゃしんをとりました。', zh: '在車站前拍了照片。' }, note: '拍照寫「撮る」；拿取寫「取る」，兩者同音。' },
    { id: 'n5-10-v-tabako', word: 'たばこ', reading: 'たばこ', meaning: '香菸', pos: '名詞', example: { ja: 'たばこは体に悪いです。', kana: 'たばこはからだにわるいです。', zh: '香菸對身體不好。' } },
    { id: 'n5-10-v-suu', word: '吸う', reading: 'すう', meaning: '吸（菸）、吸入', pos: '動詞(五段)', example: { ja: 'ここでたばこを吸ってはいけません。', kana: 'ここでたばこをすってはいけません。', zh: '這裡不可以抽菸。' }, note: '「抽菸」用「たばこを吸う」，不用「飲む」或「抽く」。' },
    { id: 'n5-10-v-hairu', word: '入る', reading: 'はいる', meaning: '進入', pos: '動詞(五段)', example: { ja: '部屋に入ってもいいですか。', kana: 'へやにはいってもいいですか。', zh: '可以進房間嗎？' }, note: '雖然以「る」結尾，卻是五段動詞：入って（不是入て）。進入的地點用「に」。' },
    { id: 'n5-10-v-oku', word: '置く', reading: 'おく', meaning: '放置', pos: '動詞(五段)', example: { ja: 'かばんはここに置いてください。', kana: 'かばんはここにおいてください。', zh: '包包請放在這裡。' } },
    { id: 'n5-10-v-hashiru', word: '走る', reading: 'はしる', meaning: '跑', pos: '動詞(五段)', example: { ja: '廊下を走ってはいけません。', kana: 'ろうかをはしってはいけません。', zh: '不可以在走廊上奔跑。' }, note: '日文「走る」是「跑」，中文的「走路」是「歩く（あるく）」。屬於五段：走って。' },
    { id: 'n5-10-v-puuru', word: 'プール', reading: 'プール', meaning: '游泳池', pos: '名詞', example: { ja: 'プールで泳いでもいいですか。', kana: 'プールでおよいでもいいですか。', zh: '可以在游泳池游泳嗎？' } },
    { id: 'n5-10-v-rouka', word: '廊下', reading: 'ろうか', meaning: '走廊', pos: '名詞', example: { ja: '教室の前の廊下はとても長いです。', kana: 'きょうしつのまえのろうかはとてもながいです。', zh: '教室前面的走廊很長。' } },
    { id: 'n5-10-v-kariru', word: '借りる', reading: 'かりる', meaning: '借（入）、向人借', pos: '動詞(一段)', example: { ja: 'この傘を借りてもいいですか。', kana: 'このかさをかりてもいいですか。', zh: '可以借這把傘嗎？' }, note: '「借入」是「借りる」；「借給別人」是「貸す（かす）」，方向相反別搞混。' },
  ],
  grammar: [
    {
      id: 'n5-10-g-temo-ii',
      pattern: '〜てもいいです（か）',
      meaning: '可以……（嗎？）',
      formation: '動詞て形＋もいいです；徵求許可：〜てもいいですか',
      explanation: '「て形＋もいいです」表示允許，問句「〜てもいいですか」用來徵求對方同意。同意時回答「はい、どうぞ」或「ええ、いいですよ」；不方便時常委婉說「すみません、ちょっと…」。',
      examples: [
        { ja: 'ここに座ってもいいですか。', kana: 'ここにすわってもいいですか。', zh: '可以坐這裡嗎？' },
        { ja: '窓を開けてもいいですか。', kana: 'まどをあけてもいいですか。', zh: '可以開窗嗎？' },
        { ja: 'はい、どうぞ。', kana: 'はい、どうぞ。', zh: '好的，請。' },
        { ja: 'この本を借りてもいいですよ。', kana: 'このほんをかりてもいいですよ。', zh: '這本書你可以借喔。' },
      ],
      pitfalls: '中文「可以」不要翻成「できます」（那是「能力」）。前面一定接て形：×食べるもいいです、×食べますもいいです。',
    },
    {
      id: 'n5-10-g-tewa-ikemasen',
      pattern: '〜てはいけません',
      meaning: '不可以……（禁止）',
      formation: '動詞て形＋はいけません',
      explanation: '表示規則上禁止，常見於告示、校規或長輩對晚輩說話。「は」讀作「わ」。對方問「〜てもいいですか」時回答「いいえ、〜てはいけません」語氣很強，對長輩或客人通常改用委婉說法。',
      examples: [
        { ja: 'ここでたばこを吸ってはいけません。', kana: 'ここでたばこをすってはいけません。', zh: '這裡不可以抽菸。' },
        { ja: '図書館で食べてはいけません。', kana: 'としょかんでたべてはいけません。', zh: '圖書館裡不可以吃東西。' },
        { ja: 'プールで走ってはいけません。', kana: 'プールではしってはいけません。', zh: '泳池不可以奔跑。' },
        { ja: 'この部屋に入ってはいけません。', kana: 'このへやにはいってはいけません。', zh: '不可以進入這個房間。' },
      ],
      pitfalls: '「は」寫 ha 唸 wa。不要和「〜てもいい」混在一起說成「×〜てもいけません」。語氣強硬，對客人、上司請避免直接使用。',
    },
  ],
  exercises: [
    { id: 'n5-10-x-1', type: 'cloze', grammarId: 'n5-10-g-temo-ii', sentence: 'この傘を借りて＿＿いいですか。', answers: ['も'], zh: '可以借這把傘嗎？' },
    { id: 'n5-10-x-2', type: 'cloze', grammarId: 'n5-10-g-temo-ii', sentence: '窓を＿＿もいいですか。', answers: ['あけて', '開けて'], zh: '可以開窗嗎？', hint: '開ける' },
    { id: 'n5-10-x-3', type: 'reorder', grammarId: 'n5-10-g-temo-ii', tokens: ['ここ', 'で', '写真', 'を', '撮っても', 'いいですか'], zh: '可以在這裡拍照嗎？' },
    { id: 'n5-10-x-4', type: 'translate', grammarId: 'n5-10-g-temo-ii', zh: '可以進房間嗎？', answers: ['部屋に入ってもいいですか', 'へやにはいってもいいですか'] },
    { id: 'n5-10-x-5', type: 'choice', grammarId: 'n5-10-g-temo-ii', prompt: '「この本を借りてもいいですか。」若要同意，應回答？', options: ['はい、どうぞ。', 'いいえ、借りてはいけません。', 'はい、借ります。'], answer: 0 },
    { id: 'n5-10-x-6', type: 'choice', grammarId: 'n5-10-g-temo-ii', prompt: '「可以抽菸嗎？」的正確說法是？', options: ['たばこを吸うもいいですか。', 'たばこを吸ってもいいですか。', 'たばこを吸ってはいけませんか。'], answer: 1, explanation: '「〜てもいい」前面要接て形；「吸う」的て形是「吸って」。' },
    { id: 'n5-10-x-7', type: 'cloze', grammarId: 'n5-10-g-tewa-ikemasen', sentence: 'ここでたばこを吸って＿＿いけません。', answers: ['は'], zh: '這裡不可以抽菸。', explanation: '「〜てはいけません」的「は」讀作「わ」。' },
    { id: 'n5-10-x-8', type: 'cloze', grammarId: 'n5-10-g-tewa-ikemasen', sentence: '廊下を＿＿はいけません。', answers: ['はしって', '走って'], zh: '不可以在走廊奔跑。', hint: '走る', explanation: '「走る」雖以「る」結尾，卻是五段動詞，て形是「走って」。' },
    { id: 'n5-10-x-9', type: 'reorder', grammarId: 'n5-10-g-tewa-ikemasen', tokens: ['図書館', 'で', '食べて', 'は', 'いけません'], zh: '圖書館裡不可以吃東西。' },
    { id: 'n5-10-x-10', type: 'translate', grammarId: 'n5-10-g-tewa-ikemasen', zh: '這裡不可以拍照。', answers: ['ここで写真を撮ってはいけません', 'ここでしゃしんをとってはいけません'] },
    { id: 'n5-10-x-11', type: 'choice', grammarId: 'n5-10-g-tewa-ikemasen', prompt: '告示「プールで走ってはいけません」的意思是？', options: ['可以在泳池跑步', '不可以在泳池跑步', '請在泳池跑步'], answer: 1 },
    { id: 'n5-10-x-12', type: 'translate', grammarId: 'n5-10-g-tewa-ikemasen', zh: '不可以把包包放在這裡。', answers: ['ここにかばんを置いてはいけません', 'ここにかばんをおいてはいけません', 'かばんをここに置いてはいけません', 'かばんをここにおいてはいけません'] },
  ],
};

export default unit;
