import { useRef, useState } from 'react';
import { LoadError, Loading, RequireLogin } from '../../components/Status.jsx';
import { useToast } from '../../context/contexts.js';
import { useActivityHeartbeat } from '../../hooks/useActivityHeartbeat.js';
import { useApi } from '../../hooks/useApi.js';
import { useLinkedParam } from '../../hooks/useLinkedParam.js';
import { api, invalidate } from '../../lib/api.js';
import { prefersLessMotion } from '../../lib/utils.js';
import Burst from './Burst.jsx';
import QuestionView from './QuestionView.jsx';
import ResultScreen from './ResultScreen.jsx';
import SetupScreen from './SetupScreen.jsx';
import '../../styles/quiz.css';

/* Answers the server already has, as { questionId: { choice, correct } } */
const answersOf = attempt => Object.fromEntries(attempt.answers.map(a => [a.question, { choice: a.choice, correct: a.correct }]));

/* The quiz is run by the server: it picks the questions, keeps the clock,
   marks each answer and stores the attempt. This page shows one of three
   screens: choose a course, answer questions, see the result. */
function QuizContent({ active }) {
  const toast = useToast();
  const progress = useApi('/progress/me');
  const [slug, setSlug] = useState(null);
  const [play, setPlay] = useState(null);     // { course, attempt, feedback }
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [bursts, setBursts] = useState([]);
  const submitting = useRef(false);
  const pageRef = useRef(null);

  useLinkedParam('course', active, value => {
    if (play) return; // don't leave a running quiz
    setSlug(value);
    setResult(null);
  });

  useActivityHeartbeat(play?.course.slug, active);

  const rows = progress.data?.courses ?? [];
  const toTop = () => pageRef.current?.scrollIntoView({ block: 'start' });

  async function start(course) {
    setBusy(true);
    try {
      const { attempt, resumed } = await api(`/courses/${course.slug}/quiz-attempts`, { method: 'POST' });
      submitting.current = false;
      setPlay({ course, attempt, feedback: answersOf(attempt) });
      setResult(null);
      if (resumed) toast('Picked up your unfinished attempt. The clock kept running.');
      toTop();
    } catch (error) {
      toast(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function answer(question, choice) {
    try {
      const reply = await api(`/quiz-attempts/${play.attempt.id}/answers`, { method: 'POST', body: { questionId: question.id, choice } });
      setPlay(p => ({ ...p, feedback: { ...p.feedback, [question.id]: { choice, ...reply } } }));
      return reply;
    } catch (error) {
      if (error.code === 'ATTEMPT_EXPIRED' || error.code === 'ATTEMPT_CLOSED') {
        toast(error.message);
        submit();
      } else if (error.code !== 'ALREADY_ANSWERED') toast(error.message);
      return null;
    }
  }

  async function submit() {
    if (submitting.current) return;
    submitting.current = true;
    try {
      const data = await api(`/quiz-attempts/${play.attempt.id}/submit`, { method: 'POST' });
      setResult(data.result);
      setPlay(null);
      invalidate();
      toTop();
    } catch (error) {
      submitting.current = false;
      toast(error.message);
    }
  }

  function celebrate(element) {
    if (prefersLessMotion() || !element) return;
    const box = element.getBoundingClientRect();
    const id = crypto.getRandomValues(new Uint32Array(1))[0];
    setBursts(list => [...list, { id, x: box.left + box.width / 2, y: box.top + box.height / 2 }]);
    setTimeout(() => setBursts(list => list.filter(b => b.id !== id)), 1000);
  }

  let screen;
  if (play) {
    screen = (
      <section className="screen screen-play is-active" aria-label="Quiz question">
        <QuestionView active={active} play={play} onAnswer={answer} onSubmit={submit} onCorrect={celebrate} />
      </section>
    );
  } else if (result) {
    screen = (
      <ResultScreen
        result={result}
        onRetry={() => start(rows.find(r => r.course.slug === result.course.slug)?.course ?? result.course)}
        onChoose={() => { setResult(null); toTop(); }}
        onCelebrate={celebrate}
        busy={busy}
      />
    );
  } else if (progress.error && !progress.data) {
    screen = <LoadError error={progress.error} />;
  } else if (!progress.data) {
    screen = <Loading text="Loading your courses…" />;
  } else {
    screen = <SetupScreen active={active} rows={rows} slug={slug} onSelect={setSlug} onStart={start} busy={busy} />;
  }

  return (
    <div className="quiz" ref={pageRef}>
      {screen}
      <div className="burst" aria-hidden="true">
        {bursts.map(b => <Burst key={b.id} x={b.x} y={b.y} />)}
      </div>
    </div>
  );
}

export default function QuizPage({ active }) {
  return (
    <div className="quiz-page">
      <RequireLogin title="Log in to take quizzes" text="Quizzes are open for the courses you register for. Your marks and time are saved, and your best attempt is ranked against other learners.">
        <QuizContent active={active} />
      </RequireLogin>
    </div>
  );
}
