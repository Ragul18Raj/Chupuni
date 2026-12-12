/* Talks to the backend. Every call goes to /api/…, which the Vite dev server
   forwards to the API on port 5000 (see vite.config.js). The login cookie is
   httpOnly: the browser sends it, but this code never sees it.

     const { courses } = await api('/courses');
     await api('/registrations', { method: 'POST', body: { courseSlug } });

   A failed call throws an ApiError with the server's code and message. */

const BASE = import.meta.env.VITE_API_URL ?? '/api';

export class ApiError extends Error {
  constructor(status, code, message, { fields, details } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fields = fields;
    this.details = details;
  }
}

export async function api(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    response = await fetch(BASE + path, {
      method,
      signal,
      credentials: 'include',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError(0, 'OFFLINE', 'Can’t reach the server. Check that the backend is running (npm run dev in backend).');
  }

  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);
  if (response.ok) return data;

  const error = data?.error;
  if (!error) {
    throw new ApiError(response.status, 'SERVER_ERROR', response.status === 502 || response.status === 504
      ? 'Can’t reach the API. Start the backend and try again.'
      : 'Something went wrong on the server.');
  }
  if (response.status === 401 && !path.startsWith('/auth/')) notify(sessionListeners);
  throw new ApiError(response.status, error.code, error.message, error);
}

/* ---- Keeping pages fresh ----
   Pages stay mounted while hidden, so after a change (registering, finishing
   a material, submitting a quiz) every useApi() fetches its data again. */
let version = 0;
const versionListeners = new Set();
const sessionListeners = new Set();

function notify(listeners) {
  listeners.forEach(listener => listener());
}

export function invalidate() {
  version += 1;
  notify(versionListeners);
}
export const getVersion = () => version;
export function subscribeVersion(listener) {
  versionListeners.add(listener);
  return () => versionListeners.delete(listener);
}

/* Called when the server says the login cookie is missing or expired */
export function onSessionEnded(listener) {
  sessionListeners.add(listener);
  return () => sessionListeners.delete(listener);
}
