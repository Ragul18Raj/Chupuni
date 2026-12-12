import { Course, Question, QuizAttempt, Registration, StudyMaterial } from '../models/index.js';
import { courseSummary } from './registrations.js';
import { rankCourses, rankOf } from './ranking.js';
import { bestOf, completionPercent, gradeFor, levelFor, PASS_PERCENT } from './scoring.js';

/* Everything on the Remarks dashboard for one learner */
export async function progressFor(userId) {
  const registrations = await Registration.find({ user: userId }).sort({ registeredAt: 1 }).lean();
  const courseIds = registrations.map(r => r.course);
  const [courses, attempts, ranked] = await Promise.all([
    Course.find({ _id: { $in: courseIds } }),
    QuizAttempt.find({ user: userId, status: 'submitted' }).sort({ submittedAt: 1 }).lean(),
    rankCourses(courseIds),
  ]);
  const courseById = new Map(courses.map(c => [c.id, c]));

  const rows = registrations.map(reg => {
    const course = courseById.get(String(reg.course));
    const mine = attempts.filter(a => String(a.course) === String(reg.course));
    const best = bestOf(mine);
    const materialsDone = reg.completedMaterials.length;
    const materialsTotal = course.materialsCount;
    const completion = completionPercent({ materialsDone, materialsTotal, quizPassed: Boolean(best && best.percentage >= PASS_PERCENT) });
    return {
      course: courseSummary(course),
      registerId: reg.registerId,
      registeredAt: reg.registeredAt,
      materialsDone,
      materialsTotal,
      attempts: mine.length,
      lastAttemptAt: mine.at(-1)?.submittedAt ?? null,
      best: best && {
        marks: best.marks, totalMarks: best.totalMarks, percentage: best.percentage,
        timeTakenSec: best.timeTakenSec, submittedAt: best.submittedAt,
      },
      completion,
      level: levelFor(completion),
      rank: rankOf(ranked.get(String(reg.course)), userId),
    };
  });

  const tried = rows.filter(r => r.best);
  const averageBest = tried.length ? Math.round(tried.reduce((s, r) => s + r.best.percentage, 0) / tried.length) : null;

  return {
    summary: {
      enrolled: rows.length,
      completed: rows.filter(r => r.level === 'Completed').length,
      attempts: attempts.length,
      averageBest,
      grade: averageBest === null ? null : gradeFor(averageBest),
    },
    courses: rows,
    history: attempts.slice(-60).map(a => {
      const course = courseById.get(String(a.course));
      return {
        id: String(a._id),
        course: { slug: course?.slug, title: course?.title },
        marks: a.marks,
        totalMarks: a.totalMarks,
        percentage: a.percentage,
        timeTakenSec: a.timeTakenSec,
        submittedAt: a.submittedAt,
      };
    }),
    weakSpots: await weakSpots(attempts, courseById),
  };
}

/* The concepts answered wrongly most often, with the material that covers each */
async function weakSpots(attempts, courseById) {
  const wrong = attempts.flatMap(a => a.answers.filter(x => !x.correct).map(x => x.question));
  if (!wrong.length) return [];
  const questions = await Question.find({ _id: { $in: wrong } }, 'concept course').lean();
  const byId = new Map(questions.map(q => [String(q._id), q]));
  const counts = new Map();
  for (const id of wrong) {
    const q = byId.get(String(id));
    if (!q) continue;
    const key = `${q.course}|${q.concept}`;
    counts.set(key, { course: String(q.course), concept: q.concept, count: (counts.get(key)?.count ?? 0) + 1 });
  }
  const top = [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 8);
  const materials = await StudyMaterial.find({ course: { $in: top.map(t => t.course) } }, 'course title').lean();
  return top.map(t => ({
    concept: t.concept,
    count: t.count,
    course: { slug: courseById.get(t.course)?.slug, title: courseById.get(t.course)?.title },
    materialId: String(materials.find(m => String(m.course) === t.course && m.title === t.concept)?._id ?? '') || null,
  }));
}
