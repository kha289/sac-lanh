# Sắc Lãnh — Dệt sắc, giữ lãnh

Website giới thiệu làng nghề Lãnh Mỹ A Tân Châu, An Giang.

## Xem website

https://kha289.github.io/sac-lanh/

## Nội dung

Giữ nguyên bố cục, ảnh, logo, font và TVC của website Sắc Lãnh đã hoàn thiện. TVC phát đầy đủ, lặp lại; có nút bật/tắt âm thanh.

## Chỉnh sửa và xuất bản

- Chỉnh giao diện trong `site-shell.html` và `public/`.
- Chạy `npm run build` để xuất bản tĩnh trong `dist/`.
- Đẩy thay đổi lên nhánh `main`; GitHub Actions tự build và cập nhật website.
- Trong Settings → Pages, chọn nguồn xuất bản **GitHub Actions**.

TVC gốc được lưu thành hai phần trong `media/` để truyền tải. Lệnh build tự ghép lại video nguyên bản và xác minh SHA-256, không nén lại hoặc cắt nội dung.

Thông tin thành viên nằm trong `public/members.js`.
