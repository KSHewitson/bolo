import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { db, type Rec } from './db';
import { progress, type Progress } from './store';

// Backup format, shared by the zip file and Google Drive:
//   bolo-data.json   { app, format, exportedAt, progress, recs: [...Rec, audioFile?] }
//   audio/…          one file per recording

export const DATA_FILE = 'bolo-data.json';

export type ManifestRec = Rec & { audioFile?: string };
export interface Manifest {
  app: 'bolo';
  format: 1;
  exportedAt: number;
  progress: Progress;
  recs: ManifestRec[];
}

export function audioExt(type?: string): string {
  if (!type) return 'webm';
  if (type.includes('mp4') || type.includes('aac')) return 'm4a';
  if (type.includes('ogg')) return 'ogg';
  return 'webm';
}

/** Recording file name. It includes recordedAt, so a re-recording gets a new file. */
export const audioName = (r: Rec) => `${r.id}__${r.recordedAt ?? 0}.${audioExt(r.audioType)}`;

export async function buildManifest(): Promise<Manifest> {
  const recs = await db.recs.toArray();
  return {
    app: 'bolo',
    format: 1,
    exportedAt: Date.now(),
    progress: progress.get(),
    recs: recs.map((r) => ({ ...r, audioFile: r.hasAudio ? audioName(r) : undefined })),
  };
}

export function parseManifest(text: string): Manifest {
  const m = JSON.parse(text);
  if (m?.app !== 'bolo' || !Array.isArray(m.recs)) throw new Error('That file isn’t a Bolo backup.');
  return m as Manifest;
}

export interface MergeResult {
  added: number;
  updated: number;
  unchanged: number;
}

/**
 * Merge a backup into this phone. For each sentence, whichever copy was changed most recently wins,
 * so restoring an old backup never overwrites newer work.
 */
export async function mergeManifest(
  m: Manifest,
  getBlob: (r: ManifestRec) => Promise<Blob | undefined>,
  onProgress?: (done: number, total: number) => void,
): Promise<MergeResult> {
  const result: MergeResult = { added: 0, updated: 0, unchanged: 0 };
  let done = 0;
  await pool(m.recs, 4, async (incoming) => {
    const existing = await db.recs.get(incoming.id);
    if (existing && existing.updatedAt >= incoming.updatedAt) {
      result.unchanged++;
    } else {
      const { audioFile, ...rec } = incoming;
      const blob = audioFile ? await getBlob(incoming) : undefined;
      await db.transaction('rw', db.recs, db.audio, async () => {
        if (blob) await db.audio.put({ id: rec.id, blob });
        await db.recs.put({ ...rec, hasAudio: blob ? true : (existing?.hasAudio ?? false) });
      });
      if (existing) result.updated++;
      else result.added++;
    }
    onProgress?.(++done, m.recs.length);
  });
  const p = progress.get();
  progress.set({
    skipped: [...new Set([...p.skipped, ...(m.progress?.skipped ?? [])])],
    days: [...new Set([...p.days, ...(m.progress?.days ?? [])])].sort(),
  });
  return result;
}

// ───────────── Zip file ─────────────

export async function exportZip(): Promise<Blob> {
  const m = await buildManifest();
  const files: Record<string, Uint8Array> = { [DATA_FILE]: strToU8(JSON.stringify(m, null, 1)) };
  for (const r of m.recs) {
    if (!r.audioFile) continue;
    const row = await db.audio.get(r.id);
    if (row) files[`audio/${r.audioFile}`] = new Uint8Array(await row.blob.arrayBuffer());
  }
  // Audio is already compressed, so store it as-is (level 0) and keep zipping fast.
  const zipped = zipSync(files, { level: 0 });
  return new Blob([zipped as BlobPart], { type: 'application/zip' });
}

export async function importZip(file: Blob, onProgress?: (d: number, t: number) => void) {
  const files = unzipSync(new Uint8Array(await file.arrayBuffer()));
  const data = files[DATA_FILE];
  if (!data) throw new Error('That file isn’t a Bolo backup.');
  const m = parseManifest(strFromU8(data));
  return mergeManifest(
    m,
    async (r) => {
      const bytes = files[`audio/${r.audioFile}`];
      return bytes ? new Blob([bytes as BlobPart], { type: r.audioType || 'audio/webm' }) : undefined;
    },
    onProgress,
  );
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Runs fn over items with at most `size` running at once. */
export async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>) {
  let next = 0;
  const workers = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) await fn(items[next++]);
  });
  await Promise.all(workers);
}
