import { useEffect, useRef, useState } from 'react';
import Code from '../../components/Code.jsx';
import { TOPICS, TYPE_LABEL } from '../../data/topics.js';
import { useKeydown } from '../../hooks/useKeydown.js';
import { useStopwatch } from '../../hooks/useStopwatch.js';
import { canUseFifty, canUseSwap, currentQuestion, SECONDS, TIMED_OUT } from '../../lib/quizRound.js';
import { shuffle } from '../../lib/utils.js';
import BugCode from './BugCode.jsx';
import Hud from './Hud.jsx';
import Options from './Options.jsx';

const pickOne = list => list[Math.floor(Math.random() * list.length)];

function makeQuip({ right, choice, streak }) {
  if (right && streak >= 3) return pickOne([`${streak} in a row. Okay, show-off.`, `Streak ×${streak}. Keep cooking.`]);
  if (right) return pickOne(['Correct!', 'Nailed it.', 'Clean.', 'Yep, that’s it.']);
  if (choice === TIMED_OUT) return 'Time’s up!';
  return pickOne(['Not quite.', 'Close, but no.', 'Nope — here’s why.']);
}

/* One question: progress bar, card, feedback and lifelines */
export default function QuestionView({ active, round, dispatch, onNext, onCorrect }) {
  const question = currentQuestion(round);
  const { answer, paused } = round;
  const isBug = question.type === 'bug';
  const elapsed = useStopwatch(!answer && !paused, seconds => {
    if (round.timer && seconds >= SECONDS) choose(TIMED_OUT); // the clock ran out
  });
  const [quip, setQuip] = useState('');
  const optionsRef = useRef(null);
  const nextRef = useRef(null);

  function choose(choice, element) {
    if (answer || paused) return;
    const right = choice === question.answer;
    setQuip(makeQuip({ right, choice, streak: round.streak + 1 }));
    dispatch({ type: 'answer', choice, secs: elapsed });
    if (right) onCorrect(element);
  }

  const spendFifty = () => {
    const wrong = question.order.filter(n => n !== question.answer);
    if (canUseFifty(round)) dispatch({ type: 'fifty', removed: shuffle(wrong).slice(0, 2) });
  };
  const swap = () => dispatch({ type: 'swap' });

  // After answering, Enter goes straight to the next question
  useEffect(() => { if (answer) nextRef.current.focus({ preventScroll: true }); }, [answer]);

  useKeydown(event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (paused) {
      if (event.key === 'Enter') { event.preventDefault(); dispatch({ type: 'resume' }); }
      return;
    }
    const key = event.key.toLowerCase();
    const position = Math.max('1234'.indexOf(key), 'abcd'.indexOf(key));
    if (position >= 0 && !isBug) optionsRef.current.children[position]?.click();
    else if (key === 'f') spendFifty();
    else if (key === 's') swap();
    else if (key === 'enter' && answer && event.target !== nextRef.current) { event.preventDefault(); onNext(); }
  }, active);

  const isLast = round.index === round.questions.length - 1;

  return (
    <>
      <Hud round={round} secondsLeft={Math.max(0, SECONDS - elapsed)} />

      <article className={`card ${answer && !answer.right ? 'shake' : 'is-in'}`}>
        <div className="card-top">
          <span className="type-tag">{TYPE_LABEL[question.type]}</span>
          <span className="concept-tag">{round.topic === 'mix' && `${TOPICS[question.topic].name} · `}{question.tag}</span>
        </div>
        <h3 className="question">{question.q}</h3>
        {question.code && <Code code={question.code} />}
        {isBug
          ? <BugCode question={question} answer={answer} onPick={choose} />
          : <Options ref={optionsRef} question={question} answer={answer} removed={round.removed} onPick={choose} />}

        <div aria-live="polite">
          {answer && (
            <div className={`feedback${answer.right ? ' is-right' : ''}`}>
              <p className="feedback-title">{quip}{answer.right && ` +${answer.gained}`}</p>
              <p className="feedback-why">{question.why}</p>
            </div>
          )}
        </div>
      </article>

      <footer className="play-foot">
        <div className="lifelines">
          <button
            className={`btn btn-ghost${round.fiftyUsed ? ' is-used' : ''}`} type="button"
            disabled={!canUseFifty(round)} onClick={spendFifty}
            title={isBug && !round.fiftyUsed ? "50 / 50 doesn't work on Spot the bug" : 'Remove two wrong answers (F)'}
          >
            <span className="ll-icon" aria-hidden="true">½</span> 50 / 50
          </button>
          <button
            className={`btn btn-ghost${round.swapUsed ? ' is-used' : ''}`} type="button"
            disabled={!canUseSwap(round)} onClick={swap} title="Swap this question for a new one (S)"
          >
            <span className="ll-icon" aria-hidden="true">⇄</span> Swap
          </button>
        </div>
        <button className="btn btn-primary" type="button" ref={nextRef} disabled={!answer} onClick={onNext}>
          {isLast ? 'Finish' : 'Next'} <span aria-hidden="true">{isLast ? '✓' : '→'}</span>
        </button>
      </footer>

      {paused && (
        <div className="paused">
          <p>Paused</p>
          <span>Timer stopped while the panel was closed.</span>
          <button className="btn btn-primary" type="button" onClick={() => dispatch({ type: 'resume' })}>Resume</button>
        </div>
      )}
    </>
  );
}
