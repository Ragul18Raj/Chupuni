import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { ActivityDay, QuizAttempt, Registration, User } from '../src/models/index.js';
import { recordHeartbeat } from '../src/services/activity.js';
import { app, makeCourse, signUp, useTestDatabase } from './helpers.js';

useTestDatabase();

/* Answers every question of an attempt; `rightCount` of them correctly */
async function playQuiz(agent, slug, rightCount) {
  const start = await agent.post(`/api/courses/${slug}/quiz-attempts`).expect(201);
  const { attempt } = start.body;
  for (const [n, q] of attempt.questions.entries()) {
    await agent.post(`/api/quiz-attempts/${attempt.id}/answers`)
      .send({ questionId: q.id, choice: n < rightCount ? 1 : 0 }).expect(200);
  }
  const done = await agent.post(`/api/quiz-attempts/${attempt.id}/submit`).expect(200);
  return done.body.result;
}

describe('sign-up and log-in', () => {
  it('explains every invalid field', async () => {
    const res = await request(app).post('/api/auth/register')
      .send({ name: 'A', username: 'no spaces!', email: 'a@yahoo.com', password: 'weak' }).expect(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
    expect(Object.keys(res.body.error.fields).sort()).toEqual(['email', 'name', 'password', 'username']);
  });

  it('keeps usernames and emails unique, whatever the letter case', async () => {
    const { details } = await signUp({ username: 'asha_k', email: 'asha.k@gmail.com' });
    const res = await request(app).post('/api/auth/register')
      .send({ ...details, username: 'ASHA_K', email: 'Asha.K@Gmail.com' }).expect(409);
    expect(res.body.error.fields).toHaveProperty('username');
    expect(res.body.error.fields).toHaveProperty('email');

    const check = await request(app).get('/api/auth/username-available?username=Asha_K').expect(200);
    expect(check.body.available).toBe(false);
  });

  it('logs in with the username or the email, and never stores the password', async () => {
    const { details } = await signUp({ username: 'ravi_m', email: 'ravi.m@gmail.com' });
    for (const identifier of ['ravi_m', 'RAVI.M@gmail.com']) {
      const agent = request.agent(app);
      await agent.post('/api/auth/login').send({ identifier, password: details.password }).expect(200);
      const me = await agent.get('/api/auth/me').expect(200);
      expect(me.body.user).toMatchObject({ username: 'ravi_m', name: details.name });
      expect(me.body.user).not.toHaveProperty('passwordHash');
    }
    const bad = await request(app).post('/api/auth/login').send({ identifier: 'ravi_m', password: 'Wrong123' }).expect(401);
    expect(bad.body.error.code).toBe('INVALID_LOGIN');

    const stored = await User.findOne({ username: 'ravi_m' }).select('+passwordHash').lean();
    expect(stored.passwordHash).not.toContain(details.password);
  });

  it('forgets the session on log out', async () => {
    const { agent } = await signUp();
    await agent.post('/api/auth/logout').expect(204);
    await agent.get('/api/auth/me').expect(401);
  });
});

describe('course registration', () => {
  it('gives each registration a unique register ID and refuses a second one', async () => {
    const { course } = await makeCourse({ department: 'ECE' });
    const { agent } = await signUp();
    const first = await agent.post('/api/registrations').send({ courseSlug: course.slug }).expect(201);
    expect(first.body.registration.registerId).toMatch(/^CHU-ECE-\d{4}-\d{5}$/);

    const again = await agent.post('/api/registrations').send({ courseSlug: course.slug }).expect(409);
    expect(again.body.error.code).toBe('ALREADY_REGISTERED');
    expect(again.body.error.details.registerId).toBe(first.body.registration.registerId);

    const list = await agent.get('/api/courses').expect(200);
    expect(list.body.courses.find(c => c.slug === course.slug).registration.registerId).toBe(first.body.registration.registerId);
  });

  it('stays at one registration when the same request arrives twice at once', async () => {
    const { course } = await makeCourse();
    const { agent, user } = await signUp();
    const results = await Promise.all([1, 2, 3].map(() => agent.post('/api/registrations').send({ courseSlug: course.slug })));
    expect(results.map(r => r.status).sort()).toEqual([201, 409, 409]);
    expect(await Registration.countDocuments({ user: user.id, course: course._id })).toBe(1);
  });

  it('numbers registrations from different learners in sequence', async () => {
    const { course } = await makeCourse();
    const ids = [];
    for (let i = 0; i < 3; i++) {
      const { agent } = await signUp();
      ids.push((await agent.post('/api/registrations').send({ courseSlug: course.slug })).body.registration.registerId);
    }
    const numbers = ids.map(id => Number(id.slice(-5)));
    expect(new Set(ids).size).toBe(3);
    expect(numbers[1] - numbers[0]).toBe(1);
    expect(numbers[2] - numbers[1]).toBe(1);
  });
});

describe('study materials', () => {
  it('locks the materials until the learner registers', async () => {
    const { course, materials } = await makeCourse();
    const { agent } = await signUp();
    const locked = await agent.get(`/api/courses/${course.slug}/materials`).expect(403);
    expect(locked.body.error.code).toBe('NOT_REGISTERED');
    expect(locked.body.error.details.materialTitles).toHaveLength(5);
    expect(JSON.stringify(locked.body)).not.toContain('Content.');

    await agent.post('/api/registrations').send({ courseSlug: course.slug }).expect(201);
    const open = await agent.get(`/api/courses/${course.slug}/materials`).expect(200);
    expect(open.body.materials).toHaveLength(5);

    const marked = await agent.post(`/api/courses/${course.slug}/materials/${materials[0].id}/complete`).send({ done: true }).expect(200);
    expect(marked.body).toMatchObject({ done: true, materialsDone: 1, materialsTotal: 5 });
  });

  it('refuses logged-out visitors', async () => {
    const { course } = await makeCourse();
    await request(app).get(`/api/courses/${course.slug}/materials`).expect(401);
  });
});

describe('quiz attempts', () => {
  it('only starts on a registered course and never sends the answers early', async () => {
    const { course } = await makeCourse();
    const { agent } = await signUp();
    const refused = await agent.post(`/api/courses/${course.slug}/quiz-attempts`).expect(403);
    expect(refused.body.error.code).toBe('NOT_REGISTERED');

    await agent.post('/api/registrations').send({ courseSlug: course.slug });
    const { body } = await agent.post(`/api/courses/${course.slug}/quiz-attempts`).expect(201);
    expect(body.attempt.questions).toHaveLength(10);
    expect(JSON.stringify(body)).not.toMatch(/answerIndex|explanation|Because b/);

    // asking again resumes the same attempt
    const resumed = await agent.post(`/api/courses/${course.slug}/quiz-attempts`).expect(200);
    expect(resumed.body.attempt.id).toBe(body.attempt.id);
  });

  it('marks on the server, accepts one answer per question and saves marks and time', async () => {
    const { course } = await makeCourse();
    const { agent, user } = await signUp();
    await agent.post('/api/registrations').send({ courseSlug: course.slug });
    const { body } = await agent.post(`/api/courses/${course.slug}/quiz-attempts`).expect(201);
    const [q1, q2] = body.attempt.questions;
    const url = `/api/quiz-attempts/${body.attempt.id}/answers`;

    const right = await agent.post(url).send({ questionId: q1.id, choice: 1 }).expect(200);
    expect(right.body).toMatchObject({ correct: true, answerIndex: 1, explanation: 'Because b.' });
    const twice = await agent.post(url).send({ questionId: q1.id, choice: 0 }).expect(409);
    expect(twice.body.error.code).toBe('ALREADY_ANSWERED');
    const timedOut = await agent.post(url).send({ questionId: q2.id, choice: -1 }).expect(200);
    expect(timedOut.body.correct).toBe(false);

    const { body: done } = await agent.post(`/api/quiz-attempts/${body.attempt.id}/submit`).expect(200);
    expect(done.result).toMatchObject({ marks: 1, totalMarks: 10, percentage: 10 });
    expect(done.result.review).toHaveLength(10);
    expect(done.result.review.filter(r => r.choice === null)).toHaveLength(8);

    const saved = await QuizAttempt.findById(body.attempt.id).lean();
    expect(saved).toMatchObject({ status: 'submitted', marks: 1, totalMarks: 10, percentage: 10 });
    expect(saved.timeTakenSec).toBeGreaterThanOrEqual(0);
    expect(saved.registerId).toMatch(/^CHU-/);
    expect(String(saved.user)).toBe(user.id);

    // another learner can't see it
    const { agent: other } = await signUp();
    await other.get(`/api/quiz-attempts/${body.attempt.id}`).expect(404);
  });

  it('refuses answers after the deadline and submits the attempt', async () => {
    const { course } = await makeCourse();
    const { agent } = await signUp();
    await agent.post('/api/registrations').send({ courseSlug: course.slug });
    const { body } = await agent.post(`/api/courses/${course.slug}/quiz-attempts`).expect(201);
    await QuizAttempt.updateOne({ _id: body.attempt.id }, { expiresAt: new Date(Date.now() - 1000) });

    const late = await agent.post(`/api/quiz-attempts/${body.attempt.id}/answers`)
      .send({ questionId: body.attempt.questions[0].id, choice: 1 }).expect(409);
    expect(late.body.error.code).toBe('ATTEMPT_EXPIRED');
    expect((await QuizAttempt.findById(body.attempt.id).lean()).status).toBe('submitted');
  });
});

describe('ranking and progress', () => {
  it('ranks learners on a course by their best attempt', async () => {
    const { course, materials } = await makeCourse();
    const players = [];
    for (const right of [9, 6, 3]) {
      const player = await signUp();
      await player.agent.post('/api/registrations').send({ courseSlug: course.slug });
      await playQuiz(player.agent, course.slug, right);
      players.push(player);
    }
    // the third learner tries again and does best of all
    await playQuiz(players[2].agent, course.slug, 10);

    const board = await players[1].agent.get(`/api/courses/${course.slug}/leaderboard`).expect(200);
    expect(board.body.totalRanked).toBe(3);
    expect(board.body.top.map(e => [e.username, e.percentage, e.rank])).toEqual([
      [players[2].user.username, 100, 1],
      [players[0].user.username, 90, 2],
      [players[1].user.username, 60, 3],
    ]);
    expect(board.body.me).toMatchObject({ rank: 3, percentile: 100, isMe: true });

    // the dashboard shows the same rank, the marks and the completion level
    for (const m of materials) {
      await players[1].agent.post(`/api/courses/${course.slug}/materials/${m.id}/complete`).send({ done: true });
    }
    const { body } = await players[1].agent.get('/api/progress/me').expect(200);
    expect(body.summary).toMatchObject({ enrolled: 1, completed: 1, attempts: 1, averageBest: 60, grade: 'B' });
    expect(body.courses[0]).toMatchObject({
      materialsDone: 5, materialsTotal: 5, completion: 100, level: 'Completed',
      best: { marks: 6, totalMarks: 10, percentage: 60 }, rank: { rank: 3, total: 3 },
    });
    expect(body.history).toHaveLength(1);
    expect(body.weakSpots.length).toBeGreaterThan(0);
  });
});

describe('learning time', () => {
  it('only counts time on registered courses, and adds up a day', async () => {
    const { course } = await makeCourse();
    const { agent, user } = await signUp();
    const before = await agent.post('/api/activity/heartbeat').send({ courseSlug: course.slug }).expect(200);
    expect(before.body.counted).toBe(0);

    await agent.post('/api/registrations').send({ courseSlug: course.slug });
    const start = new Date('2026-06-15T04:00:00Z');
    await recordHeartbeat(user.id, course.id, start);
    for (let minute = 1; minute <= 65; minute++) {
      await recordHeartbeat(user.id, course.id, new Date(start.getTime() + minute * 60_000));
    }
    const day = await ActivityDay.findOne({ user: user.id, day: '2026-06-15' }).lean();
    expect(day.seconds).toBe(65 * 60);
    expect(day.byCourse[course.id]).toBe(65 * 60);

    const { body } = await agent.get('/api/activity/consistency?months=12').expect(200);
    expect(body.thresholdMinutes).toBe(60);
    expect(body.months).toHaveLength(12);
  });
});

describe('feedback wall', () => {
  it('posts, +1s and only lets the author remove a remark', async () => {
    const author = await signUp();
    const reader = await signUp();
    const posted = await author.agent.post('/api/remarks').send({ energy: 4, topic: 'General', tags: [], text: 'Great course!' }).expect(201);
    const id = posted.body.remark.id;

    const plus = await reader.agent.post(`/api/remarks/${id}/plus`).expect(200);
    expect(plus.body.remark).toMatchObject({ plus: 1, plussed: true, mine: false });
    await reader.agent.delete(`/api/remarks/${id}`).expect(403);
    await author.agent.delete(`/api/remarks/${id}`).expect(204);
  });
});
