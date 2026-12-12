/** Which Bengali "you" a prompt needs. English "you" is ambiguous; Bengali isn't. */
export type You = 'tumi' | 'apni' | 'tui' | 'tomra' | 'apnara';

export const YOU_LABEL: Record<You, string> = {
  tumi: 'tumi · to her / friends',
  apni: 'apni · polite',
  tui: 'tui · close friends',
  tomra: 'tomra · you all',
  apnara: 'apnara · polite, plural',
};

export interface Sentence {
  /** Stable id: `${unitId}-${n}`. Sentences are only ever appended to a unit, never reordered. */
  id: string;
  en: string;
  /** The app's suggested Banglish. It prefills the recording form; what she saves is what counts. */
  bn: string;
  you?: You;
  note?: string;
}

export interface Unit {
  id: string;
  stage: StageId;
  title: string;
  /** "Can-do" goal, in the CEFR style. */
  goal: string;
  /** Grammar notes in the app's small markdown dialect (see lib/markdown.tsx). */
  grammar: string;
  sentences: Sentence[];
}

export type StageId = 's1' | 's2' | 's3' | 's4' | 's5' | 'bonus';

export interface Stage {
  id: StageId;
  title: string;
  level: string;
  blurb: string;
}

/** Authoring shorthand: [english, suggested banglish, you, note]. */
export type SentenceSpec = [en: string, bn: string, you?: You | null, note?: string];
