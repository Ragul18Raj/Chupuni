/* Learning-time maths for the consistency chart. No database access here.

   A "consistent day" is a day with at least 1 hour (THRESHOLD_MINUTES) of
   learning on any course: reading study materials or taking a quiz. */

export const THRESHOLD_MINUTES = 60;
export const BEAT_SECONDS = 60;      // the page sends a heartbeat every minute
export const MAX_GAP_SECONDS = 150;  // a longer gap means the learner had left

/* "2026-12-12" for a moment in time, in the given time zone */
export function dayKey(date, timeZone) {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(date);
}

/* Seconds to add for a heartbeat. The first beat of a visit only starts the
   clock. Each later beat adds the real time since the previous one, at most
   one beat's worth, so two open tabs or a sleeping laptop can't inflate it. */
export function creditSeconds(lastBeatAt, now) {
  if (!lastBeatAt) return 0;
  const gap = (now - new Date(lastBeatAt)) / 1000;
  if (gap <= 0 || gap > MAX_GAP_SECONDS) return 0;
  return Math.round(Math.min(gap, BEAT_SECONDS));
}

// Day keys are handled as UTC dates, so adding a day is always exactly +1
const toDate = key => new Date(`${key}T12:00:00Z`);
const toKey = date => date.toISOString().slice(0, 10);
export const addDays = (key, n) => toKey(new Date(toDate(key).getTime() + n * 86_400_000));

/* First day of the month `back` months before the month of `key` */
export function monthStart(key, back = 0) {
  const d = toDate(key);
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() - back);
  return toKey(d);
}

/* Everything the chart needs.
   days: [{ day: "2026-12-01", seconds }] from the database, any order.
   today: day key for "now" in the app's time zone. */
export function buildConsistency(days, { today, months = 12, thresholdMinutes = THRESHOLD_MINUTES }) {
  const minutesByDay = new Map(days.map(d => [d.day, Math.floor(d.seconds / 60)]));
  const isConsistent = key => (minutesByDay.get(key) ?? 0) >= thresholdMinutes;

  const from = monthStart(today, months - 1);
  const calendar = [];
  for (let key = from; key <= today; key = addDays(key, 1)) {
    const minutes = minutesByDay.get(key) ?? 0;
    calendar.push({ day: key, minutes, consistent: minutes >= thresholdMinutes });
  }

  const monthMap = new Map();
  for (const { day, minutes, consistent } of calendar) {
    const month = day.slice(0, 7);
    const m = monthMap.get(month) ?? { month, minutes: 0, activeDays: 0, consistentDays: 0 };
    m.minutes += minutes;
    if (minutes > 0) m.activeDays += 1;
    if (consistent) m.consistentDays += 1;
    monthMap.set(month, m);
  }

  // Today still counts for the streak while it is in progress
  let current = 0;
  for (let key = isConsistent(today) ? today : addDays(today, -1); isConsistent(key); key = addDays(key, -1)) current += 1;

  let longest = 0;
  let run = 0;
  const allKeys = [...minutesByDay.keys()].filter(isConsistent).sort();
  allKeys.forEach((key, n) => {
    run = n > 0 && addDays(allKeys[n - 1], 1) === key ? run + 1 : 1;
    longest = Math.max(longest, run);
  });

  return {
    thresholdMinutes,
    today,
    calendar,
    months: [...monthMap.values()],
    totals: {
      consistentDays: calendar.filter(d => d.consistent).length,
      activeDays: calendar.filter(d => d.minutes > 0).length,
      minutes: calendar.reduce((sum, d) => sum + d.minutes, 0),
      todayMinutes: minutesByDay.get(today) ?? 0,
    },
    streak: { current, longest },
  };
}
