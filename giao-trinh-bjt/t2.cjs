const run = require('./test.cjs'); const assert = require('assert');
const click = (p, t) => p.getByRole('button', { name: t }).first().click();
async function lesson(p, { good = true } = {}) {
  // làm trọn bài đang mở theo đúng thứ tự các bước
  for (let i = 0; i < 9; i++) {
    const open = await p.evaluate(() => document.querySelector('.step h3 button[aria-expanded=true]')?.dataset.s ?? null);
    if (!open) break;
    if (open === 'on') {
      const start = p.locator('[data-act=cards]'); if (!(await start.count())) { await click(p, 'Xong bước này'); continue; }
      await start.click(); let k = 0; while (await p.locator('#cards').count()) { await p.locator('[data-act=flip]').click(); await p.locator(`[data-act=grade][data-ok="${k % 9 === 4 && k < 30 ? 0 : 1}"]`).click(); k++; if (k > 80) throw new Error('thẻ không dứt'); }
    } else if (open === 'tu') await p.locator('[data-act=learn]').click();
    else if (open === 'luyen') { await click(p, 'Xong phần luyện đề'); assert(await p.locator('#drill-err').isVisible()); for (const s of await p.locator('.drill select').all()) { const n = await s.locator('option').count(); await s.selectOption(String(Math.max(0, n - 2 - (i % 2)))); } for (const c of await p.locator('.drill input[type=checkbox]').all()) await c.check(); await click(p, 'Xong phần luyện đề'); }
    else if (open === 'chot') { for (let q = 0; q < 3; q++) await p.locator(`.quiz:nth-of-type(${q + 1}) .opt`).nth(q).click(); await click(p, 'Đóng dấu hôm nay'); break; }
    else if (open === 'thi') { const v = [3, 5, 5, 3, 5, 5, 6, 6, 6]; let j = 0; for (const s of await p.locator('.grid9 select').all()) await s.selectOption(String(v[j++])); await click(p, 'Lưu điểm'); }
    else if (open === 'chua') { await p.locator('[data-act=why][data-k=nghe][data-v="1"]').click(); await p.locator('[data-act=why][data-k=nghe][data-v="1"]').click(); await p.locator('[data-act=why][data-k=tu][data-v="1"]').click(); await click(p, 'Chữa xong'); }
    else if (open === 'kiemtra') { await click(p, 'Bắt đầu'); let k = 0; while (await p.locator('#wk').count()) { await p.locator('#wk .opt').nth(k % 4).click(); await p.locator('[data-act=wknext]').click(); if (++k > 25) throw new Error('kiểm tra không dứt'); } break; }
    else await p.locator(`.step .body [data-act=tick]`).click();
  }
}
const D = (n) => { const d = new Date(Date.UTC(2026, 11, 28 + n - 1, 3)); return d.toISOString(); };
(async () => {
  for (const mode of [process.argv[2]]) {
    const errs = await run(async ({ p, go, setDate }) => {
      await go(); await lesson(p);
      assert(await p.locator('.finish').isVisible(), 'chưa thấy con dấu'); console.log(mode, 'bài 1:', (await p.textContent('.finish')).replace(/\s+/g, ' ').slice(0, 160));
      await p.screenshot({ path: `c-${mode}-done.png` });
      assert(await p.locator('.ext .tasks').isVisible()); await p.locator('.ext summary').click(); await p.locator('[data-act=more]').click(); await p.locator('.ext .tasks input').first().check();
      for (let n = 2; n <= 7; n++) { await setDate(D(n)); await go(); const h = await p.textContent('h2'); await lesson(p); const f = await p.locator('#facts').innerText(); assert(await p.locator('.finish').count(), `bài ${n} chưa xong: ${h}`); if (n === 2) { const b = p.locator('.ext [data-act=cards]'); console.log(mode, 'thẻ mở rộng:', await b.innerText()); await b.click(); let k = 0; while (await p.locator('.ext #cards').count()) { await p.keyboard.press(' '); await p.keyboard.press(k === 0 ? '1' : '2'); if (++k > 60) throw new Error('thẻ mở rộng không dứt'); } assert.equal(await p.locator('.ext [data-act=cards]').count(), 0); console.log(mode, 'đã lật', k, 'lượt'); }
        if (n === 2 || n === 6 || n === 7) console.log(mode, 'bài', n, h, '|', f.replace(/\n+/g, ' ')); if (n === 7) { console.log(mode, 'chữa đề:', (await p.locator('.step').nth(2).innerText()).slice(0, 60)); } }
      await setDate(D(8)); await go(); assert.match(await p.textContent('h2'), /Cụm cố định khi nghe điện thoại/);
      // tải lại vẫn còn
      const facts = (await p.locator('#facts').innerText()).replace(/\n+/g, ' '); assert.match(facts, /7\/84/); assert.match(facts, /Chuỗi 6 ngày/);
      // nghỉ 3 ngày rồi quay lại
      await setDate(D(11)); await go(); console.log(mode, 'nghỉ 3 ngày:', (await p.textContent('.trap')).slice(0, 120), '|', await p.textContent('h2'));
      await lesson(p); console.log(mode, 'làm bù:', (await p.textContent('.finish')).replace(/\s+/g, ' ').slice(0, 170));
      // nghỉ 9 ngày: đề nghị dời lịch
      await setDate(D(20)); await go(); console.log(mode, 'nghỉ dài:', (await p.textContent('.trap')).slice(0, 110)); await click(p, 'Dời lịch 1 tuần'); console.log(mode, 'sau khi dời:', (await p.textContent('.trap')).slice(0, 90));
      await go('#diem-so'); await p.screenshot({ path: `c-${mode}-score.png`, fullPage: true }); console.log(mode, 'điểm:', (await p.locator('.bars').first().innerText()).replace(/\n+/g, ' ').slice(0, 90));
      await go('#tu-vung'); console.log(mode, 'từ đã học:', await p.textContent('#wl .soft')); await p.fill('#q', '折り返し'); assert(await p.locator('#wl li').count() >= 1); await p.selectOption('#wf', 'quen'); console.log(mode, 'hay quên:', (await p.textContent('#wl')).slice(0, 40));
      await go('#cach-hoc'); console.log(mode, 'mức:', (await p.locator('.you').innerText()).replace(/\n+/g, ' ').slice(0, 60), '|', (await p.locator('.err').allInnerTexts()).join());
      if (mode === 'db') { // hỏng đường gửi: giữ trên máy, mở lại thì gửi tiếp
        await go('#bai-9'); await p.evaluate(() => { window.__fail = true; }); await p.locator('.step h3 button[aria-expanded=true]').waitFor(); await p.locator('[data-act=cards]').click(); while (await p.locator('#cards').count()) { await p.keyboard.press(' '); await p.keyboard.press('2'); }
        await p.waitForFunction(() => /Chưa gửi được/.test(document.querySelector('#note').textContent), null, { timeout: 8000 }); const pend = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('giao-trinh-bjt-j1-cho-gui'))).length); assert(pend > 0);
        await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForSelector('.step'); await p.waitForFunction(() => !localStorage.getItem('giao-trinh-bjt-j1-cho-gui'), null, { timeout: 5000 }); assert.equal(await p.locator('.step.done').count(), 1); console.log('hỏng mạng: giữ', pend, 'bản ghi, mở lại đã gửi hết'); }
      if (mode === 'db') { const db = await p.evaluate(() => [Object.keys(JSON.parse(localStorage.getItem('__db'))).sort().join(' '), localStorage.getItem('giao-trinh-bjt-j1')]); console.log('kho:', db[0], '| local:', db[1]); }
    }, { mode, fonts: false });
    console.log(mode, 'lỗi:', errs);
  }
  run.close();
})().catch((e) => { console.error(e); process.exit(1); });
