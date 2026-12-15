import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { UNITS, unitById } from '../content';
import { LessonIntro } from '../components/LessonIntro';
import { QuizRunner, scoreOf, type QuizResult } from '../components/QuizRunner';
import { GATE_PASS, logActivity, passUnit, unitState } from '../engine/mastery';
import { buildGate, buildPractice, exerciseQ, makePools, questionForCard, recallQ, recogQ, splitExercises, type Question } from '../engine/questions';
import { dueCards, review } from '../engine/srs';
import { useProgress } from '../store/progress';
import { ttsAvailable } from '../tts';

type Step = 'review' | 'learn' | 'practice' | 'gate' | 'result' | 'remedial';
const STEPS: { key: Step; label: string; minutes: number }[] = [
  { key: 'review', label: '暖身複習', minutes: 4 },
  { key: 'learn', label: '新內容', minutes: 5 },
  { key: 'practice', label: '練習', minutes: 7 },
  { key: 'gate', label: '關卡測驗', minutes: 4 },
];
export const WARMUP_LIMIT = 20;

export function Timer({ start, target = 20 }: { start: number; target?: number }) {
  const [t, setT] = useState(Date.now());
  useEffect(() => {
    const h = setInterval(() => setT(Date.now()), 1000);
    return () => clearInterval(h);
  }, []);
  const s = Math.floor((t - start) / 1000);
  const over = s > target * 60;
  return (
    <span className={`timer ${over ? 'over' : ''}`} title={`目標 ${target} 分鐘內`}>
      ⏱ {Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')} / {target}:00
    </span>
  );
}

export function UnitSession() {
  const { id = '' } = useParams();
  const unit = unitById.get(id);
  const navigate = useNavigate();
  const { progress, update, now } = useProgress();
  const pools = useMemo(() => makePools(UNITS), []);
  const tts = useMemo(() => ttsAvailable(), []);
  const start = useRef(Date.now());

  const [reviewQs] = useState<Question[]>(() =>
    dueCards(progress.cards, now())
      .filter((c) => c.unitId !== id)
      .slice(0, WARMUP_LIMIT)
      .map((c) => questionForCard(pools, c, tts))
      .filter((q): q is Question => !!q),
  );
  const [step, setStep] = useState<Step>(reviewQs.length ? 'review' : 'learn');
  const [split] = useState(() => (unit ? splitExercises(unit) : { practice: [], gate: [] }));
  const [practiceQs] = useState<Question[]>(() => (unit ? buildPractice(pools, unit, split.practice, tts) : []));
  const [gateQs, setGateQs] = useState<Question[]>([]);
  const [remedialQs, setRemedialQs] = useState<Question[]>([]);
  const [gate, setGate] = useState<{ results: QuizResult[]; score: number } | null>(null);

  const reviewAnswer = useCallback(
    (q: Question, correct: boolean, first: boolean) => {
      if (!first) return;
      update((p) => {
        const card = p.cards[q.itemId];
        const t = now();
        const next = card ? { ...p, cards: { ...p.cards, [q.itemId]: review(card, correct, t) } } : p;
        return logActivity(next, t, { answers: 1, correct: correct ? 1 : 0 });
      });
    },
    [update, now],
  );

  const practiceAnswer = useCallback(
    (_q: Question, correct: boolean, first: boolean) => {
      if (first) update((p) => logActivity(p, now(), { answers: 1, correct: correct ? 1 : 0 }));
    },
    [update, now],
  );

  /** 關卡中的舊單元題目也更新 SRS */
  const gateAnswer = useCallback(
    (q: Question, correct: boolean, first: boolean) => {
      if (q.unitId !== id) reviewAnswer(q, correct, first);
      else practiceAnswer(q, correct, first);
    },
    [id, reviewAnswer, practiceAnswer],
  );

  if (!unit) return <div className="page">找不到單元。<Link to="/map">回課程地圖</Link></div>;
  const state = unitState(UNITS, progress, unit.id);
  if (state === 'locked')
    return (
      <div className="page">
        <p>這個單元還沒解鎖：請先通過前一個單元{unit.index === 1 ? '與上一級的綜合檢定' : ''}。</p>
        <Link to="/map">回課程地圖</Link>
      </div>
    );

  const startGate = () => {
    setGateQs(buildGate(pools, unit, split.gate, progress.cards));
    setStep('gate');
  };

  const finishGate = (results: QuizResult[]) => {
    const score = scoreOf(results);
    setGate({ results, score });
    const t = now();
    const elapsed = Math.round((Date.now() - start.current) / 1000);
    if (score >= GATE_PASS) {
      const wrong = new Set(results.filter((r) => !r.correct && r.q.unitId === unit.id).map((r) => r.q.itemId));
      update((p) => logActivity(passUnit(p, unit, score, wrong, t), t, { units: 1, seconds: elapsed }));
      start.current = Date.now();
    }
    setStep('result');
  };

  const startRemedial = () => {
    const missed = gate!.results.filter((r) => !r.correct && r.q.unitId === unit.id);
    const qs: Question[] = [];
    for (const r of missed) {
      if (r.q.kind === 'recall' || r.q.kind === 'dictation') {
        qs.push(recogQ(pools, unit, r.q.vocab, Math.random), recallQ(unit, r.q.vocab));
      } else if (r.q.kind === 'exercise') {
        qs.push(exerciseQ(unit, r.q.ex));
        const sibling = unit.exercises.find((x) => x.grammarId === r.q.itemId && x.id !== (r.q as { ex: { id: string } }).ex.id);
        if (sibling) qs.push(exerciseQ(unit, sibling));
      }
    }
    setRemedialQs(qs);
    setStep(qs.length ? 'remedial' : 'gate');
    if (!qs.length) startGate();
  };

  const stepIndex = STEPS.findIndex((s) => s.key === (step === 'remedial' ? 'practice' : step === 'result' ? 'gate' : step));

  return (
    <div className="page session">
      <header className="session-head">
        <div>
          <div className="muted small">
            {unit.level} · 第 {unit.index} 單元
          </div>
          <h1>{unit.title}</h1>
        </div>
        <Timer start={start.current} />
      </header>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.key} className={i < stepIndex ? 'done' : i === stepIndex ? 'current' : ''}>
            {s.label}
            <span className="muted small"> ~{s.minutes}分</span>
          </li>
        ))}
      </ol>

      {step === 'review' && (
        <>
          <p className="muted">先複習到期的舊內容（{reviewQs.length} 題）。答錯的會在稍後再出現一次。</p>
          <QuizRunner questions={reviewQs} requeueWrong maxRetry={1} onAnswer={reviewAnswer} onFinish={() => setStep('learn')} stopLabel="跳過剩餘複習" />
        </>
      )}

      {step === 'learn' && (
        <>
          <p className="summary">🎯 {unit.summary}</p>
          <LessonIntro unit={unit} onDone={() => setStep('practice')} />
        </>
      )}

      {step === 'practice' && (
        <>
          <p className="muted">由易到難練習；答錯的題目會在後面重出，直到答對。</p>
          <QuizRunner questions={practiceQs} requeueWrong onAnswer={practiceAnswer} onFinish={startGate} />
        </>
      )}

      {step === 'remedial' && (
        <>
          <p className="muted">補強練習：針對關卡測驗答錯的內容。</p>
          <QuizRunner questions={remedialQs} requeueWrong onAnswer={practiceAnswer} onFinish={startGate} />
        </>
      )}

      {step === 'gate' && (
        <>
          <p className="muted">
            關卡測驗：不提示、不重出，正確率需達 {Math.round(GATE_PASS * 100)}%。其中約 1/5 是先前單元的題目。
          </p>
          <QuizRunner key={gateQs[0]?.qid} questions={gateQs} onAnswer={gateAnswer} onFinish={finishGate} />
        </>
      )}

      {step === 'result' && gate && (
        <div className="result card">
          <div className="score">{Math.round(gate.score * 100)}%</div>
          {gate.score >= GATE_PASS ? (
            <>
              <h2>🎉 通過！</h2>
              <p>
                這個單元的單字與句型已加入複習排程。<b>3 天後與 10 天後</b>會有簡短的保留檢查，兩次都通過才算「已精熟」。
              </p>
              <div className="row">
                <button className="btn primary" onClick={() => navigate('/')}>
                  回首頁
                </button>
                <Link className="btn" to="/map">
                  課程地圖
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2>還差一點</h2>
              <p>需要 {Math.round(GATE_PASS * 100)}% 才能通過。以下是答錯的內容，先做一輪補強練習，再重新測驗：</p>
              <ul className="missed">
                {gate.results
                  .filter((r) => !r.correct)
                  .map((r) => (
                    <li key={r.q.qid} lang="ja">
                      {describe(r.q)}
                    </li>
                  ))}
              </ul>
              <div className="row">
                <button className="btn primary" onClick={startRemedial}>
                  補強練習 → 重新測驗
                </button>
                <button className="btn" onClick={() => navigate('/')}>
                  明天再來
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function describe(q: Question): string {
  switch (q.kind) {
    case 'recog':
    case 'listen':
    case 'recall':
    case 'dictation':
      return `${q.vocab.word}（${q.vocab.reading}）— ${q.vocab.meaning}`;
    case 'reading':
      return `讀解：${q.q.prompt} → ${q.q.options[q.q.answer]}`;
    case 'exercise': {
      const ex = q.ex;
      const s = ex.type === 'cloze' ? ex.sentence.replace('＿＿', `【${ex.answers[0]}】`) : ex.type === 'reorder' ? ex.tokens.join('') : ex.type === 'translate' ? ex.answers[0] : `${ex.prompt} → ${ex.options[ex.answer]}`;
      return q.grammar ? `${s}（句型：${q.grammar.pattern}）` : s;
    }
  }
}
