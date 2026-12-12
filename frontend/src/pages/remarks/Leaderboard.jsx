import { Link } from 'react-router-dom';
import { LoadError, Loading } from '../../components/Status.jsx';
import { useApi } from '../../hooks/useApi.js';
import { clock } from '../../lib/utils.js';

function Row({ entry }) {
  return (
    <tr className={entry.isMe ? 'is-me' : undefined}>
      <td className="lb-rank">{entry.rank <= 3 ? <span className={`lb-medal m${entry.rank}`}>{entry.rank}</span> : entry.rank}</td>
      <th scope="row">
        <span className="ct-title">{entry.name || entry.username}{entry.isMe && <span className="lb-you">you</span>}</span>
        <span className="ct-sub">@{entry.username}</span>
      </th>
      <td className="num"><b>{entry.marks}/{entry.totalMarks}</b></td>
      <td className="num">{entry.percentage}%</td>
      <td className="num">{clock(entry.timeTakenSec)}</td>
      <td className="num">{entry.attempts}</td>
    </tr>
  );
}

/* The ranking for one course. Each learner's best attempt counts: higher
   percentage first, then less time, then whoever got there first. */
export default function Leaderboard({ ref, courses, slug, onSelect }) {
  const board = useApi(slug ? `/courses/${slug}/leaderboard` : null);
  const data = board.data;
  const me = data?.me;
  const meInTop = data?.top.some(e => e.isMe);

  return (
    <section className="panel-box leaderboard" ref={ref} aria-labelledby="lb-title">
      <div className="box-head">
        <p className="label" id="lb-title">Course ranking</p>
        <label className="lb-select">
          <span className="visually-hidden">Course</span>
          <select value={slug ?? ''} onChange={event => onSelect(event.target.value)}>
            {courses.map(c => <option key={c.course.slug} value={c.course.slug}>{c.course.title}</option>)}
          </select>
        </label>
      </div>

      {board.error && <LoadError error={board.error} />}
      {board.loading && !data && <Loading text="Loading the ranking…" />}
      {data && (
        <>
          <div className="lb-hero">
            {me ? (
              <>
                <p className="lb-big">#{me.rank}<small> of {data.totalRanked}</small></p>
                <div>
                  <p className="lb-top">Top {me.percentile}%</p>
                  <p className="box-sub">Your best: {me.marks}/{me.totalMarks} ({me.percentage}%) in {clock(me.timeTakenSec)} · {me.attempts} {me.attempts === 1 ? 'attempt' : 'attempts'}</p>
                </div>
              </>
            ) : (
              <div>
                <p className="lb-top">Not ranked yet</p>
                <p className="box-sub">Submit one quiz attempt on {data.course.title} to get your rank. <Link to={`/quiz?course=${data.course.slug}`}>Take the quiz →</Link></p>
              </div>
            )}
          </div>

          {data.top.length > 0 ? (
            <div className="table-wrap">
              <table className="course-table lb-table">
                <caption className="visually-hidden">Top {data.top.length} learners in {data.course.title}</caption>
                <thead>
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">Learner</th>
                    <th scope="col" className="num">Marks</th>
                    <th scope="col" className="num">Score</th>
                    <th scope="col" className="num">Time</th>
                    <th scope="col" className="num">Attempts</th>
                  </tr>
                </thead>
                <tbody>
                  {data.top.map(entry => <Row key={entry.username} entry={entry} />)}
                  {me && !meInTop && (
                    <>
                      <tr className="lb-gap" aria-hidden="true"><td colSpan="6">⋯</td></tr>
                      <Row entry={me} />
                    </>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="spots-none">Nobody has taken this quiz yet. Be the first on the board.</p>
          )}
          <p className="box-sub lb-rule">Best attempt per learner · higher score first, then less time · equal score and time share a rank.</p>
        </>
      )}
    </section>
  );
}
