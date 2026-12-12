import { Router } from 'express';
import { notFound } from '../errors.js';
import { validateBody } from '../middleware/validate.js';
import { Course, Registration, StudyMaterial } from '../models/index.js';
import { courseSummary, findCourse, registerForCourse, requireRegistration } from '../services/registrations.js';
import { completeSchema, courseRefSchema } from '../validation.js';

/* Course registration and study materials */
export const learningRouter = Router();

const registrationView = (reg, course) => ({
  registerId: reg.registerId,
  registeredAt: reg.registeredAt,
  course: courseSummary(course),
  materialsDone: reg.completedMaterials.length,
});

learningRouter.post('/registrations', validateBody(courseRefSchema), async (req, res) => {
  const course = await findCourse(req.body.courseSlug);
  const registration = await registerForCourse(req.user._id, course);
  res.status(201).json({ registration: registrationView(registration, course) });
});

learningRouter.get('/registrations/me', async (req, res) => {
  const list = await Registration.find({ user: req.user._id }).sort({ registeredAt: -1 });
  const courses = await Course.find({ _id: { $in: list.map(r => r.course) } });
  const byId = new Map(courses.map(c => [c.id, c]));
  res.json({ registrations: list.map(r => registrationView(r, byId.get(String(r.course)))) });
});

learningRouter.get('/courses/:slug/materials', async (req, res) => {
  const course = await findCourse(req.params.slug);
  const materials = await StudyMaterial.find({ course: course._id }).sort({ order: 1 }).lean();
  // Not registered: the page may show the titles, locked, but nothing else
  const registration = await requireRegistration(req.user._id, course, {
    materialTitles: materials.map(m => m.title),
  });
  const done = new Set(registration.completedMaterials.map(String));
  res.json({
    course: courseSummary(course),
    registration: { registerId: registration.registerId, registeredAt: registration.registeredAt },
    materials: materials.map(m => ({
      id: String(m._id),
      order: m.order,
      title: m.title,
      summary: m.summary,
      content: m.content,
      estimatedMinutes: m.estimatedMinutes,
      done: done.has(String(m._id)),
    })),
  });
});

learningRouter.post('/courses/:slug/materials/:id/complete', validateBody(completeSchema), async (req, res) => {
  const course = await findCourse(req.params.slug);
  const registration = await requireRegistration(req.user._id, course);
  const material = await StudyMaterial.findOne({ _id: req.params.id, course: course._id });
  if (!material) throw notFound('That study material');

  const update = req.body.done
    ? { $addToSet: { completedMaterials: material._id } }
    : { $pull: { completedMaterials: material._id } };
  const saved = await Registration.findByIdAndUpdate(registration._id, update, { returnDocument: 'after' });
  res.json({ materialId: material.id, done: req.body.done, materialsDone: saved.completedMaterials.length, materialsTotal: course.materialsCount });
});
