/** 瀏覽器內建日語語音（Web Speech API） */

/** iOS／macOS 的 Eloquence 系列（Eddy、Flo、Grandma…）與趣味語音，日語發音很差 */
const BAD_VOICE = /eloquence|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|ralph|kathy/i;
const GOOD_VOICE = /kyoko|otoya|o-ren|hattori|google|nanami|keita|ayumi|haruka|ichiro|sayaka|mizuki|takumi/i;

export function ttsAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && jaVoices().length > 0;
}

function voiceScore(v: SpeechSynthesisVoice): number {
  const id = `${v.name} ${v.voiceURI}`;
  let s = 0;
  if (BAD_VOICE.test(id)) s -= 100;
  if (GOOD_VOICE.test(id)) s += 10;
  if (/premium/i.test(id)) s += 6;
  if (/enhanced|natural|online/i.test(id)) s += 4;
  if (v.localService) s += 1;
  return s;
}

export function isRecommendedVoice(v: SpeechSynthesisVoice): boolean {
  return voiceScore(v) > 0;
}

/** 日語語音，建議的排前面 */
export function jaVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return speechSynthesis
    .getVoices()
    .filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ja'))
    .sort((a, b) => voiceScore(b) - voiceScore(a));
}

let voiceURI: string | undefined;
let rate = 0.9;

export function configureTts(opts: { voiceURI?: string; rate?: number }): void {
  voiceURI = opts.voiceURI;
  if (opts.rate) rate = opts.rate;
}

const KANJI = /[一-鿿々]/;

/**
 * 單字要念的文字：有漢字就用漢字寫法（語音引擎才能判斷重音與詞界），
 * 但「單一漢字」的字（上、中、歯、字…）單獨念容易念成音讀，改用假名。
 */
export function wordSpeech(v: { word: string; reading: string; tts?: string }): string {
  if (v.tts) return v.tts;
  const w = v.word.replace(/[〜～]/g, '');
  if (!KANJI.test(w) || w.length <= 1) return v.reading.replace(/[〜～]/g, '');
  return w;
}

export function speak(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const synth = speechSynthesis;
  const u = new SpeechSynthesisUtterance(text.replace(/[〜～]/g, ''));
  u.lang = 'ja-JP';
  u.rate = rate;
  const voices = jaVoices();
  const v = voices.find((x) => x.voiceURI === voiceURI) ?? voices[0];
  if (v) u.voice = v;
  // iOS Safari：cancel() 後立刻 speak() 常會被吞掉或念錯，只在真的有聲音時才取消，並稍等一下
  if (synth.speaking || synth.pending) {
    synth.cancel();
    setTimeout(() => synth.speak(u), 80);
  } else {
    synth.speak(u);
  }
}

/** 語音清單是非同步載入的 */
export function onVoicesReady(cb: () => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return () => {};
  speechSynthesis.addEventListener('voiceschanged', cb);
  cb();
  return () => speechSynthesis.removeEventListener('voiceschanged', cb);
}
