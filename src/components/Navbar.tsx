import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Blog Management</div>
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Trang chủ</NavLink>
        </li>
        <li>
          <NavLink to="/posts/create" className={({ isActive }) => isActive ? "active" : ""}>
            Viết bài mới
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};
