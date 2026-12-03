// Chụp màn hình các trang qua Chrome DevTools Protocol (Edge/Chrome headless có sẵn trên máy).
// Dùng: node scripts/capture.mjs <baseUrl> <outDir> <jobs.json>
//   jobs.json: [{ "name": "file-name", "hash": "#/g/0", "width": 1440, "height": 900, "mobile": false }]
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [base, outDir, jobsFile] = process.argv.slice(2);
const jobs = JSON.parse(readFileSync(jobsFile, 'utf8'));
mkdirSync(outDir, { recursive: true });

const candidates = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const exe = candidates.find((p) => existsSync(p));
const port = 9333;
const profile = join(tmpdir(), `edusmart-capture-${Date.now()}`);
const proc = spawn(exe, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getWs() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Không kết nối được trình duyệt headless');
}

const ws = new WebSocket(await getWs());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });

await send('Page.enable');
let first = true;
for (const j of jobs) {
  await send('Emulation.setDeviceMetricsOverride', { width: j.width, height: j.height, deviceScaleFactor: j.scale ?? 1, mobile: !!j.mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: !!j.mobile });
  if (first) { await send('Page.navigate', { url: base + '/' + j.hash }); await sleep(j.wait ?? 2500); first = false; }
  else {
    if (j.hash) await send('Runtime.evaluate', { expression: `location.hash = ${JSON.stringify(j.hash)}; document.querySelectorAll('.overflow-y-auto').forEach(e => e.scrollTop = 0);` });
    await sleep(j.wait ?? 1300);
  }
  if (j.scrollWin != null) { await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${j.scrollWin})` }); await sleep(1200); }
  if (j.scrollTo) await send('Runtime.evaluate', { expression: `document.querySelector('.flex-1.min-w-0.overflow-y-auto').scrollTop = ${j.scrollTo};` }), await sleep(300);
  const fmt = j.format ?? 'png';
  const shot = await send('Page.captureScreenshot', fmt === 'jpeg' ? { format: 'jpeg', quality: 88 } : { format: 'png' });
  writeFileSync(join(outDir, `${j.name}.${fmt === 'jpeg' ? 'jpg' : 'png'}`), Buffer.from(shot.result.data, 'base64'));
  process.stdout.write(`ok ${j.name}\n`);
}
ws.close();
proc.kill();
