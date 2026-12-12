import Dexie, { type Table } from 'dexie';
import type { You } from '../data/types';
import { applyGrade, newSrs, type Grade, type Srs, type Track } from './srs';
import { markActive } from './store';

/**
 * One recorded (or written) sentence. The English is stored with it, so a recording always shows
 * the prompt it was made for, even if the curriculum text changes later.
 */
export interface Rec {
  id: string;
  unitId: string;
  en: string;
  /** Romanised Bengali (Banglish), as she typed it. */
  bn: string;
  you?: You;
  note?: string;
  /** Pronunciation tip, e.g. "soft dental t". */
  tip?: string;
  hasAudio: boolean;
  audioType?: string;
  /** When the current audio was recorded. It doubles as the audio's version. */
  recordedAt?: number;
  createdAt: number;
  updatedAt: number;
  custom?: boolean;
  speak: Srs;
  listen: Srs;
}

export interface AudioRow {
  id: string;
  blob: Blob;
}

class BoloDB extends Dexie {
  recs!: Table<Rec, string>;
  audio!: Table<AudioRow, string>;
  constructor() {
    super('bolo');
    this.version(1).stores({ recs: 'id, unitId, recordedAt, updatedAt', audio: 'id' });
  }
}

export const db = new BoloDB();

export interface SaveInput {
  id: string;
  unitId: string;
  en: string;
  bn: string;
  you?: You;
  note?: string;
  tip?: string;
  custom?: boolean;
  /** New audio, if any. Leave it out to keep the existing recording. */
  blob?: Blob;
}

export async function saveRec(input: SaveInput): Promise<void> {
  const now = Date.now();
  await db.transaction('rw', db.recs, db.audio, async () => {
    const existing = await db.recs.get(input.id);
    const rec: Rec = {
      id: input.id,
      unitId: input.unitId,
      en: input.en.trim(),
      bn: input.bn.trim(),
      you: input.you,
      note: input.note,
      tip: input.tip?.trim() || undefined,
      custom: input.custom || existing?.custom,
      hasAudio: existing?.hasAudio ?? false,
      audioType: existing?.audioType,
      recordedAt: existing?.recordedAt,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
      // A brand-new recording is due straight away so it turns up in the next recap.
      speak: existing?.speak ?? newSrs(now),
      listen: existing?.listen ?? newSrs(now),
    };
    if (input.blob) {
      await db.audio.put({ id: input.id, blob: input.blob });
      rec.hasAudio = true;
      rec.audioType = input.blob.type;
      rec.recordedAt = now;
    }
    await db.recs.put(rec);
  });
  markActive();
  requestPersistence();
}

export async function updateRec(id: string, patch: Partial<Pick<Rec, 'en' | 'bn' | 'tip'>>) {
  await db.recs.update(id, { ...patch, updatedAt: Date.now() });
}

export async function deleteRec(id: string) {
  await db.transaction('rw', db.recs, db.audio, async () => {
    await db.recs.delete(id);
    await db.audio.delete(id);
  });
}

export async function gradeRec(id: string, track: Track, grade: Grade) {
  const rec = await db.recs.get(id);
  if (!rec) return;
  const now = Date.now();
  await db.recs.update(id, { [track]: applyGrade(rec[track], grade, now), updatedAt: now });
  markActive();
}

export async function resetProgress(id: string) {
  const now = Date.now();
  await db.recs.update(id, { speak: newSrs(now), listen: newSrs(now), updatedAt: now });
}

export const getAudio = async (id: string) => (await db.audio.get(id))?.blob;

/** Ask the browser not to evict our data under storage pressure. Installed PWAs usually get this. */
let persistAsked = false;
export async function requestPersistence(): Promise<boolean | undefined> {
  if (persistAsked || !navigator.storage?.persist) return undefined;
  persistAsked = true;
  try {
    return (await navigator.storage.persisted()) || (await navigator.storage.persist());
  } catch {
    return undefined;
  }
}
