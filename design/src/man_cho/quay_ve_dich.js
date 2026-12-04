#!/usr/bin/env node
// Quay đoạn phim cảnh VÀO MÀN VỀ ĐÍCH của game thật với từng bộ giao diện, để trang so sánh (man_cho_2.js) chiếu lại.
//
//   node design/src/man_cho/quay_ve_dich.js            → design/out/man-choi/ve-dich-troi.mp4, ve-dich-bien.mp4
//   node design/src/man_cho/quay_ve_dich.js bien       → chỉ quay bộ Đại dương
//
// Mỗi bộ: bật server thử (--sim --mute, cổng 8793, lượt Đoán emoji 2 câu, không ghi thống kê), vào câu 1, công bố, rồi sang câu 2 = câu về đích;
// quay màn từ lúc bấm sang câu 2 tới khi màn chơi lửa đã hiện xong (~10 giây; màn chuyển về đích của bộ giao diện dài ~6,5 giây) bằng screencast của Chrome, ghép lại bằng ffmpeg.
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..');
const WebSocket = require(path.join(ROOT, 'node_modules', 'ws'));
const PORT = 8793, OUT = path.join(ROOT, 'design', 'out', 'man-choi'), DUR = 10000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const post = (p, body) => fetch(`http://127.0.0.1:${PORT}${p}`, { method: 'POST', body: JSON.stringify(body || {}) }).catch(() => {});

async function quay(skin) {
  const sv = spawn('node', ['server.js', '--sim', '--mute', '--port', PORT, '--program-order', 'emoji', '--round', '20', '--seg-total', 'emoji=2', '--tag', 'quayvedich', '--no-stats', '--skin', skin], { cwd: ROOT, stdio: 'ignore' });
  const dport = 9700 + Math.floor(Math.random() * 200), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'quay-'));
  const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--hide-scrollbars', '--window-size=1080,1920', `--remote-debugging-port=${dport}`, `--user-data-dir=${dir}`, '--no-first-run', 'about:blank'], { stdio: 'ignore', env: { ...process.env, ELECTRON_RUN_AS_NODE: undefined } });
  try {
    let tabs;
    for (let i = 0; i < 40; i++) { await sleep(250); try { tabs = await (await fetch(`http://127.0.0.1:${dport}/json`)).json(); if (tabs.length) break; } catch {} }
    const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((r) => ws.on('open', r));
    let id = 0; const pend = new Map(), frames = []; let rec = false;
    const send = (method, params = {}) => new Promise((r) => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
    ws.on('message', (d) => {
      const m = JSON.parse(d);
      if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); }
      if (m.method === 'Page.screencastFrame') { if (rec) frames.push([m.params.metadata.timestamp, m.params.data]); send('Page.screencastFrameAck', { sessionId: m.params.sessionId }); }
    });
    const ev = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }))?.result?.value;
    const until = async (cond, max = 200) => { for (let i = 0; i < max; i++) { if (await ev(cond)) return true; await sleep(250); } return false; };
    await send('Runtime.enable'); await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 0.5, mobile: false });
    for (let i = 0; i < 40; i++) { await sleep(250); try { await fetch(`http://127.0.0.1:${PORT}/`); break; } catch {} }
    await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/?mute=1` });
    await sleep(3500);
    await post('/cmd', { cmd: 'startGame' });
    if (!(await until(`state.phase === 'question' && Date.now() + clockSkew >= (state.startedAt || 0)`))) throw new Error('không tới được câu 1');
    await sleep(2500);
    await post('/cmd', { cmd: 'next' }); await until(`state.phase === 'reveal'`, 40); await sleep(1500);
    await send('Page.startScreencast', { format: 'jpeg', quality: 80, maxWidth: 540, maxHeight: 960, everyNthFrame: 1 });
    await sleep(400);
    rec = true; await post('/cmd', { cmd: 'next' }); await sleep(DUR); rec = false;
    await send('Page.stopScreencast');
    if (frames.length < 10) throw new Error(`quay được quá ít khung (${frames.length})`);
    // screencast chỉ gửi khung khi màn đổi → ghép theo đúng mốc thời gian của từng khung
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'khung-')), list = [];
    frames.forEach(([t, data], i) => {
      const f = path.join(tmp, `${String(i).padStart(4, '0')}.jpg`);
      fs.writeFileSync(f, Buffer.from(data, 'base64'));
      const next = frames[i + 1] ? frames[i + 1][0] : frames[0][0] + DUR / 1000;
      list.push(`file '${f}'`, `duration ${Math.max(0.01, next - t).toFixed(3)}`);
    });
    list.push(`file '${path.join(tmp, `${String(frames.length - 1).padStart(4, '0')}.jpg`)}'`);
    fs.writeFileSync(path.join(tmp, 'list.txt'), list.join('\n'));
    const out = path.join(OUT, `ve-dich-${skin}.mp4`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-vf', 'fps=30,scale=540:960,format=yuv420p', '-c:v', 'libx264', '-crf', '26', '-movflags', '+faststart', out]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`${skin}: ${frames.length} khung → ${path.relative(ROOT, out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
  } finally { ch.kill(); sv.kill(); await sleep(700); try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const pick = process.argv.slice(2).filter((s) => ['troi', 'bien'].includes(s));
  for (const s of pick.length ? pick : ['troi', 'bien']) await quay(s);
})();
