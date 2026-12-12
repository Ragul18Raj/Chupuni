import { useReducer, useRef, useState } from 'react';
import { BANK } from '../../data/topics.js';
import { useStore } from '../../hooks/useStore.js';
import { historyEntry, initialQuiz, quizReducer } from '../../lib/quizRound.js';
import { KEYS } from '../../lib/storage.js';
import { prefersLessMotion, shuffle } from '../../lib/utils.js';
import Burst from './Burst.jsx';
import QuestionView from './QuestionView.jsx';
import ResultScreen from './ResultScreen.jsx';
import SetupScreen from './SetupScreen.jsx';
import '../../styles/quiz.css';

const MAX_SAVED = 60;

/* Holds the quiz state and shows one of three screens.
   The rules themselves are in lib/quizRound.js. */
export default function QuizPage({ active }) {
  const [state, dispatch] = useReducer(quizReducer, initialQuiz);
  const [, setHistory] = useStore(KEYS.history);
  const [bursts, setBursts] = useState([]);
  const pageRef = useRef(null);
  const { screen, config, round } = state;

  // The panel was closed in the middle of a question: stop the clock
  if (!active && screen === 'play' && !round.answer && !round.paused) dispatch({ type: 'pause' });

  const toTop = () => pageRef.current.scrollIntoView({ block: 'start' });

  function start() {
    // Shuffle the questions, and the order of the answers inside each one
    const pool = shuffle(BANK[config.topic]).map(q => ({ ...q, order: shuffle((q.options ?? []).map((_, n) => n)) }));
    dispatch({ type: 'start', pool });
    toTop();
  }

  function next() {
    if (!round.answer) return;
    if (round.index === round.questions.length - 1) {
      setHistory(list => [...list, historyEntry(round)].slice(-MAX_SAVED));
      toTop();
    }
    dispatch({ type: 'next' });
  }

  function celebrate(element) {
    if (prefersLessMotion()) return;
    const box = element.getBoundingClientRect();
    const id = crypto.getRandomValues(new Uint32Array(1))[0];
    setBursts(list => [...list, { id, x: box.left + box.width / 2, y: box.top + box.height / 2 }]);
    setTimeout(() => setBursts(list => list.filter(b => b.id !== id)), 1000);
  }

  return (
    <div className="quiz-page" ref={pageRef}>
      <div className="quiz">
        {screen === 'setup' && (
          <SetupScreen active={active} config={config} onChange={change => dispatch({ type: 'configure', change })} onStart={start} />
        )}
        {screen === 'play' && (
          <section className="screen screen-play is-active" aria-label="Quiz question">
            <QuestionView
              key={`${round.index}-${round.questions[round.index].id}`} // a new question starts with a fresh clock
              active={active} round={round} dispatch={dispatch} onNext={next} onCorrect={celebrate}
            />
          </section>
        )}
        {screen === 'result' && (
          <ResultScreen round={round} onRetry={start} onNewTopic={() => { dispatch({ type: 'setup' }); toTop(); }} onCelebrate={celebrate} />
        )}
      </div>
      <div className="burst" aria-hidden="true">
        {bursts.map(b => <Burst key={b.id} x={b.x} y={b.y} />)}
      </div>
    </div>
  );
}
