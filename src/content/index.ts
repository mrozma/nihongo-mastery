import type { Level, Reading, Unit } from './schema';

const unitModules = import.meta.glob<{ default: Unit }>('./n*/unit-*.ts', { eager: true });
const readingModules = import.meta.glob<{ default: Reading[] }>('./n*/readings.ts', { eager: true });

export const LEVELS: Level[] = ['N5', 'N4', 'N3', 'N2'];

/** 所有單元，依等級（N5→N2）與序號排序 */
export const UNITS: Unit[] = Object.values(unitModules)
  .map((m) => m.default)
  .sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.index - b.index);

export const READINGS: Reading[] = Object.values(readingModules).flatMap((m) => m.default);

export const unitById = new Map(UNITS.map((u) => [u.id, u]));

export function unitsOfLevel(level: Level): Unit[] {
  return UNITS.filter((u) => u.level === level);
}

export function levelsWithContent(): Level[] {
  return LEVELS.filter((l) => UNITS.some((u) => u.level === l));
}
