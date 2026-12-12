import type { Stage, Unit } from './types';
import { foundations } from './units-foundations';
import { advancing } from './units-advancing';

export const STAGES: Stage[] = [
  {
    id: 's1',
    title: 'First steps',
    level: 'A1',
    blurb: 'Greetings, yourself, and the building blocks: pronouns, "to be", your first verbs and questions.',
  },
  {
    id: 's2',
    title: 'Everyday life',
    level: 'A1+',
    blurb: 'Getting around Kolkata, food, feelings, time, family and polite requests.',
  },
  {
    id: 's3',
    title: 'Past & future',
    level: 'A2',
    blurb: 'All the main tenses, so you can talk about yesterday, tomorrow and what you have to do.',
  },
  {
    id: 's4',
    title: 'Real conversations',
    level: 'A2+',
    blurb: 'Plans, her family, phone calls, "if" and "when", and the language of your relationship.',
  },
  {
    id: 's5',
    title: 'Opinions & stories',
    level: 'B1',
    blurb: 'Say what you think, compare things, tell stories and pass on what people said.',
  },
  {
    id: 'bonus',
    title: 'Bonus topics',
    level: 'Any time',
    blurb: 'For when you fancy something different: festivals, food, football, slang and more.',
  },
];

export const UNITS: Unit[] = [...foundations, ...advancing];

/** The unit that holds sentences you add yourselves. */
export const CUSTOM_UNIT_ID = 'custom';

const byId = new Map(UNITS.map((u) => [u.id, u]));
export const getUnit = (id: string) => byId.get(id);

export const unitNumber = (id: string) => {
  const core = UNITS.filter((u) => u.stage !== 'bonus');
  const i = core.findIndex((u) => u.id === id);
  return i >= 0 ? i + 1 : null;
};

export const unitTitle = (id: string) =>
  id === CUSTOM_UNIT_ID ? 'Our own sentences' : (byId.get(id)?.title ?? 'Unknown unit');
