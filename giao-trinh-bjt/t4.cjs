// Học tranh thủ: bỏ dở giữa từng bước rồi mở lại trang thì phần đã làm còn nguyên.
const run = require('./test.cjs'); const assert = require('assert');
(async () => {
  const mode = process.argv[2]; const out = {};
  const errs = await run(async ({ p, go }) => {
    const again = async () => { await p.waitForTimeout(150); await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForSelector('.step'); await p.waitForFunction(() => !document.querySelector('.step h3 button') || !/Đang mở/.test(document.body.innerText)); await p.waitForTimeout(400); };
    const open = async (s) => { if ((await p.locator(`#st-${s}`).getAttribute('aria-expanded')) !== 'true') await p.locator(`#st-${s}`).click(); };
    await go(''); await open('tu'); await p.locator('[data-act=learn]').click(); await again(); out['từ mới'] = await p.locator('#st-tu .seal.on').count() === 1;
    await p.clock.setFixedTime(new Date('2026-12-29T12:10:00+09:00')); await go('#bai-2'); await again(); await open('on');
    await p.locator('[data-act=cards]').click(); const n = +(await p.locator('#cards .num').innerText()).split('/')[1]; for (let i = 0; i < 3; i++) { await p.keyboard.press(' '); await p.keyboard.press('2'); } await again(); await open('on'); await p.locator('[data-act=cards]').click(); out['thẻ ôn'] = +(await p.locator('#cards .num').innerText()).split('/')[1] === n - 3;
    await again(); await open('luyen'); await p.locator('#dr-2-hatsugen').selectOption('3'); await again(); await open('luyen'); out['luyện đề'] = (await p.locator('#dr-2-hatsugen').inputValue()) === '3' && (await p.locator('#dr-2-goi').inputValue()) === '' && (await p.locator('#st-luyen .seal.on').count()) === 0;
    await open('chot'); await p.locator('.quiz').nth(0).locator('.opt').nth(0).click(); await again(); await open('chot'); out['câu chốt'] = (await p.locator('.quiz').nth(0).locator('.why').count()) === 1 && (await p.locator('.quiz').nth(1).locator('.why').count()) === 0;
    await p.clock.setFixedTime(new Date('2027-02-20T10:00:00+09:00')); await go('#bai-55'); await again(); await open('luyen'); await p.locator('#bk-55-1').selectOption('7'); await again(); await open('luyen'); out['sách'] = (await p.locator('#bk-55-1').inputValue()) === '7' && (await p.locator('#bk-55-0').inputValue()) === ''; await go('#diem-so'); await p.waitForSelector('.bars');
  }, { mode, date: '2026-12-28T12:10:00+09:00', fonts: false });
  console.log(mode, JSON.stringify(out), 'lỗi', errs.length); run.close(); process.exit(Object.values(out).every(Boolean) && !errs.length ? 0 : 1);
})().catch((e) => { console.error(String(e).slice(0, 400)); process.exit(1); });
