import { z } from 'zod';

/** 例句：日文＋繁體中文翻譯 */
export const ExampleSchema = z.object({
  ja: z.string().min(1),
  /** 全假名讀法（供聽寫/輸入比對用，可省略） */
  kana: z.string().optional(),
  zh: z.string().min(1),
});

export const VocabSchema = z.object({
  /** 全域唯一，格式：`<unitId>-v-<羅馬字或序號>`，例如 `n5-04-v-taberu` */
  id: z.string().regex(/^n[1-5]-\d{2}-v-[a-z0-9-]+$/),
  /** 一般寫法（可含漢字），例如 食べる */
  word: z.string().min(1),
  /** 全假名讀音，例如 たべる */
  reading: z.string().regex(/^[぀-ゟ゠-ヿー・ 〜～]+$/u, '讀音只能是假名'),
  /** 繁體中文意思 */
  meaning: z.string().min(1),
  /** 詞性：名詞、い形容詞、な形容詞、動詞(一段)、動詞(五段)、動詞(不規則)、副詞、表現… */
  pos: z.string().min(1),
  example: ExampleSchema,
  /** 中文→日文回想時，額外可接受的答案（假名） */
  accept: z.array(z.string()).optional(),
  /** 易混淆提醒（繁中） */
  note: z.string().optional(),
  /** 語音念法覆寫：若語音引擎把這個字念錯，填入讓它念對的寫法 */
  tts: z.string().optional(),
});

export const GrammarSchema = z.object({
  /** 格式：`<unitId>-g-<序號或羅馬字>`，例如 `n5-04-g-te-form` */
  id: z.string().regex(/^n[1-5]-\d{2}-g-[a-z0-9-]+$/),
  /** 句型，例如 「〜てください」 */
  pattern: z.string().min(1),
  /** 一句話中文意思 */
  meaning: z.string().min(1),
  /** 接續規則，例如 「動詞て形＋ください」 */
  formation: z.string().min(1),
  /** 繁中解說（2–5 句） */
  explanation: z.string().min(1),
  examples: z.array(ExampleSchema).min(3).max(5),
  /** 常見錯誤（繁中） */
  pitfalls: z.string().optional(),
});

const ExerciseBase = {
  /** 格式：`<unitId>-x-<序號>` */
  id: z.string().regex(/^n[1-5]-\d{2}-x-[a-z0-9-]+$/),
  /** 練習的是哪個句型（對應 GrammarSchema.id）；可省略 */
  grammarId: z.string().optional(),
  /** 答題後顯示的繁中解說 */
  explanation: z.string().optional(),
};

/** 填空：sentence 中用「＿＿」標出空格（只能一個）。answers 是可接受的填入內容（假名為主）。 */
export const ClozeSchema = z.object({
  ...ExerciseBase,
  type: z.literal('cloze'),
  sentence: z.string().refine((s) => s.split('＿＿').length === 2, '必須剛好一個「＿＿」'),
  answers: z.array(z.string().min(1)).min(1),
  zh: z.string().min(1),
  hint: z.string().optional(),
});

/** 重組：tokens 為「正確順序」的語塊，App 會打亂。 */
export const ReorderSchema = z.object({
  ...ExerciseBase,
  type: z.literal('reorder'),
  tokens: z.array(z.string().min(1)).min(3).max(9),
  zh: z.string().min(1),
});

/** 中翻日：answers 必須至少包含一個「全假名」版本，方便輸入比對。 */
export const TranslateSchema = z.object({
  ...ExerciseBase,
  type: z.literal('translate'),
  zh: z.string().min(1),
  answers: z.array(z.string().min(1)).min(2),
});

/** 選擇：answer 是 options 的索引 */
export const ChoiceSchema = z.object({
  ...ExerciseBase,
  type: z.literal('choice'),
  prompt: z.string().min(1),
  options: z.array(z.string().min(1)).min(3).max(4),
  answer: z.number().int().min(0),
});

export const ExerciseSchema = z.discriminatedUnion('type', [
  ClozeSchema,
  ReorderSchema,
  TranslateSchema,
  ChoiceSchema,
]);

export const UnitSchema = z.object({
  /** 例如 `n5-04` */
  id: z.string().regex(/^n[1-5]-\d{2}$/),
  level: z.enum(['N5', 'N4', 'N3', 'N2', 'N1']),
  /** 等級內序號，從 1 開始 */
  index: z.number().int().min(1),
  title: z.string().min(1),
  /** 單元目標（繁中一句話） */
  summary: z.string().min(1),
  vocab: z.array(VocabSchema).min(6).max(12),
  grammar: z.array(GrammarSchema).min(1).max(2),
  /** 每個句型至少 4 題，總計 8–14 題 */
  exercises: z.array(ExerciseSchema).min(6).max(16),
});

/** 等級綜合檢定的讀解短文 */
export const ReadingSchema = z.object({
  id: z.string(),
  level: z.enum(['N5', 'N4', 'N3', 'N2', 'N1']),
  title: z.string(),
  passage: z.string().min(1),
  questions: z.array(ChoiceSchema.omit({ id: true }).extend({ id: z.string() })).min(1),
});

export type Example = z.infer<typeof ExampleSchema>;
export type Vocab = z.infer<typeof VocabSchema>;
export type Grammar = z.infer<typeof GrammarSchema>;
export type Exercise = z.infer<typeof ExerciseSchema>;
export type ClozeEx = z.infer<typeof ClozeSchema>;
export type ReorderEx = z.infer<typeof ReorderSchema>;
export type TranslateEx = z.infer<typeof TranslateSchema>;
export type ChoiceEx = z.infer<typeof ChoiceSchema>;
export type Unit = z.infer<typeof UnitSchema>;
export type Reading = z.infer<typeof ReadingSchema>;
export type Level = Unit['level'];
