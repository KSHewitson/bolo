import { CUSTOM_UNIT_ID, STAGES, UNITS, unitNumber } from '../data/curriculum';
import { IconCheck, IconPlus } from '../components/icons';
import { Progress, plural } from '../components/ui';
import { nextUnit, unitStats, useRecs } from '../lib/hooks';
import { useNav } from '../lib/nav';
import { progress } from '../lib/store';

export function Course() {
  const recs = useRecs();
  const { skipped } = progress.use();
  const nav = useNav();
  if (!recs) return null;
  const skippedSet = new Set(skipped);
  const recMap = new Map(recs.map((r) => [r.id, r]));
  const next = nextUnit(recs, skippedSet);
  const customCount = recs.filter((r) => r.unitId === CUSTOM_UNIT_ID).length;
  const totalSentences = UNITS.reduce((n, u) => n + u.sentences.length, 0);

  return (
    <div className="screen course">
      <p className="intro muted">
        {UNITS.length} units, {totalSentences} sentence prompts. Work through them in order: each unit builds on the
        last. Bonus topics can be done any time.
      </p>
      {STAGES.map((stage) => (
        <section key={stage.id} className="stage">
          <div className="stage-head">
            <h2>{stage.title}</h2>
            <span className="level-badge">{stage.level}</span>
          </div>
          <p className="stage-blurb">{stage.blurb}</p>
          <div className="unit-list">
            {UNITS.filter((u) => u.stage === stage.id).map((u) => {
              const st = unitStats(u, recMap, skippedSet);
              const num = unitNumber(u.id);
              const isNext = next?.id === u.id;
              return (
                <button
                  key={u.id}
                  className={`unit-row ${isNext ? 'is-next' : ''} ${st.done ? 'is-done' : ''}`}
                  onClick={() => nav.push({ name: 'unit', unitId: u.id })}
                >
                  <span className="unit-badge">{st.done ? <IconCheck size={18} /> : (num ?? '★')}</span>
                  <span className="unit-main">
                    <span className="unit-title">
                      {u.title}
                      {isNext && <span className="next-tag">Next</span>}
                    </span>
                    <span className="unit-goal">{u.goal}</span>
                    <Progress value={st.recorded} max={st.total} tone={st.done ? 'green' : 'red'} />
                  </span>
                  <span className="unit-count">
                    {st.recorded}/{st.total}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <section className="stage">
        <div className="stage-head">
          <h2>Our own sentences</h2>
        </div>
        <p className="stage-blurb">For anything that comes up: a random topic, something from a film, a phrase her mum uses.</p>
        <button className="unit-row" onClick={() => nav.push({ name: 'unit', unitId: CUSTOM_UNIT_ID })}>
          <span className="unit-badge">
            <IconPlus size={18} />
          </span>
          <span className="unit-main">
            <span className="unit-title">Free topic</span>
            <span className="unit-goal">{customCount ? plural(customCount, 'sentence') : 'Nothing yet. Add your first.'}</span>
          </span>
        </button>
      </section>
    </div>
  );
}
