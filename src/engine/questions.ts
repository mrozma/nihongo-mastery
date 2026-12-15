import type { ChoiceEx, Exercise, Grammar, Level, Reading, Unit, Vocab } from '../content/schema';
import type { Card } from './srs';

export type Rng = () => number;

interface QBase {
  /** 本次題目的唯一鍵 */
  qid: string;
  /** 對應 SRS 卡片的 id（單字 id 或句型 id）；讀解題為題目 id */
  itemId: string;
  unitId: string;
}

export type Question =
  | (QBase & { kind: 'recog'; vocab: Vocab; options: string[]; answer: number })
  | (QBase & { kind: 'listen'; vocab: Vocab; options: string[]; answer: number })
  | (QBase & { kind: 'recall'; vocab: Vocab })
  | (QBase & { kind: 'dictation'; vocab: Vocab })
  | (QBase & { kind: 'exercise'; ex: Exercise; grammar?: Grammar })
  | (QBase & { kind: 'reading'; reading: Reading; q: ChoiceEx });

/** 只有回想／應用題算「學會」的證據 */
export function isRecallEvidence(q: Question): boolean {
  if (q.kind === 'recall' || q.kind === 'dictation') return true;
  if (q.kind === 'exercise') return q.ex.type !== 'choice';
  return false;
}

export function shuffle<T>(arr: T[], rng: Rng = Math.random): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick<T>(arr: T[], n: number, rng: Rng): T[] {
  return shuffle(arr, rng).slice(0, n);
}

export interface Pools {
  units: Unit[];
  vocab: Vocab[];
  vocabUnit: Map<string, Unit>;
  grammar: Map<string, { g: Grammar; unit: Unit }>;
}

export function makePools(units: Unit[]): Pools {
  const vocab: Vocab[] = [];
  const vocabUnit = new Map<string, Unit>();
  const grammar = new Map<string, { g: Grammar; unit: Unit }>();
  for (const u of units) {
    for (const v of u.vocab) {
      vocab.push(v);
      vocabUnit.set(v.id, u);
    }
    for (const g of u.grammar) grammar.set(g.id, { g, unit: u });
  }
  return { units, vocab, vocabUnit, grammar };
}

let seq = 0;
const qid = (s: string) => `${s}#${++seq}`;

function distractors(pools: Pools, v: Vocab, field: 'meaning' | 'word', unit: Unit, rng: Rng): string[] {
  const same = unit.vocab.filter((x) => x.id !== v.id).map((x) => x[field]);
  const other = pools.vocab.filter((x) => x.id !== v.id).map((x) => x[field]);
  const uniq = Array.from(new Set([...shuffle(same, rng), ...shuffle(other, rng)])).filter((s) => s !== v[field]);
  return uniq.slice(0, 3);
}

export function recogQ(pools: Pools, unit: Unit, v: Vocab, rng: Rng): Question {
  const opts = shuffle([v.meaning, ...distractors(pools, v, 'meaning', unit, rng)], rng);
  return { qid: qid(v.id), itemId: v.id, unitId: unit.id, kind: 'recog', vocab: v, options: opts, answer: opts.indexOf(v.meaning) };
}

export function listenQ(pools: Pools, unit: Unit, v: Vocab, rng: Rng): Question {
  const opts = shuffle([v.word, ...distractors(pools, v, 'word', unit, rng)], rng);
  return { qid: qid(v.id), itemId: v.id, unitId: unit.id, kind: 'listen', vocab: v, options: opts, answer: opts.indexOf(v.word) };
}

export const recallQ = (unit: Unit, v: Vocab): Question => ({ qid: qid(v.id), itemId: v.id, unitId: unit.id, kind: 'recall', vocab: v });
export const dictationQ = (unit: Unit, v: Vocab): Question => ({ qid: qid(v.id), itemId: v.id, unitId: unit.id, kind: 'dictation', vocab: v });

export function exerciseQ(unit: Unit, ex: Exercise): Question {
  const grammar = unit.grammar.find((g) => g.id === ex.grammarId);
  return { qid: qid(ex.id), itemId: ex.grammarId ?? ex.id, unitId: unit.id, kind: 'exercise', ex, grammar };
}

/** 每個句型保留 2 題（優先非選擇題）給關卡測驗，其餘用於練習 */
export function splitExercises(unit: Unit, rng: Rng = Math.random): { practice: Exercise[]; gate: Exercise[] } {
  const gate: Exercise[] = [];
  for (const g of unit.grammar) {
    const exs = shuffle(unit.exercises.filter((x) => x.grammarId === g.id), rng);
    const nonChoice = exs.filter((x) => x.type !== 'choice');
    gate.push(...(nonChoice.length >= 2 ? nonChoice : exs).slice(0, 2));
  }
  const gateIds = new Set(gate.map((x) => x.id));
  return { practice: unit.exercises.filter((x) => !gateIds.has(x.id)), gate };
}

/** 練習：先辨識所有新單字，再混合回想／聽寫與句型練習 */
export function buildPractice(pools: Pools, unit: Unit, practiceEx: Exercise[], tts: boolean, rng: Rng = Math.random): Question[] {
  const a = shuffle(unit.vocab, rng).map((v, i) => (tts && i % 3 === 2 ? listenQ(pools, unit, v, rng) : recogQ(pools, unit, v, rng)));
  const b = shuffle(
    [
      ...unit.vocab.map((v, i) => (tts && i % 4 === 3 ? dictationQ(unit, v) : recallQ(unit, v))),
      ...practiceEx.map((x) => exerciseQ(unit, x)),
    ],
    rng,
  );
  return [...a, ...b];
}

/** 依卡片出一題複習題 */
export function questionForCard(pools: Pools, card: Card, tts: boolean, rng: Rng = Math.random): Question | null {
  if (card.kind === 'vocab') {
    const unit = pools.vocabUnit.get(card.id);
    const v = unit?.vocab.find((x) => x.id === card.id);
    if (!unit || !v) return null;
    return tts && rng() < 0.25 ? dictationQ(unit, v) : recallQ(unit, v);
  }
  const entry = pools.grammar.get(card.id);
  if (!entry) return null;
  const exs = entry.unit.exercises.filter((x) => x.grammarId === card.id);
  const nonChoice = exs.filter((x) => x.type !== 'choice');
  const ex = pick(nonChoice.length ? nonChoice : exs, 1, rng)[0];
  return ex ? exerciseQ(entry.unit, ex) : null;
}

/** 關卡測驗：單字回想（最多 8）＋保留句型題＋約 20% 舊單元交錯題 */
export function buildGate(pools: Pools, unit: Unit, gateEx: Exercise[], cards: Record<string, Card>, rng: Rng = Math.random): Question[] {
  const own = [...pick(unit.vocab, 8, rng).map((v) => recallQ(unit, v)), ...gateEx.map((x) => exerciseQ(unit, x))];
  const nOld = Math.round(own.length * 0.25);
  const old = Object.values(cards)
    .filter((c) => c.unitId !== unit.id)
    .sort((a, b) => a.interval - b.interval || b.lapses - a.lapses || rng() - 0.5)
    .slice(0, nOld * 2);
  const oldQs = pick(old, nOld, rng)
    .map((c) => questionForCard(pools, c, false, rng))
    .filter((q): q is Question => !!q);
  return shuffle([...own, ...oldQs], rng);
}

/** 保留檢查：5 個單字回想＋3 個句型題 */
export function buildCheck(unit: Unit, rng: Rng = Math.random): Question[] {
  const vq = pick(unit.vocab, 5, rng).map((v) => recallQ(unit, v));
  const nonChoice = unit.exercises.filter((x) => x.type !== 'choice');
  const gq = pick(nonChoice, 3, rng).map((x) => exerciseQ(unit, x));
  return shuffle([...vq, ...gq], rng);
}

/** 等級綜合檢定：每單元 1 題（單字或句型輪替，最多 20 題）＋讀解 */
export function buildExam(units: Unit[], readings: Reading[], level: Level, rng: Rng = Math.random): Question[] {
  const ls = units.filter((u) => u.level === level);
  const qs: Question[] = [];
  ls.forEach((u, i) => {
    if (i % 2 === 0) qs.push(recallQ(u, pick(u.vocab, 1, rng)[0]));
    else {
      const nonChoice = u.exercises.filter((x) => x.type !== 'choice');
      qs.push(exerciseQ(u, pick(nonChoice.length ? nonChoice : u.exercises, 1, rng)[0]));
    }
  });
  const unitQs = pick(qs, 20, rng);
  const readQs: Question[] = readings
    .filter((r) => r.level === level)
    .flatMap((r) => r.questions.map((q) => ({ qid: qid(q.id), itemId: q.id, unitId: r.id, kind: 'reading' as const, reading: r, q })));
  return [...shuffle(unitQs, rng), ...readQs];
}

/** 分級測驗：依單元順序，每單元 1 個單字回想＋1 個句型題 */
export function buildPlacement(units: Unit[], rng: Rng = Math.random): { unitId: string; questions: Question[] }[] {
  return units.map((u) => {
    const v = pick(u.vocab, 1, rng)[0];
    const nonChoice = u.exercises.filter((x) => x.type === 'cloze' || x.type === 'reorder');
    const ex = pick(nonChoice.length ? nonChoice : u.exercises, 1, rng)[0];
    return { unitId: u.id, questions: [recallQ(u, v), exerciseQ(u, ex)] };
  });
}
