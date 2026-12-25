// Ghép bài giảng (src/) với kho từ của app thành 84 bài: page/lessons.json và page/words.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import A from './src/w01-03.mjs';
import B from './src/w04-06.mjs';
import C from './src/w07-09.mjs';
import D from './src/w10-12.mjs';
import { EXTRA, EXTRA_PLAN } from './src/extras.mjs';
import { INVENTORY, SAT, TASKS } from './src/books.mjs';

const bundle = JSON.parse(readFileSync(new URL('./bundle.json', import.meta.url), 'utf8'));
const taught = [...A, ...B, ...C, ...D];
const fail = (m) => { throw new Error(m); };

// ---- từ vựng ----
const isExtra = (v) => v.id.includes('-more');
const core = (u) => bundle.vocab.filter((v) => v.week === u && !isExtra(v));
const byJa = (u, ja) => bundle.vocab.find((v) => v.week === u && isExtra(v) && v.ja === ja) ?? bundle.vocab.find((v) => v.week === u && v.ja === ja) ?? fail(`không có từ ${ja} ở tuần ${u}`);
const chunk = (list, n) => { const out = []; const size = Math.ceil(list.length / n); for (let i = 0; i < n; i++) out.push(list.slice(i * size, (i + 1) * size)); return out; };
const spread = (list, n) => { const out = Array.from({ length: n }, () => []); const base = Math.floor(list.length / n); let extra = list.length % n; let i = 0; for (let d = 0; d < n; d++) { const k = base + (extra-- > 0 ? 1 : 0); out[d] = list.slice(i, i + k); i += k; } return out; };

const UNIT = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 9, 9: 10, 12: 16 };
const wordsOf = {}; // "w-d" → từ bắt buộc
for (const [w, u] of Object.entries(UNIT)) spread(core(u), 5).forEach((ws, i) => (wordsOf[`${w}-${i + 1}`] = ws));
spread([...core(11), ...core(13), ...core(14)], 10).forEach((ws, i) => (wordsOf[`${i < 5 ? 10 : 11}-${(i % 5) + 1}`] = ws));

const used = {}; // số từ mở rộng đã lấy của mỗi tuần từ vựng
const moreOf = {};
for (const [w, plan] of Object.entries(EXTRA_PLAN)) {
  const lists = plan.map(([u, n]) => { const from = used[u] ?? 0; used[u] = from + n; return EXTRA[u].slice(from, from + n).map((ja) => byJa(u, ja)); });
  const perDay = Array.from({ length: 5 }, () => []);
  for (const l of lists) spread(l, 5).forEach((ws, i) => perDay[i].push(...ws));
  perDay.forEach((ws, i) => (moreOf[`${w}-${i + 1}`] = ws));
}
for (const u of Object.keys(EXTRA)) if ((used[u] ?? 0) < EXTRA[u].length) console.log(`tuần từ ${u}: còn ${EXTRA[u].length - (used[u] ?? 0)} từ mở rộng chưa xếp`);

// ---- luyện đề trong app: số câu mỗi dạng theo tuần ----
const NORMAL = {
  1: [['goi', 6], ['hyogen', 3]], 2: [['hatsugen', 4], ['bamen', 2]], 3: [['sogo-chokai', 4]],
  4: [['shiryo', 3], ['jokyo', 2]], 5: [['sogo-chodokkai', 4]], 6: [['sogo-dokkai', 4]],
};
const MOCK_WEEK = { ...NORMAL, 4: [['shiryo', 3], ['jokyo', 2], ['sogo-dokkai', 4]], 6: [] };
const DRILL = {
  1: { 1: [['demo', 12]], 2: [['hatsugen', 4], ['bamen', 2], ['goi', 6], ['hyogen', 3]], 3: NORMAL[3], 4: MOCK_WEEK[4], 5: NORMAL[5], 6: [] },
  2: NORMAL, 3: NORMAL, 4: NORMAL, 5: NORMAL, 6: MOCK_WEEK, 7: NORMAL, 8: NORMAL, 9: MOCK_WEEK,
  10: { 1: [['goi', 9], ['hyogen', 5]], 2: [['hatsugen', 6], ['bamen', 3]], 3: [['sogo-chokai', 6]], 4: [['shiryo', 5], ['jokyo', 3]], 5: [['sogo-chodokkai', 6]], 6: [['sogo-dokkai', 6]] },
  11: { 1: [['goi', 9], ['hyogen', 4]], 2: [['hatsugen', 6], ['bamen', 3]], 3: [['sogo-chokai', 6]], 4: [['shiryo', 4], ['jokyo', 3], ['sogo-dokkai', 6]], 5: [['sogo-chodokkai', 6]], 6: [] },
  12: MOCK_WEEK,
};
const PER = { demo: 1.5, bamen: 1.5, hatsugen: 1.5, 'sogo-chokai': 3.5, jokyo: 2, shiryo: 2, 'sogo-chodokkai': 3.5, goi: 1, hyogen: 1, 'sogo-dokkai': 2 };
// ---- ngày đặc biệt ----
const MOCK = {
  1: { id: 'm1', title: 'Đề thi thử 1: đo điểm xuất phát', goal: 'Biết mình đang ở mức nào để chọn mức học.', where: 'App: BJT › Thi thử › Đề thi thử 1 › Bắt đầu.' },
  6: { id: 'm2', title: 'Đề thi thử 2: giữa chặng', goal: 'So với đề 1, xem dạng nào lên, dạng nào đứng yên.', where: 'App: BJT › Thi thử › Đề thi thử 2 › Bắt đầu.' },
  9: { id: 'm3', title: 'Đề thi thử 3: quyết định ngày thi', goal: 'Biết có nên giữ ngày thi hay dời.', where: 'App: BJT › Thi thử › Đề thi thử 3 › Bắt đầu.' },
  11: { id: 'm4', title: 'Đề chính thức trong quyển 4', goal: 'Tổng duyệt bằng đề và băng thật.', where: 'App: BJT › Sách của tôi › Quyển 4 › Thi thử 105 phút. App tự đặt 105 phút, không phải chỉnh.' },
};
const SUNDAY = {
  1: 'Chữa đề 1, chọn mức học', 6: 'Chữa đề 2, chỉnh phần mở rộng', 9: 'Chữa đề 3, giữ hay dời ngày thi', 11: 'Chữa đề chính thức, lập danh sách 10 lỗi',
};

function mulberry(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const shuffleQ = ([p, ch, why], seed) => {
  if (ch.length !== 4 || new Set(ch).size !== 4) fail(`lựa chọn trùng hoặc thiếu: ${p}`);
  const rnd = mulberry(seed); const idx = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { p, c: idx.map((i) => ch[i]), a: idx.indexOf(0), why };
};

const lessons = [];
for (let w = 1; w <= 12; w++) for (let d = 1; d <= 7; d++) {
  const n = (w - 1) * 7 + d;
  const L = { n, w, d };
  const T = taught.find((x) => x.w === w && x.d === d);
  if (d === 7) {
    Object.assign(L, w === 12
      ? { kind: 'rest', title: 'Nghỉ', goal: 'Chỉ ôn thẻ 5 phút. Tuần thi bắt đầu từ mai.', steps: ['on'], min: 5 }
      : { kind: 'review', title: SUNDAY[w] ?? 'Làm lại câu sai, kiểm tra từ của tuần', goal: SUNDAY[w] ? 'Mỗi câu sai ghi một lý do. Lý do lặp lại nhiều nhất là việc của tuần sau.' : 'Không học gì mới. Đây cũng là ngày bù nếu lỡ bài.', steps: ['on', MOCK[w] ? 'chua' : 'sai', 'kiemtra'], min: MOCK[w] ? 45 : 25 });
  } else if (d === 6 && MOCK[w]) {
    Object.assign(L, { kind: 'mock', ...MOCK[w], steps: ['on', 'thi'], min: 115 });
    L.mock = L.id; delete L.id;
  } else if (w === 12 && d === 6) {
    Object.assign(L, { kind: 'final', title: 'Diễn tập nhẹ', goal: 'Làm lại câu từng sai, soát giấy tờ và đường đi.', steps: ['on', 'sai', 'chuanbi'], min: 40 });
  } else {
    if (!T) fail(`thiếu bài giảng tuần ${w} ngày ${d}`);
    if (T.q.length !== 3) fail(`tuần ${w} ngày ${d}: cần 3 câu chốt`);
    const drill = DRILL[w][d].map(([s, k]) => ({ s, k }));
    const words = (wordsOf[`${w}-${d}`] ?? []).map((v) => v.id);
    const more = (moreOf[`${w}-${d}`] ?? []).map((v) => v.id);
    const book = d === 6 ? SAT[w] : undefined;
    const tasks = TASKS[`${w}-${d}`] ?? T.e; if (!tasks.length) fail(`tuần ${w} ngày ${d}: phần mở rộng trống`);
    const steps = [n === 1 ? null : 'on', words.length ? 'tu' : null, 'diem', 'luyen', 'chot'].filter(Boolean);
    const min = Math.round((n === 1 ? 0 : 6) + words.length * 0.75 + 7 + drill.reduce((m, x) => m + x.k * PER[x.s], 0) + (book ? book.min : 0) + 4);
    Object.assign(L, { kind: 'lesson', title: T.title, goal: T.goal, steps, min, words, more, t: T.t, r: T.r, x: T.x, drill, q: T.q.map((q, i) => shuffleQ(q, n * 31 + i * 7 + 5)), e: tasks.map(([k, t, m]) => [k, t, m]) });
    if (book) L.book = book;
  }
  lessons.push(L);
}

// ---- kiểm ----
// sách: mỗi câu của năm quyển được giao mới đúng một lần
const seen = Object.fromEntries(Object.keys(INVENTORY).map((k) => [k, new Set()]));
const give = (id, a, b, at) => { for (let q = a; q <= b; q++) { if (q > INVENTORY[id] || seen[id].has(q)) fail(`sách ${id} câu ${q} ở ${at}: trùng hoặc không có`); seen[id].add(q); } };
for (const [w, x] of Object.entries(SAT)) for (const p of x.parts) give(p.id, 1, p.k, `tuần ${w} thứ Bảy`);
for (const [k, list] of Object.entries(TASKS)) { const [w, d] = k.split('-').map(Number); if (MOCK[w] && d === 6) fail(`${k} là ngày thi thử`); for (const [, , , use] of list) if (use) give(use.id, use.a, use.b, k); }
give('Q4', 1, 80, 'tuần 11');
for (const k of Object.keys(INVENTORY)) if (seen[k].size !== INVENTORY[k]) fail(`sách ${k}: mới xếp ${seen[k].size}/${INVENTORY[k]} câu`);
console.log('sách:', Object.values(INVENTORY).reduce((a, b) => a + b, 0), 'câu, câu nào cũng có đúng một chỗ');
const total = {};
for (const l of lessons) for (const x of l.drill ?? []) total[x.s] = (total[x.s] ?? 0) + x.k;
const pool = {};
for (const it of bundle.items) if (!it.set.startsWith('mock') && it.set !== 'demo') pool[it.section] = (pool[it.section] ?? 0) + it.questions.length;
for (const s of Object.keys(pool)) if (pool[s] !== total[s]) fail(`dạng ${s}: xếp ${total[s]} câu, kho có ${pool[s]}`);
const pos = [0, 0, 0, 0]; let nq = 0;
for (const l of lessons) for (const q of l.q ?? []) { pos[q.a]++; nq++; }

const rec = {};
const wordRow = (id, n, ext) => { const v = bundle.vocab.find((x) => x.id === id); return [v.id, v.ja, v.reading === v.ja ? '' : v.reading, v.vi, v.example?.ja ?? '', v.example?.vi ?? '', n, ext ? 1 : 0, v.tag]; };
const words = [];
for (const l of lessons) { for (const id of l.words ?? []) { if (rec[id]) fail(`trùng ${id}`); rec[id] = 1; words.push(wordRow(id, l.n, false)); } for (const id of l.more ?? []) { if (rec[id]) fail(`trùng ${id}`); rec[id] = 1; words.push(wordRow(id, l.n, true)); } }

mkdirSync(new URL('./page/', import.meta.url), { recursive: true });
const lines = (a) => '[\n' + a.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n';
writeFileSync(new URL('./page/lessons.json', import.meta.url), lines(lessons));
writeFileSync(new URL('./page/words.json', import.meta.url), lines(words));
console.log('bài', lessons.length, '· bài giảng', taught.length, '· câu chốt', nq, 'vị trí đáp án', pos.join('/'));
console.log('từ bắt buộc', words.filter((w) => !w[7]).length, '· từ mở rộng', words.filter((w) => w[7]).length, '· câu luyện', JSON.stringify(total));
for (let w = 1; w <= 12; w++) console.log('tuần', w, lessons.filter((l) => l.w === w).map((l) => l.min + "'").join(' '), '· từ/ngày', lessons.filter((l) => l.w === w).map((l) => `${l.words?.length ?? 0}+${l.more?.length ?? 0}`).join(' '));
console.log('tổng phút bắt buộc', lessons.reduce((m, l) => m + l.min, 0));
