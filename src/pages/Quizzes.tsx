import { useCallback, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { READINGS, UNITS, unitById } from '../content';
import type { Level } from '../content/schema';
import { QuizRunner, scoreOf, type QuizResult } from '../components/QuizRunner';
import { applyPlacement, CHECK_PASS, EXAM_PASS, levelComplete, logActivity, recordCheck } from '../engine/mastery';
import { buildCheck, buildExam, buildPlacement, makePools, questionForCard, type Question } from '../engine/questions';
import { dueCards, review } from '../engine/srs';
import { useProgress } from '../store/progress';
import { ttsAvailable } from '../tts';
import { describe, Timer, WARMUP_LIMIT } from './UnitSession';

/** 共用：作答後更新卡片與每日紀錄 */
function useSrsAnswer() {
  const { update, now } = useProgress();
  return useCallback(
    (q: Question, correct: boolean, first: boolean) => {
      if (!first) return;
      update((p) => {
        const t = now();
        const card = p.cards[q.itemId];
        const next = card ? { ...p, cards: { ...p.cards, [q.itemId]: review(card, correct, t) } } : p;
        return logActivity(next, t, { answers: 1, correct: correct ? 1 : 0 });
      });
    },
    [update, now],
  );
}

function Missed({ results }: { results: QuizResult[] }) {
  const wrong = results.filter((r) => !r.correct);
  if (!wrong.length) return null;
  return (
    <>
      <h3>答錯的內容</h3>
      <ul className="missed">
        {wrong.map((r) => (
          <li key={r.q.qid} lang="ja">
            {describe(r.q)}
          </li>
        ))}
      </ul>
    </>
  );
}

export function ReviewPage() {
  const { progress, now, update } = useProgress();
  const pools = useMemo(() => makePools(UNITS), []);
  const start = useRef(Date.now());
  const [qs] = useState(() =>
    dueCards(progress.cards, now())
      .slice(0, WARMUP_LIMIT)
      .map((c) => questionForCard(pools, c, ttsAvailable()))
      .filter((q): q is Question => !!q),
  );
  const [done, setDone] = useState<QuizResult[] | null>(null);
  const onAnswer = useSrsAnswer();

  if (!qs.length) return <div className="page">目前沒有到期的複習。<Link to="/">回首頁</Link></div>;
  return (
    <div className="page">
      <header className="session-head">
        <h1>複習</h1>
        <Timer start={start.current} target={5} />
      </header>
      {done ? (
        <div className="card result">
          <div className="score">{Math.round(scoreOf(done) * 100)}%</div>
          <p>答錯的卡片會在 10 分鐘後再次到期，並縮短之後的間隔。</p>
          <Missed results={done} />
          <Link className="btn primary" to="/">
            回首頁
          </Link>
        </div>
      ) : (
        <QuizRunner
          questions={qs}
          requeueWrong
          maxRetry={1}
          onAnswer={onAnswer}
          onFinish={(r) => {
            update((p) => logActivity(p, now(), { seconds: Math.round((Date.now() - start.current) / 1000) }));
            setDone(r);
          }}
        />
      )}
    </div>
  );
}

export function CheckPage() {
  const { unitId = '' } = useParams();
  const unit = unitById.get(unitId);
  const { progress, update, now } = useProgress();
  const [qs] = useState(() => (unit ? buildCheck(unit) : []));
  const [done, setDone] = useState<{ results: QuizResult[]; score: number } | null>(null);
  const onAnswer = useSrsAnswer();
  const up = progress.units[unitId];

  if (!unit || !up) return <div className="page">沒有這個保留檢查。<Link to="/">回首頁</Link></div>;
  return (
    <div className="page">
      <h1>保留檢查：{unit.title}</h1>
      {done ? (
        <div className="card result">
          <div className="score">{Math.round(done.score * 100)}%</div>
          {done.score >= CHECK_PASS ? (
            <p>{progress.units[unitId]?.status === 'mastered' ? '★ 這個單元已精熟！' : '✓ 通過，下一次檢查之後就算精熟。'}</p>
          ) : (
            <p>沒達到 {Math.round(CHECK_PASS * 100)}%。答錯的內容已重新排入複習，明天會再檢查一次。</p>
          )}
          <Missed results={done.results} />
          <Link className="btn primary" to="/">
            回首頁
          </Link>
        </div>
      ) : (
        <>
          <p className="muted">不看提示，確認幾天後仍然記得。需要 {Math.round(CHECK_PASS * 100)}%。</p>
          <QuizRunner
            questions={qs}
            onAnswer={onAnswer}
            onFinish={(results) => {
              const score = scoreOf(results);
              update((p) => recordCheck(p, unitId, score, now()));
              setDone({ results, score });
            }}
          />
        </>
      )}
    </div>
  );
}

export function ExamPage() {
  const { level = 'N5' } = useParams() as { level: Level };
  const { progress, update, now } = useProgress();
  const navigate = useNavigate();
  const [qs] = useState(() => buildExam(UNITS, READINGS, level));
  const [done, setDone] = useState<{ results: QuizResult[]; score: number } | null>(null);
  const start = useRef(Date.now());
  const onAnswer = useSrsAnswer();

  if (!levelComplete(UNITS, progress, level))
    return (
      <div className="page">
        要先通過 {level} 的所有單元才能參加綜合檢定。<Link to="/map">課程地圖</Link>
      </div>
    );
  return (
    <div className="page">
      <header className="session-head">
        <h1>{level} 綜合檢定</h1>
        <Timer start={start.current} target={20} />
      </header>
      {done ? (
        <div className="card result">
          <div className="score">{Math.round(done.score * 100)}%</div>
          {done.score >= EXAM_PASS ? <h2>🏅 通過 {level}！下一級已解鎖。</h2> : <h2>還沒通過（需要 {Math.round(EXAM_PASS * 100)}%）。先複習答錯的內容，明天再試。</h2>}
          <Missed results={done.results} />
          <button className="btn primary" onClick={() => navigate('/')}>
            回首頁
          </button>
        </div>
      ) : (
        <>
          <p className="muted">涵蓋本級所有單元的單字、句型，加上讀解。不提示、不重出。</p>
          <QuizRunner
            questions={qs}
            onAnswer={onAnswer}
            onFinish={(results) => {
              const score = scoreOf(results);
              const t = now();
              update((p) => {
                const q = logActivity(p, t, { seconds: Math.round((Date.now() - start.current) / 1000) });
                return score >= EXAM_PASS ? { ...q, exams: { ...q.exams, [level]: { passedAt: t, score } } } : q;
              });
              setDone({ results, score });
            }}
          />
        </>
      )}
    </div>
  );
}

/** 分級測驗：依單元順序作答，連續 2 個單元沒全對就停止，從第一個沒全對的單元開始 */
export function PlacementPage() {
  const { update, now } = useProgress();
  const navigate = useNavigate();
  const scope = useMemo(() => UNITS.filter((u) => u.level === 'N5' || (u.level === 'N4' && u.index <= 5)), []);
  const [blocks] = useState(() => buildPlacement(scope));
  const [bi, setBi] = useState(0);
  const [failed, setFailed] = useState<number[]>([]);
  const [startAt, setStartAt] = useState<number | null>(null);

  const finish = (startIndex: number) => {
    setStartAt(startIndex);
    update((p) => applyPlacement(p, UNITS, startIndex, now()));
  };

  if (startAt !== null) {
    const u = UNITS[startAt];
    return (
      <div className="page">
        <div className="card result">
          <h2>分級完成</h2>
          {startAt === 0 ? (
            <p>建議從第一單元開始，打好基礎。</p>
          ) : (
            <p>
              前 {startAt} 個單元已標記為「分級跳過」，它們的單字與句型仍會進入複習排程（分散在未來兩週），忘記的會被抓出來。
            </p>
          )}
          {u && (
            <p>
              起點：<b>{u.level} 第 {u.index} 單元「{u.title}」</b>
            </p>
          )}
          <button className="btn primary" onClick={() => navigate('/')}>
            開始學習
          </button>
        </div>
      </div>
    );
  }

  const block = blocks[bi];
  const unit = unitById.get(block.unitId)!;
  return (
    <div className="page">
      <h1>分級測驗</h1>
      <p className="muted">
        第 {bi + 1} / {blocks.length} 組（{unit.level}：{unit.title}）。不會就直接亂答或按「不會」，不要猜，結果才準確。
      </p>
      <QuizRunner
        key={block.unitId}
        questions={block.questions}
        allowOverride
        stopLabel="這組不會"
        onFinish={(results: QuizResult[]) => {
          const ok = results.length === block.questions.length && results.every((r) => r.correct);
          const f = ok ? failed : [...failed, bi];
          setFailed(f);
          const twoInARow = f.length >= 2 && f[f.length - 1] === bi && f[f.length - 2] === bi - 1;
          if (twoInARow || bi + 1 >= blocks.length) finish(UNITS.indexOf(unitById.get(blocks[f[0] ?? blocks.length - 1].unitId)!) + (f.length ? 0 : 1));
          else setBi(bi + 1);
        }}
      />
    </div>
  );
}
