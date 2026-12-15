function Header() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#" aria-label="Letters Social trang chủ">
          <span className="brand-icon">L</span>
          <span>letters<span className="brand-light">social</span></span>
        </a>
        <div className="topbar-center">Bảng tin lớp Ứng dụng Web</div>
        <div className="topbar-profile"><span className="online-dot" /> <span className="topbar-avatar">LS</span><strong>Thành viên</strong></div>
      </div>
    </header>
  );
}
export default Header;
