import { useCallback, useRef, useState } from 'react';
import type { Question } from '../engine/questions';
import { QuestionView, type AnswerResult } from './QuestionView';

export interface QuizResult {
  q: Question;
  /** 第一次作答是否正確（計分用） */
  correct: boolean;
  overridden?: boolean;
}

interface Props {
  questions: Question[];
  /** 答錯的題目重新排到後面，直到答對（最多重出 maxRetry 次） */
  requeueWrong?: boolean;
  maxRetry?: number;
  allowOverride?: boolean;
  /** 每次作答後呼叫；first 表示是否為第一次作答 */
  onAnswer?: (q: Question, correct: boolean, first: boolean) => void;
  onFinish: (results: QuizResult[]) => void;
  /** 時間到等原因提早結束 */
  stopLabel?: string;
}

export function QuizRunner({ questions, requeueWrong = false, maxRetry = 3, allowOverride = true, onAnswer, onFinish, stopLabel }: Props) {
  const [queue, setQueue] = useState<Question[]>(questions);
  const [pos, setPos] = useState(0);
  const results = useRef<Map<string, QuizResult>>(new Map());
  const retries = useRef<Map<string, number>>(new Map());

  const q = queue[pos];

  const handleDone = useCallback(
    (r: AnswerResult) => {
      const first = !results.current.has(q.qid);
      if (first) results.current.set(q.qid, { q, correct: r.correct, overridden: r.overridden });
      onAnswer?.(q, r.correct, first);
      let next = queue;
      if (!r.correct && requeueWrong) {
        const n = (retries.current.get(q.qid) ?? 0) + 1;
        retries.current.set(q.qid, n);
        if (n <= maxRetry) {
          next = queue.slice();
          const at = Math.min(next.length, pos + 4);
          next.splice(at, 0, q);
          setQueue(next);
        }
      }
      if (pos + 1 >= next.length) onFinish(Array.from(results.current.values()));
      else setPos(pos + 1);
    },
    [q, queue, pos, requeueWrong, maxRetry, onAnswer, onFinish],
  );

  if (!q) return null;
  const firstCount = results.current.size;
  const firstCorrect = Array.from(results.current.values()).filter((r) => r.correct).length;
  return (
    <div className="quiz">
      <div className="quiz-top">
        <div className="bar">
          <div className="fill" style={{ width: `${(pos / queue.length) * 100}%` }} />
        </div>
        <span className="muted small">
          {pos + 1} / {queue.length}
          {firstCount > 0 && ` · 正確率 ${Math.round((firstCorrect / firstCount) * 100)}%`}
        </span>
        {stopLabel && (
          <button className="btn small ghost" onClick={() => onFinish(Array.from(results.current.values()))}>
            {stopLabel}
          </button>
        )}
      </div>
      <QuestionView key={`${q.qid}@${pos}`} q={q} onDone={handleDone} allowOverride={allowOverride} />
    </div>
  );
}

export function scoreOf(results: QuizResult[]): number {
  if (results.length === 0) return 0;
  return results.filter((r) => r.correct).length / results.length;
}
