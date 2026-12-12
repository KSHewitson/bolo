import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useState } from 'react';
import { AudioBar, PlayButton } from '../components/Audio';
import { PageHeader, Progress, YouChip } from '../components/ui';
import { player } from '../lib/audio';
import { db, gradeRec, updateRec, type Rec } from '../lib/db';
import { useNav, type Mode } from '../lib/nav';
import type { Grade } from '../lib/srs';

const TITLES: Record<Mode, string> = {
  speak: 'Practise speaking',
  listen: 'Listening drill',
  test: 'Test me',
};

const GRADE_LABELS: Record<Mode, Record<Grade, string>> = {
  speak: { again: 'Again', hard: 'Almost', good: 'Got it' },
  listen: { again: 'Didn’t get it', hard: 'Partly', good: 'Understood' },
  test: { again: 'Wrong', hard: 'Close', good: 'Correct' },
};

export function SessionScreen({ mode, ids }: { mode: Mode; ids: string[] }) {
  const nav = useNav();
  const fetched = useLiveQuery(() => db.recs.bulkGet(ids), [ids.join('|')]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<Record<string, Grade>>({});

  useEffect(() => () => player.stop(), []);

  if (!fetched) return null;
  const items = fetched.filter((r): r is Rec => !!r && r.hasAudio);
  const track = mode === 'listen' ? 'listen' : 'speak';

  if (idx >= items.length) {
    return <Summary mode={mode} items={items} results={results} />;
  }

  const r = items[idx];
  const grade = async (g: Grade) => {
    player.stop();
    await gradeRec(r.id, track, g);
    setResults((x) => ({ ...x, [r.id]: g }));
    setRevealed(false);
    setIdx(idx + 1);
  };

  return (
    <div className="screen session-screen">
      <PageHeader title={TITLES[mode]} subtitle={`${idx + 1} of ${items.length}`} close />
      <Progress value={idx} max={items.length} />
      <div className="page-body">
        {mode === 'speak' && (
          <section className="session-card" key={r.id}>
            <div className="eyebrow">Say it in Bengali</div>
            <p className="prompt-en big">{r.en}</p>
            <div className="prompt-meta">
              <YouChip you={r.you} />
              {r.note && <span className="s-note">{r.note}</span>}
            </div>
            {!revealed ? (
              <>
                <p className="hint center">Say it out loud first, then check.</p>
                <button className="btn primary wide big" onClick={() => setRevealed(true)}>
                  Show answer
                </button>
              </>
            ) : (
              <Answer r={r} />
            )}
          </section>
        )}

        {mode === 'listen' && (
          <section className="session-card" key={r.id}>
            <div className="eyebrow">What does this mean?</div>
            <AudioBar id={r.id} version={r.recordedAt} autoPlay />
            {!revealed ? (
              <>
                <p className="hint center">Listen as many times as you like, then say the English meaning.</p>
                <button className="btn primary wide big" onClick={() => setRevealed(true)}>
                  Show meaning
                </button>
              </>
            ) : (
              <div className="answer">
                <p className="prompt-en">{r.en}</p>
                {r.bn && <p className="answer-bn">{r.bn}</p>}
                {r.tip && <p className="tip">Tip: {r.tip}</p>}
              </div>
            )}
          </section>
        )}

        {mode === 'test' && <TestCard key={r.id} r={r} />}

        {(revealed || mode === 'test') && (
          <div className="grade-row">
            {(['again', 'hard', 'good'] as Grade[]).map((g) => (
              <button key={g} className={`grade-btn grade-${g}`} onClick={() => grade(g)}>
                {GRADE_LABELS[mode][g]}
              </button>
            ))}
          </div>
        )}
        <button className="link-btn center-block" onClick={nav.back}>
          End session
        </button>
      </div>
    </div>
  );
}

function Answer({ r }: { r: Rec }) {
  return (
    <div className="answer">
      <p className="answer-bn">{r.bn || <em className="muted">(no written Bengali yet)</em>}</p>
      {r.tip && <p className="tip">Tip: {r.tip}</p>}
      <AudioBar id={r.id} version={r.recordedAt} autoPlay />
      <p className="hint center">Say it again along with her, then mark how you did.</p>
    </div>
  );
}

/** Teacher mode: she reads out the English, he answers, and she marks it. */
function TestCard({ r }: { r: Rec }) {
  const [show, setShow] = useState(false);
  const [tip, setTip] = useState(r.tip ?? '');
  return (
    <section className="session-card test-card">
      <div className="teacher-banner">Teacher: read this out and ask for the Bengali</div>
      <p className="prompt-en big">{r.en}</p>
      <div className="prompt-meta">
        <YouChip you={r.you} />
      </div>
      {show ? (
        <div className="answer compact">
          <p className="answer-bn">{r.bn || <em className="muted">(no written Bengali)</em>}</p>
          <PlayButton id={r.id} version={r.recordedAt} label="Play your recording" />
        </div>
      ) : (
        <button className="btn ghost wide" onClick={() => setShow(true)}>
          Show the answer
        </button>
      )}
      <label className="field">
        <span>Pronunciation note for next time (optional)</span>
        <input
          value={tip}
          onChange={(e) => setTip(e.target.value)}
          onBlur={() => tip !== (r.tip ?? '') && updateRec(r.id, { tip: tip.trim() || undefined })}
          placeholder="e.g. 'bh' needs more breath"
          autoCapitalize="none"
        />
      </label>
    </section>
  );
}

function Summary({ mode, items, results }: { mode: Mode; items: Rec[]; results: Record<string, Grade> }) {
  const nav = useNav();
  const count = (g: Grade) => items.filter((r) => results[r.id] === g).length;
  const tricky = items.filter((r) => results[r.id] && results[r.id] !== 'good');
  const done = Object.keys(results).length;
  const labels = GRADE_LABELS[mode];

  return (
    <div className="screen">
      <PageHeader title={TITLES[mode]} close />
      <div className="page-body">
        {items.length === 0 ? (
          <p className="muted">There's nothing to practise yet. Record some sentences first.</p>
        ) : (
          <>
            <h2 className="center">{done === items.length ? 'Session complete!' : 'Session ended'}</h2>
            <div className="score-row">
              <div className="score good">
                <strong>{count('good')}</strong>
                <span>{labels.good}</span>
              </div>
              <div className="score hard">
                <strong>{count('hard')}</strong>
                <span>{labels.hard}</span>
              </div>
              <div className="score again">
                <strong>{count('again')}</strong>
                <span>{labels.again}</span>
              </div>
            </div>
            {tricky.length > 0 && (
              <>
                <h3 className="section-title">To work on</h3>
                <ul className="tricky-list">
                  {tricky.map((r) => (
                    <li key={r.id}>
                      <span>
                        <span className="s-en">{r.en}</span>
                        {r.bn && <span className="s-bn">{r.bn}</span>}
                      </span>
                      <PlayButton id={r.id} version={r.recordedAt} size="sm" />
                    </li>
                  ))}
                </ul>
                <p className="small muted">These will come back sooner in your recap.</p>
              </>
            )}
          </>
        )}
        <div className="btn-col">
          {tricky.length > 0 && (
            <button
              className="btn primary"
              onClick={() => nav.replace({ name: 'session', mode, ids: tricky.map((r) => r.id) })}
            >
              Go through the tricky ones again
            </button>
          )}
          <button className={`btn ${tricky.length ? 'secondary' : 'primary'}`} onClick={nav.back}>
            Finish
          </button>
        </div>
      </div>
    </div>
  );
}
