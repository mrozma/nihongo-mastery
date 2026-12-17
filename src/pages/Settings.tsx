import { useEffect, useState } from 'react';
import { emptyProgress } from '../engine/mastery';
import { exportProgress, parseImport, useProgress } from '../store/progress';
import { configureTts, isRecommendedVoice, jaVoices, onVoicesReady, speak } from '../tts';

export function SettingsPage() {
  const { progress, update, replace } = useProgress();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [msg, setMsg] = useState('');
  const s = progress.settings;

  useEffect(() => onVoicesReady(() => setVoices(jaVoices())), []);

  const setSettings = (patch: Partial<typeof s>) => {
    update((p) => ({ ...p, settings: { ...p.settings, ...patch } }));
    configureTts({ ...s, ...patch });
  };

  return (
    <div className="page settings">
      <h1>設定</h1>

      <section className="card">
        <h2>發音</h2>
        {voices.length === 0 ? (
          <p className="note">找不到日語語音。Windows 請到「設定 → 時間與語言 → 語音」加入日文語音，或改用 Chrome / Edge。聽力題會自動改成文字題。</p>
        ) : (
          <>
            <label>
              語音：
              <select value={s.voiceURI ?? ''} onChange={(e) => setSettings({ voiceURI: e.target.value || undefined })}>
                <option value="">自動（{voices[0]?.name}）</option>
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name}
                    {isRecommendedVoice(v) ? ' ★建議' : ''}
                    {/eloquence/i.test(v.voiceURI) ? '（不建議）' : ''}
                  </option>
                ))}
              </select>
            </label>
            <label>
              語速：{s.rate.toFixed(2)}
              <input type="range" min={0.6} max={1.2} step={0.05} value={s.rate} onChange={(e) => setSettings({ rate: Number(e.target.value) })} />
            </label>
            <button className="btn" onClick={() => speak('私は毎朝、駅で新聞を買います。日本へ行ったことがありますか。')}>
              🔊 試聽句子
            </button>
            {!voices.some(isRecommendedVoice) && (
              <p className="note">目前只有品質較差的日語語音。</p>
            )}
            <details className="small">
              <summary>iPhone／iPad 發音不自然？</summary>
              <p>
                到 iPhone「設定 → 輔助使用 → 朗讀內容 → 聲音 → 日文」，下載 <b>Kyoko（加強版）</b> 或 <b>Otoya（加強版）</b>，再回來這裡選它。
                Eddy、Flo、Grandma 等語音是趣味語音，日文發音不準，請不要選。下載新語音後需重新整理頁面。
              </p>
            </details>
          </>
        )}
      </section>

      <section className="card">
        <h2>備份</h2>
        <p className="muted small">進度存在這個瀏覽器（IndexedDB）。換電腦或清除瀏覽器資料前，請先匯出。</p>
        <div className="row">
          <button className="btn" onClick={() => exportProgress(progress)}>
            匯出進度
          </button>
          <label className="btn">
            匯入進度
            <input
              type="file"
              accept="application/json"
              hidden
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  replace(parseImport(await f.text()));
                  setMsg('已匯入。');
                } catch (err) {
                  setMsg('匯入失敗：' + (err as Error).message);
                }
              }}
            />
          </label>
          <button
            className="btn danger"
            onClick={() => {
              if (confirm('確定要清除所有進度？這無法復原（建議先匯出）。')) replace(emptyProgress());
            }}
          >
            清除進度
          </button>
        </div>
        {msg && <p>{msg}</p>}
      </section>

      <details className="card">
        <summary>開發者：時間快轉</summary>
        <p className="muted small">用來測試保留檢查與複習排程。目前快轉 {s.timeOffsetDays} 天。</p>
        <div className="row">
          <button className="btn" onClick={() => setSettings({ timeOffsetDays: s.timeOffsetDays + 1 })}>
            +1 天
          </button>
          <button className="btn" onClick={() => setSettings({ timeOffsetDays: s.timeOffsetDays + 3 })}>
            +3 天
          </button>
          <button className="btn" onClick={() => setSettings({ timeOffsetDays: 0 })}>
            回到現在
          </button>
        </div>
      </details>
    </div>
  );
}
