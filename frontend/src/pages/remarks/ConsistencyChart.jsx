import { useLayoutEffect, useRef, useState } from 'react';
import { hoursMinutes, percent } from '../../lib/utils.js';

/* Learning-time buckets, one hue (lime) getting brighter. The last bucket
   is a "consistent day": at least an hour of learning. */
const bucketOf = (minutes, threshold) => {
  if (minutes <= 0) return 0;
  if (minutes >= threshold) return 4;
  return 1 + Math.min(2, Math.floor((minutes / threshold) * 3));
};

const asDate = key => new Date(`${key}T12:00:00Z`);
const weekdayMon0 = key => (asDate(key).getUTCDay() + 6) % 7; // Monday = 0
const dayLabel = key => asDate(key).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const monthLabel = (month, style = 'short') => asDate(`${month}-01`).toLocaleDateString(undefined, { month: style, ...(style === 'long' ? { year: 'numeric' } : {}), timeZone: 'UTC' });

function describeDay(day, threshold) {
  if (!day) return null;
  const consistent = day.minutes >= threshold;
  return `${dayLabel(day.day)} · ${day.minutes ? hoursMinutes(day.minutes) : 'no learning'}${consistent ? ' · consistent day ✓' : ''}`;
}

/* GitHub-style calendar: one column per week, Monday at the top.
   Hover or tap a square to read it; with the keyboard, focus the grid and
   use the arrow keys (Home / End jump to the first and last day). */
function Heatmap({ calendar, threshold }) {
  const [active, setActive] = useState(calendar.length - 1);
  const scrollRef = useRef(null);
  // On narrow screens the grid scrolls sideways: start at the latest weeks
  useLayoutEffect(() => {
    const box = scrollRef.current;
    box.scrollLeft = box.scrollWidth;
  }, []);
  const lead = calendar.length ? weekdayMon0(calendar[0].day) : 0;
  const weeks = Math.ceil((lead + calendar.length) / 7);
  const monthStarts = calendar
    .map((d, n) => ({ day: d.day, column: Math.floor((lead + n) / 7) + 1 }))
    .filter(d => d.day.endsWith('-01'));

  function onKeyDown(event) {
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key];
    let next = null;
    if (step) next = active + step;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = calendar.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(Math.min(calendar.length - 1, Math.max(0, next)));
  }

  return (
    <div className="heatmap-wrap">
      <div className="heatmap-scroll" ref={scrollRef}>
        <div className="heatmap" style={{ '--weeks': weeks }}>
          <div className="heatmap-months" aria-hidden="true">
            {monthStarts.map(m => <span key={m.day} style={{ gridColumn: m.column }}>{monthLabel(m.day.slice(0, 7))}</span>)}
          </div>
          <div className="heatmap-days" aria-hidden="true"><span>Mon</span><span /><span>Wed</span><span /><span>Fri</span><span /><span /></div>
          <div
            className="heatmap-grid"
            role="grid"
            aria-label="Daily learning time for the last 12 months. Use arrow keys to move between days."
            aria-activedescendant={`hm-${calendar[active]?.day}`}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onMouseLeave={() => setActive(calendar.length - 1)}
          >
            {lead > 0 && <span className="hm-pad" style={{ gridRow: `1 / span ${lead}` }} aria-hidden="true" />}
            {calendar.map((day, n) => (
              <span
                key={day.day}
                id={`hm-${day.day}`}
                role="gridcell"
                aria-label={describeDay(day, threshold)}
                className={`hm-cell b${bucketOf(day.minutes, threshold)}${n === active ? ' is-active' : ''}`}
                onMouseEnter={() => setActive(n)}
                onClick={() => setActive(n)}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="heatmap-foot">
        <p className="heatmap-readout" aria-live="polite">{describeDay(calendar[active], threshold)}</p>
        <p className="heatmap-legend">
          <span>0</span>
          {[0, 1, 2, 3, 4].map(b => <i key={b} className={`hm-cell b${b}`} aria-hidden="true" />)}
          <span>{threshold}+ min = consistent</span>
        </p>
      </div>
    </div>
  );
}

/* Consistent days in each month, as bars. The value sits on top of each bar. */
function MonthBars({ months }) {
  const [active, setActive] = useState(null);
  const max = Math.max(5, ...months.map(m => m.consistentDays));
  const shown = active === null ? null : months[active];

  return (
    <div className="month-bars-wrap">
      <div className="month-bars" onMouseLeave={() => setActive(null)}>
        {months.map((m, n) => (
          <button
            key={m.month}
            type="button"
            className={`month-bar${n === active ? ' is-active' : ''}`}
            aria-label={`${monthLabel(m.month, 'long')}: ${m.consistentDays} consistent days, ${m.activeDays} active days, ${hoursMinutes(m.minutes)} in total`}
            onMouseEnter={() => setActive(n)}
            onFocus={() => setActive(n)}
            onBlur={() => setActive(null)}
          >
            <span className="mb-value">{m.consistentDays}</span>
            <span className="mb-track"><i style={{ height: `${percent(m.consistentDays, max)}%` }} /></span>
            <span className="mb-label">{monthLabel(m.month).slice(0, 3)}</span>
          </button>
        ))}
      </div>
      <p className="heatmap-readout" aria-live="polite">
        {shown ? `${monthLabel(shown.month, 'long')} · ${shown.consistentDays} consistent days · ${shown.activeDays} active days · ${hoursMinutes(shown.minutes)}` : 'Hover a month for details.'}
      </p>
    </div>
  );
}

export default function ConsistencyChart({ data }) {
  const { calendar, months, totals, streak, thresholdMinutes } = data;
  const todayPct = Math.min(100, percent(totals.todayMinutes, thresholdMinutes));
  const tiles = [
    { value: streak.current, unit: streak.current === 1 ? 'day' : 'days', name: 'Current streak', lime: streak.current > 0 },
    { value: streak.longest, unit: streak.longest === 1 ? 'day' : 'days', name: 'Longest streak' },
    { value: totals.consistentDays, unit: 'days', name: 'Consistent · 12 mo' },
    { value: totals.activeDays, unit: 'days', name: 'Active · 12 mo' },
  ];

  return (
    <section className="panel-box consistency" aria-labelledby="consistency-title">
      <div className="box-head">
        <p className="label" id="consistency-title">Consistency · last 12 months</p>
        <p className="box-sub">a consistent day = {thresholdMinutes} minutes or more of study or quiz time on your courses</p>
      </div>

      <div className="consistency-top">
        <ul className="kpis streak-kpis">
          {tiles.map(t => (
            <li key={t.name} className={`kpi${t.lime ? ' is-lime' : ''}`}><b>{t.value}<small> {t.unit}</small></b><span>{t.name}</span></li>
          ))}
        </ul>
        <div className="today">
          <p className="label">Today</p>
          <p className="today-num"><b>{totals.todayMinutes}</b> / {thresholdMinutes} min</p>
          <div className="today-bar" role="progressbar" aria-label="Learning time today" aria-valuemin="0" aria-valuemax={thresholdMinutes} aria-valuenow={Math.min(thresholdMinutes, totals.todayMinutes)}>
            <i style={{ width: `${todayPct}%` }} />
          </div>
          <p className="box-sub">{totals.todayMinutes >= thresholdMinutes ? 'Today counts as a consistent day ✓' : `${thresholdMinutes - totals.todayMinutes} more minutes to make today count.`}</p>
        </div>
      </div>

      <Heatmap calendar={calendar} threshold={thresholdMinutes} />

      <div className="box-head month-head">
        <p className="label">Consistent days per month</p>
        <p className="box-sub">{hoursMinutes(totals.minutes)} of learning in 12 months</p>
      </div>
      <MonthBars months={months} />

      <details className="month-table">
        <summary>Show as a table</summary>
        <div className="table-wrap">
          <table className="course-table">
            <thead><tr><th scope="col">Month</th><th scope="col" className="num">Consistent days</th><th scope="col" className="num">Active days</th><th scope="col" className="num">Learning time</th></tr></thead>
            <tbody>
              {months.map(m => (
                <tr key={m.month}><th scope="row">{monthLabel(m.month, 'long')}</th><td className="num">{m.consistentDays}</td><td className="num">{m.activeDays}</td><td className="num">{hoursMinutes(m.minutes)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
