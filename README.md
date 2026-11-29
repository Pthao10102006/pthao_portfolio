# Portfolio — Nguyễn Thị Phương Thảo

Website tĩnh, nội dung tiếng Anh, có hai giao diện Elegant Tech và Midnight Rose. Trang mặc định hiển thị tất cả 13 dự án: 10 case học thuật/nghiên cứu/cuộc thi và 3 sáng kiến nội bộ. Bộ lọc vai trò chỉ giúp tìm nội dung phù hợp; một dự án có thể thuộc nhiều nhóm.

## Xem trên máy

Yêu cầu Node.js 22.13 trở lên hoặc Node.js 24. Cài dependency một lần trước khi build/preview:

```powershell
cd 'E:\Làm CV\portfolio'
npm ci
node scripts/serve.mjs
```

Mở địa chỉ được in ra: `http://127.0.0.1:4173/`. Nhấn Ctrl+C để dừng. Server tự build khi khởi động; sau khi sửa nội dung, chạy lại `node scripts/build.mjs` và refresh trình duyệt.

Hoặc mở trực tiếp `dist/index.html` để xem bản đã build. Với file local, nút View document mở PDF trong tab riêng. Để dùng khung đọc PDF ngay trong portfolio, hãy xem qua preview HTTP hoặc website đã deploy.

## Chỉnh nội dung

- `content/profile.mjs`: giới thiệu, liên hệ, kỹ năng, kinh nghiệm và thành tích.
- `content/projects.mjs`: toàn bộ dự án, tags vai trò, đóng góp cá nhân, sections và nguồn minh chứng.
- `content/documents.mjs`: danh sách tài liệu được chọn, đường dẫn nguồn và asset public theo từng dự án. Các record được gắn vào trường `documents` của project.
- `assets/styles.css`: màu sắc, typography, responsive và hai theme.
- `assets/portfolio-updates.css`: bố cục kỹ năng và tổng quan 5 chức năng Apollo.
- `assets/app.js`: filter, theme, menu, copy email và phóng to ảnh.
- `scripts/build.mjs`: sinh homepage và trang HTML riêng cho mỗi dự án.
- `assets/images/`: các ảnh minh chứng đã chọn từ tài liệu dự án.
- `assets/documents/`: 17 PDF để xem online và 6 file Office gốc để tải.
- `assets/pdf-scroll-viewer.mjs` và `assets/documents.css`: khung đọc cuộn liên tục, nhảy tới trang, zoom, text selection, trạng thái tải/lỗi và giao diện thư viện tài liệu. `assets/document-viewer.mjs` là entry tương thích.

Các sơ đồ tóm tắt được vẽ lại cho portfolio và có ghi chú tương ứng. Bản publish bao gồm ảnh minh chứng và đúng những tài liệu được liệt kê trong `content/documents.mjs`. Báo cáo Apollo không được đưa vào website; Apollo giữ case study và Figma. Ba sáng kiến nội bộ giữ dạng snapshot. Các file khác trong workspace không tự động được copy vào website.

## Thêm hoặc cập nhật tài liệu

Mỗi tài liệu có `id`, `title`, `description`, `source`, `kind`, `pdfPath` và `originalPath` nếu có. Tên file public không dấu, nằm trong `assets/documents/<project>/`. Không tạo liên kết tải bản gốc thứ hai khi file nguồn đã là PDF.

PDF và bản gốc đã chuẩn bị được lưu cùng source. Build trên GitHub không cần truy cập `Ref` hoặc chạy Microsoft Office. Để chuẩn bị lại từ workspace trên Windows có Office:

```powershell
node scripts/prepare-documents.mjs 'E:\Làm CV'
```

Script chỉ đọc file nguồn, copy các file trong danh sách và xuất Word/PowerPoint/Excel thành PDF. Workbook được in ngang, vừa một trang theo chiều rộng và lặp hàng tiêu đề. Các sheet quá rộng được căn lại độ rộng cột và ngắt dòng trong bản xuất PDF để giữ chữ dễ đọc. Script đối chiếu checksum để xác nhận bản gốc tải xuống giống file nguồn.

Khung đọc dùng PDF.js 6.5.438 được đóng gói cùng site, có giấy phép trong `dist/assets/vendor/pdfjs/LICENSE`. Thư viện, worker và PDF chỉ được tải khi mở tài liệu. Các trang được xếp liên tục để cuộn hết tài liệu, kèm ô nhảy đến số trang, zoom, fit width, text selection, mở tab riêng, tải PDF và retry khi lỗi. Chỉ các trang trong và gần vùng đọc được render; vị trí được giữ khi zoom. Khi đóng, worker/render được giải phóng và focus quay lại nút mở.

Ba dự án nội bộ là snapshot ngắn theo thông tin chủ hồ sơ cung cấp. Vai trò được mô tả là quản lý và BA. FINASSIST phân biệt đặc tả/kiến trúc với kết quả nghiên cứu. Apollo phân biệt phỏng vấn trực tiếp TA với các câu hỏi gián tiếp tới quản lý và giảng viên.

Apollo thể hiện vai trò khảo sát, lập kế hoạch, wireframe và base mockup toàn hệ thống 5 chức năng; luồng điểm danh là ví dụ đặc tả chi tiết. FINASSIST có giai đoạn 07/2025–09/2026, bài được chấp nhận tại hội thảo Sustainability in Economics, Business and Law và đang chờ xuất bản. Bộ lọc Testing gồm FOLMARÉ và Bách Hóa Xanh; Pensilia thuộc môn Phân tích marketing số và không gắn Research. Mục Expertise gồm kỹ năng chuyên môn và kỹ năng mềm với ví dụ từ dự án/hoạt động.

## Build và kiểm tra

```powershell
node scripts/build.mjs
node scripts/check.mjs
```

`check` kiểm tra nội dung, slug và role, số trang, liên kết file/anchor và các placeholder thường gặp. File HTML trong `dist/` là output; hãy sửa trong `content/`, `assets/` hoặc builder rồi build lại.

Để chạy kiểm tra bằng Chromium, cài dev dependency bằng `npm ci`, mở preview server rồi chạy:

```powershell
npm run test:browser
npm run test:documents
node scripts/content-feedback-check.mjs
```

Script mặc định tìm Chromium/Chrome đã có trên máy. Có thể đặt biến `PORTFOLIO_BROWSER` tới đường dẫn browser khác. Đây chỉ là dependency phục vụ kiểm tra, không được gửi tới người xem website. Screenshot và báo cáo được lưu ở `qa/`, đã được gitignore.

`test:documents` kiểm tra đủ 17 PDF và 6 bản gốc, nội dung file tải xuống, điều hướng, zoom, recovery/retry, đóng khi đang tải và mobile ở cả hai theme. `node scripts/audit-documents.mjs` tạo báo cáo số trang và kiểm tra khả năng đọc PDF. `node scripts/evidence-screenshots.mjs` chụp một số bản Word/slide/workbook đã xuất để kiểm tra bố cục.

## Đưa lên GitHub Pages

Thư mục `portfolio/` được chuẩn bị để làm **root của một repository riêng**. Upload/push nội dung bên trong thư mục này, bao gồm `.github/workflows/pages.yml`. Không cần đưa toàn bộ workspace làm CV lên repo.

1. Tạo repository GitHub cho portfolio và đưa source vào nhánh `main` hoặc `master`.
2. Trong repository, mở **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Workflow `Deploy portfolio to GitHub Pages` sẽ build, kiểm tra liên kết rồi deploy `dist/`. Có thể chạy thủ công tại tab Actions.
4. GitHub sẽ trả về URL của trang sau khi deployment hoàn tất.

Workflow chạy `npm ci`, build và kiểm tra rồi upload `dist/`. Các bản PDF đã có trong source nên không cần Office trên GitHub Actions. Source và output dùng đường dẫn tương đối, hỗ trợ repository Pages có subpath. Chưa cấu hình domain hay URL GitHub cá nhân khi chưa có địa chỉ thật.

Tham khảo: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Những mục để bổ sung sau khi duyệt

- Link GitHub cá nhân/repo dự án khi đã có địa chỉ chính xác.
- File CV để tải xuống sau khi hoàn thành CV.
- Minh chứng chi tiết hơn cho ba sáng kiến nội bộ nếu muốn phát triển chúng thành case dài.
- Điều chỉnh tên hiển thị, câu giới thiệu và thứ tự dự án theo sở thích.

Website hiện không đặt link GitHub giả, nút tải CV chưa tồn tại hay lịch bắt đầu full-time chưa được xác nhận.

## Font

Inter và Playfair Display được lưu cục bộ, kèm giấy phép SIL Open Font License trong `assets/fonts/`. Build và website không cần gọi Google Fonts. Script tải font chỉ dành cho bảo trì asset, không chạy trong workflow deploy.
