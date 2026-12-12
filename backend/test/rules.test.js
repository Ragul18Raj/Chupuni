import { describe, expect, it } from 'vitest';
import { addDays, buildConsistency, creditSeconds, dayKey, monthStart } from '../src/services/consistency.js';
import {
  bestOf, completionPercent, gradeFor, isBetter, levelFor, percentile, rankEntries, timeLimitSec,
} from '../src/services/scoring.js';

const attempt = (percentage, timeTakenSec, submittedAt = '2026-12-01') => ({ percentage, timeTakenSec, submittedAt });

describe('scoring', () => {
  it('prefers the higher score, then the faster time, then the earlier attempt', () => {
    expect(isBetter(attempt(80, 200), attempt(70, 50))).toBe(true);
    expect(isBetter(attempt(80, 100), attempt(80, 120))).toBe(true);
    expect(isBetter(attempt(80, 100, '2026-12-01'), attempt(80, 100, '2026-12-02'))).toBe(true);
    expect(bestOf([attempt(60, 90), attempt(90, 300), attempt(90, 250)])).toMatchObject({ percentage: 90, timeTakenSec: 250 });
    expect(bestOf([])).toBeNull();
  });

  it('gives 70% for reading and 30% for passing the quiz', () => {
    expect(completionPercent({ materialsDone: 0, materialsTotal: 5, quizPassed: false })).toBe(0);
    expect(completionPercent({ materialsDone: 5, materialsTotal: 5, quizPassed: false })).toBe(70);
    expect(completionPercent({ materialsDone: 5, materialsTotal: 5, quizPassed: true })).toBe(100);
    expect(completionPercent({ materialsDone: 2, materialsTotal: 5, quizPassed: true })).toBe(58);
  });

  it('turns completion into a level', () => {
    expect([0, 1, 39, 40, 69, 70, 99, 100].map(levelFor)).toEqual([
      'Not started', 'Beginner', 'Beginner', 'Intermediate', 'Intermediate', 'Advanced', 'Advanced', 'Completed',
    ]);
  });

  it('turns averages into grades', () => {
    expect([95, 80, 79, 60, 50, 49].map(gradeFor)).toEqual(['A+', 'A', 'B+', 'B', 'C', 'D']);
  });

  it('ranks learners, sharing a rank only on the same score and time', () => {
    const ranked = rankEntries([
      { user: 'c', ...attempt(70, 100) },
      { user: 'a', ...attempt(90, 200) },
      { user: 'b', ...attempt(90, 150) },
      { user: 'd', ...attempt(70, 100) },
      { user: 'e', ...attempt(40, 30) },
    ]);
    expect(ranked.map(r => [r.user, r.rank])).toEqual([['b', 1], ['a', 2], ['c', 3], ['d', 3], ['e', 5]]);
    expect(percentile(1, 5)).toBe(20);
  });

  it('allows 30 seconds a question plus 15 seconds of grace', () => {
    expect(timeLimitSec(10)).toBe(315);
  });
});

describe('consistency', () => {
  it('uses the app time zone for the day', () => {
    // 20:00 UTC on the 11th is already the 12th in India
    expect(dayKey(new Date('2026-12-11T20:00:00Z'), 'Asia/Kolkata')).toBe('2026-12-12');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(monthStart('2026-03-15', 2)).toBe('2026-01-01');
  });

  it('counts real time between heartbeats, capped, and ignores long gaps', () => {
    const now = new Date('2026-12-12T10:00:00Z');
    expect(creditSeconds(null, now)).toBe(0);
    expect(creditSeconds(new Date(now - 45_000), now)).toBe(45);
    expect(creditSeconds(new Date(now - 100_000), now)).toBe(60);
    expect(creditSeconds(new Date(now - 10 * 60_000), now)).toBe(0);
  });

  it('marks days with an hour or more as consistent and counts streaks', () => {
    const hour = 3600;
    const days = [
      { day: '2026-11-28', seconds: 2 * hour },
      { day: '2026-11-29', seconds: hour },
      { day: '2026-12-09', seconds: hour + 60 },
      { day: '2026-12-10', seconds: 59 * 60 }, // 59 minutes: active, not consistent
      { day: '2026-12-11', seconds: hour },
      { day: '2026-12-12', seconds: 90 * 60 },
    ];
    const c = buildConsistency(days, { today: '2026-12-12', months: 2 });
    expect(c.calendar[0].day).toBe('2026-11-01');
    expect(c.calendar.at(-1)).toMatchObject({ day: '2026-12-12', minutes: 90, consistent: true });
    expect(c.months).toEqual([
      { month: '2026-11', minutes: 180, activeDays: 2, consistentDays: 2 },
      { month: '2026-12', minutes: 61 + 59 + 60 + 90, activeDays: 4, consistentDays: 3 },
    ]);
    expect(c.streak).toEqual({ current: 2, longest: 2 });
    expect(c.totals).toMatchObject({ consistentDays: 5, activeDays: 6, todayMinutes: 90 });
  });

  it('keeps yesterday’s streak alive while today is still in progress', () => {
    const c = buildConsistency([{ day: '2026-12-11', seconds: 3600 }], { today: '2026-12-12', months: 1 });
    expect(c.streak.current).toBe(1);
  });
});
