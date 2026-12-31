export default function AboutPage({ user }) {
  return (
    <section className="router-page-card">
      <span className="eyebrow">ABOUT THE DEVELOPER</span>
      <h2>Giới thiệu nhà phát triển</h2>
      <div className="developer-profile">
        <div className="developer-avatar">{user.name.trim().split(/\s+/).slice(-2).map(part => part[0]).join("").toUpperCase()}</div>
        <div><h3>{user.name}</h3><p>{user.bio || "Thành viên Letters Social"}</p><small>{user.email}</small></div>
      </div>
      <p>Letters Social Mini là dự án thực hành môn Ứng dụng Web, được phát triển bằng React.</p>
      <p>Dự án đã áp dụng Component, Props, State, Form, Conditional Rendering, useEffect, REST API, Mapbox và React Router.</p>
      <p><strong>Phiên bản:</strong> Letters Social Mini 5.0</p>
    </section>
  );
}
