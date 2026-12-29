# Letters Social – BT5 Update Plus (Social Network Demo)

## Giới thiệu
Phiên bản phát triển từ source BT5_Update, tiếp tục sử dụng React + Vite và kiến thức trên lớp:
- Component, Props, State (`useState`), Effect (`useEffect`), `map()`, Event Handling.
- Đăng ký / đăng nhập tài khoản demo.
- Đăng bài viết bằng văn bản và đính kèm một ảnh.
- Thích / bỏ thích bài viết; xóa bài viết do chính mình tạo.
- Bình luận có thời gian, trả lời bình luận theo dạng luồng và thích / bỏ thích từng bình luận.
- Tìm kiếm, lọc bài viết.
- Trang cá nhân: cập nhật tên, giới thiệu và ảnh đại diện.
- Lưu dữ liệu trên trình duyệt bằng `localStorage`.

## Cách chạy
1. Giải nén ZIP.
2. Mở thư mục `BT5/letters-social` bằng VS Code.
3. Mở Terminal và chạy:
   ```bash
   npm install
   npm run dev
   ```
4. Mở địa chỉ localhost do Vite hiển thị.
5. Chọn **Đăng ký ngay** để tạo tài khoản demo, sau đó sử dụng tài khoản đó để đăng nhập.

## Lưu ý quan trọng về mức độ "real"
Đây là bản mô phỏng mạng xã hội ở phía frontend để học React. Tài khoản, bài viết, ảnh và bình luận được lưu trong localStorage của trình duyệt hiện tại; chúng không được đồng bộ giữa các máy hoặc người dùng khác nhau.
- Không dùng mật khẩu thật / email thật quan trọng trong bản demo.
- Không dùng bản này cho người dùng thực tế hoặc triển khai production.
- Đăng nhập thật cần backend/API, cơ sở dữ liệu, mã hóa mật khẩu (hash), xác thực phiên/token và phân quyền.
- Ảnh trong demo được lưu dưới dạng data URL trên trình duyệt nên dung lượng lưu trữ bị giới hạn. Ảnh tải lên tối đa 3MB mỗi ảnh.
- Để thành mạng xã hội đa người dùng thực sự, bước tiếp theo là kết nối backend (ví dụ Node.js/Express + database + dịch vụ lưu trữ ảnh).

## Lệnh kiểm tra
```bash
npm run lint
npm run build
```

## Trang cá nhân thành viên (bản nâng cấp)
- Mở trang cá nhân của mình từ thanh điều hướng hoặc khu vực tài khoản trên header.
- Nhấn avatar / tên tác giả ở các bài viết do tài khoản đăng để xem hồ sơ thành viên.
- Hồ sơ hiển thị ảnh đại diện, ảnh bìa, tên, giới thiệu, email và thống kê bài viết / lượt thích / bình luận.
- Chủ tài khoản có thể thay đổi avatar (tối đa 2MB), ảnh bìa (tối đa 4MB), tên hiển thị và tiểu sử.
- Khi đổi tên hoặc avatar, các bài viết và bình luận cũ của tài khoản đó được cập nhật theo.
- Dữ liệu ảnh và hồ sơ vẫn lưu localStorage trong bản demo; chưa đồng bộ qua các thiết bị.

## Bổ sung giao diện ảnh hồ sơ và chỉnh sửa bài đăng
- Khu vực tải avatar / ảnh bìa dùng nút tải ảnh đồng bộ màu sắc với giao diện, có xem trước và gỡ ảnh.
- Chủ bài viết có thể sửa nội dung, thay ảnh hoặc gỡ ảnh rồi lưu thay đổi.
- Người dùng chỉ được sửa bài viết do chính tài khoản của mình tạo.


## Buổi 9 – Tích hợp Mapbox

1. Chạy `npm install` để cài các thư viện trong `package.json`.
2. Sao chép `.env.example` thành `.env.local`.
3. Thay giá trị mẫu bằng Mapbox Public Access Token (bắt đầu bằng `pk.`). Không dùng Secret Token.
4. Khởi động lại bằng `npm run dev`.

Bản đồ chỉ hoạt động khi có token hợp lệ và kết nối Internet. File `.env.local` đã được Git ignore. Vị trí đính kèm bài đăng được lưu trong React State/localStorage của trình duyệt; JSONPlaceholder không lưu trường vị trí.
