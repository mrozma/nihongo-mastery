/** 瀏覽器內建日語語音（Web Speech API） */
export function ttsAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && jaVoices().length > 0;
}

export function jaVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('ja'));
}

let voiceURI: string | undefined;
let rate = 0.9;

export function configureTts(opts: { voiceURI?: string; rate?: number }): void {
  voiceURI = opts.voiceURI;
  if (opts.rate) rate = opts.rate;
}

export function speak(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = rate;
  const voices = jaVoices();
  const v = voices.find((x) => x.voiceURI === voiceURI) ?? voices[0];
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

/** 語音清單是非同步載入的 */
export function onVoicesReady(cb: () => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return () => {};
  speechSynthesis.addEventListener('voiceschanged', cb);
  cb();
  return () => speechSynthesis.removeEventListener('voiceschanged', cb);
}
