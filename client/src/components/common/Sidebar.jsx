import { NavLink } from "react-router-dom";

function Sidebar({ links, title }) {
  return (
    <aside className="sidebar">
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {links.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;
