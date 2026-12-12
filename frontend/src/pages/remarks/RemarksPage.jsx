import { useRef, useState } from 'react';
import ComposeForm from './ComposeForm.jsx';
import ReportCard from './ReportCard.jsx';
import Wall from './Wall.jsx';
import '../../styles/remarks.css';

export default function RemarksPage() {
  const [newId, setNewId] = useState(null); // the note that was just pinned
  const wallRef = useRef(null);

  function onPinned(id) {
    setNewId(id);
    wallRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="remarks-page">
      <div className="remarks">
        <ReportCard />
        <ComposeForm onPinned={onPinned} />
        {/* A new key puts the filter and sort back to normal, so the new note is visible */}
        <div ref={wallRef}><Wall key={newId} newId={newId} /></div>
      </div>
    </div>
  );
}
