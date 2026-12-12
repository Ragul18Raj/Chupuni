import { Router } from 'express';
import { ApiError, notFound } from '../errors.js';
import { validateBody } from '../middleware/validate.js';
import { Course, Remark } from '../models/index.js';
import { remarkSchema } from '../validation.js';

/* The feedback wall on the Remarks page */
export const remarksRouter = Router();

const view = (remark, userId) => ({
  id: remark.id,
  energy: remark.energy,
  topic: remark.topic,
  tags: remark.tags,
  text: remark.text,
  createdAt: remark.createdAt,
  name: remark.user?.name ?? 'Former learner',
  username: remark.user?.username ?? '',
  course: remark.course ? { slug: remark.course.slug, title: remark.course.title } : null,
  plus: remark.plusOnes.length,
  plussed: remark.plusOnes.some(id => String(id) === String(userId)),
  mine: String(remark.user?._id ?? remark.user) === String(userId),
});

const populate = query => query.populate('user', 'name username').populate('course', 'slug title');

remarksRouter.get('/remarks', async (req, res) => {
  const remarks = await populate(Remark.find().sort({ createdAt: -1 }).limit(200));
  res.json({ remarks: remarks.map(r => view(r, req.user._id)) });
});

remarksRouter.post('/remarks', validateBody(remarkSchema), async (req, res) => {
  const { courseSlug, ...fields } = req.body;
  const course = courseSlug ? await Course.findOne({ slug: courseSlug }) : null;
  const remark = await Remark.create({ ...fields, user: req.user._id, course: course?._id });
  res.status(201).json({ remark: view(await populate(Remark.findById(remark._id)), req.user._id) });
});

/* +1 toggles: a second press takes it back */
remarksRouter.post('/remarks/:id/plus', async (req, res) => {
  const remark = await Remark.findById(req.params.id);
  if (!remark) throw notFound('That remark');
  const plussed = remark.plusOnes.some(id => String(id) === String(req.user._id));
  await Remark.updateOne({ _id: remark._id }, plussed ? { $pull: { plusOnes: req.user._id } } : { $addToSet: { plusOnes: req.user._id } });
  res.json({ remark: view(await populate(Remark.findById(remark._id)), req.user._id) });
});

remarksRouter.delete('/remarks/:id', async (req, res) => {
  const remark = await Remark.findById(req.params.id);
  if (!remark) throw notFound('That remark');
  if (String(remark.user) !== String(req.user._id)) {
    throw new ApiError(403, 'NOT_YOURS', 'You can only remove your own remarks.');
  }
  await remark.deleteOne();
  res.status(204).end();
});
