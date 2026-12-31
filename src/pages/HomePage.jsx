import NewsFeed from "../components/NewsFeed.jsx";

export default function HomePage({
  user, visiblePosts, totalApiPosts, totalLocalPosts,
  apiLoading, apiError, onReload, showFeed, setShowFeed,
  searchText, setSearchText, sortBy, setSortBy,
  activeFilter, setActiveFilter, feedProps, notice, onDismissNotice
}) {
  return (
    <>
      <div className="welcome-banner">
        <div>
          <span className="eyebrow">KHÔNG GIAN HỌC TẬP CỦA BẠN</span>
          <h1>Xin chào, {user.name.split(" ").slice(-1)[0]}! <span>👋</span></h1>
          <p>Cập nhật hoạt động, chia sẻ kiến thức và kết nối cùng nhau.</p>
        </div>
        <div className="banner-mark">LS</div>
      </div>
      {notice && <div className="notice-message" role="status"><span>✓</span>{notice}<button type="button" onClick={onDismissNotice} aria-label="Đóng thông báo">×</button></div>}
      <div className="feed-toolbar">
        <div><span className="eyebrow">YOUR COMMUNITY</span><h2>Bảng tin</h2><p className="feed-subtitle">Những câu chuyện mới nhất từ cộng đồng học tập.</p></div>
        <button className="toggle-feed" type="button" onClick={() => setShowFeed(prev => !prev)}>{showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"} <span>{showFeed ? "⌃" : "⌄"}</span></button>
      </div>
      {showFeed ? <>
        <div className="api-status" aria-live="polite">
          <div>{apiLoading ? <p role="status">Đang tải bài viết từ API...</p> : apiError ? <p role="alert">{apiError}. Dữ liệu hiện có vẫn được giữ nguyên.</p> : <p>Đã tải dữ liệu API · {totalApiPosts} bài API · {totalLocalPosts} bài cục bộ</p>}</div>
          <button type="button" className="toggle-feed" onClick={onReload} disabled={apiLoading}>{apiLoading ? "Đang tải..." : "Tải lại từ API"}</button>
        </div>
        <div className="feed-tools">
          <label className="search-box"><span>⌕</span><input type="search" value={searchText} onChange={e => setSearchText(e.target.value)} placeholder="Tìm theo tên thành viên hoặc nội dung..."/>{searchText && <button type="button" onClick={() => setSearchText("")}>×</button>}</label>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}><option value="newest">Mới nhất</option><option value="popular">Nhiều lượt thích</option></select>
        </div>
        <div className="filter-tabs">
          <button type="button" className={activeFilter === "all" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("all")}>Tất cả</button>
          <button type="button" className={activeFilter === "popular" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("popular")}>Nổi bật</button>
          <button type="button" className={activeFilter === "mine" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("mine")}>Của tôi</button>
        </div>
        <NewsFeed posts={visiblePosts} {...feedProps}/>
        {visiblePosts.length === 0 && <div className="empty-state"><div>⌕</div><h3>Chưa tìm thấy bài viết</h3><p>Thử từ khóa khác hoặc thay đổi bộ lọc nhé.</p><button type="button" onClick={() => {setSearchText("");setActiveFilter("all");}}>Xóa bộ lọc</button></div>}
      </> : <div className="feed-hidden"><div className="hidden-icon">◷</div><h3>Bảng tin đang được ẩn</h3><p>Chọn “Hiện bảng tin” để xem lại các bài viết.</p></div>}
    </>
  );
}
