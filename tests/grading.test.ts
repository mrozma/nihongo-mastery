import { describe, expect, it } from 'vitest';
import { grade, normalize, vocabAnswers } from '../src/engine/grading';

describe('normalize', () => {
  it('羅馬字→平假名', () => expect(normalize('taberu')).toBe('たべる'));
  it('片假名→平假名', () => expect(normalize('コーヒー')).toBe(normalize('こーひー')));
  it('去除標點與空白', () => expect(normalize('わたしは がくせいです。')).toBe('わたしはがくせいです'));
  it('全形英數', () => expect(normalize('ＡＢ')).toBe(normalize('ab')));
});

describe('grade', () => {
  it('完全相符', () => expect(grade('私は医者です', ['私は医者です', 'わたしはいしゃです']).correct).toBe(true));
  it('全假名也算對', () => expect(grade('わたしはいしゃです。', ['私は医者です', 'わたしはいしゃです']).correct).toBe(true));
  it('羅馬字輸入', () => expect(grade('watashihaishadesu', ['わたしはいしゃです']).correct).toBe(true));
  it('助詞は寫成わ：算對但提醒', () => {
    const r = grade('わたしわいしゃです', ['わたしはいしゃです']);
    expect(r.correct).toBe(true);
    expect(r.note).toBeTruthy();
  });
  it('錯誤答案', () => expect(grade('わたしはせんせいです', ['わたしはいしゃです']).correct).toBe(false));
  it('空白答案', () => expect(grade('  ', ['は']).correct).toBe(false));
  it('單字可用漢字或讀音', () => {
    const v = { word: '食べる', reading: 'たべる' };
    expect(grade('食べる', vocabAnswers(v)).correct).toBe(true);
    expect(grade('taberu', vocabAnswers(v)).correct).toBe(true);
    expect(grade('nomu', vocabAnswers(v)).correct).toBe(false);
  });
});
