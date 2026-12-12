import { config } from '../config.js';
import { ActivityDay, User } from '../models/index.js';
import { buildConsistency, creditSeconds, dayKey, monthStart } from './consistency.js';

/* Called about once a minute while a learner is studying or taking a quiz.
   Swaps in the new heartbeat time and gets the previous one in one atomic
   step, then adds the gap (capped) to today's total. */
export async function recordHeartbeat(userId, courseId, now = new Date()) {
  const before = await User.findByIdAndUpdate(userId, { $set: { lastBeatAt: now } })
    .select('+lastBeatAt').lean();
  const seconds = creditSeconds(before?.lastBeatAt, now);
  if (seconds > 0) {
    await ActivityDay.updateOne(
      { user: userId, day: dayKey(now, config.timeZone) },
      { $inc: { seconds, [`byCourse.${courseId}`]: seconds } },
      { upsert: true },
    );
  }
  return seconds;
}

export async function consistencyFor(userId, { months = 12, now = new Date() } = {}) {
  const today = dayKey(now, config.timeZone);
  const days = await ActivityDay.find({ user: userId, day: { $gte: monthStart(today, months - 1), $lte: today } }, 'day seconds').lean();
  return buildConsistency(days, { today, months });
}
