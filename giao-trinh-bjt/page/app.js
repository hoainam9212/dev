'use strict';
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const J = (s) => `<span lang="ja">${esc(s)}</span>`;
const mix = (s) => esc(s).replace(/[々\u3040-\u30ff\u3400-\u9fff]+/g, (x) => `<span lang="ja">${x}</span>`);

// ---------------- dữ liệu cố định ----------------
const SEC = {
  bamen: ['場面把握', 5], hatsugen: ['発言聴解', 10], 'sogo-chokai': ['総合聴解', 10],
  jokyo: ['状況把握', 5], shiryo: ['資料聴読解', 10], 'sogo-chodokkai': ['総合聴読解', 10],
  goi: ['語彙・文法', 10], hyogen: ['表現読解', 10], 'sogo-dokkai': ['総合読解', 10],
};
const PARTS = [['聴解', 'Nghe', 45, ['bamen', 'hatsugen', 'sogo-chokai']], ['聴読解', 'Nghe và đọc', 30, ['jokyo', 'shiryo', 'sogo-chodokkai']], ['読解', 'Đọc', 30, ['goi', 'hyogen', 'sogo-dokkai']]];
// [mã, tên, bài số, mốc cần đạt trên 80 câu]
const TESTS = [['m1', 'Đề thi thử 1', 6, 0], ['m2', 'Đề thi thử 2', 41, 48], ['m3', 'Đề thi thử 3', 62, 53], ['m4', 'Đề chính thức, quyển 4', 76, 58]];
const WEEKS = [
  ['Kính ngữ nền và 9 dạng đề', 'Biết 9 dạng hỏi gì, hết nhầm hành động của ai, có điểm xuất phát.'],
  ['Điện thoại, tiếp khách', 'Chọn được câu đáp đúng mực; nghe ra ai gọi, nhắn gì.'],
  ['Email, thư tín', 'Nói được mục đích một bức thư trang trọng trong một phút.'],
  ['Họp và báo cáo', 'Theo được phương án nào bị bác, phương án nào chốt.'],
  ['Số liệu, biểu đồ', 'Không nhầm phần trăm, điểm phần trăm và đơn vị.'],
  ['Văn bản nội bộ', 'Đọc quy định, giấy xin duyệt. Đo lại bằng đề 2.'],
  ['Thương lượng, báo giá', 'Nghe ra điều khách coi trọng; từ chối mà vẫn giữ cửa.'],
  ['Khiếu nại, xin lỗi', 'Đáp lời khách đang giận; đọc báo cáo sự cố.'],
  ['Hợp đồng, giao hàng, thanh toán', 'Tính đúng ngày giao, ngày trả. Đề 3 quyết định ngày thi.'],
  ['Nhân sự và kinh tế', 'Nghe phần góp ý sau lời khen; đọc thông báo nhân sự.'],
  ['Kinh tế, thuyết trình, tranh luận', 'Hiểu thái độ khi người nói vòng. Tổng duyệt bằng đề chính thức.'],
  ['Tổng ôn', 'Không học mới, chỉ khoá chắc lỗi hay lặp lại.'],
];
const DOW = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
const D2 = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const STEP = { on: 'Ôn thẻ', tu: 'Từ mới', diem: 'Điểm học', luyen: 'Luyện đề', chot: 'Ba câu chốt', thi: 'Làm đề, ghi điểm', sai: 'Làm lại câu sai', chua: 'Chữa đề', kiemtra: 'Kiểm tra 20 từ của tuần', chuanbi: 'Soát giấy tờ, đường đi' };
const PER = { demo: 1.5, bamen: 1.5, hatsugen: 1.5, 'sogo-chokai': 3.5, jokyo: 2, shiryo: 2, 'sogo-chodokkai': 3.5, goi: 1, hyogen: 1, 'sogo-dokkai': 2 };
const REASON = { tu: 'Không biết từ', kinh: 'Nhầm kính ngữ, nhầm người làm', nghe: 'Nghe không kịp, sót tín hiệu', doc: 'Đọc vội, sót điều kiện', so: 'Tính sai, nhầm đơn vị' };
// số ngày tới lần ôn sau: từ bắt buộc, từ mở rộng (hàng riêng, không tính vào phần bắt buộc)
const BOX = [[1, 4, 12, 30, 60], [3, 10, 30, 60]];
const CAP = 50; // nhiều nhất một lượt
const DEF = { start: '2026-12-28', exam: '2027-03-27' };
const KEY = 'giao-trinh-bjt-j1';

let L = []; let words = []; const W = new Map();
const D = {}; // mọi bản ghi tiến độ: settings, d1…d84, s1…s84, t-m1…
let mode = 'wait'; let ready = false; let col = null; const busy = {}; const dirty = {};
const ui = { step: undefined, cards: null, wk: null, draft: {}, q: '', wf: 'hoc', week: null, page: 1, fresh: false, pin: null, hold: null };

// ---------------- ngày tháng (giờ máy người học) ----------------
const p2 = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const today = () => ymd(new Date());
const utc = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const diff = (a, b) => Math.round((utc(a) - utc(b)) / 864e5);
const add = (s, n) => new Date(utc(s) + n * 864e5).toISOString().slice(0, 10);
const dow = (s) => new Date(utc(s)).getUTCDay();
const dm = (s) => `${+s.slice(8)}/${+s.slice(5, 7)}`;
const full = (s) => `${DOW[dow(s)]} ${dm(s)}`;
const stamp = () => { const d = new Date(); return `${ymd(d)}T${p2(d.getHours())}:${p2(d.getMinutes())}`; };

// ---------------- trạng thái bài ----------------
const set = () => ({ ...DEF, ...D.settings });
const rec = (n) => D[`d${n}`] ?? {};
const has = (n, s) => !!rec(n).steps?.[s];
const isDone = (n) => L[n - 1].steps.every((s) => has(n, s));
const plan = (n) => add(set().start, n - 1);
const tIndex = () => diff(today(), set().start) + 1;
const locked = (n) => n !== 1 && plan(n) > today();
const cur = () => { const t = Math.min(84, tIndex()); if (t < 1) return 1; for (let n = 1; n <= t; n++) if (!isDone(n)) return n; return t; };
const late = () => { const t = Math.min(85, tIndex()); let k = 0; for (let n = 1; n < t; n++) if (!isDone(n)) k++; return k; };
const doneCount = () => L.filter((l) => isDone(l.n)).length;
const doneToday = () => L.filter((l) => isDone(l.n) && rec(l.n).done === today()).length;
const streak = () => {
  const days = new Set();
  for (const [k, v] of Object.entries(D)) if (/^d\d+$/.test(k)) for (const x of Object.values(v.steps ?? {})) days.add(String(x).slice(0, 10));
  let d = today(); if (!days.has(d)) d = add(d, -1);
  let k = 0; while (days.has(d)) { k++; d = add(d, -1); } return k;
};

// ---------------- lưu ----------------
const canon = (o) => (Array.isArray(o) ? `[${o.map(canon).join()}]` : o && typeof o === 'object' ? `{${Object.keys(o).sort().map((k) => `${k}:${canon(o[k])}`).join()}}` : JSON.stringify(o));
const clone = (o) => JSON.parse(JSON.stringify(o));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let noteTimer;
function note(html) { const el = $('#note'); el.hidden = !html; $('.wrap', el).innerHTML = html || ''; }
// Sổ chờ gửi: bản ghi đang gửi hoặc gửi hỏng được giữ trên máy, lần mở sau (hoặc khi có mạng lại) gửi tiếp.
const lost = {}; const PEND = `${KEY}-cho-gui`;
const waiting = (id) => busy[id] || dirty[id] || lost[id];
function journal() {
  try {
    const x = {}; for (const id of Object.keys(D)) if (waiting(id)) x[id] = D[id];
    if (Object.keys(x).length) localStorage.setItem(PEND, JSON.stringify(x)); else localStorage.removeItem(PEND);
  } catch { /* trình duyệt không cho lưu: vẫn gửi thẳng như thường */ }
}
const isMap = (o) => o && typeof o === 'object' && !Array.isArray(o);
const merge = (a, b) => (isMap(a) && isMap(b) ? Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, k in b ? merge(a[k], b[k]) : a[k]])) : b);
function resend() {
  let x = {}; try { x = JSON.parse(localStorage.getItem(PEND) ?? '{}'); } catch { /* không đọc được thì thôi */ }
  for (const id of Object.keys(x)) { D[id] = merge(D[id], x[id]); flush(id); }
}
async function flush(id) {
  if (busy[id]) { dirty[id] = true; return; }
  busy[id] = true; dirty[id] = false; journal();
  const body = clone(D[id]);
  try {
    try { await col.doc(id).set(body); } catch (e) { if (e?.code !== 'unavailable') throw e; await wait(500 + Math.random() * 900); await col.doc(id).set(body); }
    if (lost[id]) { lost[id] = false; if (!Object.values(lost).some(Boolean)) note(''); }
  } catch (e) { lost[id] = true; note(`Chưa gửi được tiến độ (${esc(e?.code ?? 'lỗi mạng')}). Bản ghi đã giữ trên máy này và sẽ tự gửi lại khi có mạng hoặc lần mở sau.`); }
  busy[id] = false; journal(); if (dirty[id]) flush(id);
}
addEventListener('online', () => { if (mode === 'db' && ready) for (const id of Object.keys(lost)) if (lost[id]) flush(id); });
function save(id) {
  if (mode === 'db') flush(id);
  else if (mode === 'local') { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch { note('Trình duyệt không cho lưu. Tiến độ sẽ mất khi đóng trang.'); } }
}
function goLocal() {
  mode = 'local'; ready = true;
  try { Object.assign(D, JSON.parse(localStorage.getItem(KEY) ?? '{}')); } catch { /* chưa có gì để đọc */ }
  note('Bản này lưu tiến độ trên trình duyệt đang mở, chưa đồng bộ sang máy khác.');
  render();
}
async function connect() {
  const c = window.claude;
  if (!c?.use) { goLocal(); return; }
  noteTimer = setTimeout(() => { if (!ready) note('Chưa tải được tiến độ đã lưu. Bạn vẫn đọc bài được; phần đánh dấu sẽ mở khi nối lại.'); }, 10000);
  let db = null; let user = null;
  try { [db, user] = await Promise.all([c.use('db'), c.use('user')]); } catch { /* coi như không có */ }
  const id = user ? await user.id() : null;
  if (!db || !id) { clearTimeout(noteTimer); goLocal(); return; }
  col = db.collection(`data/users/${id}`); mode = 'db';
  col.onSnapshot((snap) => {
    let changed = false; const seen = new Set();
    for (const d of snap.docs) {
      seen.add(d.id); if (waiting(d.id)) continue;
      const v = d.data(); if (canon(v) !== canon(D[d.id])) { D[d.id] = clone(v); changed = true; }
    }
    if (!snap.metadata.fromCache) {
      for (const k of Object.keys(D)) if (!seen.has(k) && !waiting(k)) { delete D[k]; changed = true; }
      if (!ready) { ready = true; changed = true; clearTimeout(noteTimer); note(''); resend(); }
    }
    if (changed) render();
  }, (e) => { clearTimeout(noteTimer); ready = false; note(`Mất kết nối với chỗ lưu tiến độ (${esc(e?.code ?? '')}). Mở lại trang để tiếp tục đánh dấu.`); render(); });
}
function tick(n, s) {
  const d = (D[`d${n}`] ??= {}); (d.steps ??= {})[s] = stamp();
  if (isDone(n) && !d.done) { d.done = today(); ui.fresh = true; }
  // giữ bài vừa làm trên màn Hôm nay, kể cả khi còn bài cũ hơn chưa xong
  save(`d${n}`); ui.step = undefined; ui.pin = n;
}

// ---------------- thẻ ôn ----------------
const cardOf = (id) => D[`s${W.get(id)?.n}`]?.c?.[id];
const known = () => words.filter((w) => cardOf(w.id));
const due = (ext = false) => { const t = today(); return known().filter((w) => w.ext === ext && cardOf(w.id)[1] <= t).sort((a, b) => { const x = cardOf(a.id); const y = cardOf(b.id); return x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : x[0] - y[0]; }); };
function introduce(ids) {
  const touched = new Set();
  for (const id of ids) { const w = W.get(id); const s = (D[`s${w.n}`] ??= { c: {} }); if (!s.c[id]) { s.c[id] = [0, add(today(), BOX[+w.ext][0]), 0]; touched.add(`s${w.n}`); } }
  touched.forEach(save);
}
function grade(id, ok) {
  const w = W.get(id); const k = `s${w.n}`; const box = BOX[+w.ext]; const [b, , miss] = D[k].c[id];
  // quên thì lùi hai bậc (từ mở rộng lùi một) và gặp lại ngày mai
  if (ok) { const up = Math.min(b + 1, box.length - 1); D[k].c[id] = [up, add(today(), box[up]), miss]; } else D[k].c[id] = [Math.max(0, b - (w.ext ? 1 : 2)), add(today(), 1), miss + 1];
  save(k);
}

// ---------------- điểm ----------------
const sum = (o) => Object.values(o ?? {}).reduce((a, b) => a + (+b || 0), 0);
const est = (c) => c * 10;
const lv = (c) => (c >= 60 ? 'J1+' : c >= 53 ? 'J1' : c >= 42 ? 'J2' : c >= 32 ? 'J3' : c >= 20 ? 'J4' : 'J5');
const LEVELS = [
  [53, 81, 'Từ 53 câu: đã ngang J1', 'Nhắm J1+. Học phần mở rộng mỗi ngày, ưu tiên các câu có dấu ★ J1+ trong sách.'],
  [42, 53, '42–52 câu: khoảng J2', 'Lộ trình này viết cho mức này. Phần bắt buộc mỗi ngày, phần mở rộng ít nhất 3 ngày một tuần.'],
  [32, 42, '32–41 câu: khoảng J3', 'Phần mở rộng mỗi ngày, dồn vào hai dạng yếu nhất. Quyết lại sau đề 2.'],
  [0, 32, 'Dưới 32 câu', 'J1 sau 3 tháng là quá sức. Học theo lịch này để lấy J2, để J1 cho đợt sau.'],
];
const ADVICE = {
  m2: [[48, 'Đúng tiến độ. Giữ nhịp, phần mở rộng dành cho hai dạng yếu nhất.'], [42, 'Chậm một chút. Từ nay học phần mở rộng mỗi ngày, chỉ làm hai dạng yếu nhất.'], [0, 'Chậm nhiều. Đừng vội đặt ngày thi; chờ kết quả đề 3.']],
  m3: [[53, 'Giữ ngày thi.'], [48, 'Giữ ngày thi, dồn toàn bộ phần mở rộng vào hai dạng yếu nhất.'], [0, 'Nên dời ngày thi 3–4 tuần. Thi xong phải chờ 3 tháng mới được thi lại, nên đừng thi khi chưa sẵn sàng.']],
  m4: [[58, 'Sẵn sàng. Tuần cuối chỉ giữ nhịp.'], [53, 'Vào thi được. Hai tuần cuối chỉ chữa lỗi, không học thêm.'], [0, 'Nếu còn dời được ngày thi thì nên dời.']],
};
const acc = () => {
  const a = Object.fromEntries(Object.keys(SEC).map((k) => [k, [0, 0]]));
  for (const l of L) for (const x of l.drill ?? []) { const v = rec(l.n).drill?.[x.s]; if (v !== undefined && a[x.s]) { a[x.s][0] += +v; a[x.s][1] += x.k; } }
  for (const l of L) (l.book?.parts ?? []).forEach((x, i) => { const v = rec(l.n).bk?.[i]; if (v !== undefined && v !== null && !x.mix) { a[x.s][0] += +v; a[x.s][1] += x.k; } }); // mix: phần gộp hai dạng, chỉ ghi
  for (const [id] of TESTS) { const s = D[`t-${id}`]?.s; if (s) for (const k of Object.keys(SEC)) { a[k][0] += +s[k] || 0; a[k][1] += SEC[k][1]; } }
  return a;
};
const weakest = () => Object.entries(acc()).filter(([, [, n]]) => n >= 8).map(([k, [c, n]]) => [k, c / n]).sort((a, b) => a[1] - b[1]).slice(0, 2);

// ---------------- mảnh giao diện ----------------
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
const say = (t) => `<button type="button" class="say" data-act="say" data-t="${esc(t)}" aria-label="Nghe ${esc(t)}">${SPK}</button>`;
const lock = () => !ready;
const dis = (b) => (b ? ' disabled' : '');
const dateSeal = (n, fresh) => { const d = rec(n).done ?? today(); return `<svg class="date-seal${fresh ? ' fresh' : ''}" viewBox="0 0 132 132" role="img" aria-label="Đã xong bài ${n} ngày ${dm(d)}"><circle cx="66" cy="66" r="62" fill="none" stroke="currentColor" stroke-width="4"/><path d="M9 50h114M9 82h114" stroke="currentColor" stroke-width="3"/><text x="66" y="39" font-size="21">修了</text><text x="66" y="75" font-size="25">${+d.slice(5, 7)}.${+d.slice(8)}</text><text x="66" y="107" font-size="19">第${n}課</text></svg>`; };
const wordLine = (w) => `<li><div><b lang="ja">${esc(w.ja)}</b>${say(w.ja)}${w.yo ? `<span class="yo" lang="ja">${esc(w.yo)}</span>` : ''}</div><div>${esc(w.vi)}</div>${w.xj ? `<p class="ex">${J(w.xj)}<br>${esc(w.xv)}</p>` : ''}</li>`;
const sel = (id, max, val, label, off) => `<select id="${id}" data-draft="${id}" aria-label="${esc(label)}"${dis(off)}><option value="">–</option>${Array.from({ length: max + 1 }, (_, i) => `<option value="${i}"${String(val) === String(i) ? ' selected' : ''}>${i}</option>`).join('')}</select>`;
const btn = (act, label, extra = '', cls = '') => `<button type="button" class="btn ${cls}" data-act="${act}" ${extra}>${label}</button>`;

const widget = (t, html) => `<section class="widget"><h3>${t}</h3>${html}</section>`;
const facts = (left) => { const s = set(); const k = diff(s.exam, today()); return `<dl class="facts num" id="facts">${[['Ngày thi', full(s.exam)], left ? ['Còn lại', k > 0 ? `${k} ngày` : k === 0 ? 'Hôm nay' : 'Đã thi'] : null, ['Đã xong', `${doneCount()}/84 bài`], ['Chuỗi', `${streak()} ngày`]].filter(Boolean).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`; };
const stamps = () => widget('Sổ đóng dấu', board());
const page = (main, side, cls = '') => `<div class="cols ${cls}"><div class="main">${main}</div><aside>${side}</aside></div>`;

function board() {
  const c = cur(); const t = tIndex();
  const cell = (n) => {
    const l = L[n - 1]; const d = isDone(n); const sq = l.kind === 'mock' ? ' sq' : '';
    const st = d ? 'đã xong' : n === c && t > 0 ? 'bài hiện tại' : n < t ? 'chưa làm' : 'chưa tới';
    const face = d ? `<span class="seal on${sq}" lang="ja">${l.kind === 'mock' ? '模' : '済'}</span>` : l.kind === 'mock' ? '模' : +plan(n).slice(8);
    const cls = [l.kind === 'mock' ? 'mock' : '', !d && n === c ? 'now' : '', !d && n < t && n !== c ? 'late' : ''].join(' ');
    return `<td><a href="#bai-${n}" class="${cls}" aria-label="Bài ${n}, ${full(plan(n))}: ${esc(l.title)}, ${st}">${face}</a></td>`;
  };
  return `<table class="board num"><thead><tr><th scope="col"><span class="soft">Tuần</span></th>${D2.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${WEEKS.map((_, i) => `<tr><th scope="row">${i + 1}</th>${D2.map((__, k) => cell(i * 7 + k + 1)).join('')}</tr>`).join('')}</tbody></table><p class="cap"><span lang="ja">模</span> là ngày thi thử. Chủ nhật là ngày ôn và ngày bù.</p>`;
}

const minOf = (l, s) => ({ on: l.kind === 'rest' ? 5 : 6, tu: Math.max(5, Math.round((l.words?.length ?? 0) * 0.75)), diem: 7, chot: 4, thi: 110, sai: l.kind === 'final' ? 25 : 12, chua: 32, kiemtra: 7, chuanbi: 8 })[s] ?? Math.round((l.drill ?? []).reduce((m, x) => m + x.k * PER[x.s], 0) + (l.book?.min ?? 0));

// ---------------- nội dung từng bước ----------------
const BODY = {
  on(l, done) {
    if (ui.cards && !ui.cards.ext) return `<div id="cards">${cardFace()}</div>`;
    const list = due(); const k = Math.min(list.length, CAP);
    if (!list.length) return `<p>${known().some((w) => !w.ext) ? 'Hôm nay không có thẻ nào đến hạn.' : 'Chưa có thẻ nào. Thẻ đầu tiên đến hạn vào hôm sau ngày học từ.'}</p>${done ? '' : btn('tick', 'Xong bước này', `data-s="on"${dis(lock())}`)}`;
    return `<p>${done ? `Đã ôn hôm nay. Còn ${list.length} thẻ đến hạn, ôn thêm cũng được.` : `${list.length} thẻ đến hạn${list.length > CAP ? `, hôm nay chỉ cần ôn ${CAP} thẻ` : ''}. Nhìn chữ Nhật, tự nói nghĩa rồi mới lật.`}</p>${btn('cards', `Ôn ${k} thẻ`, dis(lock()), done ? 'line' : '')}`;
  },
  tu(l, done) {
    return `<p>Đọc to từng từ và câu ví dụ một lần. Ngày mai các từ này quay lại trong bước ôn thẻ.</p><ul class="lines">${l.words.map((id) => wordLine(W.get(id))).join('')}</ul>${done ? '' : btn('learn', `Đã học ${l.words.length} từ`, dis(lock()))}`;
  },
  diem(l, done) {
    return `${l.t.map((p) => `<p>${esc(p)}</p>`).join('')}<ul class="lines">${l.r.map(([a, b, y]) => `<li><div><b lang="ja">${esc(a)}</b>${say(a.replace(/✕[^→]*→/, '').replace(/[〜／↔→]/g, '、'))}${y ? `<span class="yo" lang="ja">${esc(y)}</span>` : ''}</div><div>${esc(b)}</div></li>`).join('')}</ul><p class="trap"><b>Bẫy.</b> ${esc(l.x)}</p>${done ? '' : btn('tick', 'Đã hiểu', `data-s="diem"${dis(lock())}`)}`;
  },
  luyen(l, done) {
    const saved = rec(l.n).drill ?? {}; const demo = l.drill[0]?.s === 'demo';
    const how = demo ? 'Mở app Nihongo Sensei, vào BJT › Lộ trình › "9 câu mẫu" › Làm thử. Mục đích hôm nay chỉ là biết mỗi dạng hỏi gì.' : 'Mở app Nihongo Sensei, vào BJT › Theo dạng, bấm Luyện ở từng dạng dưới đây. Đủ số câu thì bấm ✕ Thoát; lần sau app tự đưa câu chưa làm.';
    return `<p>${how}</p><ul class="drill">${l.drill.map((x) => { const id = `dr-${l.n}-${x.s}`; return `<li><span class="g">${x.s === 'demo' ? 'Câu mẫu' : `<b lang="ja">${SEC[x.s][0]}</b>`} · ${x.k} câu</span><span class="row">đúng ${sel(id, x.k, ui.draft[id] ?? saved[x.s] ?? '', `Số câu đúng, ${x.s === 'demo' ? 'câu mẫu' : SEC[x.s][0]}`, done || lock())} / ${x.k}</span></li>`; }).join('')}</ul>${l.book ? bookHtml(l, done) : ''}${done ? '' : `<p class="err" id="drill-err" hidden></p>${btn('drill', 'Xong phần luyện đề', dis(lock()))}`}`;
  },
  chot(l) {
    const picks = rec(l.n).quiz ?? [];
    return l.q.map((q, i) => quizHtml(q, picks[i], `data-act="quiz" data-i="${i}"`, lock())).join('') + (isDone(l.n) ? `<p class="mid" style="margin-top:22px">${btn('seal', 'Đóng dấu hôm nay')}</p>` : '');
  },
  thi(l, done) {
    const t = TESTS.find((x) => x[0] === l.mock);
    const tip = l.mock === 'm4' ? 'Trong năm quyển, chỉ đề này theo mẫu hiện hành, lại có băng thật. Nếu trước đây bạn đã làm rồi thì vẫn làm lại: sau ba tháng gần như quên hết.' : 'Đeo tai nghe, tắt thông báo, ngồi một mạch 105 phút như thi thật. Băng chỉ phát một lần, không quay lại câu trước.';
    return `<p>${esc(l.where)}</p><p>${tip}</p><p>Hôm nay chỉ ghi điểm, chưa đọc lời giải. Mai mới chữa.</p>${scoreForm(t)}${done ? '' : btn('score', 'Lưu điểm', `data-t="${t[0]}" data-n="${l.n}"${dis(lock())}`)}<p class="err" id="score-err" hidden></p>`;
  },
  sai(l, done) {
    const k = l.kind === 'final' ? 'hai lượt, khoảng 30 câu' : 'một lượt, nhiều nhất 15 câu';
    return `<p>App: BJT › Lộ trình › Làm lại câu sai, ${k}. Câu nào sai lần thứ hai thì nói to lý do vì sao đáp án đúng là đúng.</p><p class="soft">App chưa có câu sai nào thì làm thêm một lượt dạng bạn thấy khó nhất.</p>${done ? '' : btn('tick', 'Đã làm lại', `data-s="sai"${dis(lock())}`)}`;
  },
  chua(l, done) {
    const r = rec(l.n).why ?? {}; const t = TESTS.find((x) => x[2] === l.n - 1); const s = D[`t-${t[0]}`]?.s; const c = s ? sum(s) : null;
    return `<p>Mở lại kết quả đề hôm qua, đọc từng câu sai. Với mỗi câu, bấm + ở lý do đúng nhất.</p><ul class="tally">${Object.entries(REASON).map(([k, v]) => `<li><span>${v}</span><button type="button" data-act="why" data-k="${k}" data-v="-1" aria-label="Bớt: ${v}"${dis(lock() || !r[k])}>−</button><output>${r[k] ?? 0}</output><button type="button" data-act="why" data-k="${k}" data-v="1" aria-label="Thêm: ${v}"${dis(lock())}>+</button></li>`).join('')}</ul>${c === null ? '<p class="soft">Chưa có điểm đề hôm qua. Ghi điểm trước để biết mức học.</p>' : verdict(t[0], c)}${l.n === 7 ? `<p>Có điểm rồi thì đăng ký thi quanh ${dm(set().exam)}. Có ngày thi thật là cách giữ kỷ luật tốt nhất.</p>` : ''}${done ? '' : btn('tick', 'Chữa xong', `data-s="chua"${dis(lock())}`)}`;
  },
  kiemtra(l, done) {
    if (ui.wk) return `<div id="wk">${wkFace()}</div>`;
    const r = rec(l.n).wk;
    return `${r ? `<p>Kết quả: đúng <strong>${r[0]}/${r[1]}</strong>. ${r[0] >= Math.ceil(r[1] * 0.8) ? 'Đạt.' : 'Chưa đạt 80%; các từ sai đã quay lại hàng ôn ngày mai.'}</p>` : `<p>Nhìn chữ Nhật, chọn nghĩa. Đạt là từ 80%. Từ nào sai sẽ quay lại hàng ôn ngày mai.</p>`}${btn('wk', done ? 'Làm lại' : 'Bắt đầu', dis(lock()), done ? 'line' : '')}`;
  },
  chuanbi(l, done) {
    return `<ul class="rules"><li>Đọc lại email xác nhận: ngày, giờ, địa điểm, giấy tờ tuỳ thân phải mang.</li><li>Tra đường tới trung tâm thi, chọn chuyến tàu tới sớm 30 phút.</li><li>Mở trang làm thử CBT của BJT một lần nữa để quen màn hình.</li><li>Xem lại mục Điểm số: hai dạng yếu nhất và lý do sai nhiều nhất.</li></ul>${done ? '' : btn('tick', 'Đã soát', `data-s="chuanbi"${dis(lock())}`)}`;
  },
};
function bookHtml(l, done) {
  const b = l.book; const saved = rec(l.n).bk ?? [];
  return `<p style="margin-top:24px"><strong lang="ja">${esc(b.b)}</strong>. ${esc(b.how)}</p><ul class="drill">${b.parts.map((x, i) => { const id = `bk-${l.n}-${i}`; return `<li><span class="g"><b lang="ja">${esc(x.label)}</b>${x.vi ? ` · ${esc(x.vi)}` : ''} · ${x.k} câu</span><span class="row">đúng ${sel(id, x.k, ui.draft[id] ?? saved[i] ?? '', `Số câu đúng, ${x.label}`, done || lock())} / ${x.k}</span></li>`; }).join('')}</ul>`;
}
function quizHtml(q, pick, attrs, off, lang = 'ja') {
  const got = pick !== undefined && pick !== null;
  return `<div class="quiz"><p class="ask" lang="ja">${esc(q.p)}</p><ol>${q.c.map((c, k) => `<li><button type="button" class="opt${got && k === q.a ? ' good' : got && k === pick ? ' bad' : ''}" ${lang ? `lang="${lang}"` : ''} ${attrs} data-k="${k}"${dis(got || off)}>${esc(c)}</button></li>`).join('')}</ol>${got ? `<p class="why${pick === q.a ? '' : ' no'}" role="status"><b>${pick === q.a ? 'Đúng.' : 'Chưa đúng.'}</b> ${esc(q.why ?? '')}</p>` : ''}</div>`;
}
function scoreForm(t) {
  const s = D[`t-${t[0]}`]?.s ?? {};
  return `<div class="grid9">${Object.entries(SEC).map(([k, [name, max]]) => { const id = `sc-${t[0]}-${k}`; return `<label for="${id}"><span lang="ja">${name}</span><span class="row soft" style="font:400 15px var(--latin)">${sel(id, max, ui.draft[id] ?? s[k] ?? '', `${name}, số câu đúng`, lock())} / ${max}</span></label>`; }).join('')}</div>`;
}
function verdict(id, c) {
  const head = `<p>Đúng <strong>${c}/80</strong>, ước lượng ${est(c)} điểm (${lv(c)}).`;
  if (id === 'm1') { const x = LEVELS.find(([a, b]) => c >= a && c < b); return `${head} ${esc(x[3])}</p>`; }
  return `${head} ${esc(ADVICE[id].find(([m]) => c >= m)[1])}</p>`;
}
function cardFace() {
  const c = ui.cards; const w = W.get(c.q[c.i]);
  if (!w) return '';
  return `<p class="soft num">Thẻ ${c.i + 1} / ${c.q.length}</p><div class="card"><span class="w" lang="ja">${esc(w.ja)}</span>${c.show ? `${w.yo ? `<span class="yo" lang="ja">${esc(w.yo)}</span>` : ''}<span class="vi">${esc(w.vi)}</span>${w.xj ? `<span class="small">${J(w.xj)}<br><span class="soft">${esc(w.xv)}</span></span>` : ''}` : ''}</div><div style="margin-top:12px">${c.show ? `<div class="two">${btn('grade', 'Quên', 'data-ok="0"', 'red')}${btn('grade', 'Nhớ', 'data-ok="1"')}</div>` : `${btn('flip', 'Lật thẻ', 'style="width:100%"')}`}</div><p class="small soft kbd" style="margin-top:10px">Bàn phím: phím cách để lật, 1 là quên, 2 là nhớ.</p>`;
}
function wkFace() {
  const k = ui.wk; const q = k.qs[k.i];
  return `<p class="soft num">Câu ${k.i + 1} / ${k.qs.length}</p>${quizHtml(q, k.pick, 'data-act="wkpick"', false, '')}${k.pick === null ? '' : `<p style="margin-top:12px">${btn('wknext', k.i + 1 < k.qs.length ? 'Câu tiếp' : 'Xem kết quả')}</p>`}`;
}
function startWk(l) {
  const pool = words.filter((w) => !w.ext && w.n > l.n - 7 && w.n < l.n);
  const mix = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const qs = mix(pool).slice(0, 20).map((w) => {
    const wrong = []; for (const x of mix(pool)) { if (wrong.length === 3) break; if (x.vi !== w.vi && !wrong.includes(x.vi)) wrong.push(x.vi); }
    const c = mix([w.vi, ...wrong]); return { id: w.id, p: w.ja, c, a: c.indexOf(w.vi), why: `${w.yo ? `${w.yo}. ` : ''}${w.xj ? `${w.xj} ${w.xv}` : w.vi}` };
  });
  ui.wk = { n: l.n, qs, i: 0, pick: null, ok: 0 };
}

// ---------------- các màn ----------------
// tuần đang học: nằm ngay dưới ảnh, chỉ hiện khi màn hình không đủ chỗ cho sổ đóng dấu ở cột bên
const strip = (n) => `<div class="week-strip num">${D2.map((x, k) => { const m = (L[n - 1].w - 1) * 7 + k + 1; return `<a href="#bai-${m}"${m === n ? ' aria-current="true"' : ''} aria-label="Bài ${m}, ${full(plan(m))}${isDone(m) ? ', đã xong' : ''}"><span>${x}</span><span class="seal${isDone(m) ? ' on' : ''}" lang="ja">${isDone(m) ? '済' : +plan(m).slice(8)}</span></a>`; }).join('')}</div>`;
function lessonView(n) {
  const l = L[n - 1]; const off = locked(n); const done = isDone(n) && ui.hold !== n; // hold: đang đọc lời giải câu cuối, chưa đóng dấu
  const next = off ? (l.steps.includes('diem') ? 'diem' : l.steps[0]) : l.steps.find((s) => !has(n, s)); const c = cur();
  const k = late(); let head = '';
  if (n === c && k >= 5) head = `<p class="trap"><b>Đang chậm ${k} bài.</b> Đừng học dồn. Dời cả lịch lùi một tuần sẽ nhẹ hơn. ${btn('shift', 'Dời lịch 1 tuần', dis(lock()), 'line')}</p>`;
  else if (n === c && k > 0 && plan(n) < today()) head = `<p class="trap"><b>Còn ${k} bài chưa làm.</b> Làm bài cũ nhất này trước, nhiều nhất hai bài một ngày. Chủ nhật là ngày bù.</p>`;
  else if (n === 1 && !done && tIndex() < 1) head = `<p class="trap"><b>Lịch bắt đầu ${full(set().start)}.</b> Muốn khởi động sớm thì làm bài 1 ngay bây giờ cũng được.</p>`;
  if (n === c && plan(84) >= set().exam) head += `<p class="trap"><b>Lịch kết thúc ${dm(plan(84))}, sau ngày thi ${dm(set().exam)}.</b> <a href="#cach-hoc">Sửa ngày thi ở cuối mục Cách học</a>, hoặc bỏ tuần 12.</p>`;
  const steps = l.steps.map((s) => {
    const ok = has(n, s); const open = ui.step === undefined ? s === next : ui.step === s;
    return `<section class="step${ok ? ' done' : ''}"><h3><button type="button" id="st-${s}" data-act="step" data-s="${s}" aria-expanded="${open}"><span class="seal${ok ? ' on' : ''}" lang="ja" aria-hidden="true">${ok ? '済' : '印'}</span><span class="nm">${STEP[s]}${ok ? '<span class="soft small"> · đã xong</span>' : ''}</span><span class="mn">${minOf(l, s)} phút</span></button></h3>${open ? `<div class="body">${off ? preview(l, s) : BODY[s](l, ok)}</div>` : ''}</section>`;
  }).join('');
  const nx = n < 84 ? L[n] : null;
  const fin = !done ? '' : `<div class="finish" tabindex="-1">${dateSeal(n, ui.fresh)}<div><h3>Xong phần bắt buộc</h3><p>${rec(n).quiz ? `Ba câu chốt đúng ${rec(n).quiz.filter((v, i) => v === l.q[i].a).length}/3. ` : ''}${n === c || nx === null ? 'Nghỉ ở đây là đủ.' : ''}</p><p class="soft" style="margin-top:6px">${nx ? (locked(n + 1) ? `Bài ${n + 1} mở ${full(plan(n + 1))}: ${esc(nx.title)}.` : isDone(n + 1) ? '' : doneToday() >= 2 ? 'Hôm nay đã xong hai bài, mai làm tiếp.' : `<a href="#bai-${n + 1}">${plan(n + 1) < today() ? 'Làm bù' : 'Tới'} bài ${n + 1}: ${esc(nx.title)}</a>`) : 'Hết 84 bài. Tuần thi: mỗi ngày 15 phút ôn thẻ và 5 câu nghe, tối trước ngày thi không học.'}</p></div></div>`;
  const back = route()[0] === 'bai' ? `<p class="back">${n === c ? '<a href="#hom-nay">← Về màn hôm nay</a>' : '<a href="#lo-trinh">← Về lộ trình</a>'}</p>` : '';
  const top = `<h2>${esc(l.title)}</h2><p class="meta"><span>Bài ${n}, tuần ${l.w} · ${full(plan(n))} · ${off ? 'xem trước' : `${l.min} phút`}</span></p><p class="goal">${esc(l.goal)}</p>`;
  const ext = extHtml(l, done, off);
  const main = done ? `<article class="box">${top}${fin}</article>${ext}<section class="box"><h3>Xem lại bài</h3><div class="steps">${steps}</div></section>` : `<article class="box">${top}<div class="steps">${steps}</div></article>${ext}`;
  return page(back + head + main, widget('Tiến độ', facts(route()[0] === 'bai')) + stamps());
}
function preview(l, s) {
  if (s === 'tu') return `<ul class="lines">${l.words.map((id) => wordLine(W.get(id))).join('')}</ul>`;
  if (s === 'diem') return BODY.diem(l, true);
  if (s === 'luyen') return `<ul class="drill">${l.drill.map((x) => `<li><span class="g"><b lang="ja">${SEC[x.s][0]}</b> · ${x.k} câu</span></li>`).join('')}${(l.book?.parts ?? []).map((x) => `<li><span class="g"><b lang="ja">${esc(l.book.b)}</b> · ${J(x.label)} · ${x.k} câu</span></li>`).join('')}</ul>`;
  if (s === 'thi') return `<p>${esc(l.where)}</p>`;
  return `<p class="soft">Mở ${full(plan(l.n))}.</p>`;
}
function extHtml(l, done, off) {
  if (l.kind !== 'lesson') return '';
  const n = l.n; const x = rec(n).ext ?? {}; const weak = weakest();
  const added = l.more.length && l.more.every((id) => cardOf(id));
  const tasks = l.e.map(([k, t, m], i) => `<li><label class="chk"><input type="checkbox" data-act="ext" data-i="${i}"${x[i] ? ' checked' : ''}${dis(lock() || off)}><span><strong>${esc(k)}.</strong> ${esc(t)} <span class="soft">${m} phút</span></span></label></li>`).join('');
  const w = l.more.length ? `<li><details class="words"><summary>${l.more.length} từ mở rộng${added ? ' · đã vào thẻ ôn' : ''}</summary><ul class="lines">${l.more.map((id) => wordLine(W.get(id))).join('')}</ul>${added || off ? '' : `${due(true).length > CAP ? `<p class="soft" style="margin-top:12px">Đang có ${due(true).length} thẻ mở rộng đến hạn. Ôn bớt đã rồi hãy thêm từ.</p>` : ''}<p style="padding:14px 0">${btn('more', `Thêm ${l.more.length} từ vào thẻ ôn`, dis(lock()), 'line')}</p>`}</details></li>` : '';
  const xd = due(true).length; const xc = ui.cards?.ext ? `<li><div id="cards" style="padding:12px 0 16px">${cardFace()}</div></li>` : xd && !off ? `<li><div class="row" style="padding:12px 0;justify-content:space-between"><span><strong>Thẻ mở rộng.</strong> ${xd} thẻ đến hạn.</span>${btn('cards', `Ôn ${Math.min(xd, CAP)} thẻ`, `data-x="1"${dis(lock())}`, 'line')}</div></li>` : '';
  const wk = weak.length ? `<li><label class="chk"><input type="checkbox" data-act="ext" data-i="weak"${x.weak ? ' checked' : ''}${dis(lock() || off)}><span><strong>Dạng yếu của bạn.</strong> App: BJT › Theo dạng › ${weak.map(([k, p]) => `${J(SEC[k][0])} (đúng ${Math.round(p * 100)}%)`).join(' hoặc ')}, thêm 5 câu. <span class="soft">10 phút</span></span></label></li>` : '';
  return `<section class="ext box"><h3>Phần mở rộng</h3>${done || off ? `<p>Không bắt buộc. Bỏ qua cũng không mất chuỗi ngày học.</p><ul class="tasks">${xc}${w}${tasks}${wk}</ul>` : `<p>Mở khi xong phần bắt buộc: ${l.more.length ? `${l.more.length} từ và ` : ''}${l.e.length} việc. Bỏ qua cũng không mất chuỗi ngày học.</p>`}</section>`;
}
function roadmap() {
  const c = cur();
  return page(`<article class="box"><h2>84 bài, bốn chặng</h2><p class="goal">Tuần 1–4 dựng nền, 5–8 luyện kỹ năng, 9–11 nâng lên J1, tuần 12 khoá lỗi. Bấm vào một ngày để mở hoặc xem trước bài.</p><div class="weeks">${WEEKS.map(([t, g], i) => {
    const a = i * 7 + 1; const list = L.slice(a - 1, a + 6); const open = (ui.week ?? L[c - 1].w) === i + 1;
    return `<details data-week="${i + 1}"${open ? ' open' : ''}><summary><span class="n num">${i + 1}</span><span class="t">${esc(t)}</span><span class="dt num">${dm(plan(a))} – ${dm(plan(a + 6))}</span><span class="g">${esc(g)}</span></summary><ol>${list.map((l) => `<li><a href="#bai-${l.n}"${isDone(l.n) ? ' class="ok"' : ''}><span class="num">${D2[l.d - 1]} ${dm(plan(l.n))}</span><span class="lt">${esc(l.title)}</span><span class="num">${l.min} phút</span></a></li>`).join('')}</ol></details>`;
  }).join('')}</div></article>`, stamps() + widget('Tiến độ', facts(true)), 'map');
}
function vocab() {
  return page(`<article class="box"><h2>Từ vựng</h2><p class="goal">520 từ bắt buộc và ${words.filter((w) => w.ext).length} từ mở rộng, giữ đúng danh sách trong app.</p><div class="row" style="margin-top:22px"><input type="search" id="q" data-draft="q" value="${esc(ui.q)}" placeholder="Tìm chữ Nhật, cách đọc, nghĩa" aria-label="Tìm từ" style="flex:1 1 240px"><select id="wf" aria-label="Lọc từ">${[['hoc', 'Từ đã học'], ['quen', 'Từ hay quên'], ['bb', 'Tất cả từ bắt buộc'], ['mr', 'Tất cả từ mở rộng']].map(([v, t]) => `<option value="${v}"${ui.wf === v ? ' selected' : ''}>${t}</option>`).join('')}</select></div><div id="wl">${vocabList()}</div></article>`, widget('Tiến độ', facts(true)) + stamps(), 'solo');
}
function vocabList() {
  const q = ui.q.trim().toLowerCase();
  let list = ui.wf === 'hoc' ? known() : ui.wf === 'quen' ? known().filter((w) => cardOf(w.id)[2] > 0).sort((a, b) => cardOf(b.id)[2] - cardOf(a.id)[2]) : words.filter((w) => w.ext === (ui.wf === 'mr'));
  if (q) list = words.filter((w) => `${w.ja} ${w.yo} ${w.vi}`.toLowerCase().includes(q));
  if (!list.length) return `<p class="soft" style="margin-top:22px">${q ? 'Không tìm thấy từ nào.' : ui.wf === 'quen' ? 'Chưa quên từ nào.' : 'Chưa học từ nào. Từ sẽ hiện ở đây sau bước "Từ mới" của mỗi bài.'}</p>`;
  const top = list.slice(0, ui.page * 60);
  return `<p class="soft num" style="margin:16px 0 8px">${list.length} từ</p><ul class="lines">${top.map((w) => { const c = cardOf(w.id); return wordLine(w).replace('</li>', `<p class="ex">${c ? `Ôn lại ${dm(c[1])}${c[2] ? ` · đã quên ${c[2]} lần` : ''}` : `Bài ${w.n}`}</p></li>`); }).join('')}</ul>${top.length < list.length ? `<p class="mid" style="margin-top:20px">${btn('wmore', 'Xem thêm 60 từ', '', 'line')}</p>` : ''}`;
}
function scores() {
  const a = acc(); const any = Object.values(a).some(([, n]) => n);
  const why = {}; for (const [, , n] of TESTS) for (const [k, v] of Object.entries(rec(n + 1).why ?? {})) why[k] = (why[k] ?? 0) + v;
  const w = weakest(); const topWhy = Object.entries(why).filter(([, v]) => v).sort((x, y) => y[1] - x[1])[0];
  return page(`<article class="box"><h2>Điểm số</h2><p class="goal">J1 bắt đầu ở 530 điểm. App quy đổi số câu đúng × 10, còn điểm thật chấm theo cách khác, nên nhắm 58 câu cho an toàn.</p>
  <ul class="bars" aria-label="Điểm bốn đề, vạch đỏ là 530">${TESTS.map(([id, t, n, goal]) => { const s = D[`t-${id}`]?.s; const c = s ? sum(s) : 0; return `<li><span>${esc(t)}</span><span class="track"><i style="width:${(c / 80) * 100}%"></i><u style="left:66.25%"></u></span><span class="v">${s ? `${est(c)} · ${lv(c)}` : `<span class="soft">${dm(plan(n))}</span>`}</span></li>`; }).join('')}</ul><p class="cap">Vạch đỏ: mức J1. Mốc cần đạt: đề 2 đúng 48 câu, đề 3 đúng 53 câu, đề chính thức đúng 58 câu.</p></article>
  <section class="sect box"><h3>Theo từng dạng</h3><p class="soft" style="text-align:center">${any ? 'Gộp luyện đề mỗi ngày, sách và các đề thi thử.' : 'Số liệu hiện sau bài đầu tiên.'}</p><ul class="bars">${Object.entries(SEC).map(([k, [name]]) => { const [c, n] = a[k]; return `<li><span lang="ja">${name}</span><span class="track"><i style="width:${n ? (c / n) * 100 : 0}%"></i><u style="left:72.5%"></u></span><span class="v">${n ? `${c}/${n}` : '<span class="soft">chưa có</span>'}</span></li>`; }).join('')}</ul><p class="cap">Vạch đỏ: 72,5%, tương ứng 58/80 câu.</p>${w.length ? `<p class="trap"><b>Dồn phần mở rộng vào:</b> ${w.map(([k, p]) => `${J(SEC[k][0])} (${Math.round(p * 100)}%)`).join(', ')}.${topWhy ? ` Lý do sai nhiều nhất: ${REASON[topWhy[0]].toLowerCase()} (${topWhy[1]} câu).` : ''}</p>` : ''}</section>
  <section class="sect box"><h3>Ghi hoặc sửa điểm</h3><div>${TESTS.map((t) => `<details${ui.draft[`open-${t[0]}`] ? ' open' : ''}><summary>${esc(t[1])}${D[`t-${t[0]}`] ? ` · ${sum(D[`t-${t[0]}`].s)}/80` : ''}</summary><div style="padding:6px 0 20px">${scoreForm(t)}<p style="margin-top:14px">${btn('score', 'Lưu điểm', `data-t="${t[0]}"${dis(lock())}`)}</p>${D[`t-${t[0]}`] ? `<div style="margin-top:12px">${verdict(t[0], sum(D[`t-${t[0]}`].s))}</div>` : ''}</div></details>`).join('')}</div><p class="err" id="score-err" hidden></p></section>`, widget('Tiến độ', facts(true)) + stamps(), 'solo');
}
function howto() {
  const s = set(); const m1 = D['t-m1']?.s ? sum(D['t-m1'].s) : null; const end = plan(84);
  const html = `<article class="box"><h2>Cách học để lấy J1 trong 12 tuần</h2>
  <p class="goal">Mỗi ngày khoảng 40 phút bắt buộc, thứ Bảy khoảng một tiếng. Tổng cộng chừng 57 giờ, chưa tính phần mở rộng.</p></article>
  <section class="sect box"><h3>Đích đến</h3><p>J1 là 530–599 điểm trên thang 0–800, từ 600 là J1+. Đề có 80 câu, gồm ba phần, khoảng 105 phút làm bài, tính cả hướng dẫn chừng 2 tiếng. 50 trong 80 câu phải nghe, nên mỗi tuần có bốn ngày nghe.</p>
  <div class="exam">${PARTS.map(([ja, vi, m, ks]) => `<div style="flex:${ks.reduce((x, k) => x + SEC[k][1], 0)}"><b lang="ja">${ja}</b><span>${vi} · ${m} phút</span><span lang="ja" style="margin-top:6px">${ks.map((k) => `${SEC[k][0]} ${SEC[k][1]}`).join('<br>')}</span></div>`).join('')}</div></section>
  <section class="sect box"><h3>Nhịp một tuần</h3><p>Mỗi thứ gắn với một dạng đề, nên không phải nghĩ xem hôm nay học gì.</p><table class="tbl"><tbody>${[['Thứ Hai', '<span lang="ja">語彙・文法、表現読解</span>: cụm cố định, ngữ pháp văn bản'], ['Thứ Ba', '<span lang="ja">発言聴解、場面把握</span>: câu nói đúng người, đúng cảnh'], ['Thứ Tư', '<span lang="ja">総合聴解</span>: nghe dài, bắt ý chốt'], ['Thứ Năm', '<span lang="ja">資料聴読解、状況把握</span>: giấy tờ, bảng số'], ['Thứ Sáu', '<span lang="ja">総合聴読解</span>: sơ đồ, lịch, nhiều điều kiện'], ['Thứ Bảy', '<span lang="ja">総合読解</span> và một phần sách, phần lớn là nghe băng thật; bốn thứ Bảy là thi thử'], ['Chủ nhật', 'Làm lại câu sai, kiểm tra 20 từ. Ngày bù nếu lỡ bài']].map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></section>
  <section class="sect box"><h3>Luật giữ kỷ luật</h3><ul class="rules"><li>Xong phần bắt buộc là xong ngày. Phần mở rộng mở ra sau đó, làm hay không tuỳ sức, không ảnh hưởng chuỗi.</li><li>Còn sức thì học mở rộng, không học trước bài mai.</li><li>Ngày quá bận: chỉ cần bước ôn thẻ, 6 phút, là giữ được chuỗi.</li><li>Lỡ một tới bốn bài: làm bài cũ nhất trước, nhiều nhất hai bài một ngày.</li><li>Lỡ từ năm bài: dời cả lịch một tuần, đừng học dồn.</li></ul></section>
  <section class="sect box"><h3>Mỗi quyển sách một chỗ</h3><p>355 câu của năm quyển đã xếp vào từng bài, mỗi câu làm mới đúng một lần, sau đó chỉ làm lại câu sai. Tới bài nào mở đúng quyển đó, không lật thêm quyển khác.</p><table class="tbl"><tbody>${[['T1: 体験テストと解説', '100 câu, có 73 phút băng giọng người thật. Thứ Bảy tuần 2–5 và 7 nghe đủ 65 câu; tuần 8 làm 35 câu đọc. Thứ Tư nói đuổi theo băng. Đề kiểu cũ nên không quy ra điểm.'], ['Quyển 8: 読解 実力養成', '90 câu, phần mở rộng tuần 1–6: đầu tuần 10 câu từ ngữ hoặc cách nói, thứ Năm 5 câu đọc bấm giờ.'], ['実践ビジネス日本語問題集', '50 câu, phần mở rộng tuần 7–10, cùng nhịp với quyển 8.'], ['BJT模試と対策', `35 câu đọc, đủ cho một lần thi thử 35 phút: ${full(plan(69))}.`], ['Quyển 4: 公式模擬テスト', `80 câu, đề duy nhất theo mẫu hiện hành. Niêm phong tới ${full(plan(76))}; làm sớm là mất thước đo tốt nhất.`]].map(([a, b]) => `<tr><th scope="row">${mix(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table><p class="soft" style="margin-top:12px">App luôn mở mỗi phần từ câu 1: bấm "Câu tiếp" để nhảy tới câu được giao. Có 44 câu đánh dấu J1+, nhiều nhất ở <span lang="ja">総合聴読解</span> (11 câu), nên đây là dạng tách J1 với J1+.</p></section>
  <section class="sect box"><h3>Mức học theo điểm đề 1</h3><p>Giáo trình viết cho người đang quanh J2. Đề 1 ngày ${dm(plan(6))} cho biết bạn ở đâu.</p><table class="tbl"><tbody>${LEVELS.map(([a, b, t, x]) => `<tr${m1 !== null && m1 >= a && m1 < b ? ' class="you"' : ''}><th scope="row">${esc(t)}</th><td>${esc(x)}</td></tr>`).join('')}</tbody></table></section>
  <section class="sect box"><h3>Ba lần quyết định</h3><table class="tbl"><tbody>${[['m2', 'Sau đề 2'], ['m3', 'Sau đề 3'], ['m4', 'Sau đề chính thức']].map(([id, t]) => { const T = TESTS.find((x) => x[0] === id); return `<tr><th scope="row">${t}, ${dm(plan(T[2]))}</th><td>${ADVICE[id].map(([m, x], i, all) => `<strong>${i === 0 ? `Từ ${m} câu` : m ? `${m}–${all[i - 1][0] - 1} câu` : `Dưới ${all[i - 1][0]} câu`}:</strong> ${esc(x)}`).join('<br>')}</td></tr>`; }).join('')}</tbody></table></section>
  <section class="sect box"><h3>Tuần thi</h3><ul class="rules"><li>Mỗi ngày 15 phút: ôn thẻ và 5 câu nghe để giữ tai. Không mở bài mới.</li><li>Tối trước ngày thi không học. Chuẩn bị giấy tờ, ngủ đủ.</li><li>Trước giờ thi, nghe một bài đã thuộc để tai vào nhịp.</li><li>Phần đọc: 5 phút cho <span lang="ja">語彙・文法</span>, 7 phút cho <span lang="ja">表現読解</span>, 16 phút cho <span lang="ja">総合読解</span>, 2 phút dự phòng.</li></ul></section>
  <section class="sect box"><h3>Đăng ký thi</h3><p>BJT thi trên máy tại trung tâm Pearson VUE, tự chọn ngày. Phí ở Nhật ghi trên áp phích 2026 là 8.000 yên. Thi xong phải chờ 3 tháng mới được thi lại, tính theo tháng: thi 27/3 thì sớm nhất 27/6.</p><p class="small" style="margin-top:10px">Nguồn, xem ngày 25/12/2026: <a href="https://www.kanken.or.jp/bjt/about/feature.html">cấu trúc đề</a>, <a href="https://www.kanken.or.jp/bjt/about/level_sample/">mức điểm và câu mẫu</a>, <a href="https://www.kanken.or.jp/bjt/contact/">hỏi đáp, quy định thi lại</a>, <a href="https://www.kanken.or.jp/bjt/brochure/images/poster_2026.pdf">phí thi</a>, <a href="https://www.kanken.or.jp/bjt/cbt_demo/">làm thử trên máy</a>.</p></section>
  <section class="sect box"><h3>Ngày bắt đầu và ngày thi</h3><div class="row" style="gap:18px"><label class="row">Bắt đầu <input type="date" id="set-start" value="${s.start}"${dis(lock())}></label><label class="row">Ngày thi <input type="date" id="set-exam" value="${s.exam}"${dis(lock())}></label></div><p class="soft" style="margin-top:10px">${dow(s.start) === 1 ? `Bài 84 rơi vào ${full(end)}.` : 'Nên bắt đầu vào thứ Hai để đề thi thử rơi vào thứ Bảy.'}${end >= s.exam ? ' <span class="err">Lịch kết thúc sau ngày thi. Dời ngày thi hoặc bỏ tuần 12.</span>' : ''}</p></section>`;
  const toc = [...html.matchAll(/<section class="sect box"><h3>([^<]*)</g)].map((x, i) => `<li><button type="button" data-act="toc" data-i="${i}">${x[1]}</button></li>`).join('');
  return page(html, widget('Trong trang này', `<ul class="toc">${toc}</ul>`), 'solo');
}

// ---------------- vẽ ----------------
const now = () => ui.pin ?? cur();
const TABS = { 'hom-nay': () => lessonView(now()), 'lo-trinh': roadmap, 'tu-vung': vocab, 'diem-so': scores, 'cach-hoc': howto };
const route = () => { const h = location.hash.slice(1); const m = /^bai-(\d+)$/.exec(h); if (m && +m[1] >= 1 && +m[1] <= 84) return ['bai', +m[1]]; return [TABS[h] ? h : 'hom-nay', null]; };
const here = () => { const [t, n] = route(); return t === 'bai' ? n : t === 'hom-nay' ? now() : null; };
// khung ngoài: ảnh đầu trang chỉ có ở màn Hôm nay, menu in đậm mục đang mở
function frame() {
  const [t, n] = route(); const k = diff(set().exam, today()); $('#photo').hidden = t !== 'hom-nay';
  $('#left').innerHTML = k > 0 ? `Còn ${k} ngày <span>tới ngày thi</span>` : k === 0 ? 'Hôm nay là ngày thi' : 'Đã qua ngày thi';
  for (const a of $$('#tabs a')) { const on = a.hash === `#${t}` || (t === 'bai' && a.hash === (L.length && n === cur() ? '#hom-nay' : '#lo-trinh')); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
}
function render(focus) {
  if (!L.length) return;
  const [t, n] = route(); const m = here(); frame(); part('#strip', m ? strip(m) : '');
  $('#view').innerHTML = t === 'bai' ? lessonView(n) : TABS[t]();
  ui.fresh = false;
  if (focus) $(focus)?.focus({ preventScroll: false });
}
function part(id, html) { const el = $(id); if (el) el.innerHTML = html; }
const fail = (id, m) => { const e = $(id); if (e) { e.textContent = m; e.hidden = !m; if (m) e.scrollIntoView({ block: 'nearest' }); } };
const nextFocus = (n) => { const s = L[n - 1].steps.find((x) => !has(n, x)); render(s ? `#st-${s}` : '.finish'); $(s ? `#st-${s}` : '.finish')?.scrollIntoView({ block: s ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };

// Số câu đúng được lưu ngay khi chọn, để làm từng dạng vào những lúc rảnh khác nhau mà không mất.
function keep(el) {
  const m = /^(dr|bk)-(\d+)-(.+)$/.exec(el.id); if (!m || !ready) return;
  const n = +m[2]; const d = (D[`d${n}`] ??= {}); const v = el.value === '' ? null : +el.value;
  if (m[1] === 'bk') { (d.bk ??= L[n - 1].book.parts.map(() => null))[+m[3]] = v; } else { d.drill ??= {}; if (v === null) delete d.drill[m[3]]; else d.drill[m[3]] = v; }
  save(`d${n}`);
}

const ACT = {
  step(b) { const s = b.dataset.s; const open = b.getAttribute('aria-expanded') === 'true'; ui.step = open ? null : s; ui.cards = null; ui.wk = null; render(`#st-${s}`); },
  tick(b, n) { tick(n, b.dataset.s); nextFocus(n); },
  learn(b, n) { introduce(L[n - 1].words); tick(n, 'tu'); nextFocus(n); },
  more(b, n) { introduce(L[n - 1].more); const d = (D[`d${n}`] ??= {}); (d.ext ??= {}).w = stamp(); save(`d${n}`); render(); },
  cards(b) { const ext = !!b.dataset.x; ui.cards = { ext, q: due(ext).slice(0, CAP).map((w) => w.id), i: 0, show: false }; if (!ext) ui.step = 'on'; render(); $('[data-act=flip]')?.focus({ preventScroll: true }); },
  flip() { ui.cards.show = true; part('#cards', cardFace()); $('[data-act=grade][data-ok="1"]')?.focus({ preventScroll: true }); },
  grade(b, n) {
    const c = ui.cards; const id = c.q[c.i]; const ok = b.dataset.ok === '1';
    if (!c.again?.has(id)) grade(id, ok);
    if (!ok) { (c.again ??= new Set()).add(id); c.q.push(id); }
    c.i++; c.show = false;
    if (c.i < c.q.length) { part('#cards', cardFace()); $('[data-act=flip]')?.focus({ preventScroll: true }); return; }
    ui.cards = null; if (c.ext) { const d = (D[`d${n}`] ??= {}); (d.ext ??= {}).on = stamp(); save(`d${n}`); render(); $('.ext')?.scrollIntoView({ block: 'nearest' }); return; }
    if (!has(n, 'on')) tick(n, 'on'); else ui.step = undefined; nextFocus(n);
  },
  drill(b, n) {
    const l = L[n - 1]; const out = {};
    for (const x of l.drill) { const v = $(`#dr-${n}-${x.s}`).value; if (v === '') { fail('#drill-err', 'Chọn số câu đúng cho từng dạng rồi bấm lại.'); return; } out[x.s] = +v; }
    const bk = (l.book?.parts ?? []).map((_, i) => $(`#bk-${n}-${i}`).value);
    if (bk.includes('')) { fail('#drill-err', 'Chọn số câu đúng cho từng phần của sách rồi bấm lại.'); return; }
    const d = (D[`d${n}`] ??= {}); d.drill = out; if (bk.length) d.bk = bk.map(Number); tick(n, 'luyen'); nextFocus(n);
  },
  quiz(b, n) {
    const d = (D[`d${n}`] ??= {}); const q = (d.quiz ??= [null, null, null]); q[+b.dataset.i] = +b.dataset.k;
    if (q.every((v) => v !== null)) { tick(n, 'chot'); ui.hold = n; } else save(`d${n}`);
    ui.step = 'chot'; ui.pin = n; render();
  },
  seal() { ui.step = null; ui.hold = null; ui.fresh = true; render('.finish'); $('.finish')?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
  why(b, n) { const d = (D[`d${n}`] ??= {}); const w = (d.why ??= {}); const k = b.dataset.k; w[k] = Math.max(0, (w[k] ?? 0) + +b.dataset.v); save(`d${n}`); ui.step = 'chua'; render(`[data-k="${k}"][data-v="${b.dataset.v}"]`); },
  wk(b, n) { startWk(L[n - 1]); ui.step = 'kiemtra'; render(); },
  wkpick(b) { const k = ui.wk; k.pick = +b.dataset.k; const q = k.qs[k.i]; if (k.pick === q.a) k.ok++; else { introduce([q.id]); grade(q.id, false); } part('#wk', wkFace()); $('[data-act=wknext]')?.focus({ preventScroll: true }); },
  wknext(b, n) {
    const k = ui.wk; if (k.i + 1 < k.qs.length) { k.i++; k.pick = null; part('#wk', wkFace()); return; }
    (D[`d${n}`] ??= {}).wk = [k.ok, k.qs.length]; ui.wk = null; tick(n, 'kiemtra'); ui.step = 'kiemtra'; render('#st-kiemtra');
  },
  score(b) {
    const id = b.dataset.t; const out = {};
    for (const k of Object.keys(SEC)) { const v = $(`#sc-${id}-${k}`).value; if (v === '') { fail('#score-err', `Còn thiếu ${SEC[k][0]}. Ghi đủ chín dạng rồi lưu.`); return; } out[k] = +v; }
    D[`t-${id}`] = { at: stamp(), s: out }; save(`t-${id}`);
    for (const k of Object.keys(SEC)) delete ui.draft[`sc-${id}-${k}`];
    const n = b.dataset.n ? +b.dataset.n : TESTS.find((x) => x[0] === id)[2];
    if (!has(n, 'thi') && !locked(n)) { tick(n, 'thi'); }
    if (b.dataset.n) nextFocus(n); else { ui.draft[`open-${id}`] = true; render(); }
  },
  shift() { D.settings = { ...set(), start: add(set().start, 7) }; save('settings'); render(); },
  toc(b) { $$('.sect')[+b.dataset.i]?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
  wmore() { ui.page++; part('#wl', vocabList()); },
  say(b) { const u = new SpeechSynthesisUtterance(b.dataset.t); u.lang = 'ja-JP'; u.rate = 0.95; const v = speechSynthesis.getVoices().find((x) => x.lang.replace('_', '-').startsWith('ja')); if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); },
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (!b || b.disabled || b.type === 'checkbox') return; ACT[b.dataset.act]?.(b, here()); });
document.addEventListener('change', (e) => {
  const el = e.target; const n = here();
  if (el.dataset.act === 'ext') { const d = (D[`d${n}`] ??= {}); const x = (d.ext ??= {}); if (el.checked) x[el.dataset.i] = stamp(); else delete x[el.dataset.i]; save(`d${n}`); return; }
  if (el.id === 'wf') { ui.wf = el.value; ui.page = 1; ui.q = ''; render('#wf'); return; }
  if ((el.id === 'set-start' || el.id === 'set-exam') && el.value) { D.settings = { ...set(), [el.id === 'set-start' ? 'start' : 'exam']: el.value }; save('settings'); render(`#${el.id}`); return; }
  if (el.dataset.draft && el.id !== 'q') { ui.draft[el.dataset.draft] = el.value; keep(el); fail('#drill-err', ''); fail('#score-err', ''); }
});
document.addEventListener('input', (e) => { if (e.target.id === 'q') { ui.q = e.target.value; ui.page = 1; part('#wl', vocabList()); } });
document.addEventListener('toggle', (e) => { const d = e.target; if (d.dataset?.week && d.open) { ui.week = +d.dataset.week; for (const x of $$('.weeks>details')) if (x !== d) x.open = false; } }, true);
document.addEventListener('keydown', (e) => { if (!ui.cards || /INPUT|SELECT/.test(e.target.tagName) || !$('#cards')) return; if (e.key === ' ' && !ui.cards.show) { e.preventDefault(); ACT.flip(); } else if (ui.cards.show && (e.key === '1' || e.key === '2')) { e.preventDefault(); ACT.grade({ dataset: { ok: e.key === '2' ? '1' : '0' } }, here()); } });
const leave = () => { ui.step = undefined; ui.cards = null; ui.wk = null; ui.page = 1; ui.pin = null; ui.hold = null; };
$('#tabs').addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && a.hash === location.hash) { leave(); render(); } });
addEventListener('hashchange', () => { leave(); render(); scrollTo(0, 0); $('#view').focus({ preventScroll: true }); });
// qua nửa đêm mà trang vẫn mở thì vẽ lại theo ngày mới
let shown = today(); document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== shown) { shown = today(); leave(); render(); } });

// giọng đọc tiếng Nhật của máy, nếu có
if ('speechSynthesis' in window) { const find = () => { if (speechSynthesis.getVoices().some((v) => /^ja/i.test(v.lang))) document.documentElement.classList.add('ja-voice'); }; find(); speechSynthesis.addEventListener?.('voiceschanged', find); }

// ---------------- khởi động ----------------
async function start(saved) {
  if (saved?.ui) Object.assign(ui, saved.ui, { cards: null, wk: null, fresh: false });
  frame();
  try {
    const [a, b] = await Promise.all(['lessons.json', 'words.json'].map((f) => fetch(f).then((r) => { if (!r.ok) throw new Error(f); return r.json(); })));
    L = a; words = b.map(([id, ja, yo, vi, xj, xv, n, ext, tag]) => ({ id, ja, yo, vi, xj, xv, n, ext: !!ext, tag }));
    for (const w of words) W.set(w.id, w);
  } catch { $('#view').innerHTML = '<p class="err">Không tải được nội dung giáo trình. Kiểm tra mạng rồi mở lại trang.</p>'; return; }
  render(); connect();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ ui: { draft: ui.draft, pin: ui.pin, q: ui.q, wf: ui.wf, week: ui.week, page: ui.page } }));
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
}
