/* Every error the API sends looks like
     { error: { code, message, fields?, details? } }
   `fields` maps form fields to messages; `details` carries extra data the
   page needs (for example the locked material titles for NOT_REGISTERED). */
export class ApiError extends Error {
  constructor(status, code, message, { fields, details } = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
    this.details = details;
  }
}

export const notFound = (what = 'That page') => new ApiError(404, 'NOT_FOUND', `${what} was not found.`);
export const unauthenticated = () => new ApiError(401, 'UNAUTHENTICATED', 'Please log in first.');

export function errorHandler(err, req, res, _next) {
  if (err instanceof ApiError) {
    return res.status(err.status).json({
      error: { code: err.code, message: err.message, fields: err.fields, details: err.details },
    });
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: { code: 'BAD_JSON', message: 'The request body is not valid JSON.' } });
  }
  if (err?.name === 'CastError') {
    return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'That item was not found.' } });
  }
  console.error(err);
  return res.status(500).json({ error: { code: 'SERVER_ERROR', message: 'Something went wrong on the server.' } });
}
