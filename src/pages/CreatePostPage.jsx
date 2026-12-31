import { Link } from "react-router-dom";
import PostComposer from "../components/PostComposer.jsx";

export default function CreatePostPage({ user, onCreatePost, sending, sendError, location, onClearLocation }) {
  return (
    <section className="router-page-card">
      <span className="eyebrow">SHARE WITH COMMUNITY</span>
      <h2>Đăng bài mới</h2>
      {location ? (
        <p className="route-location-status" role="status">✓ Vị trí đã chọn sẽ được đính kèm vào bài viết: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}.</p>
      ) : (
        <p className="route-location-status">Chưa có vị trí đính kèm. Bạn có thể chọn vị trí tại <Link to="/map">trang Bản đồ</Link> trước khi đăng bài.</p>
      )}
      <PostComposer user={user} onCreatePost={onCreatePost} sending={sending} location={location} onClearLocation={onClearLocation}/>
      {sendError && <div className="auth-error" role="alert">{sendError}</div>}
    </section>
  );
}
