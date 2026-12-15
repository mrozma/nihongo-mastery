import { describe, expect, it } from 'vitest';
import { UNITS, READINGS } from '../src/content';
import { ReadingSchema, UnitSchema } from '../src/content/schema';

describe('課程內容', () => {
  it('至少有一個單元', () => expect(UNITS.length).toBeGreaterThan(0));

  for (const unit of UNITS) {
    describe(unit.id, () => {
      it('符合 schema', () => {
        const r = UnitSchema.safeParse(unit);
        if (!r.success) throw new Error(JSON.stringify(r.error.issues, null, 2));
      });
      it('id 前綴與單元一致', () => {
        for (const x of [...unit.vocab, ...unit.grammar, ...unit.exercises]) {
          expect(x.id.startsWith(unit.id + '-'), x.id).toBe(true);
        }
      });
      it('練習題的 grammarId 都存在，且每個句型至少 4 題', () => {
        const gids = new Set(unit.grammar.map((g) => g.id));
        for (const x of unit.exercises) if (x.grammarId) expect(gids.has(x.grammarId), x.id).toBe(true);
        for (const g of unit.grammar) {
          expect(unit.exercises.filter((x) => x.grammarId === g.id).length, g.id).toBeGreaterThanOrEqual(4);
        }
      });
      it('選擇題答案索引有效', () => {
        for (const x of unit.exercises) if (x.type === 'choice') expect(x.answer).toBeLessThan(x.options.length);
      });
      it('中翻日題至少有一個全假名答案', () => {
        const kanaOnly = /^[぀-ゟ゠-ヿー、。！？・〜～ 　]+$/u;
        for (const x of unit.exercises) {
          if (x.type === 'translate') expect(x.answers.some((a) => kanaOnly.test(a)), x.id).toBe(true);
        }
      });
    });
  }

  it('所有 id 全域唯一', () => {
    const ids = UNITS.flatMap((u) => [u.id, ...u.vocab.map((v) => v.id), ...u.grammar.map((g) => g.id), ...u.exercises.map((x) => x.id)]);
    const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dup).toEqual([]);
  });

  it('單字不跨單元重複', () => {
    const seen = new Map<string, string>();
    const dups: string[] = [];
    for (const u of UNITS) for (const v of u.vocab) {
      const key = v.word + '|' + v.reading;
      if (seen.has(key)) dups.push(`${v.word}（${seen.get(key)} 與 ${u.id}）`);
      else seen.set(key, u.id);
    }
    expect(dups).toEqual([]);
  });

  it('各等級單元序號連續', () => {
    const byLevel = new Map<string, number[]>();
    for (const u of UNITS) byLevel.set(u.level, [...(byLevel.get(u.level) ?? []), u.index]);
    for (const [, idx] of byLevel) expect(idx).toEqual(idx.map((_, i) => i + 1));
  });

  for (const r of READINGS) {
    it(`讀解 ${r.id} 符合 schema`, () => {
      const res = ReadingSchema.safeParse(r);
      if (!res.success) throw new Error(JSON.stringify(res.error.issues, null, 2));
      for (const q of r.questions) expect(q.answer).toBeLessThan(q.options.length);
    });
  }
});
