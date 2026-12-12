import { Link } from 'react-router-dom';
import { useTypewriter } from '../../hooks/useTypewriter.js';
import { hoursMinutes } from '../../lib/utils.js';

function TrainerNote({ text }) {
  const typed = useTypewriter(text);
  return (
    <blockquote className="note">
      <p className="note-label">Trainer&apos;s note</p>
      <p className="note-text">
        <span className="visually-hidden">{text}</span>
        <span aria-hidden="true">{typed}<span className="caret" /></span>
      </p>
    </blockquote>
  );
}

/* Up to three sentences written from the numbers */
export function trainerNote({ summary, courses }, consistency) {
  const lines = [];
  const tried = courses.filter(c => c.best).sort((a, b) => b.best.percentage - a.best.percentage);
  const ranked = courses.filter(c => c.rank).sort((a, b) => a.rank.rank - b.rank.rank);
  const unread = courses.filter(c => c.materialsDone < c.materialsTotal).sort((a, b) => a.completion - b.completion);

  if (!tried.length) lines.push('No quizzes yet. Finish a few study materials, then take a quiz to get your first marks and rank.');
  else {
    lines.push(`Strongest in ${tried[0].course.title} (best ${tried[0].best.percentage}%).`);
    if (ranked[0]?.rank.rank === 1) lines.push(`You are ranked #1 in ${ranked[0].course.title}. Defend it.`);
    else if (ranked[0]) lines.push(`Best rank: #${ranked[0].rank.rank} of ${ranked[0].rank.total} in ${ranked[0].course.title}.`);
    const low = tried.at(-1);
    if (tried.length > 1 && low.best.percentage < 60) lines.push(`${low.course.title} is below the pass mark (${low.best.percentage}%). Reread it and try again.`);
  }
  if (lines.length < 3 && unread[0]) lines.push(`${unread[0].course.title} has ${unread[0].materialsTotal - unread[0].materialsDone} materials left to read.`);
  if (consistency && lines.length < 3) {
    const { current } = consistency.streak;
    lines.push(current > 1
      ? `${current} consistent days in a row. Keep the streak alive today.`
      : `Aim for one hour of learning a day; ${consistency.totals.todayMinutes} minutes so far today.`);
  }
  if (summary.enrolled === 0) return 'Register for a course to start. Everything on this page fills in as you learn.';
  return lines.slice(0, 3).join(' ');
}

export default function ReportCard({ progress, consistency }) {
  const { summary } = progress;
  const grade = summary.grade ?? '–';
  const kpis = [
    { value: summary.enrolled, name: 'Courses enrolled' },
    { value: summary.completed, name: 'Completed' },
    { value: summary.attempts, name: 'Quiz attempts' },
    { value: summary.averageBest == null ? '–' : `${summary.averageBest}%`, name: 'Average best', lime: true },
    { value: consistency ? hoursMinutes(consistency.totals.minutes) : '–', name: 'Learning time · 12 mo' },
  ];
  const note = trainerNote(progress, consistency);

  return (
    <section className="report" aria-labelledby="report-title">
      <div className="report-head">
        <div>
          <p className="eyebrow">&gt; progress.log</p>
          <h2 id="report-title">Your report <span className="hl">card.</span></h2>
          <p className="lead">Marks, completion, course rankings and learning consistency, all saved on the server.</p>
        </div>
        <div
          key={grade} className={`stamp ${summary.grade ? 'is-stamped' : 'is-empty'}`}
          role="img" aria-label={`Overall grade: ${summary.grade ?? 'none yet'}`}
        >
          <span className="stamp-grade">{grade}</span>
          <span className="stamp-text">overall</span>
        </div>
      </div>

      {summary.enrolled === 0 ? (
        <div className="empty">
          <p className="empty-big">Nothing to grade yet.</p>
          <p>Register for a course, read its materials and take its quiz. This page fills itself in.</p>
          <Link className="btn btn-primary" to="/courses">Browse courses <span aria-hidden="true">&rarr;</span></Link>
        </div>
      ) : (
        <div className="report-body">
          <TrainerNote key={note} text={note} />
          <ul className="kpis">
            {kpis.map(k => <li key={k.name} className={`kpi${k.lime ? ' is-lime' : ''}`}><b>{k.value}</b><span>{k.name}</span></li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
