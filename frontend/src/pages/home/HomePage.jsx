import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import ChatPanel from '../../components/ChatPanel.jsx';
import CommandPalette from '../../components/CommandPalette.jsx';
import SidePanel from '../../components/SidePanel.jsx';
import TopBar from '../../components/TopBar.jsx';
import { SECTIONS } from '../../data/sections.jsx';
import { isTyping, useKeydown } from '../../hooks/useKeydown.js';
import MenuRail from './MenuRail.jsx';
import Stage from './Stage.jsx';
import '../../styles/home.css';
import '../../styles/panel.css';

/* The address decides what is open: "#/" is the front page and "#/quiz"
   is the front page with the Quiz panel slid in. */
export default function HomePage() {
  const { sectionId } = useParams();
  const navigate = useNavigate();
  const section = SECTIONS.find(s => s.id === sectionId) ?? null;
  const [searching, setSearching] = useState(false);
  const menuRef = useRef(null);
  const lastOpen = useRef(null);

  const open = id => navigate(`/${id}`);
  const close = useCallback(() => navigate('/'), [navigate]);

  useKeydown(event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault(); // the browser uses Ctrl+K for its own search box
      setSearching(true);
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Escape' && section) close();
    if (!section && !isTyping(event) && SECTIONS[event.key - 1]) open(SECTIONS[event.key - 1].id);
  });

  // Closing the panel puts focus back on the menu button that opened it
  useEffect(() => {
    if (section) lastOpen.current = section.id;
    else if (lastOpen.current) {
      menuRef.current.querySelector(`[data-section="${lastOpen.current}"]`)?.focus({ preventScroll: true });
      lastOpen.current = null;
    }
  }, [section]);

  useEffect(() => {
    document.title = section ? `${section.title} | Chupuni` : 'Chupuni Course Learning Platform';
    document.body.classList.toggle('panel-open', Boolean(section));
    return () => document.body.classList.remove('panel-open');
  }, [section]);

  if (sectionId && !section) return <Navigate to="/" replace />;

  return (
    <>
      <div className="home-page" inert={Boolean(section)}>
        <TopBar onSearch={() => setSearching(true)} />
        <main className="split">
          <MenuRail ref={menuRef} openId={section?.id} onOpen={open} />
          <Stage />
        </main>
      </div>
      <SidePanel section={section} onClose={close} />
      <ChatPanel />
      {searching && <CommandPalette onClose={() => setSearching(false)} />}
    </>
  );
}
