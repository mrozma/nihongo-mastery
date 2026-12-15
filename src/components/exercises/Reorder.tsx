import { useMemo, useState } from 'react';
import { shuffle } from '../../engine/questions';

interface Props {
  tokens: string[];
  disabled?: boolean;
  onSubmit: (answer: string[]) => void;
}

/** 句子重組：點選語塊排出正確順序 */
export function Reorder({ tokens, disabled, onSubmit }: Props) {
  const bank = useMemo(() => {
    let s = shuffle(tokens.map((t, i) => ({ t, i })));
    // 避免剛好打亂成正確順序
    for (let k = 0; k < 5 && s.every((x, j) => x.i === j); k++) s = shuffle(s);
    return s;
  }, [tokens]);
  const [chosen, setChosen] = useState<number[]>([]);

  const used = new Set(chosen);
  return (
    <div className="reorder">
      <div className="reorder-answer" aria-label="你的排列">
        {chosen.length === 0 && <span className="muted">點下方語塊組成句子</span>}
        {chosen.map((bi, k) => (
          <button key={k} className="chip chosen" disabled={disabled} onClick={() => setChosen(chosen.filter((_, j) => j !== k))} lang="ja">
            {bank[bi].t}
          </button>
        ))}
      </div>
      <div className="reorder-bank">
        {bank.map((b, bi) => (
          <button key={bi} className="chip" lang="ja" disabled={disabled || used.has(bi)} onClick={() => setChosen([...chosen, bi])}>
            {b.t}
          </button>
        ))}
      </div>
      <div className="row">
        <button className="btn" disabled={disabled || chosen.length === 0} onClick={() => setChosen([])}>
          清除
        </button>
        <button className="btn primary" disabled={disabled || chosen.length !== tokens.length} onClick={() => onSubmit(chosen.map((bi) => bank[bi].t))}>
          確認
        </button>
      </div>
    </div>
  );
}
