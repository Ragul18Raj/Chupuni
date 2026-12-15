import { z } from 'zod';

/* The sign-up and log-in rules. The frontend repeats them (lib/accounts.js)
   for instant feedback, but these are the ones that count. */
export const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;
export const GMAIL_PATTERN = /^[a-z0-9._%+-]+@gmail\.com$/;
export const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,72}$/;

export const registerSchema = z.object({
  name: z.string().trim()
    .min(2, 'Enter your name (2 letters or more).')
    .max(60, 'Keep your name under 60 characters.'),
  username: z.string().trim().toLowerCase()
    .regex(USERNAME_PATTERN, 'Use 3–20 letters, numbers or underscores.'),
  email: z.string().trim().toLowerCase()
    .regex(GMAIL_PATTERN, 'Please enter a valid Gmail address.'),
  password: z.string()
    .regex(PASSWORD_PATTERN, 'Use 8–72 characters with uppercase, lowercase and a number.'),
});

export const loginSchema = z.object({
  identifier: z.string().trim().toLowerCase().min(1, 'Enter your username or email.'),
  password: z.string().min(1, 'Enter your password.'),
});

export const courseRefSchema = z.object({
  courseSlug: z.string().trim().min(1, 'Choose a course.'),
});

export const completeSchema = z.object({ done: z.boolean() });

export const answerSchema = z.object({
  questionId: z.string().regex(/^[a-f0-9]{24}$/, 'Unknown question.'),
  choice: z.number().int().min(-1).max(3),
});

export const heartbeatSchema = z.object({ courseSlug: z.string().trim().min(1) });

export const remarkSchema = z.object({
  energy: z.number().int().min(1, 'Pick a session energy first.').max(5),
  topic: z.string().trim().min(1).max(60),
  tags: z.array(z.string().trim().max(40)).max(6).default([]),
  text: z.string().trim()
    .min(3, 'Write a few words — even “more examples please” helps.')
    .max(280, 'Keep it under 280 characters.'),
  courseSlug: z.string().trim().optional(),
});

export const chatSchema = z.object({
  // Optional: focus the assistant on one registered course
  courseSlug: z.string().trim().min(1).optional(),
  // The conversation so far, oldest first; it must end with the learner's question
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().trim().min(1).max(2000, 'Keep each message under 2000 characters.'),
  })).min(1, 'Write a message first.').max(12)
    .refine(list => list.at(-1).role === 'user', 'The last message must be yours.'),
});
