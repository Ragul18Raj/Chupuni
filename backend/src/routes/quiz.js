import { Router } from 'express';
import { validateBody } from '../middleware/validate.js';
import { Course, QuizAttempt } from '../models/index.js';
import { answerQuestion, attemptView, finalize, loadAttempt, resultView, startAttempt } from '../services/quiz.js';
import { leaderboard } from '../services/ranking.js';
import { findCourse, requireRegistration } from '../services/registrations.js';
import { answerSchema } from '../validation.js';

export const quizRouter = Router();

/* Starts a quiz on a registered course, or resumes the unfinished one */
quizRouter.post('/courses/:slug/quiz-attempts', async (req, res) => {
  const course = await findCourse(req.params.slug);
  const registration = await requireRegistration(req.user._id, course);
  const { attempt, resumed } = await startAttempt(req.user, course, registration);
  res.status(resumed ? 200 : 201).json({ attempt: await attemptView(attempt), resumed });
});

quizRouter.get('/quiz-attempts/me', async (req, res) => {
  const filter = { user: req.user._id, status: 'submitted' };
  if (req.query.course) filter.course = (await findCourse(String(req.query.course)))._id;
  const attempts = await QuizAttempt.find(filter).sort({ submittedAt: -1 }).limit(100).populate('course', 'slug title').lean();
  res.json({
    attempts: attempts.map(a => ({
      id: String(a._id),
      course: { slug: a.course.slug, title: a.course.title },
      registerId: a.registerId,
      marks: a.marks,
      totalMarks: a.totalMarks,
      percentage: a.percentage,
      timeTakenSec: a.timeTakenSec,
      submittedAt: a.submittedAt,
    })),
  });
});

quizRouter.post('/quiz-attempts/:id/answers', validateBody(answerSchema), async (req, res) => {
  const attempt = await loadAttempt(req.params.id, req.user._id);
  res.json(await answerQuestion(attempt, req.body));
});

/* Finishes the attempt (again is fine: it returns the same result) */
quizRouter.post('/quiz-attempts/:id/submit', async (req, res) => {
  const attempt = await finalize(await loadAttempt(req.params.id, req.user._id));
  const course = await Course.findById(attempt.course);
  res.json({ result: await resultView(attempt, course) });
});

quizRouter.get('/quiz-attempts/:id', async (req, res) => {
  const attempt = await loadAttempt(req.params.id, req.user._id);
  if (attempt.status === 'in_progress' && attempt.expiresAt < new Date()) await finalize(attempt);
  if (attempt.status === 'in_progress') return res.json({ attempt: await attemptView(attempt) });
  const course = await Course.findById(attempt.course);
  res.json({ result: await resultView(attempt, course) });
});

/* Course ranking: the top 10 learners by best attempt, and the caller's place */
quizRouter.get('/courses/:slug/leaderboard', async (req, res) => {
  const course = await findCourse(req.params.slug);
  res.json({ course: { slug: course.slug, title: course.title }, ...(await leaderboard(course, req.user._id)) });
});
