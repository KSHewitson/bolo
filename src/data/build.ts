import type { SentenceSpec, StageId, Unit } from './types';

export function unit(spec: {
  id: string;
  stage: StageId;
  title: string;
  goal: string;
  grammar: string;
  s: SentenceSpec[];
}): Unit {
  return {
    id: spec.id,
    stage: spec.stage,
    title: spec.title,
    goal: spec.goal,
    grammar: spec.grammar.trim(),
    sentences: spec.s.map((item, i) => {
      const id = `${spec.id}-${i + 1}`;
      if (typeof item === 'string') return { id, en: item };
      const [en, you, note] = item;
      return { id, en, ...(you ? { you } : {}), ...(note ? { note } : {}) };
    }),
  };
}
