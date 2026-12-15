import { toHiragana } from 'wanakana';

const PUNCT = /[\s　。、，,.．！!？?「」『』（）()・〜～\-]/gu;

/** 正規化：全半形統一、去除標點與空白、片假名／羅馬字→平假名 */
export function normalize(s: string): string {
  const nfkc = s.normalize('NFKC').toLowerCase().replace(PUNCT, '');
  return toHiragana(nfkc, { passRomaji: false, convertLongVowelMark: false });
}

/** 助詞發音寬鬆比對：は→わ、へ→え、を→お（只用來給「寫法提醒」） */
function particleLoose(s: string): string {
  return s.replace(/は/g, 'わ').replace(/へ/g, 'え').replace(/を/g, 'お');
}

export type GradeResult = { correct: boolean; note?: string };

export function grade(input: string, accepted: string[]): GradeResult {
  const n = normalize(input);
  if (!n) return { correct: false };
  const targets = accepted.map(normalize);
  if (targets.includes(n)) return { correct: true };
  const loose = particleLoose(n);
  if (targets.some((t) => particleLoose(t) === loose)) {
    return { correct: true, note: '意思正確，但注意助詞寫法：は（ha）、へ（he）、を（wo）。' };
  }
  return { correct: false };
}

/** 單字回想可接受的答案：一般寫法、讀音、accept */
export function vocabAnswers(v: { word: string; reading: string; accept?: string[] }): string[] {
  return [v.word, v.reading, ...(v.accept ?? [])];
}
