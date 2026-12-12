/* Turns saved quiz rounds into the numbers on the report card. */
import { percent } from './utils.js';

export const TOPIC_NAME = { html: 'HTML', css: 'CSS', js: 'JavaScript', mix: 'Mixed' };

export const roundPercent = run => percent(run.score, run.total);

export const bestScore = runs => (runs.length ? Math.max(...runs.map(roundPercent)) : null);

export function gradeFor(avg) {
  if (avg >= 90) return 'A+';
  if (avg >= 80) return 'A';
  if (avg >= 70) return 'B+';
  if (avg >= 60) return 'B';
  if (avg >= 50) return 'C';
  return 'D';
}

/* { Flexbox: 3, Forms: 1 }: how often each concept was missed */
export function countMisses(history) {
  const misses = {};
  history.flatMap(run => run.answers ?? []).filter(a => !a.right)
    .forEach(a => { misses[a.tag] = (misses[a.tag] ?? 0) + 1; });
  return misses;
}

export function buildReport(history) {
  const scores = history.map(roundPercent);
  const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const answers = history.flatMap(run => run.answers ?? []);

  const topics = ['html', 'css', 'js'].map(id => {
    const list = answers.filter(a => a.topic === id);
    const right = list.filter(a => a.right).length;
    return { id, name: TOPIC_NAME[id], right, total: list.length, pct: percent(right, list.length) };
  });
  const spots = Object.entries(countMisses(history))
    .map(([tag, count]) => ({ tag, count, topic: answers.find(a => a.tag === tag).topic }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    avg,
    topics,
    spots,
    grade: gradeFor(avg),
    best: Math.max(...scores),
    bestStreak: Math.max(...history.map(run => run.bestStreak ?? 0)),
    answered: history.reduce((sum, run) => sum + run.total, 0),
    note: trainerNote(history, { avg, topics, spots }),
  };
}

/* The trainer's note: up to three sentences written from the numbers */
function trainerNote(history, { avg, topics, spots }) {
  const lines = [];
  const tried = topics.filter(t => t.total >= 3).sort((a, b) => b.pct - a.pct);
  const untried = topics.filter(t => t.total === 0).map(t => t.name);

  if (history.length === 1) lines.push('First round in the books.');

  if (avg >= 85) lines.push("Honestly? You're placement-ready on this stuff.");
  else if (tried.length) lines.push(`Strongest in ${tried[0].name} (${tried[0].pct}%).`);

  if (tried.length > 1) {
    const low = tried.at(-1);
    if (low.pct < 70) {
      const weak = spots.find(s => s.topic === low.id);
      lines.push(`${low.name} needs another pass (${low.pct}%)${weak ? ` — start with ${weak.tag}.` : '.'}`);
    }
  } else if (spots.length && avg < 85) {
    const { tag, count } = spots[0];
    lines.push(`Look again at ${tag} — it tripped you up ${count} time${count > 1 ? 's' : ''}.`);
  }

  if (history.length >= 2) {
    const change = roundPercent(history.at(-1)) - roundPercent(history.at(-2));
    if (change >= 10) lines.push(`Last round was up ${change} points. Keep that going.`);
    else if (change <= -10) lines.push('Dipped a bit last round — it happens. Review the misses and run it back.');
  }

  if (untried.length && untried.length < 3) lines.push(`You haven't touched ${untried.join(' or ')} yet.`);
  if (lines.length < 2) lines.push('Short, regular rounds beat one long cram session.');
  return lines.slice(0, 3).join(' ');
}
