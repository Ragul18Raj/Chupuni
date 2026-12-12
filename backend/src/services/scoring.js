/* The rules for marks, best attempts, completion level, grade and rank.
   Plain functions with no database access, so they are easy to test. */

export const PASS_PERCENT = 60;
export const SECONDS_PER_QUESTION = 30;
export const GRACE_SECONDS = 15;
export const QUESTIONS_PER_QUIZ = 10;

export const percentage = (marks, total) => (total ? Math.round((marks / total) * 100) : 0);

/* Seconds a whole attempt may take: 30 s a question plus a little grace */
export const timeLimitSec = questionCount => questionCount * SECONDS_PER_QUESTION + GRACE_SECONDS;

/* Is attempt a better than attempt b? Higher percentage wins; on a tie the
   faster one wins; if that ties too, the earlier one keeps its place. */
export function isBetter(a, b) {
  if (!b) return true;
  if (a.percentage !== b.percentage) return a.percentage > b.percentage;
  if (a.timeTakenSec !== b.timeTakenSec) return a.timeTakenSec < b.timeTakenSec;
  return new Date(a.submittedAt) < new Date(b.submittedAt);
}

export function bestOf(attempts) {
  return attempts.reduce((best, a) => (isBetter(a, best) ? a : best), null);
}

/* 70% of a course is reading its materials, 30% is passing its quiz */
export function completionPercent({ materialsDone, materialsTotal, quizPassed }) {
  const reading = materialsTotal ? Math.round((Math.min(materialsDone, materialsTotal) / materialsTotal) * 70) : 0;
  return reading + (quizPassed ? 30 : 0);
}

export const COMPLETION_LEVELS = ['Not started', 'Beginner', 'Intermediate', 'Advanced', 'Completed'];

export function levelFor(completion) {
  if (completion <= 0) return 'Not started';
  if (completion < 40) return 'Beginner';
  if (completion < 70) return 'Intermediate';
  if (completion < 100) return 'Advanced';
  return 'Completed';
}

export function gradeFor(avg) {
  if (avg >= 90) return 'A+';
  if (avg >= 80) return 'A';
  if (avg >= 70) return 'B+';
  if (avg >= 60) return 'B';
  if (avg >= 50) return 'C';
  return 'D';
}

/* Ranks learners on one course from each learner's best attempt.
   entries: [{ user, percentage, timeTakenSec, submittedAt, … }], one per learner.
   Learners with the same percentage AND the same time share a rank, and the
   next rank skips ahead ("1, 2, 2, 4"), the usual way leaderboards count. */
export function rankEntries(entries) {
  const sorted = [...entries].sort((a, b) => (isBetter(a, b) ? -1 : isBetter(b, a) ? 1 : 0));
  let rank = 0;
  return sorted.map((entry, n) => {
    const prev = sorted[n - 1];
    const tied = prev && prev.percentage === entry.percentage && prev.timeTakenSec === entry.timeTakenSec;
    if (!tied) rank = n + 1;
    return { ...entry, rank };
  });
}

/* "Top 20%": the share of ranked learners at or below this rank */
export function percentile(rank, total) {
  if (!total) return null;
  return Math.max(1, Math.round((rank / total) * 100));
}
