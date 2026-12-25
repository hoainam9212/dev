// Năm quyển sách của người học trong app (soát 2026-12-25): từng phần, số câu, và chỗ của từng câu trong 84 bài.
// build.mjs kiểm: mỗi câu được giao mới đúng một lần, không thiếu, không trùng.
export const INVENTORY = {
  'T1-1-1': 10, 'T1-1-2': 10, 'T1-1-3': 15, 'T1-2-1': 15, 'T1-2-2': 15, 'T1-3-1': 10, 'T1-3-2': 10, 'T1-3-3': 15,
  'Q8-1': 30, 'Q8-2': 30, 'Q8-3': 30, 'MO-1': 10, 'MO-2': 10, 'MO-3': 15, 'JS-1': 12, 'JS-2': 18, 'JS-3': 20, 'Q4': 80,
};
const T1 = 'T1: 体験テストと解説'; const voice = 'Vào BJT › Sách của tôi › T1, bấm đúng tên phần. Băng là giọng người thật, nên đeo tai nghe.';

/** Thứ Bảy, phần bắt buộc: tuần → sách. `s` là dạng tính vào tỉ lệ đúng; `mix` thì chỉ ghi, không tính. */
export const SAT = {
  2: { b: T1, how: voice, min: 18, parts: [{ id: 'T1-1-1', s: 'bamen', k: 10, label: '第1部 セクション1', vi: 'tả ảnh' }] },
  3: { b: T1, how: voice, min: 18, parts: [{ id: 'T1-1-2', s: 'hatsugen', k: 10, label: '第1部 セクション2', vi: 'chọn câu nói' }] },
  4: { b: T1, how: voice, min: 32, parts: [{ id: 'T1-1-3', s: 'sogo-chokai', k: 15, label: '第1部 セクション3', vi: 'nghe dài' }] },
  5: { b: T1, how: voice, min: 28, parts: [{ id: 'T1-2-1', s: 'shiryo', mix: true, k: 15, label: '第2部 セクション1', vi: 'ảnh và tài liệu' }] },
  7: { b: T1, how: `${voice} Phần này có 6 câu mức J1+, khó là bình thường.`, min: 34, parts: [{ id: 'T1-2-2', s: 'sogo-chodokkai', k: 15, label: '第2部 セクション2', vi: 'vừa nghe vừa nhìn' }] },
  8: { b: T1, how: 'Vào BJT › Sách của tôi › T1. Tự bấm giờ 35 phút rồi làm liền ba mục của 第3部, hết giờ mới chữa.', min: 42, parts: [{ id: 'T1-3-1', s: 'goi', k: 10, label: '第3部 セクション1', vi: 'từ, ngữ pháp' }, { id: 'T1-3-2', s: 'hyogen', k: 10, label: '第3部 セクション2', vi: 'cách nói' }, { id: 'T1-3-3', s: 'sogo-dokkai', k: 15, label: '第3部 セクション3', vi: 'đọc văn bản' }] },
  10: { b: 'BJT模試と対策', how: 'Vào BJT › Sách của tôi › BJT模試と対策, bấm "Thi thử 35 phút". Đây là lần duy nhất dùng quyển này, nên làm một mạch.', min: 42, parts: [{ id: 'MO-1', s: 'goi', k: 10, label: '語彙・文法', vi: '' }, { id: 'MO-2', s: 'hyogen', k: 10, label: '表現読解', vi: '' }, { id: 'MO-3', s: 'sogo-dokkai', k: 15, label: '総合読解', vi: '' }] },
};

const q8 = (part, name, a, b, min, extra = '') => ['Sách', `Quyển 8 › ${name}: câu ${a}–${b}${extra}.`, min, { id: part, a, b }];
const js = (n, a, b, min, extra = '') => ['Sách', `実践ビジネス日本語 › ${['語彙・文法', '表現読解', '総合読解'][n - 1]}: câu ${a}–${b}${extra}.`, min, { id: `JS-${n}`, a, b }];
const shadow = (where, what) => ['Nghe', `T1 › ${where}: ${what}, nghe từng câu rồi nói đuổi theo băng 2 lượt.`, 10];
const app = ['Nghe', 'App: mở lại một bài 総合聴解 vừa làm, nghe và nói đuổi 2 lượt.', 10];
const redo = (what, min = 10) => ['Sách', `Làm lại câu sai: ${what}.`, min];

/** Phần mở rộng có dùng sách hoặc băng: "tuần-ngày" → việc. Các ngày khác lấy từ bài giảng. */
export const TASKS = {
  '1-2': [q8('Q8-1', 'セクション1 文法語彙', 1, 10, 10)], '1-3': [app], '1-4': [q8('Q8-3', 'セクション3 短文読解', 1, 5, 10, ', bấm giờ 8 phút')],
  '1-5': [['Sách', 'Quyển 4: chỉ đọc phần hướng dẫn (ガイド) trong PDF. Không mở đề, đề này để dành cho tuần 11.', 10]],
  '2-1': [q8('Q8-1', 'セクション1 文法語彙', 11, 20, 10)], '2-3': [app], '2-4': [q8('Q8-3', 'セクション3 短文読解', 6, 10, 10, ', bấm giờ 8 phút')], '2-6': [redo('T1')],
  '3-1': [q8('Q8-1', 'セクション1 文法語彙', 21, 30, 10)], '3-3': [shadow('第1部 セクション1', 'chọn 5 câu')], '3-4': [q8('Q8-3', 'セクション3 短文読解', 11, 15, 10, ', bấm giờ 8 phút')], '3-6': [redo('T1')],
  '4-1': [q8('Q8-2', 'セクション2 表現力', 1, 10, 10)], '4-3': [shadow('第1部 セクション2', 'chọn 5 câu')], '4-4': [q8('Q8-3', 'セクション3 短文読解', 16, 20, 10, ', bấm giờ 8 phút')], '4-6': [redo('T1')],
  '5-1': [q8('Q8-2', 'セクション2 表現力', 11, 20, 10)], '5-2': [['App', 'Công sở › Nói mềm mỏng (NG → OK): che câu nên nói, tự sửa rồi mở ra so.', 10]], '5-3': [shadow('第1部 セクション3', 'chọn 2 bài')], '5-4': [q8('Q8-3', 'セクション3 短文読解', 21, 25, 10, ', bấm giờ 8 phút')], '5-6': [redo('T1')],
  '6-1': [q8('Q8-2', 'セクション2 表現力', 21, 30, 10)], '6-2': [['App', 'Công sở › Nhờ việc & hối thúc: che câu tiếng Nhật, tự nói rồi mở ra so.', 10]], '6-3': [shadow('第2部 セクション1', 'chọn 2 bài')], '6-4': [q8('Q8-3', 'セクション3 短文読解', 26, 30, 10, ', bấm giờ 8 phút')],
  '7-1': [js(1, 1, 12, 12)], '7-3': [shadow('第1部 セクション3', 'chọn 2 bài khác')], '7-4': [js(3, 1, 5, 10, ', bấm giờ 8 phút')], '7-6': [redo('T1')],
  '8-1': [js(2, 1, 9, 10)], '8-3': [shadow('第2部 セクション2', 'chọn 2 bài')], '8-4': [js(3, 6, 10, 10, ', bấm giờ 8 phút')],
  '9-1': [js(2, 10, 18, 10)], '9-3': [shadow('第2部 セクション2', 'chọn 2 bài khác')], '9-4': [js(3, 11, 15, 10, ', bấm giờ 8 phút')],
  '10-1': [redo('Quyển 8, セクション1 và セクション2', 15)], '10-2': [['Viết', 'Viết một tin nhắn chúc mừng người được thăng chức và một câu góp ý nhẹ cho đồng nghiệp, rồi nhờ Claude sửa.', 10]], '10-3': [shadow('第1部 セクション3', 'chọn 2 bài từng sai')], '10-4': [js(3, 16, 20, 10, ', bấm giờ 8 phút')], '10-6': [redo('BJT模試と対策', 15)],
  '11-1': [redo('Quyển 8 セクション3 và 実践ビジネス日本語', 15)], '11-3': [['Sách', 'T1 › Chỉ câu J1+: 19 câu phân loại J1 với J1+.', 25]], '11-4': [['App', 'BJT › Theo dạng: làm thêm một lượt dạng bạn đang yếu nhất.', 15]],
  '12-2': [redo('Quyển 4', 15)], '12-3': [['Sách', 'Quyển 4 › Chỉ câu J1+: 17 câu.', 20]],
};
