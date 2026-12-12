import { useSyncExternalStore } from 'react';
import { dayKey } from './srs';

// Small settings and progress, kept in localStorage. Recordings live in IndexedDB (see db.ts).

export interface Settings {
  /** Playback speed for every player. */
  speed: number;
  loop: boolean;
  /** Default number of sentences in a recap session. */
  recapSize: number;
  lastBackup: number | null;
  driveFolderId: string | null;
  /** Overrides the client id baked in at build time (VITE_GOOGLE_CLIENT_ID). */
  googleClientId: string;
}

export interface Progress {
  /** Sentence ids skipped in a lesson. They're still recordable from the unit page. */
  skipped: string[];
  /** Days (YYYY-MM-DD) on which something was recorded or practised. */
  days: string[];
}

const DEFAULT_SETTINGS: Settings = {
  speed: 1,
  loop: false,
  recapSize: 8,
  lastBackup: null,
  driveFolderId: null,
  googleClientId: '',
};
const DEFAULT_PROGRESS: Progress = { skipped: [], days: [] };

function createStore<T extends object>(key: string, defaults: T) {
  let state: T = load();
  const listeners = new Set<() => void>();
  function load(): T {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(key) || '{}') };
    } catch {
      return { ...defaults };
    }
  }
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };
  return {
    get: () => state,
    set(patch: Partial<T>) {
      state = { ...state, ...patch };
      localStorage.setItem(key, JSON.stringify(state));
      listeners.forEach((l) => l());
    },
    use: () => useSyncExternalStore(subscribe, () => state),
  };
}

export const settings = createStore<Settings>('bolo-settings', DEFAULT_SETTINGS);
export const progress = createStore<Progress>('bolo-progress', DEFAULT_PROGRESS);

export function markActive(now = Date.now()) {
  const today = dayKey(now);
  const { days } = progress.get();
  if (days[days.length - 1] !== today) progress.set({ days: [...days.slice(-400), today] });
}

export function setSkipped(id: string, skipped: boolean) {
  const set = new Set(progress.get().skipped);
  if (skipped) set.add(id);
  else set.delete(id);
  progress.set({ skipped: [...set] });
}

/** Consecutive active days, ending today (or yesterday, so the streak survives until tonight). */
export function streak(days: string[], now = Date.now()): number {
  const have = new Set(days);
  const d = new Date(now);
  d.setHours(12, 0, 0, 0); // step by calendar day, safe across daylight-saving changes
  if (!have.has(dayKey(d.getTime()))) d.setDate(d.getDate() - 1);
  let count = 0;
  while (have.has(dayKey(d.getTime()))) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  return count;
}
