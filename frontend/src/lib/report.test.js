import { describe, expect, it } from 'vitest';
import { bestScore, buildReport, countMisses, gradeFor } from './report.js';

const run = (topic, results, extra) => ({
  topic, total: results.length, score: results.filter(Boolean).length,
  answers: results.map(right => ({ topic, tag: topic === 'css' ? 'Grid' : 'Forms', right })), ...extra,
});

describe('the report card', () => {
  const history = [run('html', [1, 1, 1, 1], { bestStreak: 4 }), run('css', [1, 0, 0, 0], { bestStreak: 1 })];

  it('adds up scores, topics and weak spots', () => {
    const report = buildReport(history);
    expect(report).toMatchObject({ avg: 63, best: 100, bestStreak: 4, answered: 8, grade: 'B' });
    expect(report.topics.map(t => [t.id, t.pct, t.total])).toEqual([['html', 100, 4], ['css', 25, 4], ['js', 0, 0]]);
    expect(report.spots).toEqual([{ tag: 'Grid', count: 3, topic: 'css' }]);
  });

  it('writes a note that names the strong and the weak topic', () => {
    const { note } = buildReport(history);
    expect(note).toContain('Strongest in HTML (100%).');
    expect(note).toContain('CSS needs another pass (25%) — start with Grid.');
  });

  it('copes with old rounds that have no answer list', () => {
    expect(buildReport([{ topic: 'js', total: 5, score: 3 }])).toMatchObject({ avg: 60, spots: [], bestStreak: 0 });
    expect(countMisses([{ topic: 'js' }])).toEqual({});
  });

  it('has no best score before the first round', () => expect(bestScore([])).toBeNull());

  it('turns averages into grades', () => {
    expect([95, 80, 79, 60, 50, 49].map(gradeFor)).toEqual(['A+', 'A', 'B+', 'B', 'C', 'D']);
  });
});
