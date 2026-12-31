import { Link } from "react-router-dom";

export default function HelpPage() {
  return (
    <section className="router-page-card">
      <span className="eyebrow">HELP CENTER</span>
      <h2>Trợ giúp</h2>
      <p>Sử dụng thanh điều hướng để chuyển giữa các khu vực của Letters Social Mini.</p>
      <ul className="help-links">
        <li><Link to="/">Trang chủ</Link> – xem bảng tin, tìm kiếm, lọc và thích bài viết.</li>
        <li><Link to="/create">Đăng bài</Link> – tạo bài viết mới và đính kèm vị trí đã chọn.</li>
        <li><Link to="/map">Bản đồ</Link> – tìm địa điểm hoặc nhấn bản đồ để chọn tọa độ.</li>
        <li><Link to="/profile">Hồ sơ</Link> – xem và cập nhật thông tin cá nhân.</li>
      </ul>
      <h3>Dữ liệu khi tải lại trang</h3>
      <p>Trong phiên bản Letters Social hiện tại, bài viết và tài khoản demo được lưu bằng localStorage nên bài viết cục bộ vẫn còn sau khi Refresh trên cùng trình duyệt. Tuy nhiên, localStorage không phải Database: dữ liệu có thể mất khi xóa dữ liệu trang web và không tự đồng bộ sang thiết bị hoặc trình duyệt khác. POST tới JSONPlaceholder chỉ là mô phỏng, không lưu bài viết vĩnh viễn trên máy chủ.</p>
    </section>
  );
}
