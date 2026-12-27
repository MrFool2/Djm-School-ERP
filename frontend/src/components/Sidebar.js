import { NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { NAV_SECTIONS } from "../data/navigation";
import Icon from "./Icon";

function Sidebar({ onNavigate }) {
  const { profile } = useAuth();

  return (
    <aside className="sidebar" id="sidebar">
      <div className="brand">
        <span className="brand-logo">DJ</span>
        <div>
          <strong>DJM Global Academy</strong>
          <small>{profile.role} portal</small>
        </div>
      </div>

      <nav className="nav" aria-label="Main">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title || "main"}>
            {section.title && <p className="nav-title">{section.title}</p>}
            {section.items.map((item) => (
              // NavLink adds the "active" class to the current page
              <NavLink key={item.to} to={item.to} className="nav-link" onClick={onNavigate}>
                <Icon name={item.icon} />
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <button type="button" className="nav-link sign-out" onClick={() => signOut(auth)}>
        <Icon name="logout" />
        Sign Out
      </button>
    </aside>
  );
}

export default Sidebar;
