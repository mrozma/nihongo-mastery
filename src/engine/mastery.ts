import type { Level, Unit } from '../content/schema';
import { DAY, newCard, type Card } from './srs';

export const GATE_PASS = 0.85;
export const CHECK_PASS = 0.8;
export const EXAM_PASS = 0.8;
/** 通過後第幾天做保留檢查 */
export const CHECK_DAYS = [3, 10];
/** 有這麼多個保留檢查到期未做時，暫停新單元 */
export const MAX_PENDING_CHECKS = 2;

export interface RetentionCheck {
  due: number;
  done: boolean;
  score?: number;
}

export interface UnitProgress {
  status: 'passed' | 'mastered';
  via: 'lesson' | 'placement';
  passedAt: number;
  gateBest: number;
  attempts: number;
  checks: RetentionCheck[];
}

export interface DayLog {
  /** YYYY-MM-DD */
  date: string;
  seconds: number;
  answers: number;
  correct: number;
  units: number;
}

export interface Settings {
  voiceURI?: string;
  rate: number;
  /** 開發用：時間快轉天數 */
  timeOffsetDays: number;
}

export interface Progress {
  version: 1;
  cards: Record<string, Card>;
  units: Record<string, UnitProgress>;
  exams: Partial<Record<Level, { passedAt: number; score: number }>>;
  placementDone: boolean;
  log: DayLog[];
  settings: Settings;
}

export function emptyProgress(): Progress {
  return {
    version: 1,
    cards: {},
    units: {},
    exams: {},
    placementDone: false,
    log: [],
    settings: { rate: 0.9, timeOffsetDays: 0 },
  };
}

export function startOfDay(t: number): number {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function dateKey(t: number): string {
  const d = new Date(t);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export type UnitState = 'locked' | 'available' | 'passed' | 'mastered' | 'placed';

export function unitState(units: Unit[], p: Progress, unitId: string): UnitState {
  const up = p.units[unitId];
  if (up) {
    if (up.via === 'placement') return 'placed';
    return up.status;
  }
  const i = units.findIndex((u) => u.id === unitId);
  if (i <= 0) return 'available';
  const prev = units[i - 1];
  const cur = units[i];
  if (!p.units[prev.id]) return 'locked';
  if (prev.level !== cur.level && !p.exams[prev.level]) return 'locked';
  return 'available';
}

/** 到期的保留檢查 */
export function dueChecks(p: Progress, now: number): { unitId: string; index: number }[] {
  const out: { unitId: string; index: number }[] = [];
  for (const [unitId, up] of Object.entries(p.units)) {
    const index = up.checks.findIndex((c) => !c.done);
    if (index >= 0 && up.checks[index].due <= now) out.push({ unitId, index });
  }
  return out.sort((a, b) => p.units[a.unitId].checks[a.index].due - p.units[b.unitId].checks[b.index].due);
}

/** 下一個要學的單元；若被保留檢查擋住則回傳 blocked */
export function nextUnit(units: Unit[], p: Progress, now: number): { unit?: Unit; blocked: boolean; examLevel?: Level } {
  const blocked = dueChecks(p, now).length >= MAX_PENDING_CHECKS;
  for (const u of units) {
    const s = unitState(units, p, u.id);
    if (s === 'available') return { unit: u, blocked };
    if (s === 'locked') {
      // 被等級檢定擋住
      const i = units.indexOf(u);
      const prev = units[i - 1];
      if (prev && prev.level !== u.level && !p.exams[prev.level] && levelComplete(units, p, prev.level)) {
        return { blocked, examLevel: prev.level };
      }
      return { blocked };
    }
  }
  const last = units[units.length - 1];
  if (last && levelComplete(units, p, last.level) && !p.exams[last.level]) return { blocked, examLevel: last.level };
  return { blocked };
}

export function levelComplete(units: Unit[], p: Progress, level: Level): boolean {
  const ls = units.filter((u) => u.level === level);
  return ls.length > 0 && ls.every((u) => !!p.units[u.id]);
}

/** 單元關卡通過：建立卡片、排定保留檢查 */
export function passUnit(p: Progress, unit: Unit, score: number, wrongItemIds: Set<string>, now: number): Progress {
  const cards = { ...p.cards };
  for (const v of unit.vocab) {
    if (!cards[v.id]) cards[v.id] = newCard(v.id, 'vocab', unit.id, now, 1, wrongItemIds.has(v.id) ? 2.3 : 2.5);
  }
  for (const g of unit.grammar) {
    if (!cards[g.id]) cards[g.id] = newCard(g.id, 'grammar', unit.id, now, 1, wrongItemIds.has(g.id) ? 2.3 : 2.5);
  }
  const prev = p.units[unit.id];
  const base = startOfDay(now);
  const units = {
    ...p.units,
    [unit.id]: prev
      ? { ...prev, gateBest: Math.max(prev.gateBest, score), attempts: prev.attempts + 1 }
      : {
          status: 'passed' as const,
          via: 'lesson' as const,
          passedAt: now,
          gateBest: score,
          attempts: 1,
          checks: CHECK_DAYS.map((d) => ({ due: base + d * DAY, done: false })),
        },
  };
  return { ...p, cards, units };
}

/** 保留檢查結果。通過：標記完成，最後一關通過即精熟。未通過：明天再考。 */
export function recordCheck(p: Progress, unitId: string, score: number, now: number): Progress {
  const up = p.units[unitId];
  if (!up) return p;
  const i = up.checks.findIndex((c) => !c.done);
  if (i < 0) return p;
  const checks = up.checks.slice();
  if (score >= CHECK_PASS) {
    checks[i] = { ...checks[i], done: true, score };
  } else {
    checks[i] = { ...checks[i], due: startOfDay(now) + DAY, score };
  }
  const mastered = checks.every((c) => c.done);
  return { ...p, units: { ...p.units, [unitId]: { ...up, checks, status: mastered ? 'mastered' : 'passed' } } };
}

/** 分級測驗：把起點前的單元標為已跳過，卡片分散在未來 14 天內到期 */
export function applyPlacement(p: Progress, units: Unit[], startIndex: number, now: number): Progress {
  let cards = { ...p.cards };
  const unitsP = { ...p.units };
  const skipped = units.slice(0, startIndex);
  let k = 0;
  const total = skipped.reduce((n, u) => n + u.vocab.length + u.grammar.length, 0) || 1;
  for (const u of skipped) {
    for (const item of [...u.vocab.map((v) => ({ id: v.id, kind: 'vocab' as const })), ...u.grammar.map((g) => ({ id: g.id, kind: 'grammar' as const }))]) {
      const spread = 1 + Math.floor((k++ / total) * 14);
      cards[item.id] = newCard(item.id, item.kind, u.id, now, spread);
    }
    unitsP[u.id] = { status: 'passed', via: 'placement', passedAt: now, gateBest: 0, attempts: 0, checks: [] };
  }
  const exams = { ...p.exams };
  // 若跳過了整個等級，視同該等級檢定通過
  const levels = new Set(skipped.map((u) => u.level));
  for (const l of levels) {
    if (units.filter((u) => u.level === l).every((u) => unitsP[u.id])) exams[l] = { passedAt: now, score: 0 };
  }
  return { ...p, cards, units: unitsP, exams, placementDone: true };
}

export function logActivity(p: Progress, now: number, delta: Partial<Omit<DayLog, 'date'>>): Progress {
  const date = dateKey(now);
  const log = p.log.slice();
  let entry = log.find((l) => l.date === date);
  if (!entry) {
    entry = { date, seconds: 0, answers: 0, correct: 0, units: 0 };
    log.push(entry);
  }
  const i = log.indexOf(entry);
  log[i] = {
    ...entry,
    seconds: entry.seconds + (delta.seconds ?? 0),
    answers: entry.answers + (delta.answers ?? 0),
    correct: entry.correct + (delta.correct ?? 0),
    units: entry.units + (delta.units ?? 0),
  };
  return { ...p, log: log.slice(-400) };
}

/** 連續學習天數（今天或昨天有紀錄才算延續） */
export function streak(p: Progress, now: number): number {
  const days = new Set(p.log.filter((l) => l.answers > 0).map((l) => l.date));
  let t = startOfDay(now);
  if (!days.has(dateKey(t))) t -= DAY;
  let n = 0;
  while (days.has(dateKey(t))) {
    n++;
    t -= DAY;
  }
  return n;
}
