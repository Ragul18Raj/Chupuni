import { describe, expect, it } from 'vitest';
import { createRound, historyEntry, initialQuiz, quizReducer, summarise, TIMED_OUT } from './quizRound.js';

const question = (id, type = 'mcq') => ({ id, type, topic: 'css', tag: 'Grid', answer: 1, order: [0, 1, 2, 3] });
const pool = [question('a'), question('b'), question('c', 'bug'), question('d')];
const start = (config = {}) =>
  quizReducer({ ...initialQuiz, config: { topic: 'css', length: 5, timer: true, ...config } }, { type: 'start', pool });
const run = (state, ...actions) => actions.reduce(quizReducer, state);
const right = { type: 'answer', choice: 1, secs: 0 };
const wrong = { type: 'answer', choice: 0, secs: 5 };
const next = { type: 'next' };

describe('a quiz round', () => {
  it('takes the asked number of questions and keeps the rest for Swap', () => {
    const round = createRound(pool, { topic: 'css', length: 3, timer: true });
    expect(round.questions).toHaveLength(3);
    expect(round.spares).toHaveLength(1);
  });

  it('gives 100 points, plus speed, plus streak', () => {
    const first = run(start(), right);
    expect(first.round.points).toBe(150); // 100 + 50 for an instant answer
    expect(run(first, next, right).round.points).toBe(150 + 160); // + 10 for two in a row
  });

  it('gives no speed bonus with the timer off', () => {
    expect(run(start({ timer: false }), right).round.points).toBe(100);
  });

  it('ends the streak on a wrong answer but remembers the best one', () => {
    const { round } = run(start(), right, next, right, next, wrong);
    expect(round).toMatchObject({ streak: 0, bestStreak: 2 });
  });

  it('counts running out of time as wrong', () => {
    expect(run(start(), { type: 'answer', choice: TIMED_OUT, secs: 25 }).round.answer.right).toBe(false);
  });

  it('accepts only one answer per question, and none while paused', () => {
    expect(run(start(), wrong, right).round.results).toHaveLength(1);
    expect(run(start(), { type: 'pause' }, right).round.results).toHaveLength(0);
  });

  it('allows each lifeline once, and no 50/50 on a bug question', () => {
    const fifty = { type: 'fifty', removed: [0, 2] };
    expect(run(start(), fifty, next).round.removed).toEqual([0, 2]);
    expect(run(start(), right, next, right, next, fifty).round.fiftyUsed).toBe(false);

    const swapped = run(start({ length: 2 }), { type: 'swap' });
    expect(swapped.round.questions[0].id).toBe('d');
    expect(run(swapped, { type: 'swap' })).toBe(swapped);
  });

  it('finishes after the last question and saves a correct summary', () => {
    const end = run(start({ length: 2 }), right, next, wrong, next);
    expect(end.screen).toBe('result');
    expect(summarise(end.round)).toMatchObject({ total: 2, score: 1, pct: 50, avgTime: 2.5 });
    expect(historyEntry(end.round)).toMatchObject({
      topic: 'css', total: 2, score: 1, bestStreak: 1,
      answers: [{ tag: 'Grid', right: true }, { tag: 'Grid', right: false }],
    });
  });
});
