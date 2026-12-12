import { useState } from 'react';
import { unitTitle } from '../data/curriculum';
import { PlayButton } from '../components/Audio';
import { IconSearch } from '../components/icons';
import { Empty, Segmented, plural } from '../components/ui';
import type { Rec } from '../lib/db';
import { useRecs } from '../lib/hooks';
import { useNav } from '../lib/nav';
import { isMastered, isWeak } from '../lib/srs';

type Filter = 'all' | 'weak' | 'notext';

function status(r: Rec): { label: string; tone: string } {
  if (isWeak(r.speak)) return { label: 'to work on', tone: 'again' };
  if (isMastered(r.speak)) return { label: 'mastered', tone: 'good' };
  if (r.speak.reps === 0) return { label: 'new', tone: 'new' };
  return { label: 'learning', tone: 'hard' };
}

export function Library() {
  const recs = useRecs();
  const nav = useNav();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  if (!recs) return null;

  const all = recs.filter((r) => r.hasAudio).sort((a, b) => (b.recordedAt ?? 0) - (a.recordedAt ?? 0));
  if (!all.length) {
    return (
      <div className="screen">
        <Empty title="No recordings yet">
          <p>Everything you record, with its English and Banglish, will be listed here, ready to search.</p>
        </Empty>
      </div>
    );
  }

  const q = query.trim().toLowerCase();
  const shown = all.filter((r) => {
    if (filter === 'weak' && !isWeak(r.speak)) return false;
    if (filter === 'notext' && r.bn.trim()) return false;
    return !q || r.en.toLowerCase().includes(q) || r.bn.toLowerCase().includes(q) || (r.tip ?? '').toLowerCase().includes(q);
  });

  return (
    <div className="screen library">
      <label className="search">
        <IconSearch size={18} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search English or Banglish"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
        />
      </label>
      <Segmented<Filter>
        label="Filter"
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: `All (${all.length})` },
          { value: 'weak', label: 'To work on' },
          { value: 'notext', label: 'Missing text' },
        ]}
      />
      <p className="small muted">{plural(shown.length, 'sentence')}</p>
      <ul className="lib-list">
        {shown.map((r) => {
          const st = status(r);
          return (
            <li key={r.id}>
              <button className="lib-row" onClick={() => nav.push({ name: 'record', unitId: r.unitId, ids: [r.id] })}>
                <span className="lib-main">
                  <span className="s-en">{r.en}</span>
                  {r.bn ? <span className="s-bn">{r.bn}</span> : <span className="s-missing">add the Banglish</span>}
                  <span className="lib-meta">
                    <span className={`dot dot-${st.tone}`} /> {st.label} · {unitTitle(r.unitId)}
                  </span>
                </span>
                <PlayButton id={r.id} version={r.recordedAt} size="sm" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
