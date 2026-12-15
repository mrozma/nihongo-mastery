import { describe, expect, it } from 'vitest';
import { DAY, dueCards, newCard, review } from '../src/engine/srs';

const T0 = new Date('2026-01-01T09:00:00').getTime();

describe('SRS', () => {
  it('新卡片隔天到期', () => {
    const c = newCard('a', 'vocab', 'n5-01', T0);
    expect(c.due).toBe(T0 + DAY);
    expect(dueCards({ a: c }, T0)).toHaveLength(0);
    expect(dueCards({ a: c }, T0 + DAY)).toHaveLength(1);
  });
  it('答對間隔遞增：1 → 3 → ~8 → ~20', () => {
    let c = newCard('a', 'vocab', 'n5-01', T0);
    const intervals: number[] = [];
    let t = T0;
    for (let i = 0; i < 4; i++) {
      t = c.due;
      c = review(c, true, t);
      intervals.push(c.interval);
    }
    expect(intervals[0]).toBe(3);
    expect(intervals[1]).toBeGreaterThanOrEqual(7);
    expect(intervals[2]).toBeGreaterThan(intervals[1]);
    expect(intervals[3]).toBeGreaterThan(intervals[2]);
  });
  it('答錯重置並降低 ease，10 分鐘後到期', () => {
    const c = review(newCard('a', 'vocab', 'n5-01', T0), false, T0 + DAY);
    expect(c.interval).toBe(0);
    expect(c.lapses).toBe(1);
    expect(c.ease).toBeCloseTo(2.3);
    expect(c.due - (T0 + DAY)).toBe(10 * 60_000);
    const again = review(c, true, c.due);
    expect(again.interval).toBe(1);
  });
  it('ease 下限 1.3', () => {
    let c = newCard('a', 'vocab', 'n5-01', T0);
    for (let i = 0; i < 20; i++) c = review(c, false, T0);
    expect(c.ease).toBe(1.3);
  });
});
