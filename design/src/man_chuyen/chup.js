#!/usr/bin/env node
// Chụp hai màn thật của game với từng bộ giao diện (màn chờ, màn đang hỏi) làm nền cho trang xem thử chuyển cảnh (man_chuyen_10.js).
//   node design/src/man_chuyen/chup.js       → design/out/man-chuyen/<troi|bien>-cho.png, -hoi.png (540×960)
// Mỗi bộ: server thử (--sim --mute, cổng 8793, Đoán emoji, không ghi thống kê); chụp màn chờ, bấm bắt đầu, chờ chuyển cảnh xong rồi chụp câu hỏi.
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..');
const WebSocket = require(path.join(ROOT, 'node_modules', 'ws'));
const PORT = 8793, OUT = path.join(ROOT, 'design', 'out', 'man-chuyen');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function chup(skin) {
  const sv = spawn('node', ['server.js', '--sim', '--mute', '--port', PORT, '--program-order', 'emoji', '--round', '30', '--tag', 'chupchuyen', '--no-stats', '--skin', skin], { cwd: ROOT, stdio: 'ignore' });
  const dport = 9700 + Math.floor(Math.random() * 200), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chuyen-'));
  const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--hide-scrollbars', '--window-size=1080,1920', `--remote-debugging-port=${dport}`, `--user-data-dir=${dir}`, '--no-first-run', 'about:blank'], { stdio: 'ignore', env: { ...process.env, ELECTRON_RUN_AS_NODE: undefined } });
  try {
    let tabs; for (let i = 0; i < 40; i++) { await sleep(250); try { tabs = await (await fetch(`http://127.0.0.1:${dport}/json`)).json(); if (tabs.length) break; } catch {} }
    const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => ws.on('open', r));
    let id = 0; const pend = new Map();
    ws.on('message', (d) => { const m = JSON.parse(d); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } });
    const send = (method, params = {}) => new Promise((r) => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
    const shot = async (f) => fs.writeFileSync(path.join(OUT, f), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
    await send('Runtime.enable'); await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 0.5, mobile: false });
    for (let i = 0; i < 40; i++) { await sleep(250); try { await fetch(`http://127.0.0.1:${PORT}/`); break; } catch {} }
    await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/?mute=1` });
    await sleep(4500); await shot(`${skin}-cho.png`);
    await fetch(`http://127.0.0.1:${PORT}/cmd`, { method: 'POST', body: JSON.stringify({ cmd: 'startGame' }) });
    await sleep(9000); await shot(`${skin}-hoi.png`);
    console.log(`${skin}: đã chụp màn chờ + màn hỏi`);
  } finally { ch.kill(); sv.kill(); await sleep(700); try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }
}
(async () => { fs.mkdirSync(OUT, { recursive: true }); for (const s of ['troi', 'bien']) await chup(s); })();
