import { Suspense, useLayoutEffect, useRef, useState } from 'react';
import { SECTIONS } from '../data/sections.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';

/* The full-screen panel that slides in from the right.
   A page is mounted the first time it is opened and then only hidden, so a
   half-finished quiz is still there when the learner comes back. */
export default function SidePanel({ section, onClose }) {
  const [visited, setVisited] = useState([]);
  const [shown, setShown] = useState(section); // stays set while sliding out
  const panelRef = useRef(null);
  const bodyRef = useRef(null);

  if (section && section !== shown) setShown(section);
  if (section && !visited.includes(section.id)) setVisited([...visited, section.id]);

  /* A layout effect, so it runs before the pages' own effects. A page that
     scrolls to something (Study opened from "Read the note on …") then wins,
     instead of being sent back to the top by this reset. */
  useLayoutEffect(() => {
    if (!section) return;
    bodyRef.current.scrollTop = 0;
    panelRef.current.focus({ preventScroll: true });
  }, [section]);

  return (
    <>
      <div className={`overlay${section ? ' is-visible' : ''}`} onClick={onClose} />
      <aside
        ref={panelRef}
        className={`panel${section ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="panel-title"
        tabIndex={-1}
        inert={!section}
      >
        <header className="panel-head">
          <div className="panel-heading">
            <p className="panel-kicker">{shown?.num}</p>
            <h2 className="panel-title" id="panel-title">{shown?.title}</h2>
          </div>
          <button className="panel-close" type="button" aria-label="Close panel" onClick={onClose}>&times;</button>
        </header>

        <div className="panel-body" ref={bodyRef}>
          {SECTIONS.filter(s => visited.includes(s.id)).map(({ id, Page }) => (
            <section className="panel-section" key={id} hidden={id !== shown?.id}>
              <ErrorBoundary>
                <Suspense fallback={<p className="panel-loading">Loading…</p>}>
                  <Page active={id === section?.id} />
                </Suspense>
              </ErrorBoundary>
            </section>
          ))}
        </div>
      </aside>
    </>
  );
}
