import type { Reading } from '../schema';

const readings: Reading[] = [
  {
    id: 'n5-r-1',
    level: 'N5',
    title: '日曜日の日記',
    passage:
      '日曜日、私は家族と山へ行きました。朝七時に家を出ました。山はとても高かったですが、きれいでした。昼ご飯は山の上で母のおにぎりを食べました。とてもおいしかったです。午後は弟と川で遊びました。夜は疲れましたから、早く寝ました。',
    questions: [
      { id: 'n5-r-1-q1', type: 'choice', prompt: '作者午餐吃了什麼？', options: ['すし', 'おにぎり', 'パン'], answer: 1 },
      { id: 'n5-r-1-q2', type: 'choice', prompt: '下午作者做了什麼？', options: ['和媽媽爬山', '在家睡覺', '和弟弟在河邊玩'], answer: 2 },
      { id: 'n5-r-1-q3', type: 'choice', prompt: '作者晚上為什麼很早睡？', options: ['因為很累', '因為明天要上學', '因為下雨了'], answer: 0 },
    ],
  },
  {
    id: 'n5-r-2',
    level: 'N5',
    title: '図書館のお知らせ',
    passage:
      'みなさんへ\n図書館は朝九時から夜八時までです。月曜日は休みです。\n本は一人五冊まで、二週間借りることができます。\n図書館の中で、食べたり飲んだりしてはいけません。\nそれから、写真を撮らないでください。',
    questions: [
      { id: 'n5-r-2-q1', type: 'choice', prompt: '圖書館星期幾休館？', options: ['星期日', '星期一', '星期六'], answer: 1 },
      { id: 'n5-r-2-q2', type: 'choice', prompt: '一個人最多可以借幾本書？', options: ['兩本', '五本', '九本'], answer: 1 },
      { id: 'n5-r-2-q3', type: 'choice', prompt: '在圖書館裡可以做什麼？', options: ['吃東西', '拍照', '借書'], answer: 2 },
    ],
  },
  {
    id: 'n5-r-3',
    level: 'N5',
    title: '田中さんからのメール',
    passage:
      '王さん\nこんにちは。田中です。\n今度の土曜日、一緒に映画を見に行きませんか。駅の前に新しい映画館があります。\nそれから、近くのレストランで晩ご飯を食べましょう。そのレストランの魚はとてもおいしいです。\n午後二時に駅で会いませんか。返事を待っています。',
    questions: [
      { id: 'n5-r-3-q1', type: 'choice', prompt: '田中先生邀請王先生做什麼？', options: ['看電影和吃晚餐', '去買東西', '去游泳'], answer: 0 },
      { id: 'n5-r-3-q2', type: 'choice', prompt: '兩人約在哪裡見面？', options: ['電影院', '餐廳', '車站'], answer: 2 },
      { id: 'n5-r-3-q3', type: 'choice', prompt: '幾點見面？', options: ['上午十點', '下午兩點', '晚上七點'], answer: 1 },
    ],
  },
];

export default readings;
