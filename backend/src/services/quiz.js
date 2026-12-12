import { ApiError, notFound } from '../errors.js';
import { Question, QuizAttempt, StudyMaterial } from '../models/index.js';
import { percentage, QUESTIONS_PER_QUIZ, timeLimitSec } from './scoring.js';

export const TIMED_OUT = -1;

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Questions as the learner may see them: no answer, no explanation */
async function publicQuestions(ids) {
  const docs = await Question.find({ _id: { $in: ids } }, 'text snippet options concept').lean();
  const byId = new Map(docs.map(q => [String(q._id), q]));
  return ids.map(id => byId.get(String(id))).filter(Boolean)
    .map(q => ({ id: String(q._id), text: q.text, snippet: q.snippet, options: q.options, concept: q.concept }));
}

export async function attemptView(attempt) {
  return {
    id: attempt.id,
    status: attempt.status,
    startedAt: attempt.startedAt,
    expiresAt: attempt.expiresAt,
    questions: await publicQuestions(attempt.questionIds),
    answers: attempt.answers.map(a => ({ question: String(a.question), choice: a.choice, correct: a.correct })),
  };
}

/* Closes the attempt: unanswered questions count as wrong. Safe to call twice. */
export async function finalize(attempt, now = new Date()) {
  if (attempt.status === 'submitted') return attempt;
  const total = attempt.questionIds.length;
  const marks = attempt.answers.filter(a => a.correct).length;
  const end = now > attempt.expiresAt ? attempt.expiresAt : now;
  attempt.status = 'submitted';
  attempt.submittedAt = end;
  attempt.marks = marks;
  attempt.totalMarks = total;
  attempt.percentage = percentage(marks, total);
  attempt.timeTakenSec = Math.max(0, Math.min(Math.round((end - attempt.startedAt) / 1000), timeLimitSec(total)));
  await attempt.save();
  return attempt;
}

/* Returns the learner's unfinished attempt for this course, or starts one */
export async function startAttempt(user, course, registration, now = new Date()) {
  const open = await QuizAttempt.findOne({ user: user._id, course: course._id, status: 'in_progress' });
  if (open && open.expiresAt > now) return { attempt: open, resumed: true };
  if (open) await finalize(open, now);

  const all = await Question.find({ course: course._id }, '_id').lean();
  if (all.length === 0) throw new ApiError(409, 'NO_QUESTIONS', 'This course has no quiz questions yet.');
  const questionIds = shuffle(all.map(q => q._id)).slice(0, QUESTIONS_PER_QUIZ);
  const attempt = await QuizAttempt.create({
    user: user._id,
    course: course._id,
    registration: registration._id,
    registerId: registration.registerId,
    questionIds,
    startedAt: now,
    expiresAt: new Date(now.getTime() + timeLimitSec(questionIds.length) * 1000),
  });
  return { attempt, resumed: false };
}

export async function loadAttempt(attemptId, userId) {
  const attempt = await QuizAttempt.findById(attemptId);
  if (!attempt || String(attempt.user) !== String(userId)) throw notFound('That quiz attempt');
  return attempt;
}

/* Records one answer and tells the learner whether it was right */
export async function answerQuestion(attempt, { questionId, choice }, now = new Date()) {
  if (attempt.status === 'submitted') {
    throw new ApiError(409, 'ATTEMPT_CLOSED', 'This quiz attempt is already finished.');
  }
  if (now > attempt.expiresAt) {
    await finalize(attempt, now);
    throw new ApiError(409, 'ATTEMPT_EXPIRED', 'Time is up for this attempt. It has been submitted.');
  }
  if (!attempt.questionIds.some(id => String(id) === questionId)) {
    throw new ApiError(400, 'NOT_IN_ATTEMPT', 'That question is not part of this attempt.');
  }
  if (attempt.answers.some(a => String(a.question) === questionId)) {
    throw new ApiError(409, 'ALREADY_ANSWERED', 'You have already answered this question.');
  }

  const question = await Question.findById(questionId).select('+answerIndex +explanation');
  const correct = choice === question.answerIndex;
  const previous = attempt.answers.at(-1)?.answeredAt ?? attempt.startedAt;

  // Saved with a condition, so two quick clicks can't both be recorded
  const saved = await QuizAttempt.updateOne(
    { _id: attempt._id, status: 'in_progress', 'answers.question': { $ne: question._id } },
    { $push: { answers: { question: question._id, choice, correct, answeredAt: now, secondsTaken: Math.round((now - previous) / 1000) } } },
  );
  if (saved.modifiedCount === 0) {
    throw new ApiError(409, 'ALREADY_ANSWERED', 'You have already answered this question.');
  }
  return { correct, answerIndex: question.answerIndex, explanation: question.explanation };
}

/* The finished attempt with every question, the learner's answer, the right
   answer, the explanation and the study material that covers it */
export async function resultView(attempt, course) {
  const questions = await Question.find({ _id: { $in: attempt.questionIds } }).select('+answerIndex +explanation').lean();
  const byId = new Map(questions.map(q => [String(q._id), q]));
  const materials = await StudyMaterial.find({ course: attempt.course }, 'title').lean();
  const materialByTitle = new Map(materials.map(m => [m.title, String(m._id)]));
  const answers = new Map(attempt.answers.map(a => [String(a.question), a]));

  return {
    id: attempt.id,
    course: { slug: course.slug, title: course.title },
    registerId: attempt.registerId,
    marks: attempt.marks,
    totalMarks: attempt.totalMarks,
    percentage: attempt.percentage,
    timeTakenSec: attempt.timeTakenSec,
    startedAt: attempt.startedAt,
    submittedAt: attempt.submittedAt,
    review: attempt.questionIds.map(id => {
      const q = byId.get(String(id));
      const a = answers.get(String(id));
      return {
        id: String(id),
        text: q.text,
        snippet: q.snippet,
        options: q.options,
        answerIndex: q.answerIndex,
        explanation: q.explanation,
        concept: q.concept,
        materialId: materialByTitle.get(q.concept) ?? null,
        choice: a ? a.choice : null, // null = never answered
        correct: Boolean(a?.correct),
      };
    }),
  };
}
