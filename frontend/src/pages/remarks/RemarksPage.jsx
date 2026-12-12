import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LoadError, Loading, RequireLogin } from '../../components/Status.jsx';
import { useApi } from '../../hooks/useApi.js';
import { useLinkedParam } from '../../hooks/useLinkedParam.js';
import ComposeForm from './ComposeForm.jsx';
import ConsistencyChart from './ConsistencyChart.jsx';
import CourseTable from './CourseTable.jsx';
import Leaderboard from './Leaderboard.jsx';
import ReportCard from './ReportCard.jsx';
import ScoreTrail from './ScoreTrail.jsx';
import Wall from './Wall.jsx';
import '../../styles/remarks.css';

/* The concepts answered wrongly most often, each linking to its material */
function WeakSpots({ spots }) {
  if (!spots.length) return <p className="spots-none">No weak spots yet. Concepts you miss in quizzes show up here.</p>;
  return (
    <div className="spots">
      {spots.map(s => (
        <Link
          key={`${s.course.slug}-${s.concept}`} className="spot"
          to={`/study?${new URLSearchParams({ course: s.course.slug, ...(s.materialId ? { material: s.materialId } : {}) })}`}
          title={`${s.course.title}: read the material again`}
        >
          <span>{s.concept}</span><b>×{s.count}</b>
        </Link>
      ))}
    </div>
  );
}

function RemarksContent({ active }) {
  const progress = useApi('/progress/me');
  const consistency = useApi('/activity/consistency?months=12');
  const wall = useApi('/remarks');
  const [chosen, setChosen] = useState(null);
  const [newId, setNewId] = useState(null);
  const boardRef = useRef(null);
  const wallRef = useRef(null);

  // #/remarks?course=<slug> opens the ranking for that course
  useLinkedParam('course', active, slug => {
    setChosen(slug);
    setTimeout(() => boardRef.current?.scrollIntoView({ block: 'start' }), 50);
  });

  if (progress.error && !progress.data) return <LoadError error={progress.error} />;
  if (!progress.data) return <Loading text="Loading your report…" />;

  const { courses, history, weakSpots } = progress.data;
  const fallback = courses.find(c => c.rank) ?? courses[0];
  const slug = courses.some(c => c.course.slug === chosen) ? chosen : fallback?.course.slug ?? null;
  const recent = history.slice(-10);

  function showRanking(courseSlug) {
    setChosen(courseSlug);
    boardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <ReportCard progress={progress.data} consistency={consistency.data} />

      {courses.length > 0 && (
        <div className="report-stack">
          <CourseTable courses={courses} selected={slug} onRank={showRanking} />
          <Leaderboard ref={boardRef} courses={courses} slug={slug} onSelect={setChosen} />
        </div>
      )}

      {consistency.error && !consistency.data && <LoadError error={consistency.error} />}
      {consistency.data && <ConsistencyChart data={consistency.data} />}

      {courses.length > 0 && (
        <div className="report-grid">
          <div className="panel-box">
            <div className="box-head">
              <p className="label">Score trail</p>
              <p className="box-sub">last {recent.length || 10} attempts &middot; dashed line = 60% pass mark</p>
            </div>
            {recent.length
              ? <ScoreTrail key={history.length} attempts={recent} firstNumber={Math.max(1, history.length - recent.length + 1)} />
              : <p className="spots-none">Take a quiz and your scores appear here.</p>}
          </div>
          <div className="panel-box">
            <div className="box-head">
              <p className="label">Weak spots</p>
              <p className="box-sub">concepts you missed most &mdash; tap one to reread it</p>
            </div>
            <WeakSpots spots={weakSpots} />
          </div>
        </div>
      )}

      <ComposeForm
        courses={courses}
        onPinned={remark => {
          wall.setData(d => ({ remarks: [remark, ...(d?.remarks ?? [])] }));
          setNewId(remark.id);
          wallRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />
      <div ref={wallRef}>
        {wall.error && !wall.data && <LoadError error={wall.error} />}
        {wall.data && <Wall key={newId} notes={wall.data.remarks} setNotes={wall.setData} newId={newId} />}
      </div>
    </>
  );
}

export default function RemarksPage({ active }) {
  return (
    <div className="remarks-page">
      <div className="remarks">
        <RequireLogin title="Log in to see your remarks" text="Your marks, completion levels, course rankings and consistency chart are saved with your account.">
          <RemarksContent active={active} />
        </RequireLogin>
      </div>
    </div>
  );
}
