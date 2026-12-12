import { describe, expect, it } from 'vitest';
import { STAGES, UNITS } from '../src/data/curriculum';
import { REFERENCE } from '../src/data/reference';
import { renderMarkdown } from '../src/lib/markdown';

describe('curriculum', () => {
  it('has unique unit ids and sentence ids', () => {
    const unitIds = UNITS.map((u) => u.id);
    expect(new Set(unitIds).size).toBe(unitIds.length);
    const ids = UNITS.flatMap((u) => u.sentences.map((s) => s.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('uses only known stages, and every stage has units', () => {
    const stageIds = new Set(STAGES.map((s) => s.id));
    for (const u of UNITS) expect(stageIds.has(u.stage)).toBe(true);
    for (const s of STAGES) expect(UNITS.some((u) => u.stage === s.id)).toBe(true);
  });

  it('gives every unit a goal, grammar notes and a decent number of prompts', () => {
    for (const u of UNITS) {
      expect(u.goal.length, u.id).toBeGreaterThan(10);
      expect(u.grammar.length, u.id).toBeGreaterThan(100);
      expect(u.sentences.length, u.id).toBeGreaterThanOrEqual(12);
      for (const s of u.sentences) expect(s.en.trim().length, s.id).toBeGreaterThan(0);
    }
  });

  it('gives every prompt a suggested Banglish line in plain romanised text', () => {
    const bad: string[] = [];
    for (const u of UNITS)
      for (const s of u.sentences)
        if (!/^[a-z0-9 ,.?!'\-/…]+$/.test(s.bn.replace(/___|UPI/g, '')) || !s.bn.trim()) bad.push(`${s.id}: ${s.bn}`);
    expect(bad).toEqual([]);
  });

  it('uses the right "you" in the suggested Banglish', () => {
    const wrong: Record<string, RegExp> = {
      tumi: /\b(apni|apnar|apnake|tui|toke)\b/,
      apni: /\b(tumi|tomar|tomake|tui|toke)\b/,
      tui: /\b(apni|apnar|apnake|tumi|tomar|tomake)\b/,
    };
    const bad = UNITS.flatMap((u) => u.sentences)
      .filter((s) => s.you && wrong[s.you]?.test(s.bn))
      .map((s) => `${s.id} (${s.you}): ${s.bn}`);
    expect(bad).toEqual([]);
  });

  it('has no exact duplicate prompts with the same register', () => {
    const seen = new Map<string, string>();
    const dups: string[] = [];
    for (const u of UNITS)
      for (const s of u.sentences) {
        const key = `${s.en.toLowerCase()}|${s.you ?? ''}`;
        if (seen.has(key)) dups.push(`"${s.en}" ${s.id} = ${seen.get(key)}`);
        else seen.set(key, s.id);
      }
    expect(dups).toEqual([]);
  });

  it('renders all grammar without leaking raw markdown table syntax', () => {
    for (const body of [...UNITS.map((u) => u.grammar), ...REFERENCE.map((r) => r.body)]) {
      const html = renderMarkdown(body);
      expect(html).not.toMatch(/<p>\|/);
      expect(html).not.toContain('**');
    }
  });

  it('reports size', () => {
    const n = UNITS.reduce((a, u) => a + u.sentences.length, 0);
    console.log(`${UNITS.length} units, ${n} prompts`);
    expect(n).toBeGreaterThan(400);
  });
});
