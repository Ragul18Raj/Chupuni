import { describe, expect, it } from 'vitest';
import { clock, hoursMinutes, levelClass, parseContent } from './utils.js';

describe('material text', () => {
  it('splits paragraphs and bullet lists', () => {
    const text = 'Intro line one\ncontinues here.\n\nKinds:\n- First\n- Second\n\nLast words.';
    expect(parseContent(text)).toEqual([
      { type: 'text', text: 'Intro line one continues here.' },
      { type: 'text', text: 'Kinds:' },
      { type: 'list', items: ['First', 'Second'] },
      { type: 'text', text: 'Last words.' },
    ]);
  });

  it('copes with empty text', () => expect(parseContent('')).toEqual([]));
});

describe('formatting', () => {
  it('shows quiz time as minutes and seconds', () => expect(clock(125)).toBe('2m 05s'));
  it('shows learning time in hours and minutes', () => {
    expect(hoursMinutes(40)).toBe('40m');
    expect(hoursMinutes(60)).toBe('1h');
    expect(hoursMinutes(75)).toBe('1h 15m');
  });
  it('makes a class name for a level', () => expect(levelClass('Not started')).toBe('level-not-started'));
});
