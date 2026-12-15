import { describe, expect, it } from 'vitest';
import { UNITS } from '../src/content';
import { buildCheck, buildGate, buildPractice, makePools, splitExercises } from '../src/engine/questions';
import { newCard } from '../src/engine/srs';

const pools = makePools(UNITS);

describe('出題', () => {
  for (const unit of UNITS) {
    it(`${unit.id}：練習與關卡題目完整`, () => {
      const { practice, gate } = splitExercises(unit);
      expect(practice.length + gate.length).toBe(unit.exercises.length);
      expect(gate.length).toBe(unit.grammar.length * 2);
      const pq = buildPractice(pools, unit, practice, true);
      expect(pq.length).toBe(unit.vocab.length * 2 + practice.length);
      for (const q of pq) if (q.kind === 'recog' || q.kind === 'listen') expect(q.answer).toBeGreaterThanOrEqual(0);
      const gq = buildGate(pools, unit, gate, {});
      expect(gq.length).toBe(Math.min(8, unit.vocab.length) + gate.length);
      expect(buildCheck(unit).length).toBeGreaterThanOrEqual(6);
    });
  }
  it('關卡含舊單元交錯題', () => {
    if (UNITS.length < 2) return;
    const old = UNITS[0];
    const cards = Object.fromEntries(old.vocab.map((v) => [v.id, newCard(v.id, 'vocab', old.id, 0)]));
    const gq = buildGate(pools, UNITS[1], splitExercises(UNITS[1]).gate, cards);
    expect(gq.some((q) => q.unitId === old.id)).toBe(true);
  });
});
