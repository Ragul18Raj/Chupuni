import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Modal from '../../components/Modal.jsx';
import { useAuth, useToast } from '../../context/contexts.js';
import { api, invalidate } from '../../lib/api.js';
import { longDate } from '../../lib/utils.js';

/* The register ID, with a button that copies it */
export function RegisterId({ registration }) {
  const toast = useToast();
  const copy = () => navigator.clipboard?.writeText(registration.registerId)
    .then(() => toast('Register ID copied.'), () => toast('Couldn’t copy. Select the ID and copy it by hand.'));
  return (
    <div className="register-id">
      <span className="register-id-label">Register ID</span>
      <code>{registration.registerId}</code>
      <button type="button" onClick={copy}>Copy</button>
      <span className="register-id-date">Registered {longDate(registration.registeredAt)}</span>
    </div>
  );
}

/* Course details, and registration for it */
export default function CourseModal({ course, departmentName, onClose }) {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [fresh, setFresh] = useState(null); // the registration just made here
  const registration = fresh ?? course.registration;

  async function registerNow() {
    setBusy(true);
    setError(null);
    try {
      const data = await api('/registrations', { method: 'POST', body: { courseSlug: course.slug } });
      setFresh(data.registration);
      toast(`Registered for ${course.title}.`);
      invalidate();
    } catch (err) {
      if (err.code === 'ALREADY_REGISTERED') setFresh(err.details);
      else setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const go = path => { onClose(); navigate(path); };
  const facts = [
    ['Level', course.level],
    ['Time', `${course.estimatedHours} hours`],
    ['Study materials', course.materialsCount],
    ['Quiz', `${course.questionsCount} questions · 1 mark each`],
  ];

  return (
    <Modal className="modal-backdrop" labelledBy="course-modal-title" onClose={onClose}>
      <div className="enrollment-modal course-modal">
        <button className="modal-close" type="button" aria-label="Close" onClick={onClose}>×</button>
        <div className="modal-heading">
          <span className="modal-icon" aria-hidden="true">{fresh ? '✓' : '✦'}</span>
          <p className="eyebrow">{departmentName.toUpperCase()} · {course.domain.toUpperCase()}</p>
          <h2 id="course-modal-title">{course.title}</h2>
          <p>{course.description}</p>
        </div>

        <dl className="course-facts">
          {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="course-keywords">{course.keywords.map(k => <span key={k}>#{k}</span>)}</p>

        {registration ? (
          <div className="form-success" role="status">
            {fresh && <h3>You&apos;re registered!</h3>}
            <RegisterId registration={registration} />
            <div className="course-actions">
              <button className="button button-primary" type="button" data-autofocus onClick={() => go(`/study?course=${course.slug}`)}>
                Open study material <span aria-hidden="true">→</span>
              </button>
              <button className="button button-ghost" type="button" onClick={() => go(`/quiz?course=${course.slug}`)}>Take the quiz</button>
            </div>
          </div>
        ) : user ? (
          <div className="course-register">
            <button className="button button-primary submit-button" type="button" data-autofocus disabled={busy} onClick={registerNow}>
              {busy ? 'Registering…' : 'Register for this course'} <span aria-hidden="true">→</span>
            </button>
            <p className="form-note">You get a register ID, and the study materials and quiz unlock.</p>
            {error && <p className="form-error" role="alert">{error}</p>}
          </div>
        ) : (
          <div className="course-register">
            <Link className="button button-primary submit-button" data-autofocus to={`/auth?next=${encodeURIComponent(`/courses?course=${course.slug}`)}`}>
              Log in to register <span aria-hidden="true">→</span>
            </Link>
            <p className="form-note">You need an account to register for courses.</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
