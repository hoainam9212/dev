// Thứ Bảy có sách: ghi số câu đúng từng phần, tính vào tỉ lệ (trừ phần gộp hai dạng), xem trước bài khoá.
const run = require('./test.cjs'); const assert = require('assert');
const one = async ([n, date, vals, sec, want]) => { const errs = await run(async ({ p, go }) => {
  await go(`#bai-${n}`); await p.locator('#st-luyen').click(); const sel = p.locator('.drill select'); const c = await sel.count(); assert.equal(c, 1 + vals.length);
  await sel.nth(0).selectOption('3'); await p.getByRole('button', { name: 'Xong phần luyện đề' }).click(); assert.match(await p.textContent('#drill-err'), /từng phần của sách/);
  for (let i = 0; i < vals.length; i++) await sel.nth(i + 1).selectOption(String(vals[i])); if (n !== 34) await p.screenshot({ path: `g-${n}.png` });
  await p.getByRole('button', { name: 'Xong phần luyện đề' }).click(); const d = await p.evaluate((k) => JSON.parse(localStorage.getItem('giao-trinh-bjt-j1'))[k], `d${n}`); assert.deepEqual(d.bk, vals); assert.deepEqual(d.drill, { 'sogo-dokkai': 3 });
  await go('#diem-so'); const row = await p.locator('.sect .bars li').filter({ has: p.locator(`span[lang=ja]:text-is("${sec}")`) }).innerText(); assert(row.includes(want), `${n}: ${row}`); console.log('bài', n, sec, row.split('\n').pop());
}, { date, fonts: n !== 34, size: [390, 1100] }); assert.deepEqual(errs, []); };
(async () => { await Promise.all([[13, '2027-01-09T10:00:00+09:00', [7], '場面把握', '7/10'], [34, '2027-01-30T10:00:00+09:00', [9], '資料聴読解', 'chưa có'], [55, '2027-02-20T10:00:00+09:00', [6, 7, 11], '総合読解', '14/19'], [69, '2027-03-06T10:00:00+09:00', [8, 7, 9], '表現読解', '7/10']].map(one));
  const e = await run(async ({ p, go }) => { await go('#bai-69'); await p.locator('#st-luyen').click(); assert.match(await p.textContent('.drill'), /BJT模試と対策/); await go('#cach-hoc'); await p.screenshot({ path: 'g-how.png', fullPage: true }); }, { size: [820, 900] }); assert.deepEqual(e, []); run.close(); console.log('sách: đạt'); })().catch((e) => { console.error(e); process.exit(1); });
