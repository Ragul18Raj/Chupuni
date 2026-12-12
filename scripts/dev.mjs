/* Runs the API (backend) and the website (frontend) together:
     npm run dev        (from the project root)
   Ctrl+C stops both. No extra packages needed. */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const apps = [
  { name: 'api', dir: 'backend', color: 36 },
  { name: 'web', dir: 'frontend', color: 35 },
];

const children = apps.map(({ name, dir, color }) => {
  const child = spawn('npm', ['run', 'dev'], { cwd: root + dir, shell: true });
  const label = `\x1b[${color}m[${name}]\x1b[0m `;
  const relay = out => data => {
    for (const line of String(data).split(/\r?\n/)) if (line.trim()) out.write(label + line + '\n');
  };
  child.stdout.on('data', relay(process.stdout));
  child.stderr.on('data', relay(process.stderr));
  child.on('exit', code => {
    console.log(`${label}stopped (exit code ${code})`);
    stopAll();
  });
  return child;
});

let stopping = false;
function stopAll() {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (child.exitCode !== null) continue;
    // shell: true starts a shell; on Windows kill the whole process tree
    if (process.platform === 'win32') spawn('taskkill', ['/pid', String(child.pid), '/T', '/F']);
    else child.kill('SIGINT');
  }
}
process.on('SIGINT', stopAll);
process.on('SIGTERM', stopAll);
