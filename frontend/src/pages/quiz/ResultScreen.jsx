import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { useApi } from '../../hooks/useApi.js';
import { useCountUp } from '../../hooks/useCountUp.js';
import { clock } from '../../lib/utils.js';
import ReviewItem from './ReviewItem.jsx';

const RING = 2 * Math.PI * 52; // length of the score circle
const VERDICTS = [
  { min: 90, title: ['Top of the', 'class.'], eyebrow: '> passed — outstanding' },
  { min: 75, title: ['Nicely', 'done.'], eyebrow: '> passed' },
  { min: 60, title: ['You', 'passed.'], eyebrow: '> passed — just' },
  { min: 30, title: ['Not there', 'yet.'], eyebrow: '> below the 60% pass mark' },
  { min: 0, title: ['Back to the', 'notes.'], eyebrow: '> below the 60% pass mark' },
];
const FILTERS = [{ value: 'all', label: 'All' }, { value: 'wrong', label: 'Missed' }, { value: 'right', label: 'Correct' }];

export default function ResultScreen({ result, onRetry, onChoose, onCelebrate, busy }) {
  const shownPct = useCountUp(result.percentage);
  const [filter, setFilter] = useState('all');
  const ringRef = useRef(null);
  const verdict = VERDICTS.find(v => result.percentage >= v.min);
  const board = useApi(`/courses/${result.course.slug}/leaderboard`);
  const me = board.data?.me;

  const celebrate = useEffectEvent(() => onCelebrate(ringRef.current));
  useEffect(() => {
    if (result.percentage < 75) return;
    const id = setTimeout(() => celebrate(), 900);
    return () => clearTimeout(id);
  }, [result.percentage]);

  const stats = [
    { value: `${result.marks}/${result.totalMarks}`, name: 'Marks' },
    { value: clock(result.timeTakenSec), name: 'Time taken' },
    { value: result.totalMarks - result.marks, name: 'Missed' },
    { value: me ? `#${me.rank}` : '–', name: me ? `Rank of ${board.data.totalRanked}` : 'Rank', lime: true },
    { value: me ? `Top ${me.percentile}%` : '–', name: 'Percentile' },
    { value: me ? `${me.percentage}%` : '–', name: 'Your best' },
  ];
  const reviewed = result.review
    .map((item, n) => ({ ...item, number: n + 1 }))
    .filter(r => filter === 'all' || r.correct === (filter === 'right'));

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
          <p className="eyebrow">{verdict.eyebrow}</p>
          <h2 id="result-title">{verdict.title[0]} <span className="hl">{verdict.title[1]}</span></h2>
          <p className="lead">
            {result.marks} of {result.totalMarks} marks in {result.course.title}, in {clock(result.timeTakenSec)}.
            Saved under register ID <code className="result-reg">{result.registerId}</code>.
          </p>
          <div className="result-actions">
            <button className="btn btn-primary" type="button" disabled={busy} onClick={onRetry}>Try again <span aria-hidden="true">↻</span></button>
            <button className="btn btn-ghost" type="button" onClick={onChoose}>Another course</button>
            <Link className="btn btn-ghost" to={`/remarks?course=${result.course.slug}`}>Ranking &amp; remarks <span aria-hidden="true">→</span></Link>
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
          {reviewed.map(r => <ReviewItem key={r.id} item={r} courseSlug={result.course.slug} />)}
        </ol>
        {reviewed.length === 0 && <p className="lead">Nothing here this time.</p>}
      </div>
    </section>
  );
}
