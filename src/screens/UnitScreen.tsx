import { CUSTOM_UNIT_ID, STAGES, getUnit, unitNumber } from '../data/curriculum';
import type { Sentence } from '../data/types';
import { PlayButton } from '../components/Audio';
import { IconCheck, IconPlus } from '../components/icons';
import { PageHeader, YouChip, plural } from '../components/ui';
import type { Rec } from '../lib/db';
import { remainingIds, useRecs } from '../lib/hooks';
import { renderMarkdown } from '../lib/markdown';
import { useNav } from '../lib/nav';
import { pickSession } from '../lib/srs';
import { progress, settings } from '../lib/store';

export function UnitScreen({ unitId }: { unitId: string }) {
  const recs = useRecs();
  const { skipped } = progress.use();
  const nav = useNav();
  if (!recs) return null;

  const unit = getUnit(unitId);
  const isCustom = unitId === CUSTOM_UNIT_ID;
  const skippedSet = new Set(skipped);
  const recMap = new Map(recs.map((r) => [r.id, r]));
  const extras = recs.filter((r) => r.unitId === unitId && r.custom).sort((a, b) => a.createdAt - b.createdAt);
  const rows: { s: Sentence; rec?: Rec }[] = [
    ...(unit?.sentences ?? []).map((s) => ({ s, rec: recMap.get(s.id) })),
    ...extras.map((r) => ({ s: { id: r.id, en: r.en, bn: r.bn, you: r.you, note: r.note }, rec: r })),
  ];
  const recorded = rows.filter((r) => r.rec?.hasAudio);
  const remaining = unit ? remainingIds(unit, recMap, skippedSet) : [];
  const num = unitNumber(unitId);
  const stage = unit && STAGES.find((s) => s.id === unit.stage);

  const practise = () => {
    const items = pickSession(recs, {
      track: 'speak',
      n: settings.get().recapSize,
      source: { kind: 'unit', unitId },
      now: Date.now(),
    });
    if (items.length) nav.push({ name: 'session', mode: 'speak', ids: items.map((r) => r.id) });
  };

  return (
    <div className="screen">
      <PageHeader
        title={unit?.title ?? 'Free topic'}
        subtitle={isCustom ? 'Our own sentences' : `${num ? `Unit ${num} · ` : ''}${stage?.title ?? ''}`}
      />
      <div className="page-body">
        {unit && <p className="goal">{unit.goal}</p>}
        {isCustom && (
          <p className="goal">
            Can't think of a topic? Pick anything you'd actually want to say this week, and add it here.
          </p>
        )}

        <div className="btn-row">
          {remaining.length > 0 && (
            <button className="btn primary" onClick={() => nav.push({ name: 'record', unitId, ids: remaining, lesson: true })}>
              {recorded.length ? 'Continue lesson' : 'Record lesson'} · {remaining.length} to go
            </button>
          )}
          {recorded.length > 0 && (
            <button className="btn secondary" onClick={practise}>
              Practise this unit
            </button>
          )}
        </div>

        {unit && (
          <details className="grammar-box" open={recorded.length === 0}>
            <summary>Grammar notes</summary>
            <div className="md" dangerouslySetInnerHTML={{ __html: renderMarkdown(unit.grammar) }} />
          </details>
        )}

        <h3 className="section-title">
          Sentences <span className="muted small">{plural(recorded.length, 'recorded', 'recorded')} of {rows.length}</span>
        </h3>
        <ol className="sentence-list">
          {rows.map(({ s, rec }, i) => (
            <li key={s.id}>
              <button
                className={`sentence-row ${rec?.hasAudio ? 'has-audio' : ''}`}
                onClick={() => nav.push({ name: 'record', unitId, ids: [s.id] })}
              >
                <span className="s-num">{rec?.hasAudio ? <IconCheck size={16} /> : i + 1}</span>
                <span className="s-main">
                  <span className="s-en">{rec?.en || s.en}</span>
                  {rec?.bn && <span className="s-bn">{rec.bn}</span>}
                  <span className="s-meta">
                    <YouChip you={s.you} />
                    {s.note && <span className="s-note">{s.note}</span>}
                    {!rec?.hasAudio && skippedSet.has(s.id) && <span className="tag">skipped</span>}
                  </span>
                </span>
                {rec?.hasAudio && <PlayButton id={rec.id} version={rec.recordedAt} size="sm" />}
              </button>
            </li>
          ))}
        </ol>
        <button className="btn ghost wide" onClick={() => nav.push({ name: 'add', unitId })}>
          <IconPlus size={18} /> Add your own sentence
        </button>
      </div>
    </div>
  );
}
