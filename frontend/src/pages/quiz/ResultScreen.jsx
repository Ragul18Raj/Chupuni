import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { TOPICS } from '../../data/topics.js';
import { useCountUp } from '../../hooks/useCountUp.js';
import { summarise } from '../../lib/quizRound.js';
import ReviewItem from './ReviewItem.jsx';

const RING = 2 * Math.PI * 52; // length of the score circle
const RANKS = [
  { min: 90, title: ['Senior dev', 'energy.'], eyebrow: '> exit code 0 — flawless' },
  { min: 75, title: ['Ship', 'it.'], eyebrow: '> build passed' },
  { min: 50, title: ['Works on my', 'machine.'], eyebrow: '> build passed, with warnings' },
  { min: 25, title: ['Needs a', 'refactor.'], eyebrow: '> 3 tests failing' },
  { min: 0, title: ['404: score', 'not found.'], eyebrow: '> exit code 1 — try again' },
];
const FILTERS = [{ value: 'all', label: 'All' }, { value: 'wrong', label: 'Missed' }, { value: 'right', label: 'Nailed' }];

export default function ResultScreen({ round, onRetry, onNewTopic, onCelebrate }) {
  const { total, score, pct, avgTime, lifelines } = summarise(round);
  const shownPct = useCountUp(pct);
  const [filter, setFilter] = useState('all');
  const ringRef = useRef(null);
  const rank = RANKS.find(r => pct >= r.min);

  const celebrate = useEffectEvent(() => onCelebrate(ringRef.current));
  useEffect(() => {
    if (pct < 75) return;
    const id = setTimeout(() => celebrate(), 900);
    return () => clearTimeout(id);
  }, [pct]);

  const stats = [
    { value: score, name: 'Correct' },
    { value: total - score, name: 'Missed' },
    { value: round.points, name: 'Points', lime: true },
    { value: round.bestStreak, name: 'Best streak' },
    { value: `${avgTime.toFixed(1)}s`, name: 'Avg time' },
    { value: `${lifelines}/2`, name: 'Lifelines' },
  ];
  const reviewed = round.results
    .map((result, n) => ({ ...result, number: n + 1 }))
    .filter(r => filter === 'all' || r.right === (filter === 'right'));

  return (
    <section className="screen screen-result is-active" aria-labelledby="result-title">
      <div className="result-hero">
        <div className="score-ring" ref={ringRef}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="ring-bg" cx="60" cy="60" r="52" />
            <circle className="ring-fg" cx="60" cy="60" r="52" style={{ strokeDashoffset: RING * (1 - shownPct / 100) }} />
          </svg>
          <p className="score-num"><span>{Math.round(shownPct)}</span><small>%</small></p>
        </div>
        <div className="result-text">
          <p className="eyebrow">{rank.eyebrow}</p>
          <h2 id="result-title">{rank.title[0]} <span className="hl">{rank.title[1]}</span></h2>
          <p className="lead">
            You got {score} of {total} right in {TOPICS[round.topic].name}
            {round.bestStreak > 1 && `, with a best streak of ${round.bestStreak}`}.
          </p>
          <div className="result-actions">
            <button className="btn btn-primary" type="button" onClick={onRetry}>Run it back <span aria-hidden="true">↻</span></button>
            <button className="btn btn-ghost" type="button" onClick={onNewTopic}>New topic</button>
            <Link className="btn btn-ghost" to="/remarks">See my remarks <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>

      <ul className="stat-row">
        {stats.map(s => <li key={s.name} className={`stat${s.lime ? ' is-lime' : ''}`}><b>{s.value}</b><span>{s.name}</span></li>)}
      </ul>

      <div className="review">
        <div className="review-head">
          <p className="label">Review</p>
          <ChoiceGroup className="segmented segmented-sm" aria-label="Filter review" options={FILTERS} value={filter} onChange={setFilter} />
        </div>
        <ol className="review-list">
          {reviewed.map(r => <ReviewItem key={r.number} result={r} />)}
        </ol>
        {reviewed.length === 0 && <p className="lead">Nothing here this round.</p>}
      </div>
    </section>
  );
}
