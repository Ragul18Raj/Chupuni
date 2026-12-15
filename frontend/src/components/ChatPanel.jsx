import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/contexts.js';
import { useApi } from '../hooks/useApi.js';
import '../styles/chat.css';

const BASE = import.meta.env.VITE_API_URL ?? '/api';

/* Reads the server's event stream: lines like  data: {"delta":"Hi"}  */
async function streamChat(body, onDelta, signal) {
  const response = await fetch(`${BASE}/chat`, {
    method: 'POST',
    signal,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error?.message ?? 'The assistant is not available right now.');
  }
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    buffer += value;
    const events = buffer.split('\n\n');
    buffer = events.pop();
    for (const event of events) {
      if (!event.startsWith('data:')) continue;
      const payload = JSON.parse(event.slice(5));
      if (payload.error) throw new Error(payload.error);
      if (payload.delta) onDelta(payload.delta);
    }
  }
}

const SUGGESTIONS = ['What should I revise next?', 'Why is my rank where it is?', 'Explain my weak spots'];

/* Floating study assistant: knows the learner's marks, weak spots and course material */
export default function ChatPanel() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [courseSlug, setCourseSlug] = useState('');
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const abort = useRef(null);
  const endRef = useRef(null);
  const { data } = useApi(user && open ? '/registrations/me' : null);

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [messages, open]);
  useEffect(() => () => abort.current?.abort(), []);

  if (!user) return null;

  async function send(text) {
    const content = text.trim();
    if (!content || busy) return;
    const history = [...messages, { role: 'user', content }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    setDraft('');
    setProblem(null);
    setBusy(true);
    abort.current = new AbortController();
    try {
      await streamChat(
        { courseSlug: courseSlug || undefined, messages: history.slice(-12) },
        delta => setMessages(list => list.map((m, i) => (i === list.length - 1 ? { ...m, content: m.content + delta } : m))),
        abort.current.signal,
      );
    } catch (err) {
      if (err.name !== 'AbortError') setProblem(err.message);
      setMessages(list => (list.at(-1)?.content ? list : list.slice(0, -1)));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button className="chat-fab" type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="chat-panel">
        {open ? 'Close' : 'Ask Chupuni AI'}
      </button>
      {open && (
        <section className="chat-panel" id="chat-panel" aria-label="Study assistant">
          <header>
            <h2>Study assistant</h2>
            <label>
              <span className="visually-hidden">Course</span>
              <select value={courseSlug} onChange={e => { setCourseSlug(e.target.value); setMessages([]); }}>
                <option value="">My progress (all courses)</option>
                {data?.registrations.map(r => <option key={r.registerId} value={r.course.slug}>{r.course.title}</option>)}
              </select>
            </label>
          </header>
          <div className="chat-log" aria-live="polite">
            {!messages.length && (
              <div className="chat-empty">
                <p>Ask about a topic, or about your own marks and weak spots.</p>
                {SUGGESTIONS.map(s => <button key={s} type="button" onClick={() => send(s)}>{s}</button>)}
              </div>
            )}
            {messages.map((m, i) => (
              <p key={i} className={`chat-msg is-${m.role}`}>{m.content || '…'}</p>
            ))}
            {problem && <p className="chat-problem" role="alert">{problem}</p>}
            <div ref={endRef} />
          </div>
          <form onSubmit={e => { e.preventDefault(); send(draft); }}>
            <input value={draft} onChange={e => setDraft(e.target.value)} maxLength={2000} placeholder="Ask a question…" aria-label="Your question" />
            <button type="submit" disabled={busy || !draft.trim()}>Send</button>
          </form>
          <p className="chat-note">AI can make mistakes. It is switched off during a quiz.</p>
        </section>
      )}
    </>
  );
}
