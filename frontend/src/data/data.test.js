import { expect, it } from 'vitest';
import { QUIZ_BANK } from './questions.js';
import { NOTES } from './study.js';

const questions = Object.entries(QUIZ_BANK).flatMap(([topic, list]) => list.map(q => ({ ...q, topic })));

it('every question concept has a study note', () => {
  const concepts = new Set(NOTES.map(n => n.concept));
  expect(questions.map(q => q.tag).filter(tag => !concepts.has(tag))).toEqual([]);
});

it('every question has an answer that exists', () => {
  const broken = questions.filter(q => !(q.type === 'bug' ? q.tokens : q.options)[q.answer]?.trim());
  expect(broken).toEqual([]);
});
