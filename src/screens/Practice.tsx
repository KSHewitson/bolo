import { useState, type ReactNode } from 'react';
import { CUSTOM_UNIT_ID, UNITS, unitTitle } from '../data/curriculum';
import { IconEar, IconSpeak, IconUsers } from '../components/icons';
import { Empty, Segmented } from '../components/ui';
import { recapCounts, useRecs } from '../lib/hooks';
import { useNav, type Mode } from '../lib/nav';
import { pickSession, type Source } from '../lib/srs';
import { settings } from '../lib/store';

const MODES: { mode: Mode; icon: ReactNode; title: string; desc: string }[] = [
  {
    mode: 'speak',
    icon: <IconSpeak />,
    title: 'Practise speaking',
    desc: 'See the English, say it out loud, then check it against her recording.',
  },
  {
    mode: 'listen',
    icon: <IconEar />,
    title: 'Listening drill',
    desc: 'Hear her recording and work out what it means.',
  },
  {
    mode: 'test',
    icon: <IconUsers />,
    title: 'Test me (with her)',
    desc: 'Teacher mode: the app picks what to test, she reads out the English and marks your answer.',
  },
];

type SourceKind = 'smart' | 'latest' | 'unit';

export function Practice() {
  const recs = useRecs();
  const nav = useNav();
  const { recapSize } = settings.use();
  const [mode, setMode] = useState<Mode>('speak');
  const [kind, setKind] = useState<SourceKind>('smart');
  const [unitId, setUnitId] = useState('');
  const [message, setMessage] = useState('');
  if (!recs) return null;

  const counts = recapCounts(recs);
  if (counts.total === 0) {
    return (
      <div className="screen">
        <Empty title="Nothing to practise yet">
          <p>Record a lesson first. Every sentence she records appears here for recap.</p>
          <button className="btn primary" onClick={() => nav.setTab('today')}>
            Go to today's lesson
          </button>
        </Empty>
      </div>
    );
  }

  const unitsWithAudio = [
    ...UNITS.filter((u) => recs.some((r) => r.unitId === u.id && r.hasAudio)).map((u) => u.id),
    ...(recs.some((r) => r.unitId === CUSTOM_UNIT_ID && r.hasAudio) ? [CUSTOM_UNIT_ID] : []),
  ];
  const chosenUnit = unitId || unitsWithAudio[unitsWithAudio.length - 1] || '';

  const start = () => {
    const source: Source =
      kind === 'unit' ? { kind: 'unit', unitId: chosenUnit } : kind === 'latest' ? { kind: 'latest' } : { kind: 'smart' };
    const items = pickSession(recs, {
      track: mode === 'listen' ? 'listen' : 'speak',
      n: recapSize,
      source,
      now: Date.now(),
    });
    if (!items.length) {
      setMessage('No recordings match that choice.');
      return;
    }
    setMessage('');
    nav.push({ name: 'session', mode, ids: items.map((r) => r.id) });
  };

  const due = mode === 'listen' ? counts.dueListen : counts.dueSpeak;

  return (
    <div className="screen practice">
      <div className="mode-cards" role="radiogroup" aria-label="Practice mode">
        {MODES.map((m) => (
          <button
            key={m.mode}
            role="radio"
            aria-checked={mode === m.mode}
            className={`mode-card ${mode === m.mode ? 'on' : ''}`}
            onClick={() => setMode(m.mode)}
          >
            {m.icon}
            <span>
              <strong>{m.title}</strong>
              <small>{m.desc}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="form-block">
        <div className="form-label">How many sentences?</div>
        <Segmented
          label="Session size"
          value={recapSize}
          options={[5, 8, 10, 15].map((n) => ({ value: n, label: n }))}
          onChange={(n) => settings.set({ recapSize: n })}
        />
      </div>

      <div className="form-block">
        <div className="form-label">Which sentences?</div>
        <Segmented<SourceKind>
          label="Which sentences"
          value={kind}
          options={[
            { value: 'smart', label: 'Smart mix' },
            { value: 'latest', label: 'Last lesson' },
            { value: 'unit', label: 'One unit' },
          ]}
          onChange={setKind}
        />
        <p className="small muted">
          {kind === 'smart' &&
            `Due and difficult sentences first (${due} due today), topped up with ones you know least well.`}
          {kind === 'latest' && 'Everything recorded in your most recent lesson.'}
          {kind === 'unit' && 'Only sentences from the unit you choose.'}
        </p>
        {kind === 'unit' && (
          <select className="select" value={chosenUnit} onChange={(e) => setUnitId(e.target.value)}>
            {unitsWithAudio.map((id) => (
              <option key={id} value={id}>
                {unitTitle(id)}
              </option>
            ))}
          </select>
        )}
      </div>

      {message && <div className="error-box">{message}</div>}
      <button className="btn primary wide big" onClick={start}>
        Start
      </button>
    </div>
  );
}
