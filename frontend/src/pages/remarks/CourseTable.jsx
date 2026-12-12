import { Link } from 'react-router-dom';
import { LevelBadge } from '../../components/Status.jsx';
import { clock, shortDate } from '../../lib/utils.js';

/* Every registered course: register ID, best marks and time, attempts,
   completion level and rank. "Ranking" opens that course's leaderboard. */
export default function CourseTable({ courses, selected, onRank }) {
  return (
    <section className="panel-box" aria-labelledby="courses-table-title">
      <div className="box-head">
        <p className="label" id="courses-table-title">Your courses</p>
        <p className="box-sub">completion = 70% reading + 30% passing the quiz (60% or more)</p>
      </div>
      <div className="table-wrap">
        <table className="course-table">
          <thead>
            <tr>
              <th scope="col">Course</th>
              <th scope="col">Register ID</th>
              <th scope="col" className="num">Best marks</th>
              <th scope="col" className="num">Time</th>
              <th scope="col" className="num">Attempts</th>
              <th scope="col">Completion</th>
              <th scope="col">Rank</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(row => (
              <tr key={row.course.slug} className={row.course.slug === selected ? 'is-selected' : undefined}>
                <th scope="row">
                  <span className="ct-title">{row.course.title}</span>
                  <span className="ct-sub">{row.course.department} · registered {shortDate(row.registeredAt)}</span>
                </th>
                <td><code className="ct-reg">{row.registerId}</code></td>
                <td className="num">
                  {row.best ? <><b>{row.best.marks}/{row.best.totalMarks}</b> <span className="ct-sub">{row.best.percentage}%</span></> : <span className="ct-sub">–</span>}
                </td>
                <td className="num">{row.best ? clock(row.best.timeTakenSec) : <span className="ct-sub">–</span>}</td>
                <td className="num">{row.attempts}</td>
                <td>
                  <span className="ct-completion">
                    <span className="ct-bar" aria-hidden="true"><i style={{ width: `${row.completion}%` }} /></span>
                    <span className="ct-pct">{row.completion}%</span>
                  </span>
                  <LevelBadge level={row.level} />
                  <span className="ct-sub ct-read">{row.materialsDone}/{row.materialsTotal} read</span>
                </td>
                <td>
                  {row.rank ? (
                    <button type="button" className="ct-rank" onClick={() => onRank(row.course.slug)} aria-label={`Ranking for ${row.course.title}: rank ${row.rank.rank} of ${row.rank.total}`}>
                      <b>#{row.rank.rank}</b> <span>/ {row.rank.total}</span>
                      <small>Top {row.rank.percentile}%</small>
                    </button>
                  ) : (
                    <Link className="ct-take" to={`/quiz?course=${row.course.slug}`}>Take quiz →</Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
