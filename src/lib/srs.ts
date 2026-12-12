// Spaced repetition: a Leitner-style box system. Simple enough to reason about, and
// effective for a few hundred sentences.
//
//   box 0 = new or just failed (due now)   box 4+ = "mastered"
//   "Got it" moves a sentence up a box, "Again" sends it back to box 0, and
//   "Almost" keeps the box but brings it back sooner.

export type Grade = 'again' | 'hard' | 'good';
export type Track = 'speak' | 'listen';

export interface Srs {
  box: number;
  due: number;
  reps: number;
  lapses: number;
  last?: number;
  lastGrade?: Grade;
}

export const DAY = 86_400_000;
/** Days until the next review, indexed by box. */
export const INTERVAL_DAYS = [0, 1, 3, 7, 16, 35, 75];
export const MAX_BOX = INTERVAL_DAYS.length - 1;
export const MASTERED_BOX = 4;

export const newSrs = (now: number): Srs => ({ box: 0, due: now, reps: 0, lapses: 0 });

export function applyGrade(s: Srs, grade: Grade, now: number): Srs {
  const base = { ...s, reps: s.reps + 1, last: now, lastGrade: grade };
  switch (grade) {
    case 'again':
      return { ...base, box: 0, due: now, lapses: s.lapses + 1 };
    case 'hard': {
      const box = Math.max(1, s.box);
      const days = Math.max(1, Math.round(INTERVAL_DAYS[box] / 2));
      return { ...base, box, due: now + days * DAY };
    }
    case 'good': {
      const box = Math.min(MAX_BOX, s.box + 1);
      return { ...base, box, due: now + INTERVAL_DAYS[box] * DAY };
    }
  }
}

export function endOfDay(now: number): number {
  const d = new Date(now);
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

/** Due today, counted to the end of the day, so a day's set doesn't shift while you study. */
export const isDue = (s: Srs, now: number) => s.due <= endOfDay(now);
export const isWeak = (s: Srs) => s.reps > 0 && (s.lastGrade === 'again' || (s.lapses > 0 && s.box <= 1));
export const isMastered = (s: Srs) => s.box >= MASTERED_BOX;

export interface Pickable {
  id: string;
  recordedAt?: number;
  hasAudio: boolean;
  speak: Srs;
  listen: Srs;
}

export type Source = { kind: 'smart' } | { kind: 'latest' } | { kind: 'unit'; unitId: string; unitIds?: string[] };

function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Day key for "same lesson" grouping, in local time. */
export const dayKey = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/**
 * Choose sentences for a recap session.
 * Smart: due sentences first (weakest box first, most overdue first), topped up with the least-known
 * of the rest. Latest: sentences recorded on the most recent day you recorded anything.
 */
export function pickSession<T extends Pickable & { unitId: string }>(
  recs: T[],
  opts: { track: Track; n: number; source: Source; now: number; rand?: () => number },
): T[] {
  const { track, n, source, now, rand = Math.random } = opts;
  let pool = recs.filter((r) => r.hasAudio);

  if (source.kind === 'latest') {
    const latest = Math.max(0, ...pool.map((r) => r.recordedAt ?? 0));
    if (!latest) return [];
    const key = dayKey(latest);
    pool = pool.filter((r) => r.recordedAt && dayKey(r.recordedAt) === key);
    return shuffle(pool, rand).slice(0, n);
  }
  if (source.kind === 'unit') {
    const ids = new Set(source.unitIds ?? [source.unitId]);
    pool = pool.filter((r) => ids.has(r.unitId));
  }

  const due = pool
    .filter((r) => isDue(r[track], now))
    .sort((a, b) => a[track].box - b[track].box || a[track].due - b[track].due);
  const chosen = due.slice(0, n);

  if (chosen.length < n) {
    const taken = new Set(chosen.map((r) => r.id));
    // Top up with the weakest of the rest, shuffled within each box so it isn't always the same ones.
    const rest = shuffle(pool.filter((r) => !taken.has(r.id)), rand).sort(
      (a, b) => a[track].box - b[track].box,
    );
    chosen.push(...rest.slice(0, n - chosen.length));
  }
  return shuffle(chosen, rand);
}
