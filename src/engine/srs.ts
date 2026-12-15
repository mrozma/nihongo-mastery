export const DAY = 86_400_000;
export const MINUTE = 60_000;

export type CardKind = 'vocab' | 'grammar';

export interface Card {
  /** 對應的單字或句型 id */
  id: string;
  kind: CardKind;
  unitId: string;
  /** 下次到期時間（ms） */
  due: number;
  /** 目前間隔（天）；0 表示重新學習中 */
  interval: number;
  ease: number;
  /** 連續答對次數 */
  reps: number;
  lapses: number;
  last: number;
  /** 累計作答 */
  total: number;
  correct: number;
}

export function newCard(id: string, kind: CardKind, unitId: string, now: number, firstInterval = 1, ease = 2.5): Card {
  return {
    id, kind, unitId,
    due: now + firstInterval * DAY,
    interval: firstInterval,
    ease,
    reps: 1,
    lapses: 0,
    last: now,
    total: 0,
    correct: 0,
  };
}

/** 簡化 SM-2：只用對／錯兩種評分。 */
export function review(card: Card, correct: boolean, now: number): Card {
  const c = { ...card, last: now, total: card.total + 1, correct: card.correct + (correct ? 1 : 0) };
  if (correct) {
    c.reps = card.reps + 1;
    if (card.interval < 1) c.interval = 1;
    else if (card.interval < 3) c.interval = 3;
    else c.interval = Math.round(card.interval * card.ease);
    c.ease = Math.min(3.0, card.ease + 0.05);
    c.due = now + c.interval * DAY;
  } else {
    c.reps = 0;
    c.lapses = card.lapses + 1;
    c.interval = 0;
    c.ease = Math.max(1.3, card.ease - 0.2);
    c.due = now + 10 * MINUTE;
  }
  return c;
}

export function isDue(card: Card, now: number): boolean {
  return card.due <= now;
}

/** 到期卡片，最久沒複習、間隔最短的優先 */
export function dueCards(cards: Record<string, Card>, now: number): Card[] {
  return Object.values(cards)
    .filter((c) => isDue(c, now))
    .sort((a, b) => a.due - b.due || a.interval - b.interval);
}

/** 卡片是否算「長期記住」：間隔達 21 天以上 */
export function isMature(card: Card): boolean {
  return card.interval >= 21;
}
