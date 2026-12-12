import { ApiError } from '../errors.js';

/* Checks req.body against a zod schema. On failure answers 400 with one
   message per field, which the forms show next to the matching input. */
export const validateBody = schema => (req, _res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) {
    const fields = {};
    for (const issue of result.error.issues) {
      const field = issue.path.join('.') || 'form';
      fields[field] ??= issue.message;
    }
    throw new ApiError(400, 'VALIDATION_FAILED', 'Please fix the highlighted fields.', { fields });
  }
  req.body = result.data;
  next();
};
