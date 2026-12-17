import { useEffect, useState } from 'react';
import type { Exercise } from '../content/schema';
import { grade, vocabAnswers } from '../engine/grading';
import type { Question } from '../engine/questions';
import { speak, wordSpeech } from '../tts';
import { KanaInput } from './KanaInput';
import { Reorder } from './exercises/Reorder';

export interface AnswerResult {
  correct: boolean;
  /** 使用者自行判定答對（寫法不同） */
  overridden?: boolean;
}

interface Props {
  q: Question;
  onDone: (r: AnswerResult) => void;
  /** 允許「我的答案其實正確」按鈕 */
  allowOverride?: boolean;
}

type Feedback = { correct: boolean; given: string; note?: string; typed: boolean };

const SpeakBtn = ({ text, label = '🔊' }: { text: string; label?: string }) => (
  <button type="button" className="btn icon" title="播放發音" onClick={() => speak(text)}>
    {label}
  </button>
);

function fullSentence(ex: Exercise): string {
  switch (ex.type) {
    case 'cloze':
      return ex.sentence.replace('＿＿', ex.answers[0]);
    case 'reorder':
      return ex.tokens.join('');
    case 'translate':
      return ex.answers[0];
    case 'choice':
      return ex.options[ex.answer];
  }
}

function typeLabel(q: Question): string {
  switch (q.kind) {
    case 'recog':
      return '這個字是什麼意思？';
    case 'listen':
      return '聽發音，選出正確的字';
    case 'recall':
      return '用日文說出：';
    case 'dictation':
      return '聽寫：輸入你聽到的字（假名）';
    case 'reading':
      return '讀解';
    case 'exercise':
      return { cloze: '填空', reorder: '句子重組', translate: '中翻日', choice: '選擇' }[q.ex.type];
  }
}

export function QuestionView({ q, onDone, allowOverride = true }: Props) {
  const [fb, setFb] = useState<Feedback | null>(null);

  useEffect(() => {
    setFb(null);
    if (q.kind === 'listen' || q.kind === 'dictation') {
      const t = setTimeout(() => speak(wordSpeech(q.vocab)), 250);
      return () => clearTimeout(t);
    }
  }, [q]);

  // 回饋畫面：按 Enter 繼續
  useEffect(() => {
    if (!fb) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onDone({ correct: fb.correct });
      }
    };
    const t = setTimeout(() => window.addEventListener('keydown', handler), 150);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', handler);
    };
  }, [fb, onDone]);

  // 選擇題：按數字鍵作答
  const options = q.kind === 'recog' || q.kind === 'listen' ? q.options : q.kind === 'reading' ? q.q.options : q.kind === 'exercise' && q.ex.type === 'choice' ? q.ex.options : null;
  const answerIndex = q.kind === 'recog' || q.kind === 'listen' ? q.answer : q.kind === 'reading' ? q.q.answer : q.kind === 'exercise' && q.ex.type === 'choice' ? q.ex.answer : -1;

  const choose = (i: number) => {
    if (fb || !options) return;
    const correct = i === answerIndex;
    setFb({ correct, given: options[i], typed: false });
    if (q.kind === 'recog' || q.kind === 'listen') speak(wordSpeech(q.vocab));
  };

  useEffect(() => {
    if (!options || fb) return;
    const handler = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) choose(n - 1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  const submitTyped = (value: string, accepted: string[]) => {
    if (fb) return;
    const r = grade(value, accepted);
    setFb({ correct: r.correct, given: value, note: r.note, typed: true });
    if (q.kind === 'recall' || q.kind === 'dictation') speak(wordSpeech(q.vocab));
  };

  const submitReorder = (tokens: string[], correctTokens: string[]) => {
    if (fb) return;
    setFb({ correct: tokens.join('') === correctTokens.join(''), given: tokens.join(' '), typed: false });
  };

  return (
    <div className={`question ${fb ? (fb.correct ? 'is-correct' : 'is-wrong') : ''}`}>
      <div className="q-type">{typeLabel(q)}</div>
      <Prompt q={q} />

      {options && (
        <div className="options">
          {options.map((o, i) => (
            <button
              key={i}
              lang="ja"
              className={`option ${fb && i === answerIndex ? 'right' : ''} ${fb && !fb.correct && o === fb.given ? 'wrong' : ''}`}
              disabled={!!fb}
              onClick={() => choose(i)}
            >
              <span className="key">{i + 1}</span> {o}
            </button>
          ))}
        </div>
      )}

      {q.kind === 'recall' && <KanaInput disabled={!!fb} onSubmit={(v) => submitTyped(v, vocabAnswers(q.vocab))} />}
      {q.kind === 'dictation' && <KanaInput disabled={!!fb} onSubmit={(v) => submitTyped(v, [q.vocab.reading, q.vocab.word, ...(q.vocab.accept ?? [])])} />}
      {q.kind === 'exercise' && (q.ex.type === 'cloze' || q.ex.type === 'translate') && (
        <KanaInput key={q.qid} disabled={!!fb} onSubmit={(v) => submitTyped(v, (q.ex as { answers: string[] }).answers)} />
      )}
      {q.kind === 'exercise' && q.ex.type === 'reorder' && (
        <Reorder key={q.qid} tokens={q.ex.tokens} disabled={!!fb} onSubmit={(t) => submitReorder(t, (q.ex as { tokens: string[] }).tokens)} />
      )}

      {fb && (
        <div className="feedback">
          <div className="verdict">{fb.correct ? '✓ 正確' : '✗ 不對'}</div>
          {!fb.correct && fb.typed && (
            <div className="given">
              你的答案：<span lang="ja">{fb.given}</span>
            </div>
          )}
          {fb.note && <div className="note">{fb.note}</div>}
          <Solution q={q} />
          <div className="row">
            {!fb.correct && fb.typed && allowOverride && (
              <button className="btn ghost" onClick={() => onDone({ correct: true, overridden: true })} title="例如漢字／假名混寫、或另一種正確說法">
                我的答案其實正確
              </button>
            )}
            <button className="btn primary" onClick={() => onDone({ correct: fb.correct })}>
              繼續 ⏎
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Prompt({ q }: { q: Question }) {
  switch (q.kind) {
    case 'recog':
      return (
        <div className="prompt">
          <div className="big" lang="ja">
            {q.vocab.word} <SpeakBtn text={wordSpeech(q.vocab)} />
          </div>
          {q.vocab.word !== q.vocab.reading && <div className="reading" lang="ja">{q.vocab.reading}</div>}
        </div>
      );
    case 'listen':
    case 'dictation':
      return (
        <div className="prompt">
          <SpeakBtn text={wordSpeech(q.vocab)} label="🔊 再聽一次" />
        </div>
      );
    case 'recall':
      return (
        <div className="prompt">
          <div className="big">{q.vocab.meaning}</div>
          <div className="muted">{q.vocab.pos}</div>
        </div>
      );
    case 'reading':
      return (
        <div className="prompt">
          <details open className="passage">
            <summary>{q.reading.title}</summary>
            <p lang="ja">{q.reading.passage}</p>
          </details>
          <div className="big-ish">{q.q.prompt}</div>
        </div>
      );
    case 'exercise': {
      const ex = q.ex;
      if (ex.type === 'cloze')
        return (
          <div className="prompt">
            <div className="big-ish" lang="ja">
              {ex.sentence.split('＿＿')[0]}
              <span className="blank">＿＿＿</span>
              {ex.sentence.split('＿＿')[1]}
            </div>
            <div className="muted">{ex.zh}</div>
            {ex.hint && <div className="hint">提示：{ex.hint}</div>}
          </div>
        );
      if (ex.type === 'reorder' || ex.type === 'translate')
        return (
          <div className="prompt">
            <div className="big-ish">{ex.zh}</div>
          </div>
        );
      return (
        <div className="prompt">
          <div className="big-ish" lang="ja">{ex.prompt}</div>
        </div>
      );
    }
  }
}

function Solution({ q }: { q: Question }) {
  if (q.kind === 'recog' || q.kind === 'listen' || q.kind === 'recall' || q.kind === 'dictation') {
    const v = q.vocab;
    return (
      <div className="solution">
        <div className="sol-main" lang="ja">
          {v.word}
          {v.word !== v.reading && <span className="reading">【{v.reading}】</span>} <SpeakBtn text={wordSpeech(v)} />
          <span className="zh"> {v.meaning}</span>
        </div>
        <div className="example">
          <span lang="ja">{v.example.ja}</span> <SpeakBtn text={v.example.ja} />
          <div className="muted">{v.example.zh}</div>
        </div>
        {v.note && <div className="note">{v.note}</div>}
      </div>
    );
  }
  if (q.kind === 'reading') {
    return (
      <div className="solution">
        正解：<span lang="ja">{q.q.options[q.q.answer]}</span>
        {q.q.explanation && <div className="note">{q.q.explanation}</div>}
      </div>
    );
  }
  const ex = q.ex;
  const sentence = fullSentence(ex);
  return (
    <div className="solution">
      <div className="sol-main" lang="ja">
        {ex.type === 'cloze' && <>答案：{ex.answers.join(' ／ ')}　</>}
        {ex.type !== 'choice' && (
          <>
            {sentence} <SpeakBtn text={sentence} />
          </>
        )}
        {ex.type === 'choice' && <>正解：{sentence}</>}
      </div>
      {ex.type === 'translate' && ex.answers.length > 2 && (
        <div className="muted" lang="ja">
          其他說法：{ex.answers.slice(1).join(' ／ ')}
        </div>
      )}
      {ex.explanation && <div className="note">{ex.explanation}</div>}
      {q.grammar && (
        <div className="grammar-ref">
          句型：<b lang="ja">{q.grammar.pattern}</b> — {q.grammar.meaning}
        </div>
      )}
    </div>
  );
}
