import { useRef, useState } from 'react';
import { useToast } from '../../context/contexts.js';
import { CATEGORIES, categoryName, COURSES } from '../../data/courses.js';
import { useLinkedParam } from '../../hooks/useLinkedParam.js';
import { useStore } from '../../hooks/useStore.js';
import { KEYS } from '../../lib/storage.js';
import { pad } from '../../lib/utils.js';
import CourseCard from './CourseCard.jsx';
import EnrollmentModal from './EnrollmentModal.jsx';
import '../../styles/courses.css';

function matches(course, category, query) {
  if (category !== 'all' && course.category !== category) return false;
  const text = `${course.title} ${course.text} ${course.category} ${course.level} ${course.keywords}`;
  return text.toLowerCase().includes(query.trim().toLowerCase());
}

export default function CoursesPage({ active }) {
  const toast = useToast();
  const [enrolled] = useStore(KEYS.enrolled);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [enrolling, setEnrolling] = useState(null); // title of the course in the pop-up
  const gridRef = useRef(null);

  // Arriving from the Ctrl+K search, e.g. #/courses?q=Everyday+Algebra
  useLinkedParam('q', active, value => { setQuery(value); setCategory('all'); });

  const visible = COURSES.filter(course => matches(course, category, query));
  // The course enrolled in most recently, or undefined before the first enrolment
  const current = COURSES.find(course => course.title === enrolled.at(-1));
  const showGrid = () => gridRef.current.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="course-page">
      <div className="page-content">
        <section className="continue-section" aria-labelledby="continue-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{current ? 'PICK UP WHERE YOU LEFT OFF' : 'START HERE'}</p>
              <h2 id="continue-title">{current ? 'Continue learning' : 'Start learning'}</h2>
            </div>
            <button className="text-link" type="button" onClick={showGrid}>
              View all courses <span aria-hidden="true">→</span>
            </button>
          </div>
          <article className="continue-card">
            <div className="continue-art art-science" aria-hidden="true">
              <span className="science-orbit orbit-one" /><span className="science-orbit orbit-two" />
              <span className="science-core">✳</span>
              <span className="art-caption">
                {current ? <>{current.artTitle[0]}<br />{current.artTitle[1]}</> : <>PICK YOUR<br />FIRST COURSE</>}
              </span>
            </div>
            {current ? (
              <div className="continue-info">
                <span className="course-category">{categoryName(current.category).toUpperCase()}</span>
                <h3>{current.title}</h3>
                <p>
                  {current.lessons} lessons <span aria-hidden="true">·</span> {current.level}{' '}
                  <span aria-hidden="true">·</span> Enrolled
                  {enrolled.length > 1 && <> <span aria-hidden="true">·</span> {enrolled.length - 1} more enrolled</>}
                </p>
              </div>
            ) : (
              <div className="continue-info">
                <span className="course-category">NOT ENROLLED YET</span>
                <h3>Choose your first course</h3>
                <p>Explore the courses below and enrol in one. It will show up here.</p>
              </div>
            )}
            <button
              className="button button-primary continue-button"
              type="button"
              onClick={current ? () => toast(`Lessons for ${current.title} are on the way. Your enrolment is saved.`) : showGrid}
            >
              {current ? 'Continue learning' : 'Browse courses'} <span aria-hidden="true">→</span>
            </button>
          </article>
        </section>

        <section className="courses-section" ref={gridRef} aria-labelledby="courses-title">
          <div className="section-heading courses-heading">
            <div>
              <p className="eyebrow">YOUR NEXT BIG IDEA STARTS HERE</p>
              <h2 id="courses-title">Explore courses</h2>
            </div>
            <label className="search-box">
              <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
              <span className="visually-hidden">Search courses</span>
              <input
                type="search" placeholder="Search courses..." autoComplete="off"
                value={query} onChange={event => setQuery(event.target.value)}
              />
            </label>
          </div>

          <div className="category-pills" role="group" aria-label="Filter courses by subject">
            {CATEGORIES.map(({ id, name }) => (
              <button
                key={id}
                className={`category-pill${id === category ? ' is-active' : ''}`}
                type="button"
                aria-pressed={id === category}
                onClick={() => setCategory(id)}
              >
                {name}{id === 'all' && <> <span>{pad(COURSES.length)}</span></>}
              </button>
            ))}
          </div>

          <div className="course-grid">
            {visible.map(course => (
              <CourseCard
                key={course.title}
                course={course}
                enrolled={enrolled.includes(course.title)}
                onExplore={() => setEnrolling(course.title)}
              />
            ))}
          </div>
          {visible.length === 0 && (
            <p className="empty-state">No courses match that search. Try another subject or keyword.</p>
          )}
        </section>
      </div>

      {enrolling && <EnrollmentModal courseTitle={enrolling} onClose={() => setEnrolling(null)} />}
    </div>
  );
}
