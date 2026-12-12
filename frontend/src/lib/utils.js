export const pad = n => String(n).padStart(2, '0');

export const percent = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const prefersLessMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function shortDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function longDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

export function timeAgo(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s / 60) + ' min ago';
  if (s < 86400) return Math.floor(s / 3600) + ' h ago';
  if (s < 86400 * 7) return Math.floor(s / 86400) + ' d ago';
  return shortDate(iso);
}

/* 125 -> "2m 05s": quiz times */
export function clock(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}m ${pad(s % 60)}s`;
}

/* 75 -> "1h 15m", 40 -> "40m": learning time */
export function hoursMinutes(minutes) {
  const m = Math.max(0, Math.round(minutes));
  if (m < 60) return `${m}m`;
  return m % 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m / 60}h`;
}

/* "Intermediate" -> "level-intermediate", for the coloured level badges */
export const levelClass = level => `level-${String(level).toLowerCase().replace(/\s+/g, '-')}`;

export const plural = (n, word, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;

/* Splits material text into blocks: blank lines separate paragraphs and lines
   starting with "- " become bullet points (the format the seed data uses). */
export function parseContent(text) {
  const blocks = [];
  for (const chunk of String(text).split(/\n\s*\n/)) {
    let list = null;
    for (const raw of chunk.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('- ')) {
        if (!list) blocks.push(list = { type: 'list', items: [] });
        list.items.push(line.slice(2));
      } else {
        list = null;
        const last = blocks.at(-1);
        if (last?.type === 'text' && last.open) last.text += ` ${line}`;
        else blocks.push({ type: 'text', text: line, open: true });
      }
    }
    const last = blocks.at(-1);
    if (last?.type === 'text') last.open = false;
  }
  return blocks.map(({ open: _open, ...block }) => block);
}
