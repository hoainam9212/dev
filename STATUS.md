# Nihongo Sensei — trạng thái (cập nhật 2026-12-25)

Quy tắc làm việc và chi tiết từng phần: `CLAUDE.md`. File này chỉ ghi dự án đang ở đâu.

## Hiện tại

- **Giáo trình BJT:** trang và nguồn nay có trong git ở `giao-trinh-bjt/` (`c71e343`); push không tự cập nhật artifact.
- **Code app:** thay đổi cuối trên `nihongo-sensei/master` là `65e4c8b`, đã push. Typecheck sạch cả 4 workspace; 472 test xanh
  (shared 44, data 75, client 346, server 7); CI trên GitHub xanh.
- **Bản phát hành mới nhất:** 1.6.9 (versionCode 35, 27/11/2026), đã có trên trang tải Mochi Apps.
  Gồm 5 nhóm trang (Trang chủ · Học · BJT · Ôn tập · Tôi), nút Học tiếp, lối tắt nhấn giữ icon, và tình huống BrSE
  đề xuất thêm tester.
- **Trên điện thoại:** lần ghi nhận cuối (01/12) vẫn là 1.6.8.
- **Đang ưu tiên:** học, không chỉnh app. Giáo trình BJT J1 chạy 28/12/2026 → 21/3/2027, thi dự kiến 27/3/2027.

## Đã gộp, chưa có trong APK

- Phiên bản và giờ build ở cuối trang Cài đặt.
- Server dừng ngay nếu chạy production mà thiếu `JWT_SECRET` (Docker phải truyền `-e JWT_SECRET=...`;
  `Start Nihongo Sensei.bat` không đặt `NODE_ENV` nên không bị ảnh hưởng).
- CI typecheck + test mỗi lần push; bỏ cache Vite khỏi git.

Các thay đổi này nhỏ: chờ đi kèm bản sau, không build riêng.

## Chưa kiểm

- Bản 1.6.9 trên điện thoại thật: thanh 5 nhóm, Học tiếp, lối tắt nhấn giữ icon.
- Âm thanh nền và phát băng sách (1.6.4–1.6.8) trên điện thoại: chưa có ghi nhận kết quả thử.

## Việc còn lại (chỉ làm khi người dùng bảo)

- Đồng bộ "câu đã đặt" lên server (hiện chỉ nằm trên từng máy).
- Shadowing BrSE: xong phần hỏi đáp, chưa có thiết kế.
- Bản web trên Cloudflare Pages: mới là ý tưởng, ràng buộc ghi trong `CLAUDE.md`.
- Đưa "Bài hôm nay" của giáo trình vào app: chỉ bàn sau khi giữ được nhịp hai tuần đầu.
- Dọn 5 nhánh đã gộp trên GitHub: `audit-fixes`, `docs/bjt-course`, `docs/kho-apk`, `feat/app-version`,
  `feat/staffing-scenario`.
