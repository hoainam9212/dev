// Đối chiếu giáo trình với app: tên tình huống, số từ, chữ còn sót, mẫu xưng hô.
import { readFileSync } from 'node:fs';
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
const L = JSON.parse(read('./page/lessons.json')); const W = JSON.parse(read('./page/words.json'));
const src = read('../data/authored/business-scenarios.ts'); const titles = [...src.matchAll(/sc\(\s*(\d+),\s*'([^']+)'/g)].map((m) => [+m[1], m[2]]);
let bad = 0; const say = (...a) => { bad++; console.log(...a); };
for (const l of L) {
  for (const [k, t, m] of l.e ?? []) { const s = /Tình huống (\d+) "([^"]+)"/.exec(t); if (s) { const T = titles.find(([n]) => n === +s[1]); if (!T || !T[1].startsWith(s[2])) say('sai tình huống', l.n, t, T); } if (!['App', 'Sách', 'Nghe', 'Viết', 'Web'].includes(k) || !(m > 0)) say('việc lạ', l.n, k, m); if (/chat này|mình sửa|13\/3/.test(t)) say('chữ sót', l.n, t); }
  for (const r of l.r ?? []) if (r.length < 2 || r.some((x) => !x)) say('dòng thiếu', l.n, r);
  for (const q of l.q ?? []) if (!q.why || q.why.length < 12 || q.c.some((c) => q.c.filter((x) => x === c).length > 1)) say('câu chốt', l.n, q.p);
}
if (W.some((w) => !w[1] || !w[3])) say('từ thiếu nghĩa'); if (new Set(W.map((w) => w[0])).size !== W.length) say('trùng mã từ');
console.log('kiểm xong, lỗi:', bad, '· tình huống dùng', [...new Set(L.flatMap((l) => (l.e ?? []).map(([, t]) => /Tình huống (\d+)/.exec(t)?.[1]).filter(Boolean)))].sort((a, b) => a - b).join(','));
