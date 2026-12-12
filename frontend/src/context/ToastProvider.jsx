import { useCallback, useEffect, useState } from 'react';
import { ToastContext } from './contexts.js';

/* One small message at the bottom of the screen, usable from any component. */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ text: '', visible: false });
  const show = useCallback(text => setToast({ text, visible: true }), []);

  useEffect(() => {
    if (!toast.visible) return;
    const id = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <ToastContext value={show}>
      {children}
      <div className={`app-toast${toast.visible ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toast.text}
      </div>
    </ToastContext>
  );
}
