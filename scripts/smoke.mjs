// Opens a packaged app, runs an exercise through the evaluation engine and closes it.
// Usage: node scripts/smoke.mjs <executable> [arguments]
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const [file, ...args] = process.argv.slice(2);
const port = 9333;
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const profile = mkdtempSync(path.join(tmpdir(), 'mortise-'));
const app = spawn(file, [`--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, ...args], { stdio: 'inherit' });
app.on('error', fail);
setTimeout(() => fail(new Error('timed out')), 120_000);

function fail(error) {
  console.error('FAILED', error.message);
  app.kill();
  process.exit(1);
}

async function until(what, check) {
  for (;;) {
    const value = await check().catch(() => undefined);
    if (value) return console.log('ok', what), value;
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
}

const get = async (where) => (await fetch(`http://127.0.0.1:${port}/json/${where}`)).json();
const page = await until('window', async () => (await get('list')).find((t) => t.url.startsWith('app://')));
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = () => reject(new Error('no connection')); }).catch(fail);

let id = 0;
const send = (method, params) => new Promise((resolve) => {
  const mine = ++id;
  const listener = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id !== mine) return;
    socket.removeEventListener('message', listener);
    resolve(message.result);
  };
  socket.addEventListener('message', listener);
  socket.send(JSON.stringify({ id: mine, method, params }));
});
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true })).result.value;

await until('topic list', () => evaluate(`!!document.querySelector('.tree')`));
const agent = await evaluate('navigator.userAgent');
if (!agent.includes(`/${version} `)) fail(new Error(`expected version ${version}: ${agent}`));
await evaluate(`location.hash = '#ocp-uygula'`);
await until('editor', () => evaluate(`!!document.querySelector('.view-line')`));
await evaluate(`document.querySelector('#evaluate').click()`);
await until('evaluation', () => evaluate(`document.querySelectorAll('.checks li.ok').length === 6 && document.querySelectorAll('.checks li.fail').length === 1`));

const browser = new WebSocket((await get('version')).webSocketDebuggerUrl);
browser.onopen = () => browser.send(JSON.stringify({ id: 1, method: 'Browser.close' }));
app.on('exit', () => process.exit(0));
setTimeout(() => { app.kill(); process.exit(0); }, 10_000);
