/* npm run seed:demo — adds demo learners so the leaderboards and the
   consistency chart have something to show. Run `npm run seed` first.

   Every demo account's username starts with "demo_". Running this again
   removes those accounts (and only those) with everything they own, then
   creates them afresh. The data is generated from a fixed seed, so each run
   produces the same learners, scores and activity. */
import { pathToFileURL } from 'node:url';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { config } from '../config.js';
import { connectDb, disconnectDb } from '../db.js';
import {
  ActivityDay, Course, Question, QuizAttempt, Registration, Remark, User,
} from '../models/index.js';
import { addDays, dayKey } from '../services/consistency.js';
import { nextRegisterId } from '../services/registrations.js';
import { percentage, QUESTIONS_PER_QUIZ, timeLimitSec } from '../services/scoring.js';

export const DEMO_PREFIX = 'demo_';
export const DEMO_PASSWORD = 'Demo@2026';

// skill: chance of answering a question right; habit: chance of studying on a given day
const LEARNERS = [
  { name: 'Asha Krishnan', username: 'asha', skill: 0.9, habit: 0.75 },
  { name: 'Rohan Mehta', username: 'rohan', skill: 0.8, habit: 0.55 },
  { name: 'Priya Nair', username: 'priya', skill: 0.85, habit: 0.65 },
  { name: 'Karthik Raman', username: 'karthik', skill: 0.7, habit: 0.4 },
  { name: 'Meera Iyer', username: 'meera', skill: 0.75, habit: 0.5 },
  { name: 'Arjun Singh', username: 'arjun', skill: 0.6, habit: 0.3 },
  { name: 'Divya Menon', username: 'divya', skill: 0.65, habit: 0.45 },
  { name: 'Vikram Rao', username: 'vikram', skill: 0.55, habit: 0.25 },
  { name: 'Sneha Pillai', username: 'sneha', skill: 0.8, habit: 0.6 },
  { name: 'Farhan Ali', username: 'farhan', skill: 0.5, habit: 0.2 },
  { name: 'Lakshmi Subramanian', username: 'lakshmi', skill: 0.7, habit: 0.35 },
  { name: 'Nikhil Joshi', username: 'nikhil', skill: 0.6, habit: 0.5 },
];

// Courses the demo learners sign up for, so these leaderboards fill up
const POPULAR = [
  'web-development-101', 'machine-learning', 'python-for-data-science',
  'data-structures-and-algorithms', 'full-stack-development-mern', 'cloud-computing',
  'digital-electronics', 'electric-vehicle-technology', 'everyday-algebra',
  'business-analytics', 'strength-of-materials', 'engineering-thermodynamics',
];

const REMARKS = [
  { energy: 5, topic: 'Machine Learning', tags: ['clear', 'more examples'], text: 'The bias–variance material finally made overfitting click for me. More worked examples would be great!' },
  { energy: 4, topic: 'Web Development 101', tags: ['helpful'], text: 'Flexbox vs grid explained in one page. Bookmarking this.' },
  { energy: 3, topic: 'Data Structures & Algorithms', tags: ['hard'], text: 'Dynamic programming is still tough. A step-by-step trace of one problem would help.' },
  { energy: 4, topic: 'Cloud Computing', tags: ['practical'], text: 'Loved the cost optimisation tips — switching off dev environments at night saves real money.' },
  { energy: 5, topic: 'Everyday Algebra', tags: ['fun'], text: 'The percentages section with GST examples is super useful in daily life.' },
];

/* Small seeded random generator (mulberry32) so runs are repeatable */
function randomFrom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Removes every demo account and what it owns. Returns how many accounts went. */
export async function clearDemo() {
  const users = await User.find({ username: { $regex: `^${DEMO_PREFIX}` } }, '_id').lean();
  const ids = users.map(u => u._id);
  if (!ids.length) return 0;
  await Promise.all([
    Registration.deleteMany({ user: { $in: ids } }),
    QuizAttempt.deleteMany({ user: { $in: ids } }),
    ActivityDay.deleteMany({ user: { $in: ids } }),
    Remark.deleteMany({ user: { $in: ids } }),
    Remark.updateMany({}, { $pull: { plusOnes: { $in: ids } } }),
  ]);
  await User.deleteMany({ _id: { $in: ids } });
  return ids.length;
}

export async function seedDemo({ now = new Date(), seed = 2026 } = {}) {
  const random = randomFrom(seed);
  const pick = list => list[Math.floor(random() * list.length)];
  const between = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1));
  const daysAgo = n => new Date(now.getTime() - n * 86_400_000);

  const courses = await Course.find({ slug: { $in: POPULAR } }).lean();
  if (!courses.length) throw new Error('No courses found. Run `npm run seed` first.');
  const questionsByCourse = new Map();
  for (const c of courses) {
    questionsByCourse.set(String(c._id), await Question.find({ course: c._id }).select('+answerIndex').lean());
  }
  const materialIds = new Map();
  for (const c of courses) {
    const rows = await mongoose.model('StudyMaterial').find({ course: c._id }, '_id').sort('order').lean();
    materialIds.set(String(c._id), rows.map(r => r._id));
  }

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const today = dayKey(now, config.timeZone);
  const totals = { users: 0, registrations: 0, attempts: 0, activeDays: 0 };

  for (const learner of LEARNERS) {
    const user = await User.create({
      name: learner.name,
      username: `${DEMO_PREFIX}${learner.username}`,
      email: `${DEMO_PREFIX}${learner.username}@gmail.com`,
      passwordHash,
    });
    totals.users += 1;

    // 4–6 distinct courses each
    const mine = [...courses].sort(() => random() - 0.5).slice(0, between(4, 6));
    const registrations = [];
    for (const course of mine) {
      const registeredAt = daysAgo(between(20, 330));
      const materials = materialIds.get(String(course._id));
      const registration = await Registration.create({
        registerId: await nextRegisterId(course.department, registeredAt),
        user: user._id,
        course: course._id,
        registeredAt,
        completedMaterials: materials.slice(0, between(1, materials.length)),
      });
      registrations.push({ registration, course });
      totals.registrations += 1;

      // 1–3 submitted quiz attempts after registering
      const attempts = between(1, 3);
      const sinceReg = Math.floor((now - registeredAt) / 86_400_000);
      for (let n = 0; n < attempts; n += 1) {
        const pool = [...questionsByCourse.get(String(course._id))].sort(() => random() - 0.5)
          .slice(0, QUESTIONS_PER_QUIZ);
        const startedAt = daysAgo(between(0, Math.max(0, sinceReg - 1)));
        let clock = startedAt.getTime();
        // later attempts go a little better
        const chance = Math.min(0.98, learner.skill + n * 0.05 + (random() - 0.5) * 0.15);
        const answers = pool.map(q => {
          const correct = random() < chance;
          const secondsTaken = between(5, 26);
          clock += secondsTaken * 1000;
          const choice = correct ? q.answerIndex : (q.answerIndex + between(1, 3)) % 4;
          return { question: q._id, choice, correct, answeredAt: new Date(clock), secondsTaken };
        });
        const marks = answers.filter(a => a.correct).length;
        await QuizAttempt.create({
          user: user._id,
          course: course._id,
          registration: registration._id,
          registerId: registration.registerId,
          questionIds: pool.map(q => q._id),
          answers,
          startedAt,
          expiresAt: new Date(startedAt.getTime() + timeLimitSec(pool.length) * 1000),
          submittedAt: new Date(clock),
          status: 'submitted',
          marks,
          totalMarks: pool.length,
          percentage: percentage(marks, pool.length),
          timeTakenSec: Math.round((clock - startedAt.getTime()) / 1000),
        });
        totals.attempts += 1;
      }
    }

    // A year of learning time, only on courses already registered that day
    const days = [];
    for (let back = 364; back >= 0; back -= 1) {
      const key = addDays(today, -back);
      const open = registrations.filter(r => dayKey(r.registration.registeredAt, config.timeZone) <= key);
      if (!open.length || random() >= learner.habit) continue;
      // most study days land near or above the 1-hour mark, some are short
      const minutes = random() < 0.65 ? between(55, 150) : between(10, 50);
      const seconds = minutes * 60;
      const first = pick(open);
      const second = pick(open);
      const split = first === second ? seconds : Math.round(seconds * 0.6);
      const byCourse = { [String(first.course._id)]: split };
      if (second !== first) byCourse[String(second.course._id)] = seconds - split;
      days.push({ user: user._id, day: key, seconds, byCourse });
    }
    if (days.length) await ActivityDay.insertMany(days);
    totals.activeDays += days.length;
  }

  // A few notes on the feedback wall, with some +1s between demo learners
  const demoUsers = await User.find({ username: { $regex: `^${DEMO_PREFIX}` } }, '_id').lean();
  const bySlugTitle = new Map(courses.map(c => [c.title, c._id]));
  for (const [i, note] of REMARKS.entries()) {
    await Remark.create({
      ...note,
      user: demoUsers[i % demoUsers.length]._id,
      course: bySlugTitle.get(note.topic),
      plusOnes: demoUsers.filter(() => random() < 0.3).map(u => u._id),
      createdAt: daysAgo(between(1, 40)),
    });
  }

  return totals;
}

// Run directly: npm run seed:demo
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    await connectDb(config.mongoUri);
  } catch (err) {
    console.error(`Could not connect to MongoDB at ${config.mongoUri}: ${err.message}`);
    process.exit(1);
  }
  await mongoose.connection.syncIndexes();
  const removed = await clearDemo();
  const totals = await seedDemo();
  console.log(`Removed ${removed} old demo account(s).`);
  console.log(`Added ${totals.users} demo learners, ${totals.registrations} registrations, ${totals.attempts} quiz attempts and ${totals.activeDays} days of activity.`);
  console.log(`Demo logins: demo_asha, demo_rohan, … (password ${DEMO_PASSWORD})`);
  await disconnectDb();
}
