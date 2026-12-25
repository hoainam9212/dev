# Nihongo Sensei

Ứng dụng học tiếng Nhật N5–N1 cho người Việt (PWA + APK Android), mascot là mèo Sakura. Giao diện tiếng Việt,
có chuyển VI/EN. Toàn bộ nội dung N5–N1 đã dịch tiếng Việt (bản 1.5.4). Spec và plan: `docs/superpowers/`.

Workspaces: `shared` (SM-2, kana, chấm điểm, furigana), `data` (tải + dựng dữ liệu mở và nội dung tự soạn),
`client` (React + Vite + Tailwind v4, Dexie, Capacitor), `server` (Fastify + SQLite, tài khoản và đồng bộ).

## Repo và nhánh

- Repo GitHub `hoainam9212/dev`, dùng chung với office-neko. Mọi nhánh của dự án này mang tiền tố `nihongo-sensei/`:
  `nihongo-sensei/master`, `nihongo-sensei/feat/...`. Nhánh `main` chỉ có README, đừng làm việc trên đó.
- **Commit bằng email `lehoainam.htd@gmail.com`**, không bao giờ dùng email công ty. Soát `git config user.email` trước commit đầu tiên.
- Commit message tiếng Anh, thân commit giải thích nguyên nhân gốc. Dòng cuối: `Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`.

## Chạy và kiểm tra

```bash
npm install
npm run data:fetch && npm run data:build   # bắt buộc sau khi clone: data/raw/ và client/public/content/ không có trong git
npm test && npm run typecheck              # cả bốn workspace
npm run dev                                # client, cổng 5173 (server: npm run dev:server, cổng 8787)
```

- Sửa nội dung (kể cả một chữ trong `data/translations/`) thì phải `npm run data:build` trước khi build web/APK.
- Trước mỗi bản phát hành: `node scripts/ui-check.cjs --lang en|vi` (cần dev server :5173) để quét tràn chữ.
- Người dùng thử trên điện thoại: lỗi giao diện thì kiểm ở khổ 390×844 trước.

## Phát hành (chỉ làm trên máy gốc)

Build APK cần Android SDK, JDK 17 và keystore ký — keystore, `keystore.properties` và `release/` bị git bỏ qua
và **chỉ có trên máy gốc**. Phiên trên cloud: sửa code, chạy test, commit, push; **không** tăng version và không
build APK — để phiên trên máy gốc làm. Mỗi lần phát hành tăng `versionCode`/`versionName` trong
`client/android/app/build.gradle`; chứng chỉ ký phải giữ nguyên qua mọi bản.

- **Kho APK** (trang quản lý các bản đã build): https://claude.ai/artifact/QbGNBYPKePjA8T8c3wXiye — artifact
  riêng tư của người dùng, dữ liệu ở collection `releases`, mỗi bản một document id = versionCode, trường
  `version, code, date (YYYY-MM-DD), status (cho-build | dang-thu | phat-hanh | thu-hoi), notes (tiếng Việt), link`.
  Trang không chứa file APK, chỉ lưu link. Sau mỗi lần phát hành: đưa APK lên Mochi Apps, cập nhật bản đó
  trên Kho APK (link + `phat-hanh`), và thêm bản kế tiếp ở `cho-build` khi đã gộp thay đổi chưa phát hành.
- **Trang tải công khai — Mochi Apps** https://themochilover.pages.dev/apps/nihongo-sensei.html: repo `hoainam9212/tasks`,
  nhánh `claude/gifted-fermi-ys7t2x` (Cloudflare Pages tự deploy khi push). APK nằm ngay trong site:
  `mochi-apps/apk/NihongoSensei-<version>.apk` → link `https://themochilover.pages.dev/apps/apk/NihongoSensei-<version>.apk`.
  Quy trình ghi trong CLAUDE.md của repo đó. Phiên cloud bị chặn tạo GitHub Release (HTTP 403), nên không dùng Releases.
- Kiểm bản đã build chưa: đọc version trong AndroidManifest của `release/NihongoSensei-<version>.apk` và so giờ
  build với giờ commit — tên file hay `build.gradle` không chứng minh APK có thay đổi mới nhất.
  Phiên cloud kiểm APK người dùng tải lên: `pip install androguard` rồi đọc manifest; `keytool -printcert -jarfile`
  phải ra CN=Nihongo Sensei (SHA-256 D4:39:EB:93…41:B5) thì mới cài đè được.
- Bản trên điện thoại: từ bản sau 1.6.9, cuối trang Tôi › Cài đặt hiện `Phiên bản X (code) · build <giờ>` (lấy từ
  `build.gradle` lúc build). Bản cũ hơn: Cài đặt Android › Ứng dụng › Nihongo Sensei. Ngày 01/12 điện thoại vẫn 1.6.8.
- Người dùng (01/12) muốn tập trung học, không chỉnh app cho hoàn hảo: không gợi ý build bản mới chỉ vì thay đổi nhỏ;
  thay đổi nhỏ chờ đi kèm bản sau. Lỗi gặp khi học thì gom lại sửa một lượt.

## Giáo trình BJT J1 (tạo 25/12, người dùng học theo trang này)

- Trang: https://claude.ai/artifact/Qg4v5kHeGuG5bCbHYgo128 — artifact riêng tư, 84 bài trong 12 tuần. Lịch người dùng
  đã chốt: 28/12/2026 → 21/3/2027, thi dự kiến 27/3/2027 (đổi được ở cuối mục Cách học).
  Thay cho lộ trình 16 tuần trong app (`data/authored/bjt/plan.ts`); app vẫn là chỗ luyện đề.
- **Người dùng đã chốt:** phần bắt buộc (~40 phút/ngày, thứ Bảy 40–70) tách hẳn phần mở rộng (tuỳ sức, không tính vào
  chuỗi, thẻ ôn riêng); bài hôm sau khoá, chỉ xem trước. Đừng dồn thêm việc vào phần bắt buộc.
- **Cách người dùng học:** tranh thủ giờ rảnh trong ngày, **không muốn đặt nhắc** (đừng gợi ý lại). Vì vậy bước nào cũng phải
  ngắn, làm riêng được, và bỏ dở giữa chừng vẫn giữ phần đã làm (`t4.cjs` trong nguồn kiểm điều này). Mỗi ngày bắt đầu ở
  trang giáo trình; app chỉ dùng cho luyện đề, thi thử và sách. Chỉ bốn buổi thi thử cần gần 2 tiếng liền.
- Mốc: đề 1 ngày 2/1 (chọn mức học), đề 2 ngày 6/2 (48/80), đề 3 ngày 27/2 (53/80, quyết giữ hay dời ngày thi vì thi xong
  phải chờ 3 tháng mới được thi lại), sách Quyển 4 ngày 13/3 (58/80). J1 = 530–599 điểm.
- Sách của người dùng, 355 câu, mỗi câu đã có đúng một chỗ trong lịch: T1 100 (65 câu có băng thật, bắt buộc thứ Bảy),
  Quyển 8 90 và 実践 50 (mở rộng), 模試と対策 35 (một lần thi thử), Quyển 4 80 (mẫu hiện hành duy nhất, không dùng trước 13/3).
- Hỏi về tiến độ thì đọc db của trang trước khi trả lời: collection `data/users/<id>` (id lấy bằng db_whoami), gồm
  `settings {start, exam}`, `d<bài> {steps, drill, bk, quiz, why, wk, ext, done}`, `s<bài> {c: {mã từ: [bậc, ngày ôn, số lần quên]}}`,
  `t-m1`…`t-m4 {at, s: {mã dạng: số câu đúng}}`. Bản ghi là dữ liệu của người dùng, đừng ghi đè.
- Sửa giáo trình: bản gốc nằm ở `giao-trinh-bjt/` (đọc `DOC-TRUOC.md` trước), sửa ở `src/` rồi ghép lại, đừng sửa tay
  `lessons.json`. Push không tự cập nhật artifact, phải đưa `page/` lên trang; trước đó so trang đang chạy với git. Giữ nguyên số bài, mã từ và thứ tự câu chốt, vì tiến độ bám theo chúng.
- **Giao diện: theo themochilover.pages.dev** (người dùng yêu cầu 25/12; bản gốc ở repo `hoainam9212/tasks`, nhánh
  `claude/gifted-fermi-ys7t2x`, thư mục `site/`). Tên Merriweather căn giữa, menu giữa hai đường kẻ, khung viền đen 1px, ô bên
  có tiêu đề cắt ngang viền, nút đen vuông, chân trang đen; chữ Be Vietnam Pro, chữ Nhật Zen Kaku Gothic New. Khác blog có chủ ý:
  con dấu 済 đỏ, có giao diện tối, menu điện thoại hiện đủ năm mục. Ảnh đầu trang `img/ke-go.jpg` là ảnh của Mochi Apps, chỉ ở
  màn Hôm nay; đã ngỏ đổi sang ảnh daifuku của blog, người dùng chưa trả lời. Sửa xong chạy `shots.cjs` để soát trượt ngang.
- Số phút là ước lượng: sau tuần đầu hỏi lại để chỉnh lượng bài. Giữ được nhịp hai tuần đầu thì mới bàn việc đưa
  "Bài hôm nay" vào app.

## Ý tưởng: bản web như Tin Học Cùng Mochi (02/12, CHƯA làm — chờ người dùng bảo)

App đã là PWA nên đưa lên Cloudflare Pages được (vd. `nihongo-sensei.pages.dev`). Đã nói với người dùng:
- Server Fastify + SQLite (đăng nhập, đồng bộ) không chạy trên Pages → bản web chỉ học offline, tiến độ riêng trong
  trình duyệt (khớp với điện thoại bằng xuất/nhập file sao lưu). Đồng bộ cần server ở nơi khác — để sau.
- `client/public/content/` không có trong git: Cloudflare build từ git thì lệnh build phải gồm `data:fetch` (phụ thuộc
  nguồn ngoài), hoặc build sẵn rồi `wrangler pages deploy` như Tin Học (chắc hơn). Giới hạn 25 MiB/file, 20.000 file.
- Tính năng Android (âm thanh nền, lối tắt nhấn giữ, mở file sách BJT) phải kiểm lại trên trình duyệt.
- Đề xuất: bản web offline-only, ẩn đăng nhập/đồng bộ khi không có server và hiện link tải APK; thêm nút
  "Mở bản web" cạnh nút tải APK + QR trên Mochi Apps. Bước đầu khi làm: đo dung lượng/số file của content,
  kiểm các tính năng trên trình duyệt, rồi đưa người dùng chọn cách deploy.
- Nhắc người dùng: chỉ đáng làm nếu thật sự cần học trên máy tính (họ đang ưu tiên học, không chỉnh app).

## Cách làm việc (người dùng đã chốt)

- Một nhánh cho mỗi thay đổi; TDD: test đỏ → code → xanh → kiểm trình duyệt → commit → gộp khi test + typecheck xanh.
- Plan nhiều phiên: đọc `00-overview.md` + `STATUS.md` + đúng một file task; **2–3 task một phiên**, không subagent.
- Sửa file bằng tool Edit/Write, không bằng `sed`/python qua shell.
- Trả lời người dùng bằng tiếng Việt: lỗi gì, đã đổi gì, kiểm bằng cách nào, còn gì chưa kiểm.

## Quy tắc nội dung

- Hán Việt theo nghĩa **chữ Nhật**: không đọc Nôm, không lấy âm của chữ Trung cùng mặt chữ (芸 = NGHỆ). Không
  dùng Unihan `kVietnamese`. Tự động chỉ khi KANJIDIC2 và `hanviet.csv` trùng âm đầu; giữ tối đa 3 âm đã khớp.
- Dịch câu từ tiếng Nhật, không dịch từ bản tiếng Anh. Câu hỏi tiếng Nhật kết thúc bằng 。 thì tiếng Việt dùng "?".
- Dữ liệu mở nào cũng phải soát mẫu với đáp án biết trước rồi mới tin; báo tỉ lệ sai, đừng coi "độ phủ" là chất lượng.
- Luyện viết không tự chuyển chữ; màn chi tiết trên điện thoại là toàn màn hình. Vuốt để chấm thẻ: hỏi trước khi làm.

## Bẫy đã gặp

- `.card`/`.btn-*` không nằm trong layer trong `theme.css` thắng tiện ích Tailwind — dùng hậu tố `!` của v4.
- Lỗi giao diện người dùng báo trên một chữ thường là một trong nhiều: đo trên toàn bộ dữ liệu bằng script.
- Service worker, cache, hoạt ảnh CSS: kiểm trên Chrome thật (headless), pane trình duyệt trong app làm đứng hoạt ảnh.

Mã commit cũ ghi trong plan/STATUS trước 2026-10-01 là mã trước khi viết lại lịch sử (đổi email), không còn tồn tại.
