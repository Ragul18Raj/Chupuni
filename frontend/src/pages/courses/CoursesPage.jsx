import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoadError, Loading } from '../../components/Status.jsx';
import { useAuth } from '../../context/contexts.js';
import { useApi } from '../../hooks/useApi.js';
import { useLinkedParam } from '../../hooks/useLinkedParam.js';
import { pad } from '../../lib/utils.js';
import { RegisterId } from './CourseModal.jsx';
import CourseCard from './CourseCard.jsx';
import CourseModal from './CourseModal.jsx';
import '../../styles/courses.css';

const MINE = 'MINE';

function matches(course, department, query) {
  if (department === MINE && !course.registration) return false;
  if (department !== 'ALL' && department !== MINE && course.department !== department) return false;
  const text = `${course.title} ${course.description} ${course.domain} ${course.department} ${course.level} ${course.keywords.join(' ')}`;
  return text.toLowerCase().includes(query.trim().toLowerCase());
}

export default function CoursesPage({ active }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const departments = useApi('/departments');
  const catalog = useApi('/courses');
  const [department, setDepartment] = useState('ALL');
  const [query, setQuery] = useState('');
  const [openSlug, setOpenSlug] = useState(null);
  const gridRef = useRef(null);

  // Arriving from a link or the Ctrl+K search: #/courses?q=cloud or ?course=cloud-computing
  useLinkedParam('q', active, value => { setQuery(value); setDepartment('ALL'); });
  useLinkedParam('course', active, slug => setOpenSlug(slug));

  const courses = useMemo(() => catalog.data?.courses ?? [], [catalog.data]);
  const names = useMemo(() => new Map((departments.data?.departments ?? []).map(d => [d.id, d.name])), [departments.data]);
  // Position inside the department, for the stamp on each card ("CSE 03 / 10")
  const numbering = useMemo(() => {
    const seen = new Map();
    return new Map(courses.map(c => {
      seen.set(c.department, (seen.get(c.department) ?? 0) + 1);
      return [c.slug, seen.get(c.department)];
    }));
  }, [courses]);

  const visible = courses.filter(course => matches(course, department, query));
  const registered = courses.filter(c => c.registration)
    .sort((a, b) => new Date(b.registration.registeredAt) - new Date(a.registration.registeredAt));
  const current = registered[0];
  const open = courses.find(c => c.slug === openSlug);
  const showGrid = () => gridRef.current.scrollIntoView({ behavior: 'smooth' });

  const pills = [
    { id: 'ALL', name: 'All', count: courses.length },
    ...(user ? [{ id: MINE, name: 'My courses', count: registered.length }] : []),
    ...(departments.data?.departments ?? []).map(d => ({ id: d.id, name: d.id, title: d.name, count: d.courseCount })),
  ];

  if (catalog.error && !catalog.data) return <div className="course-page"><div className="page-content"><LoadError error={catalog.error} /></div></div>;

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
              <span className="art-caption">{current ? <>{current.department}<br />{current.domain.toUpperCase()}</> : <>PICK YOUR<br />FIRST COURSE</>}</span>
            </div>
            {current ? (
              <div className="continue-info">
                <span className="course-category">{(names.get(current.department) ?? current.department).toUpperCase()}</span>
                <h3>{current.title}</h3>
                <RegisterId registration={current.registration} />
                {registered.length > 1 && <p>{registered.length - 1} more registered · <button className="text-link" type="button" onClick={() => { setDepartment(MINE); showGrid(); }}>see all</button></p>}
              </div>
            ) : (
              <div className="continue-info">
                <span className="course-category">{user ? 'NOT REGISTERED YET' : 'BROWSE FREELY'}</span>
                <h3>{user ? 'Choose your first course' : 'Explore 86 courses'}</h3>
                <p>{user ? 'Open any course below and register. It unlocks the study materials and the quiz.' : 'Log in to register for courses, read their materials and take quizzes.'}</p>
              </div>
            )}
            <button
              className="button button-primary continue-button"
              type="button"
              onClick={current ? () => navigate(`/study?course=${current.slug}`) : showGrid}
            >
              {current ? 'Open study material' : 'Browse courses'} <span aria-hidden="true">→</span>
            </button>
          </article>
        </section>

        <section className="courses-section" ref={gridRef} aria-labelledby="courses-title">
          <div className="section-heading courses-heading">
            <div>
              <p className="eyebrow">EIGHT DEPARTMENTS · TEN DOMAINS EACH</p>
              <h2 id="courses-title">Explore courses</h2>
            </div>
            <label className="search-box">
              <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
              <span className="visually-hidden">Search courses</span>
              <input
                type="search" placeholder="Search courses, domains, keywords..." autoComplete="off"
                value={query} onChange={event => setQuery(event.target.value)}
              />
            </label>
          </div>

          <div className="category-pills" role="group" aria-label="Filter courses by department">
            {pills.map(({ id, name, title, count }) => (
              <button
                key={id}
                className={`category-pill${id === department ? ' is-active' : ''}`}
                type="button"
                title={title}
                aria-pressed={id === department}
                onClick={() => setDepartment(id)}
              >
                {name} <span>{pad(count)}</span>
              </button>
            ))}
          </div>

          {catalog.loading && !catalog.data && <Loading text="Loading courses…" />}
          <div className="course-grid">
            {visible.map(course => (
              <CourseCard
                key={course.slug}
                course={course}
                number={numbering.get(course.slug)}
                total={pills.find(p => p.id === course.department)?.count ?? 0}
                departmentName={names.get(course.department) ?? course.department}
                onOpen={() => setOpenSlug(course.slug)}
              />
            ))}
          </div>
          {catalog.data && visible.length === 0 && (
            <p className="empty-state">
              {department === MINE && !query ? 'You haven’t registered for a course yet. Pick one from “All”.' : 'No courses match that search. Try another department or keyword.'}
            </p>
          )}
        </section>
      </div>

      {open && (
        <CourseModal
          key={open.slug}
          course={open}
          departmentName={names.get(open.department) ?? open.department}
          onClose={() => setOpenSlug(null)}
        />
      )}
    </div>
  );
}
