import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  console.log("Render App");

  function handleLike(id) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <div className="app-shell">
      <Header />
      <main className="social-layout">
        <aside className="left-sidebar">
          <section className="profile-panel">
            <div className="profile-cover" />
            <div className="profile-avatar">LS</div>
            <h2>Letters Social</h2>
            <p>Cộng đồng học tập • Ứng dụng Web</p>
            <div className="profile-stats">
              <div><strong>{posts.length}</strong><span>Bài viết</span></div>
              <div><strong>2026</strong><span>Năm học</span></div>
            </div>
          </section>
          <nav className="side-menu" aria-label="Điều hướng">
            <div className="side-menu-item active"><span>⌂</span> Bảng tin</div>
            <div className="side-menu-item"><span>◎</span> Cộng đồng lớp</div>
            <div className="side-menu-item"><span>▤</span> Bài viết mới</div>
          </nav>
          <div className="sidebar-note">
            <span className="note-icon">✦</span>
            <strong>Mỗi ngày một điều mới</strong>
            <p>Cùng chia sẻ kiến thức và tiến bộ qua từng bài học.</p>
          </div>
        </aside>

        <section className="main-column">
          <div className="welcome-banner">
            <div>
              <span className="eyebrow">KHÔNG GIAN HỌC TẬP CỦA BẠN</span>
              <h1>Xin chào, cộng đồng! <span>👋</span></h1>
              <p>Cập nhật những hoạt động mới nhất từ lớp học.</p>
            </div>
            <div className="banner-mark">LS</div>
          </div>

          <div className="feed-toolbar">
            <div>
              <span className="eyebrow">YOUR COMMUNITY</span>
              <h2>Bảng tin</h2>
            </div>
            <button className="toggle-feed" onClick={() => setShowFeed(prev => !prev)}>
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
              <span aria-hidden="true">{showFeed ? "⌃" : "⌄"}</span>
            </button>
          </div>

          {showFeed && <NewsFeed posts={posts} onLike={handleLike} />}
          {!showFeed && (
            <div className="feed-hidden">
              <div className="hidden-icon">◷</div>
              <h3>Bảng tin đang được ẩn</h3>
              <p>Chọn “Hiện bảng tin” để xem lại các bài viết.</p>
            </div>
          )}
        </section>

        <aside className="right-sidebar">
          <section className="side-card class-card">
            <div className="side-card-heading"><span className="mini-icon">✦</span><h3>Về cộng đồng</h3></div>
            <p className="class-description">Letters Social Mini là nơi chia sẻ kiến thức và hành trình học tập môn Ứng dụng Web.</p>
            <div className="class-tag">#UngDungWeb</div>
            <div className="class-tag">#ReactJS</div>
          </section>
          <section className="side-card">
            <div className="side-card-heading"><span className="mini-icon">↗</span><h3>Hoạt động</h3></div>
            <div className="activity-row"><span className="activity-dot" /><div><strong>{posts.length} bài viết</strong><small>Đang hiển thị trong dữ liệu</small></div></div>
            <div className="activity-row"><span className="activity-dot purple" /><div><strong>Chia sẻ kiến thức</strong><small>Cùng học hỏi mỗi ngày</small></div></div>
          </section>
          <div className="quote-card">
            <span>“</span>
            <p>Học tập là hành trình cùng nhau khám phá và trưởng thành.</p>
            <small>LETTERS SOCIAL</small>
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
export default App;
