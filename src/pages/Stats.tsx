import { LEVELS, UNITS, unitById, unitsOfLevel } from '../content';
import { DAY, isMature } from '../engine/srs';
import { useProgress } from '../store/progress';

export function StatsPage() {
  const { progress, now } = useProgress();
  const t = now();
  const cards = Object.values(progress.cards);
  const mature = cards.filter(isMature).length;
  const learning = cards.filter((c) => c.interval < 3).length;

  const recent = progress.log.filter((l) => new Date(l.date).getTime() >= t - 30 * DAY);
  const answers = recent.reduce((n, l) => n + l.answers, 0);
  const correct = recent.reduce((n, l) => n + l.correct, 0);
  const minutes = Math.round(recent.reduce((n, l) => n + l.seconds, 0) / 60);

  const reviewed = cards.filter((c) => c.total > 0);
  const retention = reviewed.length ? reviewed.reduce((n, c) => n + c.correct, 0) / reviewed.reduce((n, c) => n + c.total, 0) : 0;

  const weak = cards
    .filter((c) => c.lapses > 0)
    .sort((a, b) => b.lapses - a.lapses || a.interval - b.interval)
    .slice(0, 12);

  const nameOf = (id: string, unitId: string) => {
    const u = unitById.get(unitId);
    const v = u?.vocab.find((x) => x.id === id);
    if (v) return `${v.word}（${v.reading}）${v.meaning}`;
    const g = u?.grammar.find((x) => x.id === id);
    return g ? `句型 ${g.pattern}：${g.meaning}` : id;
  };

  const last14 = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(t - (13 - i) * DAY);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { key, label: `${d.getMonth() + 1}/${d.getDate()}`, log: progress.log.find((l) => l.date === key) };
  });
  const maxMin = Math.max(20, ...last14.map((d) => (d.log?.seconds ?? 0) / 60));

  return (
    <div className="page stats">
      <h1>學習統計</h1>
      <div className="stats-row">
        <div className="stat">
          <div className="num">{cards.length}</div>
          <div className="muted small">已學項目</div>
        </div>
        <div className="stat">
          <div className="num">{mature}</div>
          <div className="muted small">長期記憶（間隔 ≥21 天）</div>
        </div>
        <div className="stat">
          <div className="num">{learning}</div>
          <div className="muted small">還不穩（間隔 &lt;3 天）</div>
        </div>
        <div className="stat">
          <div className="num">{Math.round(retention * 100)}%</div>
          <div className="muted small">複習正確率（累計）</div>
        </div>
      </div>
      <p className="muted">
        近 30 天：作答 {answers} 題、正確率 {answers ? Math.round((correct / answers) * 100) : 0}%、學習 {minutes} 分鐘。
      </p>

      <h2>近 14 天學習時間</h2>
      <div className="bars">
        {last14.map((d) => {
          const m = (d.log?.seconds ?? 0) / 60;
          return (
            <div key={d.key} className="bar-col" title={`${d.label}：${Math.round(m)} 分鐘、${d.log?.answers ?? 0} 題`}>
              <div className="bar-v" style={{ height: `${(m / maxMin) * 100}%` }} />
              <div className="small muted">{d.label}</div>
            </div>
          );
        })}
      </div>

      <h2>各等級進度</h2>
      {LEVELS.map((l) => {
        const us = unitsOfLevel(l);
        if (!us.length) return null;
        const passed = us.filter((u) => progress.units[u.id]).length;
        const mastered = us.filter((u) => progress.units[u.id]?.status === 'mastered').length;
        return (
          <div key={l} className="level-progress">
            <b>{l}</b>
            <div className="bar wide">
              <div className="fill passed" style={{ width: `${(passed / us.length) * 100}%` }} />
              <div className="fill mastered" style={{ width: `${(mastered / us.length) * 100}%` }} />
            </div>
            <span className="small muted">
              通過 {passed} · 精熟 {mastered} / {us.length}
            </span>
          </div>
        );
      })}

      <h2>最常忘記的項目</h2>
      {weak.length === 0 ? (
        <p className="muted">還沒有忘記過的項目。</p>
      ) : (
        <ul className="weak">
          {weak.map((c) => (
            <li key={c.id} lang="ja">
              {nameOf(c.id, c.unitId)} <span className="muted small">忘記 {c.lapses} 次</span>
            </li>
          ))}
        </ul>
      )}
      <p className="muted small">共 {UNITS.length} 個單元已內建。</p>
    </div>
  );
}
