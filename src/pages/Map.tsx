import { Link } from 'react-router-dom';
import { LEVELS, UNITS, unitsOfLevel } from '../content';
import { levelComplete, unitState, type UnitState } from '../engine/mastery';
import { useProgress } from '../store/progress';

const LABEL: Record<UnitState, string> = {
  locked: '🔒 未解鎖',
  available: '▶ 可學習',
  passed: '✓ 已通過',
  mastered: '★ 已精熟',
  placed: '↷ 分級跳過',
};

export function MapPage() {
  const { progress } = useProgress();
  return (
    <div className="page map">
      <h1>課程地圖</h1>
      <p className="muted">已通過＝關卡測驗 ≥85%；已精熟＝3 天、10 天後的保留檢查都通過。</p>
      {LEVELS.map((level) => {
        const units = unitsOfLevel(level);
        const exam = progress.exams[level];
        return (
          <section key={level} className="level">
            <h2>
              {level} {level === 'N3' ? '（中階）' : level === 'N2' ? '（進階）' : ''}
              {exam && <span className="badge">檢定通過 {exam.score ? Math.round(exam.score * 100) + '%' : '（分級）'}</span>}
            </h2>
            {units.length === 0 ? (
              <p className="muted">內容準備中。</p>
            ) : (
              <>
                <ol className="unit-list">
                  {units.map((u) => {
                    const s = unitState(UNITS, progress, u.id);
                    const up = progress.units[u.id];
                    return (
                      <li key={u.id} className={`unit-item ${s}`}>
                        {s === 'locked' ? (
                          <span>
                            {u.index}. {u.title}
                          </span>
                        ) : (
                          <Link to={`/unit/${u.id}`}>
                            {u.index}. {u.title}
                          </Link>
                        )}
                        <span className="state small">
                          {LABEL[s]}
                          {up && up.via === 'lesson' && ` · 最佳 ${Math.round(up.gateBest * 100)}% · 檢查 ${up.checks.filter((c) => c.done).length}/${up.checks.length}`}
                        </span>
                      </li>
                    );
                  })}
                </ol>
                {levelComplete(UNITS, progress, level) && !exam && (
                  <Link className="btn primary" to={`/exam/${level}`}>
                    參加 {level} 綜合檢定
                  </Link>
                )}
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
