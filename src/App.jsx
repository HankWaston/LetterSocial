import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import PostComposer from "./components/PostComposer";
import Footer from "./components/Footer";
import MapView from "./components/MapView";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";

const POSTS_KEY = "letters-social-posts-v2";
const USER_KEY = "letters-social-user-v2";
const ACCOUNTS_KEY = "letters-social-accounts-demo-v2";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function initials(name = "Letters Social") {
  return name.trim().split(/\s+/).slice(-2).map(part => part[0]).join("").toUpperCase();
}

function AuthScreen({ onLogin, onRegister }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    setError("");
    const result = mode === "login"
      ? onLogin(email, password)
      : onRegister(name, email, password);
    if (!result.ok) setError(result.message);
  }

  return (
    <main className="auth-screen">
      <section className="auth-visual">
        <div className="auth-brand"><span className="brand-icon">L</span> letters<span>social</span></div>
        <div className="auth-copy">
          <span className="eyebrow">YOUR LEARNING COMMUNITY</span>
          <h1>Mỗi kết nối<br/>là một điều<br/><em>đáng chia sẻ.</em></h1>
          <p>Không gian để học hỏi, chia sẻ ý tưởng và cùng nhau phát triển mỗi ngày.</p>
          <div className="auth-orbit"><span>✦</span><i>LS</i><b>+</b></div>
        </div>
        <small>LETTERS SOCIAL · ỨNG DỤNG WEB</small>
      </section>
      <section className="auth-panel-wrap">
        <form className="auth-panel" onSubmit={submit}>
          <div className="auth-mobile-brand">LETTERS SOCIAL</div>
          <span className="eyebrow">WELCOME TO LETTERS SOCIAL</span>
          <h2>{mode === "login" ? "Chào mừng trở lại!" : "Tạo tài khoản mới"}</h2>
          <p>{mode === "login" ? "Đăng nhập để tiếp tục kết nối với cộng đồng." : "Tham gia cộng đồng học tập của chúng mình."}</p>
          {mode === "register" && <label>Họ và tên<input value={name} onChange={e => setName(e.target.value)} placeholder="Nguyễn Văn A" maxLength={50} required /></label>}
          <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ban@example.com" required /></label>
          <label>Mật khẩu<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Ít nhất 6 ký tự" minLength={6} required /></label>
          {error && <div className="auth-error" role="alert">{error}</div>}
          <button className="auth-submit" type="submit">{mode === "login" ? "Đăng nhập" : "Tạo tài khoản"} <span>→</span></button>
          <div className="auth-switch">{mode === "login" ? "Chưa có tài khoản?" : "Bạn đã có tài khoản?"} <button type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Đăng ký ngay" : "Đăng nhập"}</button></div>
          <div className="demo-note"><strong>Chế độ học tập / demo</strong><br/>Tài khoản được lưu trên trình duyệt này. Đây chưa phải xác thực an toàn như hệ thống production.</div>
        </form>
      </section>
    </main>
  );
}

function App() {
  const [user, setUser] = useState(() => readStorage(USER_KEY, null));
  const [posts, setPosts] = useState(() => readStorage(POSTS_KEY, initialPosts.map((post, index) => ({
    ...post, createdAt: Date.now() - (initialPosts.length - index) * 3600000,
    comments: [], likedBy: []
  }))));
  const [accounts, setAccounts] = useState(() => readStorage(ACCOUNTS_KEY, []));
  const [showFeed, setShowFeed] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [activeFilter, setActiveFilter] = useState("all");
  const [notice, setNotice] = useState("");
  const [activeView, setActiveView] = useState("feed");
  const [selectedProfileId, setSelectedProfileId] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [sendingPost, setSendingPost] = useState(false);
  const [sendError, setSendError] = useState("");
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [postLocation, setPostLocation] = useState(null);

  const loadApiPosts = useCallback(async () => {
    setApiLoading(true);
    setApiError("");
    try {
      const apiPosts = await getPosts();
      setPosts(current => {
        const existingIds = new Set(current.filter(post => post.source === "api").map(post => post.id));
        return [...current, ...apiPosts.filter(post => !existingIds.has(post.id))];
      });
    } catch (error) {
      setApiError(error.message || "Không tải được bài viết từ API.");
    } finally {
      setApiLoading(false);
    }
  }, []);

  useEffect(() => { loadApiPosts(); }, [loadApiPosts]);

  useEffect(() => { localStorage.setItem(POSTS_KEY, JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)); }, [accounts]);
  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);
  useEffect(() => { document.title = `Letters Social${user ? " - " + user.name : ""}`; }, [user]);
  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function login(email, password) {
    const account = accounts.find(item => item.email === email.trim().toLowerCase() && item.password === password);
    if (!account) return { ok: false, message: "Email hoặc mật khẩu chưa chính xác. Nếu mới tham gia, hãy đăng ký tài khoản." };
    const { password: ignored, ...safeUser } = account;
    setUser(safeUser);
    return { ok: true };
  }

  function register(name, email, password) {
    const cleanEmail = email.trim().toLowerCase();
    if (!name.trim()) return { ok: false, message: "Vui lòng nhập họ tên." };
    if (accounts.some(item => item.email === cleanEmail)) return { ok: false, message: "Email này đã được đăng ký." };
    const account = { id: `u-${Date.now()}`, name: name.trim(), email: cleanEmail, password, bio: "Thành viên mới của Letters Social", avatar: "" };
    setAccounts(prev => [...prev, account]);
    const { password: ignored, ...safeUser } = account;
    setUser(safeUser);
    setNotice("Chào mừng bạn đến với Letters Social!");
    return { ok: true };
  }

  function logout() {
    setUser(null);
    setActiveView("feed");
  }

  function updateProfile(updates) {
    setUser(prev => ({ ...prev, ...updates }));
    setAccounts(prev => prev.map(account => account.id === user.id ? { ...account, ...updates } : account));
    const syncComments = comments => comments.map(comment => ({
      ...comment,
      ...(comment.authorId === user.id ? { author: updates.name ?? user.name, avatar: updates.avatar ?? user.avatar } : {}),
      replies: syncComments(comment.replies || [])
    }));
    setPosts(prev => prev.map(post => ({
      ...post,
      ...(post.authorId === user.id ? { author: updates.name ?? user.name, avatar: updates.avatar ?? user.avatar } : {}),
      comments: syncComments(post.comments || [])
    })));
    setNotice("Thông tin cá nhân đã được cập nhật.");
  }

  function openProfile(profileId) {
    setSelectedProfileId(profileId);
    setActiveView("profile");
  }

  async function handleCreatePost(content, image, location = null) {
    setSendingPost(true);
    setSendError("");
    try {
      await sendPost({ author: user.name, topic: "Chia sẻ", content: content.trim() });
      const newPost = {
        id: `p-${Date.now()}`, author: user.name, authorId: user.id,
        avatar: user.avatar || "", time: new Date().toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" }),
        createdAt: Date.now(), content: content.trim(), image: image || "", source: "local",
        likes: 0, likedBy: [], comments: [],
        ...(location ? { location: { lng: location.lng, lat: location.lat } } : {})
      };
      setPosts(prev => [newPost, ...prev]);
      setPostLocation(null);
      setSearchText(""); setSortBy("newest"); setActiveFilter("all"); setActiveView("feed");
      setNotice("Bài viết của bạn đã được chia sẻ!");
      return true;
    } catch (error) {
      setSendError(error.message || "Gửi bài viết thất bại.");
      return false;
    } finally {
      setSendingPost(false);
    }
  }

  function handleLike(id) {
    setPosts(prev => prev.map(post => {
      if (post.id !== id) return post;
      const liked = (post.likedBy || []).includes(user.id);
      const likedBy = liked ? post.likedBy.filter(id => id !== user.id) : [...(post.likedBy || []), user.id];
      return { ...post, likedBy, likes: Math.max(0, (post.likes || 0) + (liked ? -1 : 1)) };
    }));
  }

  function handleComment(postId, content, parentCommentId = null) {
    const comment = {
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      author: user.name, authorId: user.id, avatar: user.avatar || "",
      content: content.trim(), createdAt: Date.now(), likedBy: [], replies: []
    };
    const addReply = comments => comments.map(item => {
      if (item.id === parentCommentId) return { ...item, replies: [...(item.replies || []), comment] };
      return { ...item, replies: addReply(item.replies || []) };
    });
    setPosts(prev => prev.map(post => {
      if (post.id !== postId) return post;
      return { ...post, comments: parentCommentId
        ? addReply(post.comments || [])
        : [...(post.comments || []), comment] };
    }));
  }

  function handleLikeComment(postId, commentId) {
    const toggleLike = comments => comments.map(comment => {
      if (comment.id === commentId) {
        const likedBy = comment.likedBy || [];
        return { ...comment, likedBy: likedBy.includes(user.id)
          ? likedBy.filter(id => id !== user.id)
          : [...likedBy, user.id] };
      }
      return { ...comment, replies: toggleLike(comment.replies || []) };
    });
    setPosts(prev => prev.map(post => post.id === postId
      ? { ...post, comments: toggleLike(post.comments || []) }
      : post));
  }

  function handleUpdatePost(postId, updates) {
    const target = posts.find(post => post.id === postId);
    if (!target || target.authorId !== user.id) return;
    setPosts(prev => prev.map(post => post.id === postId
      ? { ...post, content: updates.content.trim(), image: updates.image ?? post.image, editedAt: Date.now() }
      : post));
    setNotice("Bài viết đã được cập nhật.");
  }

  function handleDeletePost(postId) {
    const target = posts.find(post => post.id === postId);
    if (!target || target.authorId !== user.id) return;
    if (!window.confirm("Bạn có chắc chắn muốn xóa bài viết này? Thao tác này không thể hoàn tác.")) return;
    setPosts(prev => prev.filter(post => post.id !== postId));
    setNotice("Bài viết đã được xóa.");
  }

  const visiblePosts = useMemo(() => {
    const keyword = searchText.trim().toLocaleLowerCase("vi");
    let result = posts.filter(post => {
      const matchesSearch = post.author.toLocaleLowerCase("vi").includes(keyword) || post.content.toLocaleLowerCase("vi").includes(keyword);
      const matchesFilter = activeFilter === "all" || (activeFilter === "popular" && post.likes >= 5) || (activeFilter === "mine" && post.authorId === user.id);
      return matchesSearch && matchesFilter;
    });
    return [...result].sort((a, b) => sortBy === "popular" ? b.likes - a.likes : (b.createdAt || b.id) - (a.createdAt || a.id));
  }, [posts, searchText, sortBy, activeFilter, user]);

  if (!user) return <AuthScreen onLogin={login} onRegister={register} />;

  const myPosts = posts.filter(post => post.authorId === user.id).length;
  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);

  return (
    <div className="app-shell">
      <Header user={user} onLogout={logout} onHome={() => { setActiveView("feed"); setActiveFilter("all"); }} onProfile={() => openProfile(user.id)} />
      <main className="social-layout">
        <aside className="left-sidebar">
          <section className="profile-panel">
            <div className="profile-cover" />
            <div className="profile-avatar">{user.avatar ? <img src={user.avatar} alt="Ảnh đại diện"/> : initials(user.name)}</div>
            <h2>{user.name}</h2><p>{user.bio || "Thành viên Letters Social"}</p>
            <div className="profile-stats"><div><strong>{myPosts}</strong><span>Bài viết</span></div><div><strong>{totalLikes}</strong><span>Lượt thích</span></div></div>
          </section>
          <nav className="side-menu" aria-label="Điều hướng">
            <button className={`side-menu-item ${activeView === "feed" ? "active" : ""}`} onClick={() => { setActiveView("feed"); setActiveFilter("all"); }}><span>⌂</span> Bảng tin</button>
            <button className={`side-menu-item ${activeFilter === "mine" ? "active" : ""}`} onClick={() => { setActiveView("feed"); setActiveFilter("mine"); }}><span>▣</span> Bài viết của tôi</button>
            <button className={`side-menu-item ${activeFilter === "popular" ? "active" : ""}`} onClick={() => { setActiveView("feed"); setActiveFilter("popular"); }}><span>◎</span> Bài viết nổi bật</button>
            <button className={`side-menu-item ${activeView === "profile" && selectedProfileId === user.id ? "active" : ""}`} onClick={() => openProfile(user.id)}><span>◉</span> Trang cá nhân</button>
          </nav>
          <div className="sidebar-note"><span className="note-icon">✦</span><strong>Mỗi ngày một điều mới</strong><p>Cùng chia sẻ kiến thức và tiến bộ qua từng bài học.</p></div>
        </aside>

        <section className="main-column">
          {activeView === "profile" ? (
            <PublicProfile
              profile={accounts.find(account => account.id === selectedProfileId) || user}
              currentUser={user}
              posts={posts.filter(post => post.authorId === selectedProfileId)}
              isOwnProfile={selectedProfileId === user.id}
              onBack={() => { setActiveView("feed"); setSelectedProfileId(null); }}
              onSave={updateProfile}
              feedProps={{ onLike: handleLike, onComment: handleComment, onLikeComment: handleLikeComment, onDeletePost: handleDeletePost, onUpdatePost: handleUpdatePost, onOpenProfile: openProfile, user }}
            />
          ) : (
            <>
              <div className="welcome-banner"><div><span className="eyebrow">KHÔNG GIAN HỌC TẬP CỦA BẠN</span><h1>Xin chào, {user.name.split(" ").slice(-1)[0]}! <span>👋</span></h1><p>Cập nhật hoạt động, chia sẻ kiến thức và kết nối cùng nhau.</p></div><div className="banner-mark">LS</div></div>
              <div className="map-toggle-row"><button type="button" className="toggle-feed" onClick={() => setShowMap(value => !value)}>{showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}</button></div>
              {showMap && <section className="map-panel"><div className="map-panel-heading"><div><span className="eyebrow">MAPBOX COMMUNITY</span><h2>Bản đồ cộng đồng Letters Social Mini</h2></div></div><MapView onLocationChange={setSelectedLocation}/>{selectedLocation ? <div className="map-selection"><p>Đã chọn: {selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}</p><button type="button" onClick={() => { setPostLocation(selectedLocation); setNotice("Đã chọn vị trí đính kèm cho bài đăng tiếp theo."); }}>Sử dụng vị trí này cho bài đăng</button></div> : <p className="map-hint">Nhấn vào bản đồ hoặc tìm kiếm địa điểm để chọn vị trí.</p>}</section>}
              <PostComposer user={user} onCreatePost={handleCreatePost} sending={sendingPost} location={postLocation} onClearLocation={() => setPostLocation(null)}/>
              {sendError && <div className="auth-error" role="alert">{sendError}</div>}
              {notice && <div className="notice-message" role="status"><span>✓</span>{notice}<button type="button" onClick={() => setNotice("")} aria-label="Đóng thông báo">×</button></div>}
              <div className="feed-toolbar"><div><span className="eyebrow">YOUR COMMUNITY</span><h2>Bảng tin</h2><p className="feed-subtitle">Những câu chuyện mới nhất từ cộng đồng học tập.</p></div><button className="toggle-feed" onClick={() => setShowFeed(prev => !prev)}>{showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"} <span>{showFeed ? "⌃" : "⌄"}</span></button></div>
              {showFeed && <>
                <div className="api-status" aria-live="polite">
                  <div>{apiLoading ? <p role="status">Đang tải bài viết từ API...</p> : apiError ? <p role="alert">{apiError}. Dữ liệu hiện có vẫn được giữ nguyên.</p> : <p>Đã tải dữ liệu API · {posts.filter(post => post.source === "api").length} bài API · {posts.filter(post => post.source !== "api").length} bài cục bộ</p>}</div>
                  <button type="button" className="toggle-feed" onClick={loadApiPosts} disabled={apiLoading}>{apiLoading ? "Đang tải..." : "Tải lại từ API"}</button>
                </div>
                <div className="feed-tools"><label className="search-box"><span>⌕</span><input type="search" value={searchText} onChange={e => setSearchText(e.target.value)} placeholder="Tìm theo tên thành viên hoặc nội dung..."/>{searchText && <button onClick={() => setSearchText("")}>×</button>}</label><select value={sortBy} onChange={e => setSortBy(e.target.value)}><option value="newest">Mới nhất</option><option value="popular">Nhiều lượt thích</option></select></div>
                <div className="filter-tabs"><button className={activeFilter === "all" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("all")}>Tất cả</button><button className={activeFilter === "popular" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("popular")}>Nổi bật</button><button className={activeFilter === "mine" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("mine")}>Của tôi</button></div>
                <NewsFeed posts={visiblePosts} onLike={handleLike} onComment={handleComment} onLikeComment={handleLikeComment} onDeletePost={handleDeletePost} onUpdatePost={handleUpdatePost} onOpenProfile={openProfile} user={user}/>
                {visiblePosts.length === 0 && <div className="empty-state"><div>⌕</div><h3>Chưa tìm thấy bài viết</h3><p>Thử từ khóa khác hoặc thay đổi bộ lọc nhé.</p><button onClick={() => {setSearchText("");setActiveFilter("all");}}>Xóa bộ lọc</button></div>}
              </>}
              {!showFeed && <div className="feed-hidden"><div className="hidden-icon">◷</div><h3>Bảng tin đang được ẩn</h3><p>Chọn “Hiện bảng tin” để xem lại các bài viết.</p></div>}
            </>
          )}
        </section>

        <aside className="right-sidebar">
          <section className="side-card"><div className="side-card-heading"><span className="mini-icon">✦</span><h3>Về cộng đồng</h3></div><p className="class-description">Letters Social là nơi chia sẻ kiến thức và hành trình học tập môn Ứng dụng Web.</p><div className="class-tag">#UngDungWeb</div><div className="class-tag">#ReactJS</div></section>
          <section className="side-card"><div className="side-card-heading"><span className="mini-icon">↗</span><h3>Hoạt động</h3></div><div className="activity-row"><span className="activity-dot"/><div><strong>{posts.length} bài viết</strong><small>Tổng số bài trong bảng tin</small></div></div><div className="activity-row"><span className="activity-dot purple"/><div><strong>{totalLikes} lượt thích</strong><small>Sự quan tâm từ cộng đồng</small></div></div><div className="activity-row"><span className="activity-dot"/><div><strong>{accounts.length} thành viên</strong><small>Tài khoản trên trình duyệt này</small></div></div></section>
          <div className="quote-card"><span>“</span><p>Học tập là hành trình cùng nhau khám phá và trưởng thành.</p><small>LETTERS SOCIAL</small></div>
        </aside>
      </main>
      <Footer/>
    </div>
  );
}

function PublicProfile({ profile, currentUser, posts, isOwnProfile, onBack, onSave, feedProps }) {
  const [showEdit, setShowEdit] = useState(false);
  const totalLikes = posts.reduce((sum, post) => sum + (post.likes || 0), 0);
  const totalComments = posts.reduce((sum, post) => sum + (post.comments || []).length, 0);
  return <section className="public-profile">
    <div className="public-cover" style={profile.cover ? { backgroundImage: `linear-gradient(90deg,#29264e55,#29264e10),url(${profile.cover})` } : {}}>
      <button className="profile-back-button" onClick={onBack}>← Quay lại bảng tin</button>
    </div>
    <div className="public-profile-card">
      <div className="public-profile-top">
        <div className="public-avatar">{profile.avatar ? <img src={profile.avatar} alt={`Ảnh đại diện ${profile.name}`}/> : initials(profile.name)}</div>
        <div className="public-profile-identity"><h1>{profile.name}</h1><p>{profile.bio || "Thành viên của Letters Social"}</p><span>✉ {profile.email}</span></div>
        {isOwnProfile && <button className="profile-edit-cta" onClick={() => setShowEdit(v => !v)}>{showEdit ? "Đóng chỉnh sửa" : "✎ Chỉnh sửa trang cá nhân"}</button>}
      </div>
      <div className="public-stats"><div><strong>{posts.length}</strong><span>Bài viết</span></div><div><strong>{totalLikes}</strong><span>Lượt thích</span></div><div><strong>{totalComments}</strong><span>Bình luận</span></div></div>
      {isOwnProfile && showEdit && <div className="profile-editor-expanded"><h2>Chỉnh sửa thông tin cá nhân</h2><ProfileEditor user={currentUser} onSave={updates => { onSave(updates); setShowEdit(false); }}/></div>}
    </div>
    <div className="profile-post-heading"><div><span className="eyebrow">COMMUNITY ACTIVITY</span><h2>{isOwnProfile ? "Bài viết của bạn" : `Bài viết của ${profile.name}`}</h2></div><span>{posts.length} bài viết</span></div>
    <NewsFeed posts={posts} {...feedProps}/>
    {posts.length === 0 && <div className="empty-state"><div>▤</div><h3>Chưa có bài viết</h3><p>{isOwnProfile ? "Hãy chia sẻ bài viết đầu tiên của bạn nhé." : "Thành viên này chưa chia sẻ bài viết nào."}</p></div>}
  </section>;
}

function ProfileEditor({ user, onSave }) {
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio || "");
  const [avatar, setAvatar] = useState(user.avatar || "");
  const [cover, setCover] = useState(user.cover || "");
  function readImage(file, setter, limitMb) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { alert("Vui lòng chọn tệp hình ảnh."); return; }
    if (file.size > limitMb * 1024 * 1024) { alert(`Ảnh tối đa ${limitMb}MB.`); return; }
    const reader = new FileReader();
    reader.onload = () => setter(reader.result);
    reader.readAsDataURL(file);
  }
  return <form className="profile-form" onSubmit={e => {e.preventDefault();onSave({name:name.trim(),bio:bio.trim(),avatar,cover});}}>
    <div className="profile-image-edit-row">
      <div className="profile-image-preview">{avatar ? <img src={avatar} alt="Xem trước avatar"/> : initials(name)}</div>
      <div className="image-upload-control"><strong>Ảnh đại diện</strong><p>Chọn ảnh rõ mặt, vuông sẽ hiển thị đẹp nhất.</p><label className="image-upload-button"><span>↑</span> Tải ảnh đại diện<input type="file" accept="image/*" onChange={e => readImage(e.target.files?.[0],setAvatar,2)}/></label><small>JPG, PNG hoặc WEBP · tối đa 2MB</small>{avatar && <button type="button" className="image-remove-link" onClick={() => setAvatar("")}>Gỡ ảnh đại diện</button>}</div>
    </div>
    <div className="image-upload-control cover-upload-control"><strong>Ảnh bìa</strong><p>Tạo điểm nhấn cho trang cá nhân bằng một hình ảnh ngang.</p><label className="image-upload-button"><span>↑</span> Tải ảnh bìa<input type="file" accept="image/*" onChange={e => readImage(e.target.files?.[0],setCover,4)}/></label><small>Ảnh ngang · JPG, PNG hoặc WEBP · tối đa 4MB</small></div>
    {cover && <div className="cover-preview" style={{backgroundImage:`url(${cover})`}}><button type="button" onClick={() => setCover("")}>Gỡ ảnh bìa</button></div>}
    <label>Họ và tên<input value={name} onChange={e => setName(e.target.value)} maxLength={50} required/></label>
    <label>Giới thiệu<textarea value={bio} onChange={e => setBio(e.target.value)} maxLength={160} rows={3} placeholder="Một chút về bạn..."/></label>
    <label>Email<input value={user.email} disabled/><small>Email đăng nhập không thể thay đổi trong bản demo.</small></label>
    <button className="auth-submit">Lưu thay đổi</button>
  </form>;
}

export default App;
