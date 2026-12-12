import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll } from 'vitest';
import { createApp } from '../src/app.js';
import { Course, Question, StudyMaterial } from '../src/models/index.js';

/* Tests run against a real MongoDB (local by default, or MONGODB_TEST_URI),
   each test file in a database of its own that is dropped afterwards. */
const BASE = process.env.MONGODB_TEST_URI ?? 'mongodb://127.0.0.1:27017';

export function useTestDatabase() {
  beforeAll(async () => {
    const name = `chupuni_test_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    await mongoose.connect(`${BASE}/${name}`, { serverSelectionTimeoutMS: 5000 });
    await mongoose.connection.syncIndexes();
  });
  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });
}

export const app = createApp();

/* A logged-in browser: the agent keeps the session cookie between requests */
export async function signUp(overrides = {}) {
  const n = Math.random().toString(36).slice(2, 8);
  const details = {
    name: 'Test Learner', username: `learner_${n}`, email: `learner.${n}@gmail.com`, password: 'Passw0rd1', ...overrides,
  };
  const agent = request.agent(app);
  const res = await agent.post('/api/auth/register').send(details);
  if (res.status !== 201) throw new Error(`sign-up failed: ${JSON.stringify(res.body)}`);
  return { agent, user: res.body.user, details };
}

/* One small course: 5 materials and 12 questions (answer is always option 1) */
export async function makeCourse({ slug = `course-${Math.random().toString(36).slice(2, 8)}`, department = 'CSE' } = {}) {
  const course = await Course.create({
    slug, title: `Course ${slug}`, department, domain: 'Testing', level: 'Beginner',
    description: 'A course for tests.', keywords: ['test'], estimatedHours: 2, materialsCount: 5, questionsCount: 12,
  });
  const materials = await StudyMaterial.insertMany(Array.from({ length: 5 }, (_, i) => ({
    course: course._id, order: i + 1, title: `Topic ${i + 1}`, summary: 'Summary.', content: 'Content.', estimatedMinutes: 10,
  })));
  await Question.insertMany(Array.from({ length: 12 }, (_, i) => ({
    course: course._id, text: `Question ${i + 1}?`, options: ['a', 'b', 'c', 'd'], answerIndex: 1,
    explanation: 'Because b.', concept: `Topic ${(i % 5) + 1}`,
  })));
  return { course, materials };
}
