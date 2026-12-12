import CourseArt from './CourseArt.jsx';

export default function CourseCard({ course, number, total, departmentName, onOpen }) {
  const registered = course.registration;
  return (
    <article className={`course-card${registered ? ' is-registered' : ''}`}>
      <CourseArt course={course} number={number} total={total} />
      <div className="course-card-body">
        <div className="course-meta">
          <span className="course-category" title={departmentName}>{course.department} · {course.domain.toUpperCase()}</span>
          <span className="rating">{course.level}</span>
        </div>
        <h3 title={course.title}>{course.title}</h3>
        <p>{course.description}</p>
        <div className="card-footer">
          <span>◷ &nbsp;{course.estimatedHours} h <i>·</i> {course.materialsCount} materials <i>·</i> {course.questionsCount} Qs</span>
          <button type="button" className="enroll-link" aria-label={`${registered ? 'Open' : 'Explore'} ${course.title}`} onClick={onOpen}>
            {registered ? <span className="enrolled-badge">✓ Registered</span> : <>Explore <span aria-hidden="true">→</span></>}
          </button>
        </div>
      </div>
    </article>
  );
}
