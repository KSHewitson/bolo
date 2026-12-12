import { useEffect, useRef, useState } from 'react';
import { UNITS } from '../data/curriculum';
import { SpeedControl } from '../components/Audio';
import { IconCloud, IconDownload, IconUpload } from '../components/icons';
import { PageHeader, Segmented, plural, timeAgo } from '../components/ui';
import { downloadBlob, exportZip, importZip, type MergeResult } from '../lib/backup';
import { requestPersistence } from '../lib/db';
import {
  DriveAuthError,
  backupToDrive,
  beginDriveAuth,
  driveConfigured,
  hasDriveToken,
  redirectUri,
  restoreFromDrive,
  type DriveAction,
} from '../lib/drive';
import { useRecs } from '../lib/hooks';
import { settings } from '../lib/store';

const mergeSummary = (r: MergeResult) =>
  `Restored: ${r.added} new, ${r.updated} updated, ${r.unchanged} already up to date.`;

export function Settings({ autorun, authError }: { autorun?: DriveAction; authError?: string }) {
  const s = settings.use();
  const recs = useRecs();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string>(authError ?? '');
  const [msgTone, setMsgTone] = useState<'info' | 'error' | 'ok'>(authError ? 'error' : 'info');
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [usage, setUsage] = useState<string>('');
  const [clientId, setClientId] = useState(s.googleClientId);
  const fileInput = useRef<HTMLInputElement>(null);
  const ran = useRef(false);

  const say = (text: string, tone: 'info' | 'error' | 'ok' = 'info') => {
    setMsg(text);
    setMsgTone(tone);
  };

  useEffect(() => {
    void navigator.storage?.persisted?.().then(setPersisted);
    void navigator.storage?.estimate?.().then((e) => {
      if (e.usage != null) setUsage(`${(e.usage / 1024 / 1024).toFixed(1)} MB used`);
    });
  }, []);

  const runDrive = async (action: DriveAction, afterRedirect = false) => {
    if (!hasDriveToken()) {
      if (afterRedirect) return say('Google sign-in didn’t complete. Please try again.', 'error');
      return beginDriveAuth(action);
    }
    if (action === 'restore' && !confirm('Restore from Google Drive? Sentences you changed more recently on this phone are kept.')) return;
    setBusy(true);
    try {
      if (action === 'backup') {
        const r = await backupToDrive((m) => say(m));
        say(`Backed up to Google Drive. ${plural(r.uploaded, 'new recording')} uploaded.`, 'ok');
      } else {
        const r = await restoreFromDrive((m) => say(m));
        say(mergeSummary(r), 'ok');
      }
    } catch (e) {
      if (e instanceof DriveAuthError && !afterRedirect) return beginDriveAuth(action);
      say((e as Error).message, 'error');
    } finally {
      setBusy(false);
    }
  };

  // Resume the action that was interrupted by the Google sign-in redirect.
  useEffect(() => {
    if (autorun && !ran.current) {
      ran.current = true;
      void runDrive(autorun, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autorun]);

  const doExport = async () => {
    setBusy(true);
    say('Preparing backup file…');
    try {
      const blob = await exportZip();
      const d = new Date();
      downloadBlob(blob, `bolo-backup-${d.toISOString().slice(0, 10)}.zip`);
      settings.set({ lastBackup: Date.now() });
      say(`Backup file saved (${(blob.size / 1024 / 1024).toFixed(1)} MB). Check your Downloads folder.`, 'ok');
    } catch (e) {
      say((e as Error).message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const doImport = async (file: File) => {
    setBusy(true);
    try {
      const r = await importZip(file, (d, t) => say(`Importing… ${d} of ${t}`));
      say(mergeSummary(r), 'ok');
    } catch (e) {
      say((e as Error).message, 'error');
    } finally {
      setBusy(false);
      if (fileInput.current) fileInput.current.value = '';
    }
  };

  const recorded = recs?.filter((r) => r.hasAudio).length ?? 0;
  const totalPrompts = UNITS.reduce((n, u) => n + u.sentences.length, 0);

  return (
    <div className="screen">
      <PageHeader title="Settings" />
      <div className="page-body settings">
        <section className="card">
          <h3>Playback</h3>
          <p className="small muted">Used by every player in the app. 0.5× is good for hearing each sound.</p>
          <SpeedControl />
        </section>

        <section className="card">
          <h3>Recap size</h3>
          <p className="small muted">How many sentences a practice or test session has.</p>
          <Segmented
            label="Recap size"
            value={s.recapSize}
            options={[5, 8, 10, 15].map((n) => ({ value: n, label: n }))}
            onChange={(n) => settings.set({ recapSize: n })}
          />
        </section>

        <section className="card">
          <h3>Backup</h3>
          <p className="small muted">
            Your recordings live only on this phone. {s.lastBackup ? `Last backup: ${timeAgo(s.lastBackup)}.` : 'Not backed up yet.'}
          </p>

          <h4>
            <IconCloud size={18} /> Google Drive
          </h4>
          {driveConfigured() ? (
            <>
              <p className="small muted">
                Saves to a <strong>Bolo backup</strong> folder in your Drive. Only new recordings are uploaded each time.
                Bolo can only see files it created.
              </p>
              <div className="btn-row">
                <button className="btn primary" disabled={busy} onClick={() => runDrive('backup')}>
                  Back up now
                </button>
                <button className="btn secondary" disabled={busy} onClick={() => runDrive('restore')}>
                  Restore
                </button>
              </div>
            </>
          ) : (
            <p className="small muted">
              Drive backup needs a one-off, free Google Cloud setup (about 10 minutes). The steps are in the project
              README. Until then, use a backup file below.
            </p>
          )}

          <h4>
            <IconDownload size={18} /> Backup file
          </h4>
          <p className="small muted">A single .zip with all audio and text. Upload it to Drive or email it to yourself.</p>
          <div className="btn-row">
            <button className="btn secondary" disabled={busy} onClick={doExport}>
              <IconDownload size={18} /> Download backup
            </button>
            <button className="btn secondary" disabled={busy} onClick={() => fileInput.current?.click()}>
              <IconUpload size={18} /> Import
            </button>
            <input
              ref={fileInput}
              type="file"
              accept=".zip,application/zip"
              hidden
              onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])}
            />
          </div>
          {msg && <div className={`msg msg-${msgTone}`}>{msg}</div>}
        </section>

        <section className="card">
          <h3>Storage</h3>
          <p className="small muted">
            {persisted
              ? 'Protected: the browser won’t clear your recordings to free up space.'
              : 'Not yet protected. Installing Bolo to your home screen usually fixes this.'}{' '}
            {usage}
          </p>
          {!persisted && (
            <button className="btn ghost small" onClick={async () => setPersisted((await requestPersistence()) ?? false)}>
              Ask to protect storage
            </button>
          )}
        </section>

        <details className="card advanced">
          <summary>Advanced</summary>
          <label className="field">
            <span>Google OAuth client ID</span>
            <input
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              onBlur={() => settings.set({ googleClientId: clientId.trim() })}
              placeholder="…apps.googleusercontent.com"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
          </label>
          <p className="small muted">
            Only needed if it wasn't built into the app. Authorised JavaScript origin and redirect URI:{' '}
            <code>{redirectUri()}</code>
          </p>
        </details>

        <section className="about small muted">
          <p>
            <strong>Bolo</strong> · {UNITS.length} units · {totalPrompts} prompts · {plural(recorded, 'recording')} on this
            phone
          </p>
          <p>Romanised grammar examples are written by the app. Her recordings are the real Bengali.</p>
        </section>
      </div>
    </div>
  );
}
