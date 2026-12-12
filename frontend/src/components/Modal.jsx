import { useLayoutEffect, useRef } from 'react';

/* Pop-up built on the browser's own <dialog>. That gives us, for free: focus
   stays inside, the page behind can't be used, and focus goes back to the
   button that opened it. Render it only while it should be open. */
export default function Modal({ className, labelledBy, label, onClose, children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    dialog.querySelector('[data-autofocus]')?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby={labelledBy}
      aria-label={label}
      onCancel={event => { event.preventDefault(); onClose(); }}          // Esc key
      onClick={event => { if (event.target === ref.current) onClose(); }} // click outside
    >
      {children}
    </dialog>
  );
}
