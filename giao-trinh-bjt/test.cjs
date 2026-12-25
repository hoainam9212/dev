// Chạy trang trên máy chủ thử với đồng hồ giả; mode=db dùng kho giả giống kho thật (ảnh chụp đông cứng, ghi trễ).
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, 'page'); const type = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url === '/' ? 'index.html' : q.url.split('?')[0]); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[path.extname(f)] + ';charset=utf-8' }); r.end(fs.readFileSync(f)); });
const fakeDb = () => {
  const KEY = '__db'; const load = () => JSON.parse(localStorage.getItem(KEY) || '{}'); const subs = [];
  const freeze = (o) => { if (o && typeof o === 'object') { Object.values(o).forEach(freeze); Object.freeze(o); } return o; };
  const sorted = (o) => (Array.isArray(o) ? o.map(sorted) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, sorted(o[k])])) : o);
  const snap = (cache) => { const a = load(); return { docs: Object.keys(a).map((id) => ({ id, exists: true, data: () => freeze(sorted(a[id])), metadata: {} })), metadata: { fromCache: cache, hasPendingWrites: false } }; };
  window.__writes = 0;
  const col = { doc: (id) => ({ set: async (v) => { window.__writes++; if (window.__fail) throw { code: 'unavailable' }; await new Promise((r) => setTimeout(r, 30)); const a = load(); a[id] = JSON.parse(JSON.stringify(v)); localStorage.setItem(KEY, JSON.stringify(a)); subs.forEach((f) => f(snap(false))); } }), onSnapshot: (f) => { subs.push(f); setTimeout(() => f(snap(true)), 20); setTimeout(() => f(snap(false)), 120); return () => {}; } };
  window.claude = { use: async (n) => (n === 'db' ? { collection: (p) => { if (p !== 'data/users/u_test') throw new TypeError(p); return col; } } : n === 'user' ? { id: async () => 'u_test' } : null) };
};
let up; const listen = () => (up ??= new Promise((r) => srv.listen(0, r)));
module.exports = async (fn, { fonts = true, mode = 'local', date = '2026-12-25T20:00:00+09:00', size = [390, 844], dark = false } = {}) => {
  await listen();
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: size[0], height: size[1] }, timezoneId: 'Asia/Tokyo', colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' });
  if (mode === 'db') await ctx.addInitScript(fakeDb);
  if (!fonts) await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errs.push(m.text()); });
  await p.clock.install({ time: new Date(date) });
  const go = async (h = '') => { await p.goto(`http://localhost:${srv.address().port}/${h}`, { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#view h2'); await p.clock.runFor(400); };
  const setDate = async (d) => { await p.clock.setFixedTime(new Date(d)); };
  try { await fn({ p, go, setDate, errs }); } finally { await b.close(); }
  return errs;
};
module.exports.close = () => srv.close();
