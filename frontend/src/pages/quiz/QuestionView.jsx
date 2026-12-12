import { useEffect, useEffectEvent, useRef, useState } from 'react';
import Code from '../../components/Code.jsx';
import { useKeydown } from '../../hooks/useKeydown.js';
import { useNow } from '../../hooks/useNow.js';
import Hud from './Hud.jsx';
import Options from './Options.jsx';

const pickOne = list => list[Math.floor(Math.random() * list.length)];

/* One question at a time. The server marks each answer and sends back the
   right option and the explanation, which are shown before moving on. */
export default function QuestionView({ active, play, onAnswer, onSubmit, onCorrect }) {
  const { attempt, feedback, course } = play;
  const questions = attempt.questions;
  const [index, setIndex] = useState(() => {
    const first = questions.findIndex(q => !feedback[q.id]);
    return first === -1 ? questions.length - 1 : first;
  });
  const [sending, setSending] = useState(false);
  const [quip, setQuip] = useState('');
  const optionsRef = useRef(null);
  const nextRef = useRef(null);

  const question = questions[index];
  const answer = feedback[question.id];
  const isLast = index === questions.length - 1;

  const now = useNow(true);
  const startedAt = new Date(attempt.startedAt).getTime();
  const expiresAt = new Date(attempt.expiresAt).getTime();
  const totalSeconds = (expiresAt - startedAt) / 1000;
  const secondsLeft = Math.max(0, Math.min(totalSeconds, (expiresAt - now) / 1000));

  // At zero the server would close the attempt anyway: submit it now
  const timeUp = useEffectEvent(() => onSubmit());
  useEffect(() => { if (secondsLeft <= 0) timeUp(); }, [secondsLeft]);

  async function choose(choice, element) {
    if (answer || sending) return;
    setSending(true);
    const reply = await onAnswer(question, choice);
    setSending(false);
    if (!reply) return;
    setQuip(reply.correct ? pickOne(['Correct!', 'Nailed it.', 'Clean.', 'Yep, that’s it.']) : pickOne(['Not quite.', 'Close, but no.', 'Nope — here’s why.']));
    if (reply.correct) onCorrect(element);
  }

  function next() {
    if (!answer) return;
    if (isLast) onSubmit();
    else setIndex(index + 1);
  }

  // After answering, Enter goes straight to the next question
  useEffect(() => { if (answer) nextRef.current?.focus({ preventScroll: true }); }, [answer]);

  useKeydown(event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    const position = Math.max('1234'.indexOf(key), 'abcd'.indexOf(key));
    if (position >= 0) optionsRef.current?.children[position]?.click();
    else if (key === 'enter' && answer && event.target !== nextRef.current) { event.preventDefault(); next(); }
  }, active);

  return (
    <>
      <Hud course={course} questions={questions} feedback={feedback} index={index} secondsLeft={secondsLeft} totalSeconds={totalSeconds} />

      <article className={`card ${answer && !answer.correct ? 'shake' : 'is-in'}`} key={question.id}>
        <div className="card-top">
          <span className="type-tag">Question {index + 1}</span>
          <span className="concept-tag">{question.concept}</span>
        </div>
        <h3 className="question">{question.text}</h3>
        {question.snippet && <Code code={question.snippet} />}
        <Options ref={optionsRef} question={question} answer={answer} disabled={sending} onPick={choose} />

        <div aria-live="polite">
          {answer && (
            <div className={`feedback${answer.correct ? ' is-right' : ''}`}>
              <p className="feedback-title">{quip || (answer.correct ? 'Correct.' : 'Not quite.')}{answer.correct && ' +1 mark'}</p>
              {answer.explanation && <p className="feedback-why">{answer.explanation}</p>}
            </div>
          )}
        </div>
      </article>

      <footer className="play-foot">
        <p className="play-note">The clock runs on the server and keeps going if you close this panel.</p>
        <button className="btn btn-primary" type="button" ref={nextRef} disabled={!answer} onClick={next}>
          {isLast ? 'Finish & submit' : 'Next'} <span aria-hidden="true">{isLast ? '✓' : '→'}</span>
        </button>
      </footer>
    </>
  );
}
