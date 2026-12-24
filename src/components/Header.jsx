function Header({ user, onLogout, onHome, onProfile }) {
  const initials = user.name.trim().split(/\s+/).slice(-2).map(part => part[0]).join("").toUpperCase();
  return <header className="topbar"><div className="topbar-inner">
    <button className="brand brand-button" onClick={onHome} aria-label="Letters Social trang chủ"><span className="brand-icon">L</span><span>letters<span className="brand-light">social</span></span></button>
    <div className="topbar-center">Bảng tin cộng đồng · Ứng dụng Web</div>
    <div className="topbar-user"><button className="topbar-profile topbar-profile-button" onClick={onProfile} title="Xem trang cá nhân"><span className="online-dot"/>{user.avatar ? <img className="topbar-avatar-img" src={user.avatar} alt=""/> : <span className="topbar-avatar">{initials}</span>}<strong>{user.name}</strong></button><button className="logout-button" onClick={onLogout}>Đăng xuất</button></div>
  </div></header>;
}
export default Header;
