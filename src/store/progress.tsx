import { get, set } from 'idb-keyval';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { emptyProgress, type Progress } from '../engine/mastery';
import { DAY } from '../engine/srs';

const KEY = 'nihongo-progress-v1';

export async function loadProgress(): Promise<Progress> {
  const p = (await get(KEY)) as Progress | undefined;
  if (!p || p.version !== 1) return emptyProgress();
  return { ...emptyProgress(), ...p, settings: { ...emptyProgress().settings, ...p.settings } };
}

export async function saveProgress(p: Progress): Promise<void> {
  await set(KEY, p);
}

export function exportProgress(p: Progress): void {
  const blob = new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `nihongo-progress-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function parseImport(text: string): Progress {
  const p = JSON.parse(text) as Progress;
  if (p?.version !== 1 || typeof p.cards !== 'object' || typeof p.units !== 'object') throw new Error('檔案格式不正確');
  return { ...emptyProgress(), ...p };
}

interface Ctx {
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  replace: (p: Progress) => void;
  /** 目前時間（含開發用快轉） */
  now: () => number;
}

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress | null>(null);
  const ref = useRef<Progress | null>(null);

  useEffect(() => {
    loadProgress().then((p) => {
      ref.current = p;
      setProgress(p);
    });
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    if (!ref.current) return;
    const next = fn(ref.current);
    ref.current = next;
    setProgress(next);
    void saveProgress(next);
  }, []);

  const replace = useCallback((p: Progress) => update(() => p), [update]);

  const now = useCallback(() => Date.now() + (ref.current?.settings.timeOffsetDays ?? 0) * DAY, []);

  if (!progress) return <div className="loading">載入中…</div>;
  return <ProgressContext.Provider value={{ progress, update, replace, now }}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const c = useContext(ProgressContext);
  if (!c) throw new Error('useProgress 必須在 ProgressProvider 內使用');
  return c;
}
