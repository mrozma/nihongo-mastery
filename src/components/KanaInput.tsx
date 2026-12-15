import { useEffect, useRef } from 'react';
import { bind, unbind } from 'wanakana';

interface Props {
  onSubmit: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** 自動把羅馬字轉成假名（預設開啟） */
  kana?: boolean;
}

/** 可直接打羅馬字（自動轉平假名，打大寫轉片假名），也可用系統日文輸入法 */
export function KanaInput({ onSubmit, placeholder, disabled, kana = true }: Props) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (kana) bind(el, { IMEMode: true });
    el.focus();
    return () => {
      if (kana) unbind(el);
    };
  }, [kana]);

  return (
    <form
      className="kana-form"
      onSubmit={(e) => {
        e.preventDefault();
        const v = ref.current?.value ?? '';
        if (v.trim()) onSubmit(v);
      }}
    >
      <input
        ref={ref}
        className="kana-input"
        lang="ja"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder={placeholder ?? '輸入答案（可打羅馬字）'}
        disabled={disabled}
      />
      <button type="submit" className="btn primary" disabled={disabled}>
        確認
      </button>
    </form>
  );
}
