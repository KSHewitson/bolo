import { useLiveQuery } from 'dexie-react-hooks';
import { CUSTOM_UNIT_ID, UNITS } from '../data/curriculum';
import type { Unit } from '../data/types';
import { db, type Rec } from './db';
import { isDue, isMastered, isWeak } from './srs';

/** All sentence records (without audio), live-updating. */
export function useRecs(): Rec[] | undefined {
  return useLiveQuery(() => db.recs.toArray(), []);
}

export interface UnitStats {
  total: number;
  recorded: number;
  skipped: number;
  mastered: number;
  /** Every sentence is either recorded or deliberately skipped. */
  done: boolean;
}

export function unitStats(unit: Unit, recMap: Map<string, Rec>, skipped: Set<string>): UnitStats {
  let recorded = 0;
  let skip = 0;
  let mastered = 0;
  for (const s of unit.sentences) {
    const r = recMap.get(s.id);
    if (r?.hasAudio) {
      recorded++;
      if (isMastered(r.speak)) mastered++;
    } else if (skipped.has(s.id)) skip++;
  }
  const total = unit.sentences.length;
  return { total, recorded, skipped: skip, mastered, done: recorded + skip >= total };
}

/**
 * The unit to teach next: the one you were last recording in, if it's unfinished; otherwise the
 * first unfinished unit in course order (bonus topics aren't suggested).
 */
export function nextUnit(recs: Rec[], skipped: Set<string>): Unit | undefined {
  const recMap = new Map(recs.map((r) => [r.id, r]));
  const core = UNITS.filter((u) => u.stage !== 'bonus');
  const last = recs
    .filter((r) => r.recordedAt && r.unitId !== CUSTOM_UNIT_ID)
    .sort((a, b) => (b.recordedAt ?? 0) - (a.recordedAt ?? 0))[0];
  const lastUnit = last && core.find((u) => u.id === last.unitId);
  if (lastUnit && !unitStats(lastUnit, recMap, skipped).done) return lastUnit;
  return core.find((u) => !unitStats(u, recMap, skipped).done);
}

/** Sentences in a unit that still need recording, in course order. */
export function remainingIds(unit: Unit, recMap: Map<string, Rec>, skipped: Set<string>): string[] {
  return unit.sentences.filter((s) => !recMap.get(s.id)?.hasAudio && !skipped.has(s.id)).map((s) => s.id);
}

export function recapCounts(recs: Rec[], now = Date.now()) {
  const withAudio = recs.filter((r) => r.hasAudio);
  return {
    total: withAudio.length,
    dueSpeak: withAudio.filter((r) => isDue(r.speak, now)).length,
    dueListen: withAudio.filter((r) => isDue(r.listen, now)).length,
    weak: withAudio.filter((r) => isWeak(r.speak)).length,
    mastered: withAudio.filter((r) => isMastered(r.speak)).length,
  };
}
