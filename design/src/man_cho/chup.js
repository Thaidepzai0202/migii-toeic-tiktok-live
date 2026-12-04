#!/usr/bin/env node
// Chụp DOM màn chơi THẬT của từng game (lúc đang hỏi) để trang so sánh giao diện (man_cho_2.js) khoác thử phong cách mới lên đúng bố cục đang chạy.
//
//   node design/src/man_cho/chup.js              → mọi game của kênh dưới 450, ra design/out/man-choi/<id>.json (+ <id>.png để soát)
//   node design/src/man_cho/chup.js word hunt    → chỉ chụp lại các game này
//   node design/src/man_cho/chup.js --fire       → chụp màn VỀ ĐÍCH (nền lửa, #stage.fire) của từng game → <id>-fire.json: cho lượt chỉ 2 câu rồi bấm "next" tới câu cuối
//
// Mỗi game: bật một server thử riêng (--sim --mute, cổng 8793, tag riêng, không ghi thống kê), vào game, chờ tới lúc đang hỏi và đã có người trả lời,
// rồi lấy <head>, thuộc tính <html>/<body> và nội dung <body> (bỏ script). Ảnh, font giữ đường dẫn tương đối: trang so sánh đặt <base> về public/.
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..');
const WebSocket = require(path.join(ROOT, 'node_modules', 'ws'));

const GAMES = ['word', 'emoji', 'irrfill', 'scramble', 'startend', 'flag', 'irrfind', 'bricky', 'haitu', 'listenmean', 'oneletter', 'hunt', 'chain'];
const WAIT = { word: 14, bricky: 14, haitu: 16, hunt: 12, startend: 14, chain: 22, flag: 15 }; // giây sau khi câu hỏi hiện mới chụp (mặc định 6)
const PORT = 8793, OUT = path.join(ROOT, 'design', 'out', 'man-choi');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const post = (p, body) => fetch(`http://127.0.0.1:${PORT}${p}`, { method: 'POST', body: JSON.stringify(body) }).catch(() => {});

async function chrome() {
  const dport = 9700 + Math.floor(Math.random() * 200), dir = path.join(require('os').tmpdir(), 'mc-chrome-' + dport);
  const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', '--hide-scrollbars', '--window-size=1080,1920', `--remote-debugging-port=${dport}`, `--user-data-dir=${dir}`, '--no-first-run', 'about:blank'], { stdio: 'ignore', env: { ...process.env, ELECTRON_RUN_AS_NODE: undefined } });
  let tabs;
  for (let i = 0; i < 40; i++) { await sleep(250); try { tabs = await (await fetch(`http://127.0.0.1:${dport}/json`)).json(); if (tabs.length) break; } catch {} }
  const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.on('open', r));
  let id = 0; const pend = new Map();
  ws.on('message', (d) => { const m = JSON.parse(d); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } });
  const send = (method, params = {}) => new Promise((r) => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const ev = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }))?.result?.value;
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
  return { send, ev, close: async () => { ch.kill(); await sleep(400); try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} } };
}

// Lấy DOM: bỏ script và các lớp phủ nhất thời (thông báo, cảm ơn quà, nút bật tiếng) để ảnh tĩnh không dính cảnh giữa chừng.
const SNAP = `(() => {
  const d = document.documentElement.cloneNode(true);
  d.querySelectorAll('script,#tapsound,#conn,.confetti').forEach((e) => e.remove());
  ['toasts', 'hits', 'moment'].forEach((k) => { const e = d.querySelector('#' + k); if (e) e.innerHTML = ''; });
  ['thanks', 'mega', 'aibox', 'hurry', 'dash', 'boost'].forEach((k) => { const e = d.querySelector('#' + k); if (e) e.className = ''; });
  const at = (e) => Object.fromEntries([...e.attributes].map((a) => [a.name, a.value]));
  return { head: d.querySelector('head').innerHTML, html: at(d), bodyAttr: at(d.querySelector('body')), body: d.querySelector('body').innerHTML };
})()`;

(async () => {
  const pick = process.argv.slice(2).filter((g) => GAMES.includes(g)), FIRE = process.argv.includes('--fire');
  fs.mkdirSync(OUT, { recursive: true });
  for (const g of pick.length ? pick : GAMES) {
    const sv = spawn('node', ['server.js', '--sim', '--mute', '--port', PORT, '--program-order', g, '--round', '60', '--tag', 'manchoi', '--no-stats', ...(FIRE ? ['--seg-total', `${g}=${g === 'oneletter' ? 4 : 2}`] : [])], { cwd: ROOT, stdio: 'ignore' });
    const br = await chrome();
    try {
      for (let i = 0; i < 40; i++) { await sleep(250); try { await fetch(`http://127.0.0.1:${PORT}/`); break; } catch {} }
      await br.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/?mute=1` });
      await sleep(2500);
      await post('/cmd', { cmd: 'startGame' });
      let ok = false;
      for (let i = 0; i < 240 && !ok; i++) { await sleep(500); ok = await br.ev(`typeof state === 'object' && state && state.phase === 'question' && Date.now() + clockSkew >= (state.startedAt || 0)`); }
      if (!ok) { console.log(`${g}: không tới được lúc hỏi`); continue; }
      if (FIRE) { // tới câu / bảng / ván cuối: bấm "next" tới khi màn chuyển sang giao diện lửa, rồi chờ hết màn chuyển "VỀ ĐÍCH"
        let fire = false;
        for (let i = 0; i < 14 && !fire; i++) { await post('/cmd', { cmd: 'next' }); await sleep(1800); fire = await br.ev(`document.getElementById('stage').classList.contains('fire') && state.phase === 'question'`); }
        if (!fire) { console.log(`${g}: không tới được màn về đích`); continue; }
        for (let i = 0; i < 40 && !(await br.ev(`Date.now() + clockSkew >= (state.startedAt || 0)`)); i++) await sleep(500);
      }
      await sleep((WAIT[g] || 6) * 1000);
      const snap = await br.ev(SNAP);
      const ten = FIRE ? `${g}-fire` : g;
      fs.writeFileSync(path.join(OUT, `${ten}.json`), JSON.stringify(snap));
      fs.writeFileSync(path.join(OUT, `${ten}.png`), Buffer.from((await br.send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
      console.log(`${ten}: ${(snap.body.length / 1024).toFixed(0)} KB thân, ${(snap.head.length / 1024).toFixed(0)} KB đầu`);
    } finally { await br.close(); sv.kill(); await sleep(600); }
  }
})();
