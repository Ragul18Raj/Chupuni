import { ApiError, notFound } from '../errors.js';
import { Counter, Course, Registration } from '../models/index.js';

/* CHU-CSE-2026-00042. The number runs on across departments within a year,
   so every register ID in a year is unique on its own. */
export async function nextRegisterId(department, date = new Date()) {
  const year = date.getFullYear();
  const counter = await Counter.findOneAndUpdate(
    { _id: `reg-${year}` },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: 'after' },
  );
  return `CHU-${department}-${year}-${String(counter.seq).padStart(5, '0')}`;
}

export async function findCourse(slug) {
  const course = await Course.findOne({ slug });
  if (!course) throw notFound('That course');
  return course;
}

/* Registers the learner. If they already are registered (even by a request
   that raced this one), throws ALREADY_REGISTERED with the existing ID. */
export async function registerForCourse(userId, course) {
  const existing = await Registration.findOne({ user: userId, course: course._id });
  if (existing) throw alreadyRegistered(existing, course);
  try {
    return await Registration.create({
      registerId: await nextRegisterId(course.department),
      user: userId,
      course: course._id,
    });
  } catch (err) {
    if (err?.code !== 11000) throw err;
    const winner = await Registration.findOne({ user: userId, course: course._id });
    if (!winner) throw err;
    throw alreadyRegistered(winner, course);
  }
}

function alreadyRegistered(registration, course) {
  return new ApiError(409, 'ALREADY_REGISTERED', `You are already registered for ${course.title}.`, {
    details: { registerId: registration.registerId, registeredAt: registration.registeredAt },
  });
}

/* The learner's registration, or a NOT_REGISTERED error the page can show */
export async function requireRegistration(userId, course, details = {}) {
  const registration = await Registration.findOne({ user: userId, course: course._id });
  if (!registration) {
    throw new ApiError(403, 'NOT_REGISTERED', `You are not registered for ${course.title}. Register to unlock its study materials and quiz.`, {
      details: { course: courseSummary(course), ...details },
    });
  }
  return registration;
}

export function courseSummary(course) {
  return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    department: course.department,
    domain: course.domain,
    level: course.level,
    description: course.description,
    keywords: course.keywords,
    estimatedHours: course.estimatedHours,
    art: course.art,
    materialsCount: course.materialsCount,
    questionsCount: course.questionsCount,
  };
}
