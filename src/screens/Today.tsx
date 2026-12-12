import { unitNumber } from '../data/curriculum';
import { IconCloud, IconDownload, IconEar, IconSpeak, IconUsers } from '../components/icons';
import { Progress, plural } from '../components/ui';
import { nextUnit, recapCounts, remainingIds, unitStats, useRecs } from '../lib/hooks';
import { useInstallPrompt } from '../lib/install';
import { useNav, type Mode } from '../lib/nav';
import { pickSession } from '../lib/srs';
import { progress, settings, streak } from '../lib/store';

export function Today() {
  const recs = useRecs();
  const { skipped, days } = progress.use();
  const { lastBackup, recapSize } = settings.use();
  const nav = useNav();
  const { canInstall, install } = useInstallPrompt();
  if (!recs) return null;

  const skippedSet = new Set(skipped);
  const recMap = new Map(recs.map((r) => [r.id, r]));
  const next = nextUnit(recs, skippedSet);
  const stats = next && unitStats(next, recMap, skippedSet);
  const counts = recapCounts(recs);
  const streakDays = streak(days);
  const needsBackup = counts.total >= 10 && (!lastBackup || Date.now() - lastBackup > 7 * 86_400_000);

  const startRecap = (mode: Mode) => {
    const track = mode === 'listen' ? 'listen' : 'speak';
    const items = pickSession(recs, { track, n: recapSize, source: { kind: 'smart' }, now: Date.now() });
    if (items.length) nav.push({ name: 'session', mode, ids: items.map((r) => r.id) });
  };

  const startLesson = () => {
    if (!next) return;
    const ids = remainingIds(next, recMap, skippedSet);
    nav.push({ name: 'record', unitId: next.id, ids, lesson: true });
  };

  return (
    <div className="screen today">
      <div className="hero">
        <div>
          <h2 className="hero-title">Nomoshkar!</h2>
          <p className="hero-sub">
            {counts.total === 0
              ? 'Let’s record your first lesson.'
              : `${plural(counts.total, 'sentence')} recorded · ${counts.mastered} mastered`}
          </p>
        </div>
        {streakDays > 0 && (
          <div className="streak" title="Days in a row you've recorded or practised">
            <strong>{streakDays}</strong>
            <span>day{streakDays === 1 ? '' : 's'}</span>
          </div>
        )}
      </div>

      {counts.total === 0 && (
        <section className="card welcome">
          <h3>How Bolo works</h3>
          <ol>
            <li>
              <strong>In a lesson</strong>, she reads each English prompt, says it in Bengali, fixes the suggested Banglish so it matches, and records it.
            </li>
            <li>
              <strong>Between lessons</strong>, you practise: say it out loud, reveal her recording, mark how you did. Slow it to 0.5× for tricky sounds.
            </li>
            <li>
              <strong>Next lesson</strong>, she taps <em>Test me</em>, and the app picks what to test you on.
            </li>
          </ol>
        </section>
      )}

      {next && stats && (
        <section className="card next-lesson">
          <div className="eyebrow">Next lesson</div>
          <h3>
            {unitNumber(next.id) && <span className="unit-num">Unit {unitNumber(next.id)}</span>}
            {next.title}
          </h3>
          <p className="muted">{next.goal}</p>
          <Progress value={stats.recorded + stats.skipped} max={stats.total} />
          <p className="small muted">
            {stats.recorded} of {stats.total} recorded
            {stats.skipped ? ` · ${stats.skipped} skipped` : ''}
          </p>
          <div className="btn-row">
            <button className="btn primary" onClick={startLesson}>
              {stats.recorded ? 'Continue lesson' : 'Start lesson'}
            </button>
            <button className="btn secondary" onClick={() => nav.push({ name: 'grammar', kind: 'unit', id: next.id })}>
              Grammar notes
            </button>
          </div>
          <button className="link-btn" onClick={() => nav.push({ name: 'unit', unitId: next.id })}>
            See all sentences in this unit
          </button>
        </section>
      )}
      {!next && (
        <section className="card">
          <h3>You've been through the whole course!</h3>
          <p className="muted">Try the bonus topics, or add your own sentences on any topic.</p>
          <button className="btn secondary" onClick={() => nav.setTab('course')}>
            Open the course
          </button>
        </section>
      )}

      <section className="card recap">
        <div className="eyebrow">Recap</div>
        {counts.total === 0 ? (
          <p className="muted">Recordings you make will show up here, ready to revise.</p>
        ) : (
          <>
            <div className="recap-stats">
              <div>
                <strong>{counts.dueSpeak}</strong>
                <span>due today</span>
              </div>
              <div>
                <strong>{counts.weak}</strong>
                <span>to work on</span>
              </div>
              <div>
                <strong>{counts.mastered}</strong>
                <span>mastered</span>
              </div>
            </div>
            <div className="mode-buttons">
              <button className="mode-btn" onClick={() => startRecap('speak')}>
                <IconSpeak />
                <span>
                  <strong>Practise speaking</strong>
                  <small>{recapSize} sentences, picked for you</small>
                </span>
              </button>
              <button className="mode-btn" onClick={() => startRecap('listen')}>
                <IconEar />
                <span>
                  <strong>Listening drill</strong>
                  <small>Hear it, work out the meaning</small>
                </span>
              </button>
              <button className="mode-btn" onClick={() => startRecap('test')}>
                <IconUsers />
                <span>
                  <strong>Test me</strong>
                  <small>For your teacher to quiz you</small>
                </span>
              </button>
            </div>
          </>
        )}
      </section>

      {needsBackup && (
        <button className="card nudge" onClick={() => nav.push({ name: 'settings' })}>
          <IconCloud />
          <span>
            <strong>Back up your recordings</strong>
            <small>{lastBackup ? 'Last backup was over a week ago.' : 'They only exist on this phone so far.'}</small>
          </span>
        </button>
      )}

      {canInstall && (
        <button className="card nudge" onClick={install}>
          <IconDownload />
          <span>
            <strong>Install Bolo</strong>
            <small>Add it to your home screen so it opens like an app and works offline.</small>
          </span>
        </button>
      )}
    </div>
  );
}

