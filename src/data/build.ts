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
    sentences: spec.s.map(([en, bn, you, note], i) => ({
      id: `${spec.id}-${i + 1}`,
      en,
      bn,
      ...(you ? { you } : {}),
      ...(note ? { note } : {}),
    })),
  };
}
