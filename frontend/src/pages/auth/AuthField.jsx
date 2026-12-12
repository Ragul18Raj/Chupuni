import { useId } from 'react';

/* Label + input + hint. An error message takes the hint's place.
   hintGood shows the hint in lime (e.g. "username is available"). */
export default function AuthField({ label, hint, hintGood, error, ...input }) {
  const id = useId();
  const note = error ?? hint;
  let noteClass = 'field-hint';
  if (error) noteClass += ' is-error';
  else if (hintGood) noteClass += ' is-good';
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" aria-invalid={Boolean(error)} aria-describedby={note ? `${id}-note` : undefined} {...input} />
      {note && <small id={`${id}-note`} className={noteClass} aria-live="polite">{note}</small>}
    </div>
  );
}
