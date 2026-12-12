/* npm run dev: starts the API and restarts it when a file in src/ is saved.

   Why not `node --watch`? On Windows it also reacts when a file is only READ
   (reading updates the file's "last accessed" time). The first sign-up makes
   Node load some files for the first time, so --watch restarted the API in
   the middle of that request and the page said "Can't reach the API".
   Here a restart needs a changed modification time or size. */
import { spawn } from 'node:child_process';
import { readdirSync, statSync, watch } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const src = join(root, 'src');

/* "modified time + size" of a file, or null if it is gone */
function stamp(file) {
  try {
    const s = statSync(file);
    return s.isFile() ? `${s.mtimeMs}:${s.size}` : null;
  } catch { return null; }
}

const known = new Map();
for (const entry of readdirSync(src, { recursive: true })) known.set(entry, stamp(join(src, entry)));

let child;
function start() {
  const current = spawn(process.execPath, ['src/server.js'], { cwd: root, stdio: 'inherit' });
  child = current;
  current.on('exit', code => {
    if (child !== current) return; // replaced by a restart
    child = null;
    console.log(`API stopped (exit code ${code}). Fix the problem and save a file in src/ to start it again.`);
  });
}

function restart(file) {
  console.log(`${file} changed, restarting the API…`);
  const old = child;
  child = null;
  if (!old) { start(); return; }
  old.once('exit', start); // wait, so port 5000 is free again
  old.kill();
}

let timer;
watch(src, { recursive: true }, (_event, file) => {
  if (!file) return;
  const now = stamp(join(src, file));
  if (now === (known.get(file) ?? null)) return; // only read, not changed
  known.set(file, now);
  clearTimeout(timer);
  timer = setTimeout(restart, 150, file); // editors save in several small steps
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => { child?.kill(); process.exit(0); });
}
start();
