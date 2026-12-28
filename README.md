# Thiệp cưới Trường Thành & Diệp Anh

Thiệp cưới ngày **16/01/2027**, màu xanh pastel, hỗ trợ điện thoại và máy tính. Mở `index.html` để xem; không cần cài thư viện hoặc chạy build.

## Mặt bao và lời mời riêng

- Mặt bao dùng ảnh do chủ thiệp cung cấp; bấm **Mở thiệp** để xem nội dung.
- Bấm **Sửa lời mời** để đổi tên người gửi và tên khách mời.
- Bấm **Lưu lời mời** hoặc **Sao chép liên kết**. Tên nằm trong tham số `nguoi_gui` và `khach` của URL; người nhận liên kết sẽ thấy cùng tên.
- Thay đổi này chỉ áp dụng cho liên kết hiện tại, không sửa các lời mời khác.

## Nội dung

Lễ thành hôn lúc 10:00 và tiệc chung vui lúc 11:00 ngày 16/01/2027 (giờ Việt Nam). Có đếm ngược, lịch cưới `.ics`, ảnh thiệp gốc và nút bản đồ.

Bản đồ: https://maps.app.goo.gl/pBpZYX6Un45Z9PSq7

## Âm nhạc

Trình phát xuất hiện sau khi mở thiệp, có bật/tắt và chỉnh âm lượng. **Chưa có tệp bài “Em đồng ý (I Do)” của Đức Phúc đi kèm**, vì chủ thiệp chưa cung cấp bản ghi âm.

- **Chọn nhạc**: chọn tệp trên thiết bị để nghe thử. Tệp không được tải lên và không đi kèm liên kết chia sẻ.
- Khi chủ thiệp cung cấp tệp nhạc, đặt tệp vào `assets/`, điền đường dẫn vào `audioSrc` trong `config.js`, rồi xuất bản lại.
- Khi đã cấu hình tệp, nút **Mở thiệp** sẽ yêu cầu phát nhạc. Nếu trình duyệt chặn, người xem bấm **Bật nhạc**.
- Đóng bao thiệp sẽ dừng nhạc; mở lại giữ lựa chọn bật/tắt trong phiên hiện tại.

## Chỉnh sửa

- `index.html`: nội dung.
- `style.css`: giao diện, mặt bao, hiệu ứng mở.
- `app.js`: mở/đóng, chỉnh tên, chia sẻ liên kết, đếm ngược và trình phát.
- `config.js`: tên mặc định và cấu hình nhạc.
- `le-cuoi.ics`: lịch cưới.
- `assets/`: ảnh gốc do chủ thiệp cung cấp.

Google Fonts cần Internet; trang có phông chữ dự phòng. Trang không có biểu mẫu xác nhận tham dự hay máy chủ lưu danh sách khách.

## GitHub Pages

Trong **Settings → Pages → Deploy from a branch**, chọn `main` và `/ (root)` để xuất bản. Đẩy mã nguồn không tự bật GitHub Pages.
