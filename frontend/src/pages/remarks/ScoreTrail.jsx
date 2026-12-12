import { useState } from 'react';
import { roundPercent, TOPIC_NAME } from '../../lib/report.js';
import { shortDate } from '../../lib/utils.js';

const W = 400, H = 180, PAD = 12;
const yOf = pct => H - PAD - (pct / 100) * (H - PAD * 2);

/* Line chart of recent scores. The line is SVG; the dots are normal buttons
   on top, so they stay round at any width and can be reached with Tab. */
export default function ScoreTrail({ runs, firstNumber }) {
  const [openIndex, setOpenIndex] = useState(null);

  const points = runs.map((run, i) => ({
    run,
    number: firstNumber + i,
    pct: roundPercent(run),
    x: runs.length === 1 ? W / 2 : PAD + (i * (W - PAD * 2)) / (runs.length - 1),
    y: yOf(roundPercent(run)),
  }));
  const line = points.map(({ x, y }, i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const area = `${line} L${points.at(-1).x} ${H - PAD} L${points[0].x} ${H - PAD} Z`;
  const at = ({ x, y }) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });
  const name = run => TOPIC_NAME[run.topic] ?? run.topic;
  const open = points[openIndex];

  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Quiz scores over time">
        <defs>
          <linearGradient id="limeFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c6ff00" stopOpacity=".28" />
            <stop offset="1" stopColor="#c6ff00" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 50, 100].map(v => <line key={v} className="grid-line" x1="0" x2={W} y1={yOf(v)} y2={yOf(v)} />)}
        <line className="target" x1="0" x2={W} y1={yOf(70)} y2={yOf(70)} />
        {runs.length > 1 && <path className="area" d={area} />}
        <path className="line" d={line} />
      </svg>

      {[0, 50, 100].map(v => <span key={v} className="chart-axis" style={{ top: `${(yOf(v) / H) * 100}%` }}>{v}</span>)}

      <div className="chart-dots">
        {points.map((p, i) => (
          <button
            key={p.number}
            type="button"
            className="chart-dot"
            style={at(p)}
            aria-label={`Round ${p.number} · ${name(p.run)} · ${p.pct}% · ${shortDate(p.run.date)}`}
            onMouseEnter={() => setOpenIndex(i)}
            onFocus={() => setOpenIndex(i)}
            onMouseLeave={() => setOpenIndex(null)}
            onBlur={() => setOpenIndex(null)}
          />
        ))}
      </div>
      {open && (
        <div className="chart-tip" style={at(open)}>
          <b>#{open.number} {name(open.run)}</b> · {open.run.score}/{open.run.total} · {shortDate(open.run.date)}
        </div>
      )}
    </div>
  );
}
