import { Link } from 'react-router-dom';
import { UNITS, unitById } from '../content';
import { dueChecks, MAX_PENDING_CHECKS, nextUnit, streak } from '../engine/mastery';
import { dueCards } from '../engine/srs';
import { useProgress } from '../store/progress';

export function Home() {
  const { progress, now } = useProgress();
  const t = now();
  const checks = dueChecks(progress, t);
  const due = dueCards(progress.cards, t);
  const next = nextUnit(UNITS, progress, t);
  const days = streak(progress, t);
  const passed = Object.keys(progress.units).length;
  const mastered = Object.values(progress.units).filter((u) => u.status === 'mastered').length;

  if (!progress.placementDone && passed === 0) {
    return (
      <div className="page home">
        <h1>歡迎！</h1>
        <div className="card">
          <p>
            這個 app 用「<b>回想式作答 → 間隔複習 → 精熟門檻</b>」確認你真的記住了，而不是只「做完」單元。
          </p>
          <ul>
            <li>每單元約 20 分鐘：暖身複習 → 新內容 → 練習 → 關卡測驗（需 85%）</li>
            <li>通過後 3 天、10 天各有一次保留檢查，都通過才算「已精熟」</li>
            <li>每個等級結束有綜合檢定（含讀解），通過才進下一級</li>
          </ul>
          <p>建議先做約 10 分鐘的分級測驗，跳過你已經會的單元。</p>
          <div className="row">
            <Link className="btn primary" to="/placement">
              開始分級測驗
            </Link>
            <Link className="btn" to={`/unit/${UNITS[0]?.id}`}>
              從第一單元開始
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page home">
      <div className="stats-row">
        <div className="stat">
          <div className="num">🔥 {days}</div>
          <div className="muted small">連續天數</div>
        </div>
        <div className="stat">
          <div className="num">{passed}</div>
          <div className="muted small">已通過單元</div>
        </div>
        <div className="stat">
          <div className="num">{mastered}</div>
          <div className="muted small">已精熟單元</div>
        </div>
        <div className="stat">
          <div className="num">{due.length}</div>
          <div className="muted small">待複習卡片</div>
        </div>
      </div>

      <h2>今日任務</h2>
      <div className="tasks">
        {checks.map(({ unitId, index }) => {
          const u = unitById.get(unitId);
          return (
            <Link key={unitId} to={`/check/${unitId}`} className="task card urgent">
              <div className="task-title">🧠 保留檢查：{u?.title}</div>
              <div className="muted small">
                第 {index + 1} 次檢查 · 約 2 分鐘 · 確認幾天後仍記得
              </div>
            </Link>
          );
        })}

        {next.blocked ? (
          <div className="task card disabled">
            <div className="task-title">⏸ 新單元暫停</div>
            <div className="muted small">有 {checks.length} 個保留檢查待完成（≥{MAX_PENDING_CHECKS} 個時先鞏固舊內容，再學新的）。</div>
          </div>
        ) : next.unit ? (
          <Link to={`/unit/${next.unit.id}`} className="task card primary-task">
            <div className="task-title">
              📘 {next.unit.level} 第 {next.unit.index} 單元：{next.unit.title}
            </div>
            <div className="muted small">
              {next.unit.summary}
              <br />約 20 分鐘 · 先暖身複習 {Math.min(due.length, 20)} 張到期卡片
            </div>
          </Link>
        ) : next.examLevel ? (
          <Link to={`/exam/${next.examLevel}`} className="task card primary-task">
            <div className="task-title">🏅 {next.examLevel} 綜合檢定</div>
            <div className="muted small">這一級的單元都通過了！通過檢定（80%）即解鎖下一級。</div>
          </Link>
        ) : (
          <div className="task card">
            <div className="task-title">🎓 目前所有內容都完成了</div>
            <div className="muted small">持續做每日複習，保持記憶。新的等級內容加入後會出現在這裡。</div>
          </div>
        )}

        {due.length > 0 && (
          <Link to="/review" className="task card">
            <div className="task-title">🔁 只做複習（{due.length} 張到期）</div>
            <div className="muted small">沒時間上新單元時，至少把複習做完，每次 20 張。</div>
          </Link>
        )}
      </div>
    </div>
  );
}
