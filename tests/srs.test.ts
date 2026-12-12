import { describe, expect, it } from 'vitest';
import { applyGrade, DAY, INTERVAL_DAYS, isDue, newSrs, pickSession, type Srs } from '../src/lib/srs';
import { streak } from '../src/lib/store';

const now = new Date('2026-12-12T10:00:00').getTime();

describe('applyGrade', () => {
  it('moves up a box and schedules further out on "good"', () => {
    let s = newSrs(now);
    s = applyGrade(s, 'good', now);
    expect(s.box).toBe(1);
    expect(s.due).toBe(now + INTERVAL_DAYS[1] * DAY);
    s = applyGrade(s, 'good', now);
    expect(s.box).toBe(2);
    expect(s.due).toBe(now + INTERVAL_DAYS[2] * DAY);
  });

  it('resets to box 0 and counts a lapse on "again"', () => {
    const s = applyGrade({ box: 4, due: now, reps: 5, lapses: 0 }, 'again', now);
    expect(s).toMatchObject({ box: 0, due: now, lapses: 1, reps: 6, lastGrade: 'again' });
  });

  it('keeps the box but comes back sooner on "hard"', () => {
    const s = applyGrade({ box: 3, due: now, reps: 3, lapses: 0 }, 'hard', now);
    expect(s.box).toBe(3);
    expect(s.due).toBeLessThan(now + INTERVAL_DAYS[3] * DAY);
    expect(s.due).toBeGreaterThanOrEqual(now + DAY);
  });

  it('counts anything due before midnight as due today', () => {
    expect(isDue({ ...newSrs(now), due: now + 3 * 3600_000 }, now)).toBe(true);
    expect(isDue({ ...newSrs(now), due: now + DAY }, now)).toBe(false);
  });
});

function rec(id: string, unitId: string, speak: Partial<Srs>, recordedAt = now) {
  return {
    id,
    unitId,
    hasAudio: true,
    recordedAt,
    speak: { ...newSrs(now), ...speak },
    listen: newSrs(now),
  };
}

describe('pickSession', () => {
  const recs = [
    rec('a', 'u1', { box: 0, due: now - DAY }),
    rec('b', 'u1', { box: 3, due: now + 10 * DAY }),
    rec('c', 'u2', { box: 1, due: now - 2 * DAY }),
    rec('d', 'u2', { box: 5, due: now + 30 * DAY }),
    rec('e', 'u3', { box: 2, due: now + 2 * DAY }, now - 5 * DAY),
    { ...rec('f', 'u3', { box: 0, due: now }), hasAudio: false },
  ];

  it('takes due sentences first, never ones without audio', () => {
    const got = pickSession(recs, { track: 'speak', n: 2, source: { kind: 'smart' }, now }).map((r) => r.id);
    expect(got.sort()).toEqual(['a', 'c']);
  });

  it('tops up with the least-known sentences', () => {
    const got = pickSession(recs, { track: 'speak', n: 4, source: { kind: 'smart' }, now }).map((r) => r.id);
    expect(got).toHaveLength(4);
    expect(got).toContain('e'); // box 2 beats box 3 and box 5
    expect(got).not.toContain('d');
    expect(got).not.toContain('f');
  });

  it('can limit to one unit', () => {
    const got = pickSession(recs, { track: 'speak', n: 10, source: { kind: 'unit', unitId: 'u2' }, now });
    expect(got.map((r) => r.id).sort()).toEqual(['c', 'd']);
  });

  it('"latest" returns only the most recent lesson day', () => {
    const got = pickSession(recs, { track: 'speak', n: 10, source: { kind: 'latest' }, now });
    expect(got.map((r) => r.id).sort()).toEqual(['a', 'b', 'c', 'd']);
  });
});

describe('streak', () => {
  it('counts consecutive days ending today or yesterday', () => {
    expect(streak(['2026-12-10', '2026-12-11', '2026-12-12'], now)).toBe(3);
    expect(streak(['2026-12-10', '2026-12-11'], now)).toBe(2);
    expect(streak(['2026-12-09', '2026-12-10'], now)).toBe(0);
    expect(streak([], now)).toBe(0);
  });
});
