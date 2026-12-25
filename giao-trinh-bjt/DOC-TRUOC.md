# Nguồn của trang "Giáo trình BJT J1"

Trang chạy bằng index.html, app.js, img/ke-go.jpg, lessons.json (84 bài), words.json (1.240 từ). lessons.json và words.json do script ghép ra, đừng sửa tay.

- `src/w01-03.mjs` … `src/w10-12.mjs`: 67 bài giảng; câu chốt viết đáp án đúng ở vị trí đầu, build tự xáo (lời giải không nhắc vị trí).
- `src/books.mjs`: 5 quyển sách, từng phần, và chỗ của từng câu trong lịch. `src/extras.mjs`: từ mở rộng.
- `build.mjs`: ghép thành 84 bài và kiểm: 416 câu luyện của app xếp vừa đủ, 355 câu sách mỗi câu đúng một chỗ, 520 từ bắt buộc không trùng.
- `check.mjs`: đối chiếu tên tình huống với app. `t2.cjs`, `t3.cjs`, `t4.cjs`: chạy thử trên trình duyệt với kho giả (Playwright).

Sửa giáo trình:
1. Ở gốc repo: `npm install`, rồi `npx tsx giao-trinh-bjt/dump.ts` (tạo bundle.json, không commit).
2. `cd giao-trinh-bjt`, sửa trong src/ hoặc page/ (index.html, app.js), chạy `node build.mjs && node check.mjs`.
3. Chạy thử, cần Playwright: `node t2.cjs local`, `node t2.cjs db`, `node t3.cjs`, `node t4.cjs local`, `node t4.cjs db`, `node shots.cjs`.
4. Commit, rồi cập nhật artifact https://claude.ai/artifact/Qg4v5kHeGuG5bCbHYgo128 bằng các file trong page/. Push lên git không tự cập nhật trang.

Git là bản gốc. File `nguon.json` còn trên artifact là bản sao cũ ngày 25/12, đừng sửa từ đó; lần cập nhật trang tới thì gỡ nó đi.
Repo này public: không đưa vào đây câu hỏi, băng hay ảnh chụp từ sách. Tiến độ học nằm trong kho dữ liệu của artifact, không nằm trong git.

Giao diện (người dùng chọn 25/12): theo themochilover.pages.dev, repo hoainam9212/tasks, thư mục site/. Tên Merriweather căn giữa, menu nằm giữa hai đường kẻ, khung viền đen 1px, tiêu đề ô bên cắt ngang viền, nút đen vuông, chân trang đen, chữ Be Vietnam Pro; nền be và màu xanh lấy từ Mochi Apps. Ảnh đầu trang là ảnh của Mochi Apps, chỉ hiện ở màn Hôm nay. Màu nhấn duy nhất là đỏ của con dấu. `shots.cjs` chụp mọi màn ở bốn khổ và báo TRÀN nếu trang trượt ngang.

Giữ nguyên khi sửa: số bài (n), mã từ, thứ tự câu chốt của các bài đã học. Tiến độ của người học bám theo các mã này.

Người dùng học rải rác vào giờ rảnh (không đặt nhắc): bỏ dở giữa bước nào cũng phải giữ được phần đã làm, `t4.cjs` kiểm điều này.
