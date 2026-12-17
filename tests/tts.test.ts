import { describe, expect, it } from 'vitest';
import { wordSpeech } from '../src/tts';

describe('wordSpeech（語音念法）', () => {
  it('有漢字的詞用漢字寫法', () => expect(wordSpeech({ word: '食べる', reading: 'たべる' })).toBe('食べる'));
  it('單一漢字用假名，避免念成音讀', () => {
    expect(wordSpeech({ word: '上', reading: 'うえ' })).toBe('うえ');
    expect(wordSpeech({ word: '歯', reading: 'は' })).toBe('は');
  });
  it('去掉〜', () => expect(wordSpeech({ word: '〜によると', reading: '〜によると' })).toBe('によると'));
  it('tts 覆寫優先', () => expect(wordSpeech({ word: '今日', reading: 'きょう', tts: 'きょう' })).toBe('きょう'));
});
