import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { config } from '../src/config.js';
import { QuizAttempt } from '../src/models/index.js';
import { app, makeCourse, signUp, useTestDatabase } from './helpers.js';

useTestDatabase();

/* A fake OpenAI that streams the given words, and remembers what it was sent */
function fakeOpenAI(words = ['Hello', ' there']) {
  const sent = [];
  vi.stubGlobal('fetch', vi.fn(async (_url, init) => {
    sent.push(JSON.parse(init.body));
    const body = words.map(w => `data: ${JSON.stringify({ choices: [{ delta: { content: w } }] })}\n\n`).join('') + 'data: [DONE]\n\n';
    return new Response(body, { status: 200 });
  }));
  return sent;
}

const ask = (agent, extra = {}) => agent.post('/api/chat')
  .send({ messages: [{ role: 'user', content: 'Why is my score low?' }], ...extra })
  .buffer(true).parse((res, done) => { let t = ''; res.on('data', c => { t += c; }); res.on('end', () => done(null, t)); });

afterEach(() => { vi.unstubAllGlobals(); config.aiApiKey = ''; });

describe('study assistant', () => {
  it('needs a login', async () => {
    await request(app).post('/api/chat').send({ messages: [{ role: 'user', content: 'hi' }] }).expect(401);
  });

  it('is off, politely, without an API key', async () => {
    config.aiApiKey = '';
    const { agent } = await signUp();
    const res = await agent.post('/api/chat').send({ messages: [{ role: 'user', content: 'hi' }] }).expect(503);
    expect(res.body.error.code).toBe('CHAT_UNAVAILABLE');
  });

  it('rejects a conversation that does not end with the learner', async () => {
    config.aiApiKey = 'test-key';
    const { agent } = await signUp();
    await agent.post('/api/chat').send({ messages: [{ role: 'assistant', content: 'hi' }] }).expect(400);
  });

  it('streams the reply and grounds it in the learner\'s course and marks', async () => {
    config.aiApiKey = 'test-key';
    const sent = fakeOpenAI();
    const { agent } = await signUp();
    const { course } = await makeCourse();
    await agent.post('/api/registrations').send({ courseSlug: course.slug }).expect(201);

    const res = await ask(agent, { courseSlug: course.slug }).expect(200);
    expect(res.headers['content-type']).toContain('text/event-stream');
    expect(res.body).toContain('"delta":"Hello"');
    expect(res.body).toContain('"done":true');

    const [call] = sent;
    expect(call.stream).toBe(true);
    const system = call.messages[0].content;
    expect(system).toContain('Topic 1');             // study material
    expect(system).toContain(course.title);          // progress row
    expect(system).not.toContain('Because b.');      // quiz explanations never leave the server
  });

  it('keeps the material locked when the learner is not registered', async () => {
    config.aiApiKey = 'test-key';
    const sent = fakeOpenAI();
    const { agent } = await signUp();
    const { course } = await makeCourse();
    await ask(agent, { courseSlug: course.slug }).expect(200);
    expect(sent[0].messages[0].content).not.toContain('Topic 1');
    expect(sent[0].messages[0].content).toContain('NOT registered');
  });

  it('refuses to help during a running quiz', async () => {
    config.aiApiKey = 'test-key';
    fakeOpenAI();
    const { agent } = await signUp();
    const { course } = await makeCourse();
    await agent.post('/api/registrations').send({ courseSlug: course.slug }).expect(201);
    await agent.post(`/api/courses/${course.slug}/quiz-attempts`).expect(201);
    expect(await QuizAttempt.countDocuments({ status: 'in_progress' })).toBeGreaterThan(0);
    const res = await agent.post('/api/chat').send({ courseSlug: course.slug, messages: [{ role: 'user', content: 'answer?' }] }).expect(409);
    expect(res.body.error.code).toBe('QUIZ_IN_PROGRESS');
  });

  it('turns an OpenAI outage into a friendly error', async () => {
    config.aiApiKey = 'test-key';
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{}', { status: 429 })));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { agent } = await signUp();
    const res = await agent.post('/api/chat').send({ messages: [{ role: 'user', content: 'hi' }] }).expect(503);
    expect(res.body.error.code).toBe('CHAT_UPSTREAM');
  });
});
