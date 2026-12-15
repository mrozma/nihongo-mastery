import { describe, expect, it } from 'vitest';
import type { Unit } from '../src/content/schema';
import { applyPlacement, dueChecks, emptyProgress, logActivity, nextUnit, passUnit, recordCheck, streak, unitState } from '../src/engine/mastery';
import { DAY } from '../src/engine/srs';

const T0 = new Date('2026-01-01T09:00:00').getTime();

function mk(level: 'N5' | 'N4', index: number): Unit {
  const id = `${level.toLowerCase()}-${String(index).padStart(2, '0')}`;
  return {
    id, level, index, title: id, summary: '',
    vocab: [{ id: `${id}-v-a`, word: 'あ', reading: 'あ', meaning: 'a', pos: '名詞', example: { ja: 'あ', zh: 'a' } }],
    grammar: [{ id: `${id}-g-a`, pattern: 'p', meaning: 'm', formation: 'f', explanation: 'e', examples: [] }],
    exercises: [],
  } as unknown as Unit;
}
const units = [mk('N5', 1), mk('N5', 2), mk('N4', 1)];

describe('解鎖規則', () => {
  it('只有第一單元可學', () => {
    const p = emptyProgress();
    expect(unitState(units, p, 'n5-01')).toBe('available');
    expect(unitState(units, p, 'n5-02')).toBe('locked');
  });
  it('通過後解鎖下一單元並建立卡片與檢查', () => {
    const p = passUnit(emptyProgress(), units[0], 0.9, new Set(), T0);
    expect(unitState(units, p, 'n5-01')).toBe('passed');
    expect(unitState(units, p, 'n5-02')).toBe('available');
    expect(Object.keys(p.cards)).toEqual(['n5-01-v-a', 'n5-01-g-a']);
    expect(p.units['n5-01'].checks).toHaveLength(2);
  });
  it('跨等級需要通過檢定', () => {
    let p = passUnit(emptyProgress(), units[0], 0.9, new Set(), T0);
    p = passUnit(p, units[1], 0.9, new Set(), T0);
    expect(unitState(units, p, 'n4-01')).toBe('locked');
    expect(nextUnit(units, p, T0).examLevel).toBe('N5');
    p = { ...p, exams: { N5: { passedAt: T0, score: 0.9 } } };
    expect(unitState(units, p, 'n4-01')).toBe('available');
    expect(nextUnit(units, p, T0).unit?.id).toBe('n4-01');
  });
});

describe('保留檢查與精熟', () => {
  it('3 天後到期、通過兩次即精熟', () => {
    let p = passUnit(emptyProgress(), units[0], 0.9, new Set(), T0);
    expect(dueChecks(p, T0 + 2 * DAY)).toHaveLength(0);
    expect(dueChecks(p, T0 + 3 * DAY)).toHaveLength(1);
    p = recordCheck(p, 'n5-01', 0.9, T0 + 3 * DAY);
    expect(p.units['n5-01'].status).toBe('passed');
    expect(dueChecks(p, T0 + 3 * DAY)).toHaveLength(0);
    expect(dueChecks(p, T0 + 10 * DAY)).toHaveLength(1);
    p = recordCheck(p, 'n5-01', 0.8, T0 + 10 * DAY);
    expect(p.units['n5-01'].status).toBe('mastered');
  });
  it('未通過則隔天重考', () => {
    let p = passUnit(emptyProgress(), units[0], 0.9, new Set(), T0);
    p = recordCheck(p, 'n5-01', 0.5, T0 + 3 * DAY);
    expect(p.units['n5-01'].checks[0].done).toBe(false);
    expect(dueChecks(p, T0 + 3 * DAY + 3600_000)).toHaveLength(0);
    expect(dueChecks(p, T0 + 4 * DAY)).toHaveLength(1);
  });
  it('兩個以上檢查到期時暫停新單元', () => {
    let p = passUnit(emptyProgress(), units[0], 0.9, new Set(), T0);
    p = passUnit(p, units[1], 0.9, new Set(), T0);
    expect(nextUnit(units, p, T0 + 3 * DAY).blocked).toBe(true);
    expect(nextUnit(units, p, T0 + DAY).blocked).toBe(false);
  });
});

describe('分級測驗', () => {
  it('跳過的單元標記為 placed，卡片分散到期，整級跳過視同檢定通過', () => {
    const p = applyPlacement(emptyProgress(), units, 2, T0);
    expect(unitState(units, p, 'n5-01')).toBe('placed');
    expect(p.exams.N5).toBeTruthy();
    expect(unitState(units, p, 'n4-01')).toBe('available');
    const dues = Object.values(p.cards).map((c) => (c.due - T0) / DAY);
    expect(Math.min(...dues)).toBeGreaterThanOrEqual(1);
    expect(Math.max(...dues)).toBeLessThanOrEqual(15);
    expect(dueChecks(p, T0 + 30 * DAY)).toHaveLength(0);
  });
});

describe('連續天數', () => {
  it('計算連續學習天數', () => {
    let p = emptyProgress();
    for (const d of [0, 1, 2]) p = logActivity(p, T0 + d * DAY, { answers: 5 });
    expect(streak(p, T0 + 2 * DAY)).toBe(3);
    expect(streak(p, T0 + 3 * DAY)).toBe(3);
    expect(streak(p, T0 + 4 * DAY)).toBe(0);
  });
});
