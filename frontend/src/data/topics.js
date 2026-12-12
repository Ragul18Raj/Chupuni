import { QUIZ_BANK } from './questions.js';

export const TOPICS = {
  html: { name: 'HTML', glyph: '</>' },
  css: { name: 'CSS', glyph: '{ }' },
  js: { name: 'JavaScript', glyph: '()=>' },
  mix: { name: 'Mixed bag', glyph: '✱' },
};

export const TYPE_LABEL = { mcq: 'Pick it', output: 'Predict it', bug: 'Spot the bug' };

// Every question remembers its topic, so a mixed round knows where it came from
export const BANK = Object.fromEntries(
  Object.entries(QUIZ_BANK).map(([topic, list]) => [
    topic,
    list.map((q, n) => ({ ...q, topic, id: `${topic}-${n}` })),
  ]),
);
BANK.mix = [...BANK.html, ...BANK.css, ...BANK.js];
