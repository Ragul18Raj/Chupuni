import mongoose from 'mongoose';
import { QuizAttempt, User } from '../models/index.js';
import { percentile, rankEntries } from './scoring.js';

/* Ranked best attempts for the given courses: Map(courseId -> ranked list).
   Each learner appears once per course, with their best submitted attempt
   (highest percentage, then fastest, then earliest). */
export async function rankCourses(courseIds) {
  const ids = courseIds.map(id => new mongoose.Types.ObjectId(String(id)));
  const rows = await QuizAttempt.aggregate([
    { $match: { course: { $in: ids }, status: 'submitted' } },
    { $sort: { percentage: -1, timeTakenSec: 1, submittedAt: 1 } },
    {
      $group: {
        _id: { course: '$course', user: '$user' },
        percentage: { $first: '$percentage' },
        marks: { $first: '$marks' },
        totalMarks: { $first: '$totalMarks' },
        timeTakenSec: { $first: '$timeTakenSec' },
        submittedAt: { $first: '$submittedAt' },
        attempts: { $sum: 1 },
      },
    },
  ]);

  const byCourse = new Map(ids.map(id => [String(id), []]));
  for (const row of rows) {
    byCourse.get(String(row._id.course)).push({
      user: String(row._id.user),
      percentage: row.percentage,
      marks: row.marks,
      totalMarks: row.totalMarks,
      timeTakenSec: row.timeTakenSec,
      submittedAt: row.submittedAt,
      attempts: row.attempts,
    });
  }
  for (const [course, entries] of byCourse) byCourse.set(course, rankEntries(entries));
  return byCourse;
}

/* { rank, total, percentile } for one learner, or null if they have no
   submitted attempt on that course yet */
export function rankOf(ranked, userId) {
  const mine = ranked.find(e => e.user === String(userId));
  if (!mine) return null;
  return { rank: mine.rank, total: ranked.length, percentile: percentile(mine.rank, ranked.length) };
}

/* The leaderboard for one course: the top `limit` learners plus the caller */
export async function leaderboard(course, userId, limit = 10) {
  const ranked = (await rankCourses([course._id])).get(String(course._id));
  const top = ranked.slice(0, limit);
  const users = await User.find({ _id: { $in: top.map(e => e.user) } }, 'name username').lean();
  const names = new Map(users.map(u => [String(u._id), u]));
  const mine = ranked.find(e => e.user === String(userId));

  const view = entry => ({
    rank: entry.rank,
    username: names.get(entry.user)?.username ?? 'learner',
    name: names.get(entry.user)?.name ?? '',
    percentage: entry.percentage,
    marks: entry.marks,
    totalMarks: entry.totalMarks,
    timeTakenSec: entry.timeTakenSec,
    attempts: entry.attempts,
    isMe: entry.user === String(userId),
  });

  return {
    totalRanked: ranked.length,
    top: top.map(view),
    me: mine ? { ...view({ ...mine }), isMe: true, percentile: percentile(mine.rank, ranked.length) } : null,
  };
}
