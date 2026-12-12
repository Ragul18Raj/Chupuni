/* The rules of a quiz round, with no React and no timers in here.
   quizReducer takes the current state and an action and returns the next
   state, so every rule can be tested on its own (see quizRound.test.js). */

export const SECONDS = 25;       // per question when the timer is on
export const TIMED_OUT = -1;     // "choice" when the clock ran out

export const initialQuiz = {
  screen: 'setup',               // 'setup' | 'play' | 'result'
  config: { topic: 'html', length: 10, timer: true },
  round: null,
};

const freshQuestion = { answer: null, removed: [] };

export function createRound(pool, { topic, length, timer }) {
  const count = length === 'all' ? pool.length : Math.min(length, pool.length);
  return {
    topic,
    timer,
    questions: pool.slice(0, count),
    spares: pool.slice(count),   // used by the Swap lifeline
    index: 0,
    results: [],
    points: 0,
    streak: 0,
    bestStreak: 0,
    fiftyUsed: false,
    swapUsed: false,
    paused: false,
    ...freshQuestion,
  };
}

export const currentQuestion = round => round.questions[round.index];
export const canUseFifty = round =>
  !round.fiftyUsed && !round.answer && currentQuestion(round).type !== 'bug';
export const canUseSwap = round =>
  !round.swapUsed && !round.answer && round.spares.length > 0;

/* 100 for being right, up to 50 for speed, up to 50 for a streak */
export function pointsFor({ secondsLeft, streak }) {
  return 100 + Math.round((50 * secondsLeft) / SECONDS) + Math.min(streak - 1, 5) * 10;
}

function answerQuestion(round, { choice, secs }) {
  if (round.answer || round.paused) return round;
  const question = currentQuestion(round);
  const right = choice === question.answer;
  const streak = right ? round.streak + 1 : 0;
  const secondsLeft = round.timer ? Math.max(0, SECONDS - secs) : 0;
  const gained = right ? pointsFor({ secondsLeft, streak }) : 0;
  const answer = { question, choice, right, secs, gained };
  return {
    ...round,
    answer,
    results: [...round.results, answer],
    streak,
    bestStreak: Math.max(round.bestStreak, streak),
    points: round.points + gained,
  };
}

export function quizReducer(state, action) {
  const { round } = state;
  const withRound = next => (next === round ? state : { ...state, round: next });

  switch (action.type) {
    case 'configure':
      return { ...state, config: { ...state.config, ...action.change } };
    case 'start':
      return { ...state, screen: 'play', round: createRound(action.pool, state.config) };
    case 'answer':
      return withRound(answerQuestion(round, action));
    case 'fifty':
      if (!canUseFifty(round)) return state;
      return withRound({ ...round, fiftyUsed: true, removed: action.removed });
    case 'swap': {
      if (!canUseSwap(round)) return state;
      const questions = [...round.questions];
      questions[round.index] = round.spares.at(-1);
      return withRound({
        ...round, ...freshQuestion, questions, spares: round.spares.slice(0, -1), swapUsed: true,
      });
    }
    case 'next':
      if (!round.answer) return state;
      if (round.index === round.questions.length - 1) return { ...state, screen: 'result' };
      return withRound({ ...round, ...freshQuestion, index: round.index + 1 });
    case 'pause':
      return withRound({ ...round, paused: true });
    case 'resume':
      return withRound({ ...round, paused: false });
    case 'setup':
      return { ...state, screen: 'setup' };
    default:
      throw new Error(`Unknown quiz action: ${action.type}`);
  }
}

export function summarise(round) {
  const total = round.questions.length;
  const score = round.results.filter(r => r.right).length;
  return {
    total,
    score,
    pct: Math.round((score / total) * 100),
    avgTime: round.results.reduce((sum, r) => sum + r.secs, 0) / total,
    lifelines: Number(round.fiftyUsed) + Number(round.swapUsed),
  };
}

/* What is saved for the Remarks page. Same shape as the old site used. */
export function historyEntry(round) {
  const { total, score, avgTime } = summarise(round);
  return {
    date: new Date().toISOString(),
    topic: round.topic,
    total,
    score,
    points: round.points,
    bestStreak: round.bestStreak,
    avgTime: Math.round(avgTime * 10) / 10,
    timer: round.timer,
    answers: round.results.map(({ question: q, right }) => ({
      topic: q.topic, tag: q.tag, type: q.type, right,
    })),
  };
}
