import { db } from './db';
import { buildManifest, DATA_FILE, mergeManifest, parseManifest, pool, type MergeResult } from './backup';
import { settings } from './store';

// Google Drive backup. It's free and has no server: the browser talks to Drive directly.
//
// Sign-in uses Google's OAuth "token" flow by full-page redirect. Popups are unreliable in installed
// Android PWAs; redirects aren't. The scope is drive.file, which only gives access to files this app
// created. Bolo can't see anything else in your Drive.
//
// Backups are incremental: each recording is its own file, uploaded once, and bolo-data.json is
// overwritten each time. After the first backup, a typical one takes a few seconds.

const SCOPE = 'https://www.googleapis.com/auth/drive.file';
const FOLDER_NAME = 'Bolo backup';
const FOLDER_MIME = 'application/vnd.google-apps.folder';
const TOKEN_KEY = 'bolo-drive-token';
const STATE_KEY = 'bolo-drive-state';
const PENDING_KEY = 'bolo-drive-pending';

export type DriveAction = 'backup' | 'restore';

export const driveClientId = () =>
  settings.get().googleClientId.trim() || (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined) || '';
export const redirectUri = () => location.origin + import.meta.env.BASE_URL;
export const driveConfigured = () => !!driveClientId();

export class DriveAuthError extends Error {}

// ───────────── Sign-in ─────────────

function getToken(): string | null {
  try {
    const t = JSON.parse(sessionStorage.getItem(TOKEN_KEY) || 'null');
    return t && t.exp > Date.now() + 60_000 ? t.token : null;
  } catch {
    return null;
  }
}

export const hasDriveToken = () => !!getToken();

/** Leaves the app for Google's sign-in page and comes back with a token, then runs `pending`. */
export function beginDriveAuth(pending: DriveAction) {
  const state = crypto.randomUUID();
  sessionStorage.setItem(STATE_KEY, state);
  sessionStorage.setItem(PENDING_KEY, pending);
  const params = new URLSearchParams({
    client_id: driveClientId(),
    redirect_uri: redirectUri(),
    response_type: 'token',
    scope: SCOPE,
    include_granted_scopes: 'true',
    state,
  });
  location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
}

/**
 * Call once at startup. If we've just come back from Google, store the token, tidy the URL and
 * return the action the user was in the middle of.
 */
export function completeDriveAuth(): { pending?: DriveAction; error?: string } | null {
  if (!location.hash.includes('state=')) return null;
  const params = new URLSearchParams(location.hash.slice(1));
  history.replaceState(null, '', location.pathname + location.search);
  const expected = sessionStorage.getItem(STATE_KEY);
  const pending = (sessionStorage.getItem(PENDING_KEY) as DriveAction | null) ?? undefined;
  sessionStorage.removeItem(STATE_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  if (!expected || params.get('state') !== expected) return { error: 'Sign-in failed (state mismatch). Please try again.' };
  if (params.get('error')) return { error: `Google sign-in was cancelled (${params.get('error')}).` };
  const token = params.get('access_token');
  if (!token) return { error: 'Google didn’t return a token. Please try again.' };
  const exp = Date.now() + Number(params.get('expires_in') || 3600) * 1000;
  sessionStorage.setItem(TOKEN_KEY, JSON.stringify({ token, exp }));
  return { pending };
}

// ───────────── Drive REST ─────────────

async function api(path: string, init: RequestInit = {}): Promise<Response> {
  const token = getToken();
  if (!token) throw new DriveAuthError('Not signed in');
  const res = await fetch(`https://www.googleapis.com/${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, ...(init.headers || {}) },
  });
  if (res.status === 401) {
    sessionStorage.removeItem(TOKEN_KEY);
    throw new DriveAuthError('Google sign-in expired');
  }
  if (!res.ok) {
    let detail = '';
    try {
      detail = (await res.json())?.error?.message ?? '';
    } catch {
      /* not JSON */
    }
    const err = new Error(`Google Drive error ${res.status}${detail ? `: ${detail}` : ''}`);
    (err as Error & { status?: number }).status = res.status;
    throw err;
  }
  return res;
}

interface DriveFile {
  id: string;
  name: string;
}

const q = (s: string) => encodeURIComponent(s);

async function findFolder(): Promise<string | null> {
  const remembered = settings.get().driveFolderId;
  if (remembered) {
    try {
      const f = await (await api(`drive/v3/files/${remembered}?fields=id,trashed`)).json();
      if (!f.trashed) return remembered;
    } catch (e) {
      if (e instanceof DriveAuthError) throw e;
    }
  }
  const query = `name='${FOLDER_NAME}' and mimeType='${FOLDER_MIME}' and trashed=false`;
  const res = await (await api(`drive/v3/files?q=${q(query)}&fields=files(id,name)&spaces=drive`)).json();
  const id: string | undefined = res.files?.[0]?.id;
  if (id) settings.set({ driveFolderId: id });
  return id ?? null;
}

async function ensureFolder(): Promise<string> {
  const found = await findFolder();
  if (found) return found;
  const res = await api('drive/v3/files?fields=id', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: FOLDER_NAME, mimeType: FOLDER_MIME }),
  });
  const { id } = await res.json();
  settings.set({ driveFolderId: id });
  return id;
}

async function listFolder(folderId: string): Promise<DriveFile[]> {
  const files: DriveFile[] = [];
  let pageToken = '';
  do {
    const query = `'${folderId}' in parents and trashed=false`;
    const url =
      `drive/v3/files?q=${q(query)}&fields=nextPageToken,files(id,name)&pageSize=1000&spaces=drive` +
      (pageToken ? `&pageToken=${q(pageToken)}` : '');
    const res = await (await api(url)).json();
    files.push(...(res.files ?? []));
    pageToken = res.nextPageToken ?? '';
  } while (pageToken);
  return files;
}

/** Creates or overwrites a file using a multipart upload (fine for our small files). */
async function upload(meta: Record<string, unknown>, body: Blob, fileId?: string): Promise<string> {
  const boundary = `bolo${crypto.randomUUID().replace(/-/g, '')}`;
  const multipart = new Blob([
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n`,
    `--${boundary}\r\nContent-Type: ${body.type || 'application/octet-stream'}\r\n\r\n`,
    body,
    `\r\n--${boundary}--`,
  ]);
  const path = fileId
    ? `upload/drive/v3/files/${fileId}?uploadType=multipart&fields=id`
    : 'upload/drive/v3/files?uploadType=multipart&fields=id';
  const res = await api(path, {
    method: fileId ? 'PATCH' : 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
    body: multipart,
  });
  return (await res.json()).id;
}

const download = async (id: string) => (await api(`drive/v3/files/${id}?alt=media`)).blob();

// ───────────── Backup & restore ─────────────

export async function backupToDrive(onProgress: (msg: string) => void): Promise<{ uploaded: number; removed: number }> {
  onProgress('Finding your backup folder…');
  const folderId = await ensureFolder();
  const existing = await listFolder(folderId);
  const byName = new Map(existing.map((f) => [f.name, f.id]));

  const manifest = await buildManifest();
  const toUpload = manifest.recs.filter((r) => r.audioFile && !byName.has(r.audioFile));
  let uploaded = 0;
  await pool(toUpload, 4, async (r) => {
    const row = await db.audio.get(r.id);
    if (!row) return;
    await upload({ name: r.audioFile, parents: [folderId] }, row.blob);
    onProgress(`Uploading recordings… ${++uploaded} of ${toUpload.length}`);
  });

  onProgress('Saving sentences and progress…');
  const json = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
  const dataId = byName.get(DATA_FILE);
  if (dataId) await upload({ name: DATA_FILE }, json, dataId);
  else await upload({ name: DATA_FILE, parents: [folderId] }, json);

  // Remove audio from deleted sentences and superseded takes.
  const keep = new Set(manifest.recs.map((r) => r.audioFile).filter(Boolean));
  const stale = existing.filter((f) => f.name !== DATA_FILE && !keep.has(f.name));
  let removed = 0;
  await pool(stale, 4, async (f) => {
    try {
      await api(`drive/v3/files/${f.id}`, { method: 'DELETE' });
      removed++;
    } catch (e) {
      if (e instanceof DriveAuthError) throw e;
    }
  });

  settings.set({ lastBackup: Date.now() });
  return { uploaded, removed };
}

export async function restoreFromDrive(onProgress: (msg: string) => void): Promise<MergeResult> {
  onProgress('Looking for a Bolo backup…');
  const folderId = await findFolder();
  if (!folderId) throw new Error('No Bolo backup found in this Google account.');
  const files = await listFolder(folderId);
  const byName = new Map(files.map((f) => [f.name, f.id]));
  const dataId = byName.get(DATA_FILE);
  if (!dataId) throw new Error('The backup folder is empty.');
  const manifest = parseManifest(await (await download(dataId)).text());
  return mergeManifest(
    manifest,
    async (r) => {
      const id = r.audioFile && byName.get(r.audioFile);
      if (!id) return undefined;
      const blob = await download(id);
      return new Blob([blob], { type: r.audioType || blob.type || 'audio/webm' });
    },
    (done, total) => onProgress(`Restoring… ${done} of ${total}`),
  );
}

