import { useState } from 'react';
import Modal from '../../components/Modal.jsx';
import { useAuth, useToast } from '../../context/contexts.js';
import { COURSES } from '../../data/courses.js';
import { useStore } from '../../hooks/useStore.js';
import { KEYS } from '../../lib/storage.js';

export default function EnrollmentModal({ courseTitle, onClose }) {
  const { user } = useAuth();
  const toast = useToast();
  const [, setEnrolled] = useStore(KEYS.enrolled);
  const [doneCourse, setDoneCourse] = useState(null);

  function submit(event) {
    event.preventDefault(); // the browser has already checked the required fields
    const course = new FormData(event.currentTarget).get('course');
    if (setEnrolled(list => [...new Set([...list, course])])) setDoneCourse(course);
    else toast("Couldn't save — browser storage is blocked.");
  }

  return (
    <Modal className="modal-backdrop" labelledBy="modal-title" onClose={onClose}>
      <div className="enrollment-modal">
        <button className="modal-close" type="button" aria-label="Close enrollment form" onClick={onClose}>×</button>
        <div className="modal-heading">
          <span className="modal-icon" aria-hidden="true">✦</span>
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h2 id="modal-title">Start learning</h2>
          <p>Tell us a little about yourself to get started with a course.</p>
        </div>

        {doneCourse ? (
          <div className="form-success" role="status">
            <span className="success-check" aria-hidden="true">✓</span>
            <h3>You&apos;re on your way!</h3>
            <p>{doneCourse} is now marked as enrolled in this browser.</p>
            <button className="button button-primary" type="button" autoFocus onClick={onClose}>Back to courses</button>
          </div>
        ) : (
          <form className="enrollment-form" onSubmit={submit}>
            <label>
              <span className="field-name">Your name <b>*</b></span>
              <input data-autofocus name="name" type="text" placeholder="e.g. Alex Morgan" autoComplete="name" defaultValue={user?.name} required />
            </label>
            <label>
              <span className="field-name">Email address <b>*</b></span>
              <input name="email" type="email" placeholder="you@example.com" autoComplete="email" defaultValue={user?.email} required />
            </label>
            <label>
              <span className="field-name">Phone number <i>(optional)</i></span>
              <input name="phone" type="tel" placeholder="+1 (555) 000-0000" autoComplete="tel" />
            </label>
            <label>
              <span className="field-name">Choose a course <b>*</b></span>
              <select name="course" defaultValue={courseTitle} required>
                {COURSES.map(c => <option key={c.title}>{c.title}</option>)}
              </select>
            </label>
            <label>
              <span className="field-name">What would you like to learn?</span>
              <textarea name="goal" rows="3" placeholder="Share your goals (optional)" />
            </label>
            <button className="button button-primary submit-button" type="submit">
              Complete enrollment <span aria-hidden="true">→</span>
            </button>
            <p className="form-note">Demo only — your details are not sent or stored, just the course you picked.</p>
          </form>
        )}
      </div>
    </Modal>
  );
}
