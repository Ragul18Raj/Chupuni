import { Router } from 'express';
import { validateBody } from '../middleware/validate.js';
import { Registration } from '../models/index.js';
import { consistencyFor, recordHeartbeat } from '../services/activity.js';
import { progressFor } from '../services/progress.js';
import { findCourse } from '../services/registrations.js';
import { heartbeatSchema } from '../validation.js';

export const progressRouter = Router();

progressRouter.get('/progress/me', async (req, res) => {
  res.json(await progressFor(req.user._id));
});

/* Sent about once a minute while the learner studies or takes a quiz.
   Time only counts on courses they are registered for. */
progressRouter.post('/activity/heartbeat', validateBody(heartbeatSchema), async (req, res) => {
  const course = await findCourse(req.body.courseSlug);
  if (!(await Registration.exists({ user: req.user._id, course: course._id }))) {
    return res.json({ counted: 0 });
  }
  res.json({ counted: await recordHeartbeat(req.user._id, course.id) });
});

progressRouter.get('/activity/consistency', async (req, res) => {
  const months = Math.min(24, Math.max(1, Number(req.query.months) || 12));
  res.json(await consistencyFor(req.user._id, { months }));
});
