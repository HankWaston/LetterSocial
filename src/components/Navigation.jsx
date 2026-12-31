import { NavLink } from "react-router-dom";

const items = [
  ["/", "Trang chủ"],
  ["/create", "Đăng bài"],
  ["/map", "Bản đồ"],
  ["/profile", "Hồ sơ"],
  ["/about", "Giới thiệu"],
  ["/help", "Trợ giúp"]
];

export default function Navigation({ onProfile }) {
  return (
    <nav className="router-nav" aria-label="Điều hướng chính">
      {items.map(([to, label]) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) => isActive ? "router-nav-link active" : "router-nav-link"}
          onClick={to === "/profile" ? onProfile : undefined}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
