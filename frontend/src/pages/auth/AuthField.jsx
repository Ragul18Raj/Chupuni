import { useId } from 'react';

/* Label + input + hint. An error message takes the hint's place. */
export default function AuthField({ label, hint, error, ...input }) {
  const id = useId();
  const note = error ?? hint;
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" aria-invalid={Boolean(error)} aria-describedby={note ? `${id}-note` : undefined} {...input} />
      {note && <small id={`${id}-note`} className={`field-hint${error ? ' is-error' : ''}`}>{note}</small>}
    </div>
  );
}
