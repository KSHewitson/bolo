import { STAGES, UNITS, getUnit, unitNumber } from '../data/curriculum';
import { REFERENCE } from '../data/reference';
import { PageHeader } from '../components/ui';
import { renderMarkdown } from '../lib/markdown';
import { useNav } from '../lib/nav';

export function Grammar() {
  const nav = useNav();
  return (
    <div className="screen grammar">
      <h2 className="section-title">Reference</h2>
      <div className="ref-grid">
        {REFERENCE.map((p) => (
          <button key={p.id} className="ref-card" onClick={() => nav.push({ name: 'grammar', kind: 'ref', id: p.id })}>
            <strong>{p.title}</strong>
            <small>{p.summary}</small>
          </button>
        ))}
      </div>
      {STAGES.map((stage) => (
        <section key={stage.id}>
          <h2 className="section-title">
            {stage.title} <span className="level-badge">{stage.level}</span>
          </h2>
          <ul className="plain-list">
            {UNITS.filter((u) => u.stage === stage.id).map((u) => (
              <li key={u.id}>
                <button className="list-btn" onClick={() => nav.push({ name: 'grammar', kind: 'unit', id: u.id })}>
                  <span className="muted">{unitNumber(u.id) ?? '★'}</span> {u.title}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function GrammarPage({ kind, id }: { kind: 'ref' | 'unit'; id: string }) {
  const nav = useNav();
  const ref = kind === 'ref' ? REFERENCE.find((p) => p.id === id) : undefined;
  const unit = kind === 'unit' ? getUnit(id) : undefined;
  const title = ref?.title ?? unit?.title ?? 'Grammar';
  const body = ref?.body ?? unit?.grammar ?? '';
  const num = unit && unitNumber(unit.id);
  return (
    <div className="screen">
      <PageHeader title={title} subtitle={unit ? `${num ? `Unit ${num} · ` : ''}grammar notes` : 'Reference'} />
      <div className="page-body">
        {unit && <p className="goal">{unit.goal}</p>}
        <div className="md" dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
        {unit && (
          <button className="btn secondary wide" onClick={() => nav.replace({ name: 'unit', unitId: unit.id })}>
            Go to this unit's sentences
          </button>
        )}
        <p className="small muted footnote">
          The romanised examples are the app's own. Your teacher's spelling and pronunciation win every time.
        </p>
      </div>
    </div>
  );
}
