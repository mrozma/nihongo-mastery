import { useEffect, useState } from 'react';
import type { Grammar, Unit, Vocab } from '../content/schema';
import { speak } from '../tts';

type Page = { kind: 'vocab'; v: Vocab } | { kind: 'grammar'; g: Grammar };

/** 新內容導讀：逐一看單字卡，再看句型說明 */
export function LessonIntro({ unit, onDone }: { unit: Unit; onDone: () => void }) {
  const pages: Page[] = [...unit.vocab.map((v) => ({ kind: 'vocab' as const, v })), ...unit.grammar.map((g) => ({ kind: 'grammar' as const, g }))];
  const [i, setI] = useState(0);
  const page = pages[i];

  useEffect(() => {
    if (page.kind === 'vocab') speak(page.v.reading);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  const next = () => (i + 1 < pages.length ? setI(i + 1) : onDone());

  return (
    <div className="intro">
      <div className="muted small">
        新內容 {i + 1} / {pages.length}（← → 切換）
      </div>
      {page.kind === 'vocab' ? (
        <div className="card vocab-card">
          <div className="pos muted">{page.v.pos}</div>
          <div className="big" lang="ja">
            {page.v.word}
            <button className="btn icon" onClick={() => speak(page.v.reading)}>
              🔊
            </button>
          </div>
          {page.v.word !== page.v.reading && <div className="reading" lang="ja">{page.v.reading}</div>}
          <div className="meaning">{page.v.meaning}</div>
          <div className="example">
            <span lang="ja">{page.v.example.ja}</span>
            <button className="btn icon" onClick={() => speak(page.v.example.kana ?? page.v.example.ja)}>
              🔊
            </button>
            {page.v.example.kana && page.v.example.kana !== page.v.example.ja && (
              <div className="muted small" lang="ja">
                {page.v.example.kana}
              </div>
            )}
            <div className="muted">{page.v.example.zh}</div>
          </div>
          {page.v.note && <div className="note">{page.v.note}</div>}
          <div className="tip muted small">試著在心裡把這個字念出來，並想一個自己會用到的句子。</div>
        </div>
      ) : (
        <div className="card grammar-card">
          <div className="q-type">句型</div>
          <h2 lang="ja">{page.g.pattern}</h2>
          <div className="meaning">{page.g.meaning}</div>
          <div className="formation">
            <b>接續：</b>
            <span lang="ja">{page.g.formation}</span>
          </div>
          <p>{page.g.explanation}</p>
          <ul className="examples">
            {page.g.examples.map((e, k) => (
              <li key={k}>
                <span lang="ja">{e.ja}</span>
                <button className="btn icon" onClick={() => speak(e.kana ?? e.ja)}>
                  🔊
                </button>
                <div className="muted">{e.zh}</div>
              </li>
            ))}
          </ul>
          {page.g.pitfalls && <div className="note">⚠ {page.g.pitfalls}</div>}
        </div>
      )}
      <div className="row">
        <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>
          ← 上一個
        </button>
        <button className="btn primary" onClick={next}>
          {i + 1 < pages.length ? '下一個 →' : '開始練習 →'}
        </button>
      </div>
    </div>
  );
}
