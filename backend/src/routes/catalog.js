import { Router } from 'express';
import { DEPARTMENTS } from '../departments.js';
import { optionalAuth } from '../middleware/auth.js';
import { Course, Registration, StudyMaterial } from '../models/index.js';
import { courseSummary, findCourse } from '../services/registrations.js';

export const catalogRouter = Router();

const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const SORT = { department: 1, order: 1, title: 1 };

/* course id -> { registerId, registeredAt } for the logged-in learner */
async function registrationsByCourse(user) {
  if (!user) return new Map();
  const list = await Registration.find({ user: user._id }, 'course registerId registeredAt').lean();
  return new Map(list.map(r => [String(r.course), { registerId: r.registerId, registeredAt: r.registeredAt }]));
}

catalogRouter.get('/departments', async (_req, res) => {
  const counts = await Course.aggregate([{ $group: { _id: '$department', count: { $sum: 1 } } }]);
  const byId = new Map(counts.map(c => [c._id, c.count]));
  res.json({ departments: DEPARTMENTS.map(d => ({ ...d, courseCount: byId.get(d.id) ?? 0 })) });
});

catalogRouter.get('/courses', optionalAuth, async (req, res) => {
  const filter = {};
  const department = String(req.query.department ?? '').toUpperCase();
  if (department && department !== 'ALL') filter.department = department;
  const q = String(req.query.q ?? '').trim();
  if (q) {
    const re = new RegExp(escapeRegex(q), 'i');
    filter.$or = [{ title: re }, { domain: re }, { keywords: re }, { description: re }, { department: re }];
  }
  const [courses, registered] = await Promise.all([Course.find(filter).sort(SORT), registrationsByCourse(req.user)]);
  res.json({
    courses: courses.map(c => ({ ...courseSummary(c), registration: registered.get(c.id) ?? null })),
  });
});

catalogRouter.get('/courses/:slug', optionalAuth, async (req, res) => {
  const course = await findCourse(req.params.slug);
  const registered = await registrationsByCourse(req.user);
  res.json({ course: { ...courseSummary(course), registration: registered.get(course.id) ?? null } });
});

/* Ctrl+K search: courses for everyone, plus materials of the learner's
   registered courses */
catalogRouter.get('/search', optionalAuth, async (req, res) => {
  const q = String(req.query.q ?? '').trim();
  if (!q) return res.json({ courses: [], materials: [] });
  const re = new RegExp(escapeRegex(q), 'i');
  const courses = await Course.find({ $or: [{ title: re }, { domain: re }, { keywords: re }, { department: re }] })
    .sort(SORT).limit(8);

  let materials = [];
  if (req.user) {
    const registered = await Registration.find({ user: req.user._id }, 'course').lean();
    const found = await StudyMaterial.find({ course: { $in: registered.map(r => r.course) }, $or: [{ title: re }, { summary: re }] })
      .populate('course', 'slug title').limit(8).lean();
    materials = found.map(m => ({ id: String(m._id), title: m.title, summary: m.summary, course: { slug: m.course.slug, title: m.course.title } }));
  }
  res.json({ courses: courses.map(courseSummary), materials });
});
