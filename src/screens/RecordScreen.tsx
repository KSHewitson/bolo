import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getUnit, unitTitle } from '../data/curriculum';
import type { You } from '../data/types';
import { RecordPanel } from '../components/Audio';
import { IconEdit, IconTrash } from '../components/icons';
import { PageHeader, Progress, YouChip, plural } from '../components/ui';
import { player, useRecorder } from '../lib/audio';
import { db, deleteRec, resetProgress, saveRec } from '../lib/db';
import { useNav } from '../lib/nav';
import { isMastered } from '../lib/srs';
import { setSkipped } from '../lib/store';

interface Props {
  unitId: string;
  /** Sentence ids to go through. Empty means "add a new sentence of your own". */
  ids: string[];
  lesson?: boolean;
}

interface Prompt {
  en: string;
  you?: You;
  note?: string;
}

export function RecordScreen({ unitId, ids: givenIds, lesson }: Props) {
  const nav = useNav();
  const recorder = useRecorder();
  const isAdd = givenIds.length === 0;
  const newId = useMemo(() => `custom-${Date.now().toString(36)}`, []);
  const ids = isAdd ? [newId] : givenIds;

  const [idx, setIdx] = useState(0);
  const [en, setEn] = useState('');
  const [bn, setBn] = useState('');
  const [tip, setTip] = useState('');
  const [take, setTake] = useState<Blob | null>(null);
  const [editingEn, setEditingEn] = useState(isAdd);
  const [showTip, setShowTip] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const bnInput = useRef<HTMLTextAreaElement>(null);

  const id = ids[idx];
  // undefined = still loading, null = not recorded yet. The result carries its id because a live
  // query briefly keeps returning the previous sentence's result after the id changes.
  const loaded = useLiveQuery(async () => ({ id, rec: (await db.recs.get(id)) ?? null }), [id]);
  const rec = loaded && loaded.id === id ? loaded.rec : undefined;
  const curriculum = getUnit(unitId)?.sentences.find((s) => s.id === id);
  const prompt: Prompt = curriculum ?? (rec ? { en: rec.en, you: rec.you, note: rec.note } : { en: '' });
  const suggestion = curriculum?.bn ?? '';

  // Fill the form once per sentence, when its record has loaded.
  const filledFor = useRef<string | null>(null);
  useEffect(() => {
    if (rec === undefined || filledFor.current === id) return;
    filledFor.current = id;
    setEn(rec?.en || prompt.en);
    setBn(rec?.bn || suggestion);
    setTip(rec?.tip ?? '');
    setShowTip(!!rec?.tip);
    setTake(null);
    setEditingEn(isAdd);
  }, [id, rec, prompt.en, suggestion, isAdd]);

  const hasAudio = !!take || !!rec?.hasAudio;
  const canSave = !saving && hasAudio && (!isAdd || en.trim().length > 0);

  const advance = () => {
    player.stop();
    if (idx < ids.length - 1) setIdx(idx + 1);
    else if (lesson) setFinished(true);
    else nav.back();
  };

  const save = async () => {
    if (!canSave) return;
    if (!bn.trim() && !confirm('Save without the Bengali text? You can add it later from the Library.')) {
      bnInput.current?.focus();
      return;
    }
    setSaving(true);
    try {
      await saveRec({
        id,
        unitId,
        en: en.trim() || prompt.en,
        bn,
        tip,
        you: prompt.you,
        note: prompt.note,
        custom: isAdd || !curriculum,
        blob: take ?? undefined,
      });
      if (take) player.forget(`${id}@`);
      setSkipped(id, false);
      setSaved((s) => [...s, id]);
      advance();
    } catch (e) {
      alert(`Couldn’t save: ${(e as Error).message}`);
    } finally {
      setSaving(false);
    }
  };

  const skip = () => {
    if (!rec?.hasAudio) setSkipped(id, true);
    advance();
  };

  const remove = async () => {
    if (!confirm('Delete this recording and its text? This can’t be undone.')) return;
    await deleteRec(id);
    player.forget(`${id}@`);
    nav.back();
  };

  if (finished) {
    return (
      <div className="screen">
        <PageHeader title={unitTitle(unitId)} close />
        <div className="page-body center-body">
          <div className="done-mark">শাবাশ!</div>
          <h2>Shabash! Lesson done.</h2>
          <p className="muted">
            {saved.length
              ? `You recorded ${plural(saved.length, 'sentence')}. They're in your recap now.`
              : 'Nothing recorded this time.'}
          </p>
          <div className="btn-col">
            {saved.length > 0 && (
              <button className="btn primary" onClick={() => nav.replace({ name: 'session', mode: 'speak', ids: saved })}>
                Practise them now
              </button>
            )}
            <button className="btn secondary" onClick={nav.back}>
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  const subtitle = isAdd ? 'Add your own sentence' : lesson ? `Sentence ${idx + 1} of ${ids.length}` : 'Record or edit';

  return (
    <div className="screen record-screen">
      <PageHeader title={unitTitle(unitId)} subtitle={subtitle} close />
      {lesson && <Progress value={idx} max={ids.length} />}
      <div className="page-body">
        <section className="prompt-card">
          <div className="prompt-top">
            <span className="eyebrow">{isAdd ? 'English' : 'How would you say…'}</span>
            {!isAdd && !editingEn && (
              <button className="link-btn small" onClick={() => setEditingEn(true)}>
                <IconEdit size={14} /> Reword
              </button>
            )}
          </div>
          {editingEn ? (
            <textarea
              className="prompt-input"
              value={en}
              rows={2}
              placeholder="Type the English, e.g. Shall we get phuchka?"
              onChange={(e) => setEn(e.target.value)}
              autoFocus={isAdd}
            />
          ) : (
            <p className="prompt-en">{en || prompt.en}</p>
          )}
          {(prompt.you || prompt.note) && (
            <div className="prompt-meta">
              <YouChip you={prompt.you} />
              {prompt.note && <span className="s-note">{prompt.note}</span>}
            </div>
          )}
        </section>

        <label className="field">
          <span>Bengali, as you'd write it in Banglish</span>
          <textarea
            ref={bnInput}
            className="bn-input"
            value={bn}
            rows={2}
            onChange={(e) => setBn(e.target.value.replace(/\s*\n\s*/g, ' '))}
            placeholder="e.g. tumi kemon acho?"
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
          />
          {suggestion && bn === suggestion && (
            <small className="field-hint">
              The app's suggested spelling. Change it to match exactly what you say.
            </small>
          )}
          {suggestion && bn !== suggestion && !rec?.bn && (
            <button type="button" className="link-btn small" onClick={() => setBn(suggestion)}>
              Restore the suggested spelling
            </button>
          )}
        </label>

        <RecordPanel
          recorder={recorder}
          take={take}
          onTake={setTake}
          saved={rec?.hasAudio ? { id, version: rec.recordedAt } : undefined}
          takeKey={`take:${id}`}
        />

        {showTip ? (
          <label className="field">
            <span>Pronunciation tip (optional)</span>
            <input
              value={tip}
              onChange={(e) => setTip(e.target.value)}
              placeholder="e.g. soft 't' in tumi, tongue on teeth"
              autoCapitalize="none"
            />
          </label>
        ) : (
          <button className="link-btn" onClick={() => setShowTip(true)}>
            + Add a pronunciation tip
          </button>
        )}

        {!lesson && rec && (
          <div className="rec-extra">
            {rec.hasAudio && (
              <p className="small muted">
                Practised {plural(rec.speak.reps, 'time')}
                {rec.speak.lapses ? `, missed ${plural(rec.speak.lapses, 'time')}` : ''}
                {isMastered(rec.speak) ? ' · mastered' : ''}
              </p>
            )}
            <div className="btn-row">
              {rec.speak.reps > 0 && (
                <button className="btn ghost small" onClick={() => resetProgress(id)}>
                  Reset progress
                </button>
              )}
              <button className="btn ghost small danger" onClick={remove}>
                <IconTrash size={16} /> Delete
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="footer-bar">
        {lesson && (
          <button className="btn secondary" onClick={skip} disabled={saving}>
            Skip
          </button>
        )}
        <button className="btn primary grow" onClick={save} disabled={!canSave}>
          {saving ? 'Saving…' : lesson && idx < ids.length - 1 ? 'Save & next' : 'Save'}
        </button>
      </div>
    </div>
  );
}
