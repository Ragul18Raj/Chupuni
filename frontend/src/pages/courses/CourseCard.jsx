import { categoryName } from '../../data/courses.js';
import CourseArt from './CourseArt.jsx';

export default function CourseCard({ course, enrolled, onExplore }) {
  return (
    <article className="course-card">
      <CourseArt course={course} />
      <div className="course-card-body">
        <div className="course-meta">
          <span className="course-category">{categoryName(course.category).toUpperCase()}</span>
          <span className="rating">★ {course.rating}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.text}</p>
        <div className="card-footer">
          <span>◷ &nbsp;{course.lessons} lessons <i>·</i> {course.level}</span>
          {enrolled
            ? <span className="enrolled-badge">✓ Enrolled</span>
            : (
              <button type="button" className="enroll-link" aria-label={`Explore ${course.title}`} onClick={onExplore}>
                Explore <span aria-hidden="true">→</span>
              </button>
            )}
        </div>
      </div>
    </article>
  );
}
