// Chụp các màn ở ba khổ và hai giao diện sáng, tối; báo TRÀN nếu trang trượt ngang.
const run = require('./test.cjs');
// tiến độ giả: xong 38 bài đầu, đang ở bài 39, có một đề và vài thẻ hay quên
const seed = () => {
  if (localStorage.getItem('giao-trinh-bjt-j1')) return;
  const D = {}; const day = (n) => { const d = new Date(Date.UTC(2026, 11, 28 + n - 1)); return d.toISOString().slice(0, 10); };
  for (const l of window.__L) { if (l.n > 38) break; const t = day(l.n); D['d' + l.n] = { done: t, steps: Object.fromEntries(l.steps.map((s) => [s, t + 'T21:0' + (l.n % 10)])) }; if (l.q) D['d' + l.n].quiz = l.q.map((q, i) => (i === l.n % 5 ? (q.a + 1) % 4 : q.a)); if (l.drill) D['d' + l.n].drill = Object.fromEntries(l.drill.map((x) => [x.s, Math.round(x.k * ({ 'sogo-chokai': .5, 'sogo-chodokkai': .55, shiryo: .7, goi: .85 }[x.s] ?? .78))])); if (l.words) { D['s' + l.n] = { c: Object.fromEntries(l.words.map((id, i) => [id, [i % 3, i < 4 ? '2027-02-04' : '2027-02-1' + i, i === 2 ? 2 : 0]])) }; } }
  D['t-m1'] = { at: day(6), s: { bamen: 4, hatsugen: 6, 'sogo-chokai': 4, jokyo: 3, shiryo: 5, 'sogo-chodokkai': 4, goi: 7, hyogen: 6, 'sogo-dokkai': 6 } };
  D.d7.why = { nghe: 14, tu: 9, doc: 7, kinh: 4 }; localStorage.setItem('giao-trinh-bjt-j1', JSON.stringify(D));
};
const L = JSON.parse(require('fs').readFileSync(__dirname + '/page/lessons.json', 'utf8'));
const job = (opt, list, seeded = true) => run(async ({ p, go }) => {
  if (seeded) { await p.addInitScript((l) => { window.__L = l; }, L.map(({ n, steps, q, drill, words }) => ({ n, steps, q, drill, words }))); await p.addInitScript(seed); }
  for (const [h, f, act, full] of list) { await go(h); await p.evaluate(() => document.fonts.ready); if (act) await act(p); await p.waitForTimeout(250); const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (w > 0) console.log('TRÀN', f, w); await p.screenshot({ path: `h-${f}.png`, fullPage: !!full }); }
}, { date: '2027-02-04T19:30:00+09:00', ...opt }).then((e) => e.length && console.log(JSON.stringify(opt), e));
const fresh = { date: '2026-12-25T20:00:00+09:00' };
(async () => {
  await Promise.all([
    job({ size: [1240, 900], ...fresh }, [['', 'rong-moi', null, true]], false),
    job({ size: [1240, 900] }, [['#lo-trinh', 'rong-lotrinh', null, true], ['#bai-38', 'rong-xong', null, true], ['#cach-hoc', 'rong-cach', null, true]]),
    job({ size: [720, 900] }, [['', 'khung', null, true], ['#diem-so', 'khung-diem', null, true]]),
    job({ size: [720, 900], dark: true }, [['', 'khung-toi', async (p) => { await p.locator('#st-diem').click(); }, true], ['#diem-so', 'khung-diem-toi']]),
    job({ size: [390, 844], ...fresh }, [['', 'dt-moi', null, true]], false),
    job({ size: [390, 844] }, [['', 'dt-the', async (p) => { await p.locator('[data-act=cards]').click(); await p.locator('[data-act=flip]').click(); }], ['#bai-38', 'dt-xong'], ['#lo-trinh', 'dt-lotrinh', null, true], ['#tu-vung', 'dt-tu'], ['#cach-hoc', 'dt-cach', null, true]]),
    job({ size: [360, 740] }, [['', 'nho'], ['#bai-31', 'nho-chot', async (p) => { await p.locator('#st-chot').click(); }, true]]),
  ]); run.close();
})().catch((e) => { console.error(e); process.exit(1); });
